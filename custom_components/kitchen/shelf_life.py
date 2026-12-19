"""Typical shelf lives by food category, and categories from product databases.

This module has no Home Assistant imports. The numbers are rough, cautious defaults
for an unopened package, used only when Kitchen hasn't learned a product's shelf life
from the household yet. They follow the order of magnitude of USDA FoodKeeper's
guidance.
"""

from __future__ import annotations

import re
from enum import StrEnum

from .model import Location


class Category(StrEnum):
    """Kitchen's food categories."""

    DAIRY = "dairy"
    CHEESE = "cheese"
    MEAT = "meat"
    FISH = "fish"
    EGGS = "eggs"
    VEGETABLES = "vegetables"
    FRUIT = "fruit"
    BREAD = "bread"
    LEFTOVERS = "leftovers"
    READY_MEALS = "ready_meals"
    DRINKS = "drinks"
    FROZEN = "frozen"
    SWEETS = "sweets"
    SAUCES = "sauces"
    PANTRY = "pantry"


_F, _Z, _P = Location.FRIDGE, Location.FREEZER, Location.PANTRY

# Days an unopened package keeps, per location. A missing location means the food
# isn't usually kept there, so Kitchen doesn't guess.
SHELF_LIFE_DAYS: dict[Category, dict[Location, int]] = {
    Category.DAIRY: {_F: 7, _Z: 90},
    Category.CHEESE: {_F: 21, _Z: 180},
    Category.MEAT: {_F: 2, _Z: 120},
    Category.FISH: {_F: 2, _Z: 90},
    Category.EGGS: {_F: 28},
    Category.VEGETABLES: {_F: 7, _Z: 240, _P: 5},
    Category.FRUIT: {_F: 7, _Z: 240, _P: 5},
    Category.BREAD: {_F: 7, _Z: 90, _P: 4},
    Category.LEFTOVERS: {_F: 3, _Z: 90},
    Category.READY_MEALS: {_F: 3, _Z: 90},
    Category.DRINKS: {_F: 7, _P: 180},
    Category.FROZEN: {_F: 2, _Z: 180},
    Category.SWEETS: {_F: 180, _Z: 365, _P: 180},
    Category.SAUCES: {_F: 90, _P: 365},
    Category.PANTRY: {_F: 365, _Z: 365, _P: 365},
}

# Where a newly bought package of each category usually goes.
USUAL_LOCATION: dict[Category, Location] = {
    Category.DAIRY: _F,
    Category.CHEESE: _F,
    Category.MEAT: _F,
    Category.FISH: _F,
    Category.EGGS: _F,
    Category.VEGETABLES: _F,
    Category.FRUIT: _P,
    Category.BREAD: _P,
    Category.LEFTOVERS: _F,
    Category.READY_MEALS: _F,
    Category.DRINKS: _P,
    Category.FROZEN: _Z,
    Category.SWEETS: _P,
    Category.SAUCES: _P,
    Category.PANTRY: _P,
}

