"""A calendar of expiry dates: one all-day event per product, date and location."""

from __future__ import annotations

from datetime import datetime, timedelta
from typing import override

from homeassistant.components.calendar import CalendarEntity, CalendarEvent
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback
from homeassistant.util import dt as dt_util

from . import KitchenConfigEntry
from .entity import KitchenEntity
from .manager import KitchenManager
from .model import Row
from .todo import row_summary

PARALLEL_UPDATES = 0


def row_event(row: Row) -> CalendarEvent:
    """Return the all-day event for a dated row."""
    assert row.expires is not None
    return CalendarEvent(
        start=row.expires,
        end=row.expires + timedelta(days=1),
        summary=row_summary(row),
        location=str(row.location),
        uid=row.uid,
    )


async def async_setup_entry(
    hass: HomeAssistant,
    entry: KitchenConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    """Set up the expiry calendar."""
    async_add_entities([KitchenCalendar(entry.runtime_data)])


class KitchenCalendar(KitchenEntity, CalendarEntity):
    """Expiry dates as all-day events."""

    def __init__(self, manager: KitchenManager) -> None:
        """Create the calendar."""
        super().__init__(manager, "expiry")
        self._event: CalendarEvent | None = None

    def _events(self) -> list[CalendarEvent]:
        return [
            row_event(row)
            for row in self.manager.inventory.rows()
            if row.expires is not None
        ]

    @callback
    @override
    def _async_refresh(self) -> None:
        today = dt_util.now().date()
        self._event = next(
            (event for event in self._events() if event.end > today), None
        )

    @property
    @override
    def event(self) -> CalendarEvent | None:
        """The current or next expiry date."""
        return self._event

    @override
    async def async_get_events(
        self, hass: HomeAssistant, start_date: datetime, end_date: datetime
    ) -> list[CalendarEvent]:
        """Return the events between two times."""
        return [
            event
            for event in self._events()
            if event.start_datetime_local < end_date
            and event.end_datetime_local > start_date
        ]
