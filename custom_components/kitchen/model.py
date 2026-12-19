"""Kitchen's inventory model: products, packages and their history.

This module has no Home Assistant imports, so it can move into a separate library later.
Time is always passed in by the caller; nothing here reads the clock.
"""

from __future__ import annotations

from dataclasses import dataclass, field
from datetime import date, datetime
from enum import StrEnum
from typing import Any
from uuid import uuid4


class Location(StrEnum):
    """Where a package is kept."""

    FRIDGE = "fridge"
    FREEZER = "freezer"
    PANTRY = "pantry"


class ProductSource(StrEnum):
    """Where a product's details came from."""

    MANUAL = "manual"
    OPEN_FOOD_FACTS = "open_food_facts"
    UPCITEMDB = "upcitemdb"
    AI = "ai"


class EventType(StrEnum):
    """What happened to a package."""

    ADDED = "added"
    USED = "used"
    DISCARDED = "discarded"
    MOVED = "moved"
    OPENED = "opened"
    EDITED = "edited"


class KitchenError(Exception):
    """Base class for Kitchen model errors."""


class UnknownProductError(KitchenError):
    """No product with this id."""


class UnknownPackageError(KitchenError):
    """No package with this id."""


class UnknownEventError(KitchenError):
    """No history event with this id."""


class ProductInStockError(KitchenError):
    """A product can't be deleted while packages of it are in stock."""


class UndoConflictError(KitchenError):
    """The package changed after the event, or the event was already undone."""


class _Keep:
    """Marker for "leave this field as it is"."""

    def __repr__(self) -> str:
        return "KEEP"


KEEP: Any = _Keep()
"""Pass as a field value to leave the field unchanged (None clears it)."""


# Labels a product can carry. The panel shows each as an icon next to the name.
LABELS = ("gluten_free",)


def clean_labels(labels: Any) -> list[str]:
    """Keep the known labels once each, in LABELS order."""
    given = set(labels or ())
    return [label for label in LABELS if label in given]


def _new_id() -> str:
    return uuid4().hex


def _date_or_none(value: str | None) -> date | None:
    return date.fromisoformat(value) if value else None


@dataclass(slots=True, kw_only=True)
class Product:
    """What a package is. Shared by every package of the same product."""

    id: str = field(default_factory=_new_id)
    name: str
    barcode: str | None = None
    image_url: str | None = None
    # Where Kitchen copied image_url from, kept to credit the image's source.
    image_origin: str | None = None
    category: str | None = None
    unit: str = "pcs"
    # How much one package usually holds (10 for a carton of eggs), learned from
    # the last time the household set it. None means one.
    package_quantity: float | None = None
    shelf_life_days: dict[Location, int] = field(default_factory=dict)
    source: ProductSource = ProductSource.MANUAL
    # Facts shown as icons next to the name, such as "gluten_free".
    labels: list[str] = field(default_factory=list)

    def to_dict(self) -> dict[str, Any]:
        """Return a JSON-serialisable dict."""
        return {
            "id": self.id,
            "name": self.name,
            "barcode": self.barcode,
            "image_url": self.image_url,
            "image_origin": self.image_origin,
            "category": self.category,
            "unit": self.unit,
            "package_quantity": self.package_quantity,
            "shelf_life_days": {str(k): v for k, v in self.shelf_life_days.items()},
            "source": str(self.source),
            "labels": list(self.labels),
        }

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> Product:
        """Build a product from to_dict() output."""
        return cls(
            id=data["id"],
            name=data["name"],
            barcode=data.get("barcode"),
            image_url=data.get("image_url"),
            image_origin=data.get("image_origin"),
            category=data.get("category"),
            unit=data.get("unit", "pcs"),
            package_quantity=data.get("package_quantity"),
            shelf_life_days={
                Location(k): int(v) for k, v in data.get("shelf_life_days", {}).items()
            },
            source=ProductSource(data.get("source", ProductSource.MANUAL)),
            labels=clean_labels(data.get("labels")),
        )


@dataclass(slots=True, kw_only=True)
class Package:
    """One physical package, with its own expiry date."""

    id: str = field(default_factory=_new_id)
    product_id: str
    location: Location
    quantity: float = 1.0
    expires: date | None = None
    opened: date | None = None
    added_by: str | None = None
    added_at: datetime

    def to_dict(self) -> dict[str, Any]:
        """Return a JSON-serialisable dict."""
        return {
            "id": self.id,
            "product_id": self.product_id,
            "location": str(self.location),
            "quantity": self.quantity,
            "expires": self.expires.isoformat() if self.expires else None,
            "opened": self.opened.isoformat() if self.opened else None,
            "added_by": self.added_by,
            "added_at": self.added_at.isoformat(),
        }

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> Package:
        """Build a package from to_dict() output."""
        return cls(
            id=data["id"],
            product_id=data["product_id"],
            location=Location(data["location"]),
            quantity=float(data.get("quantity", 1.0)),
            expires=_date_or_none(data.get("expires")),
            opened=_date_or_none(data.get("opened")),
            added_by=data.get("added_by"),
            added_at=datetime.fromisoformat(data["added_at"]),
        )


