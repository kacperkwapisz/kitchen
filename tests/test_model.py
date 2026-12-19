"""Tests for Kitchen's inventory model."""

from datetime import UTC, date, datetime, timedelta

import pytest

from custom_components.kitchen.model import (
    EventType,
    Inventory,
    Location,
    Product,
    ProductSource,
    UndoConflictError,
    UnknownEventError,
    UnknownPackageError,
    UnknownProductError,
)

NOW = datetime(2026, 12, 19, 10, 0, tzinfo=UTC)
TODAY = NOW.date()


@pytest.fixture
def inventory() -> Inventory:
    """Return an empty inventory."""
    return Inventory()


@pytest.fixture
def skyr(inventory: Inventory) -> Product:
    """Return a product added to the inventory."""
    return inventory.add_product(Product(name="Skyr", barcode="4001234567890"))


def test_barcode_lookup(inventory: Inventory, skyr: Product) -> None:
    """Products are found by barcode."""
    assert inventory.get_product_by_barcode("4001234567890") is skyr
    assert inventory.get_product_by_barcode("0000") is None


def test_unknown_product(inventory: Inventory) -> None:
    """Adding a package for an unknown product fails."""
    with pytest.raises(UnknownProductError):
        inventory.add_package("missing", Location.FRIDGE, now=NOW)


def test_learns_shelf_life_per_location(inventory: Inventory, skyr: Product) -> None:
    """The last date entered teaches the product's shelf life for that location."""
    assert inventory.suggest_expiry(skyr.id, Location.FRIDGE, TODAY) is None

    inventory.add_package(
        skyr.id, Location.FRIDGE, now=NOW, expires=TODAY + timedelta(days=14)
    )
    assert skyr.shelf_life_days == {Location.FRIDGE: 14}
    assert inventory.suggest_expiry(skyr.id, Location.FRIDGE, date(2027, 1, 1)) == date(
        2027, 1, 15
    )
    assert inventory.suggest_expiry(skyr.id, Location.FREEZER, TODAY) is None

    inventory.add_package(
        skyr.id, Location.FRIDGE, now=NOW, expires=TODAY + timedelta(days=10)
    )
    assert skyr.shelf_life_days[Location.FRIDGE] == 10


def test_past_or_missing_date_does_not_teach(
    inventory: Inventory, skyr: Product
) -> None:
    """Expired dates and missing dates leave the learned shelf life alone."""
    inventory.add_package(skyr.id, Location.FRIDGE, now=NOW)
    inventory.add_package(
        skyr.id, Location.FRIDGE, now=NOW, expires=TODAY - timedelta(days=1)
    )
    assert skyr.shelf_life_days == {}


def test_packages_keep_their_own_dates(inventory: Inventory, skyr: Product) -> None:
    """Two packs of one product keep separate dates, sorted soonest first."""
    later = inventory.add_package(
        skyr.id, Location.FRIDGE, now=NOW, expires=date(2027, 1, 3)
    )
    undated = inventory.add_package(skyr.id, Location.FRIDGE, now=NOW)
    sooner = inventory.add_package(
        skyr.id, Location.FRIDGE, now=NOW, expires=date(2026, 12, 24)
    )
    frozen = inventory.add_package(skyr.id, Location.FREEZER, now=NOW)

    assert inventory.packages(Location.FRIDGE) == [sooner, later, undated]
    assert inventory.packages(Location.FREEZER) == [frozen]
    assert len(inventory.packages()) == 4


def test_invalid_quantities(inventory: Inventory, skyr: Product) -> None:
    """Zero or negative amounts are refused."""
    with pytest.raises(ValueError):
        inventory.add_package(skyr.id, Location.FRIDGE, now=NOW, quantity=0)
    package = inventory.add_package(skyr.id, Location.FRIDGE, now=NOW)
    with pytest.raises(ValueError):
        inventory.consume(package.id, now=NOW, amount=0)
    with pytest.raises(ValueError):
        inventory.edit(package.id, now=NOW, quantity=-1)


def test_consume_partial_then_rest(inventory: Inventory, skyr: Product) -> None:
    """Using part of a package lowers its quantity; using the rest removes it."""
    eggs = inventory.add_package(
        skyr.id, Location.FRIDGE, now=NOW, quantity=10, user_id="anna"
    )
    left = inventory.consume(eggs.id, now=NOW, amount=3, user_id="ben")
    assert left is eggs
    assert eggs.quantity == 7

    assert inventory.consume(eggs.id, now=NOW, amount=99) is None
    with pytest.raises(UnknownPackageError):
        inventory.get_package(eggs.id)

    added, used_some, used_rest = inventory.history
    assert added.type is EventType.ADDED
    assert added.user_id == "anna"
    assert used_some.type is EventType.USED
    assert used_some.user_id == "ben"
    assert used_some.after is not None
    assert used_some.after["quantity"] == 7
    assert used_rest.after is None


