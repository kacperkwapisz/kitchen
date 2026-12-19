"""Kitchen's WebSocket API for its panel and cards (see docs/api.md)."""

from __future__ import annotations

import base64
import binascii
from collections.abc import Awaitable, Callable
from functools import wraps
from typing import Any

import probatio
from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.dispatcher import async_dispatcher_connect

from .const import DOMAIN, SIGNAL_UPDATED
from .manager import (
    KitchenManager,
    LookupFailedError,
    NotConfiguredError,
    ReadDateError,
)
from .model import (
    KEEP,
    LABELS,
    Location,
    ProductInStockError,
    UndoConflictError,
    UnknownEventError,
    UnknownPackageError,
    UnknownProductError,
)

ERR_NOT_FOUND = "not_found"
ERR_UNDO_CONFLICT = "undo_conflict"
ERR_IN_STOCK = "in_stock"
ERR_INVALID = "invalid"
ERR_LOOKUP_FAILED = "lookup_failed"
ERR_NOT_CONFIGURED = "not_configured"
ERR_READ_FAILED = "read_failed"
ERR_NOT_LOADED = "not_loaded"

MAX_IMAGE_BYTES = 10 * 1024 * 1024

LOCATION = probatio.All(cv.string, probatio.Coerce(Location))
POSITIVE = probatio.All(
    probatio.Coerce(float), probatio.Range(min=0, min_included=False)
)

type Handler = Callable[
    [HomeAssistant, websocket_api.ActiveConnection, dict[str, Any], KitchenManager],
    Awaitable[None] | None,
]


def get_manager(hass: HomeAssistant) -> KitchenManager | None:
    """Return the loaded Kitchen entry's manager."""
    entries = hass.config_entries.async_loaded_entries(DOMAIN)
    return entries[0].runtime_data if entries else None


def _errors(msg_id: int, connection: websocket_api.ActiveConnection, err: Exception):
    """Send the WebSocket error for a Kitchen exception, or re-raise it."""
    match err:
        case UnknownProductError() | UnknownPackageError() | UnknownEventError():
            connection.send_error(msg_id, ERR_NOT_FOUND, f"Not found: {err}")
        case UndoConflictError():
            connection.send_error(msg_id, ERR_UNDO_CONFLICT, str(err))
        case ProductInStockError():
            connection.send_error(
                msg_id, ERR_IN_STOCK, "Use up or throw away its packages first"
            )
        case LookupFailedError():
            connection.send_error(msg_id, ERR_LOOKUP_FAILED, str(err))
        case NotConfiguredError():
            connection.send_error(
                msg_id, ERR_NOT_CONFIGURED, "No AI Task entity is set up in Kitchen"
            )
        case ReadDateError():
            connection.send_error(msg_id, ERR_READ_FAILED, str(err))
        case ValueError():
            connection.send_error(msg_id, ERR_INVALID, str(err))
        case _:
            raise err


def kitchen_command(func: Handler) -> websocket_api.WebSocketCommandHandler:
    """Run a command with the manager and turn Kitchen errors into error codes."""

    @wraps(func)
    async def handler(
        hass: HomeAssistant,
        connection: websocket_api.ActiveConnection,
        msg: dict[str, Any],
    ) -> None:
        if (manager := get_manager(hass)) is None:
            connection.send_error(msg["id"], ERR_NOT_LOADED, "Kitchen is not loaded")
            return
        try:
            result = func(hass, connection, msg, manager)
            if result is not None:
                await result
        except (
            UnknownProductError,
            UnknownPackageError,
            UnknownEventError,
            UndoConflictError,
            ProductInStockError,
            LookupFailedError,
            NotConfiguredError,
            ReadDateError,
            ValueError,
        ) as err:
            _errors(msg["id"], connection, err)

    return websocket_api.async_response(handler)


def _user_id(connection: websocket_api.ActiveConnection) -> str | None:
    return connection.user.id if connection.user else None


@callback
def async_register_websocket_commands(hass: HomeAssistant) -> None:
    """Register Kitchen's WebSocket commands."""
    for command in (
        ws_inventory,
        ws_subscribe,
        ws_history,
        ws_lookup,
        ws_suggest_expiry,
        ws_add,
        ws_update_product,
        ws_set_photo,
        ws_delete_product,
        ws_consume,
        ws_discard,
        ws_move,
        ws_open,
        ws_edit,
        ws_undo,
        ws_read_date,
    ):
        websocket_api.async_register_command(hass, command)


@websocket_api.websocket_command({probatio.Required("type"): "kitchen/inventory"})
@kitchen_command
def ws_inventory(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    manager: KitchenManager,
) -> None:
    """Return all products and packages."""
    connection.send_result(msg["id"], manager.snapshot())


@websocket_api.websocket_command({probatio.Required("type"): "kitchen/subscribe"})
@kitchen_command
def ws_subscribe(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    manager: KitchenManager,
) -> None:
    """Send the inventory now and again after every change."""

    @callback
    def send_update() -> None:
        if (current := get_manager(hass)) is not None:
            connection.send_event(msg["id"], current.snapshot())

    connection.subscriptions[msg["id"]] = async_dispatcher_connect(
        hass, SIGNAL_UPDATED, send_update
    )
    connection.send_result(msg["id"])
    connection.send_event(msg["id"], manager.snapshot())


