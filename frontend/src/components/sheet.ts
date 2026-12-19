// A modal sheet: from the bottom on phones, from the side on wide screens.
// Built on the native <dialog>, so focus, Escape and the inert page come from
// the browser. Home Assistant's ha-dialog and ha-bottom-sheet are lazy-loaded
// and have changed API several times, so Kitchen doesn't depend on them.
import { css, html, LitElement, unsafeCSS, type PropertyValues } from "lit";
import { property, query } from "lit/decorators.js";
import { mdiClose } from "@mdi/js";
import { define, fireEvent, iconButton } from "../ha";
import { shared, tokens } from "../styles";
import { enablePressStates, SHEET_IN, SHEET_OUT } from "../motion";
import { KcToastStack, pushToastHost, removeToastHost, toast, type ToastHost, type ToastOptions } from "./toast";

const NARROW = "(max-width: 600px)";
const narrowCss = unsafeCSS(NARROW);
const DURATION_IN = unsafeCSS(`${SHEET_IN}ms`);
const DURATION_OUT = unsafeCSS(`${SHEET_OUT}ms`);

export class KcSheet extends LitElement implements ToastHost {
  @property({ type: Boolean, reflect: true }) open = false;
  @property() heading = "";
  /** Hide the heading text but keep it as the dialog's name. */
  @property({ type: Boolean, attribute: "hide-heading" }) hideHeading = false;

  constructor() {
    super();
    enablePressStates(this);
  }

  override connectedCallback() {
    super.connectedCallback();
    this.toggleAttribute("no-footer", !this.querySelector(":scope > [slot=footer]"));
  }

  @query("dialog") private dialog!: HTMLDialogElement;
  @query(".panel") private panel!: HTMLElement;
  @query("kc-toast-stack") private toasts!: KcToastStack;

  private closing?: number;
  private drag?: { y: number; t: number; dy: number; id: number; from: number };

  showToast(options: ToastOptions) {
    this.toasts?.showToast(options);
  }

  /** Close with the exit animation; fires `closed` when done. */
  close() {
    if (!this.dialog?.open || this.closing) return;
    this.dataset.state = "closing";
    this.drag = undefined;
    this.panel.style.transition = "";
    this.panel.style.transform = "";
    // A toast still showing here (say "Used up …" with its Undo) moves to the
    // page instead of leaving with the sheet.
    const toasts = this.toasts?.release() ?? [];
    removeToastHost(this);
    toasts.forEach((t) => toast(t));
    this.closing = window.setTimeout(() => {
      this.closing = undefined;
      this.dialog.close();
      delete this.dataset.state;
      this.open = false;
      fireEvent(this, "closed");
    }, SHEET_OUT);
  }

  private show() {
    if (this.closing) {
      // Opened again while closing: turn around from where it is.
      window.clearTimeout(this.closing);
      this.closing = undefined;
    } else if (this.dialog.open) {
      return;
    } else {
      this.dataset.state = "entering";
      this.dialog.showModal();
      // Settle the start position now, so the transition starts on this frame.
      void getComputedStyle(this.panel).transform;
    }
    removeToastHost(this);
    pushToastHost(this);
    this.dataset.state = "open";
  }

  protected override updated(changed: PropertyValues<this>) {
    if (!changed.has("open")) return;
    if (this.open) this.show();
    else this.close();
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
    if (!matchMedia(NARROW).matches || this.drag || this.closing || ev.button !== 0) return;
    if ((ev.target as HTMLElement).closest("button, a, input, ha-icon-button")) return;
    // Caught while still sliding in: hold it where it is.
    const from = Math.max(0, new DOMMatrix(getComputedStyle(this.panel).transform).m42);
    this.drag = { y: ev.clientY, t: performance.now(), dy: 0, id: ev.pointerId, from };
    (ev.currentTarget as HTMLElement).setPointerCapture(ev.pointerId);
    this.panel.style.transition = "none";
    if (from) this.panel.style.transform = `translateY(${from}px)`;
  }

  private onPointerMove(ev: PointerEvent) {
    if (!this.drag || ev.pointerId !== this.drag.id) return;
    const dy = ev.clientY - this.drag.y;
    this.drag.dy = dy;
    // Dragging up past the top meets more and more resistance.
    const y = this.drag.from + dy;
    const offset = y > 0 ? y : -Math.sqrt(-y) * 2;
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
          delete this.dataset.state;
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
            <h2 class=${this.hideHeading ? "visually-hidden" : ""}>
              <span class="heading-text">${this.heading}</span><slot name="heading-end"></slot>
            </h2>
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
        /* clip, not hidden: a hidden box can still be scrolled, and WebKit scrolls
           it to show the focused close button while the panel is still below the
           screen, which throws the panel up past its place until the slide ends.
           hidden stays as the fallback for iOS before 16. */
        overflow: hidden;
        overflow: clip;
        color: var(--kc-text);
      }
      dialog::backdrop {
        background: transparent;
      }
      /* The scrim and the panel move as one: same duration, same curve. */
      .scrim {
        position: absolute;
        inset: 0;
        background: rgba(0, 0, 0, 0.4);
        opacity: 0;
        transition: opacity ${DURATION_IN} var(--kc-ease-drawer);
      }
      .panel {
        position: absolute;
        display: flex;
        flex-direction: column;
        background: var(--kc-surface);
        box-shadow: 0 8px 40px rgba(0, 0, 0, 0.24);
        transition: transform ${DURATION_IN} var(--kc-ease-drawer);
        overflow: hidden;
        overflow: clip;
        isolation: isolate;
      }
      :host([data-state="open"]) .scrim {
        opacity: 1;
      }
      :host([data-state="closing"]) .scrim,
      :host([data-state="closing"]) .panel {
        transition-duration: ${DURATION_OUT};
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
          /* Surface below the bottom edge, so pulling the sheet up opens no gap. */
          box-shadow:
            0 120px 0 0 var(--kc-surface),
            0 8px 40px rgba(0, 0, 0, 0.24);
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
        display: flex;
        align-items: center;
        gap: var(--kc-space-2);
        margin: 0;
        font-size: var(--kc-font-xl);
        font-weight: var(--kc-weight-normal);
        line-height: 1.25;
      }
      .heading-text {
        min-width: 0;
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

      /* Reduced motion: a short fade, no slide. */
      @media (prefers-reduced-motion: reduce) {
        .panel {
          transform: none;
          opacity: 0;
        }
        .panel,
        .scrim,
        :host([data-state="closing"]) .panel,
        :host([data-state="closing"]) .scrim {
          transition: opacity var(--kc-duration-fast) ease-out;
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