# Open Food Facts category tags, most specific category first: a fruit yogurt is dairy,
# a frozen pizza is frozen food, orange juice is a drink rather than fruit.
_OFF_TAGS: tuple[tuple[Category, frozenset[str]], ...] = (
    (
        Category.FROZEN,
        frozenset({"en:frozen-foods", "en:frozen-desserts", "en:ice-creams"}),
    ),
    (Category.EGGS, frozenset({"en:eggs", "en:chicken-eggs"})),
    (Category.CHEESE, frozenset({"en:cheeses"})),
    (
        Category.DAIRY,
        frozenset(
            {
                "en:dairies",
                "en:milks",
                "en:yogurts",
                "en:fermented-milk-products",
                "en:creams",
                "en:butters",
                "en:dairy-desserts",
            }
        ),
    ),
    (
        Category.FISH,
        frozenset({"en:fishes", "en:seafood", "en:fishes-and-their-products"}),
    ),
    (
        Category.MEAT,
        frozenset(
            {
                "en:meats",
                "en:poultries",
                "en:sausages",
                "en:hams",
                "en:prepared-meats",
                "en:meats-and-their-products",
            }
        ),
    ),
    (Category.READY_MEALS, frozenset({"en:meals", "en:prepared-salads"})),
    (
        Category.DRINKS,
        frozenset(
            {
                "en:beverages",
                "en:waters",
                "en:juices",
                "en:fruit-juices",
                "en:sodas",
                "en:plant-based-milks",
            }
        ),
    ),
    (
        Category.BREAD,
        frozenset({"en:breads", "en:viennoiseries", "en:pastries", "en:cakes"}),
    ),
    (
        Category.SWEETS,
        frozenset(
            {
                "en:sweet-snacks",
                "en:confectioneries",
                "en:chocolates",
                "en:biscuits",
                "en:sweet-spreads",
                "en:candies",
            }
        ),
    ),
    (Category.SAUCES, frozenset({"en:sauces", "en:condiments", "en:dressings"})),
    (
        Category.VEGETABLES,
        frozenset({"en:vegetables", "en:fresh-vegetables", "en:salads"}),
    ),
    (Category.FRUIT, frozenset({"en:fruits", "en:fresh-fruits"})),
    (
        Category.PANTRY,
        frozenset(
            {
                "en:pastas",
                "en:rices",
                "en:flours",
                "en:cereals-and-potatoes",
                "en:breakfast-cereals",
                "en:canned-foods",
                "en:dried-products",
                "en:legumes",
                "en:sugars",
                "en:salty-snacks",
                "en:coffees",
                "en:teas",
            }
        ),
    ),
)

# Word beginnings in a free-text category such as UPCitemdb's
# "Food, Beverages & Tobacco > Food Items > Grains, Rice & Cereal". Only the last part
# of such a path is matched, since the first ones are too broad.
_KEYWORDS: tuple[tuple[Category, tuple[str, ...]], ...] = (
    (Category.FROZEN, ("frozen", "ice cream")),
    (Category.EGGS, ("eggs",)),
    (Category.CHEESE, ("cheese",)),
    (Category.DAIRY, ("dairy", "milk", "yogurt", "yoghurt", "butter", "cream")),
    (Category.FISH, ("fish", "seafood")),
    (Category.MEAT, ("meat", "poultry", "sausage", "ham", "bacon")),
    (Category.READY_MEALS, ("meal",)),
    (Category.DRINKS, ("beverage", "drink", "juice", "water", "soda")),
    (Category.BREAD, ("bread", "bakery", "pastr", "cake")),
    (Category.SWEETS, ("candy", "chocolate", "sweet", "snack", "cookie", "biscuit")),
    (Category.SAUCES, ("sauce", "condiment", "dressing")),
    (Category.VEGETABLES, ("vegetable",)),
    (Category.FRUIT, ("fruit",)),
    (Category.PANTRY, ("grain", "rice", "cereal", "pasta", "flour", "canned", "teas")),
)


def category_from_tags(tags: list[str] | tuple[str, ...]) -> Category | None:
    """Map Open Food Facts `categories_tags` to a Kitchen category."""
    found = set(tags)
    for category, wanted in _OFF_TAGS:
        if found & wanted:
            return category
    return None


def category_from_text(text: str | None) -> Category | None:
    """Map a free-text category, such as UPCitemdb's, to a Kitchen category."""
    if not text:
        return None
    words = re.findall(r"[a-z]+", text.rsplit(">", 1)[-1].casefold())
    for category, beginnings in _KEYWORDS:
        if any(word.startswith(beginnings) for word in words):
            return category
    return None


def typical_shelf_life(category: str | None, location: Location) -> int | None:
    """Return the typical shelf life in days for a category kept in a location."""
    if category is None:
        return None
    try:
        days_by_location = SHELF_LIFE_DAYS[Category(category)]
    except ValueError:
        return None
    return days_by_location.get(location)


def usual_location(category: str | None) -> Location | None:
    """Return where a package of a category is usually kept, if Kitchen knows."""
    if category is None:
        return None
    try:
        return USUAL_LOCATION[Category(category)]
    except ValueError:
        return None
