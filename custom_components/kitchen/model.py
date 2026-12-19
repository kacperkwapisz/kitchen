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


class UndoConflictError(KitchenError):
    """The package changed after the event, or the event was already undone."""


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
    category: str | None = None
    unit: str = "pcs"
    shelf_life_days: dict[Location, int] = field(default_factory=dict)
    source: ProductSource = ProductSource.MANUAL

    def to_dict(self) -> dict[str, Any]:
        """Return a JSON-serialisable dict."""
        return {
            "id": self.id,
            "name": self.name,
            "barcode": self.barcode,
            "image_url": self.image_url,
            "category": self.category,
            "unit": self.unit,
            "shelf_life_days": {str(k): v for k, v in self.shelf_life_days.items()},
            "source": str(self.source),
        }

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> Product:
        """Build a product from to_dict() output."""
        return cls(
            id=data["id"],
            name=data["name"],
            barcode=data.get("barcode"),
            image_url=data.get("image_url"),
            category=data.get("category"),
            unit=data.get("unit", "pcs"),
            shelf_life_days={
                Location(k): int(v) for k, v in data.get("shelf_life_days", {}).items()
            },
            source=ProductSource(data.get("source", ProductSource.MANUAL)),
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
    ) -> Package:
        """Add a package and learn the product's shelf life from its date."""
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
        if expires is not None:
            days = (expires - now.date()).days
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
        expires: date | None = None,
        quantity: float | None = None,
        user_id: str | None = None,
    ) -> Package:
        """Change a package's expiry date or quantity."""
        package = self.get_package(package_id)
        if quantity is not None and quantity <= 0:
            raise ValueError("quantity must be positive")
        before = package.to_dict()
        if expires is not None:
            package.expires = expires
        if quantity is not None:
            package.quantity = quantity
        self._record_dicts(
            EventType.EDITED, package, before, package.to_dict(), user_id, now
        )
        return package

    # History

    @property
    def history(self) -> list[HistoryEvent]:
        """All events, oldest first."""
        return list(self._history)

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
