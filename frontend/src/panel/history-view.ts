// What happened in the kitchen, newest first, with who and when.
import { css, html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { fetchHistory } from "../api";
import { thumb } from "../components/parts";
import {
  formatDate,
  formatNumber,
  formatTime,
  locationPhrase,
  toIsoDate,
  today,
  addDays,
  userName,
} from "../format";
import { define, spinner } from "../ha";
import { InventoryController } from "../store";
import { shared, tokens } from "../styles";
import type { HistoryEvent, HomeAssistant, Product } from "../types";

const PAGE = 50;

export class KitchenHistoryView extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @property({ type: Boolean, reflect: true }) narrow = false;

  @state() private events: HistoryEvent[] = [];
  @state() private status: "loading" | "ready" | "error" = "loading";
  @state() private more = false;
  @state() private loadingMore = false;
  @state() private users = new Map<string, string>();

  private inventory = new InventoryController(this, () => this.hass);
  private lastPackages?: unknown;
  private refreshTimer?: number;

  override connectedCallback() {
    super.connectedCallback();
    this.status = "loading";
    this.events = [];
  }

  protected override willUpdate() {
    // Refresh the newest page whenever the inventory changes.
    const packages = this.inventory.state.packages;
    if (this.hass && packages !== this.lastPackages) {
      const first = this.lastPackages === undefined;
      this.lastPackages = packages;
      window.clearTimeout(this.refreshTimer);
      this.refreshTimer = window.setTimeout(() => this.load(), first ? 0 : 300);
    }
  }

  protected override firstUpdated() {
    this.loadUsers();
  }

  private async loadUsers() {
    if (!this.hass?.user?.is_admin) return;
    try {
      const users = await this.hass.callWS<{ id: string; name: string }[]>({ type: "config/auth/list" });
      this.users = new Map(users.map((u) => [u.id, u.name]));
    } catch {
      // Person entities and the current user still give names.
    }
  }

  private async load() {
    if (!this.hass) return;
    try {
      const limit = Math.max(PAGE, this.events.length);
      const { events } = await fetchHistory(this.hass, limit);
      this.events = events;
      this.more = events.length === limit;
      this.status = "ready";
    } catch {
      if (!this.events.length) this.status = "error";
    }
  }

  private async loadMore() {
    const last = this.events[this.events.length - 1];
    if (!this.hass || !last || this.loadingMore) return;
    this.loadingMore = true;
    try {
      const { events } = await fetchHistory(this.hass, PAGE, last.id);
      this.events = [...this.events, ...events];
      this.more = events.length === PAGE;
    } finally {
      this.loadingMore = false;
    }
  }

  private who(event: HistoryEvent) {
    if (!event.user_id) return "Automation";
    return userName(this.hass, event.user_id) ?? this.users.get(event.user_id) ?? "Someone";
  }

  private describe(event: HistoryEvent, product: Product | undefined) {
    const name = product?.name ?? "Something";
    const { before, after } = event;
    switch (event.type) {
      case "added":
        return `Added ${name} to ${locationPhrase(after?.location ?? "fridge")}`;
      case "used": {
        if (after && before) {
          const used = before.quantity - after.quantity;
          return `Used ${formatNumber(this.hass, used)} ${product?.unit ?? "pcs"} of ${name}`;
        }
        return `Used up ${name}`;
      }
      case "discarded":
        return `Threw away ${name}`;
      case "moved":
        return `Moved ${name} to ${locationPhrase(after?.location ?? "fridge")}`;
      case "opened":
        return `Opened ${name}`;
      case "edited": {
        if (after?.expires && after.expires !== before?.expires) {
          return `Changed the date of ${name} to ${formatDate(this.hass, after.expires)}`;
        }
        if (after && before && after.quantity !== before.quantity) {
          return `Changed ${name} to ${formatNumber(this.hass, after.quantity)} ${product?.unit ?? "pcs"}`;
        }
        return `Changed ${name}`;
      }
      default:
        return name;
    }
  }

  private dayTitle(iso: string) {
    const t = today();
    if (iso === toIsoDate(t)) return "Today";
    if (iso === toIsoDate(addDays(t, -1))) return "Yesterday";
    return formatDate(this.hass, iso, true);
  }

  protected override render() {
    if (this.status === "loading") {
      return html`<div class="content center kc-loading">${spinner("Loading history")}</div>`;
    }
    if (this.status === "error") {
      return html`<div class="content center">
        <p class="title">Couldn't load the history</p>
        <button type="button" class="btn neutral" @click=${() => this.load()}>Try again</button>
      </div>`;
    }
    if (!this.events.length) {
      return html`<div class="content center">
        <p class="title">No history yet</p>
        <p class="empty-text">Everything added, used, moved or thrown away shows up here.</p>
      </div>`;
    }
    const products = this.inventory.state.products;
    const days = new Map<string, HistoryEvent[]>();
    for (const e of this.events) {
      const at = new Date(e.at);
      const key = toIsoDate(at);
      if (!days.has(key)) days.set(key, []);
      days.get(key)!.push(e);
    }
    return html`<div class="content">
      ${[...days].map(
        ([day, events]) => html`<section>
          <h2>${this.dayTitle(day)}</h2>
          <ul class="card">
            ${events.map((e) => {
              const product = products.get(e.product_id);
              return html`<li class="event ${e.undone ? "undone" : ""} type-${e.type}">
                ${thumb(product, 40)}
                <div class="text">
                  <span class="what">${this.describe(e, product)}</span>
                  <span class="when"
                    >${this.who(e)}, ${formatTime(this.hass, new Date(e.at))}${e.undone
                      ? html`, <span class="undone-label">undone</span>`
                      : nothing}</span
                  >
                </div>
              </li>`;
            })}
          </ul>
        </section>`,
      )}
      ${this.more
        ? html`<div class="more">
            <button type="button" class="btn neutral" ?disabled=${this.loadingMore} @click=${this.loadMore}>
              ${this.loadingMore ? "Loading…" : "Show older"}
            </button>
          </div>`
        : nothing}
    </div>`;
  }

  static override styles = [
    tokens,
    shared,
    css`
      :host {
        display: block;
      }
      .content {
        max-width: 880px;
        margin: 0 auto;
        padding: var(--kc-space-2) var(--kc-space-3) var(--kc-space-8);
      }
      :host(:not([narrow])) .content {
        padding: var(--kc-space-4) var(--kc-space-6) var(--kc-space-8);
      }
      .center {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: var(--kc-space-2);
        padding-top: var(--kc-space-8);
        text-align: center;
      }
      .title {
        margin: 0;
        font-size: var(--kc-font-l);
        font-weight: var(--kc-weight-medium);
      }
      .empty-text {
        margin: 0;
        color: var(--kc-text-2);
        font-size: var(--kc-font-m);
      }
      h2 {
        margin: var(--kc-space-5) 0 var(--kc-space-2) var(--kc-space-2);
        font-size: var(--kc-font-m);
        font-weight: var(--kc-weight-medium);
      }
      .card {
        list-style: none;
        margin: 0;
        padding: 0;
        background: var(--ha-card-background, var(--card-background-color, #fff));
        border: var(--ha-card-border-width, 1px) solid
          var(--ha-card-border-color, var(--divider-color, #e0e0e0));
        border-radius: var(--ha-card-border-radius, var(--kc-radius-l));
        overflow: hidden;
      }
      .event {
        display: flex;
        align-items: center;
        gap: var(--kc-space-3);
        min-height: 60px;
        padding: var(--kc-space-2) var(--kc-space-4);
      }
      .event + .event {
        border-top: 1px solid var(--kc-divider);
      }
      .text {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .what {
        font-size: var(--kc-font-m);
        line-height: 1.35;
      }
      .when {
        font-size: var(--kc-font-s);
        color: var(--kc-text-2);
        font-variant-numeric: tabular-nums;
      }
      .undone .what {
        text-decoration: line-through;
        color: var(--kc-text-2);
      }
      .more {
        display: flex;
        justify-content: center;
        margin-top: var(--kc-space-4);
      }
    `,
  ];
}

define("kitchen-history-view", KitchenHistoryView);
