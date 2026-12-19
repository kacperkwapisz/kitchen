// Scan, look up, confirm, add. Also scan-to-use. Used by the panel and by the
// scan card; renders inside its host so the host's theme applies.
import { css, html, LitElement, nothing, type PropertyValues } from "lit";
import { property, query, state } from "lit/decorators.js";
import { keyed } from "lit/directives/keyed.js";
import {
  mdiBarcodeScan,
  mdiCameraOutline,
  mdiCheckCircleOutline,
  mdiAlertCircleOutline,
  mdiKeyboardOutline,
  mdiMinus,
  mdiPencilOutline,
  mdiPlus,
} from "@mdi/js";
import {
  addPackages,
  canReadDates,
  consumePackage,
  errorCode,
  findAddEvents,
  lookupBarcode,
  readDate,
  setProductPhoto,
  suggestExpiry,
  undoEvent,
  updateProduct,
} from "../api";
import "../components/sheet";
import { jpegDataUrl } from "../photo";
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
  searchKey,
  toIsoDate,
  today,
} from "../format";
import { define, externalBus, haptic, icon, iconButton, spinner } from "../ha";
import { cleanLabels, labelChips } from "../labels";
import "../scanner/kc-scanner";
import { openNativeScanner, type NativeScanner } from "../scanner/native";
import { validBarcode } from "../scanner/kc-scanner";
import { InventoryController } from "../store";
import { shared, tokens } from "../styles";
import type {
  ExpirySuggestion,
  HomeAssistant,
  Label,
  Location,
  LookupResult,
  Product,
} from "../types";
import { LOCATIONS } from "../types";

export type FlowMode = "add" | "use";

type View = "scan" | "type" | "confirm";

type ExpiryChoice = "suggested" | "3d" | "1w" | "1m" | "picked" | "photo" | "none";

interface Draft {
  barcode?: string;
  lookup?: LookupResult;
  lookupFailed?: boolean;
  loading: boolean;
  productId?: string;
  originalName?: string;
  name: string;
  imageUrl?: string;
  /** A photo the user took, as a JPEG data URL; saved once the product exists. */
  ownPhoto?: string;
  category?: string;
  detail?: string;
  location: Location;
  count: number;
  /** Pieces in one package; shown once asked for, or when the product has a usual one. */
  pieces: number;
  showPieces: boolean;
  /** Labels such as gluten-free: the product's, or Open Food Facts' for a new one. */
  labels: Label[];
  choice: ExpiryChoice;
  picked?: string;
  photo?: { expires: string; confidence: number };
  photoMessage?: string;
  suggestion?: ExpirySuggestion;
}

interface Result {
  ok: boolean;
  text: string;
  undo?: () => Promise<void>;
}

const LAST_LOCATION = "kitchen-last-location";

const lastLocation = (): Location => {
  const saved = localStorage.getItem(LAST_LOCATION) as Location | null;
  return saved && LOCATIONS.includes(saved) ? saved : "fridge";
};


