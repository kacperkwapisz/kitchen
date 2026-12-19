# Kitchen design

Kitchen is a Home Assistant integration that keeps track of the food in a household's fridge,
freezer and pantry, and when each package expires. It is built the way integrations in Home
Assistant core are built, and ships through HACS until it is ready to be proposed for core.

## Principles

1. **Native first.** Use what Home Assistant already has (entities, to-do lists, calendar, Assist,
   AI Task, notifications) before building anything of our own.
2. **Custom UI where native UI stops.** Scanning, quantities, opened dates and editing need a panel
   and cards. They are built with Home Assistant's own elements and theme variables, with no
   design system of our own, so dark mode and user themes work without extra code.
3. **Fast to add.** Scan a barcode, confirm the date, done. AI is optional; the app has to be
   quick without it.
4. **Core-shaped.** Config flow, `strings.json`, `quality_scale.yaml`, tests, one platform at a
   time. Code that talks to an outside service goes in a separate library on PyPI.

## Data model

Kitchen stores its data with Home Assistant's `Store` helper. Kitchen's store is the source of
truth; every entity is a view of it.

### Product

What a package is. Shared by every package of the same product.

| Field | Notes |
| --- | --- |
| `id` | Kitchen's id |
| `barcode` | EAN/UPC, optional (loose fruit has none) |
| `name` | |
| `image_url` | From Open Food Facts or a photo |
| `category` | Dairy, meat, vegetables, … |
| `shelf_life_days` | Per location; learned from the last date the household entered |
| `source` | `manual`, `open_food_facts`, `upcitemdb`, `ai` |

### Package

One physical package. Two packs of the same product are two packages, each with its own date.

| Field | Notes |
| --- | --- |
| `id` | |
| `product_id` | |
| `location` | `fridge`, `freezer`, `pantry` |
| `quantity` | Amount left, in the product's unit (default: 1 piece) |
| `expires` | Date; printed date or the product's shelf life |
| `opened` | Date, optional; opening can shorten the shelf life |
| `added_by`, `added_at` | Home Assistant user |

### History

Every change is an event: added, used, thrown away, moved, edited. Each records who and when, so
any change can be undone and the household can see what gets thrown away.

## Entities

| Entity | What it shows |
| --- | --- |
| `todo.fridge`, `todo.freezer`, `todo.pantry` | One row per product, location and expiry date (for example "Skyr ×2", due 24 Dec). The due date is the expiry date. |
| `calendar.kitchen_expiry` | Expiry dates |
| `sensor.kitchen_expiring_soon`, `sensor.kitchen_expired`, `sensor.kitchen_items` | Counts, also per location |

What the to-do lists do with Kitchen's data:

| In the to-do list | In Kitchen |
| --- | --- |
| Tick off a row | The packages in that row are used up |
| Delete a row | The packages in that row are thrown away |
| Add a row (also by voice) | A package with that name and a suggested expiry date |
| Edit the due date | The packages' expiry date |

To-do lists can't show or change quantity, barcode or opened date. The Kitchen panel and cards
do that.

## Shopping list

Kitchen does not have its own shopping list. In the options the household picks any to-do list
as the target: Home Assistant's Shopping list, Bring!, Mealie, or a local to-do list. Kitchen adds
items to it with `todo.add_item` when something is used up or runs low.

## Actions and events

- Actions: `kitchen.add_item`, `kitchen.consume`, `kitchen.adjust_stock`
- Events: `kitchen_item_added`, `kitchen_item_consumed`, `kitchen_expiring`

## Adding items

1. Scan a barcode with the phone camera (`BarcodeDetector`, ZXing where the browser has none) or
   a hardware scanner (ESPHome event).
2. Look up the product: Kitchen's own products first, then Open Food Facts.
3. Expiry date: the printed date if the user enters or photographs it; otherwise the product's
   learned shelf life, with one-tap choices (+3 days, +1 week, +1 month).

### Reading dates and products with AI (optional)

- **Home Assistant AI Task** (`ai_task.generate_data` with a photo and a structure). Uses whichever
  AI the household has set up in Home Assistant, including a local model.
- **Jev by TypeSafe.** Choice questions for the day, month and year printed on the package and a
  Noul for whether a date is visible; Kitchen's code builds the date. Image input is a "Dreamer-ready"
  feature at TypeSafe, sent with the `TypeSafe-Danger-Zone-Images` header, and photos go to
  TypeSafe's servers.

## UI

- **Panel** in the sidebar: inventory, scanning, editing, history.
- **Cards**: expiring soon, one location (with quantity controls), quick scan.
- Lit and TypeScript, laid out like panels in the Home Assistant frontend repository, using
  Home Assistant's `ha-*` elements, theme variables and MDI icons.
- Icon: `mdi:fridge`, the same glyph everywhere. The sidebar panel uses it as its MDI icon. The
  brand icon (`custom_components/kitchen/brand/icon.png` and `icon@2x.png`) is that glyph in
  `#00ABF8` on the full 24-unit grid, the way Home Assistant renders the brand icons of its own
  helpers, such as Shopping list.
- Open risk: Home Assistant's `ha-*` elements are not a public API, and some are only loaded once
  a built-in page has used them. Check which ones are safe before building the panel.

## Integration type

`integration_type: service` and `iot_class: local_push`, the same as the core Shopping list
integration. Kitchen is set up once per Home Assistant instance (`single_config_entry`).

## Licence

GPL-3.0. Home Assistant core and frontend are Apache-2.0, so moving code into core would need it
relicensed under Apache-2.0.
