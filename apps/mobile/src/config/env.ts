// ============================================================
// Native client runtime configuration
// ============================================================
//
// Replaces the Mini App's same-origin assumptions (`API_BASE = ""` and
// `ws://${location.host}/ws`) with explicit, configurable endpoints. A native
// app has no "current origin", so the backend base URL must be provided.
//
// Configure via EXPO_PUBLIC_* env vars (Metro inlines these at build time):
//   EXPO_PUBLIC_API_BASE   e.g. https://phantom.example.com
//   EXPO_PUBLIC_WS_URL     optional explicit ws/wss URL; derived from API base
//                          when omitted.
//
// Default targets the deployed Railway backend so `expo start` and standalone
// builds reach it with no extra config. Override with EXPO_PUBLIC_API_BASE for
// local dev (e.g. http://10.0.2.2:3001 for an Android emulator → host machine).

const DEFAULT_API_BASE = "https://phantom-api-production-05e7.up.railway.app";

function readEnv(value: string | undefined): string | undefined {
  return typeof value === "string" && value.length > 0 ? value : undefined;
}

/** Absolute REST base URL, no trailing slash. */
export const API_BASE: string = (readEnv(process.env.EXPO_PUBLIC_API_BASE) ?? DEFAULT_API_BASE)
  .replace(/\/+$/, "");

/** Derive a ws(s):// URL from an http(s):// base. */
function deriveWsUrl(apiBase: string): string {
  const wsBase = apiBase.replace(/^http(s?):\/\//i, (_m, secure: string) => `ws${secure}://`);
  return `${wsBase}/ws`;
}

/** Absolute WebSocket URL for realtime signaling. */
export const WS_URL: string = readEnv(process.env.EXPO_PUBLIC_WS_URL) ?? deriveWsUrl(API_BASE);
