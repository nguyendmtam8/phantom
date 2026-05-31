// ============================================================
// Phantom client singletons — wire the verified shared core to the device
// ============================================================
//
// Composes the platform-agnostic shared core (apiClient, wsClient, AuthManager)
// with device adapters (secure storage) and runtime config (env). This is the
// single place the app reaches the backend.
//
// NEEDS DEVICE VALIDATION: exercises real network + secure storage; runnable
// only against a reachable backend on a dev build.

import "../platform/cryptoPolyfill"; // must load before any crypto use

import { API_BASE, WS_URL } from "@/config/env";
import { createApiClient } from "@shared/apiClient";
import { PhantomWsClient } from "@shared/wsClient";
import { AuthManager, type AuthSession } from "@shared/authManager";

import { secureStore } from "../platform/secureStore";
import { subscribeContactWarnings } from "../lib/contactWarnings";

export type SharedAuthSession = AuthSession;

// The api/ws token providers reference `auth` lazily — their closures only run
// during a request/connection, by which time `auth` is initialized — so the
// forward reference below is safe and avoids a separate token-holder module.
export const api = createApiClient({
  baseUrl: API_BASE,
  getAuthToken: () => auth.currentToken(),
});

export const auth = new AuthManager({ api, store: secureStore });

export const ws = new PhantomWsClient({
  wsUrl: WS_URL,
  getAuthToken: () => auth.currentToken(),
});

// Always-on: ingest device-lifecycle fanout into the local contact-warning inbox.
subscribeContactWarnings(ws);

// Hard ceiling on the whole online flow (identity restore/register + token +
// WS auth). Without this, a stalled REST call or a WS that never returns
// `auth_ok` would leave every screen stuck on "connecting…" forever.
const CONNECT_TIMEOUT_MS = 20000;

function withTimeout<T>(promise: Promise<T>, ms: number, code: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(code)), ms);
    promise.then(
      (v) => {
        clearTimeout(timer);
        resolve(v);
      },
      (e) => {
        clearTimeout(timer);
        reject(e);
      },
    );
  });
}

/**
 * Bring the client online: restore or create an app-owned identity, obtain a
 * token, then open the authenticated WebSocket. Returns the active session.
 * Rejects with `connect_timeout` if the flow stalls, so callers can show an
 * error + retry instead of hanging.
 */
export async function connect(opts: { displayName?: string } = {}): Promise<AuthSession> {
  return withTimeout(connectInner(opts), CONNECT_TIMEOUT_MS, "connect_timeout");
}

async function connectInner(opts: { displayName?: string }): Promise<AuthSession> {
  let session = await auth.init();
  if (!session || !(await auth.hasValidSession())) {
    const identity = await auth.loadIdentity();
    session = identity ? await auth.login() : await auth.registerNewIdentity(opts);
  }
  ws.connect();
  await ws.whenAuthenticated();
  return session;
}
