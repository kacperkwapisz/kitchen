// Data shapes from docs/api.md (the to_dict() output of model.py).

export type Location = "fridge" | "freezer" | "pantry";

export const LOCATIONS: Location[] = ["fridge", "freezer", "pantry"];

export interface Product {
  id: string;
  name: string;
  barcode: string | null;
  image_url: string | null;
  /** Where Kitchen copied image_url from, for crediting it. */
  image_origin?: string | null;
  category: string | null;
  unit: string;
  /** How much one package usually holds (10 for eggs); null means one. */
  package_quantity?: number | null;
  shelf_life_days: Partial<Record<Location, number>>;
  source: string;
  /** Facts shown as icons next to the name. */
  labels?: Label[];
}

export type Label = "gluten_free";

export interface Package {
  id: string;
  product_id: string;
  location: Location;
  quantity: number;
  expires: string | null;
  opened: string | null;
  added_by: string | null;
  added_at: string;
}

export type EventType =
  | "added"
  | "used"
  | "discarded"
  | "moved"
  | "opened"
  | "edited";

export interface HistoryEvent {
  id: string;
  type: EventType;
  package_id: string;
  product_id: string;
  before: Package | null;
  after: Package | null;
  user_id: string | null;
  at: string;
  undone: boolean;
}

export interface Inventory {
  products: Product[];
  packages: Package[];
}

export interface Suggestion {
  name: string;
  brand?: string | null;
  image_url?: string | null;
  category?: string | null;
  /** Where a package of this category is usually kept. */
  location?: Location | null;
  quantity_text?: string | null;
  barcode: string;
  /** Labels from Open Food Facts, such as gluten_free. */
  labels?: Label[];
}

export interface LookupResult {
  product: Product | null;
  suggestion: Suggestion | null;
  source: "kitchen" | "open_food_facts" | "upcitemdb" | "none";
}

export interface ExpirySuggestion {
  expires: string | null;
  shelf_life_days: number | null;
  basis: "learned" | "category" | "none";
}

export interface ReadDateResult {
  expires: string | null;
  confidence: number;
  source: "ai_task";
}

// The parts of Home Assistant's `hass` object that Kitchen uses.
export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, any>;
}

export interface HassConnection {
  sendMessagePromise<T>(message: Record<string, unknown>): Promise<T>;
  subscribeMessage<T>(
    callback: (message: T) => void,
    message: Record<string, unknown>,
  ): Promise<() => Promise<void>>;
  connected?: boolean;
  addEventListener?(event: "ready", callback: () => void): void;
  removeEventListener?(event: "ready", callback: () => void): void;
}

export interface HomeAssistant {
  connection: HassConnection;
  callWS<T>(message: Record<string, unknown>): Promise<T>;
  states: Record<string, HassEntity>;
  user?: { id: string; name: string; is_admin?: boolean };
  language?: string;
  locale?: {
    language: string;
    time_format?: "language" | "system" | "am_pm" | "24";
    first_weekday?: string;
  };
  themes?: { darkMode?: boolean };
  auth?: {
    external?: ExternalBus;
  };
}

// The Companion app's message bus (src/external_app/external_messaging.ts in
// the Home Assistant frontend). Only present inside the iOS and Android apps.
export interface ExternalBus {
  config?: { hasBarCodeScanner?: number | boolean };
  fireMessage(message: Record<string, unknown>): void;
  receiveMessage(message: ExternalMessage): void;
}

export interface ExternalMessage {
  id: number;
  type: string;
  command?: string;
  payload?: any;
}
