// One row's packages: use up, throw away, move, open, change date or quantity.
// Every action can be undone from its toast.
import { css, html, LitElement, nothing } from "lit";
import { property, query, state } from "lit/decorators.js";
import {
  mdiAlertCircleOutline,
  mdiCheck,
  mdiDeleteOutline,
  mdiMinus,
  mdiPackageVariant,
  mdiPlus,
} from "@mdi/js";
import {
  consumePackage,
  discardPackage,
  editPackage,
  errorCode,
  movePackage,
  openPackage,
  setProductPhoto,
  undoEvent,
} from "../api";
import "../components/sheet";
import { photoThumb, showDatePicker } from "../components/parts";
import { toast } from "../components/toast";
import {
  addDays,
  addMonths,
  expirySentence,
  formatDate,
  formatNumber,
  isPieces,
  locationName,
  locationPhrase,
  pastDayText,
  quantityText,
  toIsoDate,
  today,
  userName,
} from "../format";
import { groupPackages, type PackageGroup } from "../group";
import { define, haptic, icon, iconButton } from "../ha";
import { labelIcons } from "../labels";
import { InventoryController } from "../store";
import { shared, tokens } from "../styles";
import type { HomeAssistant, Location, Package } from "../types";
import { LOCATIONS } from "../types";


