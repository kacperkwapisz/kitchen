"""Kitchen's runtime: inventory changes, lookups, events and daily jobs."""

from __future__ import annotations

import asyncio
import logging
import time as monotonic_time
from dataclasses import dataclass
from datetime import date, datetime, time, timedelta
from typing import Any

import probatio
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import CALLBACK_TYPE, HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.dispatcher import async_dispatcher_send
from homeassistant.helpers.event import async_track_time_change
from homeassistant.util import dt as dt_util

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
    EVENT_EXPIRING,
    EVENT_ITEM_ADDED,
    EVENT_ITEM_CONSUMED,
    EVENT_SCAN_RESULT,
    GITHUB_URL,
    SIGNAL_UPDATED,
)
from .images import (
    async_delete_photo,
    async_fetch_jpeg,
    async_save_photo,
    is_kitchen_image,
    should_copy,
)
from .lookup import ProductInfo, ProductLookup, ProductLookupError, normalize_barcode
from .model import (
    KEEP,
    Inventory,
    Location,
    Package,
    Product,
    ProductSource,
    UnknownProductError,
    clean_labels,
)
from .photos import async_temporary_photo
from .shelf_life import (
    category_from_tags,
    category_from_text,
    typical_shelf_life,
    usual_location,
)
from .store import KitchenStore

_LOGGER = logging.getLogger(__name__)

LOOKUP_CACHE_SECONDS = 15 * 60
LOOKUP_CACHE_SIZE = 200


class LookupFailedError(Exception):
    """No product database could be asked."""


class NotConfiguredError(Exception):
    """No AI is set up to read dates."""


class ReadDateError(Exception):
    """The AI could not read the photo."""


READ_DATE_INSTRUCTIONS = (
    "This is a photo of a food package{product}. Find the best-before or use-by "
    "date printed on it. Give it as YYYY-MM-DD. If only a month and year are "
    "printed, use the last day of that month. A two-digit year means 20YY. If no "
    "date is legible, set found to false and leave expires empty."
)

READ_DATE_STRUCTURE = {
    "found": {
        "description": "Whether a best-before or use-by date is legible.",
        "required": True,
        "selector": {"boolean": {}},
    },
    "expires": {
        "description": "The printed date as YYYY-MM-DD.",
        "required": False,
        "selector": {"text": {}},
    },
    "confidence": {
        "description": "How sure you are of the date, from 0 to 1.",
        "required": False,
        "selector": {"number": {"min": 0, "max": 1, "step": 0.01}},
    },
}


@dataclass(slots=True, frozen=True)
class LookupResult:
    """The answer to a barcode lookup."""

    product: Product | None
    suggestion: dict[str, Any] | None
    source: str

    @property
    def name(self) -> str | None:
        """The product's name, from Kitchen or the suggestion."""
        if self.product is not None:
            return self.product.name
        if self.suggestion is not None:
            return self.suggestion["name"]
        return None

    def as_dict(self) -> dict[str, Any]:
        """Return the WebSocket result shape."""
        return {
            "product": self.product.to_dict() if self.product else None,
            "suggestion": self.suggestion,
            "source": self.source,
        }


def clean_barcode(barcode: str) -> str:
    """Return the barcode without spaces or dashes, or as typed if it isn't one."""
    try:
        return normalize_barcode(barcode)
    except ValueError:
        return barcode.strip()


# Open Food Facts label tags that mean one of Kitchen's labels.
OFF_LABELS = {"en:no-gluten": "gluten_free"}


def suggestion_from_info(info: ProductInfo) -> dict[str, Any]:
    """Turn a product database's answer into a Suggestion."""
    if info.source == "open_food_facts":
        category = category_from_tags(info.categories)
    else:
        category = category_from_text(info.categories[0] if info.categories else None)
    return {
        "name": info.name,
        "brand": info.brand,
        "image_url": info.image_url,
        "category": str(category) if category else None,
        "location": usual_location(category),
        "quantity_text": info.quantity_text,
        "barcode": info.barcode,
        "labels": clean_labels(OFF_LABELS.get(tag) for tag in info.labels),
        "source": info.source,
    }


