import type { WsClientMessage } from "../types.js";
import { MAX_ICE_CANDIDATE_CHARS, MAX_SDP_CHARS } from "./signalingSanitizer.js";

const MAX_INIT_DATA_BYTES = 8 * 1024;
const MAX_SESSION_ID_CHARS = 128;
const MAX_MESSAGE_ID_CHARS = 128;
const MAX_CIPHERTEXT_CHARS = 65_536;
const MAX_NONCE_CHARS = 128;
const MAX_PUBLIC_KEY_CHARS = 200;
const MAX_WRAPPED_KEY_CHARS = 1_024;
const MAX_IV_CHARS = 64;
const MAX_SDP_MID_CHARS = 64;
const MAX_USERNAME_FRAGMENT_CHARS = 256;
const IDENTITY_SAFE_ID_RE = /^[A-Za-z0-9_-]{1,128}$/;

export type WsClientMessageValidationResult =
  | { ok: true; msg: WsClientMessage }
  | { ok: false; error: "bad_payload" | "unknown_type" };

type AnyRecord = Record<string, unknown>;

function isRecord(value: unknown): value is AnyRecord {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

function isBoundedString(value: unknown, maxChars: number, allowEmpty = false): value is string {
  return (
    typeof value === "string"
    && (allowEmpty || value.length > 0)
    && value.length <= maxChars
    && !/[\0\r\n]/.test(value)
  );
}

function isSdpPayload(value: unknown): value is string {
  return (
    typeof value === "string"
    && value.length > 0
    && value.length <= MAX_SDP_CHARS
    && !/[\0]/.test(value)
  );
}

function isInitData(value: unknown): value is string {
  return (
    typeof value === "string"
    && value.length > 0
    && Buffer.byteLength(value, "utf8") <= MAX_INIT_DATA_BYTES
    && !/[\0\r\n]/.test(value)
  );
}

// App-owned device token (Phantom-App-Device-V1). Mirrors the token charset and
// byte bounds enforced by deviceLifecycleAppAuth.
function isAppAuthToken(value: unknown): value is string {
  if (typeof value !== "string") return false;
  const bytes = Buffer.byteLength(value, "utf8");
  return bytes >= 32 && bytes <= 4096 && /^[A-Za-z0-9._~+/=-]+$/.test(value);
}

function isSessionId(value: unknown): value is string {
  return isBoundedString(value, MAX_SESSION_ID_CHARS);
}

function isPositiveSafeInteger(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value > 0;
}

function isNonNegativeSafeInteger(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
}

function isBoolean(value: unknown): value is boolean {
  return typeof value === "boolean";
}

function isMessagePayload(value: unknown): value is Extract<WsClientMessage, { type: "message" }>["payload"] {
  if (!isRecord(value)) return false;
  if (!isBoundedString(value.id, MAX_MESSAGE_ID_CHARS)) return false;
  if (!isBoundedString(value.ciphertext, MAX_CIPHERTEXT_CHARS)) return false;
  if (!isBoundedString(value.nonce, MAX_NONCE_CHARS)) return false;
  if (value.sender_key_epoch !== undefined && !isNonNegativeSafeInteger(value.sender_key_epoch)) return false;
  if (value.reply_to !== undefined && !isBoundedString(value.reply_to, MAX_MESSAGE_ID_CHARS)) return false;
  return true;
}

function isIdentityDeviceClaim(
  value: unknown,
): value is Extract<WsClientMessage, { type: "key_exchange" }>["identity_device"] {
  if (!isRecord(value)) return false;
  return (
    typeof value.account_id === "string"
    && IDENTITY_SAFE_ID_RE.test(value.account_id)
    && typeof value.device_id === "string"
    && IDENTITY_SAFE_ID_RE.test(value.device_id)
  );
}

function isIceCandidatePayload(value: unknown): boolean {
  if (!isRecord(value)) return false;
  if (!isBoundedString(value.candidate, MAX_ICE_CANDIDATE_CHARS, true)) return false;

  const candidate = value.candidate.trimStart().toLowerCase();
  if (candidate !== "" && !candidate.startsWith("candidate:") && !candidate.startsWith("a=candidate:")) {
    return false;
  }
  if (value.sdpMid !== undefined && !isBoundedString(value.sdpMid, MAX_SDP_MID_CHARS, true)) return false;
  if (
    value.sdpMLineIndex !== undefined
    && (
      typeof value.sdpMLineIndex !== "number"
      || !Number.isInteger(value.sdpMLineIndex)
      || value.sdpMLineIndex < 0
      || value.sdpMLineIndex > 16
    )
  ) {
    return false;
  }
  if (
    value.usernameFragment !== undefined
    && !isBoundedString(value.usernameFragment, MAX_USERNAME_FRAGMENT_CHARS, true)
  ) {
    return false;
  }
  return true;
}

export function validateWsClientMessage(msg: { type?: unknown }): WsClientMessageValidationResult {
  if (typeof msg.type !== "string") return { ok: false, error: "bad_payload" };

  switch (msg.type) {
    case "auth": {
      const rec = msg as AnyRecord;
      return isInitData(rec.init_data) || isAppAuthToken(rec.token)
        ? { ok: true, msg: msg as WsClientMessage }
        : { ok: false, error: "bad_payload" };
    }

    case "ping":
      return { ok: true, msg: msg as WsClientMessage };

    case "join_session":
    case "leave_session":
    case "typing":
    case "voice_join":
    case "voice_leave":
      return isSessionId((msg as AnyRecord).session_id)
        ? { ok: true, msg: msg as WsClientMessage }
        : { ok: false, error: "bad_payload" };

    case "message":
      return isSessionId((msg as AnyRecord).session_id) && isMessagePayload((msg as AnyRecord).payload)
        ? { ok: true, msg: msg as WsClientMessage }
        : { ok: false, error: "bad_payload" };

    case "key_exchange":
      return isSessionId((msg as AnyRecord).session_id)
        && isBoundedString((msg as AnyRecord).public_key, MAX_PUBLIC_KEY_CHARS)
        && (
          (msg as AnyRecord).identity_device === undefined
          || isIdentityDeviceClaim((msg as AnyRecord).identity_device)
        )
        ? { ok: true, msg: msg as WsClientMessage }
        : { ok: false, error: "bad_payload" };

    case "sender_key":
      return isSessionId((msg as AnyRecord).session_id)
        && isPositiveSafeInteger((msg as AnyRecord).target_user_id)
        && isBoundedString((msg as AnyRecord).wrapped_key, MAX_WRAPPED_KEY_CHARS)
        && isBoundedString((msg as AnyRecord).iv, MAX_IV_CHARS)
        && (
          (msg as AnyRecord).sender_key_epoch === undefined
          || isNonNegativeSafeInteger((msg as AnyRecord).sender_key_epoch)
        )
        ? { ok: true, msg: msg as WsClientMessage }
        : { ok: false, error: "bad_payload" };

    case "speaking_state":
      return isSessionId((msg as AnyRecord).session_id) && isBoolean((msg as AnyRecord).speaking)
        ? { ok: true, msg: msg as WsClientMessage }
        : { ok: false, error: "bad_payload" };

    case "rtc_offer":
    case "rtc_answer":
      return isSessionId((msg as AnyRecord).session_id)
        && isPositiveSafeInteger((msg as AnyRecord).target_user_id)
        && isSdpPayload((msg as AnyRecord).sdp)
        ? { ok: true, msg: msg as WsClientMessage }
        : { ok: false, error: "bad_payload" };

    case "rtc_ice":
      return isSessionId((msg as AnyRecord).session_id)
        && isPositiveSafeInteger((msg as AnyRecord).target_user_id)
        && isIceCandidatePayload((msg as AnyRecord).candidate)
        ? { ok: true, msg: msg as WsClientMessage }
        : { ok: false, error: "bad_payload" };

    case "rtc_media_state":
      return isSessionId((msg as AnyRecord).session_id)
        && isBoolean((msg as AnyRecord).audio)
        && isBoolean((msg as AnyRecord).video)
        ? { ok: true, msg: msg as WsClientMessage }
        : { ok: false, error: "bad_payload" };

    default:
      return { ok: false, error: "unknown_type" };
  }
}
