"""Tests for Kitchen's shelf-life table and category mapping."""

from custom_components.kitchen.model import Location
from custom_components.kitchen.shelf_life import (
    Category,
    category_from_tags,
    category_from_text,
    typical_shelf_life,
)


def test_open_food_facts_tags() -> None:
    """The most specific category wins."""
    assert category_from_tags(["en:dairies", "en:fruits", "en:yogurts"]) == (
        Category.DAIRY
    )
    assert category_from_tags(["en:beverages", "en:fruit-juices", "en:fruits"]) == (
        Category.DRINKS
    )
    assert category_from_tags(["en:frozen-foods", "en:pizzas"]) == Category.FROZEN
    assert category_from_tags(["en:spreads", "en:sweet-spreads"]) == Category.SWEETS
    assert category_from_tags(["en:plant-based-foods-and-beverages"]) is None
    assert category_from_tags([]) is None


def test_free_text_categories() -> None:
    """UPCitemdb paths match on their last part only."""
    assert (
        category_from_text(
            "Food, Beverages & Tobacco > Food Items > Grains, Rice & Cereal"
        )
        == Category.PANTRY
    )
    assert (
        category_from_text("Food, Beverages & Tobacco > Food Items > Candy")
        == Category.SWEETS
    )
    assert category_from_text("Food, Beverages & Tobacco > Beverages > Juice") == (
        Category.DRINKS
    )
    assert category_from_text("Eggplant") is None
    assert category_from_text("Steaks") is None
    assert category_from_text(None) is None


def test_typical_shelf_life() -> None:
    """Days come per category and location; unknown ones give None."""
    assert typical_shelf_life("dairy", Location.FRIDGE) == 7
    assert typical_shelf_life("dairy", Location.PANTRY) is None
    assert typical_shelf_life("meat", Location.FREEZER) == 120
    assert typical_shelf_life("crisps", Location.PANTRY) is None
    assert typical_shelf_life(None, Location.FRIDGE) is None
