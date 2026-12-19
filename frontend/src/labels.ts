// Labels a product can carry, shown as an icon next to its name.
import { html, nothing } from "lit";
import { mdiBarleyOff } from "@mdi/js";
import { icon } from "./ha";
import type { Label, Product } from "./types";

export const LABELS: Record<Label, { name: string; icon: string }> = {
  gluten_free: { name: "Gluten-free", icon: mdiBarleyOff },
};

export const LABEL_KEYS = Object.keys(LABELS) as Label[];

/** Keep known labels once each, in LABELS order, as the server does. */
export const cleanLabels = (labels: readonly string[] | null | undefined): Label[] =>
  LABEL_KEYS.filter((l) => labels?.includes(l));

/** Icons for a product's labels, to sit right after its name. */
export const labelIcons = (product?: Pick<Product, "labels"> | null) => {
  const labels = cleanLabels(product?.labels);
  if (!labels.length) return nothing;
  return html`<span class="label-icons"
    >${labels.map(
      (l) =>
        html`<span class="label-icon" title=${LABELS[l].name}
          >${icon(LABELS[l].icon)}<span class="visually-hidden">${LABELS[l].name}</span></span
        >`,
    )}</span
  >`;
};

/** Toggle chips for choosing labels, as in the Where chips. */
export const labelChips = (selected: readonly Label[], onChange: (labels: Label[]) => void) =>
  html`<div class="chips" role="group" aria-label="Labels">
    ${LABEL_KEYS.map((l) => {
      const on = selected.includes(l);
      return html`<button
        type="button"
        class="chip"
        aria-pressed=${on ? "true" : "false"}
        @click=${() => onChange(on ? selected.filter((s) => s !== l) : cleanLabels([...selected, l]))}
      >
        ${icon(LABELS[l].icon)} ${LABELS[l].name}
      </button>`;
    })}
  </div>`;
