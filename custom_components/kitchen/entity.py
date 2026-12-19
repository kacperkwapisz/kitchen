"""Base entity for Kitchen."""

from __future__ import annotations

from typing import override

from homeassistant.core import callback
from homeassistant.helpers.device_registry import DeviceEntryType, DeviceInfo
from homeassistant.helpers.dispatcher import async_dispatcher_connect
from homeassistant.helpers.entity import Entity

from .const import DOMAIN, SIGNAL_UPDATED
from .manager import KitchenManager


class KitchenEntity(Entity):
    """An entity that shows part of Kitchen's inventory."""

    _attr_has_entity_name = True
    _attr_should_poll = False

    def __init__(self, manager: KitchenManager, key: str) -> None:
        """Create the entity for one of Kitchen's views."""
        self.manager = manager
        entry = manager.entry
        self._attr_translation_key = key
        self._attr_unique_id = f"{entry.entry_id}_{key}"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, entry.entry_id)},
            name=entry.title,
            entry_type=DeviceEntryType.SERVICE,
        )

    @override
    async def async_added_to_hass(self) -> None:
        """Follow inventory changes."""
        await super().async_added_to_hass()
        self.async_on_remove(
            async_dispatcher_connect(self.hass, SIGNAL_UPDATED, self._async_updated)
        )
        self._async_refresh()

    @callback
    def _async_refresh(self) -> None:
        """Recompute the entity's attributes from the inventory."""

    @callback
    def _async_updated(self) -> None:
        self._async_refresh()
        self.async_write_ha_state()

    @property
    def _user_id(self) -> str | None:
        """The user behind the current service call, if any."""
        return self._context.user_id if self._context else None
