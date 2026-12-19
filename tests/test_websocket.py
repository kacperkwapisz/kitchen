"""Tests for Kitchen's WebSocket API."""

import base64
from datetime import timedelta
from typing import Any

import pytest
from homeassistant.components import media_source
from homeassistant.core import HomeAssistant, ServiceCall, SupportsResponse
from homeassistant.setup import async_setup_component
from pytest_homeassistant_custom_component.common import MockConfigEntry, MockUser
from pytest_homeassistant_custom_component.test_util.aiohttp import (
    AiohttpClientMocker,
)
from pytest_homeassistant_custom_component.typing import WebSocketGenerator

from custom_components.kitchen.const import CONF_AI_TASK_ENTITY
from custom_components.kitchen.manager import KitchenManager

OFF = "https://world.openfoodfacts.org/api/v3/product/{}"
UPC = "https://api.upcitemdb.com/prod/trial/lookup"


class Client:
    """A WebSocket client that numbers its messages."""

    def __init__(self, ws: Any) -> None:
        """Wrap a test WebSocket client."""
        self.ws = ws

    async def call(self, type_: str, **data: Any) -> dict[str, Any]:
        """Send a command and return the whole answer."""
        await self.ws.send_json_auto_id({"type": f"kitchen/{type_}", **data})
        return await self.ws.receive_json()

    async def result(self, type_: str, **data: Any) -> Any:
        """Send a command and return its result, which must succeed."""
        msg = await self.call(type_, **data)
        assert msg["success"], msg
        return msg["result"]

    async def error(self, type_: str, **data: Any) -> str:
        """Send a command and return its error code, which must fail."""
        msg = await self.call(type_, **data)
        assert not msg["success"], msg
        return msg["error"]["code"]


@pytest.fixture
async def client(
    hass: HomeAssistant, entry: MockConfigEntry, hass_ws_client: WebSocketGenerator
) -> Client:
    """Return a WebSocket client for a loaded Kitchen."""
    return Client(await hass_ws_client(hass))


async def test_add_and_inventory(
    client: Client, manager: KitchenManager, hass_admin_user: MockUser
) -> None:
    """Adding a new product creates it and its packages."""
    result = await client.result(
        "add",
        product={"name": "Skyr", "barcode": "5900000000001", "category": "dairy"},
        location="fridge",
        count=2,
        expires="2026-12-30",
    )
    product = result["product"]
    assert product["name"] == "Skyr"
    assert product["source"] == "manual"
    assert product["shelf_life_days"] == {"fridge": 11}
    assert len(result["packages"]) == 2
    assert result["packages"][0]["added_by"] == hass_admin_user.id
    assert result["packages"][0]["expires"] == "2026-12-30"

    again = await client.result(
        "add",
        product={"name": "Skyr again", "barcode": "5900000000001"},
        location="freezer",
    )
    assert again["product"]["id"] == product["id"]

    by_id = await client.result(
        "add", product_id=product["id"], location="pantry", quantity=0.5
    )
    assert by_id["packages"][0]["quantity"] == 0.5

    inventory = await client.result("inventory")
    assert [p["name"] for p in inventory["products"]] == ["Skyr"]
    assert len(inventory["packages"]) == 4


@pytest.mark.parametrize(
    "data",
    [
        {"location": "fridge"},
        {"location": "fridge", "product_id": "x", "product": {"name": "Skyr"}},
    ],
)
async def test_add_needs_one_product(client: Client, data: dict[str, Any]) -> None:
    """Either product_id or product, not both and not neither."""
    assert await client.error("add", **data) == "invalid"


async def test_add_validation(client: Client) -> None:
    """Bad locations and unknown products are refused."""
    assert (
        await client.error("add", product={"name": "Skyr"}, location="cellar")
        == "invalid_format"
    )
    assert await client.error("add", product_id="missing", location="fridge") == (
        "not_found"
    )


async def test_subscribe(client: Client, hass: HomeAssistant) -> None:
    """Subscribers get the inventory at once and after every change."""
    await client.ws.send_json_auto_id({"type": "kitchen/subscribe"})
    msg = await client.ws.receive_json()
    assert msg["success"]
    sub_id = msg["id"]
    msg = await client.ws.receive_json()
    assert msg["type"] == "event"
    assert msg["event"] == {"products": [], "packages": []}

    await client.ws.send_json_auto_id(
        {"type": "kitchen/add", "product": {"name": "Milk"}, "location": "fridge"}
    )
    event = await client.ws.receive_json()
    assert event["id"] == sub_id
    assert [p["name"] for p in event["event"]["products"]] == ["Milk"]
    result = await client.ws.receive_json()
    assert result["success"]


