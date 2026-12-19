// Small shared pieces of markup.
import { html, nothing } from "lit";
import {
  mdiBottleSodaClassicOutline,
  mdiBreadSliceOutline,
  mdiCameraOutline,
  mdiCarrot,
  mdiCheese,
  mdiCookieOutline,
  mdiCupWater,
  mdiEggOutline,
  mdiFish,
  mdiFoodDrumstickOutline,
  mdiFoodVariant,
  mdiFruitCherries,
  mdiIceCream,
  mdiPasta,
  mdiPeanutOutline,
  mdiSausage,
} from "@mdi/js";
import { icon } from "../ha";
import type { Product } from "../types";

const CATEGORY_ICONS: [RegExp, string][] = [
  [/ice.?cream|frozen.?dessert|lody|eis\b/i, mdiIceCream],
  [/egg|jaj|eier/i, mdiEggOutline],
  [/milk|mlek|milch|kefir|buttermilk|maślank|drink|beverage|juice|sok\b|saft/i, mdiCupWater],
  [/dairy|yog|skyr|cheese|ser\b|käse|kase|twar|quark|butter|masł|masl/i, mdiCheese],
  [/sausage|wurst|kiełb|kielb|ham|szynk|schinken/i, mdiSausage],
  [/meat|chicken|kurcz|beef|pork|mięs|mies|fleisch|poultry/i, mdiFoodDrumstickOutline],
  [/fish|ryb|fisch|salmon|łoś/i, mdiFish],
  [/vegetable|warzyw|gemüse|spinach|szpinak|carrot|salad|sałat|kraut|ogór|ogor|pickle/i, mdiCarrot],
  [/fruit|owoc|obst|berr|apple|jabł/i, mdiFruitCherries],
  [/bread|chleb|brot|bun|bułk|brezel|pretzel|tortilla|bakery/i, mdiBreadSliceOutline],
  [/pasta|makaron|nudel|noodle|pierog|dumpling|flour|mąka|mehl|rice|ryż/i, mdiPasta],
  [/water|wod|soda|beer|piwo|bottle/i, mdiBottleSodaClassicOutline],
  [/peanut|nut|orzech|nuss|spread/i, mdiPeanutOutline],
  [/snack|crisp|chips|cookie|biscuit|ciast|keks|chocolate|czekol|candy|sweet/i, mdiCookieOutline],
];

export const productIcon = (product?: Product) => {
  const text = `${product?.category ?? ""} ${product?.name ?? ""}`;
  return CATEGORY_ICONS.find(([re]) => re.test(text))?.[1] ?? mdiFoodVariant;
};

/** The product's photo, or an icon for its kind of food. */
export const thumb = (product?: Product, size?: number) =>
  html`<div
    class="thumb ${product?.image_url ? "photo" : ""}"
    style=${size ? `width:${size}px;height:${size}px` : nothing}
    aria-hidden="true"
  >
    ${product?.image_url
      ? html`<img
          src=${product.image_url}
          alt=""
          loading="lazy"
          decoding="async"
          referrerpolicy="no-referrer"
          @error=${(ev: Event) => ((ev.target as HTMLElement).hidden = true)}
        />`
      : icon(productIcon(product))}
  </div>`;

/** Open a date input's picker where the browser allows it from script. */
export const showDatePicker = (input: HTMLInputElement) => {
  if (!("showPicker" in HTMLInputElement.prototype)) return;
  try {
    input.showPicker();
  } catch {
    // iOS already opens its picker for the tap on the input itself.
  }
};

/**
 * A product thumbnail that takes a photo when tapped. The file input lets the phone
 * offer its camera or its photo library.
 */
export const photoThumb = (
  product: Pick<Product, "name" | "image_url" | "category"> | undefined,
  size: number,
  onPhoto: (file: File) => void,
  busy = false,
) =>
  html`<label class="photo-pick ${busy ? "busy" : ""}">
    ${thumb(product as Product | undefined, size)}
    <span class="photo-badge" aria-hidden="true">${icon(mdiCameraOutline)}</span>
    <input
      type="file"
      accept="image/*"
      aria-label=${product?.image_url ? "Change photo" : "Add photo"}
      ?disabled=${busy}
      @change=${(ev: Event) => {
        const input = ev.target as HTMLInputElement;
        const file = input.files?.[0];
        input.value = "";
        if (file) onPhoto(file);
      }}
    />
  </label>`;