def test_consume_all_by_default(inventory: Inventory, skyr: Product) -> None:
    """Consume without an amount uses the whole package."""
    package = inventory.add_package(skyr.id, Location.FRIDGE, now=NOW, quantity=2)
    assert inventory.consume(package.id, now=NOW) is None
    assert inventory.packages() == []


def test_discard(inventory: Inventory, skyr: Product) -> None:
    """Discarding removes the package and records it."""
    package = inventory.add_package(skyr.id, Location.FRIDGE, now=NOW)
    inventory.discard(package.id, now=NOW, user_id="anna")
    assert inventory.packages() == []
    assert inventory.history[-1].type is EventType.DISCARDED


def test_move_open_edit(inventory: Inventory, skyr: Product) -> None:
    """Move, open and edit change the package and are recorded."""
    package = inventory.add_package(skyr.id, Location.FRIDGE, now=NOW)

    inventory.move(package.id, Location.FREEZER, now=NOW)
    assert package.location is Location.FREEZER
    assert inventory.packages(Location.FRIDGE) == []

    inventory.open(package.id, on=TODAY, now=NOW)
    assert package.opened == TODAY

    inventory.edit(package.id, now=NOW, expires=date(2027, 2, 1), quantity=0.5)
    assert package.expires == date(2027, 2, 1)
    assert package.quantity == 0.5

    assert [e.type for e in inventory.history] == [
        EventType.ADDED,
        EventType.MOVED,
        EventType.OPENED,
        EventType.EDITED,
    ]


def test_undo_restores_used_package(inventory: Inventory, skyr: Product) -> None:
    """Undoing a use brings the package back as it was."""
    package = inventory.add_package(
        skyr.id, Location.FRIDGE, now=NOW, expires=date(2026, 12, 24)
    )
    inventory.consume(package.id, now=NOW)
    restored = inventory.undo(inventory.history[-1].id)

    assert restored is not None
    assert restored.to_dict() == package.to_dict()
    assert inventory.packages() == [restored]
    assert inventory.history[-1].undone


def test_undo_add_removes_package(inventory: Inventory, skyr: Product) -> None:
    """Undoing an add removes the package."""
    inventory.add_package(skyr.id, Location.FRIDGE, now=NOW)
    assert inventory.undo(inventory.history[-1].id) is None
    assert inventory.packages() == []


def test_undo_partial_use(inventory: Inventory, skyr: Product) -> None:
    """Undoing a partial use restores the quantity."""
    package = inventory.add_package(skyr.id, Location.FRIDGE, now=NOW, quantity=6)
    inventory.consume(package.id, now=NOW, amount=2)
    restored = inventory.undo(inventory.history[-1].id)
    assert restored is not None
    assert restored.quantity == 6


def test_undo_conflict_when_package_changed(
    inventory: Inventory, skyr: Product
) -> None:
    """An event can't be undone once the package has changed since."""
    package = inventory.add_package(skyr.id, Location.FRIDGE, now=NOW, quantity=6)
    inventory.consume(package.id, now=NOW, amount=2)
    use_event = inventory.history[-1]
    inventory.move(package.id, Location.FREEZER, now=NOW)

    with pytest.raises(UndoConflictError):
        inventory.undo(use_event.id)
    assert package.quantity == 4
    assert not use_event.undone


def test_undo_twice_conflicts(inventory: Inventory, skyr: Product) -> None:
    """The same event can't be undone twice."""
    package = inventory.add_package(skyr.id, Location.FRIDGE, now=NOW)
    inventory.discard(package.id, now=NOW)
    event_id = inventory.history[-1].id
    inventory.undo(event_id)
    with pytest.raises(UndoConflictError):
        inventory.undo(event_id)


def test_undo_unknown_event(inventory: Inventory) -> None:
    """Undoing an unknown event fails."""
    with pytest.raises(UnknownEventError):
        inventory.undo("missing")


def test_round_trip(inventory: Inventory) -> None:
    """to_dict and from_dict keep everything."""
    product = inventory.add_product(
        Product(
            name="Peas",
            barcode="123",
            image_url="https://example.com/peas.jpg",
            category="vegetables",
            unit="g",
            source=ProductSource.OPEN_FOOD_FACTS,
        )
    )
    package = inventory.add_package(
        product.id,
        Location.FREEZER,
        now=NOW,
        quantity=450,
        expires=date(2027, 6, 1),
        opened=TODAY,
        user_id="anna",
    )
    inventory.consume(package.id, now=NOW, amount=150)
    inventory.undo(inventory.history[-1].id)

    data = inventory.to_dict()
    loaded = Inventory.from_dict(data)

    assert loaded.to_dict() == data
    loaded_product = loaded.get_product(product.id)
    assert loaded_product.shelf_life_days == {Location.FREEZER: 164}
    assert loaded_product.source is ProductSource.OPEN_FOOD_FACTS
    loaded_package = loaded.get_package(package.id)
    assert loaded_package.location is Location.FREEZER
    assert loaded_package.expires == date(2027, 6, 1)
    assert loaded_package.added_at == NOW
    assert loaded.history[-1].undone


