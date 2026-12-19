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

/** Product photos: small enough to store many, sharp enough for a 64 px thumb. */
export const productPhoto = (file: File) => jpegDataUrl(file, 800, 0.8);
