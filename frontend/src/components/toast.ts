// Toasts. Outside Kitchen's sheets they are Home Assistant's own toasts (the
// `hass-notification` event). While a sheet is open the rest of the page is
// inert, so the toast shows inside the sheet, styled like Home Assistant's.
import { css, html, LitElement } from "lit";
import { repeat } from "lit/directives/repeat.js";
import { state } from "lit/decorators.js";
import { define } from "../ha";
import { shared, tokens } from "../styles";

export interface ToastOptions {
  message: string;
  action?: { text: string; run: () => void };
  duration?: number;
}

export interface ToastHost {
  showToast(options: ToastOptions): void;
}

const hosts: ToastHost[] = [];

// Space to keep free at the bottom of the page, for the panel's bottom bar.
let pageOffset = 0;
export const setToastOffset = (px: number) => {
  pageOffset = px;
};

export const pushToastHost = (host: ToastHost) => hosts.push(host);
export const removeToastHost = (host: ToastHost) => {
  const i = hosts.indexOf(host);
  if (i !== -1) hosts.splice(i, 1);
};

export const toast = (options: ToastOptions) => {
  const duration = options.duration ?? (options.action ? 6000 : 4000);
  const top = hosts[hosts.length - 1];
  if (top) {
    top.showToast({ ...options, duration });
    return;
  }
  const app = document.querySelector("home-assistant");
  if (app) {
    app.dispatchEvent(
      new CustomEvent("hass-notification", {
        detail: {
          message: options.message,
          duration,
          dismissable: true,
          bottomOffset: pageOffset,
          action: options.action && { text: options.action.text, action: options.action.run },
        },
        bubbles: true,
        composed: true,
      }),
    );
    return;
  }
  let stack = document.querySelector("kc-toast-stack") as KcToastStack | null;
  if (!stack) {
    stack = document.createElement("kc-toast-stack") as KcToastStack;
    stack.classList.add("page");
    document.body.append(stack);
  }
  stack.style.setProperty("--kc-toast-offset", `${pageOffset}px`);
  stack.showToast({ ...options, duration });
};

interface Item extends ToastOptions {
  id: number;
  shown: boolean;
  /** When it hides, in performance.now() time. */
  until: number;
}

let nextId = 0;

export class KcToastStack extends LitElement implements ToastHost {
  @state() private items: Item[] = [];
  private timers = new Map<number, number>();

  showToast(options: ToastOptions) {
    const duration = options.duration ?? 4000;
    const item: Item = { ...options, id: ++nextId, shown: false, until: performance.now() + duration };
    // One toast at a time, like Home Assistant: the newest replaces the rest.
    this.items.forEach((i) => this.hide(i.id));
    this.items = [...this.items, item];
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        item.shown = true;
        this.requestUpdate();
      }),
    );
    this.timers.set(
      item.id,
      window.setTimeout(() => this.hide(item.id), duration),
    );
  }

  /** Hide the toasts still running and return them, to show somewhere else. */
  release(): ToastOptions[] {
    const now = performance.now();
    const running = this.items.filter((i) => this.timers.has(i.id));
    running.forEach((i) => this.hide(i.id));
    return running.map(({ message, action, until }) => ({
      message,
      action,
      duration: Math.max(2000, until - now),
    }));
  }

  private hide(id: number) {
    window.clearTimeout(this.timers.get(id));
    this.timers.delete(id);
    const item = this.items.find((i) => i.id === id);
    if (!item || !item.shown) {
      this.items = this.items.filter((i) => i.id !== id);
      return;
    }
    item.shown = false;
    this.requestUpdate();
    window.setTimeout(() => {
      this.items = this.items.filter((i) => i.id !== id);
    }, 200);
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    this.timers.forEach((t) => window.clearTimeout(t));
    this.timers.clear();
    this.items = [];
  }

  protected override render() {
    return html`<div class="stack" role="status" aria-live="polite">
      ${repeat(
        this.items,
        (i) => i.id,
        (i) =>
          html`<div class="toast ${i.shown ? "shown" : ""}">
            <span class="message">${i.message}</span>
            ${i.action
              ? html`<button
                  type="button"
                  class="action"
                  @click=${() => {
                    i.action!.run();
                    this.hide(i.id);
                  }}
                >
                  ${i.action.text}
                </button>`
              : ""}
          </div>`,
      )}
    </div>`;
  }

  static override styles = [
    tokens,
    shared,
    css`
      :host {
        display: block;
        pointer-events: none;
      }
      :host(.page) {
        position: fixed;
        left: 0;
        right: 0;
        bottom: calc(var(--kc-safe-bottom) + var(--kc-space-4) + var(--kc-toast-offset, 0px));
        z-index: 8;
      }
      .stack {
        display: grid;
        justify-items: center;
        padding: 0 var(--kc-space-4);
      }
      .toast {
        grid-area: 1 / 1;
        pointer-events: auto;
        display: flex;
        align-items: center;
        gap: var(--kc-space-2);
        min-height: 48px;
        width: min(100%, 560px);
        padding: var(--kc-space-1) var(--kc-space-2) var(--kc-space-1) var(--kc-space-4);
        border-radius: var(--kc-radius-s);
        background: var(--ha-color-neutral-10, #202020);
        color: var(--ha-color-on-neutral-loud, #fff);
        box-shadow: 0 6px 24px rgba(0, 0, 0, 0.24);
        font-size: var(--kc-font-m);
        opacity: 0;
        transform: translateY(8px);
        transition:
          opacity 150ms ease,
          transform 150ms ease;
      }
      .toast.shown {
        opacity: 1;
        transform: none;
      }
      .message {
        flex: 1;
        min-width: 0;
        padding: var(--kc-space-2) 0;
      }
      .action {
        flex: none;
        min-height: 40px;
        padding: 0 var(--kc-space-3);
        border: none;
        border-radius: var(--kc-radius-pill);
        background: transparent;
        color: var(--ha-color-primary-60, #37c8fd);
        font: inherit;
        font-weight: var(--kc-weight-medium);
        cursor: pointer;
        touch-action: manipulation;
      }
      .action:active {
        background: rgba(255, 255, 255, 0.12);
      }
      .action:focus-visible {
        outline: 2px solid #fff;
        outline-offset: -2px;
      }
      @media (prefers-reduced-motion: reduce) {
        .toast {
          transform: none;
        }
      }
    `,
  ];
}

define("kc-toast-stack", KcToastStack);
