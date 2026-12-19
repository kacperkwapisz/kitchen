"""Look up food products by barcode in Open Food Facts and UPCitemdb.

This module only needs aiohttp and has no Home Assistant imports, so it can become a
separate library. The caller passes in its own aiohttp session.
"""

from __future__ import annotations

import asyncio
import logging
from collections.abc import Awaitable, Callable
from dataclasses import dataclass, field
from typing import Any

import aiohttp

_LOGGER = logging.getLogger(__name__)

OPEN_FOOD_FACTS_URL = "https://world.openfoodfacts.org/api/v3/product/{barcode}"
UPCITEMDB_URL = "https://api.upcitemdb.com/prod/trial/lookup"
DEFAULT_TIMEOUT = 10.0
# Waits before the second and third try of a source that timed out or broke down.
# A rate limit isn't retried, since asking again only makes it last longer.
RETRY_DELAYS = (1.0, 2.0)

SOURCE_OPEN_FOOD_FACTS = "open_food_facts"
SOURCE_UPCITEMDB = "upcitemdb"


class ProductLookupError(Exception):
    """A product database could not be asked or gave an unusable answer."""


class RateLimitedError(ProductLookupError):
    """A product database refused the request because of its rate limit."""


@dataclass(frozen=True, slots=True, kw_only=True)
class ProductInfo:
    """What a product database knows about a barcode."""

    barcode: str
    name: str
    source: str
    brand: str | None = None
    image_url: str | None = None
    quantity_text: str | None = None
    categories: tuple[str, ...] = field(default_factory=tuple)
    """Open Food Facts category tags, or UPCitemdb's category path."""
    labels: tuple[str, ...] = field(default_factory=tuple)
    """Open Food Facts label tags, such as en:no-gluten."""


def normalize_barcode(barcode: str) -> str:
    """Strip spaces and dashes; raise ValueError unless only digits remain."""
    cleaned = "".join(ch for ch in barcode if ch not in " -")
    if not cleaned.isdigit() or not 6 <= len(cleaned) <= 14:
        raise ValueError(f"not a barcode: {barcode!r}")
    return cleaned


def _language(language: str) -> str:
    """Return the two-letter code Open Food Facts uses, such as "de" for "de-AT"."""
    return language.split("-")[0].split("_")[0].lower() or "en"


def _text(value: Any) -> str | None:
    if not isinstance(value, str):
        return None
    return value.strip() or None


