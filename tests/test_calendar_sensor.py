"""Tests for Kitchen's calendar and sensors."""

from datetime import date

import pytest
from freezegun.api import FrozenDateTimeFactory
from homeassistant.core import HomeAssistant
from pytest_homeassistant_custom_component.common import (
    MockConfigEntry,
    async_fire_time_changed,
)

from custom_components.kitchen.const import CONF_WARNING_DAYS
from custom_components.kitchen.manager import KitchenManager
from custom_components.kitchen.model import Location, Product

CALENDAR = "calendar.kitchen_expiry"


@pytest.fixture
def stocked(manager: KitchenManager) -> KitchenManager:
    """Fill the kitchen: one expired, two expiring soon, two later, one undated."""
    milk = manager.inventory.add_product(Product(name="Milk"))
    skyr = manager.inventory.add_product(Product(name="Skyr"))
    peas = manager.inventory.add_product(Product(name="Peas"))
    manager.async_add(
        location=Location.FRIDGE, product_id=milk.id, expires=date(2026, 12, 18)
    )
    manager.async_add(
        location=Location.FRIDGE,
        product_id=skyr.id,
        count=2,
        expires=date(2026, 12, 21),
    )
    manager.async_add(
        location=Location.FREEZER, product_id=peas.id, expires=date(2027, 6, 1)
    )
    manager.async_add(
        location=Location.PANTRY, product_id=skyr.id, expires=date(2026, 12, 24)
    )
    manager.async_add(location=Location.PANTRY, product_id=peas.id)
    return manager


async def test_sensors(hass: HomeAssistant, stocked: KitchenManager) -> None:
    """Sensors count packages, in total and per location."""
    await hass.async_block_till_done()
    items = hass.states.get("sensor.kitchen_items")
    assert items.state == "6"
    assert items.attributes["fridge"] == 3
    assert items.attributes["freezer"] == 1
    assert items.attributes["pantry"] == 2
    assert items.attributes["unit_of_measurement"] == "packages"
    assert items.attributes["state_class"] == "measurement"
    assert "packages" not in items.attributes

    soon = hass.states.get("sensor.kitchen_expiring_soon")
    assert soon.state == "2"
    assert soon.attributes["fridge"] == 2
    assert [p["days_left"] for p in soon.attributes["packages"]] == [2, 2]
    assert soon.attributes["packages"][0]["name"] == "Skyr"

    expired = hass.states.get("sensor.kitchen_expired")
    assert expired.state == "1"
    assert expired.attributes["packages"] == [
        {
            "package_id": stocked.expired()[0].id,
            "name": "Milk",
            "location": "fridge",
            "expires": "2026-12-18",
            "days_left": -1,
        }
    ]


@pytest.mark.parametrize("options", [{CONF_WARNING_DAYS: 5}])
async def test_warning_window_option(
    hass: HomeAssistant, stocked: KitchenManager
) -> None:
    """The warning window comes from the options."""
    await hass.async_block_till_done()
    assert hass.states.get("sensor.kitchen_expiring_soon").state == "3"


async def test_midnight_refresh(
    hass: HomeAssistant, stocked: KitchenManager, freezer: FrozenDateTimeFactory
) -> None:
    """Sensors move on at local midnight without any change to the inventory."""
    await hass.async_block_till_done()
    # 2026-12-22 00:00 in Warsaw: the skyr in the fridge expired yesterday.
    freezer.move_to("2026-12-21 23:00:00+00:00")
    async_fire_time_changed(hass)
    await hass.async_block_till_done()
    assert hass.states.get("sensor.kitchen_expired").state == "3"
    assert hass.states.get("sensor.kitchen_expiring_soon").state == "1"


async def test_calendar(
    hass: HomeAssistant,
    entry: MockConfigEntry,
    stocked: KitchenManager,
    freezer: FrozenDateTimeFactory,
) -> None:
    """Each dated row is one all-day event."""
    await hass.async_block_till_done()
    state = hass.states.get(CALENDAR)
    assert state.attributes["friendly_name"] == "Kitchen Expiry"
    # Nothing expires today; the next event is the skyr.
    assert state.state == "off"
    assert state.attributes["message"] == "Skyr ×2"
    assert state.attributes["all_day"] is True
    assert state.attributes["location"] == "fridge"

    result = await hass.services.async_call(
        "calendar",
        "get_events",
        {
            "entity_id": CALENDAR,
            "start_date_time": "2026-12-01T00:00:00+01:00",
            "end_date_time": "2026-12-31T00:00:00+01:00",
        },
        blocking=True,
        return_response=True,
    )
    events = result[CALENDAR]["events"]
    assert [(e["summary"], e["start"], e["end"], e["location"]) for e in events] == [
        ("Milk", "2026-12-18", "2026-12-19", "fridge"),
        ("Skyr ×2", "2026-12-21", "2026-12-22", "fridge"),
        ("Skyr", "2026-12-24", "2026-12-25", "pantry"),
    ]

    freezer.move_to("2026-12-20 23:00:01+00:00")
    async_fire_time_changed(hass)
    await hass.async_block_till_done()
    assert hass.states.get(CALENDAR).state == "on"


async def test_calendar_empty(hass: HomeAssistant, entry: MockConfigEntry) -> None:
    """With nothing dated, the calendar has no event."""
    state = hass.states.get(CALENDAR)
    assert state.state == "off"
    assert "message" not in state.attributes
