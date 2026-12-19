"""Tests for Kitchen's to-do lists."""

from datetime import date

import pytest
from homeassistant.components.todo import DOMAIN as TODO_DOMAIN
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.kitchen.const import DOMAIN
from custom_components.kitchen.manager import KitchenManager
from custom_components.kitchen.model import EventType, Location, Product
from custom_components.kitchen.todo import parse_summary

FRIDGE = "todo.kitchen_fridge"


async def _items(hass: HomeAssistant, entity_id: str = FRIDGE) -> list[dict]:
    result = await hass.services.async_call(
        TODO_DOMAIN,
        "get_items",
        {"entity_id": entity_id},
        blocking=True,
        return_response=True,
    )
    return result[entity_id]["items"]


@pytest.fixture
def skyr(manager: KitchenManager) -> Product:
    """Two packs of skyr with one date and one with another, plus frozen peas."""
    skyr = manager.inventory.add_product(Product(name="Skyr", category="dairy"))
    peas = manager.inventory.add_product(Product(name="Peas"))
    manager.async_add(
        location=Location.FRIDGE,
        product_id=skyr.id,
        count=2,
        expires=date(2026, 12, 24),
    )
    manager.async_add(
        location=Location.FRIDGE, product_id=skyr.id, expires=date(2027, 1, 2)
    )
    manager.async_add(location=Location.FREEZER, product_id=peas.id)
    return skyr


async def test_entities_and_device(
    hass: HomeAssistant,
    entry: MockConfigEntry,
    entity_registry: er.EntityRegistry,
    device_registry: dr.DeviceRegistry,
) -> None:
    """There is one list per location on one service device."""
    for location in ("fridge", "freezer", "pantry"):
        entity = entity_registry.async_get(f"todo.kitchen_{location}")
        assert entity is not None
        assert entity.unique_id == f"{entry.entry_id}_{location}"
        assert entity.translation_key == location
    device = device_registry.async_get_device_by_identifier(
        (DOMAIN, entry.entry_id), entry.entry_id
    )
    assert device is not None
    assert device.name == "Kitchen"
    assert device.entry_type is dr.DeviceEntryType.SERVICE
    assert hass.states.get(FRIDGE).attributes["friendly_name"] == "Kitchen Fridge"


async def test_rows(hass: HomeAssistant, skyr: Product) -> None:
    """Rows group packages by product and date."""
    await hass.async_block_till_done()
    assert hass.states.get(FRIDGE).state == "2"
    assert hass.states.get("todo.kitchen_freezer").state == "1"
    assert hass.states.get("todo.kitchen_pantry").state == "0"
    items = await _items(hass)
    assert [(i["summary"], i.get("due")) for i in items] == [
        ("Skyr ×2", "2026-12-24"),
        ("Skyr", "2027-01-02"),
    ]
    assert all(i["status"] == "needs_action" for i in items)
    assert (await _items(hass, "todo.kitchen_freezer"))[0]["summary"] == "Peas"


async def test_tick_uses_up_the_row(
    hass: HomeAssistant, manager: KitchenManager, skyr: Product
) -> None:
    """Ticking a row uses up all of its packages."""
    await hass.services.async_call(
        TODO_DOMAIN,
        "update_item",
        {"entity_id": FRIDGE, "item": "Skyr ×2", "status": "completed"},
        blocking=True,
    )
    assert [p.expires for p in manager.inventory.packages(Location.FRIDGE)] == [
        date(2027, 1, 2)
    ]
    history = manager.inventory.history
    assert [e.type for e in history[-2:]] == [EventType.USED, EventType.USED]
    assert [i["summary"] for i in await _items(hass)] == ["Skyr"]


async def test_delete_throws_away(
    hass: HomeAssistant, manager: KitchenManager, skyr: Product
) -> None:
    """Deleting a row throws its packages away."""
    await hass.services.async_call(
        TODO_DOMAIN,
        "remove_item",
        {"entity_id": FRIDGE, "item": ["Skyr ×2", "Skyr"]},
        blocking=True,
    )
    assert manager.inventory.packages(Location.FRIDGE) == []
    assert manager.inventory.history[-1].type is EventType.DISCARDED


