"""Persist Kitchen's inventory with Home Assistant's Store helper."""

from typing import Any

from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.dispatcher import async_dispatcher_send
from homeassistant.helpers.storage import Store

from .const import SIGNAL_UPDATED
from .model import Inventory

STORAGE_KEY = "kitchen.inventory"
STORAGE_VERSION = 1
STORAGE_MINOR_VERSION = 1
SAVE_DELAY = 1.0


class KitchenStore:
    """Loads and saves the household's inventory."""

    def __init__(self, hass: HomeAssistant) -> None:
        """Create the store."""
        self.hass = hass
        self._store: Store[dict[str, Any]] = Store(
            hass,
            STORAGE_VERSION,
            STORAGE_KEY,
            minor_version=STORAGE_MINOR_VERSION,
        )
        self.inventory = Inventory()

    async def async_load(self) -> Inventory:
        """Load the inventory from disk, or start an empty one."""
        data = await self._store.async_load()
        self.inventory = Inventory.from_dict(data) if data else Inventory()
        return self.inventory

    def async_schedule_save(self) -> None:
        """Save the inventory shortly; several changes in a row are written once."""
        self._store.async_delay_save(self.inventory.to_dict, SAVE_DELAY)

    @callback
    def async_changed(self) -> None:
        """Save after a change and tell subscribers and entities about it."""
        self.async_schedule_save()
        async_dispatcher_send(self.hass, SIGNAL_UPDATED)

    async def async_save(self) -> None:
        """Save the inventory now."""
        await self._store.async_save(self.inventory.to_dict())
