// A modal sheet: from the bottom on phones, from the side on wide screens.
// Built on the native <dialog>, so focus, Escape and the inert page come from
// the browser. Home Assistant's ha-dialog and ha-bottom-sheet are lazy-loaded
// and have changed API several times, so Kitchen doesn't depend on them.
import { css, html, LitElement, unsafeCSS, type PropertyValues } from "lit";
import { property, query } from "lit/decorators.js";
import { mdiClose } from "@mdi/js";
import { define, fireEvent, iconButton } from "../ha";
import { shared, tokens } from "../styles";
import { KcToastStack, pushToastHost, removeToastHost, type ToastHost, type ToastOptions } from "./toast";

const NARROW = "(max-width: 600px)";
const narrowCss = unsafeCSS(NARROW);
const DURATION_IN = 300;
const DURATION_OUT = 200;

export class KcSheet extends LitElement implements ToastHost {
  @property({ type: Boolean, reflect: true }) open = false;
  @property() heading = "";
  /** Hide the heading text but keep it as the dialog's name. */
  @property({ type: Boolean, attribute: "hide-heading" }) hideHeading = false;

  override connectedCallback() {
    super.connectedCallback();
    this.toggleAttribute("no-footer", !this.querySelector(":scope > [slot=footer]"));
  }

  @query("dialog") private dialog!: HTMLDialogElement;
  @query(".panel") private panel!: HTMLElement;
  @query("kc-toast-stack") private toasts!: KcToastStack;

  private closing?: number;
  private drag?: { y: number; t: number; dy: number; id: number };

  showToast(options: ToastOptions) {
    this.toasts?.showToast(options);
  }

  /** Close with the exit animation; fires `closed` when done. */
  close() {
    if (!this.dialog?.open || this.closing) return;
    this.dataset.state = "closing";
    removeToastHost(this);
    this.panel.style.transform = "";
    this.closing = window.setTimeout(() => {
      this.closing = undefined;
      this.dialog.close();
      delete this.dataset.state;
      this.open = false;
      fireEvent(this, "closed");
    }, DURATION_OUT);
  }

