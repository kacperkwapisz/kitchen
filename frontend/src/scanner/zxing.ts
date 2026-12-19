// Barcode reading for browsers without BarcodeDetector (Safari and the iOS
// app's WebKit). Only the EAN/UPC readers of ZXing are bundled: they cover
// grocery packaging and keep the bundle small.
import BinaryBitmap from "@zxing/library/esm/core/BinaryBitmap";
import DecodeHintType from "@zxing/library/esm/core/DecodeHintType";
import GlobalHistogramBinarizer from "@zxing/library/esm/core/common/GlobalHistogramBinarizer";
import HybridBinarizer from "@zxing/library/esm/core/common/HybridBinarizer";
import MultiFormatUPCEANReader from "@zxing/library/esm/core/oned/MultiFormatUPCEANReader";
import RGBLuminanceSource from "@zxing/library/esm/core/RGBLuminanceSource";

const hints = new Map<DecodeHintType, unknown>();
const tryHarder = new Map<DecodeHintType, unknown>([[DecodeHintType.TRY_HARDER, true]]);
const reader = new MultiFormatUPCEANReader(hints);

let frame = 0;

/** Decode a greyscale image; returns the barcode text or null. */
export const decodeLuminance = (luminance: Uint8ClampedArray, width: number, height: number) => {
  const source = new RGBLuminanceSource(luminance, width, height);
  frame++;
  // Alternate binarizers: the global one is fast and good on sharp prints, the
  // hybrid one copes with uneven fridge lighting. Every fourth frame tries harder.
  const binarizer =
    frame % 2 ? new GlobalHistogramBinarizer(source) : new HybridBinarizer(source);
  try {
    return reader.decode(new BinaryBitmap(binarizer), frame % 4 === 0 ? tryHarder : hints).getText();
  } catch {
    return null;
  }
};
