"""Tests for saving and loading Kitchen's inventory."""

from datetime import UTC, date, datetime
from typing import Any

from homeassistant.core import HomeAssistant
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.kitchen.const import DOMAIN
from custom_components.kitchen.model import Location, Product
from custom_components.kitchen.store import STORAGE_KEY, KitchenStore

NOW = datetime(2026, 12, 19, 10, 0, tzinfo=UTC)


async def test_empty_store(hass: HomeAssistant, hass_storage: dict[str, Any]) -> None:
    """A fresh install starts with an empty inventory."""
    store = KitchenStore(hass)
    inventory = await store.async_load()
    assert inventory.packages() == []
    assert inventory.products == []


async def test_save_and_reload(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Saved data loads back into an equal inventory."""
    store = KitchenStore(hass)
    inventory = await store.async_load()
    product = inventory.add_product(Product(name="Milk", barcode="111"))
    inventory.add_package(
        product.id, Location.FRIDGE, now=NOW, expires=date(2026, 12, 26)
    )
    await store.async_save()

    saved = hass_storage[STORAGE_KEY]
    assert saved["version"] == 1
    assert saved["minor_version"] == 1

    reloaded = await KitchenStore(hass).async_load()
    assert reloaded.to_dict() == inventory.to_dict()


async def test_scheduled_save_is_flushed_on_unload(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Changes waiting for the delayed save are written when Kitchen unloads."""
    entry = MockConfigEntry(domain=DOMAIN, title="Kitchen")
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()

    store: KitchenStore = entry.runtime_data.store
    product = store.inventory.add_product(Product(name="Butter"))
    store.inventory.add_package(product.id, Location.FRIDGE, now=NOW)
    store.async_schedule_save()

    assert await hass.config_entries.async_unload(entry.entry_id)
    await hass.async_block_till_done()

    packages = hass_storage[STORAGE_KEY]["data"]["packages"]
    assert [p["product_id"] for p in packages] == [product.id]


async def test_setup_loads_existing_data(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Setting up Kitchen loads what is already stored."""
    hass_storage[STORAGE_KEY] = {
        "version": 1,
        "minor_version": 1,
        "key": STORAGE_KEY,
        "data": {
            "products": [{"id": "p1", "name": "Cheese"}],
            "packages": [
                {
                    "id": "k1",
                    "product_id": "p1",
                    "location": "fridge",
                    "added_at": NOW.isoformat(),
                }
            ],
            "history": [],
        },
    }
    entry = MockConfigEntry(domain=DOMAIN, title="Kitchen")
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()

    inventory = entry.runtime_data.inventory
    assert inventory.get_product("p1").name == "Cheese"
    assert inventory.get_package("k1").quantity == 1.0
