"""Tests for barcode lookups in Open Food Facts and UPCitemdb."""

from typing import Any

import aiohttp
import pytest
from homeassistant.core import HomeAssistant
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from pytest_homeassistant_custom_component.test_util.aiohttp import (
    AiohttpClientMocker,
    AiohttpClientMockResponse,
)

from custom_components.kitchen.lookup import (
    ProductLookup,
    ProductLookupError,
    RateLimitedError,
    normalize_barcode,
)

OFF = "https://world.openfoodfacts.org/api/v3/product/{}"
UPC = "https://api.upcitemdb.com/prod/trial/lookup"
UA = "Kitchen/0.2.0 (Home Assistant integration; https://github.com/kacperkwapisz/kitchen)"

HARIBO = {
    "code": "4001686301265",
    "status": "success",
    "result": {"id": "product_found"},
    "product": {
        "product_name": "Orsetti gommosi",
        "product_name_de": "Goldbären",
        "brands": "Haribo, Haribo GmbH",
        "quantity": "200 g",
        "categories_tags": ["en:snacks", "en:sweet-snacks", "en:confectioneries"],
        "image_front_url": "https://images.openfoodfacts.org/front_de.jpg",
    },
}
NOT_FOUND = {
    "code": "4001686301265",
    "status": "failure",
    "result": {"id": "product_not_found"},
    "errors": [],
}
CHEERIOS = {
    "code": "OK",
    "total": 1,
    "items": [
        {
            "ean": "0016000275287",
            "title": "Cheerios Cereal",
            "brand": "Cheerios",
            "size": "",
            "category": (
                "Food, Beverages & Tobacco > Food Items > Grains, Rice & Cereal"
            ),
            "images": ["http://example.com/a.jpg", "https://example.com/b.jpg"],
        }
    ],
}


def _lookup(hass: HomeAssistant, **kwargs) -> ProductLookup:
    return ProductLookup(
        async_get_clientsession(hass), user_agent=UA, language="de-AT", **kwargs
    )


