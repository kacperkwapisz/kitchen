"""Product photos the household took, stored with Home Assistant's own data.

Photos live in `.storage/kitchen_images`, so Home Assistant's backups include them.
Each file has a random name, and `/api/kitchen/images/<name>` serves it without a
login, because an `<img>` tag can't send one; the random name is what keeps a photo
private, the same way a camera's proxy URL relies on its access token.
"""

from __future__ import annotations

import re
import secrets
from http import HTTPStatus
from pathlib import Path

from aiohttp import web
from homeassistant.components.http import HomeAssistantView
from homeassistant.core import HomeAssistant
from homeassistant.helpers.http import KEY_HASS
from homeassistant.helpers.storage import STORAGE_DIR

URL_PREFIX = "/api/kitchen/images/"
MAX_PHOTO_BYTES = 2 * 1024 * 1024
_NAME = re.compile(r"^[A-Za-z0-9_-]{22}\.jpg$")
_JPEG_START = b"\xff\xd8\xff"


def images_dir(hass: HomeAssistant) -> Path:
    """Return the folder that holds Kitchen's photos."""
    return Path(hass.config.path(STORAGE_DIR, "kitchen_images"))


def is_kitchen_image(url: str | None) -> bool:
    """Tell whether an image URL points at one of Kitchen's own photos."""
    return bool(url) and url.startswith(URL_PREFIX)


def _write(folder: Path, name: str, data: bytes) -> None:
    folder.mkdir(parents=True, exist_ok=True)
    (folder / name).write_bytes(data)


def _delete(path: Path) -> None:
    path.unlink(missing_ok=True)


async def async_save_photo(hass: HomeAssistant, data: bytes) -> str:
    """Store a JPEG photo and return its URL."""
    if not data.startswith(_JPEG_START):
        raise ValueError("photo is not a JPEG")
    if len(data) > MAX_PHOTO_BYTES:
        raise ValueError("photo is too large")
    name = f"{secrets.token_urlsafe(16)}.jpg"
    await hass.async_add_executor_job(_write, images_dir(hass), name, data)
    return f"{URL_PREFIX}{name}"


async def async_delete_photo(hass: HomeAssistant, url: str | None) -> None:
    """Delete one of Kitchen's photos; other URLs are left alone."""
    if not is_kitchen_image(url):
        return
    name = url.removeprefix(URL_PREFIX)
    if _NAME.match(name):
        await hass.async_add_executor_job(_delete, images_dir(hass) / name)


class KitchenImageView(HomeAssistantView):
    """Serve a stored product photo."""

    url = URL_PREFIX + "{name}"
    name = "api:kitchen:images"
    requires_auth = False

    async def get(self, request: web.Request, name: str) -> web.StreamResponse:
        """Return the photo, or 404."""
        if not _NAME.match(name):
            return web.Response(status=HTTPStatus.NOT_FOUND)
        hass = request.app[KEY_HASS]
        path = images_dir(hass) / name
        if not await hass.async_add_executor_job(path.is_file):
            return web.Response(status=HTTPStatus.NOT_FOUND)
        return web.FileResponse(
            path,
            headers={
                "Cache-Control": "private, max-age=31536000, immutable",
                "Content-Type": "image/jpeg",
            },
        )