async def test_consume_discard_move_open_edit_undo(
    client: Client, manager: KitchenManager
) -> None:
    """Package changes return the package and the event to undo them."""
    added = await client.result(
        "add",
        product={"name": "Eggs"},
        location="fridge",
        quantity=10,
        expires="2027-01-10",
    )
    package_id = added["packages"][0]["id"]

    used = await client.result("consume", package_id=package_id, amount=4)
    assert used["package"]["quantity"] == 6
    undone = await client.result("undo", event_id=used["event_id"])
    assert undone["package"]["quantity"] == 10
    assert await client.error("undo", event_id=used["event_id"]) == "undo_conflict"

    moved = await client.result("move", package_id=package_id, location="freezer")
    assert moved["package"]["location"] == "freezer"

    opened = await client.result("open", package_id=package_id)
    assert opened["package"]["opened"] == "2026-12-19"
    opened = await client.result("open", package_id=package_id, on="2026-12-18")
    assert opened["package"]["opened"] == "2026-12-18"

    edited = await client.result("edit", package_id=package_id, quantity=3)
    assert edited["package"]["expires"] == "2027-01-10"
    edited = await client.result("edit", package_id=package_id, expires=None)
    assert edited["package"]["expires"] is None
    assert edited["package"]["quantity"] == 3

    gone = await client.result("consume", package_id=package_id)
    assert gone["package"] is None
    assert await client.error("discard", package_id=package_id) == "not_found"

    again = await client.result("add", product={"name": "Eggs"}, location="fridge")
    other_id = again["packages"][0]["id"]
    discarded = await client.result("discard", package_id=other_id)
    restored = await client.result("undo", event_id=discarded["event_id"])
    assert restored["package"]["id"] == other_id

    assert await client.error("consume", package_id="missing") == "not_found"
    assert await client.error("undo", event_id="missing") == "not_found"
    assert (
        await client.error("consume", package_id=other_id, amount=0) == "invalid_format"
    )


async def test_history(client: Client, hass_admin_user: MockUser) -> None:
    """History pages go newest first."""
    added = await client.result(
        "add", product={"name": "Milk"}, location="fridge", count=3
    )
    ids = [p["id"] for p in added["packages"]]
    await client.result("consume", package_id=ids[0])

    page = await client.result("history", limit=2)
    events = page["events"]
    assert [e["type"] for e in events] == ["used", "added"]
    assert events[0]["user_id"] == hass_admin_user.id
    rest = await client.result("history", before=events[-1]["id"])
    assert [e["package_id"] for e in rest["events"]] == [ids[1], ids[0]]
    assert await client.error("history", before="missing") == "not_found"


async def test_update_product(client: Client) -> None:
    """Product details change."""
    added = await client.result("add", product={"name": "Milk"}, location="fridge")
    product_id = added["product"]["id"]
    result = await client.result(
        "update_product", product_id=product_id, name="Oat milk", category="drinks"
    )
    assert result["product"]["name"] == "Oat milk"
    assert result["product"]["category"] == "drinks"
    assert result["product"]["unit"] == "pcs"
    assert await client.error("update_product", product_id="x", name="y") == (
        "not_found"
    )


async def test_suggest_expiry(client: Client, manager: KitchenManager) -> None:
    """Suggestions come from learned shelf life, then the category."""
    learned = await client.result(
        "add",
        product={"name": "Skyr", "category": "dairy"},
        location="fridge",
        expires="2026-12-29",
    )
    product_id = learned["product"]["id"]
    assert await client.result(
        "suggest_expiry", product_id=product_id, location="fridge"
    ) == {"expires": "2026-12-29", "shelf_life_days": 10, "basis": "learned"}
    assert await client.result(
        "suggest_expiry", product_id=product_id, location="freezer"
    ) == {"expires": "2027-03-19", "shelf_life_days": 90, "basis": "category"}
    assert await client.result(
        "suggest_expiry", product_id=product_id, location="pantry"
    ) == {"expires": None, "shelf_life_days": None, "basis": "none"}
    assert (
        await client.error("suggest_expiry", product_id="missing", location="fridge")
        == "not_found"
    )
    # A first scan has no product yet: the lookup's category is enough.
    assert await client.result(
        "suggest_expiry", category="dairy", location="fridge"
    ) == {"expires": "2026-12-26", "shelf_life_days": 7, "basis": "category"}
    assert await client.result(
        "suggest_expiry", category="unknown", location="fridge"
    ) == {"expires": None, "shelf_life_days": None, "basis": "none"}
    assert await client.error("suggest_expiry", location="fridge") == "invalid_format"


