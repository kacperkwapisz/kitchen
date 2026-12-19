"""Common fixtures for the Kitchen tests."""

from collections.abc import Generator
from typing import Any
from unittest.mock import AsyncMock, patch

import pytest
from freezegun.api import FrozenDateTimeFactory
from homeassistant.core import HomeAssistant
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.kitchen.const import DOMAIN
from custom_components.kitchen.manager import KitchenManager

# 10:00 in Warsaw on a Saturday.
NOW = "2026-12-19 09:00:00+00:00"


@pytest.fixture(autouse=True)
def auto_enable_custom_integrations(enable_custom_integrations: None) -> None:
    """Let Home Assistant load the integration from custom_components."""


@pytest.fixture(autouse=True)
def no_retry_waits() -> Generator[None]:
    """Retry failed lookups at once, so tests don't wait."""
    with patch("custom_components.kitchen.lookup.RETRY_DELAYS", (0, 0)):
        yield


@pytest.fixture
def mock_setup_entry() -> Generator[AsyncMock]:
    """Override async_setup_entry."""
    with patch(
        "custom_components.kitchen.async_setup_entry", return_value=True
    ) as mock_setup_entry:
        yield mock_setup_entry


@pytest.fixture
def options() -> dict[str, Any]:
    """Options for the Kitchen entry; tests override this fixture."""
    return {}


@pytest.fixture
async def entry(
    hass: HomeAssistant, freezer: FrozenDateTimeFactory, options: dict[str, Any]
) -> MockConfigEntry:
    """Set up Kitchen in Warsaw at a fixed time and return its entry."""
    await hass.config.async_set_time_zone("Europe/Warsaw")
    freezer.move_to(NOW)
    entry = MockConfigEntry(domain=DOMAIN, title="Kitchen", options=options)
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry


@pytest.fixture
def manager(entry: MockConfigEntry) -> KitchenManager:
    """Return the loaded entry's manager."""
    return entry.runtime_data
