"""Tests for product photos the household takes."""

import base64
from pathlib import Path
from unittest.mock import patch

import pytest
from homeassistant.core import HomeAssistant
from pytest_homeassistant_custom_component.test_util.aiohttp import (
    AiohttpClientMocker,
)
from pytest_homeassistant_custom_component.typing import (
    ClientSessionGenerator,
    WebSocketGenerator,
)

from custom_components.kitchen.manager import KitchenManager

JPEG = b"\xff\xd8\xff\xe0" + b"kitchen" * 10


@pytest.fixture(autouse=True)
def photo_folder(tmp_path: Path):
    """Keep test photos out of the shared test config folder."""
    with patch(
        "custom_components.kitchen.images.images_dir", return_value=tmp_path
    ) as folder:
        yield folder


async def test_set_photo_serves_and_replaces(
    hass: HomeAssistant,
    manager: KitchenManager,
    hass_ws_client: WebSocketGenerator,
    hass_client_no_auth: ClientSessionGenerator,
    photo_folder,
) -> None:
    """A photo is stored, served without a login, and replaced cleanly."""
    ws = await hass_ws_client(hass)
    await ws.send_json_auto_id(
        {
            "type": "kitchen/add",
            "product": {"name": "Pierogi"},
            "location": "freezer",
        }
    )
    product_id = (await ws.receive_json())["result"]["product"]["id"]

    data_url = "data:image/jpeg;base64," + base64.b64encode(JPEG).decode()
    await ws.send_json_auto_id(
        {"type": "kitchen/set_photo", "product_id": product_id, "image": data_url}
    )
    msg = await ws.receive_json()
    assert msg["success"], msg
    first = msg["result"]["product"]["image_url"]
    assert first.startswith("/api/kitchen/images/")
    assert manager.inventory.get_product(product_id).image_url == first

    http = await hass_client_no_auth()
    response = await http.get(first)
    assert response.status == 200
    assert await response.read() == JPEG
    assert (await http.get("/api/kitchen/images/../secrets.yaml")).status == 404
    assert (await http.get("/api/kitchen/images/" + "a" * 22 + ".jpg")).status == 404

    await ws.send_json_auto_id(
        {"type": "kitchen/set_photo", "product_id": product_id, "image": data_url}
    )
    second = (await ws.receive_json())["result"]["product"]["image_url"]
    await hass.async_block_till_done()
    assert second != first
    assert (await http.get(first)).status == 404
    folder = photo_folder.return_value
    files = await hass.async_add_executor_job(lambda: list(folder.iterdir()))
    assert [f.name for f in files] == [second.rsplit("/", 1)[1]]

    # Removing the image deletes the file too.
    await ws.send_json_auto_id(
        {"type": "kitchen/update_product", "product_id": product_id, "image_url": None}
    )
    assert (await ws.receive_json())["success"]
    await hass.async_block_till_done()
    assert (await http.get(second)).status == 404


async def test_set_photo_rejects(
    hass: HomeAssistant, manager: KitchenManager, hass_ws_client: WebSocketGenerator
) -> None:
    """Only JPEG photos of known products are stored."""
    ws = await hass_ws_client(hass)
    png = base64.b64encode(b"\x89PNG\r\n\x1a\n").decode()
    await ws.send_json_auto_id(
        {"type": "kitchen/add", "product": {"name": "Jam"}, "location": "pantry"}
    )
    product_id = (await ws.receive_json())["result"]["product"]["id"]
    for product, image, code in (
        (product_id, png, "invalid"),
        (product_id, "not base64!", "invalid"),
        ("missing", base64.b64encode(JPEG).decode(), "not_found"),
    ):
        await ws.send_json_auto_id(
            {"type": "kitchen/set_photo", "product_id": product, "image": image}
        )
        msg = await ws.receive_json()
        assert msg["error"]["code"] == code, msg


async def test_copies_open_food_facts_images(
    hass: HomeAssistant,
    manager: KitchenManager,
    aioclient_mock: AiohttpClientMocker,
    hass_client_no_auth: ClientSessionGenerator,
) -> None:
    """Kitchen keeps its own copy of an Open Food Facts image and credits it."""
    off = "https://images.openfoodfacts.org/images/products/301/762/042/2003/front.jpg"
    other = "https://example.com/jam.jpg"
    aioclient_mock.get(off, content=JPEG)
    product, _ = manager.async_add(
        location="pantry", product={"name": "Nutella", "image_url": off}
    )
    jam, _ = manager.async_add(
        location="pantry", product={"name": "Jam", "image_url": other}
    )
    await hass.async_block_till_done(wait_background_tasks=True)

    assert product.image_url.startswith("/api/kitchen/images/")
    assert product.image_origin == off
    assert jam.image_url == other
    assert [call[1].host for call in aioclient_mock.mock_calls] == [
        "images.openfoodfacts.org"
    ]
    http = await hass_client_no_auth()
    assert await (await http.get(product.image_url)).read() == JPEG

    # A photo of the household's own has no origin to credit.
    manager.async_update_product(product.id, image_url=None)
    assert product.image_origin is None


async def test_copy_failures_keep_the_link(
    hass: HomeAssistant, manager: KitchenManager, aioclient_mock: AiohttpClientMocker
) -> None:
    """A failed or non-JPEG download leaves the original link in place."""
    missing = "https://images.openfoodfacts.org/missing.jpg"
    png = "https://images.openfoodfacts.org/front.png"
    aioclient_mock.get(missing, status=404)
    aioclient_mock.get(png, content=b"\x89PNG\r\n\x1a\n")
    first, _ = manager.async_add(
        location="pantry", product={"name": "A", "image_url": missing}
    )
    second, _ = manager.async_add(
        location="pantry", product={"name": "B", "image_url": png}
    )
    await hass.async_block_till_done(wait_background_tasks=True)
    assert first.image_url == missing
    assert second.image_url == png


async def test_delete_product(
    hass: HomeAssistant,
    manager: KitchenManager,
    hass_ws_client: WebSocketGenerator,
    photo_folder,
) -> None:
    """Only a product with nothing in stock can be deleted, history and all."""
    ws = await hass_ws_client(hass)
    product, packages = manager.async_add(location="fridge", product={"name": "Skyr"})
    await manager.async_set_photo(product.id, JPEG)

    await ws.send_json_auto_id(
        {"type": "kitchen/delete_product", "product_id": product.id}
    )
    assert (await ws.receive_json())["error"]["code"] == "in_stock"

    manager.async_consume(packages[0].id)
    await ws.send_json_auto_id(
        {"type": "kitchen/delete_product", "product_id": product.id}
    )
    assert (await ws.receive_json())["success"]
    await hass.async_block_till_done()
    assert manager.inventory.products == []
    assert all(e.product_id != product.id for e in manager.inventory.history)
    folder = photo_folder.return_value
    assert await hass.async_add_executor_job(lambda: list(folder.iterdir())) == []

    await ws.send_json_auto_id(
        {"type": "kitchen/delete_product", "product_id": product.id}
    )
    assert (await ws.receive_json())["error"]["code"] == "not_found"
