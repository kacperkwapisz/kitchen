// Opening the back camera, and what to tell people when it won't open. Shared by
// the barcode scanner and the product photo camera.
import { html, nothing } from "lit";
import { mdiCameraOff, mdiLockOutline } from "@mdi/js";
import { icon } from "../ha";

export type CameraProblem = "insecure" | "denied" | "nocamera" | "error";

/** Start the back camera, or say why it can't start. */
export const startCamera = async (): Promise<MediaStream | CameraProblem> => {
  if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) return "insecure";
  try {
    return await navigator.mediaDevices.getUserMedia({
      audio: false,
      video: {
        facingMode: { ideal: "environment" },
        width: { ideal: 1920 },
        height: { ideal: 1080 },
      },
    });
  } catch (err) {
    const name = (err as DOMException)?.name;
    return name === "NotAllowedError" || name === "SecurityError"
      ? "denied"
      : name === "NotFoundError" || name === "OverconstrainedError"
        ? "nocamera"
        : "error";
  }
};

export const stopCamera = (stream?: MediaStream) => stream?.getTracks().forEach((t) => t.stop());

/** Show a stream in a video element and ask for continuous focus, for close-ups. */
export const playCamera = async (video: HTMLVideoElement, stream: MediaStream) => {
  video.srcObject = stream;
  try {
    await video.play();
  } catch {
    // Muted inline video may autoplay; callers retry play() if it stays paused.
  }
  const track = stream.getVideoTracks()[0];
  track?.applyConstraints({ advanced: [{ focusMode: "continuous" } as any] }).catch(() => undefined);
  return track;
};

/**
 * The message for a camera that won't start. `fallback` names what to do instead,
 * such as typing the barcode or choosing a photo from the library.
 */
export const cameraProblem = (problem: CameraProblem, fallback: string, retry: () => void) => {
  const problems: Record<CameraProblem, [string, string, string, boolean]> = {
    insecure: [
      mdiLockOutline,
      "The camera needs a secure connection",
      `Browsers only allow the camera on https:// addresses. Open Home Assistant through its https address, for example through Home Assistant Cloud. ${fallback}`,
      false,
    ],
    denied: [
      mdiCameraOff,
      "Camera access is off",
      "Allow the camera for Home Assistant in your browser or phone settings, then try again.",
      true,
    ],
    nocamera: [mdiCameraOff, "No camera found", fallback, false],
    error: [
      mdiCameraOff,
      "The camera didn't start",
      "Another app may be using it. Close it, then try again.",
      true,
    ],
  };
  const [path, title, text, canRetry] = problems[problem];
  return html`<div class="problem" role="alert">
    ${icon(path)}
    <p class="title">${title}</p>
    <p class="text">${text}</p>
    ${canRetry ? html`<button type="button" class="btn neutral" @click=${retry}>Try again</button>` : nothing}
  </div>`;
};
