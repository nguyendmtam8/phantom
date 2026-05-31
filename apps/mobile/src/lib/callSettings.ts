// ============================================================
// Call settings — native mirror of mini-app/src/settings.ts
// ============================================================
//
// Persisted call/WebRTC preferences consumed by the VoiceRoom call manager:
//   - alwaysRelay: force TURN relay (hide IPs; costs latency)
//   - pushToTalk: mic transmits only while held
//   - vadThreshold: voice-activity detection sensitivity (audioLevel cutoff)
//   - voiceLayout: persisted call layout (discord | zoom | telegram)
//
// Backed by expo-secure-store via prefs. Defaults match the Mini App. Values
// are read async on screen mount and cached in-module for synchronous reads by
// the call manager after the first load.

import { getPref, setPref } from "./prefs";

const KEYS = {
  alwaysRelay: "phantom-always-relay",
  pushToTalk: "phantom-push-to-talk",
  vadThreshold: "phantom-vad-threshold",
  voiceLayout: "phantom-voice-layout",
} as const;

export type VoiceLayout = "discord" | "zoom" | "telegram";

export const VAD_DEFAULT = 0.02;
export const VAD_PRESETS = { sensitive: 0.01, balanced: 0.02, strict: 0.04 } as const;
export const VOICE_LAYOUT_DEFAULT: VoiceLayout = "discord";

// In-module cache so the call manager can read synchronously after warm-up.
const cache = {
  alwaysRelay: false,
  pushToTalk: false,
  vadThreshold: VAD_DEFAULT,
  voiceLayout: VOICE_LAYOUT_DEFAULT as VoiceLayout,
};

let warmed = false;

/** Load all call settings into the cache. Call once at app/call start. */
export async function warmCallSettings(): Promise<typeof cache> {
  const [relay, ptt, vad, layout] = await Promise.all([
    getPref(KEYS.alwaysRelay),
    getPref(KEYS.pushToTalk),
    getPref(KEYS.vadThreshold),
    getPref(KEYS.voiceLayout),
  ]);
  cache.alwaysRelay = relay === "1";
  cache.pushToTalk = ptt === "1";
  const vadNum = vad ? Number.parseFloat(vad) : NaN;
  cache.vadThreshold = Number.isFinite(vadNum) ? vadNum : VAD_DEFAULT;
  cache.voiceLayout = isVoiceLayout(layout) ? layout : VOICE_LAYOUT_DEFAULT;
  warmed = true;
  return cache;
}

export function isWarmed(): boolean {
  return warmed;
}

// Synchronous cache reads (valid after warmCallSettings()).
export function getAlwaysRelayCached(): boolean {
  return cache.alwaysRelay;
}
export function getPushToTalkCached(): boolean {
  return cache.pushToTalk;
}
export function getVadThresholdCached(): number {
  return cache.vadThreshold;
}
export function getVoiceLayoutCached(): VoiceLayout {
  return cache.voiceLayout;
}

// Writers update both cache + storage.
export async function setAlwaysRelay(value: boolean): Promise<void> {
  cache.alwaysRelay = value;
  await setPref(KEYS.alwaysRelay, value ? "1" : "0");
}
export async function setPushToTalk(value: boolean): Promise<void> {
  cache.pushToTalk = value;
  await setPref(KEYS.pushToTalk, value ? "1" : "0");
}
export async function setVadThreshold(value: number): Promise<void> {
  cache.vadThreshold = value;
  await setPref(KEYS.vadThreshold, String(value));
}
export async function setVoiceLayout(value: VoiceLayout): Promise<void> {
  cache.voiceLayout = value;
  await setPref(KEYS.voiceLayout, value);
}

export async function clearVoiceLayout(): Promise<void> {
  cache.voiceLayout = VOICE_LAYOUT_DEFAULT;
  await setPref(KEYS.voiceLayout, VOICE_LAYOUT_DEFAULT);
}

function isVoiceLayout(v: unknown): v is VoiceLayout {
  return v === "discord" || v === "zoom" || v === "telegram";
}
