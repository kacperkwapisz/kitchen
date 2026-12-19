// Lovelace cards: expiring soon, one location, and a scan button.
// Their editors are Home Assistant's own form (`getConfigForm`), so no editor
// elements are bundled.
import { css, html, LitElement, nothing, type TemplateResult } from "lit";
import { property, state } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";
import { html as staticHtml, literal } from "lit/static-html.js";
import { mdiBarcodeScan, mdiMinus, mdiPlus } from "@mdi/js";
import { addOne, quickUse, quickUsesOne } from "../actions";
import { groupRow, rowStyles } from "../components/row";
import "../flows/add-flow";
import type { KitchenAddFlow } from "../flows/add-flow";
import "../flows/package-sheet";
import "../flows/product-sheet";
import type { KitchenProductSheet } from "../flows/product-sheet";
import type { KitchenPackageSheet } from "../flows/package-sheet";
import { DEFAULT_WARNING_DAYS, daysLeft, formatNumber, isPieces, locationName, quantityText } from "../format";
import { groupPackages, type PackageGroup } from "../group";
import { define, haHas, icon, iconButton, navigate, rerenderWhenDefined } from "../ha";
import { enablePressStates } from "../motion";
import { InventoryController } from "../store";
import { shared, tokens } from "../styles";
import type { HomeAssistant, Location } from "../types";
import { LOCATIONS } from "../types";

interface BaseConfig {
  type: string;
  title?: string;
}

const locationOptions = (withAll: boolean) => [
  ...(withAll ? [{ value: "all", label: "All" }] : []),
  ...LOCATIONS.map((l) => ({ value: l, label: locationName[l] })),
];

const LABELS: Record<string, string> = {
  title: "Title",
  count: "Rows",
  days: "Days ahead",
  location: "Location",
  mode: "Button",
};

const computeLabel = (schema: { name: string }) => LABELS[schema.name] ?? schema.name;

/** ha-card when Home Assistant has it loaded (it always has on dashboards). */
const card = (content: TemplateResult, header?: string) =>
  haHas("ha-card")
    ? staticHtml`<${literal`ha-card`} .header=${header}>${content}</${literal`ha-card`}>`
    : html`<div class="fallback-card">
        ${header ? html`<h1 class="card-header">${header}</h1>` : nothing}${content}
      </div>`;

abstract class KitchenCard<C extends BaseConfig> extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @state() protected config!: C;

  protected inventory = new InventoryController(this, () => this.hass);

  constructor() {
    super();
    enablePressStates(this);
  }

  abstract setConfig(config: C): void;

  override connectedCallback() {
    super.connectedCallback();
    rerenderWhenDefined(this, ["ha-card", "ha-icon-button", "ha-svg-icon"]);
  }

  protected get sheet() {
    return this.renderRoot.querySelector("kitchen-package-sheet") as KitchenPackageSheet;
  }

  protected openGroup = (group: PackageGroup) => this.sheet.show(group);

  protected renderState(text: string) {
    return html`<p class="empty">${text}</p>`;
  }

  protected renderStatus(): TemplateResult | undefined {
    const { status, error } = this.inventory.state;
    if (status === "loading") {
      return html`<div class="loading kc-loading" aria-busy="true">
        ${[0, 1, 2].map(() => html`<div class="skeleton kc-skeleton"></div>`)}
      </div>`;
    }
    if (status === "error") {
      return html`<div class="empty">
        ${error === "not_loaded" || error === "unknown_command"
          ? "Kitchen isn't loaded."
          : "Kitchen isn't responding."}
        <button type="button" class="btn neutral" @click=${() => this.inventory.retry()}>Try again</button>
      </div>`;
    }
    return undefined;
  }

  static override styles = [
    tokens,
    shared,
    rowStyles,
    css`
      :host {
        display: block;
      }
      .fallback-card {
        display: block;
        height: 100%;
        background: var(--ha-card-background, var(--card-background-color, #fff));
        border: var(--ha-card-border-width, 1px) solid
          var(--ha-card-border-color, var(--divider-color, #e0e0e0));
        border-radius: var(--ha-card-border-radius, var(--kc-radius-l));
        box-shadow: var(--ha-card-box-shadow, none);
        color: var(--kc-text);
      }
      .card-header {
        margin: 0;
        padding: var(--kc-space-5) var(--kc-space-4) var(--kc-space-3);
        font-size: var(--ha-card-header-font-size, var(--kc-font-2xl));
        font-weight: var(--kc-weight-normal);
        line-height: 1.2;
      }
      ha-card {
        height: 100%;
        overflow: hidden;
      }
      .rows {
        padding-bottom: var(--kc-space-2);
      }
      /* Like Home Assistant's card-content after a header. */
      .rows {
        margin-top: calc(var(--kc-space-3) * -1);
      }
      .empty {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: var(--kc-space-3);
        margin: 0;
        padding: var(--kc-space-2) var(--kc-space-4) var(--kc-space-5);
        color: var(--kc-text-2);
        font-size: var(--kc-font-m);
      }
      .loading {
        display: grid;
        gap: var(--kc-space-2);
        padding: var(--kc-space-2) var(--kc-space-4) var(--kc-space-4);
      }
      .skeleton {
        height: 48px;
        border-radius: var(--kc-radius-m);
        background: var(--kc-fill);
      }
      .footer {
        display: flex;
        justify-content: flex-end;
        padding: 0 var(--kc-space-2) var(--kc-space-2);
      }
      .footer .btn {
        min-height: 36px;
      }
    `,
  ];
}