async def test_change_due_date(
    hass: HomeAssistant, manager: KitchenManager, skyr: Product
) -> None:
    """A new due date becomes the packages' expiry date; rows can merge."""
    await hass.services.async_call(
        TODO_DOMAIN,
        "update_item",
        {"entity_id": FRIDGE, "item": "Skyr", "due_date": "2026-12-24"},
        blocking=True,
    )
    assert [(i["summary"], i["due"]) for i in await _items(hass)] == [
        ("Skyr ×3", "2026-12-24")
    ]
    await hass.services.async_call(
        TODO_DOMAIN,
        "update_item",
        {"entity_id": FRIDGE, "item": "Skyr ×3", "due_date": None},
        blocking=True,
    )
    items = await _items(hass)
    assert [(i["summary"], i.get("due")) for i in items] == [("Skyr ×3", None)]


async def test_rename(
    hass: HomeAssistant, manager: KitchenManager, skyr: Product
) -> None:
    """Renaming changes the product's name; the count can't change."""
    await hass.services.async_call(
        TODO_DOMAIN,
        "update_item",
        {"entity_id": FRIDGE, "item": "Skyr ×2", "rename": "Skyr natural ×2"},
        blocking=True,
    )
    assert skyr.name == "Skyr natural"
    await hass.services.async_call(
        TODO_DOMAIN,
        "update_item",
        {"entity_id": FRIDGE, "item": "Skyr natural", "rename": "Skyr"},
        blocking=True,
    )
    assert skyr.name == "Skyr"
    with pytest.raises(ServiceValidationError) as err:
        await hass.services.async_call(
            TODO_DOMAIN,
            "update_item",
            {"entity_id": FRIDGE, "item": "Skyr ×2", "rename": "Skyr ×5"},
            blocking=True,
        )
    assert err.value.translation_key == "only_name_editable"


async def test_create(
    hass: HomeAssistant, manager: KitchenManager, skyr: Product
) -> None:
    """Adding an item adds packages with the given or a suggested date."""
    await hass.services.async_call(
        TODO_DOMAIN,
        "add_item",
        {"entity_id": FRIDGE, "item": "skyr x2"},
        blocking=True,
    )
    # Skyr learned 14 days in the fridge from the last date entered.
    new = [p for p in manager.inventory.packages() if p.expires == date(2027, 1, 2)]
    assert len(new) == 3
    assert skyr.shelf_life_days == {Location.FRIDGE: 14}

    await hass.services.async_call(
        TODO_DOMAIN,
        "add_item",
        {"entity_id": "todo.kitchen_pantry", "item": "Rice", "due_date": "2027-12-01"},
        blocking=True,
    )
    rice = manager.inventory.find_product_by_name("rice")
    assert rice is not None
    assert rice.source == "manual"
    (package,) = manager.inventory.packages(Location.PANTRY)
    assert package.expires == date(2027, 12, 1)

    await hass.services.async_call(
        TODO_DOMAIN,
        "add_item",
        {"entity_id": "todo.kitchen_pantry", "item": "Salt"},
        blocking=True,
    )
    salt = manager.inventory.find_product_by_name("Salt")
    assert manager.inventory.packages_of_product(salt.id)[0].expires is None


async def test_unknown_row(hass: HomeAssistant, skyr: Product) -> None:
    """Rows from another list aren't found."""
    with pytest.raises(ServiceValidationError):
        await hass.services.async_call(
            TODO_DOMAIN,
            "update_item",
            {"entity_id": FRIDGE, "item": "Peas", "status": "completed"},
            blocking=True,
        )


def test_parse_summary() -> None:
    """Counts are read from "×2" or " x2" at the end."""
    assert parse_summary("Skyr ×2") == ("Skyr", 2)
    assert parse_summary("Skyr×3") == ("Skyr", 3)
    assert parse_summary("Eggs x 10") == ("Eggs", 10)
    assert parse_summary("Box2") == ("Box2", None)
    assert parse_summary(" Milk ") == ("Milk", None)
