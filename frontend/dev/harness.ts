// Dev harness: mounts the panel (/kitchen, /kitchen/history) or the cards
// (/cards) against an in-memory backend.
//
// Query options: theme=dark, ha=0 (no Home Assistant elements, tests the
// fallbacks), empty=1, slow=1, error=1 (Kitchen not loaded) or
// error=down (no answer), ai=1 (reading dates from photos works).
import { createHass } from "./mock/hass";
import { defineHaElements } from "./ha-elements";

const params = new URLSearchParams(location.search);
const flag = (name: string) => params.get(name) === "1";
const dark = params.get("theme") === "dark";
document.documentElement.classList.toggle("dark", dark);
if (params.get("ha") !== "0") defineHaElements();

const { hass, backend } = createHass({
  dark,
  empty: flag("empty"),
  ai: flag("ai"),
  error: params.get("error") === "1" ? "not_loaded" : (params.get("error") ?? undefined),
  latency: flag("slow") ? 60_000 : 150,
});
Object.assign(window, { __kitchen: { hass, backend } });

/** Pretend the camera read a barcode: `kitchenDevScan("5000159461122")`. */
const findDeep = (root: Document | ShadowRoot, selector: string): Element | null => {
  const found = root.querySelector(selector);
  if (found) return found;
  for (const el of root.querySelectorAll("*")) {
    if (el.shadowRoot) {
      const inner = findDeep(el.shadowRoot, selector);
      if (inner) return inner;
    }
  }
  return null;
};
Object.assign(window, {
  kitchenDevScan: (value: string) =>
    findDeep(document, "kc-scanner")?.dispatchEvent(
      new CustomEvent("barcode", { detail: { value }, bubbles: true, composed: true }),
    ),
});

const load = (file: string) => import(/* @vite-ignore */ `/build/${file}`);

const mountPanel = async () => {
  await load("kitchen-panel.js");
  const panel = document.createElement("kitchen-panel") as any;
  const update = () => {
    panel.narrow = window.innerWidth < 870;
    panel.route = { prefix: "/kitchen", path: location.pathname.replace(/^\/kitchen/, "") };
  };
  panel.hass = hass;
  panel.panel = { url_path: "kitchen", title: "Kitchen", icon: "mdi:fridge" };
  update();
  window.addEventListener("location-changed", update);
  window.addEventListener("popstate", update);
  window.addEventListener("resize", update);
  document.body.append(panel);
};

const mountCards = async () => {
  await load("kitchen-cards.js");
  const header = document.createElement("div");
  header.className = "dashboard-header";
  header.textContent = "Home";
  const grid = document.createElement("div");
  grid.className = "dashboard";
  const configs = [
    { type: "kitchen-expiring-card", count: 5, days: 7 },
    { type: "kitchen-scan-card", mode: "both" },
    { type: "kitchen-location-card", location: "fridge" },
    { type: "kitchen-expiring-card", title: "Freezer, next two months", location: "freezer", days: 60, count: 3 },
    { type: "kitchen-location-card", location: "pantry" },
  ];
  for (const config of configs) {
    const card = document.createElement(config.type) as any;
    card.setConfig(config);
    card.hass = hass;
    grid.append(card);
  }
  document.body.append(header, grid);
};

if (location.pathname.startsWith("/cards")) mountCards();
else {
  if (!location.pathname.startsWith("/kitchen")) history.replaceState(null, "", `/kitchen${location.search}`);
  mountPanel();
}