// Expiring soon

interface ExpiringConfig extends BaseConfig {
  count?: number;
  days?: number;
  location?: Location | "all";
}

export class KitchenExpiringCard extends KitchenCard<ExpiringConfig> {
  static getConfigForm() {
    return {
      schema: [
        { name: "title", selector: { text: {} } },
        {
          type: "grid",
          name: "",
          schema: [
            { name: "count", selector: { number: { min: 1, max: 30, mode: "box" } } },
            { name: "days", selector: { number: { min: 0, max: 90, mode: "box", unit_of_measurement: "days" } } },
          ],
        },
        { name: "location", selector: { select: { mode: "dropdown", options: locationOptions(true) } } },
      ],
      computeLabel,
    };
  }

  static getStubConfig() {
    return { count: 5, days: 7 };
  }

  setConfig(config: ExpiringConfig) {
    if (config.location && config.location !== "all" && !LOCATIONS.includes(config.location)) {
      throw new Error("location must be fridge, freezer, pantry or all");
    }
    this.config = config;
  }

  getCardSize() {
    return 1 + (this.config?.count ?? 5);
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6 };
  }

  protected override render() {
    if (!this.config) return nothing;
    const count = this.config.count ?? 5;
    const days = this.config.days ?? 7;
    const location = this.config.location ?? "all";
    const title = this.config.title ?? "Expiring soon";
    const status = this.renderStatus();
    if (status) return card(status, title);

    const { packages, products } = this.inventory.state;
    const groups = groupPackages(packages, products, DEFAULT_WARNING_DAYS).filter((g) => {
      const left = daysLeft(g.expires);
      return left !== null && left <= days && (location === "all" || g.location === location);
    });
    const shown = groups.slice(0, count);
    const rest = groups.length - shown.length;
    const where = location === "all" ? "" : ` in the ${location}`;

    return html`${card(
        shown.length
          ? html`<ul class="rows">
                ${repeat(
                  shown,
                  (g) => g.key,
                  (g) =>
                    groupRow(this.hass, g, {
                      showLocation: location === "all",
                      onOpen: this.openGroup,
                      onQuickUse: (group) => quickUse(this.hass!, group),
                    }),
                )}
              </ul>
              ${rest > 0
                ? html`<div class="footer">
                    <button type="button" class="btn" @click=${() => navigate("/kitchen")}>
                      ${rest} more in Kitchen
                    </button>
                  </div>`
                : nothing}`
          : this.renderState(
              days === 0
                ? `Nothing expires today${where}.`
                : `Nothing expires in the next ${days} days${where}.`,
            ),
        title,
      )}
      <kitchen-package-sheet
        .hass=${this.hass}
        @kitchen-edit-product=${(ev: CustomEvent<{ productId: string }>) =>
          (this.renderRoot.querySelector("kitchen-product-sheet") as KitchenProductSheet).show(
            ev.detail.productId,
          )}
      ></kitchen-package-sheet>
      <kitchen-product-sheet .hass=${this.hass}></kitchen-product-sheet>`;
  }
}

// One location

interface LocationConfig extends BaseConfig {
  location?: Location;
}

export class KitchenLocationCard extends KitchenCard<LocationConfig> {
  static getConfigForm() {
    return {
      schema: [
        {
          name: "location",
          required: true,
          selector: { select: { mode: "dropdown", options: locationOptions(false) } },
        },
        { name: "title", selector: { text: {} } },
      ],
      computeLabel,
    };
  }

  static getStubConfig() {
    return { location: "fridge" };
  }

  setConfig(config: LocationConfig) {
    if (config.location && !LOCATIONS.includes(config.location)) {
      throw new Error("location must be fridge, freezer or pantry");
    }
    this.config = config;
  }

