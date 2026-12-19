# Product data sources

Research from 2026-12-19. Live tests used the User-Agent `Kitchen/0.1 (Home Assistant integration)`
and no accounts.

## Lookup chain

| Region | Order |
| --- | --- |
| Poland, Germany | Kitchen's own products → Open Food Facts → UPCitemdb (trial) → manual entry |
| US | Kitchen's own products → Open Food Facts → USDA FoodData Central (user's own key) → UPCitemdb (trial) → manual entry |
| Elsewhere | Kitchen's own products → Open Food Facts → UPCitemdb (trial) → manual entry |

Optional later: a user's own key for a paid database (EAN-Search, EAN-DB) and Pola for the maker of
Polish (590) barcodes.

## Open Food Facts

- Product read: `GET https://world.openfoodfacts.org/api/v3/product/{barcode}?fields=...&lc={lang}`.
  No key. Send a custom User-Agent.
- Ask for `product_name_{lang}` as well as `product_name`: Haribo Goldbären came back with an
  Italian `product_name` and the German name only in `product_name_de`.
- Useful fields: `product_name`, `product_name_{lang}`, `brands`, `quantity`, `product_quantity`,
  `product_quantity_unit`, `categories_tags`, `image_front_url` / `image_url`.
- Limits: 15 product reads per minute per IP (per user when requests come from users directly),
  10 searches per minute.
- Coverage (products with that country, December 2026): Germany 445,326; US 1,015,714;
  Poland 40,653; world 4,975,078.
- Terms: database ODbL 1.0, contents DbCL, images CC BY-SA 3.0; attribution required;
  derivative works shared under the same terms. Open question for the maintainer: whether the
  local product cache is a derivative database.
- `expiration_date` is a date someone typed in from one package, not a shelf life. Don't use it.
- Python: `openfoodfacts` (official, MIT) is synchronous; Kitchen calls the HTTP API with
  Home Assistant's shared aiohttp session instead.

## UPCitemdb

- Trial: `GET https://api.upcitemdb.com/prod/trial/lookup?upc={barcode}`, no key, 100 requests a
  day per IP, 6 a minute.
- Returns title, brand, category, images. Found Haribo and Cheerios; missed a Polish juice.
- Terms: licence "solely for Customer's operations", "non-transferable".

## USDA FoodData Central

- US only, needs a free data.gov key per user (keys found in public code get revoked).
- Try both the 12-digit UPC and the 14-digit GTIN form.
- Public domain (CC0).

## Shelf life

- USDA FSIS FoodKeeper: 661 foods with pantry, fridge and freezer times and times after opening.
  No barcodes; needs a mapping from Open Food Facts categories. data.gov lists no licence.
- No European or barcode-level shelf-life source was found.
