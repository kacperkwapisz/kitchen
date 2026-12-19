"""Tests for Kitchen's actions and events."""

import re
from datetime import date
from typing import Any

import pytest
from homeassistant.core import Context, Event, HomeAssistant
from homeassistant.exceptions import ServiceValidationError
from pytest_homeassistant_custom_component.common import (
    MockConfigEntry,
    MockUser,
    async_capture_events,
)
from pytest_homeassistant_custom_component.test_util.aiohttp import (
    AiohttpClientMocker,
)

from custom_components.kitchen.const import DOMAIN
from custom_components.kitchen.manager import KitchenManager
from custom_components.kitchen.model import Location, Product

OFF = "https://world.openfoodfacts.org/api/v3/product/{}"
UPC = "https://api.upcitemdb.com/prod/trial/lookup"
SKYR_CODE = "5900000000017"


async def _call(hass: HomeAssistant, service: str, **data: Any) -> Any:
    return await hass.services.async_call(
        DOMAIN, service, data, blocking=True, return_response=True
    )


@pytest.fixture
def skyr(manager: KitchenManager) -> Product:
    """Skyr, known to Kitchen by barcode, with a learned fridge shelf life."""
    product = manager.inventory.add_product(
        Product(name="Skyr", barcode=SKYR_CODE, category="dairy")
    )
    product.shelf_life_days[Location.FRIDGE] = 14
    return product


@pytest.fixture
def unknown_barcodes(aioclient_mock: AiohttpClientMocker) -> None:
    """Neither database knows any barcode."""
    aioclient_mock.get(
        re.compile(r"openfoodfacts"),
        status=404,
        json={"status": "failure", "result": {"id": "product_not_found"}},
    )
    aioclient_mock.get(UPC, json={"code": "OK", "total": 0, "items": []})


async def test_add_item_by_name(
    hass: HomeAssistant, manager: KitchenManager, skyr: Product
) -> None:
    """Adding by name reuses the product and suggests a date."""
    added = async_capture_events(hass, "kitchen_item_added")
    result = await _call(hass, "add_item", name="skyr", count=2)
    packages = result["packages"]
    assert len(packages) == 2
    assert {p["expires"] for p in packages} == {"2027-01-02"}
    assert {p["product_id"] for p in packages} == {skyr.id}
    assert [e.data["name"] for e in added] == ["Skyr", "Skyr"]
    assert added[0].data["location"] == "fridge"
    assert added[0].data["expires"] == "2027-01-02"

    result = await _call(
        hass,
        "add_item",
        name="Flour",
        location="pantry",
        quantity=1000,
        expires="2027-09-01",
    )
    (package,) = result["packages"]
    assert package["quantity"] == 1000
    assert package["location"] == "pantry"
    assert package["expires"] == "2027-09-01"


async def test_add_item_by_barcode(
    hass: HomeAssistant,
    manager: KitchenManager,
    skyr: Product,
    unknown_barcodes: None,
) -> None:
    """Barcodes are looked up; unknown ones need a name."""
    result = await _call(hass, "add_item", barcode=SKYR_CODE, location="freezer")
    assert result["packages"][0]["product_id"] == skyr.id
    # Nothing learned for the freezer, so dairy's category default (90 days) applies.
    assert result["packages"][0]["expires"] == "2027-03-19"

    with pytest.raises(ServiceValidationError) as err:
        await _call(hass, "add_item", barcode="5900000000000")
    assert err.value.translation_key == "unknown_barcode"

    result = await _call(hass, "add_item", barcode="5900000000000", name="Kefir")
    kefir = manager.inventory.get_product_by_barcode("5900000000000")
    assert kefir is not None
    assert kefir.name == "Kefir"
    assert result["packages"][0]["expires"] is None

    with pytest.raises(ServiceValidationError) as err:
        await _call(hass, "add_item", barcode="abc")
    assert err.value.translation_key == "invalid_barcode"


