// WebSocket commands from docs/api.md.
import type {
  ExpirySuggestion,
  HistoryEvent,
  HomeAssistant,
  Inventory,
  Location,
  LookupResult,
  Package,
  Product,
  ReadDateResult,
} from "./types";

export interface KitchenError {
  code: string;
  message: string;
}

// Kitchen's codes (docs/api.md) plus Home Assistant's `invalid_format` for
// fields that fail the schema and `unknown_command` when Kitchen isn't installed.
export const errorCode = (err: unknown): string | undefined =>
  typeof err === "object" && err && "code" in err
    ? String((err as KitchenError).code)
    : undefined;

const ws = <T>(hass: HomeAssistant, msg: Record<string, unknown>) =>
  hass.connection.sendMessagePromise<T>(msg);

export const subscribeInventory = (
  hass: HomeAssistant,
  callback: (inventory: Inventory) => void,
) => hass.connection.subscribeMessage<Inventory>(callback, { type: "kitchen/subscribe" });

export const fetchHistory = (hass: HomeAssistant, limit = 50, before?: string) =>
  ws<{ events: HistoryEvent[] }>(hass, {
    type: "kitchen/history",
    limit,
    ...(before ? { before } : {}),
  });

// Waits before the second and third try of a command that didn't get an answer.
const RETRY_DELAYS = [700, 1500];
// Errors that are Kitchen's real answer, so asking again changes nothing. The
// server already tries each product database three times before lookup_failed.
const FINAL_ERRORS = new Set(["invalid_format", "lookup_failed"]);

/** Resolve once Home Assistant's connection is back, or after `ms`. */
const connectionBack = (hass: HomeAssistant, ms: number) =>
  new Promise<void>((resolve) => {
    const conn = hass.connection;
    if (conn.connected !== false || !conn.addEventListener) {
      setTimeout(resolve, ms);
      return;
    }
    const done = () => {
      clearTimeout(timer);
      conn.removeEventListener?.("ready", done);
      resolve();
    };
    const timer = setTimeout(done, 5000);
    conn.addEventListener("ready", done);
  });

/**
 * Send a command, sending it again up to two more times when the connection
 * dropped, as it can while the Companion app's scanner is open.
 */
const wsWithRetry = async <T>(hass: HomeAssistant, msg: Record<string, unknown>) => {
  for (const delay of [...RETRY_DELAYS, undefined]) {
    try {
      return await ws<T>(hass, msg);
    } catch (err) {
      const code = errorCode(err);
      if (delay === undefined || (code && FINAL_ERRORS.has(code))) throw err;
      await connectionBack(hass, delay);
    }
  }
  throw new Error("unreachable");
};

export const lookupBarcode = (hass: HomeAssistant, barcode: string) =>
  wsWithRetry<LookupResult>(hass, { type: "kitchen/lookup", barcode });

/** Suggest a date for a known product, or for a category on a first scan. */
export const suggestExpiry = (
  hass: HomeAssistant,
  subject: { productId: string } | { category: string },
  location: Location,
) =>
  ws<ExpirySuggestion>(hass, {
    type: "kitchen/suggest_expiry",
    ...("productId" in subject ? { product_id: subject.productId } : { category: subject.category }),
    location,
  });

export interface NewProduct {
  name: string;
  barcode?: string;
  image_url?: string;
  category?: string;
  unit?: string;
}

export const addPackages = (
  hass: HomeAssistant,
  args: {
    product_id?: string;
    product?: NewProduct;
    location: Location;
    quantity?: number;
    count?: number;
    expires?: string | null;
    opened?: string | null;
  },
) => {
  const msg: Record<string, unknown> = { type: "kitchen/add" };
  for (const [key, value] of Object.entries(args)) {
    if (value !== undefined && value !== null) msg[key] = value;
  }
  return ws<{ product: Product; packages: Package[] }>(hass, msg);
};

export const updateProduct = (
  hass: HomeAssistant,
  productId: string,
  changes: Partial<
    Pick<
      Product,
      "name" | "barcode" | "image_url" | "category" | "unit" | "package_quantity" | "labels"
    >
  >,
) => ws<{ product: Product }>(hass, { type: "kitchen/update_product", product_id: productId, ...changes });

/** Store a photo (JPEG `data:` URL) as the product's image. */
export const setProductPhoto = (hass: HomeAssistant, productId: string, image: string) =>
  ws<{ product: Product }>(hass, { type: "kitchen/set_photo", product_id: productId, image });

/** Forget a product with nothing in stock; error `in_stock` otherwise. */
export const deleteProduct = (hass: HomeAssistant, productId: string) =>
  ws<Record<string, never>>(hass, { type: "kitchen/delete_product", product_id: productId });

export const consumePackage = (hass: HomeAssistant, packageId: string, amount?: number) =>
  ws<{ package: Package | null; event_id: string }>(hass, {
    type: "kitchen/consume",
    package_id: packageId,
    ...(amount !== undefined ? { amount } : {}),
  });

export const discardPackage = (hass: HomeAssistant, packageId: string) =>
  ws<{ event_id: string }>(hass, { type: "kitchen/discard", package_id: packageId });

export const movePackage = (hass: HomeAssistant, packageId: string, location: Location) =>
  ws<{ package: Package; event_id: string }>(hass, {
    type: "kitchen/move",
    package_id: packageId,
    location,
  });

export const openPackage = (hass: HomeAssistant, packageId: string, on?: string) =>
  ws<{ package: Package; event_id: string }>(hass, {
    type: "kitchen/open",
    package_id: packageId,
    ...(on ? { on } : {}),
  });

export const editPackage = (
  hass: HomeAssistant,
  packageId: string,
  // `expires: null` removes the date.
  changes: { expires?: string | null; quantity?: number },
) => ws<{ package: Package; event_id: string }>(hass, { type: "kitchen/edit", package_id: packageId, ...changes });

export const undoEvent = (hass: HomeAssistant, eventId: string) =>
  ws<{ package: Package | null }>(hass, { type: "kitchen/undo", event_id: eventId });

export const readDate = (hass: HomeAssistant, image: string, productName?: string) =>
  ws<ReadDateResult>(hass, {
    type: "kitchen/read_date",
    image,
    ...(productName ? { product_name: productName } : {}),
  });

// kitchen/add doesn't return event ids, so find the "added" events for the new
// packages in the history to make the add undoable.
export const findAddEvents = async (hass: HomeAssistant, packages: Package[]) => {
  const ids = new Set(packages.map((p) => p.id));
  const { events } = await fetchHistory(hass, Math.max(10, packages.length * 2));
  return events.filter((e) => e.type === "added" && ids.has(e.package_id)).map((e) => e.id);
};

// Whether the backend can read dates from photos. Asked once per page load: an
// empty image answers `not_configured` when no AI is set up.
let readDateProbe: Promise<boolean> | undefined;
export const canReadDates = (hass: HomeAssistant) => {
  readDateProbe ??= readDate(hass, "").then(
    () => true,
    (err) => errorCode(err) !== "not_configured" && errorCode(err) !== "unknown_command",
  );
  return readDateProbe;
};