  getCardSize() {
    return 4;
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6 };
  }

  private trailing(group: PackageGroup) {
    const hass = this.hass!;
    const pieces = isPieces(group.product);
    const name = group.product?.name ?? "it";
    if (!pieces) {
      return html`<span class="amount">${quantityText(hass, group.product, group.packages[0].quantity)}</span>
        ${iconButton(mdiMinus, `Use up ${name}`, () => quickUse(hass, group))}`;
    }
    return html`<div class="stepper">
      ${iconButton(
        mdiMinus,
        quickUsesOne(group) ? `Use one ${name}` : `${name} used up`,
        () => quickUse(hass, group),
      )}
      <output>${formatNumber(hass, group.quantity)}</output>
      ${iconButton(mdiPlus, `One more ${name}`, () => addOne(hass, group))}
    </div>`;
  }

  protected override render() {
    if (!this.config) return nothing;
    const location = this.config.location ?? "fridge";
    const title = this.config.title ?? locationName[location];
    const status = this.renderStatus();
    if (status) return card(status, title);

    const { packages, products } = this.inventory.state;
    const groups = groupPackages(
      packages.filter((p) => p.location === location),
      products,
      DEFAULT_WARNING_DAYS,
    );
    return html`${card(
        groups.length
          ? html`<ul class="rows location">
              ${repeat(
                groups,
                (g) => g.key,
                (g) => groupRow(this.hass, g, { onOpen: this.openGroup, trailing: this.trailing(g) }),
              )}
            </ul>`
          : this.renderState(`The ${location} is empty.`),
        title,
      )}
      <kitchen-package-sheet
        .hass=${this.hass}
        @kitchen-edit-product=${(ev: CustomEvent<{ productId: string }>) =>
          (this.renderRoot.querySelector("kitchen-product-sheet") as KitchenProductSheet).show(
            ev.detail.productId,
          )}
      ></kitchen-package-sheet>
      <kitchen-product-sheet .hass=${this.hass}></kitchen-product-sheet>`;
  }

  static override styles = [
    ...KitchenCard.styles,
    css`
      .location .count {
        display: none;
      }
      .stepper {
        display: flex;
        align-items: center;
        flex: none;
      }
      .stepper output {
        min-width: 2ch;
        text-align: center;
        font-size: var(--kc-font-l);
        font-variant-numeric: tabular-nums;
      }
      .amount {
        flex: none;
        font-size: var(--kc-font-m);
        color: var(--kc-text-2);
        font-variant-numeric: tabular-nums;
      }
      .location .row-main {
        padding-right: var(--kc-space-1);
      }
    `,
  ];
}

// Scan

interface ScanConfig extends BaseConfig {
  mode?: "add" | "use" | "both";
  location?: Location;
}

export class KitchenScanCard extends KitchenCard<ScanConfig> {
  static getConfigForm() {
    return {
      schema: [
        {
          name: "mode",
          selector: {
            select: {
              mode: "dropdown",
              options: [
                { value: "both", label: "Scan to add and scan to use" },
                { value: "add", label: "Scan to add" },
                { value: "use", label: "Scan to use" },
              ],
            },
          },
        },
        { name: "location", selector: { select: { mode: "dropdown", options: locationOptions(false) } } },
        { name: "title", selector: { text: {} } },
      ],
      computeLabel: (schema: { name: string }) =>
        schema.name === "location" ? "Add to" : computeLabel(schema),
    };
  }

  static getStubConfig() {
    return { mode: "both" };
  }

  setConfig(config: ScanConfig) {
    if (config.mode && !["add", "use", "both"].includes(config.mode)) {
      throw new Error("mode must be add, use or both");
    }
    this.config = config;
  }

  getCardSize() {
    return 2;
  }

  getGridOptions() {
    return { columns: 6, min_columns: 3 };
  }

  private scan(mode: "add" | "use") {
    (this.renderRoot.querySelector("kitchen-add-flow") as KitchenAddFlow).start({
      mode,
      location: this.config.location,
    });
  }

  protected override render() {
    if (!this.config) return nothing;
    const mode = this.config.mode ?? "both";
    return html`${card(
        html`<div class="scan ${mode}">
          ${mode !== "add"
            ? html`<button
                type="button"
                class="btn ${mode === "use" ? "filled" : "outlined"} big"
                @click=${() => this.scan("use")}
              >
                ${mode === "use" ? icon(mdiBarcodeScan) : nothing} Scan to use
              </button>`
            : nothing}
          ${mode !== "use"
            ? html`<button type="button" class="btn filled big" @click=${() => this.scan("add")}>
                ${icon(mdiBarcodeScan)} Scan to add
              </button>`
            : nothing}
        </div>`,
        this.config.title,
      )}
      <kitchen-add-flow .hass=${this.hass}></kitchen-add-flow>`;
  }

  static override styles = [
    ...KitchenCard.styles,
    css`
      .scan {
        display: grid;
        gap: var(--kc-space-2);
        padding: var(--kc-space-4);
      }
      .scan.both {
        grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
      }
      .scan .btn {
        padding: 0 var(--kc-space-3);
      }
    `,
  ];
}

define("kitchen-expiring-card", KitchenExpiringCard);
define("kitchen-location-card", KitchenLocationCard);
define("kitchen-scan-card", KitchenScanCard);

const w = window as unknown as { customCards?: unknown[] };
w.customCards = w.customCards ?? [];
const known = new Set((w.customCards as { type: string }[]).map((c) => c.type));
for (const entry of [
  {
    type: "kitchen-expiring-card",
    name: "Kitchen: expiring soon",
    description: "The food that expires first, with a button to use it up.",
  },
  {
    type: "kitchen-location-card",
    name: "Kitchen: location",
    description: "Everything in the fridge, freezer or pantry, with amounts you can change.",
  },
  {
    type: "kitchen-scan-card",
    name: "Kitchen: scan",
    description: "Scan a barcode to add food or to use it up.",
  },
]) {
  if (!known.has(entry.type)) w.customCards.push({ ...entry, preview: true });
}
