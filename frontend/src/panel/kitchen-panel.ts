// The Kitchen panel: inventory by location, search, scanning and history.
import { css, html, LitElement, nothing, type PropertyValues } from "lit";
import { property, state } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";
import {
  mdiArrowLeft,
  mdiBarcodeScan,
  mdiClose,
  mdiFridgeOutline,
  mdiHistory,
  mdiMagnify,
  mdiPackageVariantClosed,
  mdiPlus,
} from "@mdi/js";
import { quickUse } from "../actions";
import { groupRow, rowStyles } from "../components/row";
import { labelIcons } from "../labels";
import { thumb } from "../components/parts";
import { setToastOffset } from "../components/toast";
import "../flows/add-flow";
import type { KitchenAddFlow } from "../flows/add-flow";
import "../flows/package-sheet";
import "../flows/product-sheet";
import type { KitchenProductSheet } from "../flows/product-sheet";
import type { KitchenPackageSheet } from "../flows/package-sheet";
import { DEFAULT_WARNING_DAYS, locationName, searchKey } from "../format";
import { filterGroups, groupPackages, sectionGroups, type PackageGroup } from "../group";
import { define, icon, iconButton, menuButton, navigate, rerenderWhenDefined, spinner } from "../ha";
import { enablePressStates, ListMotion } from "../motion";
import { InventoryController } from "../store";
import { shared, tokens } from "../styles";
import type { HomeAssistant, Location } from "../types";
import { LOCATIONS } from "../types";
import "./history-view";

type Tab = Location | "all";

interface Route {
  prefix: string;
  path: string;
}

const TAB_KEY = "kitchen-panel-tab";

