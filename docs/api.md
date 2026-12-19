# Kitchen interfaces

The contract between Kitchen's backend (`custom_components/kitchen`), its frontend (panel and
cards in `frontend/`) and the hardware scanner (`esphome/`). Change this file first when an
interface changes.

Data shapes are the `to_dict()` output of `model.py`: dates are ISO `YYYY-MM-DD`, timestamps ISO
8601 in UTC, ids are hex strings, locations are `fridge`, `freezer` or `pantry`.

## WebSocket commands

All commands need an authenticated Home Assistant user; `user_id` in history comes from the
connection's user. Errors use the WebSocket error format with these codes: `not_found`,
`undo_conflict`, `invalid`, `lookup_failed`.

| Command | Fields | Result |
| --- | --- | --- |
| `kitchen/inventory` | — | `{products: Product[], packages: Package[]}` |
| `kitchen/subscribe` | — | Sends `{products, packages}` once, then the same shape after every change |
| `kitchen/history` | `limit` (default 50), `before` (event id, optional) | `{events: HistoryEvent[]}`, newest first |
| `kitchen/lookup` | `barcode` | `{product: Product \| null, suggestion: Suggestion \| null, source}` — `product` is Kitchen's own; `suggestion` comes from Open Food Facts or UPCitemdb when Kitchen has none; `source` is `kitchen`, `open_food_facts`, `upcitemdb` or `none` |
| `kitchen/suggest_expiry` | `product_id`, `location` | `{expires: date \| null, shelf_life_days: int \| null, basis: "learned" \| "category" \| "none"}` |
| `kitchen/add` | `product_id` **or** `product` (`{name, barcode?, image_url?, category?, unit?}`), `location`, `quantity` (default 1), `count` (default 1, how many identical packages), `expires?`, `opened?` | `{product: Product, packages: Package[]}` |
| `kitchen/update_product` | `product_id`, `name?`, `image_url?`, `category?`, `unit?` | `{product}` |
| `kitchen/consume` | `package_id`, `amount?` (omitted = all) | `{package: Package \| null, event_id}` |
| `kitchen/discard` | `package_id` | `{event_id}` |
| `kitchen/move` | `package_id`, `location` | `{package, event_id}` |
| `kitchen/open` | `package_id`, `on?` (default today) | `{package, event_id}` |
| `kitchen/edit` | `package_id`, `expires?`, `quantity?` | `{package, event_id}` |
| `kitchen/undo` | `event_id` | `{package: Package \| null}` |
| `kitchen/read_date` | `image` (base64 JPEG), `product_name?` | `{expires: date \| null, confidence: number, source: "ai_task" \| "typesafe"}`; error `not_configured` when no AI is set up |

`Suggestion`: `{name, brand?, image_url?, category?, quantity_text?, barcode}`.

## Actions (services)

| Action | Fields | Response |
| --- | --- | --- |
| `kitchen.add_item` | `barcode` or `name`, `location` (default `fridge`), `quantity`, `count`, `expires?` | `{packages}` |
| `kitchen.consume` | `package_id` or `barcode` (+ `location?`; picks the package that expires first), `amount?` | `{package}` |
| `kitchen.adjust_stock` | `package_id`, `quantity` | `{package}` |
| `kitchen.scan` | `barcode`, `mode` (`in` or `out`), `location?` (default `fridge`) | `{result, name}`; used by the scanner |

## Events

| Event | Data |
| --- | --- |
| `kitchen_item_added` | `package_id`, `product_id`, `name`, `location`, `expires`, `user_id` |
| `kitchen_item_consumed` | `package_id`, `product_id`, `name`, `location`, `used_up` (bool), `discarded` (bool), `user_id` |
| `kitchen_expiring` | `packages: [{package_id, name, location, expires, days_left}]`, fired once a day at the configured time |
| `kitchen_scan_result` | `barcode`, `mode`, `result` (`added`, `consumed`, `unknown`, `not_in_stock`), `name` |

## Scanner

The ESPHome scanner calls the `kitchen.scan` action with the barcode and its mode. Kitchen writes
the outcome to `sensor.kitchen_last_scan` (state: short text for the display, e.g. "Added: Skyr";
attributes: `barcode`, `mode`, `result`, `name`, `at`) and fires `kitchen_scan_result`. The device
shows the sensor's state on its OLED through a `homeassistant` text sensor.

## Entities

| Entity | Notes |
| --- | --- |
| `todo.kitchen_fridge`, `todo.kitchen_freezer`, `todo.kitchen_pantry` | One row per product + expiry date; summary "Skyr ×2", due = expiry. Tick = used up, delete = thrown away, add = new package, edit due = new expiry |
| `calendar.kitchen_expiry` | One all-day event per product + expiry date + location |
| `sensor.kitchen_items` | Packages in stock; attributes per location |
| `sensor.kitchen_expiring_soon` | Packages expiring within the warning window (option, default 2 days) |
| `sensor.kitchen_expired` | Packages past their date |
| `sensor.kitchen_last_scan` | See Scanner |

## Options (options flow)

- `shopping_list`: a `todo` entity; used-up products are added there (optional).
- `warning_days`: default 2.
- `notify_time`: default 09:00; when `kitchen_expiring` fires and notifications go out.
- `notify_targets`: `notify` entities (optional).
- `ai_task_entity`: an `ai_task` entity for reading dates from photos (optional).
- `upcitemdb`: use UPCitemdb's free trial API as a second lookup (default on).

## Frontend files

The panel and cards are built into `custom_components/kitchen/frontend/` (committed build output):

- `kitchen-panel.js`: the sidebar panel `kitchen` (`mdi:fridge`, title "Kitchen").
- `kitchen-cards.js`: the Lovelace cards, loaded on every page with `frontend.add_extra_js_url`.
