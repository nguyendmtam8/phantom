import {
  normalizeIdentityDeviceClaim,
} from "./identityDeviceValidation.js";

export const DEVICE_LIFECYCLE_APP_AUTH_SCHEME = "phantom-app-owned-device-v1";
export const DEVICE_LIFECYCLE_APP_AUTH_HTTP_SCHEME = "Phantom-App-Device-V1";
export const DEVICE_LIFECYCLE_APP_AUTH_TOKEN_MIN_BYTES = 32;
export const DEVICE_LIFECYCLE_APP_AUTH_TOKEN_MAX_BYTES = 4096;
export const DEVICE_LIFECYCLE_APP_AUTH_TOKEN_PATTERN = /^[A-Za-z0-9._~+/=-]+$/;

export interface DeviceLifecycleAppAuthRequestLike {
  headers?: Record<string, unknown>;
  query?: Record<string, unknown>;
}

export interface DeviceLifecycleAppAuthSession {
  userId: number;
  accountId: string;
  deviceId: string;
  expiresAtMs?: number | null;
  revokedAt?: string | null;
}

export type DeviceLifecycleAppAuthResolverResult =
  | { ok: true; session: DeviceLifecycleAppAuthSession }
  | { ok: false };

export type DeviceLifecycleAppAuthResolver = (
  token: string,
) => Promise<DeviceLifecycleAppAuthResolverResult> | DeviceLifecycleAppAuthResolverResult;

export type DeviceLifecycleAppAuthResult =
  | {
      ok: true;
      user: {
        userId: number;
        accountId: string;
        deviceId: string;
        scheme: typeof DEVICE_LIFECYCLE_APP_AUTH_SCHEME;
      };
    }
  | { ok: false; error: "auth_required" | "auth_invalid" };

export interface DeviceLifecycleAppAuthOptions {
  nowMs?: number;
}

function headerValue(headers: Record<string, unknown> | undefined, name: string): unknown {
  if (!headers) return undefined;
  return headers[name] ?? headers[name.toLowerCase()] ?? headers[name.toUpperCase()];
}

function firstQueryValue(value: unknown): unknown {
  return Array.isArray(value) ? value[0] : value;
}

function hasTelegramAuthArtifact(req: DeviceLifecycleAppAuthRequestLike): boolean {
  const initDataHeader = headerValue(req.headers, "x-init-data");
  if (initDataHeader !== undefined && initDataHeader !== null && initDataHeader !== "") {
    return true;
  }

  const query = req.query ?? {};
  const initDataQuery = firstQueryValue(query.init_data ?? query.initData);
  return initDataQuery !== undefined && initDataQuery !== null && initDataQuery !== "";
}

function readAuthorizationHeader(
  req: DeviceLifecycleAppAuthRequestLike,
): string | null | "duplicate" {
  const value = headerValue(req.headers, "authorization");
  if (Array.isArray(value)) {
    return value.length === 1 ? String(value[0]) : "duplicate";
  }
  if (typeof value !== "string") return null;
  return value;
}

export function parseDeviceLifecycleAppAuthorization(
  req: DeviceLifecycleAppAuthRequestLike,
): { ok: true; token: string } | { ok: false; error: "auth_required" | "auth_invalid" } {
  if (hasTelegramAuthArtifact(req)) {
    return { ok: false, error: "auth_invalid" };
  }

  const authorization = readAuthorizationHeader(req);
  if (authorization === null) {
    return { ok: false, error: "auth_required" };
  }
  if (authorization === "duplicate") {
    return { ok: false, error: "auth_invalid" };
  }

  const trimmed = authorization.trim();
  const firstSpace = trimmed.indexOf(" ");
  if (firstSpace <= 0) {
    return { ok: false, error: "auth_invalid" };
  }

  const scheme = trimmed.slice(0, firstSpace);
  const token = trimmed.slice(firstSpace + 1).trim();
  if (scheme.toLowerCase() !== DEVICE_LIFECYCLE_APP_AUTH_HTTP_SCHEME.toLowerCase()) {
    return { ok: false, error: "auth_invalid" };
  }

  const tokenBytes = Buffer.byteLength(token, "utf8");
  if (
    tokenBytes < DEVICE_LIFECYCLE_APP_AUTH_TOKEN_MIN_BYTES
    || tokenBytes > DEVICE_LIFECYCLE_APP_AUTH_TOKEN_MAX_BYTES
    || !DEVICE_LIFECYCLE_APP_AUTH_TOKEN_PATTERN.test(token)
  ) {
    return { ok: false, error: "auth_invalid" };
  }

  return { ok: true, token };
}

function isSafeUserId(value: unknown): value is number {
  return Number.isSafeInteger(value) && (value as number) > 0;
}

function hasInvalidOrExpiredExpiry(expiresAtMs: number | null | undefined, nowMs: number): boolean {
  if (expiresAtMs === undefined || expiresAtMs === null) return false;
  return typeof expiresAtMs !== "number" || !Number.isFinite(expiresAtMs) || expiresAtMs <= nowMs;
}

function normalizeResolvedSession(
  session: DeviceLifecycleAppAuthSession,
  nowMs: number,
): DeviceLifecycleAppAuthResult {
  if (!isSafeUserId(session.userId)) {
    return { ok: false, error: "auth_invalid" };
  }
  if (session.revokedAt !== undefined && session.revokedAt !== null) {
    return { ok: false, error: "auth_invalid" };
  }
  if (hasInvalidOrExpiredExpiry(session.expiresAtMs, nowMs)) {
    return { ok: false, error: "auth_invalid" };
  }

  try {
    const claim = normalizeIdentityDeviceClaim({
      account_id: session.accountId,
      device_id: session.deviceId,
    });
    return {
      ok: true,
      user: {
        userId: session.userId,
        accountId: claim.account_id,
        deviceId: claim.device_id,
        scheme: DEVICE_LIFECYCLE_APP_AUTH_SCHEME,
      },
    };
  } catch {
    return { ok: false, error: "auth_invalid" };
  }
}

export async function authenticateDeviceLifecycleAppRequest(
  req: DeviceLifecycleAppAuthRequestLike,
  resolver: DeviceLifecycleAppAuthResolver,
  options: DeviceLifecycleAppAuthOptions = {},
): Promise<DeviceLifecycleAppAuthResult> {
  const parsed = parseDeviceLifecycleAppAuthorization(req);
  if (!parsed.ok) return parsed;

  let resolved: DeviceLifecycleAppAuthResolverResult;
  try {
    resolved = await resolver(parsed.token);
  } catch {
    return { ok: false, error: "auth_invalid" };
  }

  if (!resolved.ok) {
    return { ok: false, error: "auth_invalid" };
  }

  return normalizeResolvedSession(resolved.session, options.nowMs ?? Date.now());
}

export function createDeviceLifecycleAppAuthenticator(
  resolver: DeviceLifecycleAppAuthResolver,
  options: DeviceLifecycleAppAuthOptions = {},
) {
  return (req: DeviceLifecycleAppAuthRequestLike) => (
    authenticateDeviceLifecycleAppRequest(req, resolver, options)
  );
}
