export const DEVICE_KEY_ROTATION_REQUIRED_TYPE = "device_key_rotation_required";
export const DEVICE_KEY_ROTATION_REQUIRED_VERSION = 1;

export type DeviceKeyRotationRequiredReason = "device_linked" | "device_revoked";

export interface DeviceKeyRotationRequiredMessage {
  type: typeof DEVICE_KEY_ROTATION_REQUIRED_TYPE;
  v: typeof DEVICE_KEY_ROTATION_REQUIRED_VERSION;
  session_id: string;
  event_hash: string;
  account_id: string;
  device_id: string;
  reason: DeviceKeyRotationRequiredReason;
  issued_at: string;
}

const SAFE_ID_RE = /^[A-Za-z0-9_-]{1,128}$/;
const EVENT_HASH_RE = /^[0-9a-f]{64}$/;
const ALLOWED_EVENT_FIELDS = new Set([
  "type",
  "v",
  "session_id",
  "event_hash",
  "account_id",
  "device_id",
  "reason",
  "issued_at",
]);

function isObject(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

function isSafeId(value: unknown): value is string {
  return typeof value === "string" && SAFE_ID_RE.test(value);
}

function isValidReason(value: unknown): value is DeviceKeyRotationRequiredReason {
  return value === "device_linked" || value === "device_revoked";
}

function isIsoUtcTimestamp(value: unknown): value is string {
  if (typeof value !== "string" || !value.endsWith("Z")) return false;
  const timestamp = Date.parse(value);
  return Number.isFinite(timestamp) && new Date(timestamp).toISOString() === value;
}

export function normalizeDeviceKeyRotationRequiredMessage(
  value: unknown,
): DeviceKeyRotationRequiredMessage | null {
  if (!isObject(value)) return null;
  if (Object.keys(value).some((key) => !ALLOWED_EVENT_FIELDS.has(key))) return null;
  if (value.type !== DEVICE_KEY_ROTATION_REQUIRED_TYPE) return null;
  if (value.v !== DEVICE_KEY_ROTATION_REQUIRED_VERSION) return null;
  if (!isSafeId(value.session_id)) return null;
  if (typeof value.event_hash !== "string" || !EVENT_HASH_RE.test(value.event_hash)) return null;
  if (!isSafeId(value.account_id)) return null;
  if (!isSafeId(value.device_id)) return null;
  if (!isValidReason(value.reason)) return null;
  if (!isIsoUtcTimestamp(value.issued_at)) return null;

  return {
    type: DEVICE_KEY_ROTATION_REQUIRED_TYPE,
    v: DEVICE_KEY_ROTATION_REQUIRED_VERSION,
    session_id: value.session_id,
    event_hash: value.event_hash,
    account_id: value.account_id,
    device_id: value.device_id,
    reason: value.reason,
    issued_at: value.issued_at,
  };
}

export function deviceKeyRotationRequiredDedupKey(
  event: DeviceKeyRotationRequiredMessage,
): string {
  return [
    event.session_id,
    event.event_hash,
    event.account_id,
    event.device_id,
    event.reason,
  ].join(":");
}
