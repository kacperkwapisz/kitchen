"""Kitchen's actions: add_item, consume, adjust_stock and scan."""

from __future__ import annotations

from typing import Any

import probatio
from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import (
    HomeAssistant,
    ServiceCall,
    ServiceResponse,
    SupportsResponse,
    callback,
)
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers import config_validation as cv

from .const import DOMAIN
from .manager import KitchenManager, LookupFailedError, clean_barcode
from .model import Location, Package, UnknownPackageError

SERVICE_ADD_ITEM = "add_item"
SERVICE_CONSUME = "consume"
SERVICE_ADJUST_STOCK = "adjust_stock"
SERVICE_SCAN = "scan"

ATTR_BARCODE = "barcode"
ATTR_NAME = "name"
ATTR_LOCATION = "location"
ATTR_QUANTITY = "quantity"
ATTR_COUNT = "count"
ATTR_EXPIRES = "expires"
ATTR_PACKAGE_ID = "package_id"
ATTR_AMOUNT = "amount"
ATTR_MODE = "mode"

LOCATION = probatio.All(cv.string, probatio.Coerce(Location))
POSITIVE = probatio.All(
    probatio.Coerce(float), probatio.Range(min=0, min_included=False)
)

ADD_ITEM_SCHEMA = probatio.All(
    probatio.Schema(
        {
            probatio.Optional(ATTR_BARCODE): cv.string,
            probatio.Optional(ATTR_NAME): probatio.All(
                cv.string, str.strip, probatio.Length(min=1)
            ),
            probatio.Optional(ATTR_LOCATION, default=str(Location.FRIDGE)): LOCATION,
            probatio.Optional(ATTR_QUANTITY, default=1.0): POSITIVE,
            probatio.Optional(ATTR_COUNT, default=1): probatio.All(
                probatio.Coerce(int), probatio.Range(min=1, max=100)
            ),
            probatio.Optional(ATTR_EXPIRES): cv.date,
        }
    ),
    probatio.AtLeastOne(ATTR_BARCODE, ATTR_NAME),
)

CONSUME_SCHEMA = probatio.All(
    probatio.Schema(
        {
            probatio.Optional(ATTR_PACKAGE_ID): cv.string,
            probatio.Optional(ATTR_BARCODE): cv.string,
            probatio.Optional(ATTR_LOCATION): LOCATION,
            probatio.Optional(ATTR_AMOUNT): POSITIVE,
        }
    ),
    probatio.ExactlyOne(ATTR_PACKAGE_ID, ATTR_BARCODE),
)

ADJUST_STOCK_SCHEMA = probatio.Schema(
    {
        probatio.Required(ATTR_PACKAGE_ID): cv.string,
        probatio.Required(ATTR_QUANTITY): probatio.All(
            probatio.Coerce(float), probatio.Range(min=0)
        ),
    }
)

SCAN_SCHEMA = probatio.Schema(
    {
        probatio.Required(ATTR_BARCODE): cv.string,
        probatio.Required(ATTR_MODE): probatio.In({"in", "out"}),
        probatio.Optional(ATTR_LOCATION): LOCATION,
    }
)


def _manager(hass: HomeAssistant) -> KitchenManager:
    entry = hass.config_entries.async_entries(DOMAIN)
    if not entry or entry[0].state is not ConfigEntryState.LOADED:
        raise ServiceValidationError(
            translation_domain=DOMAIN, translation_key="not_loaded"
        )
    return entry[0].runtime_data


def _package_dict(package: Package | None) -> dict[str, Any] | None:
    return package.to_dict() if package else None


def _package_not_found(package_id: str) -> ServiceValidationError:
    return ServiceValidationError(
        translation_domain=DOMAIN,
        translation_key="package_not_found",
        translation_placeholders={"package_id": package_id},
    )


