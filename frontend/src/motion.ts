// Motion shared by the panel and the cards. CSS tokens live in styles.ts;
// these are the same values for code that times or drives an animation.
import type { ReactiveController, ReactiveControllerHost } from "lit";

/** Sheets: in like Home Assistant's bottom sheet, out a little faster. */
export const SHEET_IN = 300;
export const SHEET_OUT = 200;
export const EASE_DRAWER = "cubic-bezier(0.32, 0.72, 0, 1)";
export const EASE_IN_OUT = "cubic-bezier(0.4, 0, 0.2, 1)";

export const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

const noop = () => undefined;

/**
 * iOS (Safari and the Companion app's web view) shows :active press states only
 * under an element that listens for touches.
 */
export const enablePressStates = (el: HTMLElement) =>
  el.addEventListener("touchstart", noop, { passive: true });

/**
 * Moves list items to their new places when the data under a list changes, so
 * a row that goes or comes doesn't make the rest jump: measures before the host
 * renders and plays a transform from the old place after (FLIP).
 *
 * Items carry `data-flip="<stable key>"`; an item inside another one moves with
 * it. A box around items (`data-flip-box="<key>"`, a card with rounded corners)
 * that grows or shrinks shows its new bottom edge with a clip that travels with
 * the rows, instead of cutting them off.
 *
 * Only changes of `source` animate. The first data, and renders for anything
 * else (a tab, a search), show at once.
 */
export class ListMotion implements ReactiveController {
  private seen?: unknown;
  private items?: Map<string, DOMRect>;
  private boxes?: Map<string, number>;
  /** Running animations, with what to undo when they end. */
  private running = new Map<Animation, (() => void) | undefined>();

  constructor(
    private host: ReactiveControllerHost & { renderRoot: ParentNode },
    private source: () => unknown,
  ) {
    host.addController(this);
  }

  private all(attr: "flip" | "flip-box") {
    return [...this.host.renderRoot.querySelectorAll<HTMLElement>(`[data-${attr}]`)];
  }

  hostUpdate() {
    const data = this.source();
    if (data === this.seen) return;
    const first = this.seen === undefined;
    this.seen = data;
    if (first || data === undefined) return;
    // Measure where things are now, mid-animation included, then stop what runs.
    this.items = new Map(this.all("flip").map((el) => [el.dataset.flip!, el.getBoundingClientRect()]));
    this.boxes = new Map(
      this.all("flip-box").map((el) => [el.dataset.flipBox!, el.getBoundingClientRect().height]),
    );
    this.running.forEach((done, animation) => {
      animation.cancel();
      done?.();
    });
    this.running.clear();
  }

  hostUpdated() {
    const before = this.items;
    const beforeBoxes = this.boxes;
    this.items = this.boxes = undefined;
    if (!before?.size || !beforeBoxes) return;
    const reduce = reducedMotion();
    const height = window.innerHeight;

    // Read everything first, then write: one layout.
    const items = this.all("flip");
    const after = items.map((el) => el.getBoundingClientRect());
    const boxes = this.all("flip-box");
    const boxAfter = boxes.map((el) => el.getBoundingClientRect().height);
    const radii = boxes.map((el) => getComputedStyle(el).borderBottomLeftRadius);
    const moved = new Map<HTMLElement, number>();
    items.forEach((el, i) => {
      const old = before.get(el.dataset.flip!);
      if (old) moved.set(el, old.top - after[i].top);
    });

    items.forEach((el, i) => {
      const parent = el.parentElement?.closest<HTMLElement>("[data-flip]");
      if (!moved.has(el)) {
        // New: fade in, unless it arrives inside something that does.
        if (parent && !moved.has(parent)) return;
        this.play(el, [{ opacity: 0 }, { opacity: 1 }], 200, "ease-out");
        return;
      }
      if (reduce) return;
      const dy = moved.get(el)! - (parent ? (moved.get(parent) ?? 0) : 0);
      const rect = after[i];
      const offscreen =
        (rect.bottom < 0 && rect.bottom + dy < 0) || (rect.top > height && rect.top + dy > height);
      if (Math.abs(dy) < 1 || offscreen) return;
      this.play(el, [{ transform: `translateY(${dy}px)` }, { transform: "none" }]);
    });

    if (reduce) return;
    boxes.forEach((box, i) => {
      const old = beforeBoxes.get(box.dataset.flipBox!);
      if (old === undefined) return;
      const d = Math.round(old - boxAfter[i]);
      if (Math.abs(d) < 1) return;
      const clip = (bottom: number) => `inset(0 0 ${bottom}px 0 round ${radii[i]})`;
      if (d > 0) {
        // Shrinking: keep the old size for the length of the clip, without
        // moving what comes after it.
        box.style.height = `${old}px`;
        box.style.marginBottom = `${-d}px`;
        this.play(box, [{ clipPath: clip(0) }, { clipPath: clip(d) }], 250, EASE_IN_OUT, () => {
          box.style.height = "";
          box.style.marginBottom = "";
        });
      } else {
        this.play(box, [{ clipPath: clip(-d) }, { clipPath: clip(0) }]);
      }
    });
  }

  private play(
    el: HTMLElement,
    keyframes: Keyframe[],
    duration = 250,
    easing = EASE_IN_OUT,
    done?: () => void,
  ) {
    const animation = el.animate(keyframes, { duration, easing });
    this.running.set(animation, done);
    animation.addEventListener("finish", () => {
      if (!this.running.delete(animation)) return;
      done?.();
    });
  }
}
