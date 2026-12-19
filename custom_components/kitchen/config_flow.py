"""Config flow for the Kitchen integration."""

from typing import Any, override

from homeassistant.config_entries import ConfigFlow, ConfigFlowResult

from .const import DOMAIN


class KitchenConfigFlow(ConfigFlow, domain=DOMAIN):
    """Handle a config flow for Kitchen."""

    VERSION = 1

    @override
    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Confirm adding Kitchen."""
        if user_input is not None:
            return self.async_create_entry(title="Kitchen", data={})

        return self.async_show_form(step_id="user")