async def _async_add_item(call: ServiceCall) -> ServiceResponse:
    manager = _manager(call.hass)
    data = call.data
    product_id: str | None = None
    product: dict[str, Any] | None = None
    if barcode := data.get(ATTR_BARCODE):
        try:
            found = await manager.async_lookup(barcode)
        except ValueError as err:
            raise ServiceValidationError(
                translation_domain=DOMAIN,
                translation_key="invalid_barcode",
                translation_placeholders={"barcode": barcode},
            ) from err
        except LookupFailedError:
            found = None
        if found is not None and found.product is not None:
            product_id = found.product.id
        elif found is not None and found.suggestion is not None:
            product = dict(found.suggestion)
            if name := data.get(ATTR_NAME):
                product["name"] = name
        elif name := data.get(ATTR_NAME):
            product = {"name": name, "barcode": barcode}
        else:
            raise ServiceValidationError(
                translation_domain=DOMAIN,
                translation_key="unknown_barcode",
                translation_placeholders={"barcode": barcode},
            )
    else:
        name = data[ATTR_NAME]
        if existing := manager.inventory.find_product_by_name(name):
            product_id = existing.id
        else:
            product = {"name": name}
    _, packages = manager.async_add(
        location=data[ATTR_LOCATION],
        product_id=product_id,
        product=product,
        quantity=data[ATTR_QUANTITY],
        count=data[ATTR_COUNT],
        expires=data.get(ATTR_EXPIRES),
        user_id=call.context.user_id,
        suggest=ATTR_EXPIRES not in data,
    )
    return {"packages": [p.to_dict() for p in packages]}


async def _async_consume(call: ServiceCall) -> ServiceResponse:
    manager = _manager(call.hass)
    data = call.data
    if not (package_id := data.get(ATTR_PACKAGE_ID)):
        barcode = data[ATTR_BARCODE]
        product = manager.inventory.get_product_by_barcode(clean_barcode(barcode))
        packages = (
            manager.inventory.packages_of_product(product.id, data.get(ATTR_LOCATION))
            if product
            else []
        )
        if not packages:
            raise ServiceValidationError(
                translation_domain=DOMAIN,
                translation_key="not_in_stock",
                translation_placeholders={"barcode": barcode},
            )
        package_id = packages[0].id
    try:
        left, _ = manager.async_consume(
            package_id, amount=data.get(ATTR_AMOUNT), user_id=call.context.user_id
        )
    except UnknownPackageError as err:
        raise _package_not_found(package_id) from err
    return {"package": _package_dict(left)}


async def _async_adjust_stock(call: ServiceCall) -> ServiceResponse:
    manager = _manager(call.hass)
    package_id = call.data[ATTR_PACKAGE_ID]
    quantity = call.data[ATTR_QUANTITY]
    user_id = call.context.user_id
    try:
        if quantity == 0:
            left, _ = manager.async_consume(package_id, user_id=user_id)
        else:
            left, _ = manager.async_edit(package_id, quantity=quantity, user_id=user_id)
    except UnknownPackageError as err:
        raise _package_not_found(package_id) from err
    return {"package": _package_dict(left)}


async def _async_scan(call: ServiceCall) -> ServiceResponse:
    return await _manager(call.hass).async_scan(
        call.data[ATTR_BARCODE],
        call.data[ATTR_MODE],
        call.data.get(ATTR_LOCATION),
        user_id=call.context.user_id,
    )


@callback
def async_setup_services(hass: HomeAssistant) -> None:
    """Register Kitchen's actions."""
    for name, handler, schema in (
        (SERVICE_ADD_ITEM, _async_add_item, ADD_ITEM_SCHEMA),
        (SERVICE_CONSUME, _async_consume, CONSUME_SCHEMA),
        (SERVICE_ADJUST_STOCK, _async_adjust_stock, ADJUST_STOCK_SCHEMA),
        (SERVICE_SCAN, _async_scan, SCAN_SCHEMA),
    ):
        hass.services.async_register(
            DOMAIN,
            name,
            handler,
            schema=schema,
            supports_response=SupportsResponse.OPTIONAL,
        )
