// Stand-ins for the Home Assistant elements Kitchen uses, so the harness looks
// like the real thing. Styles follow the HA frontend source (dev branch,
// December 2026). Load the harness with ?ha=0 to test Kitchen's own fallbacks.
import { css, html, LitElement, svg } from "lit";
import { mdiMenu } from "@mdi/js";

class HaCard extends LitElement {
  static override properties = { header: {} };
  header?: string;
  static override styles = css`
    :host {
      background: var(--ha-card-background, var(--card-background-color, white));
      box-shadow: var(--ha-card-box-shadow, none);
      box-sizing: border-box;
      border-radius: var(--ha-card-border-radius, var(--ha-border-radius-lg));
      border-width: var(--ha-card-border-width, 1px);
      border-style: solid;
      border-color: var(--ha-card-border-color, var(--divider-color, #e0e0e0));
      color: var(--primary-text-color);
      display: block;
      position: relative;
    }
    .card-header {
      color: var(--ha-card-header-color, var(--primary-text-color));
      font-size: var(--ha-card-header-font-size, var(--ha-font-size-2xl));
      letter-spacing: -0.012em;
      line-height: var(--ha-line-height-condensed);
      padding: var(--ha-space-5) var(--ha-space-4) var(--ha-space-6);
      display: block;
      margin: 0;
      font-weight: var(--ha-font-weight-normal);
    }
  `;
  override render() {
    return html`${this.header ? html`<h1 class="card-header">${this.header}</h1>` : ""}<slot></slot>`;
  }
}

class HaSvgIcon extends LitElement {
  static override properties = { path: {} };
  path?: string;
  static override styles = css`
    :host {
      display: var(--ha-icon-display, inline-flex);
      align-items: center;
      justify-content: center;
      position: relative;
      vertical-align: middle;
      fill: var(--icon-primary-color, currentcolor);
      width: var(--mdc-icon-size, 24px);
      height: var(--mdc-icon-size, 24px);
    }
    svg {
      width: 100%;
      height: 100%;
      pointer-events: none;
      display: block;
    }
  `;
  override render() {
    return svg`<svg viewBox="0 0 24 24" preserveAspectRatio="xMidYMid meet" focusable="false" role="img" aria-hidden="true"><g><path d=${this.path ?? ""}></path></g></svg>`;
  }
}

class HaIconButton extends LitElement {
  static override properties = { path: {}, label: {}, disabled: { type: Boolean, reflect: true } };
  path?: string;
  label?: string;
  disabled = false;
  static override shadowRootOptions = { mode: "open" as const, delegatesFocus: true };
  static override styles = css`
    :host {
      display: inline-block;
      outline: none;
    }
    button {
      position: relative;
      width: var(--ha-icon-button-size, 48px);
      height: var(--ha-icon-button-size, 48px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0;
      border: none;
      border-radius: 50%;
      background: transparent;
      color: inherit;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }
    button::after {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: 50%;
      background: currentColor;
      opacity: 0;
      pointer-events: none;
    }
    @media (hover: hover) {
      button:hover::after {
        opacity: 0.1;
      }
    }
    button:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: -4px;
    }
    button:disabled {
      color: var(--disabled-text-color, #bdbdbd);
      cursor: default;
    }
    button:disabled::after {
      opacity: 0;
    }
  `;
  override render() {
    return html`<button aria-label=${this.label ?? ""} title=${this.label ?? ""} ?disabled=${this.disabled}>
      <ha-svg-icon .path=${this.path}></ha-svg-icon>
    </button>`;
  }
}

class HaMenuButton extends LitElement {
  static override properties = { narrow: { type: Boolean } };
  narrow = false;
  override render() {
    return this.narrow
      ? html`<ha-icon-button .path=${mdiMenu} label="Sidebar toggle"></ha-icon-button>`
      : html``;
  }
}

class HaSpinner extends LitElement {
  static override styles = css`
    :host {
      display: inline-block;
      width: 28px;
      height: 28px;
      border-radius: 50%;
      border: 3px solid rgba(var(--rgb-primary-color), 0.2);
      border-top-color: var(--primary-color);
      animation: spin 700ms linear infinite;
      box-sizing: border-box;
    }
    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }
  `;
}

export const defineHaElements = () => {
  customElements.define("ha-card", HaCard);
  customElements.define("ha-svg-icon", HaSvgIcon);
  customElements.define("ha-icon-button", HaIconButton);
  customElements.define("ha-menu-button", HaMenuButton);
  customElements.define("ha-spinner", HaSpinner);
};
