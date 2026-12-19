"""Product photos the household took, stored with Home Assistant's own data.

Photos live in `.storage/kitchen_images`, so Home Assistant's backups include them.
Each file has a random name, and `/api/kitchen/images/<name>` serves it without a
login, because an `<img>` tag can't send one; the random name is what keeps a photo
private, the same way a camera's proxy URL relies on its access token.
"""

from __future__ import annotations

import asyncio
import logging
import re
import secrets
from http import HTTPStatus
from pathlib import Path
from urllib.parse import urlsplit

import aiohttp
from aiohttp import web
from homeassistant.components.http import HomeAssistantView
from homeassistant.core import HomeAssistant
from homeassistant.helpers.http import KEY_HASS
from homeassistant.helpers.storage import STORAGE_DIR

_LOGGER = logging.getLogger(__name__)

URL_PREFIX = "/api/kitchen/images/"
# Kitchen keeps its own copies of images from these hosts.
COPY_HOSTS = frozenset({"images.openfoodfacts.org", "static.openfoodfacts.org"})
FETCH_TIMEOUT = aiohttp.ClientTimeout(total=20)
MAX_PHOTO_BYTES = 2 * 1024 * 1024
_NAME = re.compile(r"^[A-Za-z0-9_-]{22}\.jpg$")
_JPEG_START = b"\xff\xd8\xff"


def images_dir(hass: HomeAssistant) -> Path:
    """Return the folder that holds Kitchen's photos."""
    return Path(hass.config.path(STORAGE_DIR, "kitchen_images"))


def is_kitchen_image(url: str | None) -> bool:
    """Tell whether an image URL points at one of Kitchen's own photos."""
    return bool(url) and url.startswith(URL_PREFIX)


def should_copy(url: str | None) -> bool:
    """Tell whether Kitchen keeps its own copy of an image at this URL."""
    if not url:
        return False
    parts = urlsplit(url)
    return parts.scheme == "https" and parts.hostname in COPY_HOSTS


async def async_fetch_jpeg(session: aiohttp.ClientSession, url: str) -> bytes | None:
    """Download a JPEG of at most MAX_PHOTO_BYTES, or return None."""
    try:
        async with session.get(url, timeout=FETCH_TIMEOUT) as response:
            if response.status != HTTPStatus.OK:
                _LOGGER.debug("Image %s answered %s", url, response.status)
                return None
            data = await response.content.read(MAX_PHOTO_BYTES + 1)
    except (aiohttp.ClientError, TimeoutError, asyncio.CancelledError) as err:
        if isinstance(err, asyncio.CancelledError):
            raise
        _LOGGER.debug("Couldn't download image %s: %s", url, err)
        return None
    if len(data) > MAX_PHOTO_BYTES or not data.startswith(_JPEG_START):
        _LOGGER.debug("Image %s isn't a JPEG under %s bytes", url, MAX_PHOTO_BYTES)
        return None
    return data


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
