// ============================================================
// Phantom — Core type definitions
// ============================================================

/** Authenticated Telegram user from WebApp initData */
export interface TgUser {
  userId: number;
  username?: string;
  firstName?: string;
}

/**
 * Unified authenticated principal for REST routes, independent of the auth
 * scheme. `userId` is always the internal PostgreSQL `users.id`. Telegram
 * bridge requests resolve via initData; native clients resolve via an
 * app-owned device token (`Phantom-App-Device-V1`).
 */
export interface AuthUser {
  userId: number;
  displayName: string;
  scheme: "telegram" | "app-owned-device";
  /** Telegram id — present only for the Telegram bridge scheme. */
  tgId?: number;
  /** App account / device — present only for the app-owned scheme. */
  accountId?: string;
  deviceId?: string;
}

/** Database user (PostgreSQL — minimal identity only) */
export interface DbUser {
  id: number;
  tg_id: number | null;
  public_key: string | null;
  created_at: string;
}

/** Session stored in Redis */
export interface Session {
  id: string;
  creator_id: number;          // user.id (DB) — canonical identity
  creator_tg_id?: number;      // Telegram user ID (Telegram bridge clients only)
  invite_code: string;
  participants: SessionParticipant[];
  type: "chat" | "call" | "group";
  max_participants: number;
  ttl_sec: number;
  created_at: number;          // Unix timestamp
  expires_at: number;          // Unix timestamp
  status: "active" | "destroying";
  security_mode?: SessionSecurityMode;
}

export type SessionSecurityMode = "standard" | "verified_required";

export interface SessionParticipant {
  user_id: number;             // user.id (DB) — canonical identity
  tg_id?: number;              // Telegram user ID (Telegram bridge clients only)
  display_name: string;
  joined_at: number;
  public_key?: string;         // E2E public key for this session
}

export interface IdentityDeviceClaim {
  account_id: string;
  device_id: string;
}

export interface IdentityDevicePublicRecord extends IdentityDeviceClaim {
  identity_public_key: string;
  device_public_key: string;
  signing_public_key?: string;
  created_at: string;
  last_seen_at: string;
}

/** Encrypted message (server never sees plaintext) */
export interface EncryptedMessage {
  id: string;
  session_id: string;
  from_user_id: number;
  from_display_name: string;
  ciphertext: string;          // Base64 encrypted body
  nonce: string;               // Base64 nonce/IV
  sender_key_epoch?: number;   // Sender-key epoch used for this ciphertext
  reply_to?: string;           // Message ID
  timestamp: number;           // Unix ms
}

/** WebSocket message types */
export type WsClientMessage =
  // Auth carries EITHER Telegram initData (bridge) OR an app-owned device token.
  | { type: "auth"; init_data?: string; token?: string }
  | { type: "join_session"; session_id: string }
  | { type: "leave_session"; session_id: string }
  | { type: "message"; session_id: string; payload: { id: string; ciphertext: string; nonce: string; sender_key_epoch?: number; reply_to?: string } }
  | { type: "typing"; session_id: string }
  | { type: "ping" }
  // E2E key exchange
  | { type: "key_exchange"; session_id: string; public_key: string; identity_device?: IdentityDeviceClaim }
  // Sender Keys (group E2E): point-to-point delivery of wrapped sender key
  | { type: "sender_key"; session_id: string; target_user_id: number; wrapped_key: string; iv: string; sender_key_epoch?: number }
  // Voice room
  | { type: "voice_join"; session_id: string }
  | { type: "voice_leave"; session_id: string }
  | { type: "speaking_state"; session_id: string; speaking: boolean }
  // WebRTC signaling
  | { type: "rtc_offer"; session_id: string; target_user_id: number; sdp: string }
  | { type: "rtc_answer"; session_id: string; target_user_id: number; sdp: string }
  | { type: "rtc_ice"; session_id: string; target_user_id: number; candidate: unknown }
  | { type: "rtc_media_state"; session_id: string; audio: boolean; video: boolean };

/** Lightweight peer snapshot in `voice_joined` peer list */
export interface VoicePeerSnapshot {
  user_id: number;
  display_name: string;
  muted: boolean;
  video_enabled: boolean;
}

export type WsServerMessage =
  | { type: "auth_ok"; user: { id: number; tg_id?: number; display_name: string } }
  | { type: "auth_error"; error: string }
  | { type: "session_joined"; session_id: string; session: Session }
  | { type: "session_error"; error: string }
  | { type: "message"; session_id: string; message: EncryptedMessage }
  | { type: "typing"; session_id: string; user_id: number; display_name: string }
  | { type: "presence"; session_id: string; user_id: number; display_name: string; online: boolean }
  | { type: "participant_joined"; session_id: string; participant: SessionParticipant }
  | { type: "participant_left"; session_id: string; user_id: number }
  | { type: "session_destroyed"; session_id: string; reason: string }
  | { type: "pong" }
  // E2E key exchange
  | {
      type: "key_exchanged";
      session_id: string;
      user_id: number;
      display_name: string;
      public_key: string;
      identity_device?: IdentityDevicePublicRecord;
    }
  // Sender Keys (group E2E): server relays wrapped sender key to recipient
  | { type: "sender_key"; session_id: string; from_user_id: number; wrapped_key: string; iv: string; sender_key_epoch?: number }
  // Future device lifecycle fanout: clients must rotate sender/group keys after visible device changes
  | {
      type: "device_key_rotation_required";
      v: 1;
      session_id: string;
      event_hash: string;
      account_id: string;
      device_id: string;
      reason: "device_linked" | "device_revoked";
      issued_at: string;
    }
  // Voice room lifecycle
  | { type: "voice_joined"; session_id: string; user_id: number; peers: VoicePeerSnapshot[] }
  | { type: "voice_peer_joined"; session_id: string; user_id: number; display_name: string }
  | { type: "voice_peer_left"; session_id: string; user_id: number }
  | { type: "speaking_state"; session_id: string; user_id: number; speaking: boolean }
  // WebRTC signaling
  | { type: "rtc_offer"; session_id: string; from_user_id: number; sdp: string }
  | { type: "rtc_answer"; session_id: string; from_user_id: number; sdp: string }
  | { type: "rtc_ice"; session_id: string; from_user_id: number; candidate: unknown }
  | { type: "rtc_media_state"; session_id: string; user_id: number; audio: boolean; video: boolean }
  | {
      type: "rtc_relay_status";
      session_id: string;
      rtc_type: "rtc_offer" | "rtc_answer" | "rtc_ice";
      target_user_id: number;
      delivered: number;
      reason: "delivered" | "target_not_connected" | "target_not_in_session" | "candidate_dropped" | "invalid_sdp";
    };

// Express request augmentation
declare global {
  namespace Express {
    interface Request {
      tgUser?: TgUser;
      dbUser?: DbUser;
      authUser?: AuthUser;
    }
  }
}