def test_rows_group_by_product_date_and_location(
    inventory: Inventory, skyr: Product
) -> None:
    """Packages of one product with the same date share a row."""
    milk = inventory.add_product(Product(name="Milk"))
    for _ in range(2):
        inventory.add_package(
            skyr.id, Location.FRIDGE, now=NOW, expires=date(2026, 12, 24)
        )
    inventory.add_package(skyr.id, Location.FRIDGE, now=NOW, expires=date(2027, 1, 2))
    inventory.add_package(
        skyr.id, Location.FREEZER, now=NOW, expires=date(2026, 12, 24)
    )
    inventory.add_package(milk.id, Location.FRIDGE, now=NOW, expires=date(2026, 12, 21))
    inventory.add_package(milk.id, Location.FRIDGE, now=NOW)

    rows = inventory.rows(Location.FRIDGE)
    assert [(r.product.name, r.expires, r.count) for r in rows] == [
        ("Milk", date(2026, 12, 21), 1),
        ("Skyr", date(2026, 12, 24), 2),
        ("Skyr", date(2027, 1, 2), 1),
        ("Milk", None, 1),
    ]
    assert rows[1].uid == f"fridge:{skyr.id}:2026-12-24"
    assert rows[3].uid == f"fridge:{milk.id}:none"
    assert inventory.get_row(rows[1].uid) == rows[1]
    assert inventory.get_row("fridge:missing:none") is None
    assert len(inventory.rows()) == 5


def test_update_product(inventory: Inventory, skyr: Product) -> None:
    """Product details change; untouched fields stay."""
    inventory.update_product(skyr.id, name=" Skyr natural ", category="dairy")
    assert skyr.name == "Skyr natural"
    assert skyr.category == "dairy"
    assert skyr.barcode == "4001234567890"
    inventory.update_product(skyr.id, image_url=None, unit="g")
    assert skyr.unit == "g"
    with pytest.raises(ValueError):
        inventory.update_product(skyr.id, name="  ")
    with pytest.raises(UnknownProductError):
        inventory.update_product("missing", name="x")


def test_find_product_by_name(inventory: Inventory, skyr: Product) -> None:
    """Names match regardless of case and outer spaces."""
    assert inventory.find_product_by_name("  sKYR ") is skyr
    assert inventory.find_product_by_name("Milk") is None


def test_edit_can_clear_expiry(inventory: Inventory, skyr: Product) -> None:
    """Passing None removes the date; leaving it out keeps it."""
    package = inventory.add_package(
        skyr.id, Location.FRIDGE, now=NOW, expires=date(2027, 1, 1)
    )
    inventory.edit(package.id, now=NOW, quantity=2)
    assert package.expires == date(2027, 1, 1)
    inventory.edit(package.id, now=NOW, expires=None)
    assert package.expires is None
    assert package.quantity == 2


def test_suggested_date_does_not_teach(inventory: Inventory, skyr: Product) -> None:
    """A date nobody confirmed leaves the learned shelf life alone."""
    inventory.add_package(
        skyr.id, Location.FRIDGE, now=NOW, expires=date(2027, 1, 1), learn=False
    )
    assert skyr.shelf_life_days == {}


def test_learning_uses_local_today(inventory: Inventory, skyr: Product) -> None:
    """Shelf life counts from the household's date, not the UTC date."""
    late = datetime(2026, 12, 19, 23, 30, tzinfo=UTC)
    inventory.add_package(
        skyr.id,
        Location.FRIDGE,
        now=late,
        today=date(2026, 12, 20),
        expires=date(2026, 12, 30),
    )
    assert skyr.shelf_life_days == {Location.FRIDGE: 10}


def test_history_page(inventory: Inventory, skyr: Product) -> None:
    """History pages go newest first and continue before an event."""
    packages = [
        inventory.add_package(skyr.id, Location.FRIDGE, now=NOW) for _ in range(5)
    ]
    first = inventory.history_page(2)
    assert [e.package_id for e in first] == [packages[4].id, packages[3].id]
    second = inventory.history_page(2, before=first[-1].id)
    assert [e.package_id for e in second] == [packages[2].id, packages[1].id]
    last = inventory.history_page(10, before=second[-1].id)
    assert [e.package_id for e in last] == [packages[0].id]
    assert inventory.last_event is not None
    assert inventory.last_event.package_id == packages[4].id
    with pytest.raises(UnknownEventError):
        inventory.history_page(2, before="missing")
    with pytest.raises(ValueError):
        inventory.history_page(0)


def test_packages_of_product(inventory: Inventory, skyr: Product) -> None:
    """A product's packages come soonest first, optionally in one location."""
    later = inventory.add_package(
        skyr.id, Location.FRIDGE, now=NOW, expires=date(2027, 1, 3)
    )
    sooner = inventory.add_package(
        skyr.id, Location.PANTRY, now=NOW, expires=date(2026, 12, 20)
    )
    assert inventory.packages_of_product(skyr.id) == [sooner, later]
    assert inventory.packages_of_product(skyr.id, Location.FRIDGE) == [later]
