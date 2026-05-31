// ============================================================
// Phantom portable REST client (app-owned auth)
// ============================================================
//
// Port of mini-app/src/api.ts for native clients. Differences:
//   - No Telegram: auth is `Authorization: Phantom-App-Device-V1 <token>`
//     (the token minted by /api/native/auth/{register,login}), not X-Init-Data.
//   - Absolute base URL (native has no same-origin).
//   - Dependency-injected: `getAuthToken` supplies the current token, `fetchImpl`
//     allows testing without a network. Uses global fetch by default (RN + Node).

export const APP_AUTH_SCHEME = "Phantom-App-Device-V1";

export type SessionType = "chat" | "call" | "group";
export type SessionSecurityMode = "standard" | "verified_required";

export interface Participant {
  user_id: number;
  tg_id?: number;
  display_name: string;
  joined_at: number;
  public_key?: string;
}

export interface Session {
  id: string;
  creator_id: number;
  creator_tg_id?: number;
  invite_code: string;
  participants: Participant[];
  type: SessionType;
  max_participants: number;
  ttl_sec: number;
  created_at: number;
  expires_at: number;
  status: "active" | "destroying";
  security_mode?: SessionSecurityMode;
}

export interface IdentityDeviceRegistration {
  account_id: string;
  device_id: string;
  identity_public_key: string;
  device_public_key: string;
  signing_public_key?: string;
}

export interface IdentityDevicePublicRecord extends IdentityDeviceRegistration {
  created_at: string;
  last_seen_at: string;
}

export interface NativeAuthChallengeResponse {
  ok: true;
  challenge: string;
  expires_in_sec: number;
}

export interface NativeAuthTokenResponse {
  ok: true;
  token: string;
  expires_at_ms: number;
  account_id: string;
  device_id: string;
  display_name: string | null;
}

export interface ApiClientConfig {
  /** Absolute base URL, no trailing slash (e.g. https://phantom.example.com). */
  baseUrl: string;
  /** Returns the current app-owned device token, or null/undefined when none. */
  getAuthToken?: () => string | null | undefined;
  /** Override fetch (for tests). Defaults to globalThis.fetch. */
  fetchImpl?: typeof fetch;
}

/** Error carrying the server's `error` code plus the HTTP status. */
export class ApiError extends Error {
  constructor(public readonly code: string, public readonly status: number) {
    super(code);
    this.name = "ApiError";
  }
}

export function createApiClient(config: ApiClientConfig) {
  const doFetch: typeof fetch = config.fetchImpl ?? (globalThis.fetch as typeof fetch);
  if (!doFetch) throw new Error("fetch is not available; provide fetchImpl");

  async function request<T>(method: string, path: string, body?: unknown): Promise<T> {
    const headers: Record<string, string> = {};
    const token = config.getAuthToken?.();
    if (token) headers["Authorization"] = `${APP_AUTH_SCHEME} ${token}`;

    const options: RequestInit = { method, headers };
    if (body !== undefined) {
      headers["Content-Type"] = "application/json";
      options.body = JSON.stringify(body);
    }

    const res = await doFetch(`${config.baseUrl}${path}`, options);
    let data: any = null;
    try { data = await res.json(); } catch { /* non-JSON error body */ }

    if (!res.ok || !data?.ok) {
      throw new ApiError(typeof data?.error === "string" ? data.error : `http_${res.status}`, res.status);
    }
    return data as T;
  }

  return {
    request,

    // ── App-owned auth bootstrap (no token required) ──────
    authChallenge: () =>
      request<NativeAuthChallengeResponse>("POST", "/api/native/auth/challenge"),
    authRegister: (body: {
      account_id: string; device_id: string;
      identity_public_key: string; device_public_key: string; signing_public_key: string;
      display_name?: string; challenge: string; signature: string;
    }) => request<NativeAuthTokenResponse>("POST", "/api/native/auth/register", body),
    authLogin: (body: { account_id: string; device_id: string; challenge: string; signature: string }) =>
      request<NativeAuthTokenResponse>("POST", "/api/native/auth/login", body),

    // ── Sessions ──────────────────────────────────────────
    createSession: (options?: {
      type?: SessionType; ttl_sec?: number; max_participants?: number; security_mode?: SessionSecurityMode;
    }) => request<{ ok: true; session: Session }>("POST", "/api/sessions", options ?? {}),
    listSessions: () => request<{ ok: true; sessions: Session[] }>("GET", "/api/sessions"),
    getSession: (id: string) => request<{ ok: true; session: Session }>("GET", `/api/sessions/${id}`),
    joinByInvite: (inviteCode: string) =>
      request<{ ok: true; session: Session }>("POST", `/api/sessions/join/${inviteCode}`),
    leaveSession: (id: string) => request<{ ok: true }>("POST", `/api/sessions/${id}/leave`),
    destroySession: (id: string) => request<{ ok: true }>("DELETE", `/api/sessions/${id}`),

    // ── Messages / keys ───────────────────────────────────
    getMessages: (sessionId: string) =>
      request<{ ok: true; messages: unknown[] }>("GET", `/api/sessions/${sessionId}/messages`),
    storeKey: (sessionId: string, encryptedKey: string) =>
      request<{ ok: true }>("POST", `/api/sessions/${sessionId}/keys`, { encrypted_key: encryptedKey }),
    getKeys: (sessionId: string) =>
      request<{ ok: true; keys: Record<string, string> }>("GET", `/api/sessions/${sessionId}/keys`),
    updatePublicKey: (publicKey: string) =>
      request<{ ok: true }>("PUT", "/api/me/public-key", { public_key: publicKey }),

    // ── Identity devices ──────────────────────────────────
    registerIdentityDevice: (device: IdentityDeviceRegistration) =>
      request<{ ok: true; device: IdentityDevicePublicRecord }>("POST", "/api/me/identity-devices", device),
    listIdentityDevices: () =>
      request<{ ok: true; devices: IdentityDevicePublicRecord[] }>("GET", "/api/me/identity-devices"),
    revokeIdentityDevice: (deviceId: string) =>
      request<{ ok: true; device: IdentityDevicePublicRecord }>(
        "DELETE", `/api/me/identity-devices/${encodeURIComponent(deviceId)}`),

    // Permanent account deletion (App Store / Play requirement).
    deleteAccount: () => request<{ ok: true }>("DELETE", "/api/me/account"),

    // Register this device's push token (FCM on Android) for offline delivery.
    registerPushToken: (token: string, platform: string) =>
      request<{ ok: true }>("POST", "/api/me/push-token", { token, platform }),

    // ── TURN + attachments ────────────────────────────────
    getTurnCredentials: () =>
      request<{ ok: true; iceServers: unknown[]; ttl: number }>("GET", "/api/turn-credentials"),
    uploadAttachment: (sessionId: string, payload: { id?: string; ciphertext: string; iv: string }) =>
      request<{ ok: true; id: string }>("POST", `/api/sessions/${sessionId}/attachments`, payload),
    getAttachment: (sessionId: string, attId: string) =>
      request<{ ok: true; attachment: { ciphertext: string; iv: string } }>(
        "GET", `/api/sessions/${sessionId}/attachments/${attId}`),

    health: () => request<{ ok: boolean; service: string }>("GET", "/api/health"),
  };
}

export type PhantomApiClient = ReturnType<typeof createApiClient>;
