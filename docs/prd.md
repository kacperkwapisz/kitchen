# Kitchen — PRD

**Type:** Home Assistant custom integration (domain `kitchen`), installed through HACS as a custom
repository. Built to Home Assistant core standards so it can be proposed for core later.
**Origin:** A fresh codebase. [Fridge Assistant](https://github.com/MaxGramser/fridge_assistant)
(MIT) is a reference for ideas.
**Users:** A household sharing one Home Assistant instance.

## Problem

Food gets forgotten and expires. Existing tools are either separate apps (Grocy, EverShelf) that
don't feel like part of Home Assistant, or simple shopping lists with no expiry tracking.

## Goals

- Know what's in the fridge, freezer and pantry, and when each item expires, without opening the
  fridge: while cooking, and while out shopping.
- Throw less food away.
- Add items in seconds by barcode (phone camera or wall-mounted scanner); type a date only when
  the package has none.
- Look and behave like part of Home Assistant (theme, dark mode, cards, to-do lists, Assist).
- One shared inventory for the household, using Home Assistant users.

## Non-goals (v1)

- Recipes and meal planning
- Nutrition tracking
- Running as an app (formerly add-on) or a standalone web app
- A dedicated hardware scanner (planned for later; the `kitchen.scan` action already accepts scans from automations and third-party scanners)

## Core features (MVP)

1. **Inventory:** products and packages with location (fridge, freezer, pantry), quantity, expiry
   date and opened date.
2. **Per-package expiry:** two packs of the same product keep separate dates.
3. **Barcode add:** camera scan (`BarcodeDetector`, ZXing fallback for iOS); lookup in Kitchen's
   own products, then Open Food Facts.
4. **Quick dates:** learned shelf life per product and one-tap choices when nothing is printed.
5. **Consume / remove:** scan or tap to use up or throw away; logs who and when; undo.
6. **Expiry alerts:** notify the household's phones a set number of days before expiry.
7. **Shopping list:** used-up or low-stock items go to a to-do list the household picks.

## Home Assistant integration

- `todo.fridge`, `todo.freezer`, `todo.pantry`: inventory per location, due date = expiry date
- `calendar.kitchen_expiry`: expiry dates
- Sensors: expiring soon, expired, total items, per location
- Actions: `kitchen.add_item`, `kitchen.consume`, `kitchen.adjust_stock`
- Events: `kitchen_item_added`, `kitchen_item_consumed`, `kitchen_expiring`
- Shopping list: any to-do entity (Shopping list, Bring!, Mealie, Local to-do)
- Storage: Home Assistant `Store` (no external database)

See [design.md](design.md) for the data model and how the to-do lists map onto it.

## UI

- Lovelace cards (Lit, Home Assistant elements and theme variables): expiring soon, location view,
  quick scan
- Sidebar panel for the full inventory, bulk edit and scanning
- Works in the Companion app on iPhone (HTTPS required for the camera)

## AI (optional)

- Read the printed date, or recognise a product without a barcode, from a photo.
- Through Home Assistant's AI Task (any provider the household set up, including local models),
  or Jev by TypeSafe.

## Hardware scanner (after v1)

- ESP32 + GM67/GM861 module + OLED + button, ESPHome firmware
- Reuse the under-cabinet case from mealie-barcode-middleware (MakerWorld/Printables)
- Modes: stock in / stock out (button or two scanners)
- Fires a Home Assistant event that Kitchen listens to; the OLED shows the product and result

## Milestones

1. Scaffold: config flow, tests, docs, repository
2. Data model: products, packages, history, `Store`
3. Native entities: to-do lists, calendar, sensors, actions, events
4. Lovelace cards and panel
5. Notifications and automations
6. After v1: ESPHome scanner build

## Open questions

- Keep label printing (Fridge Assistant prints DYMO labels)?
- Which AI path ships first: AI Task, Jev, or both?