export class KitchenPanel extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @property({ type: Boolean, reflect: true }) narrow = false;
  @property({ attribute: false }) route?: Route;
  @property({ attribute: false }) panel?: unknown;

  @state() private tab: Tab = (sessionStorage.getItem(TAB_KEY) as Tab) || "all";
  @state() private query = "";

  private inventory = new InventoryController(this, () => this.hass);

  constructor() {
    super();
    enablePressStates(this);
    // Rows used up, added or re-sorted glide to their places.
    new ListMotion(this, () =>
      this.inventory.state.status === "ready" ? this.inventory.state : undefined,
    );
  }

  override connectedCallback() {
    super.connectedCallback();
    rerenderWhenDefined(this, ["ha-menu-button", "ha-icon-button", "ha-svg-icon", "ha-spinner"]);
  }

  private get view() {
    const path = this.route?.path ?? "";
    if (path.startsWith("/history")) return "history";
    if (path.startsWith("/products")) return "products";
    return "inventory";
  }

  private go(path: string) {
    navigate(`${this.route?.prefix ?? "/kitchen"}${path}`);
  }

  private setTab(tab: Tab) {
    this.tab = tab;
    sessionStorage.setItem(TAB_KEY, tab);
  }

  private get flow() {
    return this.renderRoot.querySelector("kitchen-add-flow") as KitchenAddFlow;
  }

  private get sheet() {
    return this.renderRoot.querySelector("kitchen-package-sheet") as KitchenPackageSheet;
  }

  private scan(mode: "add" | "use") {
    this.flow.start({ mode, location: this.tab === "all" ? undefined : this.tab });
  }

  private addManually() {
    this.flow.start({ manual: true, location: this.tab === "all" ? undefined : this.tab });
  }

  private get productSheet() {
    return this.renderRoot.querySelector("kitchen-product-sheet") as KitchenProductSheet;
  }

  private openGroup = (group: PackageGroup) => this.sheet.show(group);
  private quickUse = (group: PackageGroup) => quickUse(this.hass!, group);

  override disconnectedCallback() {
    super.disconnectedCallback();
    setToastOffset(0);
  }

  protected override updated(changed: PropertyValues<this>) {
    // Toasts float above the bottom bar, not over it.
    const bar = this.renderRoot.querySelector(".bottom-bar") as HTMLElement | null;
    setToastOffset(bar ? bar.offsetHeight : 0);
    if (changed.has("route") && this.view !== "inventory") {
      this.renderRoot.querySelector("main")?.scrollTo({ top: 0 });
    }
  }

  protected override render() {
    const view = this.view;
    const history = view !== "inventory";
    // Nothing to use up in an empty kitchen.
    const inStock = this.inventory.state.packages.length > 0;
    // Scanning can't work while Kitchen doesn't answer.
    const scanning = !history && this.inventory.state.status !== "error";
    return html`<div class="app">
      <header class="toolbar">
        <div class="bar">
          ${history
            ? iconButton(mdiArrowLeft, "Back", () => this.go(""))
            : menuButton(this.hass, this.narrow)}
          <h1>${view === "history" ? "History" : view === "products" ? "Products" : "Kitchen"}</h1>
          ${scanning && !this.narrow
            ? html`<div class="bar-actions">
                ${inStock
                  ? html`<button type="button" class="btn outlined" @click=${() => this.scan("use")}>
                      Scan to use
                    </button>`
                  : nothing}
                <button type="button" class="btn filled" @click=${() => this.scan("add")}>
                  ${icon(mdiBarcodeScan)} Scan to add
                </button>
              </div>`
            : nothing}
          ${scanning
            ? iconButton(mdiPlus, "Add without barcode", () => this.addManually())
            : nothing}
          ${history
            ? nothing
            : iconButton(mdiPackageVariantClosed, "Products", () => this.go("/products"))}
          ${history ? nothing : iconButton(mdiHistory, "History", () => this.go("/history"))}
        </div>
        ${history ? nothing : this.renderTabs()}
      </header>
      <main>
        ${view === "history"
          ? html`<kitchen-history-view .hass=${this.hass} .narrow=${this.narrow}></kitchen-history-view>`
          : view === "products"
            ? this.renderProducts()
            : this.renderInventory()}
      </main>
      ${scanning && this.narrow
        ? html`<div class="bottom-bar">
            ${inStock
              ? html`<button type="button" class="btn outlined big" @click=${() => this.scan("use")}>
                  Scan to use
                </button>`
              : nothing}
            <button type="button" class="btn filled big" @click=${() => this.scan("add")}>
              ${icon(mdiBarcodeScan)} Scan to add
            </button>
          </div>`
        : nothing}
      <kitchen-add-flow .hass=${this.hass}></kitchen-add-flow>
      <kitchen-package-sheet
        .hass=${this.hass}
        .warningDays=${DEFAULT_WARNING_DAYS}
        @kitchen-edit-product=${(ev: CustomEvent<{ productId: string }>) =>
          this.productSheet.show(ev.detail.productId)}
      ></kitchen-package-sheet>
      <kitchen-product-sheet .hass=${this.hass}></kitchen-product-sheet>
    </div>`;
  }

  private renderTabs() {
    const { packages, status } = this.inventory.state;
    const counts: Record<Tab, number> = { all: packages.length, fridge: 0, freezer: 0, pantry: 0 };
    for (const p of packages) counts[p.location]++;
    const tabs: Tab[] = ["all", ...LOCATIONS];
    return html`<nav class="tabs" role="tablist" aria-label="Location">
      ${tabs.map(
        (tab) =>
          html`<button
            type="button"
            role="tab"
            class="tab"
            aria-selected=${this.tab === tab ? "true" : "false"}
            @click=${() => this.setTab(tab)}
          >
            ${tab === "all" ? "All" : locationName[tab]}
            <span class="tab-count" ?hidden-count=${status !== "ready"}
              >${status === "ready" ? counts[tab] : "00"}</span
            >
          </button>`,
      )}
    </nav>`;
  }

  private renderInventory() {
    const { status, error, packages, products } = this.inventory.state;
    if (status === "error") {
      const notLoaded = error === "not_loaded" || error === "unknown_command";
      return html`<div class="content">
        <div class="state">
          <p class="state-title">${notLoaded ? "Kitchen isn't loaded" : "Kitchen isn't responding"}</p>
          <p class="state-text">
            ${notLoaded
              ? "It's reloading, or it isn't set up yet. Add it in Settings → Devices & services."
              : "Check the connection to Home Assistant and try again."}
          </p>
          <button type="button" class="btn neutral" @click=${() => this.inventory.retry()}>Try again</button>
        </div>
      </div>`;
    }
    if (status === "loading") {
      return html`<div class="content kc-loading" aria-busy="true">
        <div class="search-skeleton kc-skeleton"></div>
        <div class="section">
          <div class="section-title skeleton-text kc-skeleton"></div>
          <div class="card">
            ${[0, 1, 2, 3, 4].map(
              () => html`<div class="row skeleton-row kc-skeleton">
                <span class="thumb"></span><span class="lines"><span></span><span></span></span>
              </div>`,
            )}
          </div>
        </div>
        <span class="visually-hidden">${spinner()}</span>
      </div>`;
    }

    const groups = groupPackages(packages, products, DEFAULT_WARNING_DAYS);
    const visible = filterGroups(groups, this.tab, this.query);
    const sections = sectionGroups(visible);

    return html`<div class="content">
      ${packages.length ? this.renderSearch() : nothing}
      ${sections.length
        ? repeat(
            sections,
            (section) => section.id,
            (section) => html`<section
              class="section"
              aria-labelledby="s-${section.id}"
              data-flip="section-${section.id}"
            >
              <h2 class="section-title" id="s-${section.id}">
                ${section.title} <span class="section-count">${section.groups.length}</span>
              </h2>
              <ul class="card rows" data-flip-box="section-${section.id}">
                ${repeat(
                  section.groups,
                  (g) => g.key,
                  (g) =>
                    groupRow(this.hass, g, {
                      showLocation: this.tab === "all",
                      onOpen: this.openGroup,
                      onQuickUse: this.quickUse,
                    }),
                )}
              </ul>
            </section>`,
          )
        : this.renderEmpty(packages.length === 0)}
    </div>`;
  }

  private renderProducts() {
    const { products, packages, status } = this.inventory.state;
    if (status !== "ready") return this.renderInventory();
    const inStock = new Map<string, number>();
    for (const p of packages) inStock.set(p.product_id, (inStock.get(p.product_id) ?? 0) + 1);
    const key = searchKey(this.query);
    const list = [...products.values()]
      .filter((p) => !key || searchKey(p.name).includes(key) || p.barcode?.includes(key))
      .sort((a, b) => a.name.localeCompare(b.name, this.hass?.locale?.language));
    return html`<div class="content">
      ${products.size ? this.renderSearch("Search products") : nothing}
      ${list.length
        ? html`<ul class="card rows">
            ${list.map((p) => {
              const count = inStock.get(p.id) ?? 0;
              return html`<li class="row">
                <button type="button" class="row-main" @click=${() => this.productSheet.show(p.id)}>
                  ${thumb(p)}
                  <span class="text">
                    <span class="name"><span class="name-text">${p.name}</span>${labelIcons(p)}</span>
                    <span class="sub">${count ? `${count} in stock` : "None in stock"}</span>
                  </span>
                </button>
              </li>`;
            })}
          </ul>`
        : html`<div class="state">
            <p class="state-title">${products.size ? "No products match" : "No products yet"}</p>
            <p class="state-text">
              ${products.size ? "Try another name or barcode." : "Products you add show up here."}
            </p>
          </div>`}
    </div>`;
  }

  private renderSearch(label = "Search food") {
    return html`<form class="search" role="search" @submit=${(ev: Event) => ev.preventDefault()}>
      <span class="search-icon">${icon(mdiMagnify)}</span>
      <input
        class="input"
        type="search"
        aria-label=${label}
        placeholder=${label}
        autocomplete="off"
        spellcheck="false"
        enterkeyhint="search"
        .value=${this.query}
        @input=${(ev: Event) => (this.query = (ev.target as HTMLInputElement).value)}
      />
      ${this.query
        ? iconButton(
            mdiClose,
            "Clear search",
            (ev) => {
              this.query = "";
              ((ev.currentTarget as HTMLElement).parentElement!.querySelector("input") as HTMLInputElement).focus();
            },
            "clear",
          )
        : nothing}
    </form>`;
  }

  private renderEmpty(nothingAtAll: boolean) {
    if (this.query) {
      return html`<div class="state">
        <p class="state-title">Nothing matches “${this.query}”</p>
        <button type="button" class="btn neutral" @click=${() => (this.query = "")}>Clear search</button>
      </div>`;
    }
    const where = this.tab === "all" ? "the kitchen" : `the ${this.tab}`;
    return html`<div class="state">
      ${icon(mdiFridgeOutline)}
      <p class="state-title">${nothingAtAll ? "Nothing in the kitchen yet" : `Nothing in ${where}`}</p>
      <p class="state-text">Scan the barcode on a package to add it.</p>
      ${this.narrow
        ? nothing
        : html`<button type="button" class="btn filled" @click=${() => this.scan("add")}>
            ${icon(mdiBarcodeScan)} Scan to add
          </button>`}
    </div>`;
  }

  static override styles = [
    tokens,
    shared,
    rowStyles,
    css`
      :host {
        display: block;
        color: var(--kc-text);
        background: var(--kc-background);
      }
      /* Pinned to the visible area, like Home Assistant's own top bar, so only
         the list scrolls: the page itself never gets taller than the screen,
         whatever padding Home Assistant puts around the panel. */
      .app {
        position: fixed;
        top: 0;
        bottom: 0;
        right: 0;
        width: var(--ha-top-app-bar-width, 100%);
        display: flex;
        flex-direction: column;
        padding-left: var(--safe-area-content-inset-left, 0px);
        padding-right: var(--safe-area-content-inset-right, 0px);
        box-sizing: border-box;
        background: var(--kc-background);
      }
      .app > .toolbar {
        padding-top: var(--kc-safe-top);
      }
      .app > .bottom-bar {
        padding-bottom: calc(var(--kc-space-2) + var(--kc-safe-bottom));
      }
      .toolbar {
        flex: none;
        background: var(--app-header-background-color, var(--kc-surface));
        color: var(--app-header-text-color, var(--kc-text));
        border-bottom: var(--app-header-border-bottom, 1px solid var(--kc-divider));
      }
      .bar {
        display: flex;
        align-items: center;
        gap: var(--kc-space-1);
        height: var(--header-height, 56px);
        padding: 0 var(--kc-space-1);
      }
      h1 {
        flex: 1;
        min-width: 0;
        margin: 0 0 0 var(--kc-space-3);
        font-size: var(--kc-font-xl);
        font-weight: var(--kc-weight-normal);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      :host([narrow]) h1 {
        margin-left: var(--kc-space-1);
      }
      .bar-actions {
        display: flex;
        gap: var(--kc-space-2);
        margin-right: var(--kc-space-2);
      }
      .tabs {
        display: flex;
        padding: 0 var(--kc-space-2);
        overflow-x: auto;
        scrollbar-width: none;
      }
      .tab {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        min-height: 48px;
        padding: 0 var(--kc-space-4);
        border: none;
        background: transparent;
        color: var(--kc-text-2);
        font: inherit;
        font-size: var(--kc-font-m);
        font-weight: var(--kc-weight-medium);
        cursor: pointer;
        white-space: nowrap;
        user-select: none;
        -webkit-user-select: none;
        touch-action: manipulation;
        transition: color var(--kc-duration-fast) ease;
      }
      :host([narrow]) .tab {
        flex: 1;
        padding: 0 var(--kc-space-2);
      }
      .tab::after {
        content: "";
        position: absolute;
        left: var(--kc-space-2);
        right: var(--kc-space-2);
        bottom: 0;
        height: 3px;
        border-radius: 3px 3px 0 0;
        background: var(--kc-primary);
        transform: scaleY(0);
        transform-origin: bottom;
        transition: transform var(--kc-duration-fast) var(--kc-ease-out);
      }
      .tab[aria-selected="true"] {
        color: var(--kc-primary);
      }
      .tab[aria-selected="true"]::after {
        transform: none;
      }
      @media (prefers-reduced-motion: reduce) {
        .tab::after {
          transform: none;
          opacity: 0;
          transition: opacity var(--kc-duration-fast) ease-out;
        }
        .tab[aria-selected="true"]::after {
          opacity: 1;
        }
      }
      .tab:focus-visible {
        outline: 2px solid var(--kc-text);
        outline-offset: -4px;
      }
      @media (hover: hover) and (pointer: fine) {
        .tab:hover {
          color: var(--kc-text);
        }
        .tab[aria-selected="true"]:hover {
          color: var(--kc-primary);
        }
      }
      .tab-count {
        font-weight: var(--kc-weight-normal);
        font-variant-numeric: tabular-nums;
        opacity: 0.8;
      }
      /* Holds the width while loading, so the tabs don't shift. */
      .tab-count[hidden-count] {
        visibility: hidden;
      }

      main {
        flex: 1;
        min-height: 0;
        overflow-y: auto;
        overscroll-behavior: contain;
        scrollbar-gutter: stable;
      }
      .content {
        max-width: 880px;
        margin: 0 auto;
        padding: var(--kc-space-4) var(--kc-space-3) var(--kc-space-8);
      }
      :host(:not([narrow])) .content {
        padding: var(--kc-space-6) var(--kc-space-6) var(--kc-space-8);
      }

      .search {
        position: relative;
        margin-bottom: var(--kc-space-2);
      }
      .search .input {
        padding-left: 44px;
        padding-right: 44px;
        border-radius: var(--kc-radius-pill);
        background: var(--kc-surface);
      }
      .search .input::-webkit-search-cancel-button {
        display: none;
      }
      .search-icon {
        position: absolute;
        left: 12px;
        top: 50%;
        transform: translateY(-50%);
        color: var(--kc-text-2);
        pointer-events: none;
        display: flex;
      }
      .search .clear {
        position: absolute;
        right: 0;
        top: 0;
      }

      .section {
        margin-top: var(--kc-space-4);
      }
      .section-title {
        display: flex;
        align-items: baseline;
        gap: var(--kc-space-2);
        margin: 0 0 var(--kc-space-2) var(--kc-space-2);
        font-size: var(--kc-font-m);
        font-weight: var(--kc-weight-medium);
        color: var(--kc-text);
      }
      .section-count {
        color: var(--kc-text-2);
        font-weight: var(--kc-weight-normal);
        font-variant-numeric: tabular-nums;
      }
      .card {
        background: var(--ha-card-background, var(--card-background-color, #fff));
        border: var(--ha-card-border-width, 1px) solid
          var(--ha-card-border-color, var(--divider-color, #e0e0e0));
        border-radius: var(--ha-card-border-radius, var(--kc-radius-l));
        box-shadow: var(--ha-card-box-shadow, none);
        overflow: hidden;
      }
      .card .row + .row {
        border-top: 1px solid var(--kc-divider);
      }

      .state {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: var(--kc-space-2);
        padding: var(--kc-space-8) var(--kc-space-4);
        text-align: center;
        color: var(--kc-text-2);
        --mdc-icon-size: 48px;
      }
      .state-title {
        margin: var(--kc-space-2) 0 0;
        font-size: var(--kc-font-l);
        font-weight: var(--kc-weight-medium);
        color: var(--kc-text);
      }
      .state-text {
        margin: 0 0 var(--kc-space-2);
        font-size: var(--kc-font-m);
      }

      .search-skeleton {
        height: 48px;
        border-radius: var(--kc-radius-pill);
        background: var(--kc-fill);
        margin-bottom: var(--kc-space-2);
      }
      .skeleton-text {
        width: 80px;
        height: 14px;
        margin-top: var(--kc-space-4);
        border-radius: var(--kc-radius-s);
        background: var(--kc-fill);
      }
      .skeleton-row {
        gap: var(--kc-space-3);
        padding: var(--kc-space-2) var(--kc-space-4);
      }
      .skeleton-row .lines {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .skeleton-row .lines span {
        height: 12px;
        width: 50%;
        border-radius: var(--kc-radius-s);
        background: var(--kc-fill);
      }
      .skeleton-row .lines span:first-child {
        width: 70%;
        height: 14px;
      }

      .bottom-bar {
        flex: none;
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: 1fr;
        gap: var(--kc-space-2);
        padding: var(--kc-space-2) var(--kc-space-3);
        background: var(--app-header-background-color, var(--kc-surface));
        border-top: 1px solid var(--kc-divider);
      }
      .bottom-bar .btn {
        padding: 0 var(--kc-space-3);
      }
    `,
  ];
}

define("kitchen-panel", KitchenPanel);

declare global {
  interface HTMLElementTagNameMap {
    "kitchen-panel": KitchenPanel;
  }
}
