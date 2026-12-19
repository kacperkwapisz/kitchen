"""Tests for the daily expiry report and the shopping-list hand-off."""

from datetime import date
from unittest.mock import patch

import pytest
from freezegun.api import FrozenDateTimeFactory
from homeassistant.core import HomeAssistant
from pytest_homeassistant_custom_component.common import (
    MockConfigEntry,
    async_capture_events,
    async_fire_time_changed,
    async_mock_service,
)

from custom_components.kitchen.const import (
    CONF_NOTIFY_TARGETS,
    CONF_NOTIFY_TIME,
    CONF_SHOPPING_LIST,
)
from custom_components.kitchen.manager import KitchenManager, notification_message
from custom_components.kitchen.model import Location, Product


@pytest.fixture
def stocked(manager: KitchenManager) -> KitchenManager:
    """One expired package, two expiring tomorrow and one far off."""
    milk = manager.inventory.add_product(Product(name="Milk"))
    skyr = manager.inventory.add_product(Product(name="Skyr"))
    manager.async_add(
        location=Location.FRIDGE, product_id=milk.id, expires=date(2026, 12, 17)
    )
    manager.async_add(
        location=Location.FRIDGE,
        product_id=skyr.id,
        count=2,
        expires=date(2026, 12, 20),
    )
    manager.async_add(
        location=Location.FREEZER, product_id=skyr.id, expires=date(2027, 3, 1)
    )
    return manager


@pytest.mark.parametrize(
    "options",
    [{CONF_NOTIFY_TIME: "18:30:00", CONF_NOTIFY_TARGETS: ["notify.phone"]}],
)
async def test_daily_report(
    hass: HomeAssistant, stocked: KitchenManager, freezer: FrozenDateTimeFactory
) -> None:
    """At the set time Kitchen fires kitchen_expiring and sends one message."""
    events = async_capture_events(hass, "kitchen_expiring")
    sent = async_mock_service(hass, "notify", "send_message")

    # 09:00 is the default; with 18:30 set nothing happens then.
    freezer.move_to("2026-12-19 08:00:01+00:00")
    async_fire_time_changed(hass)
    await hass.async_block_till_done()
    assert events == []

    freezer.move_to("2026-12-19 17:30:00+00:00")
    async_fire_time_changed(hass)
    await hass.async_block_till_done()

    assert len(events) == 1
    packages = events[0].data["packages"]
    assert [(p["name"], p["days_left"]) for p in packages] == [
        ("Milk", -2),
        ("Skyr", 1),
        ("Skyr", 1),
    ]
    assert packages[0]["location"] == "fridge"
    assert packages[0]["expires"] == "2026-12-17"
    assert len(sent) == 1
    assert sent[0].data["entity_id"] == ["notify.phone"]
    assert sent[0].data["title"] == "Kitchen"
    assert sent[0].data["message"] == (
        "Expired:\n- Milk (fridge, 2 days ago)\n\n"
        "Expiring soon:\n- Skyr ×2 (fridge, tomorrow)"
    )


async def test_daily_report_without_targets(
    hass: HomeAssistant, stocked: KitchenManager, freezer: FrozenDateTimeFactory
) -> None:
    """Without targets the event still fires at 09:00, and nothing is sent."""
    events = async_capture_events(hass, "kitchen_expiring")
    sent = async_mock_service(hass, "notify", "send_message")
    freezer.move_to("2026-12-20 08:00:00+00:00")
    async_fire_time_changed(hass)
    await hass.async_block_till_done()
    assert len(events) == 1
    assert sent == []


async def test_options_change_reschedules(
    hass: HomeAssistant,
    entry: MockConfigEntry,
    freezer: FrozenDateTimeFactory,
) -> None:
    """A new report time applies without reloading."""
    events = async_capture_events(hass, "kitchen_expiring")
    hass.config_entries.async_update_entry(
        entry, options={CONF_NOTIFY_TIME: "07:15:00"}
    )
    await hass.async_block_till_done()
    freezer.move_to("2026-12-20 06:15:00+00:00")
    async_fire_time_changed(hass)
    await hass.async_block_till_done()
    assert len(events) == 1
    assert events[0].data == {"packages": []}


def test_notification_message() -> None:
    """Days read naturally."""
    report = [
        {"name": "A", "location": "pantry", "days_left": -1},
        {"name": "B", "location": "fridge", "days_left": 0},
        {"name": "C", "location": "freezer", "days_left": 3},
    ]
    assert notification_message(report) == (
        "Expired:\n- A (pantry, yesterday)\n\n"
        "Expiring soon:\n- B (fridge, today)\n- C (freezer, in 3 days)"
    )


@pytest.fixture
async def shopping_list(hass: HomeAssistant) -> str:
    """Set up Home Assistant's Shopping list without touching the disk."""
    with (
        patch(
            "homeassistant.components.shopping_list.common.ShoppingData.save",
        ),
        patch(
            "homeassistant.components.shopping_list.common.load_json_array",
            return_value=[],
        ),
    ):
        entry = MockConfigEntry(domain="shopping_list")
        entry.add_to_hass(hass)
        assert await hass.config_entries.async_setup(entry.entry_id)
        await hass.async_block_till_done()
        yield "todo.shopping_list"


async def _shopping_items(hass: HomeAssistant) -> list[str]:
    result = await hass.services.async_call(
        "todo",
        "get_items",
        {"entity_id": "todo.shopping_list"},
        blocking=True,
        return_response=True,
    )
    return [item["summary"] for item in result["todo.shopping_list"]["items"]]


@pytest.mark.parametrize("options", [{CONF_SHOPPING_LIST: "todo.shopping_list"}])
async def test_shopping_list_hand_off(
    hass: HomeAssistant, shopping_list: str, manager: KitchenManager
) -> None:
    """When the last package goes, the product goes on the shopping list once."""
    skyr = manager.inventory.add_product(Product(name="Skyr"))
    milk = manager.inventory.add_product(Product(name="Milk"))
    _, skyr_packages = manager.async_add(
        location=Location.FRIDGE, product_id=skyr.id, count=2, quantity=2
    )
    _, (milk_package,) = manager.async_add(location=Location.FRIDGE, product_id=milk.id)

    manager.async_consume(skyr_packages[0].id, amount=1)
    manager.async_consume(skyr_packages[0].id)
    await hass.async_block_till_done()
    assert await _shopping_items(hass) == []

    manager.async_consume(skyr_packages[1].id)
    await hass.async_block_till_done()
    assert await _shopping_items(hass) == ["Skyr"]

    # Already on the list (any case): not added twice.
    _, (again,) = manager.async_add(location=Location.FRIDGE, product_id=skyr.id)
    manager.inventory.update_product(skyr.id, name="skyr")
    manager.async_consume(again.id)
    await hass.async_block_till_done()
    assert await _shopping_items(hass) == ["Skyr"]

    # Throwing the last one away counts too.
    manager.async_discard(milk_package.id)
    await hass.async_block_till_done()
    assert await _shopping_items(hass) == ["Skyr", "Milk"]


@pytest.mark.parametrize("options", [{CONF_SHOPPING_LIST: "todo.missing"}])
async def test_shopping_list_missing(
    hass: HomeAssistant, manager: KitchenManager, caplog: pytest.LogCaptureFixture
) -> None:
    """A missing shopping list is logged, not raised."""
    product = manager.inventory.add_product(Product(name="Skyr"))
    _, (package,) = manager.async_add(location=Location.FRIDGE, product_id=product.id)
    manager.async_consume(package.id)
    await hass.async_block_till_done()
    assert "Could not add Skyr to todo.missing" in caplog.text
