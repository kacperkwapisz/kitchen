# Kitchen frontend

The Kitchen sidebar panel and Lovelace cards, written in TypeScript with Lit. The build writes two
self-contained ES modules into `custom_components/kitchen/frontend/`, which the integration serves
at `/kitchen_static/`:

- `kitchen-panel.js` defines `kitchen-panel`: the inventory, scanning, the package sheet and the
  history.
- `kitchen-cards.js` defines `kitchen-expiring-card`, `kitchen-location-card` and
  `kitchen-scan-card`, and lists them in `window.customCards`.

Both talk to the backend only through the WebSocket commands in [`docs/api.md`](../docs/api.md).
The build output is committed, so installing Kitchen needs no Node.

## Commands

Requires Node 18 or later (esbuild's minimum).

```sh
npm install
npm run dev     # the dev harness on http://127.0.0.1:5173
npm run check   # type-check
npm run build   # writes ../custom_components/kitchen/frontend/*.js
```

Run `npm run build` and commit the two files whenever `src/` changes.

## Dev harness

`dev/` mounts the panel at `/kitchen` (and `/kitchen/history`) and the cards at `/cards`, against
an in-memory copy of the backend (`dev/mock/backend.ts`) seeded with Polish, German and US
groceries. Stand-ins for Home Assistant's own elements live in `dev/ha-elements.ts`.

Query options: `theme=dark`, `ha=0` (no Home Assistant elements, to test the fallbacks),
`empty=1`, `slow=1` (loading state), `error=1` (Kitchen not loaded), `ai=1` (reading dates from
photos works).

There is no camera in a headless browser. To pretend the scanner read a barcode, run
`kitchenDevScan("5000159461122")` in the console while the scan sheet is open.

## Scanning

The scanner uses the browser's `BarcodeDetector` where it reads EAN-13, and otherwise the EAN/UPC
reader from `@zxing/library`, so it works on iPhones too. The camera needs a secure context:
Home Assistant over HTTPS, or the Companion app. Inside the Companion app, Kitchen uses the app's
own barcode scanner when it has one.