export class KitchenPackageSheet extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @property({ type: Number, attribute: false }) warningDays?: number;

  @state() private open = false;
  private groupKey?: string;
  @state() private busy?: string;
  @state() private error?: string;
  @state() private savingPhoto = false;
  @state() private amount = "";

  @query("#date") private dateInput?: HTMLInputElement;

  private inventory = new InventoryController(this, () => this.hass);
  private last?: PackageGroup;
  /** The package the last action changed; the sheet follows it to its new group. */
  private follow?: string;

  show(group: PackageGroup) {
    this.groupKey = group.key;
    this.follow = undefined;
    this.last = group;
    this.error = undefined;
    this.amount = "";
    this.open = true;
  }

  private get group(): PackageGroup | undefined {
    if (!this.groupKey) return undefined;
    const { packages, products } = this.inventory.state;
    const ids = new Set(this.last?.packages.map((p) => p.id));
    const groups = groupPackages(packages, products, this.warningDays);
    // Follow the changed package if it left the group (moved, opened, new
    // date), else stay on the group, else find any of its packages.
    const followed = this.follow
      ? groups.find((g) => g.packages.some((p) => p.id === this.follow))
      : undefined;
    const found =
      followed ??
      groups.find((g) => g.key === this.groupKey) ??
      groups.find((g) => g.packages.some((p) => ids.has(p.id)));
    if (found) {
      this.groupKey = found.key;
      this.last = found;
    }
    return found;
  }

  /** Ask the panel to open the product's sheet, for fixing what a lookup got wrong. */
  private editProduct(productId: string) {
    this.open = false;
    this.dispatchEvent(
      new CustomEvent("kitchen-edit-product", { detail: { productId }, bubbles: true, composed: true }),
    );
  }

  private async onPhoto(photo: string) {
    const product = this.group?.product;
    if (!product || !this.hass || this.savingPhoto) return;
    this.savingPhoto = true;
    this.error = undefined;
    try {
      await setProductPhoto(this.hass, product.id, photo);
      haptic("success");
      toast({ message: `Saved the photo of ${product.name}` });
    } catch {
      this.error = "Couldn't save the photo. Try again.";
    } finally {
      this.savingPhoto = false;
    }
  }

  private async act(
    name: string,
    run: (pkg: Package) => Promise<{ event_id: string }>,
    message: string,
  ) {
    const pkg = this.group?.packages[0];
    if (!pkg || !this.hass || this.busy) return;
    this.busy = name;
    this.error = undefined;
    this.follow = pkg.id;
    const hass = this.hass;
    try {
      const { event_id } = await run(pkg);
      haptic("success");
      toast({
        message,
        action: {
          text: "Undo",
          run: () =>
            undoEvent(hass, event_id).catch((err) =>
              toast({
                message:
                  errorCode(err) === "undo_conflict"
                    ? "Can't undo: it changed since"
                    : "Couldn't undo. Try again.",
              }),
            ),
        },
      });
    } catch (err) {
      haptic("failure");
      this.error =
        errorCode(err) === "not_found"
          ? "This package is gone. Someone else may have used it."
          : "That didn't work. Check the connection and try again.";
    } finally {
      this.busy = undefined;
    }
  }

  private name() {
    return this.group?.product?.name ?? "it";
  }

  private useUp = () =>
    this.act("use", (p) => consumePackage(this.hass!, p.id), `Used up ${this.name()}`);

  private useSome(amount: number) {
    const unit = this.group?.product?.unit ?? "pcs";
    return this.act(
      "some",
      (p) => consumePackage(this.hass!, p.id, amount),
      `Used ${formatNumber(this.hass, amount)} ${unit} of ${this.name()}`,
    );
  }

  private discard = () =>
    this.act("discard", (p) => discardPackage(this.hass!, p.id), `Threw away ${this.name()}`);

  private move(location: Location) {
    if (this.group?.location === location) return;
    return this.act(
      "move",
      (p) => movePackage(this.hass!, p.id, location),
      `Moved ${this.name()} to ${locationPhrase(location)}`,
    );
  }

  private markOpened = () =>
    this.act("open", (p) => openPackage(this.hass!, p.id), `Marked ${this.name()} as opened`);

  private setExpiry(expires: string | null) {
    if (this.group?.expires === expires) return;
    return this.act(
      "date",
      (p) => editPackage(this.hass!, p.id, { expires }),
      expires
        ? `${this.name()} now expires ${formatDate(this.hass, expires)}`
        : `Removed the date from ${this.name()}`,
    );
  }

  private setQuantity(quantity: number) {
    if (quantity <= 0) return;
    return this.act(
      "quantity",
      (p) => editPackage(this.hass!, p.id, { quantity }),
      `${this.name()}: ${quantityText(this.hass, this.group?.product, quantity) || "1 pcs"} left`,
    );
  }

  /** Keyboard and screen readers reach the date through the chip button. */
  private openDatePicker() {
    const input = this.dateInput;
    if (!input) return;
    input.value = this.group?.expires ?? toIsoDate(today());
    showDatePicker(input);
  }

  /** Apply a picked date once, whether iOS reports it as change or on blur. */
  private onDatePicked(ev: Event) {
    const value = (ev.target as HTMLInputElement).value;
    if (value && value !== this.group?.expires) this.setExpiry(value);
  }

  protected override render() {
    const group = this.open ? this.group : undefined;
    // While the sheet closes after the last package went, keep showing it.
    const shown = group ?? this.last;
    return html`<kc-sheet
      .open=${this.open && Boolean(group)}
      .heading=${shown?.product?.name ?? ""}
      @closed=${() => {
        this.open = false;
        this.groupKey = undefined;
        this.last = undefined;
      }}
    >
      <span slot="heading-end">${labelIcons(shown?.product)}</span>
      ${shown ? this.renderBody(shown) : nothing}
    </kc-sheet>`;
  }

  private renderBody(group: PackageGroup) {
    const hass = this.hass;
    const product = group.product;
    const pkg = group.packages[0];
    const count = group.packages.length;
    const pieces = isPieces(product);
    const base = today();
    const addedBy = userName(hass, pkg.added_by);
    const quantity = quantityText(hass, product, pkg.quantity);
    const meta = [
      locationName[group.location],
      count > 1 ? `${count} packages` : undefined,
      quantity || undefined,
    ]
      .filter(Boolean)
      .join(", ");

    return html`
      <div class="summary">
        ${photoThumb(product, 56, (photo) => this.onPhoto(photo), this.savingPhoto)}
        <div>
          <p class="status status-${group.status}">${expirySentence(hass, group.expires)}</p>
          <p class="meta">${meta}</p>
        </div>
      </div>
      ${count > 1
        ? html`<p class="hint">Actions apply to one package at a time.</p>`
        : nothing}

      <div class="main-actions">
        <button type="button" class="btn filled big" ?disabled=${Boolean(this.busy)} @click=${this.useUp}>
          ${icon(mdiCheck)} Used up
        </button>
        ${pieces && pkg.quantity > 1
          ? html`<button
              type="button"
              class="btn tonal big"
              ?disabled=${Boolean(this.busy)}
              @click=${() => this.useSome(1)}
            >
              ${icon(mdiMinus)} Use one
            </button>`
          : nothing}
        <button type="button" class="btn outlined big danger" ?disabled=${Boolean(this.busy)} @click=${this.discard}>
          ${icon(mdiDeleteOutline)} Thrown away
        </button>
      </div>
      ${!pieces
        ? html`<form
            class="use-some"
            @submit=${(ev: Event) => {
              ev.preventDefault();
              const value = Number(this.amount.replace(",", "."));
              if (value > 0) this.useSome(value).then(() => (this.amount = ""));
            }}
          >
            <div class="field">
              <label for="amount">Use some (${product?.unit})</label>
              <input
                id="amount"
                class="input"
                inputmode="decimal"
                enterkeyhint="done"
                autocomplete="off"
                placeholder=${formatNumber(hass, Math.round(pkg.quantity / 2))}
                .value=${this.amount}
                @input=${(ev: Event) => (this.amount = (ev.target as HTMLInputElement).value)}
              />
            </div>
            <button type="submit" class="btn neutral" ?disabled=${!(Number(this.amount.replace(",", ".")) > 0)}>
              Use
            </button>
          </form>`
        : nothing}
      ${this.error
        ? html`<p class="notice error" role="alert">${icon(mdiAlertCircleOutline)} ${this.error}</p>`
        : nothing}

      <section>
        ${group.opened ? html`<h3>Opened</h3>` : nothing}
        ${group.opened
          ? html`<p class="value">
              ${icon(mdiPackageVariant)}
              ${pastDayText(hass, group.opened).replace(/^./, (c) => c.toUpperCase())}
            </p>`
          : html`<button type="button" class="btn neutral" ?disabled=${Boolean(this.busy)} @click=${this.markOpened}>
              ${icon(mdiPackageVariant)} Mark as opened
            </button>`}
      </section>

      <section>
        <h3 id="where">Where</h3>
        <div class="chips" role="radiogroup" aria-labelledby="where">
          ${LOCATIONS.map(
            (l) =>
              html`<button
                type="button"
                class="chip"
                role="radio"
                aria-checked=${group.location === l ? "true" : "false"}
                @click=${() => this.move(l)}
              >
                ${locationName[l]}
              </button>`,
          )}
        </div>
      </section>

      <section>
        <h3 id="date-label">Change date</h3>
        <div class="chips" role="group" aria-labelledby="date-label">
          <button type="button" class="chip" @click=${() => this.setExpiry(toIsoDate(addDays(base, 3)))}>3 days</button>
          <button type="button" class="chip" @click=${() => this.setExpiry(toIsoDate(addDays(base, 7)))}>1 week</button>
          <button type="button" class="chip" @click=${() => this.setExpiry(toIsoDate(addMonths(base, 1)))}>1 month</button>
          <span class="date-chip">
            <button type="button" class="chip" @click=${this.openDatePicker}>Pick date</button>
            <input
              id="date"
              type="date"
              tabindex="-1"
              aria-hidden="true"
              .value=${this.group?.expires ?? toIsoDate(today())}
              @click=${(ev: Event) => showDatePicker(ev.currentTarget as HTMLInputElement)}
              @change=${this.onDatePicked}
              @blur=${this.onDatePicked}
            />
          </span>
          ${group.expires
            ? html`<button type="button" class="chip" @click=${() => this.setExpiry(null)}>No date</button>`
            : nothing}
        </div>
      </section>

      <section>
        <h3 id="qty-label">${pieces && group.packages.length > 1 ? "Pieces in this package" : "Amount left"}</h3>
        ${pieces
          ? html`<div class="stepper" role="group" aria-labelledby="qty-label">
              ${iconButton(mdiMinus, "One less", () => this.setQuantity(pkg.quantity - 1), "", pkg.quantity <= 1)}
              <output aria-live="polite">${formatNumber(hass, pkg.quantity)}</output>
              ${iconButton(mdiPlus, "One more", () => this.setQuantity(pkg.quantity + 1))}
            </div>`
          : html`<p class="value">${quantity}</p>`}
      </section>

      ${product
        ? html`<button type="button" class="btn neutral edit-product" @click=${() => this.editProduct(product.id)}>
            Edit product details
          </button>`
        : nothing}

      <p class="provenance">
        Added ${addedBy ? `by ${addedBy} ` : ""}${pastDayText(hass, pkg.added_at.slice(0, 10))}${product?.barcode
          ? html`<br />Barcode <span class="mono">${product.barcode}</span>`
          : nothing}${product?.image_origin
          ? html`<br /><a href=${product.image_origin} target="_blank" rel="noreferrer"
                >Photo from Open Food Facts, licensed CC BY-SA 3.0</a
              >`
          : nothing}
      </p>
    `;
  }

  static override styles = [
    tokens,
    shared,
    css`
      :host {
        display: contents;
      }
      .summary {
        display: flex;
        gap: var(--kc-space-4);
        align-items: center;
      }
      .summary p {
        margin: 0;
      }
      .status {
        font-size: var(--kc-font-l);
        font-weight: var(--kc-weight-medium);
        line-height: 1.35;
      }
      .status-ok,
      .status-none {
        color: var(--kc-text);
      }
      .meta {
        margin-top: 2px !important;
        font-size: var(--kc-font-m);
        color: var(--kc-text-2);
      }
      .hint {
        margin: var(--kc-space-3) 0 0;
        font-size: var(--kc-font-s);
        color: var(--kc-text-2);
      }
      .main-actions {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: var(--kc-space-2);
        margin-top: var(--kc-space-5);
      }
      .main-actions .btn {
        padding: 0 var(--kc-space-3);
        white-space: nowrap;
      }
      .main-actions .btn:first-child:nth-last-child(3) {
        grid-column: 1 / -1;
      }
      .use-some {
        display: flex;
        align-items: flex-end;
        gap: var(--kc-space-2);
        margin-top: var(--kc-space-4);
      }
      .use-some .field {
        flex: 1;
      }
      .use-some .btn {
        min-height: 48px;
      }
      .notice {
        margin: var(--kc-space-4) 0 0;
      }
      section {
        margin-top: var(--kc-space-6);
      }
      h3 {
        margin: 0 0 var(--kc-space-2);
        font-size: var(--kc-font-s);
        font-weight: var(--kc-weight-medium);
        color: var(--kc-text-2);
      }
      .value {
        display: flex;
        align-items: center;
        gap: var(--kc-space-2);
        margin: 0;
        min-height: 40px;
        font-size: var(--kc-font-m);
        --mdc-icon-size: 20px;
      }
      .value > :first-child {
        color: var(--kc-text-2);
      }
      .stepper {
        display: inline-flex;
        align-items: center;
        gap: var(--kc-space-1);
        border: 1px solid var(--kc-outline);
        border-radius: var(--kc-radius-pill);
      }
      .stepper output {
        min-width: 3ch;
        text-align: center;
        font-size: var(--kc-font-l);
        font-weight: var(--kc-weight-medium);
        font-variant-numeric: tabular-nums;
      }
      .date-chip {
        position: relative;
        display: inline-flex;
      }
      .date-chip input {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        margin: 0;
        opacity: 0;
        border: none;
        padding: 0;
        /* 16px stops iOS from zooming when the picker opens. */
        font-size: 16px;
        cursor: pointer;
        -webkit-appearance: none;
        appearance: none;
      }
      .edit-product {
        margin-top: var(--kc-space-6);
      }
      .provenance {
        margin: var(--kc-space-6) 0 0;
        padding-top: var(--kc-space-4);
        border-top: 1px solid var(--kc-divider);
        font-size: var(--kc-font-s);
        line-height: 1.6;
        color: var(--kc-text-2);
        user-select: text;
      }
      .provenance a {
        color: inherit;
      }
      .mono {
        font-family: var(--ha-font-family-code, ui-monospace, monospace);
        font-variant-numeric: tabular-nums;
      }
    `,
  ];
}

define("kitchen-package-sheet", KitchenPackageSheet);

declare global {
  interface HTMLElementTagNameMap {
    "kitchen-package-sheet": KitchenPackageSheet;
  }
}
