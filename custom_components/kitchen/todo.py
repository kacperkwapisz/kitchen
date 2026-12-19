"""To-do lists for the fridge, freezer and pantry.

Each list has one row per product and expiry date. Ticking a row uses its packages up,
deleting it throws them away, adding a row adds a package, and changing the due date
changes the packages' expiry date.
"""

from __future__ import annotations

import re
from datetime import date, datetime
from typing import override

from homeassistant.components.todo import (
    TodoItem,
    TodoItemStatus,
    TodoListEntity,
    TodoListEntityFeature,
)
from homeassistant.core import HomeAssistant, callback
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from . import KitchenConfigEntry
from .const import DOMAIN
from .entity import KitchenEntity
from .manager import KitchenManager
from .model import Location, Row

PARALLEL_UPDATES = 0

_COUNT = re.compile(r"^(?P<name>.+?)\s*(?:×|\s[xX])\s*(?P<count>\d+)$")


def row_summary(row: Row) -> str:
    """Return a row's text, such as "Skyr ×2"."""
    if row.count > 1:
        return f"{row.product.name} ×{row.count}"
    return row.product.name


def parse_summary(summary: str) -> tuple[str, int | None]:
    """Split "Skyr ×2" into the name and the count, if one is given."""
    summary = summary.strip()
    if match := _COUNT.match(summary):
        return match["name"].strip(), int(match["count"])
    return summary, None


def _due_date(due: date | datetime | None) -> date | None:
    if isinstance(due, datetime):
        return due.date()
    return due


async def async_setup_entry(
    hass: HomeAssistant,
    entry: KitchenConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    """Set up one to-do list per location."""
    manager = entry.runtime_data
    async_add_entities(KitchenTodoList(manager, location) for location in Location)


class KitchenTodoList(KitchenEntity, TodoListEntity):
    """The packages in one location, as a to-do list."""

    _attr_supported_features = (
        TodoListEntityFeature.CREATE_TODO_ITEM
        | TodoListEntityFeature.DELETE_TODO_ITEM
        | TodoListEntityFeature.UPDATE_TODO_ITEM
        | TodoListEntityFeature.SET_DUE_DATE_ON_ITEM
    )

    def __init__(self, manager: KitchenManager, location: Location) -> None:
        """Create the list for a location."""
        super().__init__(manager, str(location))
        self.location = location

    @callback
    @override
    def _async_refresh(self) -> None:
        self._attr_todo_items = [
            TodoItem(
                uid=row.uid,
                summary=row_summary(row),
                status=TodoItemStatus.NEEDS_ACTION,
                due=row.expires,
            )
            for row in self.manager.inventory.rows(self.location)
        ]

    def _row(self, uid: str | None) -> Row:
        row = self.manager.inventory.get_row(uid) if uid else None
        if row is None or row.location != self.location:
            raise ServiceValidationError(
                translation_domain=DOMAIN,
                translation_key="item_not_found",
                translation_placeholders={"item": str(uid)},
            )
        return row

    @override
    async def async_create_todo_item(self, item: TodoItem) -> None:
        """Add packages by name, with the due date or a suggested expiry date."""
        name, count = parse_summary(item.summary or "")
        if not name:
            raise ServiceValidationError(
                translation_domain=DOMAIN, translation_key="name_required"
            )
        manager = self.manager
        product = manager.inventory.find_product_by_name(name)
        expires = _due_date(item.due)
        manager.async_add(
            location=self.location,
            product_id=product.id if product else None,
            product=None if product else {"name": name},
            count=count or 1,
            expires=expires,
            user_id=self._user_id,
            suggest=expires is None,
        )

    @override
    async def async_update_todo_item(self, item: TodoItem) -> None:
        """Rename the product, change the date, or tick the row off."""
        manager = self.manager
        row = self._row(item.uid)
        user_id = self._user_id
        if item.summary is not None and item.summary != row_summary(row):
            name, count = parse_summary(item.summary)
            if not name or (count is not None and count != row.count):
                raise ServiceValidationError(
                    translation_domain=DOMAIN,
                    translation_key="only_name_editable",
                )
            if name != row.product.name:
                manager.async_update_product(row.product.id, name=name)
        packages = list(row.packages)
        due = _due_date(item.due)
        if due != row.expires:
            for package in packages:
                manager.async_edit(package.id, expires=due, user_id=user_id)
        if item.status == TodoItemStatus.COMPLETED:
            for package in packages:
                manager.async_consume(package.id, user_id=user_id)

    @override
    async def async_delete_todo_items(self, uids: list[str]) -> None:
        """Throw the packages of these rows away."""
        rows = [self._row(uid) for uid in uids]
        for row in rows:
            for package in row.packages:
                self.manager.async_discard(package.id, user_id=self._user_id)
