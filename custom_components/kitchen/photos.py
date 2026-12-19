"""Short-lived photos that AI Task can read through Kitchen's media source.

AI Task takes attachments as media-source URIs and only accepts ones that resolve to a
local file. Kitchen writes an uploaded photo to a temporary file, gives it a random
token, and its media source resolves `media-source://kitchen/<token>` to that file
until the task is done.
"""

from __future__ import annotations

import secrets
import tempfile
from collections.abc import AsyncIterator
from contextlib import asynccontextmanager
from pathlib import Path

from homeassistant.core import HomeAssistant
from homeassistant.util.hass_dict import HassKey

from .const import DOMAIN

DATA_PHOTOS: HassKey[dict[str, Path]] = HassKey(f"{DOMAIN}_photos")


def _write(data: bytes) -> Path:
    with tempfile.NamedTemporaryFile(
        mode="wb", prefix="kitchen-", suffix=".jpg", delete=False
    ) as file:
        file.write(data)
        return Path(file.name)


def photo_path(hass: HomeAssistant, token: str) -> Path | None:
    """Return the file of a photo that is still in use."""
    return hass.data.get(DATA_PHOTOS, {}).get(token)


@asynccontextmanager
async def async_temporary_photo(hass: HomeAssistant, data: bytes) -> AsyncIterator[str]:
    """Keep a photo readable as a media-source URI while the block runs."""
    path = await hass.async_add_executor_job(_write, data)
    token = secrets.token_hex(16)
    photos = hass.data.setdefault(DATA_PHOTOS, {})
    photos[token] = path
    try:
        yield f"media-source://{DOMAIN}/{token}"
    finally:
        photos.pop(token, None)
        await hass.async_add_executor_job(path.unlink, True)
