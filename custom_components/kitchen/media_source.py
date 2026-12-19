"""Kitchen's media source: photos that are being read by AI Task.

The source lists nothing; it only resolves the short-lived photo URIs Kitchen hands
to AI Task (see photos.py).
"""

from __future__ import annotations

from typing import override

from homeassistant.components.media_player import MediaClass
from homeassistant.components.media_source import (
    BrowseMediaSource,
    MediaSource,
    MediaSourceItem,
    PlayMedia,
    Unresolvable,
)
from homeassistant.core import HomeAssistant

from .const import DOMAIN
from .photos import photo_path


async def async_get_media_source(hass: HomeAssistant) -> KitchenMediaSource:
    """Set up Kitchen's media source."""
    return KitchenMediaSource(hass)


class KitchenMediaSource(MediaSource):
    """Resolves photos Kitchen is reading."""

    name = "Kitchen"

    def __init__(self, hass: HomeAssistant) -> None:
        """Create the source."""
        super().__init__(DOMAIN)
        self.hass = hass

    @override
    async def async_resolve_media(self, item: MediaSourceItem) -> PlayMedia:
        """Resolve a photo token to its temporary file."""
        if (
            not item.identifier
            or (path := photo_path(self.hass, item.identifier)) is None
        ):
            raise Unresolvable(f"Unknown or expired photo: {item.identifier}")
        return PlayMedia(url="", mime_type="image/jpeg", path=path)

    @override
    async def async_browse_media(self, item: MediaSourceItem) -> BrowseMediaSource:
        """Return an empty folder; the photos are private and short-lived."""
        return BrowseMediaSource(
            domain=DOMAIN,
            identifier=None,
            media_class=MediaClass.DIRECTORY,
            media_content_type="",
            title=self.name,
            can_play=False,
            can_expand=True,
            children_media_class=MediaClass.IMAGE,
            children=[],
        )
