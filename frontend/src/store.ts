// One live `kitchen/subscribe` per connection, shared by every panel and card
// on the page.
import type { ReactiveController, ReactiveControllerHost } from "lit";
import { errorCode, subscribeInventory } from "./api";
import type { HassConnection, HomeAssistant, Package, Product } from "./types";

export interface InventoryState {
  status: "loading" | "ready" | "error";
  /** The WebSocket error code when status is "error". */
  error?: string;
  products: Map<string, Product>;
  packages: Package[];
}

type Listener = (state: InventoryState) => void;

const sortPackages = (a: Package, b: Package) => {
  if (a.expires === b.expires) return a.added_at.localeCompare(b.added_at);
  if (a.expires === null) return 1;
  if (b.expires === null) return -1;
  return a.expires.localeCompare(b.expires);
};

class InventoryStore {
  state: InventoryState = { status: "loading", products: new Map(), packages: [] };

  private listeners = new Set<Listener>();
  private unsubscribe?: Promise<() => Promise<void>>;
  private releaseTimer?: number;

  constructor(private hass: HomeAssistant) {}

  setHass(hass: HomeAssistant) {
    this.hass = hass;
  }

  add(listener: Listener) {
    window.clearTimeout(this.releaseTimer);
    this.listeners.add(listener);
    if (!this.unsubscribe) this.start();
    listener(this.state);
  }

  remove(listener: Listener) {
    this.listeners.delete(listener);
    if (this.listeners.size) return;
    // Keep the subscription for a moment, so switching views doesn't resubscribe.
    this.releaseTimer = window.setTimeout(() => this.stop(), 10_000);
  }

  retry() {
    this.stop();
    this.set({ ...this.state, status: "loading", error: undefined });
    this.start();
  }

  private start() {
    this.unsubscribe = subscribeInventory(this.hass, (inventory) => {
      this.set({
        status: "ready",
        products: new Map(inventory.products.map((p) => [p.id, p])),
        packages: [...inventory.packages].sort(sortPackages),
      });
    });
    this.unsubscribe.catch((err) => {
      this.unsubscribe = undefined;
      this.set({ ...this.state, status: "error", error: errorCode(err) });
    });
  }

  private stop() {
    const unsub = this.unsubscribe;
    this.unsubscribe = undefined;
    unsub?.then((fn) => fn()).catch(() => undefined);
  }

  private set(state: InventoryState) {
    this.state = state;
    this.listeners.forEach((l) => l(state));
  }
}

const stores = new WeakMap<HassConnection, InventoryStore>();

const storeFor = (hass: HomeAssistant) => {
  let store = stores.get(hass.connection);
  if (!store) {
    store = new InventoryStore(hass);
    stores.set(hass.connection, store);
  }
  store.setHass(hass);
  return store;
};

/** Gives a Lit element the live inventory as `controller.state`. */
export class InventoryController implements ReactiveController {
  state: InventoryState = { status: "loading", products: new Map(), packages: [] };

  private store?: InventoryStore;
  private connected = false;
  private listener: Listener = (state) => {
    this.state = state;
    this.host.requestUpdate();
  };

  constructor(
    private host: ReactiveControllerHost,
    private getHass: () => HomeAssistant | undefined,
  ) {
    host.addController(this);
  }

  hostConnected() {
    this.connected = true;
    this.attach();
  }

  hostDisconnected() {
    this.connected = false;
    this.store?.remove(this.listener);
    this.store = undefined;
  }

  hostUpdate() {
    this.attach();
  }

  retry() {
    this.store?.retry();
  }

  private attach() {
    const hass = this.getHass();
    if (!this.connected || !hass) return;
    if (this.store && stores.get(hass.connection) === this.store) {
      this.store.setHass(hass);
      return;
    }
    this.store?.remove(this.listener);
    this.store = storeFor(hass);
    this.store.add(this.listener);
  }
}
