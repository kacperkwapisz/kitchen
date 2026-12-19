# Changelog

Kitchen uses [semantic versions](https://semver.org): a major version for breaking or
substantial releases, a minor version for new features, a patch version for fixes.

## 0.3.0 - 2026-12-19

The first release. Kitchen keeps track of the food in the fridge, freezer and pantry, with an
expiry date for each package.

### Added

- A Kitchen panel in the sidebar: tabs for every place, search, and food grouped by
  Expired, Use soon, Later and No date. Every change can be undone.
- Scanning barcodes with the phone's camera, or with the Companion app's own scanner.
  Kitchen looks products up in Open Food Facts, then UPCitemdb.
- Suggested expiry dates, learned from the dates you enter or taken from the kind of food,
  and a suggested place for food Kitchen hasn't seen before.
- Adding food without a barcode, reading the date from a photo through an AI Task entity,
  and picking a date by hand.
- Pieces per package (10 for a carton of eggs), remembered for each product.
- Product photos taken with Kitchen's own square camera or chosen from the photo library.
  Kitchen keeps copies of Open Food Facts images and credits them.
- A Products screen to rename products, fix their barcode, kind of food and unit, change
  their photo, and delete them.
- A history of what was added, used up, thrown away, moved and opened, and by whom.
- To-do lists for the fridge, freezer and pantry, an expiry calendar, and sensors for items,
  food expiring soon and expired food.
- Actions for automations (`kitchen.add_item`, `kitchen.consume`, `kitchen.adjust_stock`,
  `kitchen.scan`) and events for each change.
- A daily notification when food is about to expire.
- Used-up products go onto Home Assistant's shopping list.
- Dashboard cards for food expiring soon, one place, and scanning.
- Sheets, lists and the camera move like Home Assistant's own: sheets follow the finger and
  can be caught mid-way, rows glide to their new places, and reduced motion swaps slides for
  fades.
