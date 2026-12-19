"""Test setting up and unloading Kitchen."""

from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant
from homeassistant.helpers import entity_registry as er
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.kitchen.const import CONF_SHOPPING_LIST, DOMAIN


async def test_setup_and_unload(hass: HomeAssistant) -> None:
    """The entry loads and unloads cleanly."""
    entry = MockConfigEntry(domain=DOMAIN, title="Kitchen")
    entry.add_to_hass(hass)

    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    assert entry.state is ConfigEntryState.LOADED

    assert await hass.config_entries.async_unload(entry.entry_id)
    await hass.async_block_till_done()
    assert entry.state is ConfigEntryState.NOT_LOADED


async def test_shopping_list_default(hass: HomeAssistant) -> None:
    """Kitchen uses HA's shopping list until the options are first saved."""
    er.async_get(hass).async_get_or_create(
        "todo", "shopping_list", "shopping_list", suggested_object_id="shopping_list"
    )
    entry = MockConfigEntry(domain=DOMAIN, title="Kitchen")
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    assert entry.options == {CONF_SHOPPING_LIST: "todo.shopping_list"}


async def test_shopping_list_saved_options_win(hass: HomeAssistant) -> None:
    """Saved options, even without a shopping list, are left alone."""
    er.async_get(hass).async_get_or_create(
        "todo", "shopping_list", "shopping_list", suggested_object_id="shopping_list"
    )
    entry = MockConfigEntry(domain=DOMAIN, title="Kitchen", options={"warning_days": 2})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    assert entry.options == {"warning_days": 2}
