// ============================================================
// Phantom API Client
// ============================================================

const API_BASE = "";

function getInitData(): string {
  try {
    return (window as any).Telegram?.WebApp?.initData || "";
  } catch {
    return "";
  }
}

async function request<T>(method: string, path: string, body?: unknown): Promise<T> {
  const headers: Record<string, string> = {
    "X-Init-Data": getInitData(),
  };
  const options: RequestInit = { method, headers };

  if (body) {
    headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(body);
  }

  const res = await fetch(`${API_BASE}${path}`, options);
  const data = await res.json();

  if (!res.ok || !data.ok) {
    throw new Error(data.error || `HTTP ${res.status}`);
  }

  return data;
}

// ── Session API ─────────────────────────────────────────────

export interface Session {
  id: string;
  creator_id: number;
  creator_tg_id: number;
  invite_code: string;
  participants: Participant[];
  type: "chat" | "call" | "group";
  max_participants: number;
  ttl_sec: number;
  created_at: number;
  expires_at: number;
  status: "active" | "destroying";
  security_mode?: "standard" | "verified_required";
}

export interface Participant {
  user_id: number;
  tg_id: number;
  display_name: string;
  joined_at: number;
  public_key?: string;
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

export const api = {
  // Sessions
  createSession: (options?: {
    type?: string;
    ttl_sec?: number;
    max_participants?: number;
    security_mode?: "standard" | "verified_required";
  }) =>
    request<{ ok: true; session: Session }>("POST", "/api/sessions", options),

  listSessions: () =>
    request<{ ok: true; sessions: Session[] }>("GET", "/api/sessions"),

  getSession: (id: string) =>
    request<{ ok: true; session: Session }>("GET", `/api/sessions/${id}`),

  joinByInvite: (inviteCode: string) =>
    request<{ ok: true; session: Session }>("POST", `/api/sessions/join/${inviteCode}`),

  leaveSession: (id: string) =>
    request<{ ok: true }>("POST", `/api/sessions/${id}/leave`),

  destroySession: (id: string) =>
    request<{ ok: true }>("DELETE", `/api/sessions/${id}`),

  // Messages
  getMessages: (sessionId: string) =>
    request<{ ok: true; messages: unknown[] }>("GET", `/api/sessions/${sessionId}/messages`),

  // Keys
  storeKey: (sessionId: string, encryptedKey: string) =>
    request<{ ok: true }>("POST", `/api/sessions/${sessionId}/keys`, { encrypted_key: encryptedKey }),

  getKeys: (sessionId: string) =>
    request<{ ok: true; keys: Record<string, string> }>("GET", `/api/sessions/${sessionId}/keys`),

  // Public key
  updatePublicKey: (publicKey: string) =>
    request<{ ok: true }>("PUT", "/api/me/public-key", { public_key: publicKey }),

  // Future app-owned identity/device public-key bridge
  registerIdentityDevice: (device: IdentityDeviceRegistration) =>
    request<{ ok: true; device: IdentityDevicePublicRecord }>(
      "POST", "/api/me/identity-devices", device
    ),

  listIdentityDevices: () =>
    request<{ ok: true; devices: IdentityDevicePublicRecord[] }>(
      "GET", "/api/me/identity-devices"
    ),

  revokeIdentityDevice: (deviceId: string) =>
    request<{ ok: true; device: IdentityDevicePublicRecord }>(
      "DELETE", `/api/me/identity-devices/${encodeURIComponent(deviceId)}`
    ),

  // TURN credentials (HMAC, short-lived)
  getTurnCredentials: () =>
    request<{ ok: true; iceServers: RTCIceServer[]; ttl: number }>("GET", "/api/turn-credentials"),

  // Attachments — server stores only ciphertext + iv. Metadata travels
  // exclusively inside the encrypted MessageBody.
  uploadAttachment: (sessionId: string, payload: { id?: string; ciphertext: string; iv: string }) =>
    request<{ ok: true; id: string }>(
      "POST", `/api/sessions/${sessionId}/attachments`, payload
    ),

  getAttachment: (sessionId: string, attId: string) =>
    request<{ ok: true; attachment: { ciphertext: string; iv: string } }>(
      "GET", `/api/sessions/${sessionId}/attachments/${attId}`
    ),

  // Health
  health: () =>
    request<{ ok: boolean; service: string }>("GET", "/api/health"),
};

export interface AttachmentMeta {
  kind: "voice" | "file" | "image";
  name?: string;
  mime?: string;
  size?: number;
  duration_ms?: number;
}

/**
 * Body sent inside the encrypted ciphertext of a message. Plaintext to peers
 * only — server sees only the AES-GCM ciphertext.
 *
 * For an attachment-only message, `body` may be an empty string.
 */
export interface MessageBody {
  body: string;
  attachment?: {
    id: string;          // attachment_id generated before upload
    iv: string;          // base64url IV used to encrypt the binary blob
    meta: AttachmentMeta;
    aad_v?: 1;           // present when attachment ciphertext is AAD-bound
    sender_key_epoch?: number;
  };
}
