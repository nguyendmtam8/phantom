// ============================================================
// Local user settings — kept in localStorage so they survive reloads.
// Pure value module: no React, no DOM imports.
// ============================================================

const LS_ALWAYS_RELAY = "phantom-always-relay";
const LS_PTT = "phantom-push-to-talk";
const LS_VAD = "phantom-vad-threshold";

export function getAlwaysRelay(): boolean {
  try {
    return localStorage.getItem(LS_ALWAYS_RELAY) === "1";
  } catch {
    return false;
  }
}
export function setAlwaysRelay(v: boolean): void {
  try {
    if (v) localStorage.setItem(LS_ALWAYS_RELAY, "1");
    else localStorage.removeItem(LS_ALWAYS_RELAY);
  } catch {}
}

/** Push-to-talk: when enabled, mic is muted unless spacebar/PTT button held. */
export function getPushToTalk(): boolean {
  try {
    return localStorage.getItem(LS_PTT) === "1";
  } catch {
    return false;
  }
}
export function setPushToTalk(v: boolean): void {
  try {
    if (v) localStorage.setItem(LS_PTT, "1");
    else localStorage.removeItem(LS_PTT);
  } catch {}
}

/** RMS threshold above which we report local speaking (0..0.2 range). */
export function getVadThreshold(): number {
  try {
    const raw = localStorage.getItem(LS_VAD);
    if (raw == null) return 0.035;
    const n = Number.parseFloat(raw);
    if (Number.isFinite(n) && n >= 0.005 && n <= 0.2) return n;
  } catch {}
  return 0.035;
}
export function setVadThreshold(n: number): void {
  try {
    const clamped = Math.max(0.005, Math.min(0.2, n));
    localStorage.setItem(LS_VAD, clamped.toFixed(3));
  } catch {}
}