async def test_lookup(
    client: Client, manager: KitchenManager, aioclient_mock: AiohttpClientMocker
) -> None:
    """Lookups ask Kitchen first, then Open Food Facts, and cache the answer."""
    aioclient_mock.get(
        OFF.format("4001686301265"),
        json={
            "status": "success",
            "result": {"id": "product_found"},
            "product": {
                "product_name": "Goldbären",
                "brands": "Haribo",
                "categories_tags": ["en:confectioneries"],
                "labels_tags": ["en:no-gluten", "en:vegetarian"],
                "quantity": "200 g",
            },
        },
    )
    result = await client.result("lookup", barcode="4001686301265")
    assert result == {
        "product": None,
        "suggestion": {
            "name": "Goldbären",
            "brand": "Haribo",
            "image_url": None,
            "category": "sweets",
            "location": "pantry",
            "quantity_text": "200 g",
            "barcode": "4001686301265",
            "labels": ["gluten_free"],
        },
        "source": "open_food_facts",
    }
    assert await client.result("lookup", barcode="4001686301265") == result
    assert len(aioclient_mock.mock_calls) == 1
    assert manager.inventory.products == []

    added = await client.result("add", product=result["suggestion"], location="pantry")
    assert added["product"]["source"] == "open_food_facts"
    assert added["product"]["category"] == "sweets"
    known = await client.result("lookup", barcode="400-1686 301265")
    assert known["source"] == "kitchen"
    assert known["product"]["id"] == added["product"]["id"]
    assert known["suggestion"] is None


async def test_lookup_miss_and_failure(
    client: Client, aioclient_mock: AiohttpClientMocker
) -> None:
    """Misses say none; unreachable databases are an error."""
    aioclient_mock.get(
        OFF.format("5900000000000"),
        status=404,
        json={"status": "failure", "result": {"id": "product_not_found"}},
    )
    aioclient_mock.get(UPC, json={"code": "OK", "total": 0, "items": []})
    assert await client.result("lookup", barcode="5900000000000") == {
        "product": None,
        "suggestion": None,
        "source": "none",
    }
    aioclient_mock.clear_requests()
    aioclient_mock.get(OFF.format("5900000000009"), exc=TimeoutError)
    aioclient_mock.get(UPC, status=429, json={})
    assert await client.error("lookup", barcode="5900000000009") == "lookup_failed"
    assert await client.error("lookup", barcode="not a code") == "invalid"


async def test_read_date_not_configured(client: Client) -> None:
    """Without an AI Task entity, reading dates is off."""
    image = base64.b64encode(b"jpeg").decode()
    assert await client.error("read_date", image=image) == "not_configured"


@pytest.mark.parametrize("options", [{CONF_AI_TASK_ENTITY: "ai_task.vision"}])
async def test_read_date(
    hass: HomeAssistant, entry: MockConfigEntry, hass_ws_client: WebSocketGenerator
) -> None:
    """The photo reaches AI Task as a readable local file."""
    assert await async_setup_component(hass, "media_source", {})
    client = Client(await hass_ws_client(hass))

    seen: list[dict[str, Any]] = []
    answers = iter(
        [
            {"found": True, "expires": "2027-03-31", "confidence": 0.8},
            {"found": False},
            {"found": True, "expires": "31.03.2027"},
        ]
    )

    async def generate_data(call: ServiceCall) -> dict[str, Any]:
        attachment = call.data["attachments"][0]
        media = await media_source.async_resolve_media(
            hass, attachment["media_content_id"], None
        )
        seen.append(
            {
                "entity_id": call.data["entity_id"],
                "bytes": media.path.read_bytes(),
                "path": media.path,
                "instructions": call.data["instructions"],
                "structure": call.data["structure"],
                "type": attachment["media_content_type"],
            }
        )
        return {"conversation_id": "x", "data": next(answers)}

    hass.services.async_register(
        "ai_task",
        "generate_data",
        generate_data,
        supports_response=SupportsResponse.ONLY,
    )
    image = base64.b64encode(b"\xff\xd8jpeg").decode()

    result = await client.result("read_date", image=image, product_name="Skyr")
    assert result == {"expires": "2027-03-31", "confidence": 0.8, "source": "ai_task"}
    call = seen[0]
    assert call["entity_id"] == "ai_task.vision"
    assert call["bytes"] == b"\xff\xd8jpeg"
    assert call["type"] == "image/jpeg"
    assert "of Skyr" in call["instructions"]
    assert set(call["structure"]) == {"found", "expires", "confidence"}
    assert not call["path"].exists()

    result = await client.result("read_date", image=f"data:image/jpeg;base64,{image}")
    assert result == {"expires": None, "confidence": 0.0, "source": "ai_task"}
    result = await client.result("read_date", image=image)
    assert result["expires"] is None

    assert await client.error("read_date", image="not base64!") == "invalid"
    with pytest.raises(media_source.Unresolvable):
        await media_source.async_resolve_media(
            hass, "media-source://kitchen/expired", None
        )