class ProductLookup:
    """Ask Open Food Facts first, then UPCitemdb's free trial API."""

    def __init__(
        self,
        session: aiohttp.ClientSession,
        *,
        user_agent: str,
        language: str = "en",
        use_upcitemdb: bool = True,
        timeout: float = DEFAULT_TIMEOUT,
        retry_delays: tuple[float, ...] | None = None,
    ) -> None:
        """Create a lookup that uses the caller's session."""
        self._session = session
        self._headers = {"User-Agent": user_agent, "Accept": "application/json"}
        self.language = _language(language)
        self.use_upcitemdb = use_upcitemdb
        self._timeout = aiohttp.ClientTimeout(total=timeout)
        self._retry_delays = RETRY_DELAYS if retry_delays is None else retry_delays

    async def async_lookup(self, barcode: str) -> ProductInfo | None:
        """Return the first source's answer, or None when no source knows the code.

        Raises ProductLookupError only when no source could be asked at all; a source
        that answered "not found" counts as asked.
        """
        barcode = normalize_barcode(barcode)
        sources = [self.async_lookup_open_food_facts]
        if self.use_upcitemdb:
            sources.append(self.async_lookup_upcitemdb)
        errors: list[ProductLookupError] = []
        for source in sources:
            try:
                info = await self._async_try(source, barcode)
            except ProductLookupError as err:
                _LOGGER.debug("Lookup of %s failed: %s", barcode, err)
                errors.append(err)
                continue
            if info is not None:
                return info
        if len(errors) == len(sources):
            raise errors[0]
        return None

    async def _async_try(
        self,
        source: Callable[[str], Awaitable[ProductInfo | None]],
        barcode: str,
    ) -> ProductInfo | None:
        """Ask one source, trying again after a timeout or a broken answer."""
        for delay in (*self._retry_delays, None):
            try:
                return await source(barcode)
            except RateLimitedError:
                raise
            except ProductLookupError as err:
                if delay is None:
                    raise
                _LOGGER.debug("Lookup of %s failed, trying again: %s", barcode, err)
                await asyncio.sleep(delay)
        raise AssertionError("unreachable")

    async def _async_get_json(
        self, url: str, params: dict[str, str]
    ) -> tuple[int, Any]:
        try:
            async with self._session.get(
                url, params=params, headers=self._headers, timeout=self._timeout
            ) as response:
                if response.status == 429:
                    raise RateLimitedError(f"{url}: rate limited")
                if response.status >= 500:
                    raise ProductLookupError(f"{url}: HTTP {response.status}")
                try:
                    data = await response.json(content_type=None)
                except ValueError as err:
                    raise ProductLookupError(f"{url}: invalid JSON") from err
                return response.status, data
        except TimeoutError as err:
            raise ProductLookupError(f"{url}: timed out") from err
        except aiohttp.ClientError as err:
            raise ProductLookupError(f"{url}: {err}") from err

    async def async_lookup_open_food_facts(self, barcode: str) -> ProductInfo | None:
        """Look a barcode up in Open Food Facts (API v3)."""
        lang = self.language
        fields = [
            "product_name",
            f"product_name_{lang}",
            "brands",
            "quantity",
            "categories_tags",
            "labels_tags",
            "image_front_url",
            "image_url",
        ]
        status, data = await self._async_get_json(
            OPEN_FOOD_FACTS_URL.format(barcode=barcode),
            {"fields": ",".join(fields), "lc": lang},
        )
        if not isinstance(data, dict):
            raise ProductLookupError("Open Food Facts: unexpected answer")
        result_id = (data.get("result") or {}).get("id")
        product = data.get("product")
        if status == 404 or result_id == "product_not_found" or not product:
            return None
        if status != 200 or not isinstance(product, dict):
            raise ProductLookupError(f"Open Food Facts: HTTP {status}")
        name = _text(product.get(f"product_name_{lang}")) or _text(
            product.get("product_name")
        )
        if name is None:
            return None
        brands = _text(product.get("brands"))
        tags = product.get("categories_tags")
        labels = product.get("labels_tags")
        return ProductInfo(
            barcode=barcode,
            name=name,
            source=SOURCE_OPEN_FOOD_FACTS,
            brand=brands.split(",")[0].strip() if brands else None,
            image_url=_text(product.get("image_front_url"))
            or _text(product.get("image_url")),
            quantity_text=_text(product.get("quantity")),
            categories=tuple(t for t in tags if isinstance(t, str))
            if isinstance(tags, list)
            else (),
            labels=tuple(t for t in labels if isinstance(t, str))
            if isinstance(labels, list)
            else (),
        )

    async def async_lookup_upcitemdb(self, barcode: str) -> ProductInfo | None:
        """Look a barcode up with UPCitemdb's free trial API (100 a day per IP)."""
        status, data = await self._async_get_json(UPCITEMDB_URL, {"upc": barcode})
        if not isinstance(data, dict):
            raise ProductLookupError("UPCitemdb: unexpected answer")
        code = data.get("code")
        if status == 400 or code in ("INVALID_UPC", "INVALID_QUERY"):
            return None
        if status != 200 or code != "OK":
            if code in ("TOO_FAST", "EXCEED_LIMIT"):
                raise RateLimitedError(f"UPCitemdb: {code}")
            raise ProductLookupError(f"UPCitemdb: HTTP {status} {code}")
        items = data.get("items")
        if not isinstance(items, list) or not items or not isinstance(items[0], dict):
            return None
        item = items[0]
        name = _text(item.get("title"))
        if name is None:
            return None
        images = item.get("images")
        image_url = next(
            (
                url
                for url in images or ()
                if isinstance(url, str) and url.startswith("https://")
            ),
            None,
        )
        category = _text(item.get("category"))
        return ProductInfo(
            barcode=barcode,
            name=name,
            source=SOURCE_UPCITEMDB,
            brand=_text(item.get("brand")),
            image_url=image_url,
            quantity_text=_text(item.get("size")) or None,
            categories=(category,) if category else (),
        )