@dataclass(slots=True, kw_only=True)
class HistoryEvent:
    """A change to a package, with the package's state before and after."""

    id: str = field(default_factory=_new_id)
    type: EventType
    package_id: str
    product_id: str
    before: dict[str, Any] | None
    after: dict[str, Any] | None
    user_id: str | None = None
    at: datetime
    undone: bool = False

    def to_dict(self) -> dict[str, Any]:
        """Return a JSON-serialisable dict."""
        return {
            "id": self.id,
            "type": str(self.type),
            "package_id": self.package_id,
            "product_id": self.product_id,
            "before": self.before,
            "after": self.after,
            "user_id": self.user_id,
            "at": self.at.isoformat(),
            "undone": self.undone,
        }

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> HistoryEvent:
        """Build an event from to_dict() output."""
        return cls(
            id=data["id"],
            type=EventType(data["type"]),
            package_id=data["package_id"],
            product_id=data["product_id"],
            before=data.get("before"),
            after=data.get("after"),
            user_id=data.get("user_id"),
            at=datetime.fromisoformat(data["at"]),
            undone=bool(data.get("undone", False)),
        )


def _expiry_sort_key(package: Package) -> tuple[bool, date, datetime]:
    return (package.expires is None, package.expires or date.max, package.added_at)


@dataclass(slots=True, frozen=True)
class Row:
    """The packages of one product with the same expiry date in one location.

    To-do lists and the calendar show one row per product, location and date.
    """

    product: Product
    location: Location
    expires: date | None
    packages: tuple[Package, ...]

    @property
    def uid(self) -> str:
        """A stable id for the row, built from what groups it."""
        return row_uid(self.location, self.product.id, self.expires)

    @property
    def count(self) -> int:
        """How many packages the row holds."""
        return len(self.packages)


def row_uid(location: Location, product_id: str, expires: date | None) -> str:
    """Return the id of the row for a location, product and expiry date."""
    return f"{location}:{product_id}:{expires.isoformat() if expires else 'none'}"


