"""Tests for product photos the household takes."""

import base64
from pathlib import Path
from unittest.mock import patch

import pytest
from homeassistant.core import HomeAssistant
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
