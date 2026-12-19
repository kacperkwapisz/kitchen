import { css } from "lit";

// Kitchen's tokens are Home Assistant's theme variables, with HA's defaults as
// fallbacks for older versions. Nothing here defines a colour of its own: tints
// are mixed from the theme, so user themes and dark mode work without extra code.
export const tokens = css`
  :host {
    --kc-space-1: var(--ha-space-1, 4px);
    --kc-space-2: var(--ha-space-2, 8px);
    --kc-space-3: var(--ha-space-3, 12px);
    --kc-space-4: var(--ha-space-4, 16px);
    --kc-space-5: var(--ha-space-5, 20px);
    --kc-space-6: var(--ha-space-6, 24px);
    --kc-space-8: var(--ha-space-8, 32px);

    --kc-radius-s: var(--ha-border-radius-sm, 4px);
    --kc-radius-m: var(--ha-border-radius-md, 8px);
    --kc-radius-l: var(--ha-border-radius-lg, 12px);
    --kc-radius-xl: var(--ha-border-radius-xl, 16px);
    --kc-radius-sheet: var(--ha-border-radius-2xl, 20px);
    --kc-radius-pill: var(--ha-border-radius-pill, 9999px);

    --kc-font-s: var(--ha-font-size-s, 12px);
    --kc-font-m: var(--ha-font-size-m, 14px);
    --kc-font-l: var(--ha-font-size-l, 16px);
    --kc-font-xl: var(--ha-font-size-xl, 20px);
    --kc-font-2xl: var(--ha-font-size-2xl, 24px);
    --kc-weight-normal: var(--ha-font-weight-normal, 400);
    --kc-weight-medium: var(--ha-font-weight-medium, 500);

    --kc-text: var(--primary-text-color, #141414);
    --kc-text-2: var(--secondary-text-color, #5e5e5e);
    --kc-text-disabled: var(--disabled-text-color, #bdbdbd);
    --kc-surface: var(--card-background-color, #fff);
    --kc-background: var(--primary-background-color, #fafafa);
    --kc-divider: var(--divider-color, rgba(0, 0, 0, 0.12));
    --kc-outline: var(--outline-color, var(--kc-divider));
    --kc-primary: var(--primary-color, #009ac7);
    --kc-on-primary: var(--text-primary-color, #fff);
    --kc-fill: color-mix(in srgb, var(--kc-text) 6%, transparent);
    --kc-fill-hover: color-mix(in srgb, var(--kc-text) 9%, transparent);
    --kc-fill-press: color-mix(in srgb, var(--kc-text) 13%, transparent);
    --kc-primary-fill: color-mix(in srgb, var(--kc-primary) 14%, transparent);

    /* Status text is mixed towards the text colour, so it stays readable on
       light and dark surfaces alike. */
    --kc-expired: color-mix(in oklab, var(--error-color, #db4437) 82%, var(--kc-text));
    --kc-soon: color-mix(in oklab, var(--warning-color, #ffa600) 55%, var(--kc-text));
    --kc-expired-fill: color-mix(in srgb, var(--error-color, #db4437) 12%, transparent);
    --kc-soon-fill: color-mix(in srgb, var(--warning-color, #ffa600) 16%, transparent);

    /* Motion. Durations follow Home Assistant's tokens, which drop to 1ms
       when the system asks for reduced motion. */
    --kc-ease-out: cubic-bezier(0.23, 1, 0.32, 1);
    --kc-ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);
    --kc-duration-press: 150ms;
    --kc-duration-fast: var(--ha-animation-duration-fast, 150ms);
    --kc-duration-normal: var(--ha-animation-duration-normal, 250ms);

    --kc-safe-bottom: var(--safe-area-inset-bottom, env(safe-area-inset-bottom, 0px));
    --kc-safe-top: var(--safe-area-inset-top, env(safe-area-inset-top, 0px));

    font-family: var(--ha-font-family-body, Roboto, Noto, sans-serif);
    -webkit-font-smoothing: antialiased;
    -webkit-tap-highlight-color: transparent;
  }
`;

