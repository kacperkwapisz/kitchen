# Kitchen interfaces

The contract between Kitchen's backend (`custom_components/kitchen`), its frontend (panel and
cards in `frontend/`), and automations or barcode scanners that call its actions. Change this
file first when an interface changes.

Data shapes are the `to_dict()` output of `model.py`: dates are ISO `YYYY-MM-DD`, timestamps ISO
8601 in UTC, ids are hex strings, locations are `fridge`, `freezer` or `pantry`. A product's
`source` is `manual`, `open_food_facts`, `upcitemdb` or `ai`. "Today" is the date in Home
Assistant's time zone.

## WebSocket commands

All commands need an authenticated Home Assistant user; `user_id` in history comes from the
connection's user. Errors use the WebSocket error format with these codes: `not_found`,
`undo_conflict`, `invalid`, `lookup_failed`, `not_configured`, `read_failed` (the AI Task call
failed), `not_loaded` (Kitchen isn't set up or is reloading). Fields that fail the schema (a
wrong type, an unknown location, an amount of 0) come back as Home Assistant's own
`invalid_format`.

| Command | Fields | Result |
| --- | --- | --- |
| `kitchen/inventory` | — | `{products: Product[], packages: Package[]}` |
| `kitchen/subscribe` | — | An empty result, then an event `{products, packages}` at once and after every change (and at local midnight) |
| `kitchen/history` | `limit` (default 50, max 500), `before` (event id, optional) | `{events: HistoryEvent[]}`, newest first, older than `before` |
| `kitchen/lookup` | `barcode` | `{product: Product \| null, suggestion: Suggestion \| null, source}` — `product` is Kitchen's own; `suggestion` comes from Open Food Facts or UPCitemdb when Kitchen has none; `source` is `kitchen`, `open_food_facts`, `upcitemdb` or `none`; `lookup_failed` only when no database could be asked; `invalid` for something that isn't a barcode |
| `kitchen/suggest_expiry` | `product_id` **or** `category`, `location` | `{expires: date \| null, shelf_life_days: int \| null, basis: "learned" \| "category" \| "none"}`; `category` uses the product's category (see Categories). Send `category` for a first scan, before the product exists |
| `kitchen/add` | `product_id` **or** `product` (`{name, barcode?, image_url?, category?, unit?, labels?}`, a `Suggestion` works as is), `location`, `quantity` (how much one package holds; default the product's `package_quantity`, else 1. A given quantity becomes the product's `package_quantity`, and 1 clears it), `count` (default 1, max 100, how many identical packages), `expires?`, `opened?` | `{product: Product, packages: Package[]}`. A `product` whose barcode Kitchen already knows reuses that product, and so does one without a barcode whose name matches a product's, ignoring case; a new one gets `source` from the lookup that suggested it. A date sent here teaches Kitchen the product's shelf life |
| `kitchen/update_product` | `product_id`, `name?`, `barcode?` (`null` removes it), `image_url?`, `category?`, `unit?`, `package_quantity?` (`null` or 1 means one), `labels?` (replaces the list) | `{product}`. For fixing what a lookup got wrong. Error `invalid` when another product has the barcode |
| `kitchen/set_photo` | `product_id`, `image` (base64 JPEG or a `data:` URL; at most 2 MB) | `{product}`. Kitchen stores the photo in `.storage/kitchen_images` (so backups include it) and sets `image_url` to `/api/kitchen/images/<random name>.jpg`, served without a login like a camera proxy URL. Replacing or clearing a product's photo deletes the old file |
| `kitchen/delete_product` | `product_id` | `{}`. Forgets the product, its photo and its history. Error `in_stock` while packages of it are in stock |
| `kitchen/consume` | `package_id`, `amount?` (omitted = all) | `{package: Package \| null, event_id}` |
| `kitchen/discard` | `package_id` | `{event_id}` |
| `kitchen/move` | `package_id`, `location` | `{package, event_id}` |
| `kitchen/open` | `package_id`, `on?` (default today) | `{package, event_id}` |
| `kitchen/edit` | `package_id`, `expires?` (`null` removes the date), `quantity?` | `{package, event_id}` |
| `kitchen/undo` | `event_id` | `{package: Package \| null}` |
| `kitchen/read_date` | `image` (base64 JPEG, or a `data:` URL; at most 10 MB), `product_name?` | `{expires: date \| null, confidence: number, source: "ai_task"}`; `expires` is null when no date is legible. Error `not_configured` when no AI Task entity is set up, `read_failed` when the AI call fails |

Product images from Open Food Facts are copied: when a product is stored, and at startup for
older products, Kitchen downloads the image into `.storage/kitchen_images`, points `image_url` at
the copy and keeps the original URL in `image_origin` to credit it (CC BY-SA 3.0). A failed or
non-JPEG download keeps the original link. A photo the household sets clears `image_origin`.

`Suggestion`: `{name, brand?, image_url?, category?, location?, quantity_text?, barcode, labels}`. `category` is one
of Kitchen's categories, mapped from Open Food Facts' `categories_tags` or UPCitemdb's category.
`location` is where that category usually goes (sweets to the pantry, frozen food to the freezer).
`labels` lists Kitchen's labels for the product; Open Food Facts' `en:no-gluten` label tag becomes
`gluten_free`.