@websocket_api.websocket_command(
    {
        probatio.Required("type"): "kitchen/history",
        probatio.Optional("limit", default=50): probatio.All(
            int, probatio.Range(min=1, max=500)
        ),
        probatio.Optional("before"): cv.string,
    }
)
@kitchen_command
def ws_history(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    manager: KitchenManager,
) -> None:
    """Return history events, newest first."""
    events = manager.inventory.history_page(msg["limit"], msg.get("before"))
    connection.send_result(msg["id"], {"events": [e.to_dict() for e in events]})


@websocket_api.websocket_command(
    {
        probatio.Required("type"): "kitchen/lookup",
        probatio.Required("barcode"): cv.string,
    }
)
@kitchen_command
async def ws_lookup(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    manager: KitchenManager,
) -> None:
    """Find a barcode in Kitchen, then in Open Food Facts and UPCitemdb."""
    result = await manager.async_lookup(msg["barcode"])
    connection.send_result(msg["id"], result.as_dict())


@websocket_api.websocket_command(
    {
        probatio.Required("type"): "kitchen/suggest_expiry",
        probatio.Exclusive("product_id", "subject"): cv.string,
        probatio.Exclusive("category", "subject"): cv.string,
        probatio.Required("location"): LOCATION,
    }
)
@kitchen_command
def ws_suggest_expiry(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    manager: KitchenManager,
) -> None:
    """Suggest an expiry date for a product, or a category, in a location."""
    if "product_id" not in msg and "category" not in msg:
        connection.send_error(
            msg["id"], websocket_api.ERR_INVALID_FORMAT, "Send product_id or category"
        )
        return
    product = (
        manager.inventory.get_product(msg["product_id"])
        if "product_id" in msg
        else None
    )
    connection.send_result(
        msg["id"],
        manager.suggest_expiry(product, msg["location"], msg.get("category")),
    )


LABELS_SCHEMA = [probatio.In(LABELS)]

PRODUCT_SCHEMA = probatio.Schema(
    {
        probatio.Required("name"): probatio.All(cv.string, probatio.Length(min=1)),
        probatio.Optional("barcode"): probatio.Any(None, cv.string),
        probatio.Optional("image_url"): probatio.Any(None, cv.string),
        probatio.Optional("category"): probatio.Any(None, cv.string),
        probatio.Optional("unit"): probatio.Any(None, cv.string),
        probatio.Optional("labels"): LABELS_SCHEMA,
    },
    extra=probatio.REMOVE_EXTRA,
)


@websocket_api.websocket_command(
    {
        probatio.Required("type"): "kitchen/add",
        probatio.Optional("product_id"): cv.string,
        probatio.Optional("product"): PRODUCT_SCHEMA,
        probatio.Required("location"): LOCATION,
        probatio.Optional("quantity"): POSITIVE,
        probatio.Optional("count", default=1): probatio.All(
            int, probatio.Range(min=1, max=100)
        ),
        probatio.Optional("expires"): probatio.Any(None, cv.date),
        probatio.Optional("opened"): probatio.Any(None, cv.date),
    }
)
@kitchen_command
def ws_add(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    manager: KitchenManager,
) -> None:
    """Add packages of a known or new product."""
    if ("product_id" in msg) == ("product" in msg):
        raise ValueError("Give either product_id or product")
    product, packages = manager.async_add(
        location=msg["location"],
        product_id=msg.get("product_id"),
        product=msg.get("product"),
        quantity=msg.get("quantity"),
        count=msg["count"],
        expires=msg.get("expires"),
        opened=msg.get("opened"),
        user_id=_user_id(connection),
    )
    connection.send_result(
        msg["id"],
        {"product": product.to_dict(), "packages": [p.to_dict() for p in packages]},
    )


@websocket_api.websocket_command(
    {
        probatio.Required("type"): "kitchen/update_product",
        probatio.Required("product_id"): cv.string,
        probatio.Optional("name"): probatio.All(cv.string, probatio.Length(min=1)),
        probatio.Optional("barcode"): probatio.Any(None, cv.string),
        probatio.Optional("image_url"): probatio.Any(None, cv.string),
        probatio.Optional("category"): probatio.Any(None, cv.string),
        probatio.Optional("unit"): probatio.All(cv.string, probatio.Length(min=1)),
        probatio.Optional("package_quantity"): probatio.Any(None, POSITIVE),
        probatio.Optional("labels"): LABELS_SCHEMA,
    }
)
@kitchen_command
def ws_update_product(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    manager: KitchenManager,
) -> None:
    """Change a product's details."""
    changes = {
        key: msg[key]
        for key in (
            "name",
            "barcode",
            "image_url",
            "category",
            "unit",
            "package_quantity",
            "labels",
        )
        if key in msg
    }
    product = manager.async_update_product(msg["product_id"], **changes)
    connection.send_result(msg["id"], {"product": product.to_dict()})