class Inventory:
    """All products, packages and history of one household."""

    def __init__(self) -> None:
        """Create an empty inventory."""
        self._products: dict[str, Product] = {}
        self._packages: dict[str, Package] = {}
        self._history: list[HistoryEvent] = []

    # Products

    def add_product(self, product: Product) -> Product:
        """Add or replace a product."""
        self._products[product.id] = product
        return product

    def get_product(self, product_id: str) -> Product:
        """Return a product by id."""
        try:
            return self._products[product_id]
        except KeyError:
            raise UnknownProductError(product_id) from None

    def get_product_by_barcode(self, barcode: str) -> Product | None:
        """Return the product with this barcode, if any."""
        return next((p for p in self._products.values() if p.barcode == barcode), None)

    def find_product_by_name(self, name: str) -> Product | None:
        """Return a product whose name matches, ignoring case and outer spaces."""
        wanted = name.strip().casefold()
        return next(
            (p for p in self._products.values() if p.name.strip().casefold() == wanted),
            None,
        )

    def update_product(
        self,
        product_id: str,
        *,
        name: str = KEEP,
        barcode: str | None = KEEP,
        image_url: str | None = KEEP,
        image_origin: str | None = KEEP,
        category: str | None = KEEP,
        unit: str = KEEP,
        package_quantity: float | None = KEEP,
        labels: list[str] = KEEP,
    ) -> Product:
        """Change a product's details. Fields left at KEEP stay as they are.

        A new image_url without an image_origin has no origin to credit.
        """
        product = self.get_product(product_id)
        if name is not KEEP:
            if not name.strip():
                raise ValueError("name must not be empty")
            product.name = name.strip()
        if barcode is not KEEP:
            barcode = barcode.strip() if barcode else None
            other = self.get_product_by_barcode(barcode) if barcode else None
            if other is not None and other.id != product_id:
                raise ValueError(f"{other.name} already has barcode {barcode}")
            product.barcode = barcode
        if image_url is not KEEP:
            product.image_url = image_url
            product.image_origin = None if image_origin is KEEP else image_origin
        if category is not KEEP:
            product.category = category
        if unit is not KEEP:
            product.unit = unit
        if package_quantity is not KEEP:
            product.package_quantity = (
                None if package_quantity in (None, 1) else package_quantity
            )
        if labels is not KEEP:
            product.labels = clean_labels(labels)
        return product

    def remove_product(self, product_id: str) -> Product:
        """Forget a product and its history. Packages in stock must go first."""
        product = self.get_product(product_id)
        if any(p.product_id == product_id for p in self._packages.values()):
            raise ProductInStockError(product_id)
        del self._products[product_id]
        self._history = [e for e in self._history if e.product_id != product_id]
        return product

    @property
    def products(self) -> list[Product]:
        """All products."""
        return list(self._products.values())

    def suggest_expiry(
        self, product_id: str, location: Location, today: date
    ) -> date | None:
        """Suggest an expiry date from the product's learned shelf life."""
        days = self.get_product(product_id).shelf_life_days.get(location)
        if days is None:
            return None
        return date.fromordinal(today.toordinal() + days)

    # Packages

    def get_package(self, package_id: str) -> Package:
        """Return a package by id."""
        try:
            return self._packages[package_id]
        except KeyError:
            raise UnknownPackageError(package_id) from None

    def packages(self, location: Location | None = None) -> list[Package]:
        """Return packages, soonest expiry first and undated ones last."""
        found = (
            p
            for p in self._packages.values()
            if location is None or p.location == location
        )
        return sorted(found, key=_expiry_sort_key)

    def packages_of_product(
        self, product_id: str, location: Location | None = None
    ) -> list[Package]:
        """Return a product's packages, soonest expiry first."""
        return [p for p in self.packages(location) if p.product_id == product_id]

    def rows(self, location: Location | None = None) -> list[Row]:
        """Group packages by location, product and expiry date.

        Rows come soonest expiry first, undated ones last, then by product name.
        """
        groups: dict[tuple[Location, str, date | None], list[Package]] = {}
        for package in self.packages(location):
            key = (package.location, package.product_id, package.expires)
            groups.setdefault(key, []).append(package)
        rows = [
            Row(
                product=self._products[product_id],
                location=loc,
                expires=expires,
                packages=tuple(packages),
            )
            for (loc, product_id, expires), packages in groups.items()
            if product_id in self._products
        ]
        rows.sort(
            key=lambda r: (
                r.expires is None,
                r.expires or date.max,
                r.product.name.casefold(),
                r.location,
            )
        )
        return rows

    def get_row(self, uid: str) -> Row | None:
        """Return the row with this id, if it still has packages."""
        return next((r for r in self.rows() if r.uid == uid), None)

    def add_package(
        self,
        product_id: str,
        location: Location,
        *,
        now: datetime,
        quantity: float = 1.0,
        expires: date | None = None,
        opened: date | None = None,
        user_id: str | None = None,
        today: date | None = None,
        learn: bool = True,
    ) -> Package:
        """Add a package and learn the product's shelf life from its date.

        `today` is the household's local date (defaults to `now`'s date). Pass
        `learn=False` when the date is only a suggestion nobody confirmed.
        """
        product = self.get_product(product_id)
        if quantity <= 0:
            raise ValueError("quantity must be positive")
        package = Package(
            product_id=product_id,
            location=location,
            quantity=quantity,
            expires=expires,
            opened=opened,
            added_by=user_id,
            added_at=now,
        )
        self._packages[package.id] = package
        if expires is not None and learn:
            days = (expires - (today or now.date())).days
            if days >= 0:
                product.shelf_life_days[location] = days
        self._record(EventType.ADDED, None, package, user_id, now)
        return package

    def consume(
        self,
        package_id: str,
        *,
        now: datetime,
        amount: float | None = None,
        user_id: str | None = None,
    ) -> Package | None:
        """Use some or all of a package. Returns None when it is used up."""
        package = self.get_package(package_id)
        if amount is not None and amount <= 0:
            raise ValueError("amount must be positive")
        before = package.to_dict()
        if amount is None or amount >= package.quantity:
            del self._packages[package_id]
            self._record_dicts(EventType.USED, package, before, None, user_id, now)
            return None
        package.quantity -= amount
        self._record_dicts(
            EventType.USED, package, before, package.to_dict(), user_id, now
        )
        return package

    def discard(
        self, package_id: str, *, now: datetime, user_id: str | None = None
    ) -> None:
        """Throw a package away."""
        package = self.get_package(package_id)
        before = package.to_dict()
        del self._packages[package_id]
        self._record_dicts(EventType.DISCARDED, package, before, None, user_id, now)

    def move(
        self,
        package_id: str,
        location: Location,
        *,
        now: datetime,
        user_id: str | None = None,
    ) -> Package:
        """Move a package to another location."""
        package = self.get_package(package_id)
        before = package.to_dict()
        package.location = location
        self._record_dicts(
            EventType.MOVED, package, before, package.to_dict(), user_id, now
        )
        return package

    def open(
        self,
        package_id: str,
        *,
        on: date,
        now: datetime,
        user_id: str | None = None,
    ) -> Package:
        """Mark a package as opened."""
        package = self.get_package(package_id)
        before = package.to_dict()
        package.opened = on
        self._record_dicts(
            EventType.OPENED, package, before, package.to_dict(), user_id, now
        )
        return package

    def edit(
        self,
        package_id: str,
        *,
        now: datetime,
        expires: date | None = KEEP,
        quantity: float = KEEP,
        user_id: str | None = None,
    ) -> Package:
        """Change a package's expiry date or quantity.

        Fields left at KEEP stay as they are; `expires=None` removes the date.
        """
        package = self.get_package(package_id)
        if quantity is not KEEP and (quantity is None or quantity <= 0):
            raise ValueError("quantity must be positive")
        before = package.to_dict()
        if expires is not KEEP:
            package.expires = expires
        if quantity is not KEEP:
            package.quantity = float(quantity)
        self._record_dicts(
            EventType.EDITED, package, before, package.to_dict(), user_id, now
        )
        return package

    # History

    @property
    def history(self) -> list[HistoryEvent]:
        """All events, oldest first."""
        return list(self._history)

    @property
    def last_event(self) -> HistoryEvent | None:
        """The most recent event."""
        return self._history[-1] if self._history else None

    def history_page(
        self, limit: int = 50, before: str | None = None
    ) -> list[HistoryEvent]:
        """Return up to `limit` events, newest first, older than event `before`."""
        if limit <= 0:
            raise ValueError("limit must be positive")
        end = len(self._history)
        if before is not None:
            end = next((i for i, e in enumerate(self._history) if e.id == before), None)
            if end is None:
                raise UnknownEventError(before)
        return list(reversed(self._history[max(0, end - limit) : end]))

    def undo(self, event_id: str) -> Package | None:
        """Put the package back the way it was before the event.

        Only works while the package is still in the state the event left it in.
        Returns the restored package, or None when undoing removed it.
        """
        event = next((e for e in self._history if e.id == event_id), None)
        if event is None:
            raise UnknownEventError(event_id)
        if event.undone:
            raise UndoConflictError(f"event {event_id} was already undone")
        current = self._packages.get(event.package_id)
        current_state = current.to_dict() if current else None
        if current_state != event.after:
            raise UndoConflictError(f"package {event.package_id} changed since")
        event.undone = True
        if event.before is None:
            del self._packages[event.package_id]
            return None
        restored = Package.from_dict(event.before)
        self._packages[restored.id] = restored
        return restored

    def _record(
        self,
        type_: EventType,
        before: Package | None,
        after: Package | None,
        user_id: str | None,
        now: datetime,
    ) -> None:
        package = after or before
        assert package is not None
        self._record_dicts(
            type_,
            package,
            before.to_dict() if before else None,
            after.to_dict() if after else None,
            user_id,
            now,
        )

    def _record_dicts(
        self,
        type_: EventType,
        package: Package,
        before: dict[str, Any] | None,
        after: dict[str, Any] | None,
        user_id: str | None,
        now: datetime,
    ) -> None:
        self._history.append(
            HistoryEvent(
                type=type_,
                package_id=package.id,
                product_id=package.product_id,
                before=before,
                after=after,
                user_id=user_id,
                at=now,
            )
        )

    # Storage

    def to_dict(self) -> dict[str, Any]:
        """Return a JSON-serialisable dict of the whole inventory."""
        return {
            "products": [p.to_dict() for p in self._products.values()],
            "packages": [p.to_dict() for p in self._packages.values()],
            "history": [e.to_dict() for e in self._history],
        }

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> Inventory:
        """Build an inventory from to_dict() output."""
        inventory = cls()
        for item in data.get("products", []):
            product = Product.from_dict(item)
            inventory._products[product.id] = product
        for item in data.get("packages", []):
            package = Package.from_dict(item)
            inventory._packages[package.id] = package
        inventory._history = [
            HistoryEvent.from_dict(e) for e in data.get("history", [])
        ]
        return inventory