async def test_open_food_facts_found(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    """The name in the household's language wins over the main name."""
    aioclient_mock.get(OFF.format("4001686301265"), json=HARIBO)

    info = await _lookup(hass).async_lookup("4001686301265")

    assert info is not None
    assert info.name == "Goldbären"
    assert info.brand == "Haribo"
    assert info.quantity_text == "200 g"
    assert info.image_url == "https://images.openfoodfacts.org/front_de.jpg"
    assert info.source == "open_food_facts"
    assert "en:sweet-snacks" in info.categories
    method, url, _, headers = aioclient_mock.mock_calls[0]
    assert url.query["lc"] == "de"
    assert "product_name_de" in url.query["fields"].split(",")
    assert headers["User-Agent"] == UA
    assert len(aioclient_mock.mock_calls) == 1


async def test_falls_back_to_upcitemdb(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    """A miss in Open Food Facts asks UPCitemdb."""
    aioclient_mock.get(OFF.format("016000275287"), json=NOT_FOUND, status=404)
    aioclient_mock.get(UPC, json=CHEERIOS)

    info = await _lookup(hass).async_lookup("016000275287")

    assert info is not None
    assert info.name == "Cheerios Cereal"
    assert info.source == "upcitemdb"
    assert info.image_url == "https://example.com/b.jpg"
    assert info.quantity_text is None
    assert aioclient_mock.mock_calls[1][1].query["upc"] == "016000275287"


async def test_miss_everywhere(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    """No source knows the code."""
    aioclient_mock.get(OFF.format("5900000000000"), json=NOT_FOUND, status=404)
    aioclient_mock.get(UPC, json={"code": "OK", "total": 0, "items": []})
    assert await _lookup(hass).async_lookup("5900000000000") is None


async def test_upcitemdb_can_be_switched_off(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    """With UPCitemdb off, only Open Food Facts is asked."""
    aioclient_mock.get(OFF.format("5900000000000"), json=NOT_FOUND, status=404)
    assert (
        await _lookup(hass, use_upcitemdb=False).async_lookup("5900000000000") is None
    )
    assert len(aioclient_mock.mock_calls) == 1


async def test_one_source_failing_is_a_miss(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    """When one source answers, the other one's failure doesn't matter."""
    aioclient_mock.get(OFF.format("5900000000000"), exc=TimeoutError)
    aioclient_mock.get(UPC, json={"code": "INVALID_UPC"}, status=400)
    assert await _lookup(hass).async_lookup("5900000000000") is None


async def test_retries_a_failing_source(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    """A source that times out is asked again, up to three times."""
    answers = [TimeoutError(), aiohttp.ClientError(), None]

    async def flaky(method: str, url: Any, data: Any) -> AiohttpClientMockResponse:
        if exc := answers.pop(0):
            raise exc
        return AiohttpClientMockResponse(method, url, json=HARIBO)

    aioclient_mock.get(OFF.format("4001686301265"), side_effect=flaky)
    info = await _lookup(hass).async_lookup("4001686301265")
    assert info is not None
    assert info.name == "Goldbären"
    assert len(aioclient_mock.mock_calls) == 3


async def test_gives_up_after_three_tries(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    """After three failed tries, the next source is asked."""
    aioclient_mock.get(OFF.format("0016000275287"), exc=TimeoutError)
    aioclient_mock.get(UPC, json=CHEERIOS)
    info = await _lookup(hass).async_lookup("0016000275287")
    assert info is not None
    assert info.source == "upcitemdb"
    assert len(aioclient_mock.mock_calls) == 4


async def test_rate_limit_is_not_retried(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    """Asking a rate-limited source again would only make the limit last longer."""
    aioclient_mock.get(OFF.format("5900000000000"), status=429, text="")
    aioclient_mock.get(UPC, json={"code": "TOO_FAST"})
    with pytest.raises(RateLimitedError):
        await _lookup(hass).async_lookup("5900000000000")
    assert len(aioclient_mock.mock_calls) == 2


@pytest.mark.parametrize(
    ("off", "upc", "error"),
    [
        ({"exc": TimeoutError}, {"status": 429, "json": {}}, ProductLookupError),
        ({"exc": aiohttp.ClientError()}, {"exc": TimeoutError}, ProductLookupError),
        ({"status": 503, "text": "busy"}, {"exc": aiohttp.ClientError()}, None),
        ({"status": 429, "text": ""}, {"json": {"code": "TOO_FAST"}}, None),
    ],
)
async def test_all_sources_failing(
    hass: HomeAssistant,
    aioclient_mock: AiohttpClientMocker,
    off: dict,
    upc: dict,
    error: type[Exception] | None,
) -> None:
    """When nobody could be asked, the lookup fails."""
    aioclient_mock.get(OFF.format("5900000000000"), **off)
    aioclient_mock.get(UPC, **upc)
    with pytest.raises(error or ProductLookupError):
        await _lookup(hass).async_lookup("5900000000000")


async def test_rate_limits(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    """Rate limits raise their own error."""
    aioclient_mock.get(OFF.format("5900000000000"), status=429, text="slow down")
    aioclient_mock.get(UPC, json={"code": "EXCEED_LIMIT"}, status=200)
    lookup = _lookup(hass)
    with pytest.raises(RateLimitedError):
        await lookup.async_lookup_open_food_facts("5900000000000")
    with pytest.raises(RateLimitedError):
        await lookup.async_lookup_upcitemdb("5900000000000")


async def test_bad_answers(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    """Broken JSON is an error; a product without a name is a miss."""
    aioclient_mock.get(OFF.format("5900000000001"), text="<html>")
    aioclient_mock.get(
        OFF.format("5900000000002"),
        json={"status": "success", "result": {"id": "product_found"}, "product": {}},
    )
    aioclient_mock.get(
        OFF.format("5900000000003"),
        json={
            "status": "success",
            "result": {"id": "product_found"},
            "product": {"product_name": "  ", "brands": "x"},
        },
    )
    lookup = _lookup(hass)
    with pytest.raises(ProductLookupError):
        await lookup.async_lookup_open_food_facts("5900000000001")
    assert await lookup.async_lookup_open_food_facts("5900000000002") is None
    assert await lookup.async_lookup_open_food_facts("5900000000003") is None


def test_normalize_barcode() -> None:
    """Spaces and dashes go; anything else isn't a barcode."""
    assert normalize_barcode(" 590-1234 123457 ") == "5901234123457"
    for bad in ("", "abc", "12345", "123456789012345", "59012341234x"):
        with pytest.raises(ValueError):
            normalize_barcode(bad)
