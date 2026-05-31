// ============================================================
// TURN credentials prefetch & cache.
//
// Fetching HMAC TURN credentials on first user-click adds 200-500ms
// of network RTT to the "Join voice" handshake. We instead start the
// fetch as soon as the user enters a session, hold the result for the
// remaining TTL (≈900s), and serve it instantly on demand.
// ============================================================

import { api } from "./api";

interface CachedCreds {
  iceServers: RTCIceServer[];
  expiresAt: number; // epoch ms
  inflight: Promise<RTCIceServer[]> | null;
}

const cache: CachedCreds = { iceServers: [], expiresAt: 0, inflight: null };

// Refresh ~60s before actual expiry so a long-running session never hits
// a stale token boundary mid-call.
const REFRESH_SLACK_MS = 60_000;

function isFresh(): boolean {
  return cache.iceServers.length > 0 && Date.now() < cache.expiresAt - REFRESH_SLACK_MS;
}

/** Kick off a fetch if we don't have fresh credentials. Idempotent. */
export function prefetchTurnCredentials(): void {
  if (isFresh() || cache.inflight) return;
  cache.inflight = (async () => {
    try {
      const res = await api.getTurnCredentials();
      const ttlMs = (res.ttl ?? 900) * 1000;
      cache.iceServers = res.iceServers ?? [];
      cache.expiresAt = Date.now() + ttlMs;
      return cache.iceServers;
    } catch (err) {
      console.error("[TURN] prefetch failed:", err);
      // Leave previous (possibly empty) credentials in cache; the caller
      // can decide whether to fall back to plain STUN.
      throw err;
    } finally {
      cache.inflight = null;
    }
  })();
}

/**
 * Get TURN credentials, awaiting any in-flight prefetch. Always resolves;
 * if fetching fails entirely, returns a STUN-only fallback list.
 */
export async function getTurnCredentials(): Promise<RTCIceServer[]> {
  if (isFresh()) return cache.iceServers;
  if (cache.inflight) {
    try { return await cache.inflight; } catch { /* fallthrough */ }
  }
  // Trigger a fresh fetch
  try {
    prefetchTurnCredentials();
    if (cache.inflight) return await cache.inflight;
  } catch { /* fallthrough to STUN */ }
  if (cache.iceServers.length > 0) return cache.iceServers;
  return [
    { urls: "stun:stun.l.google.com:19302" },
    { urls: "stun:stun1.l.google.com:19302" },
  ];
}

/** Hard-clear the cache (used on session destroy / logout). */
export function clearTurnCache(): void {
  cache.iceServers = [];
  cache.expiresAt = 0;
  cache.inflight = null;
}