class KitchenManager:
    """Everything Kitchen does to the inventory goes through here."""

    def __init__(
        self,
        hass: HomeAssistant,
        entry: ConfigEntry,
        store: KitchenStore,
        version: str,
    ) -> None:
        """Create the manager for a loaded config entry."""
        self.hass = hass
        self.entry = entry
        self.store = store
        self.user_agent = (
            f"Kitchen/{version} (Home Assistant integration; {GITHUB_URL})"
        )
        self._lookup_cache: dict[str, tuple[float, ProductInfo | None]] = {}
        self._copy_lock = asyncio.Lock()
        self._unsub_daily: CALLBACK_TYPE | None = None
        self._unsub_midnight: CALLBACK_TYPE | None = None

    # Setup

    @callback
    def async_start(self) -> None:
        """Start the midnight refresh and the daily expiry report.

        Also copies any product images Kitchen doesn't keep a copy of yet.
        """
        self.async_copy_images()
        self._unsub_midnight = async_track_time_change(
            self.hass, self._async_midnight, hour=0, minute=0, second=0
        )
        self.async_schedule_daily()

    @callback
    def async_stop(self) -> None:
        """Stop the timers."""
        for unsub in (self._unsub_midnight, self._unsub_daily):
            if unsub is not None:
                unsub()
        self._unsub_midnight = self._unsub_daily = None

    @callback
    def async_schedule_daily(self) -> None:
        """(Re)schedule the daily expiry report at the configured time."""
        if self._unsub_daily is not None:
            self._unsub_daily()
        at = self.notify_time
        self._unsub_daily = async_track_time_change(
            self.hass,
            self._async_daily,
            hour=at.hour,
            minute=at.minute,
            second=at.second,
        )

    @callback
    def _async_midnight(self, _now: datetime) -> None:
        async_dispatcher_send(self.hass, SIGNAL_UPDATED)

    async def _async_daily(self, _now: datetime) -> None:
        await self.async_report_expiring()

    # Options

    @property
    def inventory(self) -> Inventory:
        """The household's inventory."""
        return self.store.inventory

    @property
    def warning_days(self) -> int:
        """How many days ahead a package counts as expiring soon."""
        return int(self.entry.options.get(CONF_WARNING_DAYS, DEFAULT_WARNING_DAYS))

    @property
    def notify_time(self) -> time:
        """When the daily expiry report goes out."""
        value = self.entry.options.get(CONF_NOTIFY_TIME)
        return (dt_util.parse_time(value) if value else None) or DEFAULT_NOTIFY_TIME

    @property
    def shopping_list(self) -> str | None:
        """The to-do entity used-up products go to."""
        return self.entry.options.get(CONF_SHOPPING_LIST) or None

    @property
    def notify_targets(self) -> list[str]:
        """Notify entities for the daily report."""
        return list(self.entry.options.get(CONF_NOTIFY_TARGETS) or [])

    @property
    def ai_task_entity(self) -> str | None:
        """The AI Task entity that reads dates from photos."""
        return self.entry.options.get(CONF_AI_TASK_ENTITY) or None

    @property
    def use_upcitemdb(self) -> bool:
        """Whether to ask UPCitemdb after Open Food Facts."""
        return bool(self.entry.options.get(CONF_UPCITEMDB, DEFAULT_UPCITEMDB))

    # Time

    @staticmethod
    def now() -> datetime:
        """Return the current time in UTC."""
        return dt_util.utcnow()

    @staticmethod
    def today() -> date:
        """Return the household's local date."""
        return dt_util.now().date()

    # Reading

    def snapshot(self) -> dict[str, Any]:
        """Products and packages, as sent to the frontend."""
        inventory = self.inventory
        return {
            "products": [p.to_dict() for p in inventory.products],
            "packages": [p.to_dict() for p in inventory.packages()],
        }

    def days_left(self, package: Package) -> int | None:
        """Days until a package's date; negative once it has passed."""
        if package.expires is None:
            return None
        return (package.expires - self.today()).days

    def expiring_soon(self) -> list[Package]:
        """Return packages whose date is today or within the warning window."""
        return [
            p
            for p in self.inventory.packages()
            if (left := self.days_left(p)) is not None
            and 0 <= left <= self.warning_days
        ]

    def expired(self) -> list[Package]:
        """Return packages past their date."""
        return [
            p
            for p in self.inventory.packages()
            if (left := self.days_left(p)) is not None and left < 0
        ]

    def suggest_expiry(
        self, product: Product | None, location: Location, category: str | None = None
    ) -> dict[str, Any]:
        """Suggest a date from the learned shelf life, else the category's.

        Without a product, as for a first scan, only the category counts.
        """
        basis = "learned"
        days = product.shelf_life_days.get(location) if product else None
        if days is None:
            basis = "category"
            days = typical_shelf_life(
                product.category if product else category, location
            )
        if days is None:
            return {"expires": None, "shelf_life_days": None, "basis": "none"}
        return {
            "expires": (self.today() + timedelta(days=days)).isoformat(),
            "shelf_life_days": days,
            "basis": basis,
        }

    # Lookup

    def _lookup_client(self) -> ProductLookup:
        return ProductLookup(
            async_get_clientsession(self.hass),
            user_agent=self.user_agent,
            language=self.hass.config.language,
            use_upcitemdb=self.use_upcitemdb,
        )

    def _cached_info(self, barcode: str) -> tuple[bool, ProductInfo | None]:
        cached = self._lookup_cache.get(barcode)
        if cached is None or monotonic_time.monotonic() - cached[0] > (
            LOOKUP_CACHE_SECONDS
        ):
            return False, None
        return True, cached[1]

    async def async_lookup(self, barcode: str) -> LookupResult:
        """Find a barcode in Kitchen's products, then in the product databases.

        Raises ValueError for something that isn't a barcode and LookupFailedError
        when no database could be asked.
        """
        barcode = normalize_barcode(barcode)
        if product := self.inventory.get_product_by_barcode(barcode):
            return LookupResult(product, None, "kitchen")
        hit, info = self._cached_info(barcode)
        if not hit:
            try:
                info = await self._lookup_client().async_lookup(barcode)
            except ProductLookupError as err:
                _LOGGER.warning("Couldn't look up barcode %s: %s", barcode, err)
                raise LookupFailedError(str(err)) from err
            if len(self._lookup_cache) >= LOOKUP_CACHE_SIZE:
                self._lookup_cache.pop(next(iter(self._lookup_cache)))
            self._lookup_cache[barcode] = (monotonic_time.monotonic(), info)
        if info is None:
            return LookupResult(None, None, "none")
        suggestion = suggestion_from_info(info)
        source = suggestion.pop("source")
        return LookupResult(None, suggestion, source)

    # Changes

    @callback
    def _async_changed(self) -> None:
        self.store.async_changed()

    def _fire(self, event_type: str, data: dict[str, Any]) -> None:
        self.hass.bus.async_fire(event_type, data)

    def _product_for(self, details: dict[str, Any]) -> Product:
        """Return Kitchen's product for these details, creating it if needed."""
        barcode = clean_barcode(details["barcode"]) if details.get("barcode") else None
        if barcode and (product := self.inventory.get_product_by_barcode(barcode)):
            return product
        name = str(details["name"]).strip()
        if not name:
            raise ValueError("name must not be empty")
        # Without a barcode, a known name is the same product, like the services
        # treat it, so its learned dates and usual amount still apply.
        if not barcode and (product := self.inventory.find_product_by_name(name)):
            return product
        source = ProductSource.MANUAL
        if barcode:
            hit, info = self._cached_info(barcode)
            if hit and info is not None:
                source = ProductSource(info.source)
        product = self.inventory.add_product(
            Product(
                name=name,
                barcode=barcode,
                image_url=details.get("image_url"),
                category=details.get("category"),
                unit=details.get("unit") or "pcs",
                source=source,
                labels=clean_labels(details.get("labels")),
            )
        )
        self.async_copy_images([product.id])
        return product

    @callback
    def async_add(
        self,
        *,
        location: Location,
        product_id: str | None = None,
        product: dict[str, Any] | None = None,
        quantity: float | None = None,
        count: int = 1,
        expires: date | None | Any = None,
        opened: date | None = None,
        user_id: str | None = None,
        suggest: bool = False,
    ) -> tuple[Product, list[Package]]:
        """Add `count` identical packages of a product.

        With `suggest`, a missing date is filled in from the suggestion; such a date
        doesn't teach Kitchen the product's shelf life. A given quantity becomes the
        product's usual package quantity; without one, the usual quantity is used.
        """
        if count < 1:
            raise ValueError("count must be at least 1")
        if product_id is not None:
            found = self.inventory.get_product(product_id)
        elif product is not None:
            found = self._product_for(product)
        else:
            raise ValueError("product_id or product is required")
        if quantity is None:
            quantity = found.package_quantity or 1.0
        else:
            found.package_quantity = None if quantity == 1 else quantity
        learn = True
        if expires is None and suggest:
            suggested = self.suggest_expiry(found, location)["expires"]
            expires = date.fromisoformat(suggested) if suggested else None
            learn = False
        now, today = self.now(), self.today()
        packages = [
            self.inventory.add_package(
                found.id,
                location,
                now=now,
                today=today,
                quantity=quantity,
                expires=expires,
                opened=opened,
                user_id=user_id,
                learn=learn,
            )
            for _ in range(count)
        ]
        self._async_changed()
        for package in packages:
            self._fire(
                EVENT_ITEM_ADDED,
                {
                    "package_id": package.id,
                    "product_id": found.id,
                    "name": found.name,
                    "location": str(location),
                    "expires": package.expires.isoformat() if package.expires else None,
                    "user_id": user_id,
                },
            )
        return found, packages

    @callback
    def async_update_product(self, product_id: str, **changes: Any) -> Product:
        """Change a product's details, such as ones a lookup got wrong."""
        if changes.get("barcode"):
            changes["barcode"] = clean_barcode(changes["barcode"])
        old_image = self.inventory.get_product(product_id).image_url
        product = self.inventory.update_product(product_id, **changes)
        self._async_changed()
        if product.image_url != old_image and is_kitchen_image(old_image):
            self.hass.async_create_task(
                async_delete_photo(self.hass, old_image), "kitchen delete photo"
            )
        return product

    @callback
    def async_delete_product(self, product_id: str) -> None:
        """Forget a product that has nothing in stock, with its photo and history."""
        product = self.inventory.remove_product(product_id)
        self._async_changed()
        if is_kitchen_image(product.image_url):
            self.hass.async_create_task(
                async_delete_photo(self.hass, product.image_url), "kitchen delete photo"
            )

    @callback
    def async_copy_images(self, product_ids: list[str] | None = None) -> None:
        """Copy product images from Open Food Facts in the background."""
        ids = product_ids or [p.id for p in self.inventory.products]
        if not any(should_copy(self._image_of(i)) for i in ids):
            return
        self.entry.async_create_background_task(
            self.hass, self._async_copy_images(ids), "kitchen copy images"
        )

    def _image_of(self, product_id: str) -> str | None:
        try:
            return self.inventory.get_product(product_id).image_url
        except UnknownProductError:
            return None

    async def _async_copy_images(self, product_ids: list[str]) -> None:
        async with self._copy_lock:
            session = async_get_clientsession(self.hass)
            for product_id in product_ids:
                url = self._image_of(product_id)
                if not should_copy(url):
                    continue
                data = await async_fetch_jpeg(session, url)
                if data is None:
                    continue
                local = await async_save_photo(self.hass, data)
                if self._image_of(product_id) != url:
                    # The product changed or went away while downloading.
                    await async_delete_photo(self.hass, local)
                    continue
                self.async_update_product(product_id, image_url=local, image_origin=url)

    async def async_set_photo(self, product_id: str, data: bytes) -> Product:
        """Store a photo the household took and make it the product's image."""
        self.inventory.get_product(product_id)
        url = await async_save_photo(self.hass, data)
        return self.async_update_product(product_id, image_url=url)

    @callback
    def async_consume(
        self,
        package_id: str,
        *,
        amount: float | None = None,
        user_id: str | None = None,
    ) -> tuple[Package | None, str]:
        """Use some or all of a package. Returns what's left and the event id."""
        package = self.inventory.get_package(package_id)
        product = self.inventory.get_product(package.product_id)
        location = package.location
        left = self.inventory.consume(
            package_id, now=self.now(), amount=amount, user_id=user_id
        )
        event_id = self._last_event_id()
        self._after_removal(package, product, location, left, False, user_id)
        return left, event_id

    @callback
    def async_discard(self, package_id: str, *, user_id: str | None = None) -> str:
        """Throw a package away. Returns the event id."""
        package = self.inventory.get_package(package_id)
        product = self.inventory.get_product(package.product_id)
        location = package.location
        self.inventory.discard(package_id, now=self.now(), user_id=user_id)
        event_id = self._last_event_id()
        self._after_removal(package, product, location, None, True, user_id)
        return event_id

    def _after_removal(
        self,
        package: Package,
        product: Product,
        location: Location,
        left: Package | None,
        discarded: bool,
        user_id: str | None,
    ) -> None:
        self._async_changed()
        self._fire(
            EVENT_ITEM_CONSUMED,
            {
                "package_id": package.id,
                "product_id": product.id,
                "name": product.name,
                "location": str(location),
                "used_up": left is None,
                "discarded": discarded,
                "user_id": user_id,
            },
        )
        if left is None and not self.inventory.packages_of_product(product.id):
            self._async_add_to_shopping_list(product.name)

    @callback
    def async_move(
        self, package_id: str, location: Location, *, user_id: str | None = None
    ) -> tuple[Package, str]:
        """Move a package to another location."""
        package = self.inventory.move(
            package_id, location, now=self.now(), user_id=user_id
        )
        self._async_changed()
        return package, self._last_event_id()

    @callback
    def async_open(
        self,
        package_id: str,
        *,
        on: date | None = None,
        user_id: str | None = None,
    ) -> tuple[Package, str]:
        """Mark a package as opened, today unless `on` says otherwise."""
        package = self.inventory.open(
            package_id, on=on or self.today(), now=self.now(), user_id=user_id
        )
        self._async_changed()
        return package, self._last_event_id()

    @callback
    def async_edit(
        self,
        package_id: str,
        *,
        expires: date | None | Any = KEEP,
        quantity: float | Any = KEEP,
        user_id: str | None = None,
    ) -> tuple[Package, str]:
        """Change a package's date or quantity; `expires=None` removes the date."""
        package = self.inventory.edit(
            package_id,
            now=self.now(),
            expires=expires,
            quantity=quantity,
            user_id=user_id,
        )
        self._async_changed()
        return package, self._last_event_id()

    @callback
    def async_undo(self, event_id: str) -> Package | None:
        """Undo a change, if the package hasn't changed since."""
        package = self.inventory.undo(event_id)
        self._async_changed()
        return package

    def _last_event_id(self) -> str:
        event = self.inventory.last_event
        assert event is not None
        return event.id

    # Scanner and automations

    async def async_scan(
        self,
        barcode: str,
        mode: str,
        location: Location | None = None,
        user_id: str | None = None,
    ) -> dict[str, Any]:
        """Add one package (mode in) or use up the one that expires first (out)."""
        barcode = clean_barcode(barcode)
        name: str | None = None
        if mode == "in":
            try:
                found = await self.async_lookup(barcode)
            except LookupFailedError, ValueError:
                found = LookupResult(None, None, "none")
            name = found.name
            if found.product is not None:
                self.async_add(
                    location=location or Location.FRIDGE,
                    product_id=found.product.id,
                    user_id=user_id,
                    suggest=True,
                )
                result = "added"
            elif found.suggestion is not None:
                self.async_add(
                    location=location or Location.FRIDGE,
                    product=found.suggestion,
                    user_id=user_id,
                    suggest=True,
                )
                result = "added"
            else:
                result = "unknown"
        else:
            product = self.inventory.get_product_by_barcode(barcode)
            if product is None:
                result = "unknown"
            else:
                name = product.name
                packages = self.inventory.packages_of_product(product.id, location)
                if packages:
                    self.async_consume(packages[0].id, user_id=user_id)
                    result = "consumed"
                else:
                    result = "not_in_stock"
        self._fire(
            EVENT_SCAN_RESULT,
            {"barcode": barcode, "mode": mode, "result": result, "name": name},
        )
        return {"result": result, "name": name}

    # Reading dates

    async def async_read_date(
        self, image: bytes, product_name: str | None = None
    ) -> dict[str, Any]:
        """Ask the configured AI Task entity for the date printed in a photo."""
        if (entity_id := self.ai_task_entity) is None:
            raise NotConfiguredError
        product = f" of {product_name}" if product_name else ""
        async with async_temporary_photo(self.hass, image) as media_content_id:
            try:
                response = await self.hass.services.async_call(
                    "ai_task",
                    "generate_data",
                    {
                        "task_name": "Kitchen: read the expiry date",
                        "entity_id": entity_id,
                        "instructions": READ_DATE_INSTRUCTIONS.format(product=product),
                        "structure": READ_DATE_STRUCTURE,
                        "attachments": [
                            {
                                "media_content_id": media_content_id,
                                "media_content_type": "image/jpeg",
                            }
                        ],
                    },
                    blocking=True,
                    return_response=True,
                )
            except (HomeAssistantError, probatio.Invalid) as err:
                raise ReadDateError(str(err)) from err
        data = (response or {}).get("data")
        if not isinstance(data, dict):
            raise ReadDateError(f"unexpected answer: {data!r}")
        expires: date | None = None
        if data.get("found") and isinstance(text := data.get("expires"), str):
            try:
                expires = date.fromisoformat(text.strip())
            except ValueError:
                expires = None
        confidence = data.get("confidence")
        if not isinstance(confidence, int | float) or isinstance(confidence, bool):
            confidence = 1.0 if expires else 0.0
        return {
            "expires": expires.isoformat() if expires else None,
            "confidence": float(confidence) if expires else 0.0,
            "source": "ai_task",
        }

    # Shopping list

    @callback
    def _async_add_to_shopping_list(self, name: str) -> None:
        if (entity_id := self.shopping_list) is None:
            return
        self.entry.async_create_background_task(
            self.hass,
            self._async_shopping_list_add(entity_id, name),
            f"kitchen shopping list {name}",
        )

    async def _async_shopping_list_add(self, entity_id: str, name: str) -> None:
        """Add a product to the shopping list unless it's already there."""
        try:
            response = await self.hass.services.async_call(
                "todo",
                "get_items",
                {"entity_id": entity_id, "status": ["needs_action"]},
                blocking=True,
                return_response=True,
            )
            items = (response or {}).get(entity_id, {}).get("items", [])
            wanted = name.casefold()
            if any(
                str(item.get("summary", "")).strip().casefold() == wanted
                for item in items
            ):
                return
            await self.hass.services.async_call(
                "todo",
                "add_item",
                {"entity_id": entity_id, "item": name},
                blocking=True,
            )
        except (HomeAssistantError, probatio.Invalid) as err:
            _LOGGER.warning("Could not add %s to %s: %s", name, entity_id, err)

    # Daily report

    def expiring_report(self) -> list[dict[str, Any]]:
        """Return packages that expire within the warning window or have expired."""
        report = []
        for package in self.inventory.packages():
            left = self.days_left(package)
            if left is None or left > self.warning_days:
                continue
            product = self.inventory.get_product(package.product_id)
            report.append(
                {
                    "package_id": package.id,
                    "name": product.name,
                    "location": str(package.location),
                    "expires": package.expires.isoformat() if package.expires else None,
                    "days_left": left,
                }
            )
        return report

    async def async_report_expiring(self) -> None:
        """Fire `kitchen_expiring` and send the daily notification."""
        report = self.expiring_report()
        self._fire(EVENT_EXPIRING, {"packages": report})
        if not report or not (targets := self.notify_targets):
            return
        try:
            await self.hass.services.async_call(
                "notify",
                "send_message",
                {
                    "entity_id": targets,
                    "title": "Kitchen",
                    "message": notification_message(report),
                },
                blocking=True,
            )
        except (HomeAssistantError, probatio.Invalid) as err:
            _LOGGER.warning("Could not send the expiry notification: %s", err)


def _when(days_left: int) -> str:
    if days_left == 0:
        return "today"
    if days_left == 1:
        return "tomorrow"
    if days_left > 1:
        return f"in {days_left} days"
    if days_left == -1:
        return "yesterday"
    return f"{-days_left} days ago"


def notification_message(report: list[dict[str, Any]]) -> str:
    """Write the daily message: expired food first, then what expires soon."""
    rows: dict[tuple[str, str, int], int] = {}
    for item in report:
        key = (item["name"], item["location"], item["days_left"])
        rows[key] = rows.get(key, 0) + 1

    def line(key: tuple[str, str, int], count: int) -> str:
        name, location, days_left = key
        times = f" ×{count}" if count > 1 else ""
        return f"- {name}{times} ({location}, {_when(days_left)})"

    expired = [line(k, c) for k, c in rows.items() if k[2] < 0]
    soon = [line(k, c) for k, c in rows.items() if k[2] >= 0]
    parts = []
    if expired:
        parts.append("Expired:\n" + "\n".join(expired))
    if soon:
        parts.append("Expiring soon:\n" + "\n".join(soon))
    return "\n\n".join(parts)
