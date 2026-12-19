// The camera viewfinder. Uses BarcodeDetector where the browser has it with
// EAN support (Chrome on Android), ZXing everywhere else (Safari, iOS).
import { css, html, LitElement, nothing, type PropertyValues } from "lit";
import { property, query, state } from "lit/decorators.js";
import { mdiCameraOff, mdiFlashlight, mdiFlashlightOff, mdiLockOutline } from "@mdi/js";
import { define, fireEvent, haptic, icon } from "../ha";
import { shared, tokens } from "../styles";
import { decodeLuminance } from "./zxing";

type CameraState = "starting" | "scanning" | "insecure" | "denied" | "nocamera" | "error";

const FORMATS = ["ean_13", "ean_8", "upc_a", "upc_e"];

/** EAN-8, UPC-A and EAN-13 carry a check digit; reject misreads. */
export const validBarcode = (code: string) => {
  if (!/^\d{6,14}$/.test(code)) return false;
  if (![8, 12, 13, 14].includes(code.length)) return true; // UPC-E: ZXing checks it.
  const digits = code.split("").map(Number);
  const check = digits.pop()!;
  const sum = digits
    .reverse()
    .reduce((acc, d, i) => acc + d * (i % 2 === 0 ? 3 : 1), 0);
  return (10 - (sum % 10)) % 10 === check;
};

interface Detector {
  detect(video: HTMLVideoElement): Promise<string | null>;
}

let nativeDetector: Promise<Detector | null> | undefined;

const createNativeDetector = (): Promise<Detector | null> => {
  const BD = (window as any).BarcodeDetector;
  if (!BD) return Promise.resolve(null);
  return BD.getSupportedFormats()
    .then((supported: string[]) => {
      const formats = FORMATS.filter((f) => supported.includes(f));
      if (!formats.includes("ean_13")) return null;
      const detector = new BD({ formats });
      return {
        detect: async (video: HTMLVideoElement) => {
          const found = await detector.detect(video);
          return found.length ? (found[0].rawValue as string) : null;
        },
      };
    })
    .catch(() => null);
};

const createZxingDetector = (): Detector => {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
  return {
    detect: async (video) => {
      const vw = video.videoWidth;
      const vh = video.videoHeight;
      if (!vw || !vh) return null;
      // Read the middle band, where the guide is, scaled down to keep it fast.
      const sw = vw * 0.9;
      const sh = vh * 0.5;
      const scale = Math.min(1, 720 / sw);
      const w = Math.round(sw * scale);
      const h = Math.round(sh * scale);
      canvas.width = w;
      canvas.height = h;
      ctx.drawImage(video, (vw - sw) / 2, (vh - sh) / 2, sw, sh, 0, 0, w, h);
      const { data } = ctx.getImageData(0, 0, w, h);
      const lum = new Uint8ClampedArray(w * h);
      for (let i = 0, j = 0; j < lum.length; i += 4, j++) {
        lum[j] = (data[i] * 77 + data[i + 1] * 150 + data[i + 2] * 29) >> 8;
      }
      return decodeLuminance(lum, w, h);
    },
  };
};

export class KcScanner extends LitElement {
  /** The camera runs only while active. */
  @property({ type: Boolean }) active = false;

  @state() private camera: CameraState = "starting";
  @state() private torch?: boolean;

  @query("video") private video?: HTMLVideoElement;

  private stream?: MediaStream;
  private detector?: Detector;
  private timer?: number;
  private run = 0;
  private last?: { code: string; at: number };

  override connectedCallback() {
    super.connectedCallback();
    document.addEventListener("visibilitychange", this.onVisibility);
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    document.removeEventListener("visibilitychange", this.onVisibility);
    this.stop();
  }

  protected override updated(changed: PropertyValues<this>) {
    if (changed.has("active")) {
      if (this.active) this.start();
      else this.stop();
    }
  }

  private onVisibility = () => {
    if (document.hidden) this.stop();
    else if (this.active) this.start();
  };

