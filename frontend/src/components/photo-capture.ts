// Taking a product photo: a live square viewfinder, so what you see is what's
// saved, or a photo from the library cropped the same way. Opens over whatever
// sheet asked for it and resolves with a square JPEG `data:` URL, or null.
import { css, html, LitElement, nothing } from "lit";
import { query, state } from "lit/decorators.js";
import { mdiFlashlight, mdiFlashlightOff, mdiImageMultipleOutline } from "@mdi/js";
import { define, haptic, icon } from "../ha";
import { squareFromFile, squareJpeg } from "../photo";
import { cameraProblem, playCamera, startCamera, stopCamera, type CameraProblem } from "../scanner/camera";
import { shared, tokens } from "../styles";
import "./sheet";
import type { KcSheet } from "./sheet";

type View = "starting" | "live" | "review" | CameraProblem;

export class KcPhotoCapture extends LitElement {
  @state() private view: View = "starting";
  @state() private photo?: string;
  @state() private torch?: boolean;
  @state() private error?: string;

  @query("video") private video?: HTMLVideoElement;
  @query("kc-sheet") private sheet?: KcSheet;

  private stream?: MediaStream;
  private run = 0;
  private resolve?: (photo: string | null) => void;

  /** Open the camera and wait for a photo; null when closed without one. */
  take(): Promise<string | null> {
    this.photo = undefined;
    this.error = undefined;
    this.startCamera();
    return new Promise((resolve) => (this.resolve = resolve));
  }

  override connectedCallback() {
    super.connectedCallback();
    document.addEventListener("visibilitychange", this.onVisibility);
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    document.removeEventListener("visibilitychange", this.onVisibility);
    this.stopCamera();
  }

  private onVisibility = () => {
    if (document.hidden) this.stopCamera();
    else if (this.view === "live" || this.view === "starting") this.startCamera();
  };

  private async startCamera() {
    this.stopCamera();
    const run = ++this.run;
    this.view = "starting";
    const stream = await startCamera();
    if (run !== this.run) {
      if (typeof stream !== "string") stopCamera(stream);
      return;
    }
    if (typeof stream === "string") {
      this.view = stream;
      return;
    }
    this.stream = stream;
    this.view = "live";
    await this.updateComplete;
    const track = await playCamera(this.video!, stream);
    const caps = (track?.getCapabilities?.() ?? {}) as { torch?: boolean };
    this.torch = caps.torch ? false : undefined;
  }

  private stopCamera() {
    this.run++;
    stopCamera(this.stream);
    this.stream = undefined;
    this.torch = undefined;
    if (this.video) this.video.srcObject = null;
  }

  private shoot() {
    const video = this.video;
    if (!video?.videoWidth) return;
    // The viewfinder shows the middle square of the frame; save exactly that.
    this.photo = squareJpeg(video, video.videoWidth, video.videoHeight);
    haptic("light");
    this.stopCamera();
    this.view = "review";
  }

  private async fromLibrary(ev: Event) {
    const input = ev.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = "";
    if (!file) return;
    try {
      this.photo = await squareFromFile(file);
      this.error = undefined;
      this.stopCamera();
      this.view = "review";
    } catch {
      this.error = "Couldn't open that photo. Try another one.";
    }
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

  private finish(photo: string | null) {
    const resolve = this.resolve;
    this.resolve = undefined;
    this.stopCamera();
    resolve?.(photo);
    if (photo) this.sheet?.close();
  }

  protected override render() {
    const live = this.view === "live" || this.view === "starting";
    return html`<kc-sheet open heading="Product photo" @closed=${() => this.finish(null)}>
      <div class="frame ${live || this.view === "review" ? "dark" : ""}">
        ${this.view === "review" && this.photo
          ? html`<img src=${this.photo} alt="The photo you took" />`
          : live
            ? html`<video
                  playsinline
                  muted
                  autoplay
                  aria-hidden="true"
                  @playing=${(ev: Event) => (ev.target as HTMLElement).classList.add("playing")}
                ></video>
                ${this.view === "starting" ? html`<p class="hint">Starting the camera…</p>` : nothing}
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
                  : nothing}`
            : cameraProblem(this.view as CameraProblem, "Choose a photo from the library instead.", () =>
                this.startCamera(),
              )}
      </div>
      ${this.error ? html`<p class="notice error" role="alert">${this.error}</p>` : nothing}

      ${this.view === "review"
        ? html`<div class="controls review">
            <button type="button" class="btn neutral big" @click=${() => this.startCamera()}>Retake</button>
            <button type="button" class="btn filled big" @click=${() => this.finish(this.photo ?? null)}>
              Use photo
            </button>
          </div>`
        : html`<div class="controls">
            <label class="btn neutral library">
              ${icon(mdiImageMultipleOutline)} Library
              <input type="file" accept="image/*" @change=${this.fromLibrary} />
            </label>
            <button
              type="button"
              class="shutter"
              aria-label="Take photo"
              ?disabled=${this.view !== "live"}
              @click=${this.shoot}
            ></button>
            <span class="spacer"></span>
          </div>`}
    </kc-sheet>`;
  }

