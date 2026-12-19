// One product from Kitchen's library: its photo, name and what Kitchen learned,
// and deleting it once nothing of it is in stock.
import { css, html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { mdiAlertCircleOutline, mdiDeleteOutline } from "@mdi/js";
import { deleteProduct, errorCode, setProductPhoto, updateProduct } from "../api";
import { photoThumb } from "../components/parts";
import "../components/sheet";
import { toast } from "../components/toast";
import { formatNumber, locationPhrase } from "../format";
import { define, haptic, icon } from "../ha";
import { cleanLabels, labelChips, labelIcons } from "../labels";
import { InventoryController } from "../store";
import { shared, tokens } from "../styles";
import type { HomeAssistant, Label, Product } from "../types";
import { LOCATIONS } from "../types";

const CATEGORIES: [string, string][] = [
  ["dairy", "Dairy"],
  ["cheese", "Cheese"],
  ["meat", "Meat"],
  ["fish", "Fish"],
  ["eggs", "Eggs"],
  ["vegetables", "Vegetables"],
  ["fruit", "Fruit"],
  ["bread", "Bread"],
  ["leftovers", "Leftovers"],
  ["ready_meals", "Ready meals"],
  ["drinks", "Drinks"],
  ["frozen", "Frozen food"],
  ["sweets", "Sweets"],
  ["sauces", "Sauces"],
  ["pantry", "Pantry staples"],
];

const UNITS: [string, string][] = [
  ["pcs", "Pieces"],
  ["g", "Grams"],
  ["kg", "Kilograms"],
  ["ml", "Millilitres"],
  ["l", "Litres"],
];

interface Details {
  name: string;
  barcode: string;
  category: string;
  unit: string;
  packageQuantity: string;
  labels: Label[];
}

const detailsOf = (product?: Product): Details => ({
  name: product?.name ?? "",
  barcode: product?.barcode ?? "",
  category: product?.category ?? "",
  unit: product?.unit ?? "pcs",
  packageQuantity: product?.package_quantity ? String(product.package_quantity) : "1",
  labels: cleanLabels(product?.labels),
});

const SOURCES: Record<string, string> = {
  open_food_facts: "Found in Open Food Facts",
  upcitemdb: "Found in UPCitemdb",
  ai: "Read by AI",
  manual: "Added by hand",
};

/** Who to credit for a copied image, from the URL Kitchen copied it from. */
const imageCredit = (origin: string) =>
  /openfoodfacts\.org$/.test(new URL(origin).hostname)
    ? "Photo from Open Food Facts, licensed CC BY-SA 3.0"
    : `Photo from ${new URL(origin).hostname}`;

export class KitchenProductSheet extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;

  @state() private open = false;
  @state() private productId?: string;
  @state() private details: Details = detailsOf();
  @state() private busy?: "details" | "photo" | "delete";
  @state() private confirmDelete = false;
  @state() private error?: string;

  private inventory = new InventoryController(this, () => this.hass);
  /** The product as last shown, so the sheet can close after a delete. */
  private last?: Product;

  show(productId: string) {
    const product = this.inventory.state.products.get(productId);
    this.productId = productId;
    this.details = detailsOf(product);
    this.confirmDelete = false;
    this.error = undefined;
    this.open = true;
  }

  private get product() {
    return this.productId ? this.inventory.state.products.get(this.productId) : undefined;
  }

  /** The fields that differ from the product, as update_product wants them. */
  private changes(product: Product) {
    const d = this.details;
    const quantity = Number(d.packageQuantity.replace(",", "."));
    const changes: Parameters<typeof updateProduct>[2] = {};
    if (d.name.trim() !== product.name) changes.name = d.name.trim();
    if ((d.barcode.trim() || null) !== product.barcode) changes.barcode = d.barcode.trim() || null;
    if ((d.category || null) !== product.category) changes.category = d.category || null;
    if (d.unit !== product.unit) changes.unit = d.unit;
    if (quantity > 0 && (quantity === 1 ? null : quantity) !== (product.package_quantity ?? null)) {
      changes.package_quantity = quantity === 1 ? null : quantity;
    }
    if (d.labels.join() !== cleanLabels(product.labels).join()) changes.labels = d.labels;
    return changes;
  }

  private async saveDetails(ev: Event) {
    ev.preventDefault();
    const product = this.product;
    if (!product || !this.hass || this.busy) return;
    if (!this.details.name.trim()) {
      this.error = "Give it a name first.";
      return;
    }
    const changes = this.changes(product);
    if (!Object.keys(changes).length) return;
    this.busy = "details";
    this.error = undefined;
    try {
      const { product: saved } = await updateProduct(this.hass, product.id, changes);
      this.details = detailsOf(saved);
      haptic("success");
      toast({ message: `Saved ${saved.name}` });
    } catch (err) {
      this.error =
        errorCode(err) === "invalid" && changes.barcode
          ? "Another product already has this barcode."
          : "Couldn't save the changes. Try again.";
    } finally {
      this.busy = undefined;
    }
  }

  private setDetail(key: keyof Details, ev: Event) {
    this.details = { ...this.details, [key]: (ev.target as HTMLInputElement | HTMLSelectElement).value };
  }

  private async onPhoto(photo: string) {
    const product = this.product;
    if (!product || !this.hass || this.busy) return;
    this.busy = "photo";
    this.error = undefined;
    try {
      await setProductPhoto(this.hass, product.id, photo);
      haptic("success");
      toast({ message: `Saved the photo of ${product.name}` });
    } catch {
      this.error = "Couldn't save the photo. Try again.";
    } finally {
      this.busy = undefined;
    }
  }

  private async removePhoto() {
    const product = this.product;
    if (!product || !this.hass || this.busy) return;
    this.busy = "photo";
    this.error = undefined;
    try {
      await updateProduct(this.hass, product.id, { image_url: null });
    } catch {
      this.error = "Couldn't remove the photo. Try again.";
    } finally {
      this.busy = undefined;
    }
  }

  private async delete() {
    const product = this.product;
    if (!product || !this.hass || this.busy) return;
    this.busy = "delete";
    this.error = undefined;
    try {
      this.last = product;
      await deleteProduct(this.hass, product.id);
      haptic("success");
      this.open = false;
      toast({ message: `Deleted ${product.name}` });
    } catch (err) {
      this.error =
        errorCode(err) === "in_stock"
          ? "Use up or throw away its packages first."
          : "Couldn't delete it. Try again.";
    } finally {
      this.busy = undefined;
      this.confirmDelete = false;
    }
  }

  protected override render() {
    const product = this.open ? this.product : undefined;
    const shown = product ?? this.last;
    return html`<kc-sheet
      .open=${this.open && Boolean(product)}
      .heading=${shown?.name ?? ""}
      @closed=${() => {
        this.open = false;
        this.productId = undefined;
        this.last = undefined;
      }}
    >
      <span slot="heading-end">${labelIcons(shown)}</span>
      ${shown ? this.renderBody(shown) : nothing}
    </kc-sheet>`;
  }

  private renderBody(product: Product) {
    const packages = this.inventory.state.packages.filter((p) => p.product_id === product.id);
    const learned = LOCATIONS.filter((l) => product.shelf_life_days[l] !== undefined);
    const stock = LOCATIONS.map((l) => [l, packages.filter((p) => p.location === l).length] as const)
      .filter(([, n]) => n > 0)
      .map(([l, n]) => `${n} in the ${l}`);

    return html`
      <div class="summary">
        ${photoThumb(product, 56, (photo) => this.onPhoto(photo), this.busy === "photo")}
        <div>
          <p class="stock">${stock.length ? stock.join(", ") : "None in stock"}</p>
          ${product.image_url
            ? html`<button type="button" class="link" ?disabled=${Boolean(this.busy)} @click=${this.removePhoto}>
                Remove photo
              </button>`
            : html`<p class="meta">Tap the picture to add a photo.</p>`}
        </div>
      </div>

      <form class="details" @submit=${this.saveDetails}>
        <div class="field">
          <label for="product-name" class="label">Name</label>
          <input
            id="product-name"
            class="input"
            autocomplete="off"
            autocapitalize="sentences"
            .value=${this.details.name}
            @input=${(ev: Event) => this.setDetail("name", ev)}
          />
        </div>
        <div class="field">
          <label for="product-barcode" class="label">Barcode</label>
          <input
            id="product-barcode"
            class="input mono"
            inputmode="numeric"
            autocomplete="off"
            .value=${this.details.barcode}
            @input=${(ev: Event) => this.setDetail("barcode", ev)}
          />
        </div>
        <div class="field-row">
          <div class="field">
            <label for="product-category" class="label">Kind of food</label>
            <select
              id="product-category"
              class="input"
              .value=${this.details.category}
              @change=${(ev: Event) => this.setDetail("category", ev)}
            >
              <option value="">Not set</option>
              ${CATEGORIES.map(
                ([value, label]) =>
                  html`<option value=${value} ?selected=${this.details.category === value}>${label}</option>`,
              )}
              ${this.details.category && !CATEGORIES.some(([v]) => v === this.details.category)
                ? html`<option value=${this.details.category} selected>${this.details.category}</option>`
                : nothing}
            </select>
          </div>
          <div class="field">
            <label for="product-unit" class="label">Counted in</label>
            <select
              id="product-unit"
              class="input"
              .value=${this.details.unit}
              @change=${(ev: Event) => this.setDetail("unit", ev)}
            >
              ${UNITS.map(
                ([value, label]) =>
                  html`<option value=${value} ?selected=${this.details.unit === value}>${label}</option>`,
              )}
            </select>
          </div>
        </div>
        <div class="field">
          <label for="product-quantity" class="label">
            ${this.details.unit === "pcs" ? "Pieces per package" : `Amount per package (${this.details.unit})`}
          </label>
          <input
            id="product-quantity"
            class="input"
            inputmode="decimal"
            autocomplete="off"
            .value=${this.details.packageQuantity}
            @input=${(ev: Event) => this.setDetail("packageQuantity", ev)}
          />
        </div>
        <fieldset>
          <legend class="label">Labels</legend>
          ${labelChips(this.details.labels, (labels) => (this.details = { ...this.details, labels }))}
        </fieldset>
        <button
          type="submit"
          class="btn tonal"
          ?disabled=${Boolean(this.busy) || !Object.keys(this.changes(product)).length}
        >
          Save changes
        </button>
      </form>

      ${this.error
        ? html`<p class="notice error" role="alert">${icon(mdiAlertCircleOutline)} ${this.error}</p>`
        : nothing}

      <section class="danger-zone">
        ${packages.length
          ? html`<p class="meta">To delete ${product.name}, use up or throw away what's in stock first.</p>`
          : this.confirmDelete
            ? html`<p class="meta">Delete ${product.name}, its photo and its history?</p>
                <div class="confirm-row">
                  <button type="button" class="btn neutral" @click=${() => (this.confirmDelete = false)}>
                    Keep it
                  </button>
                  <button type="button" class="btn danger" ?disabled=${Boolean(this.busy)} @click=${this.delete}>
                    ${icon(mdiDeleteOutline)} Delete
                  </button>
                </div>`
            : html`<button type="button" class="btn outlined danger-text" @click=${() => (this.confirmDelete = true)}>
                ${icon(mdiDeleteOutline)} Delete product
              </button>`}
      </section>

      <p class="provenance">
        ${SOURCES[product.source] ?? "Added by hand"}
        ${learned.map(
          (l) =>
            html`<br />Keeps about ${formatNumber(this.hass, product.shelf_life_days[l]!)} days in
              ${locationPhrase(l)}`,
        )}
        ${product.image_origin
          ? html`<br /><a href=${product.image_origin} target="_blank" rel="noreferrer"
                >${imageCredit(product.image_origin)}</a
              >`
          : nothing}
      </p>
    `;
  }

  static override styles = [
    tokens,
    shared,
    css`
      .summary {
        display: flex;
        gap: var(--kc-space-4);
        align-items: center;
      }
      .summary p {
        margin: 0;
      }
      .stock {
        font-size: var(--kc-font-m);
        color: var(--kc-text);
      }
      .meta {
        margin: 0;
        font-size: var(--kc-font-s);
        color: var(--kc-text-2);
      }
      .link {
        padding: 4px 0;
        border: none;
        background: none;
        color: var(--kc-primary);
        font: inherit;
        font-size: var(--kc-font-s);
        cursor: pointer;
      }
      .details {
        margin-top: var(--kc-space-6);
        display: grid;
        gap: var(--kc-space-4);
        justify-items: stretch;
      }
      .details > .btn {
        justify-self: start;
      }
      fieldset {
        margin: 0;
        padding: 0;
        border: none;
        min-width: 0;
      }
      legend {
        padding: 0;
        margin-bottom: var(--kc-space-2);
      }
      .field-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: var(--kc-space-3);
      }
      .field {
        min-width: 0;
      }
      .label {
        display: block;
        margin-bottom: var(--kc-space-2);
        font-size: var(--kc-font-s);
        color: var(--kc-text-2);
      }
      select.input {
        width: 100%;
      }
      .danger-zone {
        margin-top: var(--kc-space-6);
        display: grid;
        gap: var(--kc-space-3);
        justify-items: start;
      }
      .confirm-row {
        display: flex;
        gap: var(--kc-space-3);
      }
      .danger-text {
        color: var(--kc-expired);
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

define("kitchen-product-sheet", KitchenProductSheet);

declare global {
  interface HTMLElementTagNameMap {
    "kitchen-product-sheet": KitchenProductSheet;
  }
}

