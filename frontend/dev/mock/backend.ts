// An in-memory Kitchen backend that answers the WebSocket commands in
// docs/api.md the way model.py does: shelf-life learning, history, undo.
import type {
  HistoryEvent,
  Inventory,
  Location,
  Package,
  Product,
} from "../../src/types";
import { SUGGESTIONS, seed } from "./data";

class WsError extends Error {
  constructor(
    public code: string,
    message: string,
  ) {
    super(message);
  }
}

const LOCATIONS: Location[] = ["fridge", "freezer", "pantry"];

const newId = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join("");

const todayIso = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const daysBetween = (from: string, to: string) =>
  Math.round((Date.parse(to) - Date.parse(from)) / 86_400_000);

const addDaysIso = (iso: string, days: number) => {
  const d = new Date(Date.parse(iso) + days * 86_400_000);
  return d.toISOString().slice(0, 10);
};

const sortPackages = (a: Package, b: Package) => {
  if (a.expires === b.expires) return a.added_at.localeCompare(b.added_at);
  if (a.expires === null) return 1;
  if (b.expires === null) return -1;
  return a.expires.localeCompare(b.expires);
};

export interface BackendOptions {
  empty?: boolean;
  ai?: boolean;
  latency?: number;
}

export class MockBackend {
  products = new Map<string, Product>();
  packages = new Map<string, Package>();
  /** Oldest first, like model.py. */
  history: HistoryEvent[] = [];
  private subscribers = new Set<(inv: Inventory) => void>();

  constructor(
    private userId: string,
    private options: BackendOptions = {},
  ) {
    if (!options.empty) {
      const data = seed();
      data.products.forEach((p) => this.products.set(p.id, p));
      data.packages.forEach((p) => this.packages.set(p.id, p));
      this.history = [...data.history].reverse();
    }
  }

  inventory(): Inventory {
    return {
      products: [...this.products.values()].map((p) => structuredClone(p)),
      packages: [...this.packages.values()].sort(sortPackages).map((p) => ({ ...p })),
    };
  }

  subscribe(cb: (inv: Inventory) => void) {
    this.subscribers.add(cb);
    setTimeout(() => cb(this.inventory()), this.options.latency ?? 120);
    return () => this.subscribers.delete(cb);
  }

  private changed() {
    const inv = this.inventory();
    this.subscribers.forEach((cb) => cb(inv));
  }

  private record(type: HistoryEvent["type"], pkg: Package, before: Package | null, after: Package | null) {
    const event: HistoryEvent = {
      id: newId(),
      type,
      package_id: pkg.id,
      product_id: pkg.product_id,
      before: before ? { ...before } : null,
      after: after ? { ...after } : null,
      user_id: this.userId,
      at: new Date().toISOString(),
      undone: false,
    };
    this.history.push(event);
    return event;
  }

  private pkg(id: unknown) {
    const p = this.packages.get(String(id));
    if (!p) throw new WsError("not_found", "No such package");
    return p;
  }

  private product(id: unknown) {
    const p = this.products.get(String(id));
    if (!p) throw new WsError("not_found", "No such product");
    return p;
  }

  private location(value: unknown): Location {
    if (!LOCATIONS.includes(value as Location)) throw new WsError("invalid", "Unknown location");
    return value as Location;
  }

  async handle(msg: Record<string, any>): Promise<unknown> {
    await new Promise((r) => setTimeout(r, this.options.latency ?? 120));
    const result = this.run(msg);
    return structuredClone(result);
  }