  static override styles = [
    tokens,
    shared,
    css`
      .frame {
        position: relative;
        aspect-ratio: 1;
        width: min(100%, 60vh);
        margin: 0 auto;
        border-radius: var(--kc-radius-xl);
        overflow: hidden;
        background: var(--kc-fill);
        isolation: isolate;
      }
      .frame.dark {
        background: #000;
      }
      video,
      img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      /* The picture fades up from black once the camera delivers it. The photo
         you took shows at once: it is the frame you just saw. */
      video {
        opacity: 0;
        transition: opacity 200ms ease-out;
      }
      video.playing {
        opacity: 1;
      }
      .hint {
        position: absolute;
        inset: auto 0 var(--kc-space-3);
        margin: 0;
        text-align: center;
        color: #fff;
        font-size: var(--kc-font-m);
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
      .controls {
        display: grid;
        grid-template-columns: 1fr auto 1fr;
        align-items: center;
        gap: var(--kc-space-3);
        margin-top: var(--kc-space-5);
      }
      .controls.review {
        grid-template-columns: 1fr 1fr;
      }
      .library {
        justify-self: start;
        position: relative;
      }
      .library input {
        position: absolute;
        width: 1px;
        height: 1px;
        opacity: 0;
        pointer-events: none;
      }
      .library:focus-within:has(input:focus-visible) {
        outline: 2px solid var(--kc-primary);
        outline-offset: 2px;
      }
      .shutter {
        width: 72px;
        height: 72px;
        border-radius: 50%;
        border: 4px solid var(--kc-text);
        background: var(--kc-primary);
        background-clip: content-box;
        padding: 4px;
        cursor: pointer;
        touch-action: manipulation;
        transition: transform var(--kc-duration-press) var(--kc-ease-out);
      }
      .shutter:active:not(:disabled) {
        transform: scale(0.95);
      }
      .shutter:disabled {
        opacity: 0.4;
        cursor: default;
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
      }
      @media (prefers-reduced-motion: reduce) {
        .torch:active,
        .shutter:active:not(:disabled) {
          transform: none;
        }
      }
      .problem .text {
        margin: 0 0 var(--kc-space-2);
        font-size: var(--kc-font-m);
        line-height: 1.45;
        max-width: 36ch;
      }
    `,
  ];
}

define("kc-photo-capture", KcPhotoCapture);

/**
 * Take a product photo. The camera opens on top of whatever is showing and is
 * removed again once it closes.
 */
export const takeProductPhoto = async (): Promise<string | null> => {
  const capture = document.createElement("kc-photo-capture") as KcPhotoCapture;
  document.body.append(capture);
  await capture.updateComplete;
  try {
    return await capture.take();
  } finally {
    // Let the sheet finish closing before it goes.
    window.setTimeout(() => capture.remove(), 400);
  }
};

declare global {
  interface HTMLElementTagNameMap {
    "kc-photo-capture": KcPhotoCapture;
  }
}
