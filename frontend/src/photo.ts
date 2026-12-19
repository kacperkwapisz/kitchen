// Photos from the camera or the library, shrunk before they leave the phone.

/** A photo as a JPEG `data:` URL, at most `maxSide` px on its long side. */
export const jpegDataUrl = async (file: File, maxSide: number, quality = 0.85): Promise<string> => {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return canvas.toDataURL("image/jpeg", quality);
};

/** Product photos are square, and 800 px is sharp enough for any thumbnail. */
export const PRODUCT_PHOTO_SIZE = 800;

/** The middle square of an image or video frame, as a JPEG `data:` URL. */
export const squareJpeg = (
  source: CanvasImageSource,
  width: number,
  height: number,
  size = PRODUCT_PHOTO_SIZE,
) => {
  const side = Math.min(width, height);
  const out = Math.min(size, side);
  const canvas = document.createElement("canvas");
  canvas.width = out;
  canvas.height = out;
  canvas
    .getContext("2d")!
    .drawImage(source, (width - side) / 2, (height - side) / 2, side, side, 0, 0, out, out);
  return canvas.toDataURL("image/jpeg", 0.85);
};

/** A library photo cropped to its middle square, like the camera takes it. */
export const squareFromFile = async (file: File) => {
  const bitmap = await createImageBitmap(file);
  try {
    return squareJpeg(bitmap, bitmap.width, bitmap.height);
  } finally {
    bitmap.close();
  }
};
