import { IDENTITY_VERIFICATION_QR_PREFIX } from "./identityQr";

export interface IdentityQrBarcodeDetection {
  rawValue?: unknown;
  format?: unknown;
}

export interface IdentityQrBarcodeDetector {
  detect(source: CanvasImageSource): Promise<IdentityQrBarcodeDetection[]>;
}

export interface IdentityQrBarcodeDetectorConstructor {
  new(options?: { formats?: string[] }): IdentityQrBarcodeDetector;
  getSupportedFormats?: () => Promise<string[]>;
}

declare global {
  interface Window {
    BarcodeDetector?: IdentityQrBarcodeDetectorConstructor;
  }
}

export function canUseIdentityQrCameraScanner(win: Window, nav: Navigator): boolean {
  return typeof win.BarcodeDetector === "function"
    && typeof nav.mediaDevices?.getUserMedia === "function";
}

export async function createIdentityQrBarcodeDetector(win: Window): Promise<IdentityQrBarcodeDetector | null> {
  const Detector = win.BarcodeDetector;
  if (!Detector) return null;

  if (typeof Detector.getSupportedFormats === "function") {
    const formats: string[] = await Detector.getSupportedFormats().catch(() => [] as string[]);
    if (formats.length > 0 && !formats.includes("qr_code")) return null;
  }

  return new Detector({ formats: ["qr_code"] });
}

export function extractIdentityQrScanPayload(detections: Iterable<IdentityQrBarcodeDetection>): string | null {
  for (const detection of detections) {
    if (typeof detection.rawValue !== "string") continue;
    const rawValue = detection.rawValue.trim();
    if (rawValue.startsWith(IDENTITY_VERIFICATION_QR_PREFIX)) return rawValue;
  }
  return null;
}
