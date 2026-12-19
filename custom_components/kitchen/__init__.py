"""The Kitchen integration: a food inventory for fridge, freezer and pantry."""

from __future__ import annotations

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import Platform
from homeassistant.core import HomeAssistant
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.dispatcher import async_dispatcher_send
from homeassistant.helpers.typing import ConfigType
from homeassistant.loader import async_get_integration

from .const import CONF_SHOPPING_LIST, DOMAIN, SIGNAL_UPDATED
from .images import KitchenImageView
from .manager import KitchenManager
from .panel import async_register_frontend, async_unregister_frontend
from .services import async_setup_services
from .store import KitchenStore
from .websocket_api import async_register_websocket_commands

DEFAULT_SHOPPING_LIST = "todo.shopping_list"

PLATFORMS: list[Platform] = [Platform.CALENDAR, Platform.SENSOR, Platform.TODO]

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)

type KitchenConfigEntry = ConfigEntry[KitchenManager]


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Register Kitchen's actions and WebSocket commands."""
    async_setup_services(hass)
    async_register_websocket_commands(hass)
    hass.http.register_view(KitchenImageView)
    return True


async def async_setup_entry(hass: HomeAssistant, entry: KitchenConfigEntry) -> bool:
    """Set up Kitchen from a config entry."""
    _async_default_shopping_list(hass, entry)
    store = KitchenStore(hass)
    await store.async_load()
    integration = await async_get_integration(hass, DOMAIN)
    manager = KitchenManager(hass, entry, store, str(integration.version or "0"))
    entry.runtime_data = manager
    manager.async_start()
    entry.async_on_unload(manager.async_stop)
    entry.async_on_unload(entry.add_update_listener(_async_options_updated))
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    await async_register_frontend(hass)
    return True


def _async_default_shopping_list(
    hass: HomeAssistant, entry: KitchenConfigEntry
) -> None:
    """Use Home Assistant's own shopping list until the options are first saved."""
    if entry.options or er.async_get(hass).async_get(DEFAULT_SHOPPING_LIST) is None:
        return
    hass.config_entries.async_update_entry(
        entry, options={CONF_SHOPPING_LIST: DEFAULT_SHOPPING_LIST}
    )


async def _async_options_updated(
    hass: HomeAssistant, entry: KitchenConfigEntry
) -> None:
    """Apply new options without reloading: reschedule and refresh the entities."""
    entry.runtime_data.async_schedule_daily()
    async_dispatcher_send(hass, SIGNAL_UPDATED)


async def async_unload_entry(hass: HomeAssistant, entry: KitchenConfigEntry) -> bool:
    """Unload a config entry, writing any pending changes first."""
    unloaded = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    if unloaded:
        async_unregister_frontend(hass)
        await entry.runtime_data.store.async_save()
    return unloaded
