// A row of the inventory: photo, name, details and when it expires.
import { css, html, nothing, type TemplateResult } from "lit";
import {
  mdiCheckCircleOutline,
  mdiCupboardOutline,
  mdiFridgeOutline,
  mdiMinusCircleOutline,
  mdiSnowflake,
} from "@mdi/js";
import { quickUsesOne } from "../actions";
import { expiryText, locationName, quantityText } from "../format";
import type { PackageGroup } from "../group";
import { icon, iconButton } from "../ha";
import type { HomeAssistant, Location } from "../types";
import { labelIcons } from "../labels";
import { thumb } from "./parts";

export interface RowOptions {
  showLocation?: boolean;
  onOpen?: (group: PackageGroup) => void;
  onQuickUse?: (group: PackageGroup) => void;
  /** Replaces the quick-use button. */
  trailing?: TemplateResult;
}

const LOCATION_ICONS: Record<Location, string> = {
  fridge: mdiFridgeOutline,
  freezer: mdiSnowflake,
  pantry: mdiCupboardOutline,
};

export const groupRow = (
  hass: HomeAssistant | undefined,
  group: PackageGroup,
  options: RowOptions = {},
) => {
  const { product } = group;
  const name = product?.name ?? "Unknown product";
  const count = group.packages.length;
  // "×2" for identical packages, "7 pcs" or "500 g" for one package with an amount.
  const amount = count > 1 ? `×${count}` : quantityText(hass, product, group.packages[0].quantity);
  const one = quickUsesOne(group);

  return html`<li class="row" data-flip=${group.key}>
    <button type="button" class="row-main" @click=${() => options.onOpen?.(group)}>
      ${thumb(product)}
      <span class="text">
        <span class="name"
          ><span class="name-text">${name}</span>${labelIcons(product)}${amount
            ? html`<span class="count">${amount}</span>`
            : nothing}</span
        >
        <span class="sub">
          ${options.showLocation
            ? html`<span class="where" title=${locationName[group.location]}
                >${icon(LOCATION_ICONS[group.location])}<span class="visually-hidden"
                  >${locationName[group.location]}</span
                ></span
              >`
            : nothing}
          <span class="when status-${group.status}">${expiryText(hass, group.expires)}</span>${group.opened ? html`<span class="opened">, opened</span>` : nothing}
        </span>
      </span>
    </button>
    ${options.trailing ??
    (options.onQuickUse
      ? iconButton(
          one ? mdiMinusCircleOutline : mdiCheckCircleOutline,
          one ? `Use one ${name}` : `${name} used up`,
          () => options.onQuickUse!(group),
          "quick",
        )
      : nothing)}
  </li>`;
};

export const rowStyles = css`
  .rows {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .row {
    display: flex;
    align-items: center;
    min-height: 64px;
    padding-right: var(--kc-space-1);
  }
  .row-main {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    gap: var(--kc-space-3);
    align-self: stretch;
    padding: var(--kc-space-2) var(--kc-space-2) var(--kc-space-2) var(--kc-space-4);
    border: none;
    background: transparent;
    color: inherit;
    font: inherit;
    text-align: left;
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
    touch-action: manipulation;
    border-radius: 0;
    transition: background-color var(--kc-duration-fast) ease;
  }
  .row-main:active {
    background-color: var(--kc-fill);
  }
  /* On touch the press shows after a moment, so a thumb scrolling the list
     doesn't light up every row it starts on. */
  @media (pointer: coarse) {
    .row-main:active {
      transition-delay: 80ms;
    }
  }
  @media (hover: hover) and (pointer: fine) {
    .row-main:hover {
      background-color: var(--kc-fill);
    }
  }
  .row-main:focus-visible {
    outline: 2px solid var(--kc-text);
    outline-offset: -2px;
  }
  .text {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .name {
    display: flex;
    align-items: baseline;
    gap: var(--kc-space-1);
    font-size: var(--kc-font-l);
    line-height: 1.3;
    color: var(--kc-text);
  }
  .name-text {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    min-width: 0;
  }
  .count {
    flex: none;
    color: var(--kc-text-2);
    font-size: var(--kc-font-m);
    font-variant-numeric: tabular-nums;
  }
  .sub {
    display: flex;
    align-items: center;
    min-width: 0;
    font-size: var(--kc-font-m);
    color: var(--kc-text-2);
    white-space: nowrap;
  }
  .where {
    display: inline-flex;
    margin-right: 6px;
    --mdc-icon-size: 16px;
  }
  .when {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    font-variant-numeric: tabular-nums;
    --mdc-icon-size: 16px;
  }
  .when.status-expired,
  .when.status-today,
  .when.status-soon {
    font-weight: var(--kc-weight-medium);
  }
  .opened {
    flex: none;
  }
  .row .quick {
    color: var(--kc-text-2);
  }
`;