  async start() {
    this.stop();
    const run = ++this.run;
    if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) {
      this.camera = "insecure";
      return;
    }
    this.camera = "starting";
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: {
          facingMode: { ideal: "environment" },
          width: { ideal: 1920 },
          height: { ideal: 1080 },
        },
      });
      if (run !== this.run) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      this.stream = stream;
    } catch (err) {
      const name = (err as DOMException)?.name;
      this.camera =
        name === "NotAllowedError" || name === "SecurityError"
          ? "denied"
          : name === "NotFoundError" || name === "OverconstrainedError"
            ? "nocamera"
            : "error";
      return;
    }
    this.camera = "scanning";
    await this.updateComplete;
    const video = this.video!;
    video.srcObject = this.stream!;
    try {
      await video.play();
    } catch {
      // Autoplay is allowed for muted inline video; a failure here is retried by the loop.
    }
    const track = this.stream!.getVideoTracks()[0];
    const caps = (track.getCapabilities?.() ?? {}) as { torch?: boolean };
    this.torch = caps.torch ? false : undefined;
    // Ask for continuous focus where the camera supports it; close-ups need it.
    track.applyConstraints({ advanced: [{ focusMode: "continuous" } as any] }).catch(() => undefined);

    nativeDetector ??= createNativeDetector();
    this.detector = (await nativeDetector) ?? createZxingDetector();
    if (run === this.run) this.loop(run);
  }

  stop() {
    this.run++;
    window.clearTimeout(this.timer);
    this.stream?.getTracks().forEach((t) => t.stop());
    this.stream = undefined;
    if (this.video) this.video.srcObject = null;
  }

  private loop(run: number) {
    this.timer = window.setTimeout(async () => {
      if (run !== this.run) return;
      const video = this.video;
      if (video && video.readyState >= 2 && this.detector) {
        try {
          const code = await this.detector.detect(video);
          if (run === this.run && code) this.found(code);
        } catch {
          // A frame that can't be read; try the next one.
        }
      } else if (video?.paused) {
        video.play().catch(() => undefined);
      }
      if (run === this.run) this.loop(run);
    }, 120);
  }

  private found(code: string) {
    if (!validBarcode(code)) return;
    const now = Date.now();
    // The same package held in view counts once.
    if (this.last && this.last.code === code && now - this.last.at < 3000) {
      this.last.at = now;
      return;
    }
    this.last = { code, at: now };
    haptic("success");
    navigator.vibrate?.(30);
    fireEvent(this, "barcode", { value: code });
  }

  private async toggleTorch() {
    const track = this.stream?.getVideoTracks()[0];
    if (!track || this.torch === undefined) return;
    const on = !this.torch;
    try {
      await track.applyConstraints({ advanced: [{ torch: on } as any] });
      this.torch = on;
    } catch {
      this.torch = undefined;
    }
  }

  private renderProblem() {
    const problems: Record<string, [string, string, string, boolean]> = {
      insecure: [
        mdiLockOutline,
        "The camera needs a secure connection",
        "Browsers only allow the camera on https:// addresses. Open Home Assistant through its https address, for example through Home Assistant Cloud, to scan here. You can type the barcode instead.",
        false,
      ],
      denied: [
        mdiCameraOff,
        "Camera access is off",
        "Allow the camera for Home Assistant in your browser or phone settings, then try again.",
        true,
      ],
      nocamera: [mdiCameraOff, "No camera found", "Type the barcode instead.", false],
      error: [
        mdiCameraOff,
        "The camera didn't start",
        "Another app may be using it. Close it, then try again.",
        true,
      ],
    };
    const [path, title, text, retry] = problems[this.camera];
    return html`<div class="problem" role="alert">
      ${icon(path)}
      <p class="title">${title}</p>
      <p class="text">${text}</p>
      ${retry
        ? html`<button type="button" class="btn neutral" @click=${() => this.start()}>Try again</button>`
        : nothing}
    </div>`;
  }

  protected override render() {
    const live = this.camera === "scanning" || this.camera === "starting";
    return html`<div class="frame ${live ? "live" : ""}">
      ${live
        ? html`<video playsinline muted autoplay aria-hidden="true"></video>
            <div class="guide" aria-hidden="true"></div>
            ${this.torch !== undefined
              ? html`<button
                  type="button"
                  class="torch"
                  aria-pressed=${this.torch ? "true" : "false"}
                  aria-label="Torch"
                  @click=${this.toggleTorch}
                >
                  ${icon(this.torch ? mdiFlashlight : mdiFlashlightOff)}
                </button>`
              : nothing}
            <p class="hint">
              ${this.camera === "starting" ? "Starting the camera…" : "Hold the barcode inside the frame"}
            </p>`
        : this.renderProblem()}
    </div>`;
  }

  static override styles = [
    tokens,
    shared,
    css`
      :host {
        display: block;
      }
      .frame {
        position: relative;
        aspect-ratio: 4 / 3;
        border-radius: var(--kc-radius-xl);
        overflow: hidden;
        background: var(--kc-fill);
        isolation: isolate;
      }
      .frame.live {
        background: #000;
      }
      video {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .guide {
        position: absolute;
        left: 8%;
        right: 8%;
        top: 28%;
        bottom: 28%;
        border-radius: var(--kc-radius-l);
        box-shadow: 0 0 0 100vmax rgba(0, 0, 0, 0.35);
        outline: 2px solid rgba(255, 255, 255, 0.9);
        pointer-events: none;
      }
      .hint {
        position: absolute;
        left: 0;
        right: 0;
        bottom: var(--kc-space-3);
        margin: 0;
        text-align: center;
        color: #fff;
        font-size: var(--kc-font-m);
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.6);
        pointer-events: none;
      }
      .torch {
        position: absolute;
        top: var(--kc-space-2);
        right: var(--kc-space-2);
        width: 44px;
        height: 44px;
        display: grid;
        place-items: center;
        border: none;
        border-radius: 50%;
        background: rgba(0, 0, 0, 0.45);
        color: #fff;
        cursor: pointer;
        touch-action: manipulation;
        transition: transform var(--kc-duration-press) var(--kc-ease-out);
      }
      .torch:active {
        transform: scale(0.95);
      }
      .torch[aria-pressed="true"] {
        background: #fff;
        color: #000;
      }
      .problem {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: var(--kc-space-2);
        padding: var(--kc-space-5);
        text-align: center;
        color: var(--kc-text-2);
        --mdc-icon-size: 32px;
      }
      .problem .title {
        margin: var(--kc-space-1) 0 0;
        color: var(--kc-text);
        font-size: var(--kc-font-l);
        font-weight: var(--kc-weight-medium);
        text-wrap: balance;
      }
      .problem .text {
        margin: 0 0 var(--kc-space-2);
        font-size: var(--kc-font-m);
        line-height: 1.45;
        max-width: 36ch;
        text-wrap: pretty;
      }
    `,
  ];
}

define("kc-scanner", KcScanner);

declare global {
  interface HTMLElementTagNameMap {
    "kc-scanner": KcScanner;
  }
}