A Product's `labels` are facts the panel shows as icons next to its name. `gluten_free` is the only
one so far; unknown labels are refused with `invalid_format`.
Each database is tried up to three times when it times out or breaks down, but not when it reports a rate limit. Lookups are cached for 15 minutes; Kitchen stores a product only when a package of it is added.

### Categories

`dairy`, `cheese`, `meat`, `fish`, `eggs`, `vegetables`, `fruit`, `bread`, `leftovers`,
`ready_meals`, `drinks`, `frozen`, `sweets`, `sauces`, `pantry`. A product's `category` can hold
any text; only these give a `category` expiry suggestion.

## Actions (services)

| Action | Fields | Response |
| --- | --- | --- |
| `kitchen.add_item` | `barcode` and/or `name`, `location` (default `fridge`), `quantity` (default the product's `package_quantity`, else 1; remembered like `kitchen/add`), `count` (default 1), `expires?` | `{packages}`. A barcode is looked up first; `name` names a product the barcode lookup doesn't know. Without `expires`, Kitchen suggests a date |
| `kitchen.consume` | `package_id` or `barcode` (+ `location?`; picks the package that expires first), `amount?` (omitted = all) | `{package}` (null when used up) |
| `kitchen.adjust_stock` | `package_id`, `quantity` (0 uses the package up) | `{package}` |
| `kitchen.scan` | `barcode`, `mode` (`in` or `out`), `location?` | `{result, name}`; see Scanning |

All actions can return a response (`response_variable`). They raise translated validation errors
when Kitchen isn't loaded or the package, barcode or stock isn't found.

## Events

| Event | Data |
| --- | --- |
| `kitchen_item_added` | `package_id`, `product_id`, `name`, `location`, `expires`, `user_id` |
| `kitchen_item_consumed` | `package_id`, `product_id`, `name`, `location`, `used_up` (bool: the package is gone), `discarded` (bool: thrown away rather than used), `user_id` |
| `kitchen_expiring` | `packages: [{package_id, name, location, expires, days_left}]` for packages within the warning window or past their date (`days_left` < 0); fired once a day at the configured time, also when the list is empty |
| `kitchen_scan_result` | `barcode`, `mode`, `result` (`added`, `consumed`, `unknown`, `not_in_stock`), `name` |

## Scanning

`kitchen.scan` is for automations and third-party barcode scanners (for example an ESPHome device
or a phone app that sends a barcode). Kitchen has no scanner hardware of its own.

- `mode: in` looks the barcode up and adds one package to `location` (default `fridge`) with a
  suggested date. Result `added`, or `unknown` when no database knows the barcode.
- `mode: out` uses up the package of that barcode that expires first, in `location` if given,
  otherwise anywhere. Result `consumed`, `not_in_stock`, or `unknown` for a barcode Kitchen has no
  product for.

Kitchen returns `{result, name}` and fires `kitchen_scan_result` with the same outcome.

## Entities

| Entity | Notes |
| --- | --- |
| `todo.kitchen_fridge`, `todo.kitchen_freezer`, `todo.kitchen_pantry` | One row per product + expiry date, soonest first; summary "Skyr ×2" (the number of packages), due = expiry, uid `<location>:<product_id>:<date or none>`. Tick = used up, delete = thrown away, add = new package ("Eggs ×2" adds two; without a due date Kitchen suggests one), edit due = new expiry (clearing it removes the date). Renaming changes the product's name; the count can't be edited there |
| `calendar.kitchen_expiry` | One all-day event per product + expiry date + location; event location = the location key |
| `sensor.kitchen_items` | Packages in stock; attributes `fridge`, `freezer`, `pantry` (counts) |
| `sensor.kitchen_expiring_soon` | Packages expiring today or within the warning window (option, default 2 days); attributes per location and `packages: [{package_id, name, location, expires, days_left}]` |
| `sensor.kitchen_expired` | Packages past their date; same attributes as expiring soon |

All entities belong to one service device, "Kitchen", and update after every change and at local
midnight.

## Options (options flow)

- `shopping_list`: a `todo` entity (optional). Until the options are first saved, Kitchen uses
  `todo.shopping_list` when it exists. When a product's last package is used up or thrown
  away, Kitchen calls `todo.add_item` with the product's name, unless an open item with that name
  is already on the list.
- `warning_days`: default 2.
- `notify_time`: default 09:00; when `kitchen_expiring` fires and notifications go out.
- `notify_targets`: `notify` entities (optional); each day Kitchen sends one `notify.send_message`
  listing what has expired and what expires soon, if anything does.
- `ai_task_entity`: an `ai_task` entity for reading dates from photos (optional).
- `upcitemdb`: use UPCitemdb's free trial API as a second lookup (default on).

## Frontend files

The panel and cards are built into `custom_components/kitchen/frontend/` (committed build output),
served at `/kitchen_static/` with `?v=<file mtime>` for cache busting:

- `kitchen-panel.js`: the sidebar panel `kitchen` (`mdi:fridge`, title "Kitchen"). It must define
  the custom element `kitchen-panel`, which Home Assistant creates with the usual `hass`,
  `narrow`, `route` and `panel` properties.
- `kitchen-cards.js`: the Lovelace cards, loaded on every page with `frontend.add_extra_js_url`.

Each file is optional: Kitchen registers what exists and skips the rest.
