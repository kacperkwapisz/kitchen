"""Tests for serving and registering Kitchen's panel and cards."""

from pathlib import Path
from unittest.mock import patch

import pytest
from homeassistant.core import HomeAssistant
from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.typing import ClientSessionGenerator

from custom_components.kitchen.const import DOMAIN


@pytest.fixture
def frontend_loaded(hass: HomeAssistant):
    """Pretend the frontend is loaded and record what Kitchen registers."""
    hass.config.components.add("frontend")
    with (
        patch(
            "custom_components.kitchen.panel.panel_custom.async_register_panel"
        ) as register_panel,
        patch("custom_components.kitchen.panel.frontend.add_extra_js_url") as add_js,
        patch(
            "custom_components.kitchen.panel.frontend.remove_extra_js_url"
        ) as remove_js,
        patch(
            "custom_components.kitchen.panel.frontend.async_remove_panel"
        ) as remove_panel,
    ):
        yield {
            "register_panel": register_panel,
            "add_js": add_js,
            "remove_js": remove_js,
            "remove_panel": remove_panel,
        }


async def _setup(hass: HomeAssistant) -> MockConfigEntry:
    entry = MockConfigEntry(domain=DOMAIN, title="Kitchen")
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry


async def test_panel_and_cards(
    hass: HomeAssistant,
    tmp_path: Path,
    frontend_loaded: dict,
    hass_client: ClientSessionGenerator,
) -> None:
    """With built files, Kitchen serves them and adds the panel and cards."""
    (tmp_path / "kitchen-panel.js").write_text("// panel")
    (tmp_path / "kitchen-cards.js").write_text("// cards")
    with patch("custom_components.kitchen.panel.FRONTEND_DIR", tmp_path):
        entry = await _setup(hass)

    register_panel = frontend_loaded["register_panel"]
    register_panel.assert_called_once()
    kwargs = register_panel.call_args.kwargs
    assert kwargs["frontend_url_path"] == "kitchen"
    assert kwargs["webcomponent_name"] == "kitchen-panel"
    assert kwargs["sidebar_title"] == "Kitchen"
    assert kwargs["sidebar_icon"] == "mdi:fridge"
    assert kwargs["module_url"].startswith("/kitchen_static/kitchen-panel.js?v=")
    (url,) = frontend_loaded["add_js"].call_args.args[1:]
    assert url.startswith("/kitchen_static/kitchen-cards.js?v=")

    client = await hass_client()
    response = await client.get("/kitchen_static/kitchen-panel.js")
    assert response.status == 200
    assert await response.text() == "// panel"

    assert await hass.config_entries.async_unload(entry.entry_id)
    frontend_loaded["remove_panel"].assert_called_once_with(
        hass, "kitchen", warn_if_unknown=False
    )
    frontend_loaded["remove_js"].assert_called_once_with(hass, url)


async def test_no_built_files(
    hass: HomeAssistant,
    tmp_path: Path,
    frontend_loaded: dict,
    caplog: pytest.LogCaptureFixture,
) -> None:
    """Without built files Kitchen still loads and only logs at debug level."""
    caplog.set_level("DEBUG", "custom_components.kitchen")
    with patch("custom_components.kitchen.panel.FRONTEND_DIR", tmp_path / "none"):
        entry = await _setup(hass)
    frontend_loaded["register_panel"].assert_not_called()
    frontend_loaded["add_js"].assert_not_called()
    assert "No built frontend files" in caplog.text
    assert await hass.config_entries.async_unload(entry.entry_id)
    frontend_loaded["remove_js"].assert_not_called()


async def test_only_cards(
    hass: HomeAssistant, tmp_path: Path, frontend_loaded: dict
) -> None:
    """Each file is optional on its own."""
    (tmp_path / "kitchen-cards.js").write_text("// cards")
    with patch("custom_components.kitchen.panel.FRONTEND_DIR", tmp_path):
        entry = await _setup(hass)
    frontend_loaded["register_panel"].assert_not_called()
    frontend_loaded["add_js"].assert_called_once()
    assert await hass.config_entries.async_unload(entry.entry_id)
    frontend_loaded["remove_js"].assert_called_once()


async def test_without_frontend(hass: HomeAssistant, tmp_path: Path) -> None:
    """Without the frontend nothing is registered."""
    (tmp_path / "kitchen-panel.js").write_text("// panel")
    with (
        patch("custom_components.kitchen.panel.FRONTEND_DIR", tmp_path),
        patch(
            "custom_components.kitchen.panel.panel_custom.async_register_panel"
        ) as register_panel,
    ):
        entry = await _setup(hass)
        assert await hass.config_entries.async_unload(entry.entry_id)
    register_panel.assert_not_called()