async def test_consume(
    hass: HomeAssistant,
    manager: KitchenManager,
    skyr: Product,
    hass_admin_user: MockUser,
) -> None:
    """Consume by package or by barcode, which takes the soonest date."""
    consumed = async_capture_events(hass, "kitchen_item_consumed")
    _, (later,) = manager.async_add(
        location=Location.FRIDGE, product_id=skyr.id, expires=date(2027, 1, 5)
    )
    _, (sooner,) = manager.async_add(
        location=Location.FRIDGE, product_id=skyr.id, expires=date(2026, 12, 22)
    )
    _, (pantry,) = manager.async_add(
        location=Location.PANTRY, product_id=skyr.id, expires=date(2026, 12, 20)
    )

    result = await _call(hass, "consume", barcode=SKYR_CODE, location="fridge")
    assert result == {"package": None}
    assert consumed[-1].data == {
        "package_id": sooner.id,
        "product_id": skyr.id,
        "name": "Skyr",
        "location": "fridge",
        "used_up": True,
        "discarded": False,
        "user_id": None,
    }

    result = await _call(hass, "consume", barcode=SKYR_CODE)
    assert consumed[-1].data["package_id"] == pantry.id

    await hass.services.async_call(
        DOMAIN,
        "consume",
        {"package_id": later.id, "amount": 0.25},
        blocking=True,
        context=Context(user_id=hass_admin_user.id),
    )
    assert later.quantity == 0.75
    assert consumed[-1].data["used_up"] is False
    assert consumed[-1].data["user_id"] == hass_admin_user.id

    with pytest.raises(ServiceValidationError) as err:
        await _call(hass, "consume", barcode=SKYR_CODE, location="pantry")
    assert err.value.translation_key == "not_in_stock"
    with pytest.raises(ServiceValidationError) as err:
        await _call(hass, "consume", package_id="missing")
    assert err.value.translation_key == "package_not_found"


async def test_consume_needs_exactly_one_target(
    hass: HomeAssistant, entry: MockConfigEntry
) -> None:
    """Either a package or a barcode."""
    with pytest.raises(Exception, match="package_id"):
        await _call(hass, "consume", package_id="a", barcode="5900000000000")


async def test_adjust_stock(
    hass: HomeAssistant, manager: KitchenManager, skyr: Product
) -> None:
    """Adjusting sets the quantity; zero uses the package up."""
    _, (package,) = manager.async_add(
        location=Location.FRIDGE, product_id=skyr.id, quantity=6
    )
    result = await _call(hass, "adjust_stock", package_id=package.id, quantity=2)
    assert result["package"]["quantity"] == 2
    result = await _call(hass, "adjust_stock", package_id=package.id, quantity=0)
    assert result == {"package": None}
    assert manager.inventory.packages() == []
    with pytest.raises(ServiceValidationError):
        await _call(hass, "adjust_stock", package_id=package.id, quantity=1)


async def test_scan(
    hass: HomeAssistant,
    manager: KitchenManager,
    skyr: Product,
    aioclient_mock: AiohttpClientMocker,
) -> None:
    """Scanning in adds one package; scanning out uses the soonest one up."""
    results: list[Event] = async_capture_events(hass, "kitchen_scan_result")
    aioclient_mock.get(
        OFF.format("4001686301265"),
        json={
            "status": "success",
            "result": {"id": "product_found"},
            "product": {"product_name": "Goldbären", "categories_tags": []},
        },
    )
    aioclient_mock.get(
        OFF.format("5900000000000"),
        status=404,
        json={"status": "failure", "result": {"id": "product_not_found"}},
    )
    aioclient_mock.get(UPC, json={"code": "OK", "total": 0, "items": []})

    assert await _call(hass, "scan", barcode=SKYR_CODE, mode="in") == {
        "result": "added",
        "name": "Skyr",
    }
    (package,) = manager.inventory.packages(Location.FRIDGE)
    assert package.expires == date(2027, 1, 2)
    assert skyr.shelf_life_days == {Location.FRIDGE: 14}

    result = await _call(
        hass, "scan", barcode="4001686301265", mode="in", location="pantry"
    )
    assert result == {"result": "added", "name": "Goldbären"}
    bears = manager.inventory.get_product_by_barcode("4001686301265")
    assert bears is not None
    assert bears.source == "open_food_facts"
    assert manager.inventory.packages_of_product(bears.id)[0].location == "pantry"

    assert await _call(hass, "scan", barcode="5900000000000", mode="in") == {
        "result": "unknown",
        "name": None,
    }
    assert await _call(hass, "scan", barcode=SKYR_CODE, mode="out") == {
        "result": "consumed",
        "name": "Skyr",
    }
    assert await _call(hass, "scan", barcode=SKYR_CODE, mode="out") == {
        "result": "not_in_stock",
        "name": "Skyr",
    }
    assert await _call(hass, "scan", barcode="5900000000000", mode="out") == {
        "result": "unknown",
        "name": None,
    }
    assert [(e.data["result"], e.data["mode"]) for e in results] == [
        ("added", "in"),
        ("added", "in"),
        ("unknown", "in"),
        ("consumed", "out"),
        ("not_in_stock", "out"),
        ("unknown", "out"),
    ]
    assert results[0].data == {
        "barcode": SKYR_CODE,
        "mode": "in",
        "result": "added",
        "name": "Skyr",
    }


async def test_actions_need_a_loaded_entry(
    hass: HomeAssistant, entry: MockConfigEntry
) -> None:
    """Actions fail with a clear error while Kitchen is unloaded."""
    assert await hass.config_entries.async_unload(entry.entry_id)
    with pytest.raises(ServiceValidationError) as err:
        await _call(hass, "add_item", name="Milk")
    assert err.value.translation_key == "not_loaded"
