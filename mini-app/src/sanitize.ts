// ============================================================
// Image sanitizer — re-encodes via Canvas to drop EXIF + any other
// container metadata (GPS coordinates, camera serial, timestamps, IPTC,
// XMP, ICC profiles). The peer receives only raw pixel data.
//
// Returns the new bytes + the chosen output MIME.
// ============================================================

const MAX_DIMENSION = 4096;          // safety cap
const JPEG_QUALITY = 0.9;

export interface SanitizedImage {
  bytes: ArrayBuffer;
  mime: string;
  width: number;
  height: number;
}

export async function stripImageMetadata(
  source: ArrayBuffer | Blob,
  hintedMime?: string,
): Promise<SanitizedImage> {
  const blob = source instanceof Blob
    ? source
    : new Blob([source], { type: hintedMime || "application/octet-stream" });

  // Prefer createImageBitmap — it doesn't apply EXIF rotation automatically,
  // so we need to also fix orientation. Pass imageOrientation: "from-image"
  // to honor the EXIF rotation (without leaking the EXIF).
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(blob, { imageOrientation: "from-image" });
  } catch {
    // Fallback for older browsers: HTMLImageElement
    bitmap = await loadViaImageElement(blob);
  }

  try {
    let { width, height } = bitmap;
    // Clamp size — avoids gigabyte canvas allocs from huge photos
    const scale = Math.min(1, MAX_DIMENSION / Math.max(width, height));
    width = Math.round(width * scale);
    height = Math.round(height * scale);

    const canvas = typeof OffscreenCanvas !== "undefined"
      ? new OffscreenCanvas(width, height)
      : (() => {
          const c = document.createElement("canvas");
          c.width = width; c.height = height;
          return c;
        })();

    const ctx = (canvas as HTMLCanvasElement | OffscreenCanvas).getContext("2d");
    if (!ctx) throw new Error("canvas 2d context unavailable");
    (ctx as CanvasRenderingContext2D).drawImage(bitmap, 0, 0, width, height);

    // Pick output: keep PNG transparency for source PNGs; JPEG for everything
    // else (smaller for photos). Strips all metadata regardless.
    const useJpeg = !((hintedMime || "").includes("png"));
    const outMime = useJpeg ? "image/jpeg" : "image/png";
    const outBlob: Blob = await canvasToBlob(canvas, outMime, useJpeg ? JPEG_QUALITY : undefined);
    return {
      bytes: await outBlob.arrayBuffer(),
      mime: outMime,
      width,
      height,
    };
  } finally {
    bitmap.close?.();
  }
}

function loadViaImageElement(blob: Blob): Promise<ImageBitmap> {
  return new Promise<ImageBitmap>((resolve, reject) => {
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = async () => {
      try {
        const bm = await createImageBitmap(img);
        URL.revokeObjectURL(url);
        resolve(bm);
      } catch (e) {
        URL.revokeObjectURL(url);
        reject(e);
      }
    };
    img.onerror = (e) => {
      URL.revokeObjectURL(url);
      reject(e);
    };
    img.src = url;
  });
}

function canvasToBlob(
  canvas: HTMLCanvasElement | OffscreenCanvas,
  mime: string,
  quality?: number,
): Promise<Blob> {
  if (canvas instanceof OffscreenCanvas) {
    return canvas.convertToBlob({ type: mime, quality });
  }
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error("canvas.toBlob returned null"))),
      mime,
      quality,
    );
  });
}
