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
import { productPhoto } from "../photo";
import { InventoryController } from "../store";
import { shared, tokens } from "../styles";
import type { HomeAssistant, Product } from "../types";
import { LOCATIONS } from "../types";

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
  @state() private name = "";
  @state() private busy?: "name" | "photo" | "delete";
  @state() private confirmDelete = false;
  @state() private error?: string;

  private inventory = new InventoryController(this, () => this.hass);
  /** The product as last shown, so the sheet can close after a delete. */
  private last?: Product;

  show(productId: string) {
    const product = this.inventory.state.products.get(productId);
    this.productId = productId;
    this.name = product?.name ?? "";
    this.confirmDelete = false;
    this.error = undefined;
    this.open = true;
  }

  private get product() {
    return this.productId ? this.inventory.state.products.get(this.productId) : undefined;
  }

  private async saveName(ev: Event) {
    ev.preventDefault();
    const product = this.product;
    const name = this.name.trim();
    if (!product || !this.hass || this.busy || !name || name === product.name) return;
    this.busy = "name";
    this.error = undefined;
    try {
      await updateProduct(this.hass, product.id, { name });
      haptic("success");
      toast({ message: `Renamed to ${name}` });
    } catch {
      this.error = "Couldn't rename it. Try again.";
    } finally {
      this.busy = undefined;
    }
  }

  private async onPhoto(file: File) {
    const product = this.product;
    if (!product || !this.hass || this.busy) return;
    this.busy = "photo";
    this.error = undefined;
    try {
      await setProductPhoto(this.hass, product.id, await productPhoto(file));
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
        ${photoThumb(product, 56, (file) => this.onPhoto(file), this.busy === "photo")}
        <div>
          <p class="stock">${stock.length ? stock.join(", ") : "None in stock"}</p>
          ${product.image_url
            ? html`<button type="button" class="link" ?disabled=${Boolean(this.busy)} @click=${this.removePhoto}>
                Remove photo
              </button>`
            : html`<p class="meta">Tap the picture to add a photo.</p>`}
        </div>
      </div>

      <form class="rename" @submit=${this.saveName}>
        <label for="product-name" class="label">Name</label>
        <div class="rename-row">
          <input
            id="product-name"
            class="input"
            autocomplete="off"
            autocapitalize="sentences"
            enterkeyhint="done"
            .value=${this.name}
            @input=${(ev: Event) => (this.name = (ev.target as HTMLInputElement).value)}
          />
          <button
            type="submit"
            class="btn tonal"
            ?disabled=${Boolean(this.busy) || !this.name.trim() || this.name.trim() === product.name}
          >
            Save
          </button>
        </div>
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
        ${SOURCES[product.source] ?? "Added by hand"}${product.barcode
          ? html`<br />Barcode <span class="mono">${product.barcode}</span>`
          : nothing}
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
      .rename {
        margin-top: var(--kc-space-6);
      }
      .label {
        display: block;
        margin-bottom: var(--kc-space-2);
        font-size: var(--kc-font-s);
        color: var(--kc-text-2);
      }
      .rename-row {
        display: flex;
        gap: var(--kc-space-3);
      }
      .rename-row .input {
        flex: 1;
        min-width: 0;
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

