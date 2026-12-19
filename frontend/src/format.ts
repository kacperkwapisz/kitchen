// Dates, quantities and names, formatted for the user's language.
import type { HomeAssistant, Location, Product } from "./types";

export const DEFAULT_WARNING_DAYS = 2;

export type ExpiryStatus = "expired" | "today" | "soon" | "ok" | "none";

const DAY = 86_400_000;

export const parseDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
};

export const toIsoDate = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
    date.getDate(),
  ).padStart(2, "0")}`;

export const today = () => {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
};

export const addDays = (date: Date, days: number) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);

export const addMonths = (date: Date, months: number) => {
  const target = new Date(date.getFullYear(), date.getMonth() + months, 1);
  const lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
  target.setDate(Math.min(date.getDate(), lastDay));
  return target;
};

export const daysLeft = (expires: string | null): number | null =>
  expires === null ? null : Math.round((parseDate(expires).getTime() - today().getTime()) / DAY);

export const expiryStatus = (
  expires: string | null,
  warningDays = DEFAULT_WARNING_DAYS,
): ExpiryStatus => {
  const days = daysLeft(expires);
  if (days === null) return "none";
  if (days < 0) return "expired";
  if (days === 0) return "today";
  if (days <= warningDays) return "soon";
  return "ok";
};

export const language = (hass?: HomeAssistant) =>
  hass?.locale?.language || hass?.language || navigator.language || "en";

const formatters = new Map<string, Intl.DateTimeFormat>();
const formatter = (lang: string, options: Intl.DateTimeFormatOptions) => {
  const key = lang + JSON.stringify(options);
  let f = formatters.get(key);
  if (!f) {
    try {
      f = new Intl.DateTimeFormat(lang, options);
    } catch {
      f = new Intl.DateTimeFormat("en", options);
    }
    formatters.set(key, f);
  }
  return f;
};

/** "20 Dec", or "20 Dec 2027" when it isn't this year. */
export const formatDate = (hass: HomeAssistant | undefined, iso: string, weekday = false) => {
  const date = parseDate(iso);
  const sameYear = date.getFullYear() === today().getFullYear();
  return formatter(language(hass), {
    day: "numeric",
    month: "short",
    ...(sameYear ? {} : { year: "numeric" }),
    ...(weekday ? { weekday: "short" } : {}),
  }).format(date);
};

export const formatTime = (hass: HomeAssistant | undefined, date: Date) => {
  const tf = hass?.locale?.time_format;
  const hour12 = tf === "am_pm" ? true : tf === "24" ? false : undefined;
  return formatter(language(hass), {
    hour: hour12 === false ? "2-digit" : "numeric",
    minute: "2-digit",
    hour12,
  }).format(date);
};

/** The status line of a row: "Expired 2 days ago", "Expires today", "Expires 28 Dec". */
export const expiryText = (hass: HomeAssistant | undefined, expires: string | null) => {
  const days = daysLeft(expires);
  if (days === null || expires === null) return "No date";
  if (days < -1) return `Expired ${-days} days ago`;
  if (days === -1) return "Expired yesterday";
  if (days === 0) return "Expires today";
  if (days === 1) return "Expires tomorrow";
  if (days < 7) return `Expires in ${days} days`;
  return `Expires ${formatDate(hass, expires)}`;
};

/** A sentence for the package sheet: "Expires tomorrow, Sat 20 Dec". */
export const expirySentence = (hass: HomeAssistant | undefined, expires: string | null) => {
  const days = daysLeft(expires);
  if (days === null || expires === null) return "No expiry date";
  const date = formatDate(hass, expires, true);
  if (days < -1) return `Expired ${-days} days ago, ${date}`;
  if (days === -1) return `Expired yesterday, ${date}`;
  if (days === 0) return `Expires today, ${date}`;
  if (days === 1) return `Expires tomorrow, ${date}`;
  if (days < 14) return `Expires in ${days} days, ${date}`;
  return `Expires ${date}`;
};

/** "today", "yesterday", "3 days ago", "on 2 Dec". */
export const pastDayText = (hass: HomeAssistant | undefined, iso: string) => {
  const days = -(daysLeft(iso) ?? 0);
  if (days <= 0) return "today";
  if (days === 1) return "yesterday";
  if (days < 7) return `${days} days ago`;
  return `on ${formatDate(hass, iso)}`;
};

export const locationName: Record<Location, string> = {
  fridge: "Fridge",
  freezer: "Freezer",
  pantry: "Pantry",
};

/** "the fridge", for sentences like "Moved to the fridge". */
export const locationPhrase = (location: Location) => `the ${location}`;

const numberFormatters = new Map<string, Intl.NumberFormat>();
export const formatNumber = (hass: HomeAssistant | undefined, value: number) => {
  const lang = language(hass);
  let f = numberFormatters.get(lang);
  if (!f) {
    f = new Intl.NumberFormat(lang, { maximumFractionDigits: 2 });
    numberFormatters.set(lang, f);
  }
  return f.format(value);
};

export const isPieces = (product?: Product) => !product || product.unit === "pcs";

/** "7 pcs", "500 g", "" for a single piece. */
export const quantityText = (
  hass: HomeAssistant | undefined,
  product: Product | undefined,
  quantity: number,
) => {
  if (isPieces(product) && quantity === 1) return "";
  return `${formatNumber(hass, quantity)} ${product?.unit ?? "pcs"}`;
};

/** Name of a Home Assistant user: their person entity, else their user name. */
export const userName = (hass: HomeAssistant | undefined, userId: string | null) => {
  if (!userId || !hass) return undefined;
  for (const entity of Object.values(hass.states)) {
    if (entity.entity_id.startsWith("person.") && entity.attributes.user_id === userId) {
      return entity.attributes.friendly_name as string;
    }
  }
  if (hass.user?.id === userId) return hass.user.name;
  return undefined;
};

/** Lower-case and strip accents, so "zurek" finds "Żurek" and "laciate" finds "Łaciate". */
export const searchKey = (text: string) =>
  text
    .toLocaleLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ł/g, "l")
    .replace(/ß/g, "ss");

export const productName = (product: Product | undefined) => product?.name ?? "Unknown product";
