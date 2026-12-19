"""Test the Kitchen config flow."""

from unittest.mock import AsyncMock

from homeassistant.config_entries import SOURCE_USER, ConfigEntryState
from homeassistant.core import HomeAssistant
from homeassistant.data_entry_flow import FlowResultType
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.kitchen.const import DOMAIN


async def test_user_flow(hass: HomeAssistant, mock_setup_entry: AsyncMock) -> None:
    """Adding Kitchen shows a confirm form and creates one entry."""
    result = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": SOURCE_USER}
    )
    assert result["type"] is FlowResultType.FORM
    assert result["step_id"] == "user"

    result = await hass.config_entries.flow.async_configure(result["flow_id"], {})
    assert result["type"] is FlowResultType.CREATE_ENTRY
    assert result["title"] == "Kitchen"
    assert result["data"] == {}
    assert len(mock_setup_entry.mock_calls) == 1


async def test_single_instance(hass: HomeAssistant) -> None:
    """A second Kitchen entry is refused."""
    MockConfigEntry(domain=DOMAIN).add_to_hass(hass)

    result = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": SOURCE_USER}
    )
    assert result["type"] is FlowResultType.ABORT
    assert result["reason"] == "single_instance_allowed"


async def test_options_flow(hass: HomeAssistant, entry: MockConfigEntry) -> None:
    """The options form saves every option and keeps Kitchen loaded."""
    result = await hass.config_entries.options.async_init(entry.entry_id)
    assert result["type"] is FlowResultType.FORM
    assert result["step_id"] == "init"
    schema = result["data_schema"].schema
    defaults = {str(key): key.default() for key in schema if callable(key.default)}
    assert defaults == {"warning_days": 2, "notify_time": "09:00:00", "upcitemdb": True}

    result = await hass.config_entries.options.async_configure(
        result["flow_id"],
        {
            "shopping_list": "todo.shopping_list",
            "warning_days": 3,
            "notify_time": "08:15:00",
            "notify_targets": ["notify.phone", "notify.tablet"],
            "ai_task_entity": "ai_task.vision",
            "upcitemdb": False,
        },
    )
    assert result["type"] is FlowResultType.CREATE_ENTRY
    assert entry.options == {
        "shopping_list": "todo.shopping_list",
        "warning_days": 3,
        "notify_time": "08:15:00",
        "notify_targets": ["notify.phone", "notify.tablet"],
        "ai_task_entity": "ai_task.vision",
        "upcitemdb": False,
    }
    await hass.async_block_till_done()
    assert entry.state is ConfigEntryState.LOADED
    manager = entry.runtime_data
    assert manager.warning_days == 3
    assert manager.notify_time.isoformat() == "08:15:00"
    assert manager.use_upcitemdb is False

    # The form shows what is set now; clearing optional fields removes them.
    result = await hass.config_entries.options.async_init(entry.entry_id)
    keys = {str(key): key for key in result["data_schema"].schema}
    assert keys["shopping_list"].description == {
        "suggested_value": "todo.shopping_list"
    }
    result = await hass.config_entries.options.async_configure(
        result["flow_id"],
        {"warning_days": 1, "notify_time": "09:00:00", "upcitemdb": True},
    )
    assert entry.options == {
        "warning_days": 1,
        "notify_time": "09:00:00",
        "upcitemdb": True,
    }
    assert entry.runtime_data.shopping_list is None
