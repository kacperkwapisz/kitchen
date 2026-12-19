"""Serve Kitchen's panel and cards and register them with the frontend."""

from __future__ import annotations

import logging
from pathlib import Path

from homeassistant.components import frontend, panel_custom
from homeassistant.components.http import StaticPathConfig
from homeassistant.core import HomeAssistant
from homeassistant.util.hass_dict import HassKey

from .const import (
    CARDS_FILE,
    DOMAIN,
    PANEL_COMPONENT,
    PANEL_FILE,
    PANEL_URL_PATH,
    URL_BASE,
)

_LOGGER = logging.getLogger(__name__)

FRONTEND_DIR = Path(__file__).parent / "frontend"
DATA_STATIC_REGISTERED: HassKey[bool] = HassKey(f"{DOMAIN}_static_registered")
DATA_CARDS_URL: HassKey[str] = HassKey(f"{DOMAIN}_cards_url")


def _versions() -> dict[str, int]:
    """Return each built file's modification time, used to bust browser caches."""
    return {
        name: int((FRONTEND_DIR / name).stat().st_mtime)
        for name in (PANEL_FILE, CARDS_FILE)
        if (FRONTEND_DIR / name).is_file()
    }


async def async_register_frontend(hass: HomeAssistant) -> None:
    """Add the sidebar panel and load the cards on every dashboard."""
    if "frontend" not in hass.config.components:
        _LOGGER.debug("The frontend isn't loaded; Kitchen's panel and cards are off")
        return
    versions = await hass.async_add_executor_job(_versions)
    if not versions:
        _LOGGER.debug("No built frontend files in %s", FRONTEND_DIR)
        return
    if not hass.data.get(DATA_STATIC_REGISTERED):
        await hass.http.async_register_static_paths(
            [StaticPathConfig(URL_BASE, str(FRONTEND_DIR), cache_headers=False)]
        )
        hass.data[DATA_STATIC_REGISTERED] = True

    if (version := versions.get(PANEL_FILE)) is not None:
        await panel_custom.async_register_panel(
            hass,
            frontend_url_path=PANEL_URL_PATH,
            webcomponent_name=PANEL_COMPONENT,
            sidebar_title="Kitchen",
            sidebar_icon="mdi:fridge",
            module_url=f"{URL_BASE}/{PANEL_FILE}?v={version}",
            embed_iframe=False,
            require_admin=False,
        )
    else:
        _LOGGER.debug("%s is missing; the Kitchen panel is off", PANEL_FILE)

    if (version := versions.get(CARDS_FILE)) is not None:
        url = f"{URL_BASE}/{CARDS_FILE}?v={version}"
        frontend.add_extra_js_url(hass, url)
        hass.data[DATA_CARDS_URL] = url
    else:
        _LOGGER.debug("%s is missing; Kitchen's cards are off", CARDS_FILE)


def async_unregister_frontend(hass: HomeAssistant) -> None:
    """Remove the panel and the cards (the static path stays until restart)."""
    if "frontend" not in hass.config.components:
        return
    frontend.async_remove_panel(hass, PANEL_URL_PATH, warn_if_unknown=False)
    if (url := hass.data.pop(DATA_CARDS_URL, None)) is not None:
        frontend.remove_extra_js_url(hass, url)