export class KitchenAddFlow extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;

  @state() private open = false;
  /** The sheet is on screen, including while it slides out. */
  @state() private visible = false;
  /** A view that replaces another in the open sheet fades in. */
  private swapped = false;
  @state() private mode: FlowMode = "add";
  @state() private view: View = "scan";
  @state() private draft?: Draft;
  @state() private typed = "";
  @state() private saving = false;
  @state() private error?: string;
  @state() private result?: Result;
  @state() private readDates = false;
  @state() private reading = false;

  @query("#date") private dateInput?: HTMLInputElement;
  @query("#photo") private photoInput?: HTMLInputElement;

  private inventory = new InventoryController(this, () => this.hass);
  private native?: NativeScanner;
  private defaultLocation?: Location;
  private busy = false;

  /** Start the flow: scan to add (default), scan to use, or add without a barcode. */
  start(options: { mode?: FlowMode; location?: Location; manual?: boolean } = {}) {
    this.mode = options.mode ?? "add";
    this.defaultLocation = options.location;
    this.result = undefined;
    this.error = undefined;
    if (this.hass) canReadDates(this.hass).then((ok) => (this.readDates = ok));
    if (options.manual) {
      this.startManual();
      return;
    }
    const bus = externalBus(this.hass);
    if (bus) {
      try {
        this.startNative(bus);
        return;
      } catch {
        // Fall back to the camera in the page.
      }
    }
    this.view = "scan";
    this.open = true;
  }

  private startNative(bus: NonNullable<ReturnType<typeof externalBus>>) {
    const add = this.mode === "add";
    this.native = openNativeScanner(
      bus,
      add
        ? {
            title: "Scan to add",
            // No alternative button: the app draws it over the camera square on
            // short screens. The panel header has Add without barcode.
            description: "Point the camera at the barcode on the package.",
          }
        : {
            title: "Scan to use",
            description: "Scan a package you used up. Kitchen takes the one that expires first.",
          },
      (code) => {
        if (add) {
          this.native?.close();
          this.native = undefined;
          this.open = true;
          this.onBarcode(code);
        } else {
          this.useBarcode(code).then((r) => this.native?.notify(r.text));
        }
      },
      (reason) => {
        this.native = undefined;
        if (reason === "alternative_options") this.startManual();
      },
    );
  }

  private startManual() {
    const wasOpen = this.open;
    this.draft = this.newDraft();
    this.view = "confirm";
    this.open = true;
    if (wasOpen) this.focusNow("#name");
  }

  private showTypeView = () => {
    this.view = "type";
    this.focusNow("#barcode");
  };

  /**
   * Render now and focus a field while still inside the tap, so iOS opens the
   * keyboard (it ignores focus() calls made later).
   */
  private focusNow(selector: string) {
    this.performUpdate();
    this.renderRoot.querySelector<HTMLElement>(selector)?.focus();
  }

  private newDraft(barcode?: string): Draft {
    return {
      barcode,
      loading: Boolean(barcode),
      name: "",
      location: this.defaultLocation ?? lastLocation(),
      count: 1,
      pieces: 1,
      showPieces: false,
      labels: [],
      choice: "none",
    };
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    this.native?.close();
    this.native = undefined;
  }

  private get products() {
    return this.inventory.state.products;
  }

  private productByBarcode(code: string): Product | undefined {
    for (const p of this.products.values()) if (p.barcode === code) return p;
    return undefined;
  }

  // Scanning

  private onBarcode(code: string) {
    if (this.mode === "use") {
      this.useBarcode(code);
      return;
    }
    this.view = "confirm";
    this.lookup(code);
  }

  private async lookup(code: string) {
    const draft = this.newDraft(code);
    this.draft = draft;
    this.error = undefined;
    try {
      // A product Kitchen knows needs no lookup, so it can't fail.
      const local = this.productByBarcode(code);
      const lookup: LookupResult = local
        ? { product: local, suggestion: null, source: "kitchen" }
        : await lookupBarcode(this.hass!, code);
      if (this.draft !== draft) return;
      const { product, suggestion } = lookup;
      const known = product ?? undefined;
      this.draft = {
        ...draft,
        loading: false,
        lookup,
        productId: known?.id,
        originalName: known?.name,
        pieces: known?.package_quantity ?? 1,
        showPieces: Boolean(known?.package_quantity && isPieces(known)),
        labels: cleanLabels(known ? known.labels : suggestion?.labels),
        name: known?.name ?? suggestion?.name ?? "",
        imageUrl: known?.image_url ?? suggestion?.image_url ?? undefined,
        category: known?.category ?? suggestion?.category ?? undefined,
        detail: [suggestion?.brand, suggestion?.quantity_text].filter(Boolean).join(", ") || undefined,
        location:
          this.defaultLocation ??
          this.usualLocation(known) ??
          (known ? undefined : suggestion?.location) ??
          draft.location,
      };
    } catch {
      if (this.draft !== draft) return;
      this.draft = { ...draft, loading: false, lookupFailed: true };
    }
    this.loadSuggestion();
  }

  private usualLocation(product?: Product): Location | undefined {
    if (!product) return undefined;
    const pkg = this.inventory.state.packages.find((p) => p.product_id === product.id);
    if (pkg) return pkg.location;
    const learned = LOCATIONS.filter((l) => product.shelf_life_days[l] !== undefined);
    return learned.length === 1 ? learned[0] : undefined;
  }

  private async loadSuggestion() {
    const draft = this.draft;
    if (!this.hass || !draft) return;
    const subject = draft.productId
      ? { productId: draft.productId }
      : draft.category
        ? { category: draft.category }
        : undefined;
    if (!subject) return;
    try {
      const suggestion = await suggestExpiry(this.hass, subject, draft.location);
      const now = this.draft;
      if (
        !now ||
        now.productId !== draft.productId ||
        now.category !== draft.category ||
        now.location !== draft.location
      )
        return;
      const keep = now.choice !== "none" && now.choice !== "suggested";
      this.draft = {
        ...now,
        suggestion,
        choice: keep ? now.choice : suggestion.expires ? "suggested" : "none",
      };
    } catch {
      // No suggestion; the one-tap choices still work.
    }
  }

  private async useBarcode(code: string): Promise<Result> {
    if (this.busy) return { ok: false, text: "" };
    this.busy = true;
    try {
      const product = this.productByBarcode(code);
      if (!product) {
        return this.showResult({ ok: false, text: "This barcode isn't in Kitchen yet" });
      }
      const pkg = this.inventory.state.packages.find((p) => p.product_id === product.id);
      if (!pkg) {
        return this.showResult({ ok: false, text: `No ${product.name} in stock` });
      }
      const amount = isPieces(product) && pkg.quantity > 1 ? 1 : undefined;
      const { event_id } = await consumePackage(this.hass!, pkg.id, amount);
      const text = amount
        ? `${product.name}: used one, ${formatNumber(this.hass, pkg.quantity - 1)} left`
        : `Used up ${product.name}`;
      const undo = this.undoAction([event_id]);
      if (!this.open) toast({ message: text, action: undo });
      return this.showResult({ ok: true, text, undo: undo.run });
    } catch {
      return this.showResult({ ok: false, text: "Couldn't use it. Try again." });
    } finally {
      this.busy = false;
    }
  }

  private showResult(result: Result) {
    this.result = result;
    if (!result.ok) haptic("warning");
    return result;
  }

  private undoAction(eventIds: string[] | (() => Promise<string[]>)) {
    return {
      text: "Undo",
      run: async () => {
        try {
          const ids = typeof eventIds === "function" ? await eventIds() : eventIds;
          for (const id of ids) await undoEvent(this.hass!, id);
          if (this.result?.undo) this.result = { ok: true, text: "Undone" };
        } catch (err) {
          toast({
            message:
              errorCode(err) === "undo_conflict"
                ? "Can't undo: it changed since"
                : "Couldn't undo. Try again.",
          });
        }
      },
    };
  }

  private submitTyped(ev: Event) {
    ev.preventDefault();
    const code = this.typed.replace(/\s/g, "");
    if (!code) return;
    if (this.mode === "use") {
      this.useBarcode(code);
      this.typed = "";
      return;
    }
    this.typed = "";
    this.view = "confirm";
    this.lookup(code);
  }

  // Confirming

  private patch(changes: Partial<Draft>) {
    this.draft = { ...this.draft!, ...changes };
  }

  /**
   * A typed name that matches a known product links the draft to it, so its
   * learned date, photo and usual amount show up before saving.
   */
  private onName(name: string) {
    const d = this.draft!;
    if (d.barcode) {
      this.patch({ name });
      return;
    }
    const key = searchKey(name.trim());
    const known = key
      ? [...this.products.values()].find((p) => searchKey(p.name) === key)
      : undefined;
    if (known?.id === d.productId) {
      this.patch({ name });
      return;
    }
    const suggested = d.choice === "suggested";
    this.draft = {
      ...d,
      name,
      productId: known?.id,
      originalName: undefined,
      imageUrl: known?.image_url ?? undefined,
      category: known?.category ?? undefined,
      pieces: known?.package_quantity ?? 1,
      showPieces: Boolean(known?.package_quantity && isPieces(known)),
      // Labels belong to the product, so they follow the match; ones set by hand stay.
      labels: known ? cleanLabels(known.labels) : d.productId ? [] : d.labels,
      location: (known && !this.defaultLocation && this.usualLocation(known)) || d.location,
      suggestion: undefined,
      choice: suggested ? "none" : d.choice,
    };
    if (known) this.loadSuggestion();
  }

  private setLocation(location: Location) {
    if (this.draft?.location === location) return;
    this.patch({ location });
    this.loadSuggestion();
  }

  private expires(): string | null {
    const d = this.draft!;
    const base = today();
    switch (d.choice) {
      case "suggested":
        return d.suggestion?.expires ?? null;
      case "3d":
        return toIsoDate(addDays(base, 3));
      case "1w":
        return toIsoDate(addDays(base, 7));
      case "1m":
        return toIsoDate(addMonths(base, 1));
      case "picked":
        return d.picked ?? null;
      case "photo":
        return d.photo?.expires ?? null;
      default:
        return null;
    }
  }

  /** Keyboard and screen readers reach the date through the chip button. */
  private openDatePicker() {
    const input = this.dateInput;
    if (!input) return;
    input.value = this.expires() ?? toIsoDate(today());
    showDatePicker(input);
  }

  /**
   * Touch and mouse land on the invisible date input over the chip. iOS opens its
   * date picker only for a tap on the input itself, so the input takes the tap;
   * desktop browsers need showPicker() to open it from anywhere on the field.
   */
  private onDateInputClick(ev: Event) {
    showDatePicker(ev.currentTarget as HTMLInputElement);
  }

  private onDatePicked(ev: Event) {
    const value = (ev.target as HTMLInputElement).value;
    if (value && value !== this.expires()) this.patch({ choice: "picked", picked: value });
  }

  private onProductPhoto(photo: string) {
    if (this.draft) this.patch({ ownPhoto: photo });
  }

  private async onPhoto(ev: Event) {
    const input = ev.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = "";
    if (!file || !this.hass) return;
    this.reading = true;
    this.patch({ photoMessage: undefined });
    try {
      const image = await jpegBase64(file);
      const result = await readDate(this.hass, image, this.draft?.name || undefined);
      if (result.expires) {
        this.patch({ choice: "photo", photo: { expires: result.expires, confidence: result.confidence } });
      } else {
        this.patch({ photoMessage: "No date found on the photo. Pick it instead." });
      }
    } catch (err) {
      const code = errorCode(err);
      if (code === "not_configured") this.readDates = false;
      this.patch({
        photoMessage:
          code === "read_failed"
            ? "The AI couldn't read the photo. Pick the date instead."
            : "Couldn't read the photo. Pick the date instead.",
      });
    } finally {
      this.reading = false;
    }
  }

  private async save(ev: Event) {
    ev.preventDefault();
    const d = this.draft;
    if (!d || !this.hass || this.saving) return;
    const name = d.name.trim();
    if (!name) {
      this.error = "Give it a name first.";
      return;
    }
    this.saving = true;
    this.error = undefined;
    try {
      let productId = d.productId;
      if (!productId && !d.barcode) {
        // Typed names reuse a product Kitchen already knows, so its dates are learned.
        const key = searchKey(name);
        productId = [...this.products.values()].find((p) => searchKey(p.name) === key)?.id;
      }
      if (productId) {
        const known = this.products.get(productId);
        const changes: Parameters<typeof updateProduct>[2] = {};
        if (d.originalName && name !== d.originalName) changes.name = name;
        if (known && d.labels.join() !== cleanLabels(known.labels).join()) changes.labels = d.labels;
        if (Object.keys(changes).length) await updateProduct(this.hass, productId, changes);
      }
      const { product, packages } = await addPackages(this.hass, {
        ...(productId
          ? { product_id: productId }
          : {
              product: {
                name,
                ...(d.barcode ? { barcode: d.barcode } : {}),
                ...(d.imageUrl ? { image_url: d.imageUrl } : {}),
                ...(d.category ? { category: d.category } : {}),
                ...(d.labels.length ? { labels: d.labels } : {}),
              },
            }),
        location: d.location,
        count: d.count,
        // Sent only when shown, so the product's usual amount applies otherwise.
        ...(d.showPieces ? { quantity: d.pieces } : {}),
        expires: this.expires(),
      });
      localStorage.setItem(LAST_LOCATION, d.location);
      let photoFailed = false;
      if (d.ownPhoto) {
        try {
          await setProductPhoto(this.hass, product.id, d.ownPhoto);
        } catch {
          photoFailed = true;
        }
      }
      haptic("success");
      const count = packages.length;
      const message =
        `Added ${count > 1 ? `${count} × ` : ""}${product.name} to ${locationPhrase(d.location)}` +
        (photoFailed ? ". The photo didn't save; add it from the package." : "");
      const hass = this.hass;
      const undo = this.undoAction(() => findAddEvents(hass, packages));
      if (d.barcode && !externalBus(this.hass)) {
        // Back to the camera for the next package: unpacking groceries is a batch job.
        this.result = { ok: true, text: message, undo: undo.run };
        this.draft = undefined;
        this.view = "scan";
      } else {
        toast({ message, action: undo });
        this.close();
        if (d.barcode) this.start({ mode: "add", location: this.defaultLocation });
      }
    } catch (err) {
      this.error =
        errorCode(err) === "invalid" || errorCode(err) === "invalid_format"
          ? "Kitchen didn't accept this. Check the name and date."
          : "Couldn't add it. Check the connection and try again.";
    } finally {
      this.saving = false;
    }
  }

  close() {
    this.open = false;
  }

  private onClosed() {
    this.open = false;
    this.visible = false;
    this.draft = undefined;
    this.result = undefined;
    this.typed = "";
  }

  // Rendering

  private get heading() {
    if (this.view === "confirm") return this.draft?.barcode ? "Add food" : "Add without barcode";
    if (this.view === "type") return "Type the barcode";
    return this.mode === "use" ? "Scan to use" : "Scan to add";
  }

  protected override willUpdate(changed: PropertyValues) {
    // The first view rides in with the sheet; later ones fade in over the last.
    if (!this.visible) this.swapped = false;
    else if (changed.has("view")) this.swapped = true;
    if (this.open) this.visible = true;
  }

  protected override render() {
    // The content stays while the sheet slides out, so it leaves whole.
    return html`<kc-sheet .open=${this.open} .heading=${this.heading} @closed=${this.onClosed}>
      ${this.visible
        ? this.view === "confirm"
          ? this.renderConfirm()
          : this.view === "type"
            ? this.renderType()
            : this.renderScan()
        : nothing}
    </kc-sheet>`;
  }

  private renderResult() {
    if (!this.result) {
      return html`<p class="result muted" role="status">
        ${this.mode === "use"
          ? "Kitchen uses the package that expires first."
          : "Scan packages one after another."}
      </p>`;
    }
    const undo = this.result.undo;
    return keyed(
      this.result,
      html`<p class="result enter ${this.result.ok ? "" : "warn"}" role="status">
      ${icon(this.result.ok ? mdiCheckCircleOutline : mdiAlertCircleOutline)}
      <span class="result-text">${this.result.text}</span>
      ${undo
        ? html`<button type="button" class="btn undo" @click=${undo}>Undo</button>`
        : nothing}
    </p>`,
    );
  }

  private renderScan() {
    return html`
      <kc-scanner
        class=${this.swapped ? "enter" : ""}
        .active=${this.open && this.view === "scan"}
        @barcode=${(ev: CustomEvent<{ value: string }>) => this.onBarcode(ev.detail.value)}
      ></kc-scanner>
      ${this.renderResult()}
      <div class="alt-actions">
        <button type="button" class="btn neutral" @click=${this.showTypeView}>
          ${icon(mdiKeyboardOutline)} Type barcode
        </button>
        ${this.mode === "add"
          ? html`<button type="button" class="btn neutral" @click=${() => this.startManual()}>
              ${icon(mdiPencilOutline)} No barcode
            </button>`
          : nothing}
      </div>
    `;
  }

  private renderType() {
    const valid = validBarcode(this.typed.replace(/\s/g, ""));
    return html`<form class="type ${this.swapped ? "enter" : ""}" @submit=${this.submitTyped}>
      <div class="field">
        <label for="barcode">Barcode</label>
        <input
          id="barcode"
          class="input"
          inputmode="numeric"
          autocomplete="off"
          enterkeyhint=${this.mode === "use" ? "done" : "search"}
          placeholder="Digits under the barcode"
          .value=${this.typed}
          @input=${(ev: Event) => (this.typed = (ev.target as HTMLInputElement).value)}
        />
      </div>
      ${this.mode === "use" ? this.renderResult() : nothing}
      <div class="row-actions">
        <button type="button" class="btn neutral" @click=${() => (this.view = "scan")}>
          ${icon(mdiBarcodeScan)} Use camera
        </button>
        <button type="submit" class="btn filled" ?disabled=${!valid}>
          ${this.mode === "use" ? "Use it" : "Look up"}
        </button>
      </div>
    </form>`;
  }

  private renderConfirm() {
    const d = this.draft;
    if (!d) return nothing;
    const hass = this.hass;
    const expires = this.expires();
    const source = d.lookup?.source;
    const inStock = d.productId
      ? this.inventory.state.packages.filter((p) => p.product_id === d.productId)
      : [];
    const sourceText =
      source === "kitchen"
        ? inStock.length
          ? `${inStock.length} in stock`
          : "None in stock"
        : source === "open_food_facts"
          ? "From Open Food Facts"
          : source === "upcitemdb"
            ? "From UPCitemdb"
            : undefined;
    const base = today();
    const quick: [ExpiryChoice, string, string][] = [
      ["3d", "3 days", toIsoDate(addDays(base, 3))],
      ["1w", "1 week", toIsoDate(addDays(base, 7))],
      ["1m", "1 month", toIsoDate(addMonths(base, 1))],
    ];
    const suggested = d.suggestion?.expires;
    const basisText =
      d.choice === "suggested" && d.suggestion?.basis === "learned"
        ? "From the last time you added it"
        : d.choice === "suggested" && d.suggestion?.basis === "category"
          ? "Usual for this kind of food"
          : d.choice === "photo" && d.photo
            ? d.photo.confidence < 0.7
              ? "Read from the photo. Check it against the package."
              : "Read from the photo"
            : undefined;
    const productForThumb = {
      name: d.name,
      image_url: d.ownPhoto ?? d.imageUrl ?? null,
      category: d.category ?? null,
    } as Product;

    return html`${d.barcode
        ? html`<button
            slot="header-actions"
            type="button"
            class="btn header-btn"
            @click=${() => {
              this.draft = undefined;
              this.view = "scan";
            }}
          >
            ${icon(mdiBarcodeScan)} Scan again
          </button>`
        : nothing}
      <form id="confirm" class=${this.swapped ? "enter" : ""} @submit=${this.save}>
        <div class="product">
          ${d.loading
            ? html`<div class="thumb big kc-skeleton"></div>`
            : photoThumb(productForThumb, 64, (photo) => this.onProductPhoto(photo))}
          <div class="product-text">
            <div class="field">
              <label for="name">Name</label>
              <input
                id="name"
                class="input"
                autocomplete="off"
                autocapitalize="sentences"
                enterkeyhint="done"
                list=${d.barcode ? nothing : "known-products"}
                placeholder=${d.loading ? "Looking it up…" : ""}
                .value=${d.name}
                ?disabled=${d.loading}
                @input=${(ev: Event) => this.onName((ev.target as HTMLInputElement).value)}
              />
              ${d.barcode
                ? nothing
                : html`<datalist id="known-products">
                    ${[...this.products.values()].map((p) => html`<option value=${p.name}></option>`)}
                  </datalist>`}
            </div>
            <p class="meta">
              ${d.loading
                ? html`<span class="skeleton-line kc-skeleton"></span>`
                : d.lookupFailed
                  ? html`Lookup failed. Type the name and tap the picture to add a photo.
                      <button type="button" class="link" @click=${() => d.barcode && this.lookup(d.barcode)}>
                        Try the lookup again
                      </button>`
                  : d.barcode && source === "none"
                    ? "Not found in the product databases. Type the name and tap the picture to add a photo."
                    : [d.detail, sourceText].filter(Boolean).join(". ")}
            </p>
          </div>
        </div>

        <fieldset>
          <legend class="label">Where</legend>
          <div class="chips" role="radiogroup" aria-label="Where">
            ${LOCATIONS.map(
              (l) =>
                html`<button
                  type="button"
                  class="chip"
                  role="radio"
                  aria-checked=${d.location === l ? "true" : "false"}
                  @click=${() => this.setLocation(l)}
                >
                  ${locationName[l]}
                </button>`,
            )}
          </div>
        </fieldset>

        <fieldset>
          <legend class="label">Packages</legend>
          <div class="stepper" role="group" aria-label="Packages">
            ${iconButton(mdiMinus, "One less", () => this.patch({ count: Math.max(1, d.count - 1) }), "", d.count <= 1)}
            <output aria-live="polite">${d.count}</output>
            ${iconButton(mdiPlus, "One more", () => this.patch({ count: Math.min(99, d.count + 1) }))}
          </div>
          ${d.showPieces || (d.productId && !isPieces(this.products.get(d.productId)))
            ? nothing
            : html`<button type="button" class="link" @click=${() => this.patch({ showPieces: true })}>
                Pieces per package
              </button>`}
        </fieldset>

        ${d.showPieces
          ? html`<fieldset>
              <legend class="label">Pieces per package</legend>
              <div class="stepper" role="group" aria-label="Pieces per package">
                ${iconButton(
                  mdiMinus,
                  "One piece less",
                  () => this.patch({ pieces: Math.max(1, d.pieces - 1) }),
                  "",
                  d.pieces <= 1,
                )}
                <output aria-live="polite">${d.pieces}</output>
                ${iconButton(mdiPlus, "One piece more", () => this.patch({ pieces: Math.min(999, d.pieces + 1) }))}
              </div>
            </fieldset>`
          : nothing}

        <fieldset>
          <legend class="label">Expires</legend>
          <div class="chips" role="radiogroup" aria-label="Expires">
            ${suggested
              ? html`<button
                  type="button"
                  class="chip"
                  role="radio"
                  aria-checked=${d.choice === "suggested" ? "true" : "false"}
                  @click=${() => this.patch({ choice: "suggested" })}
                >
                  ${formatDate(hass, suggested)}
                </button>`
              : nothing}
            ${quick.map(
              ([choice, label]) =>
                html`<button
                  type="button"
                  class="chip"
                  role="radio"
                  aria-checked=${d.choice === choice ? "true" : "false"}
                  @click=${() => this.patch({ choice })}
                >
                  ${label}
                </button>`,
            )}
            <span class="date-chip">
              <button
                type="button"
                class="chip"
                role="radio"
                aria-checked=${d.choice === "picked" || d.choice === "photo" ? "true" : "false"}
                @click=${this.openDatePicker}
              >
                ${(d.choice === "picked" || d.choice === "photo") && expires
                  ? formatDate(hass, expires)
                  : "Pick date"}
              </button>
              <input
                id="date"
                type="date"
                tabindex="-1"
                aria-hidden="true"
                .value=${expires ?? toIsoDate(today())}
                @click=${this.onDateInputClick}
                @change=${this.onDatePicked}
                @blur=${this.onDatePicked}
              />
            </span>
            <button
              type="button"
              class="chip"
              role="radio"
              aria-checked=${d.choice === "none" ? "true" : "false"}
              @click=${() => this.patch({ choice: "none" })}
            >
              No date
            </button>
          </div>
          ${expires || basisText
            ? html`<p class="expiry-summary">
                ${expires ? html`<span>${expirySentence(hass, expires)}</span>` : nothing}
                ${basisText ? html`<span class="basis">${basisText}</span>` : nothing}
              </p>`
            : nothing}
          ${this.readDates
            ? html`<button
                  type="button"
                  class="btn neutral photo-btn"
                  ?disabled=${this.reading}
                  @click=${() => this.photoInput?.click()}
                >
                  ${this.reading ? spinner("Reading the date") : icon(mdiCameraOutline)}
                  ${this.reading ? "Reading the date…" : "Read date from photo"}
                </button>
                <input
                  id="photo"
                  type="file"
                  accept="image/*"
                  capture="environment"
                  hidden
                  @change=${this.onPhoto}
                />
                ${d.photoMessage ? html`<p class="basis">${d.photoMessage}</p>` : nothing}`
            : nothing}
        </fieldset>

        <fieldset>
          <legend class="label">Labels</legend>
          ${labelChips(d.labels, (labels) => this.patch({ labels }))}
        </fieldset>
      </form>
      <div slot="footer" class="footer">
        ${this.error
          ? html`<p class="notice error" role="alert">${icon(mdiAlertCircleOutline)} ${this.error}</p>`
          : nothing}
        <button
          type="submit"
          form="confirm"
          class="btn filled big"
          ?disabled=${this.saving || d.loading || !d.name.trim()}
        >
          ${this.saving
            ? "Adding…"
            : `Add ${d.count > 1 ? `${d.count} ` : ""}to ${locationPhrase(d.location)}`}
        </button>
      </div>`;
  }

  static override styles = [
    tokens,
    shared,
    css`
      :host {
        display: contents;
      }
      .result {
        display: flex;
        align-items: center;
        gap: var(--kc-space-2);
        min-height: 44px;
        margin: var(--kc-space-2) 0 0;
        font-size: var(--kc-font-m);
        color: var(--kc-text);
        --mdc-icon-size: 20px;
      }
      .enter {
        animation: kc-appear var(--kc-duration-fast) ease-out;
      }
      .result > :first-child {
        color: var(--kc-primary);
      }
      .result.warn > :first-child {
        color: var(--kc-soon);
      }
      .result-text {
        flex: 1;
        min-width: 0;
      }
      .result .undo {
        min-height: 40px;
        /* The label lines up with the buttons' right edge; the padding still takes taps. */
        margin: -8px calc(-1 * var(--kc-space-4)) -8px 0;
      }
      .result.muted {
        color: var(--kc-text-2);
      }
      .alt-actions,
      .row-actions {
        display: flex;
        flex-wrap: wrap;
        gap: var(--kc-space-2);
        margin-top: var(--kc-space-2);
      }
      .alt-actions .btn {
        flex: 1;
      }
      .row-actions {
        justify-content: space-between;
        margin-top: var(--kc-space-4);
      }
      .type .field {
        margin-top: var(--kc-space-1);
      }

      form#confirm {
        display: flex;
        flex-direction: column;
        gap: var(--kc-space-5);
      }
      .header-btn {
        min-height: 40px;
        padding: 0 var(--kc-space-3);
      }
      .product {
        display: flex;
        gap: var(--kc-space-4);
        align-items: flex-start;
      }
      .product > .thumb,
      .product > .photo-pick {
        margin-top: 20px;
      }
      /* Show the whole package here: this is where people check the scan found the right one. */
      .product .thumb img {
        object-fit: contain;
      }
      /* Known names still come up while typing; Chrome's extra arrow only adds noise. */
      #name::-webkit-calendar-picker-indicator {
        display: none !important;
      }
      .thumb.big {
        width: 64px;
        height: 64px;
      }
      .product-text {
        flex: 1;
        min-width: 0;
      }
      .meta {
        margin: var(--kc-space-1) 0 0;
        min-height: 18px;
        font-size: var(--kc-font-s);
        line-height: 1.5;
        color: var(--kc-text-2);
      }
      .skeleton-line {
        display: inline-block;
        background: var(--kc-fill);
        width: 60%;
        height: 12px;
        border-radius: var(--kc-radius-s);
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
      .link {
        display: block;
        margin-top: var(--kc-space-2);
        padding: var(--kc-space-1) 0;
        border: none;
        background: none;
        color: var(--kc-primary);
        font: inherit;
        font-size: var(--kc-font-s);
        cursor: pointer;
      }
      .stepper {
        display: inline-flex;
        align-items: center;
        gap: var(--kc-space-1);
        border: 1px solid var(--kc-outline);
        border-radius: var(--kc-radius-pill);
      }
      .stepper output {
        min-width: 2ch;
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
      .expiry-summary {
        display: flex;
        flex-direction: column;
        gap: 2px;
        margin: var(--kc-space-3) 0 0;
        font-size: var(--kc-font-m);
      }
      .basis {
        margin: 0;
        font-size: var(--kc-font-s);
        color: var(--kc-text-2);
      }
      .photo-btn {
        margin-top: var(--kc-space-3);
      }
      .footer {
        display: flex;
        flex-direction: column;
        gap: var(--kc-space-3);
        width: 100%;
      }
      .footer .notice {
        margin: 0;
      }
      .footer .btn {
        width: 100%;
      }
    `,
  ];
}

/** A photo for reading its date, as base64 JPEG. */
const jpegBase64 = async (file: File): Promise<string> => {
  const url = await jpegDataUrl(file, 1600);
  return url.slice(url.indexOf(",") + 1);
};

define("kitchen-add-flow", KitchenAddFlow);

declare global {
  interface HTMLElementTagNameMap {
    "kitchen-add-flow": KitchenAddFlow;
  }
}