  protected override updated(changed: PropertyValues<this>) {
    if (!changed.has("open")) return;
    if (this.open && !this.dialog.open) {
      window.clearTimeout(this.closing);
      this.closing = undefined;
      this.dataset.state = "entering";
      this.dialog.showModal();
      pushToastHost(this);
      // Two frames, so the start position paints before the transition.
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          if (this.dataset.state === "entering") this.dataset.state = "open";
        }),
      );
    } else if (!this.open && this.dialog.open) {
      this.open = true;
      this.close();
    }
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    removeToastHost(this);
    window.clearTimeout(this.closing);
  }

  private onCancel(ev: Event) {
    ev.preventDefault();
    this.close();
  }

  // Drag down on the handle or header to dismiss: follows the finger, and a
  // quick flick is enough.
  private onPointerDown(ev: PointerEvent) {
    if (!matchMedia(NARROW).matches || this.drag || ev.button !== 0) return;
    if ((ev.target as HTMLElement).closest("button, a, input, ha-icon-button")) return;
    this.drag = { y: ev.clientY, t: performance.now(), dy: 0, id: ev.pointerId };
    (ev.currentTarget as HTMLElement).setPointerCapture(ev.pointerId);
    this.panel.style.transition = "none";
  }

  private onPointerMove(ev: PointerEvent) {
    if (!this.drag || ev.pointerId !== this.drag.id) return;
    const dy = ev.clientY - this.drag.y;
    this.drag.dy = dy;
    // Dragging up past the top meets more and more resistance.
    const offset = dy > 0 ? dy : -Math.sqrt(-dy) * 2;
    this.panel.style.transform = `translateY(${offset}px)`;
  }

  private onPointerUp(ev: PointerEvent) {
    if (!this.drag || ev.pointerId !== this.drag.id) return;
    const { dy, t } = this.drag;
    this.drag = undefined;
    this.panel.style.transition = "";
    const velocity = dy / (performance.now() - t);
    if (dy > 120 || (dy > 10 && velocity > 0.5)) {
      this.close();
    } else {
      this.panel.style.transform = "";
    }
  }

  protected override render() {
    return html`<dialog
      aria-label=${this.heading}
      @cancel=${this.onCancel}
      @close=${() => {
        // Closed by the browser (for example Escape twice): keep state in sync.
        if (this.open && !this.closing) {
          this.open = false;
          removeToastHost(this);
          fireEvent(this, "closed");
        }
      }}
    >
      <div class="scrim" @click=${() => this.close()}></div>
      <div class="panel">
        <div
          class="top"
          @pointerdown=${this.onPointerDown}
          @pointermove=${this.onPointerMove}
          @pointerup=${this.onPointerUp}
          @pointercancel=${this.onPointerUp}
        >
          <div class="handle" aria-hidden="true"></div>
          <header>
            <h2 class=${this.hideHeading ? "visually-hidden" : ""}>${this.heading}</h2>
            <slot name="header-actions"></slot>
            ${iconButton(mdiClose, "Close", () => this.close(), "close")}
          </header>
        </div>
        <div class="body"><slot></slot></div>
        <div class="footer">
          <slot
            name="footer"
            @slotchange=${(ev: Event) =>
              this.toggleAttribute(
                "no-footer",
                !(ev.target as HTMLSlotElement).assignedElements().length,
              )}
          ></slot>
        </div>
        <kc-toast-stack class="toasts"></kc-toast-stack>
      </div>
    </dialog>`;
  }

  static override styles = [
    tokens,
    shared,
    css`
      dialog {
        position: fixed;
        inset: 0;
        width: 100%;
        height: 100%;
        max-width: none;
        max-height: none;
        margin: 0;
        padding: 0;
        border: none;
        background: transparent;
        overflow: hidden;
        color: var(--kc-text);
      }
      dialog::backdrop {
        background: transparent;
      }
      .scrim {
        position: absolute;
        inset: 0;
        background: rgba(0, 0, 0, 0.4);
        opacity: 0;
        transition: opacity ${DURATION_IN}ms ease;
      }
      .panel {
        position: absolute;
        display: flex;
        flex-direction: column;
        background: var(--kc-surface);
        box-shadow: 0 8px 40px rgba(0, 0, 0, 0.24);
        transition: transform ${DURATION_IN}ms var(--kc-ease-drawer);
        overflow: hidden;
        isolation: isolate;
      }
      :host([data-state="open"]) .scrim {
        opacity: 1;
      }
      :host([data-state="closing"]) .scrim {
        opacity: 0;
        transition-duration: ${DURATION_OUT}ms;
      }
      :host([data-state="closing"]) .panel {
        transition-duration: ${DURATION_OUT}ms;
      }

      /* Phones: a bottom sheet. */
      @media ${narrowCss} {
        .panel {
          left: 0;
          right: 0;
          bottom: 0;
          max-height: calc(100dvh - var(--kc-safe-top) - var(--kc-space-6));
          border-radius: var(--kc-radius-sheet) var(--kc-radius-sheet) 0 0;
          transform: translateY(100%);
        }
        .footer {
          padding-bottom: calc(var(--kc-space-3) + var(--kc-safe-bottom));
        }
        :host([no-footer]) .body {
          padding-bottom: calc(var(--kc-space-5) + var(--kc-safe-bottom));
        }
      }
      /* Wide screens: a side sheet. */
      @media not ${narrowCss} {
        .panel {
          top: 0;
          right: 0;
          bottom: 0;
          width: min(440px, 100vw);
          border-radius: var(--kc-radius-sheet) 0 0 var(--kc-radius-sheet);
          transform: translateX(100%);
        }
        .handle {
          display: none;
        }
      }
      :host([data-state="open"]) .panel {
        transform: none;
      }

      .top {
        flex: none;
        touch-action: none;
        user-select: none;
        -webkit-user-select: none;
      }
      @media not ${narrowCss} {
        .top {
          touch-action: auto;
        }
      }
      .handle {
        width: 36px;
        height: 4px;
        margin: var(--kc-space-2) auto 0;
        border-radius: 2px;
        background: color-mix(in srgb, var(--kc-text) 24%, transparent);
      }
      header {
        display: flex;
        align-items: center;
        gap: var(--kc-space-1);
        min-height: 56px;
        padding: 0 var(--kc-space-1) 0 var(--kc-space-5);
      }
      h2 {
        flex: 1;
        min-width: 0;
        margin: 0;
        font-size: var(--kc-font-xl);
        font-weight: var(--kc-weight-normal);
        line-height: 1.25;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      h2.visually-hidden + slot {
        flex: 1;
      }
      header .close {
        margin-left: auto;
      }
      .body {
        flex: 1 1 auto;
        min-height: 0;
        overflow-y: auto;
        overscroll-behavior: contain;
        padding: 0 var(--kc-space-5) var(--kc-space-4);
      }
      .footer {
        flex: none;
        display: flex;
        gap: var(--kc-space-2);
        padding: var(--kc-space-3) var(--kc-space-5);
        border-top: 1px solid var(--kc-divider);
      }
      :host([no-footer]) .footer {
        display: none;
      }
      .toasts {
        position: absolute;
        left: 0;
        right: 0;
        bottom: calc(var(--kc-space-4) + var(--kc-safe-bottom));
        z-index: 1;
      }

      @media (prefers-reduced-motion: reduce) {
        .panel {
          transform: none !important;
          opacity: 0;
          transition: opacity ${DURATION_IN}ms ease;
        }
        :host([data-state="open"]) .panel {
          opacity: 1;
        }
      }
    `,
  ];
}

define("kc-sheet", KcSheet);

declare global {
  interface HTMLElementTagNameMap {
    "kc-sheet": KcSheet;
  }
}