  private run(msg: Record<string, any>): unknown {
    switch (msg.type) {
      case "kitchen/inventory":
        return this.inventory();

      case "kitchen/history": {
        const limit = msg.limit ?? 50;
        const newest = [...this.history].reverse();
        let start = 0;
        if (msg.before) {
          const i = newest.findIndex((e) => e.id === msg.before);
          if (i === -1) throw new WsError("not_found", "No such event");
          start = i + 1;
        }
        return { events: newest.slice(start, start + limit) };
      }

      case "kitchen/lookup": {
        const code = String(msg.barcode);
        const product = [...this.products.values()].find((p) => p.barcode === code);
        if (product) return { product, suggestion: null, source: "kitchen" };
        const suggestion = SUGGESTIONS[code];
        if (suggestion) return { product: null, suggestion, source: "open_food_facts" };
        return { product: null, suggestion: null, source: "none" };
      }

      case "kitchen/suggest_expiry": {
        if (!msg.product_id) {
          // A first scan: a rough category default, like the backend's table.
          const days = msg.category ? 30 : undefined;
          if (days === undefined) return { expires: null, shelf_life_days: null, basis: "none" };
          return { expires: addDaysIso(todayIso(), days), shelf_life_days: days, basis: "category" };
        }
        const product = this.product(msg.product_id);
        const days = product.shelf_life_days[this.location(msg.location)];
        if (days === undefined) return { expires: null, shelf_life_days: null, basis: "none" };
        return { expires: addDaysIso(todayIso(), days), shelf_life_days: days, basis: "learned" };
      }

      case "kitchen/add": {
        let product: Product;
        if (msg.product_id) {
          product = this.product(msg.product_id);
        } else if (msg.product?.name) {
          const existing = msg.product.barcode
            ? [...this.products.values()].find((p) => p.barcode === msg.product.barcode)
            : undefined;
          product = existing ?? {
            id: newId(),
            name: msg.product.name,
            barcode: msg.product.barcode ?? null,
            image_url: msg.product.image_url ?? null,
            category: msg.product.category ?? null,
            unit: msg.product.unit ?? "pcs",
            shelf_life_days: {},
            source: msg.product.barcode ? "open_food_facts" : "manual",
            labels: msg.product.labels ?? [],
          };
          this.products.set(product.id, product);
        } else {
          throw new WsError("invalid", "product_id or product is required");
        }
        const location = this.location(msg.location);
        const quantity = msg.quantity ?? product.package_quantity ?? 1;
        if (quantity <= 0) throw new WsError("invalid", "quantity must be positive");
        if (msg.quantity !== undefined) product.package_quantity = quantity === 1 ? null : quantity;
        const created: Package[] = [];
        for (let i = 0; i < (msg.count ?? 1); i++) {
          const pkg: Package = {
            id: newId(),
            product_id: product.id,
            location,
            quantity,
            expires: msg.expires ?? null,
            opened: msg.opened ?? null,
            added_by: this.userId,
            added_at: new Date().toISOString(),
          };
          this.packages.set(pkg.id, pkg);
          if (pkg.expires) {
            const days = daysBetween(todayIso(), pkg.expires);
            if (days >= 0) product.shelf_life_days[location] = days;
          }
          this.record("added", pkg, null, pkg);
          created.push(pkg);
        }
        this.changed();
        return { product, packages: created };
      }

      case "kitchen/update_product": {
        const product = this.product(msg.product_id);
        for (const key of ["name", "barcode", "image_url", "category", "unit", "package_quantity", "labels"] as const) {
          if (msg[key] !== undefined) (product as any)[key] = msg[key];
        }
        this.changed();
        return { product };
      }

      case "kitchen/delete_product": {
        const product = this.product(msg.product_id);
        if ([...this.packages.values()].some((p) => p.product_id === product.id)) {
          throw new WsError("in_stock", "Use up or throw away its packages first");
        }
        this.products.delete(product.id);
        this.changed();
        return {};
      }

      case "kitchen/set_photo": {
        // The real backend stores the file and serves it; a data URL does here.
        const product = this.product(msg.product_id);
        product.image_url = msg.image;
        product.image_origin = null;
        this.changed();
        return { product };
      }

      case "kitchen/consume": {
        const pkg = this.pkg(msg.package_id);
        const before = { ...pkg };
        const amount = msg.amount;
        if (amount !== undefined && amount <= 0) throw new WsError("invalid", "amount must be positive");
        let result: Package | null = null;
        let event;
        if (amount === undefined || amount >= pkg.quantity) {
          this.packages.delete(pkg.id);
          event = this.record("used", pkg, before, null);
        } else {
          pkg.quantity -= amount;
          result = { ...pkg };
          event = this.record("used", pkg, before, pkg);
        }
        this.changed();
        return { package: result, event_id: event.id };
      }

      case "kitchen/discard": {
        const pkg = this.pkg(msg.package_id);
        this.packages.delete(pkg.id);
        const event = this.record("discarded", pkg, pkg, null);
        this.changed();
        return { event_id: event.id };
      }

      case "kitchen/move": {
        const pkg = this.pkg(msg.package_id);
        const before = { ...pkg };
        pkg.location = this.location(msg.location);
        const event = this.record("moved", pkg, before, pkg);
        this.changed();
        return { package: pkg, event_id: event.id };
      }

      case "kitchen/open": {
        const pkg = this.pkg(msg.package_id);
        const before = { ...pkg };
        pkg.opened = msg.on ?? todayIso();
        const event = this.record("opened", pkg, before, pkg);
        this.changed();
        return { package: pkg, event_id: event.id };
      }

      case "kitchen/edit": {
        const pkg = this.pkg(msg.package_id);
        const before = { ...pkg };
        if (msg.quantity !== undefined && msg.quantity <= 0) throw new WsError("invalid", "quantity must be positive");
        if (msg.expires !== undefined) pkg.expires = msg.expires;
        if (msg.quantity !== undefined) pkg.quantity = msg.quantity;
        const event = this.record("edited", pkg, before, pkg);
        this.changed();
        return { package: pkg, event_id: event.id };
      }

      case "kitchen/undo": {
        const event = this.history.find((e) => e.id === msg.event_id);
        if (!event) throw new WsError("not_found", "No such event");
        if (event.undone) throw new WsError("undo_conflict", "Already undone");
        const current = this.packages.get(event.package_id) ?? null;
        if (JSON.stringify(current) !== JSON.stringify(event.after)) {
          throw new WsError("undo_conflict", "The package changed since");
        }
        event.undone = true;
        if (event.before === null) {
          this.packages.delete(event.package_id);
          this.changed();
          return { package: null };
        }
        this.packages.set(event.package_id, { ...event.before });
        this.changed();
        return { package: event.before };
      }

      case "kitchen/read_date": {
        if (!this.options.ai) throw new WsError("not_configured", "No AI is set up");
        // Like the backend: not_configured first, then the image check.
        if (!msg.image) throw new WsError("invalid", "image is empty or too large");
        return { expires: addDaysIso(todayIso(), 11), confidence: 0.62, source: "ai_task" };
      }

      default:
        throw new WsError("unknown_command", `Unknown command ${msg.type}`);
    }
  }
}

export { WsError };