@pytest.mark.parametrize("options", [{CONF_AI_TASK_ENTITY: "ai_task.vision"}])
async def test_read_date_ai_fails(client: Client, hass: HomeAssistant) -> None:
    """AI errors come back as read_failed."""
    assert await client.error(
        "read_date", image=base64.b64encode(b"jpeg").decode()
    ) == ("read_failed")


async def test_not_loaded(
    hass: HomeAssistant, entry: MockConfigEntry, hass_ws_client: WebSocketGenerator
) -> None:
    """Commands fail cleanly while Kitchen is unloaded."""
    client = Client(await hass_ws_client(hass))
    assert await hass.config_entries.async_unload(entry.entry_id)
    assert await client.error("inventory") == "not_loaded"


async def test_add_remembers_package_quantity(
    client: Client, manager: KitchenManager
) -> None:
    """The last quantity set for a product is used when none is given."""
    first = await client.result(
        "add", product={"name": "Eggs"}, location="fridge", quantity=10
    )
    product_id = first["product"]["id"]
    assert first["product"]["package_quantity"] == 10
    assert first["packages"][0]["quantity"] == 10

    again = await client.result("add", product_id=product_id, location="fridge")
    assert again["packages"][0]["quantity"] == 10

    # Setting it back to one forgets the usual quantity.
    one = await client.result(
        "add", product_id=product_id, location="fridge", quantity=1
    )
    assert one["product"]["package_quantity"] is None
    later = await client.result("add", product_id=product_id, location="fridge")
    assert later["packages"][0]["quantity"] == 1


async def test_add_by_known_name_reuses_product(
    client: Client, manager: KitchenManager
) -> None:
    """Typing a known name adds to that product, so its learned date comes back."""
    first = await client.result(
        "add",
        product={"name": "Hummus"},
        location="fridge",
        expires=(manager.today() + timedelta(days=6)).isoformat(),
    )
    product_id = first["product"]["id"]

    again = await client.result("add", product={"name": " hummus "}, location="fridge")
    assert again["product"]["id"] == product_id
    assert len(manager.inventory.products) == 1
    suggestion = await client.result(
        "suggest_expiry", product_id=product_id, location="fridge"
    )
    assert suggestion["basis"] == "learned"
    assert suggestion["shelf_life_days"] == 6

    # A barcode is a different product, even with the same name.
    scanned = await client.result(
        "add", product={"name": "Hummus", "barcode": "5900000000003"}, location="fridge"
    )
    assert scanned["product"]["id"] != product_id


async def test_labels(client: Client, manager: KitchenManager) -> None:
    """A product keeps its labels from adding it, and they can be changed."""
    added = await client.result(
        "add",
        product={"name": "Rice cakes", "labels": ["gluten_free"]},
        location="pantry",
    )
    assert added["product"]["labels"] == ["gluten_free"]
    product_id = added["product"]["id"]

    cleared = await client.result("update_product", product_id=product_id, labels=[])
    assert cleared["product"]["labels"] == []
    set_again = await client.result(
        "update_product", product_id=product_id, labels=["gluten_free", "gluten_free"]
    )
    assert set_again["product"]["labels"] == ["gluten_free"]
    assert (
        await client.error("update_product", product_id=product_id, labels=["vegan"])
        == "invalid_format"
    )


async def test_update_product_fixes_lookup_details(
    client: Client, manager: KitchenManager
) -> None:
    """Every detail a lookup filled in can be corrected."""
    jam = await client.result(
        "add",
        product={"name": "Wrong name", "barcode": "5900000000001", "category": "dairy"},
        location="pantry",
    )
    other = await client.result(
        "add", product={"name": "Honey", "barcode": "5900000000002"}, location="pantry"
    )
    product_id = jam["product"]["id"]
    fixed = await client.result(
        "update_product",
        product_id=product_id,
        name="Strawberry jam",
        barcode=" 5900000000003 ",
        category="sauces",
        unit="g",
        package_quantity=400,
    )
    assert fixed["product"] | {"id": None, "shelf_life_days": None} == {
        "id": None,
        "name": "Strawberry jam",
        "barcode": "5900000000003",
        "image_url": None,
        "image_origin": None,
        "category": "sauces",
        "unit": "g",
        "package_quantity": 400,
        "shelf_life_days": None,
        "source": "manual",
        "labels": [],
    }
    assert (
        await client.error(
            "update_product",
            product_id=product_id,
            barcode=other["product"]["barcode"],
        )
        == "invalid"
    )
    cleared = await client.result(
        "update_product", product_id=product_id, barcode=None, package_quantity=None
    )
    assert cleared["product"]["barcode"] is None
    assert cleared["product"]["package_quantity"] is None
