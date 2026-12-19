// The Companion app's own barcode scanner (iOS and Android). Home Assistant's
// frontend opens it with the `bar_code/scan` message and gets the result back
// as a `bar_code/scan_result` command; see ha-qr-scanner.ts and
// external_app/external_messaging.ts in the Home Assistant frontend.
//
// Home Assistant hands those commands only to its own listeners, so Kitchen
// watches the bus while its scanner is open and passes every message on.
import type { ExternalBus, ExternalMessage } from "../types";

export interface NativeScanner {
  notify(message: string): void;
  close(): void;
}

export const openNativeScanner = (
  bus: ExternalBus,
  texts: { title: string; description: string; alternative?: string },
  onBarcode: (code: string) => void,
  onClosed: (reason: "canceled" | "alternative_options") => void,
): NativeScanner => {
  const own = Object.prototype.hasOwnProperty.call(bus, "receiveMessage");
  const previous = bus.receiveMessage;
  let open = true;

  const restore = () => {
    if (!open) return;
    open = false;
    if (own) bus.receiveMessage = previous;
    else delete (bus as Partial<ExternalBus>).receiveMessage;
  };

  bus.receiveMessage = function (this: ExternalBus, msg: ExternalMessage) {
    if (open && msg.type === "command") {
      if (msg.command === "bar_code/scan_result") {
        onBarcode(String(msg.payload?.rawValue ?? ""));
      } else if (msg.command === "bar_code/aborted") {
        restore();
        onClosed(msg.payload?.reason === "alternative_options" ? "alternative_options" : "canceled");
      }
    }
    return previous.call(bus, msg);
  };

  bus.fireMessage({
    type: "bar_code/scan",
    payload: {
      title: texts.title,
      description: texts.description,
      ...(texts.alternative ? { alternative_option_label: texts.alternative } : {}),
    },
  });

  return {
    notify: (message) => bus.fireMessage({ type: "bar_code/notify", payload: { message } }),
    close: () => {
      if (!open) return;
      restore();
      bus.fireMessage({ type: "bar_code/close" });
    },
  };
};
