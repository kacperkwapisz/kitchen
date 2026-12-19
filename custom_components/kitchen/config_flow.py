"""Config flow for the Kitchen integration."""

from typing import Any, override

import probatio
from homeassistant.config_entries import (
    ConfigEntry,
    ConfigFlow,
    ConfigFlowResult,
    OptionsFlow,
)
from homeassistant.core import callback
from homeassistant.helpers import selector

from .const import (
    CONF_AI_TASK_ENTITY,
    CONF_NOTIFY_TARGETS,
    CONF_NOTIFY_TIME,
    CONF_SHOPPING_LIST,
    CONF_UPCITEMDB,
    CONF_WARNING_DAYS,
    DEFAULT_NOTIFY_TIME,
    DEFAULT_UPCITEMDB,
    DEFAULT_WARNING_DAYS,
    DOMAIN,
)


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

    @staticmethod
    @callback
    @override
    def async_get_options_flow(config_entry: ConfigEntry) -> OptionsFlow:
        """Return Kitchen's options flow."""
        return KitchenOptionsFlow()


def _optional(key: str, options: dict[str, Any]) -> probatio.Optional:
    """Return an optional field that shows its current value, if there is one."""
    if (value := options.get(key)) not in (None, "", []):
        return probatio.Optional(key, description={"suggested_value": value})
    return probatio.Optional(key)


def options_schema(options: dict[str, Any]) -> probatio.Schema:
    """Return the options form, filled in with the current options."""
    return probatio.Schema(
        {
            _optional(CONF_SHOPPING_LIST, options): selector.EntitySelector(
                selector.EntitySelectorConfig(domain="todo")
            ),
            probatio.Required(
                CONF_WARNING_DAYS,
                default=options.get(CONF_WARNING_DAYS, DEFAULT_WARNING_DAYS),
            ): probatio.All(
                selector.NumberSelector(
                    selector.NumberSelectorConfig(
                        min=0,
                        max=30,
                        step=1,
                        mode=selector.NumberSelectorMode.BOX,
                        unit_of_measurement="days",
                    )
                ),
                probatio.Coerce(int),
            ),
            probatio.Required(
                CONF_NOTIFY_TIME,
                default=options.get(CONF_NOTIFY_TIME, DEFAULT_NOTIFY_TIME.isoformat()),
            ): selector.TimeSelector(),
            _optional(CONF_NOTIFY_TARGETS, options): selector.EntitySelector(
                selector.EntitySelectorConfig(domain="notify", multiple=True)
            ),
            _optional(CONF_AI_TASK_ENTITY, options): selector.EntitySelector(
                selector.EntitySelectorConfig(domain="ai_task")
            ),
            probatio.Required(
                CONF_UPCITEMDB,
                default=options.get(CONF_UPCITEMDB, DEFAULT_UPCITEMDB),
            ): selector.BooleanSelector(),
        }
    )


class KitchenOptionsFlow(OptionsFlow):
    """Kitchen's options: shopping list, warnings, notifications, AI, lookups."""

    async def async_step_init(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Show and save the options."""
        if user_input is not None:
            return self.async_create_entry(data=user_input)

        return self.async_show_form(
            step_id="init", data_schema=options_schema(dict(self.config_entry.options))
        )