@websocket_api.websocket_command(
    {
        probatio.Required("type"): "kitchen/set_photo",
        probatio.Required("product_id"): cv.string,
        probatio.Required("image"): cv.string,
    }
)
@kitchen_command
async def ws_set_photo(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    manager: KitchenManager,
) -> None:
    """Store a photo of a product and use it as the product's image."""
    data = _decode_image(msg["image"])
    product = await manager.async_set_photo(msg["product_id"], data)
    connection.send_result(msg["id"], {"product": product.to_dict()})


@websocket_api.websocket_command(
    {
        probatio.Required("type"): "kitchen/delete_product",
        probatio.Required("product_id"): cv.string,
    }
)
@kitchen_command
def ws_delete_product(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    manager: KitchenManager,
) -> None:
    """Forget a product that has nothing in stock."""
    manager.async_delete_product(msg["product_id"])
    connection.send_result(msg["id"], {})


def _decode_image(image: str) -> bytes:
    """Decode a base64 image or `data:` URL."""
    if image.startswith("data:"):
        image = image.partition(",")[2]
    try:
        data = base64.b64decode(image, validate=True)
    except (binascii.Error, ValueError) as err:
        raise ValueError("image is not valid base64") from err
    if not data or len(data) > MAX_IMAGE_BYTES:
        raise ValueError("image is empty or too large")
    return data


@websocket_api.websocket_command(
    {
        probatio.Required("type"): "kitchen/consume",
        probatio.Required("package_id"): cv.string,
        probatio.Optional("amount"): POSITIVE,
    }
)
@kitchen_command
def ws_consume(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    manager: KitchenManager,
) -> None:
    """Use some or all of a package."""
    package, event_id = manager.async_consume(
        msg["package_id"], amount=msg.get("amount"), user_id=_user_id(connection)
    )
    connection.send_result(
        msg["id"],
        {"package": package.to_dict() if package else None, "event_id": event_id},
    )


@websocket_api.websocket_command(
    {
        probatio.Required("type"): "kitchen/discard",
        probatio.Required("package_id"): cv.string,
    }
)
@kitchen_command
def ws_discard(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    manager: KitchenManager,
) -> None:
    """Throw a package away."""
    event_id = manager.async_discard(msg["package_id"], user_id=_user_id(connection))
    connection.send_result(msg["id"], {"event_id": event_id})


@websocket_api.websocket_command(
    {
        probatio.Required("type"): "kitchen/move",
        probatio.Required("package_id"): cv.string,
        probatio.Required("location"): LOCATION,
    }
)
@kitchen_command
def ws_move(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    manager: KitchenManager,
) -> None:
    """Move a package to another location."""
    package, event_id = manager.async_move(
        msg["package_id"], msg["location"], user_id=_user_id(connection)
    )
    connection.send_result(
        msg["id"], {"package": package.to_dict(), "event_id": event_id}
    )


@websocket_api.websocket_command(
    {
        probatio.Required("type"): "kitchen/open",
        probatio.Required("package_id"): cv.string,
        probatio.Optional("on"): cv.date,
    }
)
@kitchen_command
def ws_open(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    manager: KitchenManager,
) -> None:
    """Mark a package as opened."""
    package, event_id = manager.async_open(
        msg["package_id"], on=msg.get("on"), user_id=_user_id(connection)
    )
    connection.send_result(
        msg["id"], {"package": package.to_dict(), "event_id": event_id}
    )


@websocket_api.websocket_command(
    {
        probatio.Required("type"): "kitchen/edit",
        probatio.Required("package_id"): cv.string,
        probatio.Optional("expires"): probatio.Any(None, cv.date),
        probatio.Optional("quantity"): POSITIVE,
    }
)
@kitchen_command
def ws_edit(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    manager: KitchenManager,
) -> None:
    """Change a package's date (null removes it) or quantity."""
    package, event_id = manager.async_edit(
        msg["package_id"],
        expires=msg.get("expires", KEEP),
        quantity=msg.get("quantity", KEEP),
        user_id=_user_id(connection),
    )
    connection.send_result(
        msg["id"], {"package": package.to_dict(), "event_id": event_id}
    )


@websocket_api.websocket_command(
    {
        probatio.Required("type"): "kitchen/undo",
        probatio.Required("event_id"): cv.string,
    }
)
@kitchen_command
def ws_undo(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    manager: KitchenManager,
) -> None:
    """Undo a change."""
    package = manager.async_undo(msg["event_id"])
    connection.send_result(
        msg["id"], {"package": package.to_dict() if package else None}
    )


@websocket_api.websocket_command(
    {
        probatio.Required("type"): "kitchen/read_date",
        probatio.Required("image"): cv.string,
        probatio.Optional("product_name"): probatio.Any(None, cv.string),
    }
)
@kitchen_command
async def ws_read_date(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    manager: KitchenManager,
) -> None:
    """Read the printed date from a photo with AI Task."""
    if manager.ai_task_entity is None:
        raise NotConfiguredError
    data = _decode_image(msg["image"])
    result = await manager.async_read_date(data, msg.get("product_name"))
    connection.send_result(msg["id"], result)