export const shared = css`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  [hidden] {
    display: none !important;
  }

  .kc-icon,
  ha-svg-icon {
    width: var(--mdc-icon-size, 24px);
    height: var(--mdc-icon-size, 24px);
    flex: none;
  }
  .kc-icon {
    fill: currentColor;
    display: block;
  }

  /* Label icons after a product's name, such as gluten-free. */
  .label-icons {
    display: inline-flex;
    flex: none;
    align-self: center;
    gap: 2px;
    color: var(--kc-text-2);
    --mdc-icon-size: 18px;
  }
  .label-icon {
    display: inline-flex;
  }
  .chip > ha-svg-icon,
  .chip > .kc-icon {
    --mdc-icon-size: 18px;
    margin-inline-start: calc(var(--kc-space-1) * -1);
  }

  /* Stand-in for ha-icon-button. */
  .kc-icon-button {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 48px;
    height: 48px;
    padding: 0;
    border: none;
    border-radius: 50%;
    background: transparent;
    color: inherit;
    cursor: pointer;
    flex: none;
    touch-action: manipulation;
    transition: background-color var(--kc-duration-fast) ease;
  }
  .kc-icon-button:active {
    background-color: var(--kc-fill-press);
  }
  @media (hover: hover) and (pointer: fine) {
    .kc-icon-button:hover {
      background-color: var(--kc-fill-hover);
    }
  }
  .kc-icon-button:disabled {
    color: var(--disabled-text-color, #bdbdbd);
    cursor: default;
    background: none;
  }
  .kc-icon-button:focus-visible {
    outline: 2px solid var(--kc-text);
    outline-offset: -4px;
  }
  ha-icon-button {
    flex: none;
  }

  /* Stand-in for ha-spinner. */
  .kc-spinner {
    display: inline-block;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    border: 3px solid var(--kc-primary-fill);
    border-top-color: var(--kc-primary);
    animation: kc-spin 700ms linear infinite;
  }
  @keyframes kc-spin {
    to {
      transform: rotate(360deg);
    }
  }

  /* Buttons, styled like Home Assistant's. */
  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--kc-space-2);
    min-height: 40px;
    padding: 0 var(--kc-space-4);
    border: 1px solid transparent;
    border-radius: var(--kc-radius-pill);
    background: transparent;
    color: var(--kc-primary);
    font: inherit;
    font-size: var(--kc-font-m);
    font-weight: var(--kc-weight-medium);
    line-height: 1.2;
    text-align: center;
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
    touch-action: manipulation;
    transition:
      transform var(--kc-duration-press) var(--kc-ease-out),
      background-color var(--kc-duration-fast) ease,
      opacity var(--kc-duration-fast) ease;
    --mdc-icon-size: 20px;
  }
  .btn:active:not(:disabled) {
    transform: scale(0.97);
  }
  .btn:focus-visible {
    outline: 2px solid var(--kc-text);
    outline-offset: 2px;
  }
  .btn:disabled {
    cursor: default;
    opacity: 0.5;
  }
  .btn.filled {
    background: var(--kc-primary);
    color: var(--kc-on-primary);
  }
  .btn.tonal {
    background: var(--kc-primary-fill);
    color: var(--kc-text);
  }
  .btn.neutral {
    background: var(--kc-fill);
    color: var(--kc-text);
  }
  .btn.outlined {
    border-color: var(--kc-outline);
    color: var(--kc-text);
  }
  .btn.danger {
    color: var(--kc-expired);
  }
  .btn.big {
    min-height: 52px;
    font-size: var(--kc-font-l);
    padding: 0 var(--kc-space-6);
    --mdc-icon-size: 24px;
  }
  @media (pointer: coarse) {
    .btn {
      min-height: 44px;
    }
    .btn.big {
      min-height: 52px;
    }
  }
  @media (hover: hover) and (pointer: fine) {
    .btn:hover:not(:disabled) {
      background-color: color-mix(in srgb, var(--kc-primary) 8%, transparent);
    }
    .btn.filled:hover:not(:disabled) {
      background-color: color-mix(in srgb, var(--kc-primary) 88%, var(--kc-text));
    }
    .btn.tonal:hover:not(:disabled) {
      background-color: color-mix(in srgb, var(--kc-primary) 20%, transparent);
    }
    .btn.neutral:hover:not(:disabled),
    .btn.outlined:hover:not(:disabled) {
      background-color: var(--kc-fill-hover);
    }
  }

  /* Chips: one-tap choices. */
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: var(--kc-space-2);
  }
  .chip {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: var(--kc-space-1);
    min-height: 36px;
    padding: 0 var(--kc-space-3);
    border: 1px solid var(--kc-outline);
    border-radius: var(--kc-radius-m);
    background: transparent;
    color: var(--kc-text);
    font: inherit;
    font-size: var(--kc-font-m);
    font-weight: var(--kc-weight-medium);
    font-variant-numeric: tabular-nums;
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
    touch-action: manipulation;
    transition:
      transform var(--kc-duration-press) var(--kc-ease-out),
      background-color var(--kc-duration-fast) ease,
      border-color var(--kc-duration-fast) ease;
    --mdc-icon-size: 18px;
  }
  /* 44px touch target without a bigger chip. */
  .chip::before {
    content: "";
    position: absolute;
    inset: -4px 0;
  }
  .chip:active {
    transform: scale(0.97);
  }
  .chip:focus-visible {
    outline: 2px solid var(--kc-text);
    outline-offset: 2px;
  }
  .chip[aria-checked="true"],
  .chip[aria-pressed="true"] {
    background: var(--kc-primary-fill);
    border-color: transparent;
  }
  @media (hover: hover) and (pointer: fine) {
    .chip:hover {
      background-color: var(--kc-fill-hover);
    }
    .chip[aria-checked="true"]:hover,
    .chip[aria-pressed="true"]:hover {
      background: color-mix(in srgb, var(--kc-primary) 20%, transparent);
    }
  }

  /* Text fields. 16px text, so iOS doesn't zoom in on focus. */
  .field {
    display: flex;
    flex-direction: column;
    gap: var(--kc-space-1);
  }
  .field > label,
  .label {
    font-size: var(--kc-font-s);
    font-weight: var(--kc-weight-medium);
    color: var(--kc-text-2);
  }
  .input {
    width: 100%;
    min-height: 48px;
    padding: 0 var(--kc-space-3);
    border: 1px solid var(--kc-outline);
    border-radius: var(--kc-radius-m);
    background: var(--kc-surface);
    color: var(--kc-text);
    font: inherit;
    font-size: 16px;
    transition: border-color var(--kc-duration-fast) ease;
  }
  .input::placeholder {
    color: var(--kc-text-2);
    opacity: 0.8;
  }
  .input:focus {
    outline: none;
    border-color: var(--kc-primary);
    box-shadow: 0 0 0 1px var(--kc-primary);
  }

  /* Product thumbnails. */
  .thumb {
    position: relative;
    flex: none;
    width: 44px;
    height: 44px;
    border-radius: var(--kc-radius-m);
    background: var(--kc-fill);
    color: var(--kc-text-2);
    display: grid;
    place-items: center;
    overflow: hidden;
    --mdc-icon-size: 22px;
  }
  .thumb img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    background: var(--kc-surface);
  }
  .photo-pick {
    position: relative;
    flex: none;
    align-self: flex-start;
    padding: 0;
    border: none;
    background: none;
    color: inherit;
    font: inherit;
    border-radius: var(--kc-radius-m);
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
    transition:
      transform var(--kc-duration-press) var(--kc-ease-out),
      opacity var(--kc-duration-fast) ease;
  }
  .photo-pick:active:not(:disabled) {
    transform: scale(0.97);
  }
  .photo-pick:focus-visible {
    outline: 2px solid var(--kc-primary);
    outline-offset: 2px;
  }
  .photo-pick.busy {
    opacity: 0.6;
    cursor: progress;
  }
  .photo-badge {
    position: absolute;
    right: -4px;
    bottom: -4px;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: var(--kc-surface);
    color: var(--kc-text);
    box-shadow: 0 0 0 1px var(--kc-divider);
    --mdc-icon-size: 14px;
  }
  .photo-badge svg,
  .photo-badge ha-svg-icon {
    width: 14px;
    height: 14px;
  }
  /* A hairline inside photos, so white packshots keep their edge. */
  .thumb.photo::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--kc-text) 10%, transparent);
    pointer-events: none;
  }

  .status-expired {
    color: var(--kc-expired);
  }
  .status-today,
  .status-soon {
    color: var(--kc-soon);
  }
  .status-ok {
    color: var(--kc-text-2);
  }
  .status-none {
    color: var(--kc-text-2);
  }

  .visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    padding: 0;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
    border: 0;
  }

  .notice {
    display: flex;
    gap: var(--kc-space-3);
    align-items: flex-start;
    padding: var(--kc-space-3) var(--kc-space-4);
    border-radius: var(--kc-radius-l);
    background: var(--kc-fill);
    color: var(--kc-text);
    font-size: var(--kc-font-m);
    line-height: 1.45;
    --mdc-icon-size: 20px;
  }
  .notice.error {
    background: var(--kc-expired-fill);
  }
  .notice.error > .kc-icon,
  .notice.error > ha-svg-icon {
    color: var(--kc-expired);
  }

  /* Loading placeholders. They show only once loading takes long enough to
     notice, so a fast answer doesn't flash them. */
  .kc-loading {
    animation: kc-appear var(--kc-duration-fast) ease-out 200ms backwards;
  }
  .kc-skeleton {
    animation: kc-pulse 1.2s ease-in-out infinite;
  }
  @keyframes kc-appear {
    from {
      opacity: 0;
    }
  }
  @keyframes kc-pulse {
    50% {
      opacity: 0.55;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .btn,
    .chip {
      transition-property: background-color, border-color, opacity;
    }
    .btn:active:not(:disabled),
    .chip:active,
    .photo-pick:active:not(:disabled) {
      transform: none;
    }
    .kc-skeleton {
      animation: none;
    }
  }
`;
