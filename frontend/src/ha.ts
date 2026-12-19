// Home Assistant's own elements where they are loaded, and small stand-ins
// where they aren't. The `ha-*` elements are not a public API and some are only
// defined after a built-in page used them, so every use checks first.
import { html, nothing, type TemplateResult } from "lit";
import { mdiMenu } from "@mdi/js";
import type { HomeAssistant } from "./types";

export const define = (name: string, element: CustomElementConstructor) => {
  // The panel and the cards bundle the same elements; whichever loads first wins.
  if (!customElements.get(name)) customElements.define(name, element);
};

export const haHas = (name: string) => customElements.get(name) !== undefined;

/** Re-render once any of these elements gets defined later. */
export const rerenderWhenDefined = (host: { requestUpdate(): void }, names: string[]) => {
  for (const name of names) {
    if (!haHas(name)) customElements.whenDefined(name).then(() => host.requestUpdate());
  }
};

export const fireEvent = (node: EventTarget, type: string, detail?: unknown) =>
  node.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true }));

/** Home Assistant's navigation: push the URL, then tell the app. */
export const navigate = (path: string, replace = false) => {
  if (replace) history.replaceState(history.state, "", path);
  else history.pushState(null, "", path);
  fireEvent(window, "location-changed", { replace });
};

/** Haptic feedback in the Companion app (Home Assistant forwards the `haptic` event). */
export const haptic = (type: "success" | "warning" | "failure" | "light" | "selection") => {
  fireEvent(window, "haptic", type);
};

const svgIcon = (path: string) =>
  html`<svg class="kc-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d=${path}></path>
  </svg>`;

export const icon = (path: string): TemplateResult =>
  haHas("ha-svg-icon") ? html`<ha-svg-icon .path=${path}></ha-svg-icon>` : svgIcon(path);

export const iconButton = (
  path: string,
  label: string,
  onClick: (ev: Event) => void,
  extraClass = "",
  disabled = false,
): TemplateResult =>
  haHas("ha-icon-button")
    ? html`<ha-icon-button
        class=${extraClass}
        ?disabled=${disabled}
        .path=${path}
        .label=${label}
        @click=${onClick}
      ></ha-icon-button>`
    : html`<button
        type="button"
        class="kc-icon-button ${extraClass}"
        aria-label=${label}
        title=${label}
        ?disabled=${disabled}
        @click=${onClick}
      >
        ${svgIcon(path)}
      </button>`;

export const spinner = (label = "Loading") =>
  haHas("ha-spinner")
    ? html`<ha-spinner size="small" aria-label=${label}></ha-spinner>`
    : html`<span class="kc-spinner" role="progressbar" aria-label=${label}></span>`;

/**
 * The sidebar button for narrow screens. `ha-menu-button` decides by itself when
 * to show; older versions read `hass` and `narrow`, so both are passed.
 */
export const menuButton = (hass: HomeAssistant | undefined, narrow: boolean) => {
  if (haHas("ha-menu-button")) {
    return html`<ha-menu-button .hass=${hass} .narrow=${narrow}></ha-menu-button>`;
  }
  if (!narrow) return nothing;
  return iconButton(mdiMenu, "Sidebar", (ev) => fireEvent(ev.currentTarget!, "hass-toggle-menu"));
};

/** The Companion app's native barcode scanner, when the app has one. */
export const externalBus = (hass: HomeAssistant | undefined) => {
  const bus = hass?.auth?.external;
  return bus?.config?.hasBarCodeScanner ? bus : undefined;
};
