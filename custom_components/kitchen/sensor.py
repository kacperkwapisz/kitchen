"""Sensors: packages in stock, expiring soon and expired."""

from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass
from typing import Any, override

from homeassistant.components.sensor import (
    SensorEntity,
    SensorEntityDescription,
    SensorStateClass,
)
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from . import KitchenConfigEntry
from .entity import KitchenEntity
from .manager import KitchenManager
from .model import Location, Package

PARALLEL_UPDATES = 0


@dataclass(frozen=True, kw_only=True)
class KitchenSensorDescription(SensorEntityDescription):
    """Which packages a sensor counts."""

    packages_fn: Callable[[KitchenManager], list[Package]]
    list_packages: bool = False


SENSORS: tuple[KitchenSensorDescription, ...] = (
    KitchenSensorDescription(
        key="items",
        translation_key="items",
        state_class=SensorStateClass.MEASUREMENT,
        packages_fn=lambda manager: manager.inventory.packages(),
    ),
    KitchenSensorDescription(
        key="expiring_soon",
        translation_key="expiring_soon",
        state_class=SensorStateClass.MEASUREMENT,
        packages_fn=lambda manager: manager.expiring_soon(),
        list_packages=True,
    ),
    KitchenSensorDescription(
        key="expired",
        translation_key="expired",
        state_class=SensorStateClass.MEASUREMENT,
        packages_fn=lambda manager: manager.expired(),
        list_packages=True,
    ),
)


async def async_setup_entry(
    hass: HomeAssistant,
    entry: KitchenConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    """Set up Kitchen's sensors."""
    manager = entry.runtime_data
    async_add_entities(KitchenSensor(manager, description) for description in SENSORS)


class KitchenSensor(KitchenEntity, SensorEntity):
    """Counts packages, in total and per location."""

    entity_description: KitchenSensorDescription
    _unrecorded_attributes = frozenset({"packages"})

    def __init__(
        self, manager: KitchenManager, description: KitchenSensorDescription
    ) -> None:
        """Create the sensor."""
        super().__init__(manager, description.key)
        self.entity_description = description

    @callback
    @override
    def _async_refresh(self) -> None:
        manager = self.manager
        packages = self.entity_description.packages_fn(manager)
        self._attr_native_value = len(packages)
        attributes: dict[str, Any] = {
            str(location): sum(p.location == location for p in packages)
            for location in Location
        }
        if self.entity_description.list_packages:
            attributes["packages"] = [
                {
                    "package_id": p.id,
                    "name": manager.inventory.get_product(p.product_id).name,
                    "location": str(p.location),
                    "expires": p.expires.isoformat() if p.expires else None,
                    "days_left": manager.days_left(p),
                }
                for p in packages
            ]
        self._attr_extra_state_attributes = attributes
