import { randomBytes } from "crypto";

import { IDENTITY_SAFE_ID_PATTERN } from "./identityDeviceValidation.js";
import type {
  DeviceLifecycleTokenBootstrapAction,
  DeviceLifecycleTokenBootstrapChallenge,
  DeviceLifecycleTokenBootstrapPayload,
} from "./deviceLifecycleTokenBootstrapPolicy.js";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CHALLENGE_ID_RANDOM_BYTES = 18;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CHALLENGE_NONCE_RANDOM_BYTES = 24;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CHALLENGE_MIN_TTL_MS = 30_000;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CHALLENGE_DEFAULT_TTL_MS = 5 * 60 * 1000;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CHALLENGE_MAX_TTL_MS = 10 * 60 * 1000;

export type DeviceLifecycleTokenBootstrapChallengeConsumeStatus =
  | "consumed"
  | "challenge_not_found"
  | "challenge_mismatch"
  | "challenge_expired"
  | "challenge_already_used";

export interface DeviceLifecycleTokenBootstrapChallengeQueryResult {
  rows: any[];
  rowCount?: number | null;
}

export interface DeviceLifecycleTokenBootstrapChallengeQueryClient {
  query(
    sql: string,
    params: unknown[],
  ): Promise<DeviceLifecycleTokenBootstrapChallengeQueryResult> | DeviceLifecycleTokenBootstrapChallengeQueryResult;
}

export interface DeviceLifecycleTokenBootstrapChallengePool {
  connect(): Promise<DeviceLifecycleTokenBootstrapChallengeQueryClient> | DeviceLifecycleTokenBootstrapChallengeQueryClient;
}

export interface DeviceLifecycleTokenBootstrapChallengeIssueInput {
  userId: number;
  action: DeviceLifecycleTokenBootstrapAction;
  account_id?: unknown;
  accountId?: unknown;
  requester_device_id?: unknown;
  requesterDeviceId?: unknown;
  target_device_id?: unknown;
  targetDeviceId?: unknown;
}

export interface DeviceLifecycleTokenBootstrapChallengeIssueOptions {
  nowMs?: number;
  ttlMs?: number;
  idFactory?: () => string;
  nonceFactory?: () => string;
}

export interface DeviceLifecycleTokenBootstrapChallengeIssueResult {
  status: "issued";
  userId: number;
  challenge: DeviceLifecycleTokenBootstrapChallenge;
}

export type DeviceLifecycleTokenBootstrapChallengeLoadResult =
  | { status: "found"; userId: number; challenge: DeviceLifecycleTokenBootstrapChallenge }
  | { status: "challenge_not_found" };

export type DeviceLifecycleTokenBootstrapChallengeConsumeResult =
  | { status: "consumed"; userId: number; challenge: DeviceLifecycleTokenBootstrapChallenge }
  | { status: Exclude<DeviceLifecycleTokenBootstrapChallengeConsumeStatus, "consumed"> };

interface NormalizedChallengeIssueInput {
  userId: number;
  action: DeviceLifecycleTokenBootstrapAction;
  accountId: string;
  requesterDeviceId: string;
  targetDeviceId: string;
}

interface ChallengeRow {
  challenge_id: string;
  user_id: number | string;
  account_id: string;
  requester_device_id: string;
  target_device_id: string;
  action: DeviceLifecycleTokenBootstrapAction;
  nonce: string;
  created_at: Date | string;
  expires_at: Date | string;
  consumed_at: Date | string | null;
}

const SAFE_NONCE_RE = /^[A-Za-z0-9_-]{16,128}$/;

function assertUserId(userId: number): void {
  if (!Number.isSafeInteger(userId) || userId <= 0) {
    throw new Error("bad_user_id");
  }
}

function assertNowMs(nowMs: number): void {
  if (!Number.isSafeInteger(nowMs) || nowMs <= 0) {
    throw new Error("bad_bootstrap_challenge_time");
  }
}

function normalizeTtlMs(ttlMs: number | undefined): number {
  const value = ttlMs ?? DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CHALLENGE_DEFAULT_TTL_MS;
  if (
    !Number.isSafeInteger(value)
    || value < DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CHALLENGE_MIN_TTL_MS
    || value > DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CHALLENGE_MAX_TTL_MS
  ) {
    throw new Error("bad_bootstrap_challenge_ttl");
  }
  return value;
}

function normalizeSafeId(value: unknown, errorCode: string): string {
  if (typeof value !== "string") throw new Error(errorCode);
  const normalized = value.trim();
  if (!IDENTITY_SAFE_ID_PATTERN.test(normalized)) throw new Error(errorCode);
  return normalized;
}

function normalizeBootstrapAction(value: unknown): DeviceLifecycleTokenBootstrapAction {
  if (
    value === "self-token-issue"
    || value === "self-token-rotate"
    || value === "linked-device-token-issue"
  ) {
    return value;
  }
  throw new Error("bad_bootstrap_challenge_action");
}

function normalizeChallengeIssueInput(
  input: DeviceLifecycleTokenBootstrapChallengeIssueInput,
): NormalizedChallengeIssueInput {
  assertUserId(input.userId);
  return {
    userId: input.userId,
    action: normalizeBootstrapAction(input.action),
    accountId: normalizeSafeId(input.account_id ?? input.accountId, "bad_account_id"),
    requesterDeviceId: normalizeSafeId(
      input.requester_device_id ?? input.requesterDeviceId,
      "bad_requester_device_id",
    ),
    targetDeviceId: normalizeSafeId(
      input.target_device_id ?? input.targetDeviceId,
      "bad_target_device_id",
    ),
  };
}

function generatedId(): string {
  return randomBytes(DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CHALLENGE_ID_RANDOM_BYTES).toString("base64url");
}

function generatedNonce(): string {
  return randomBytes(DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CHALLENGE_NONCE_RANDOM_BYTES).toString("base64url");
}

function normalizeGeneratedChallengeId(value: string): string {
  const normalized = normalizeSafeId(value, "bad_bootstrap_challenge_id");
  if (normalized.length < 16) {
    throw new Error("bad_bootstrap_challenge_id");
  }
  return normalized;
}

function normalizeGeneratedNonce(value: string): string {
  const normalized = normalizeSafeId(value, "bad_bootstrap_challenge_nonce");
  if (!SAFE_NONCE_RE.test(normalized)) {
    throw new Error("bad_bootstrap_challenge_nonce");
  }
  return normalized;
}

function timestampToString(value: unknown): string {
  return value instanceof Date ? value.toISOString() : String(value);
}

function parsePositiveSafeInteger(value: unknown, fieldName: string): number {
  const parsed = typeof value === "number"
    ? value
    : typeof value === "string" && /^[0-9]+$/.test(value)
      ? Number(value)
      : NaN;
  if (!Number.isSafeInteger(parsed) || parsed <= 0) {
    throw new Error(`invalid_bootstrap_challenge_${fieldName}`);
  }
  return parsed;
}

function rowCount(result: { rows: unknown[]; rowCount?: number | null }): number {
  return result.rowCount ?? result.rows.length;
}

function rowToChallenge(row: ChallengeRow): {
  userId: number;
  challenge: DeviceLifecycleTokenBootstrapChallenge;
} {
  return {
    userId: parsePositiveSafeInteger(row.user_id, "user_id"),
    challenge: {
      id: normalizeGeneratedChallengeId(row.challenge_id),
      nonce: normalizeGeneratedNonce(row.nonce),
      action: normalizeBootstrapAction(row.action),
      account_id: normalizeSafeId(row.account_id, "bad_account_id"),
      requester_device_id: normalizeSafeId(row.requester_device_id, "bad_requester_device_id"),
      target_device_id: normalizeSafeId(row.target_device_id, "bad_target_device_id"),
      issued_at: timestampToString(row.created_at),
      expires_at: timestampToString(row.expires_at),
      consumed_at: row.consumed_at === null ? null : timestampToString(row.consumed_at),
    },
  };
}

function challengeMatchesPayload(
  challenge: DeviceLifecycleTokenBootstrapChallenge,
  userId: number,
  payload: DeviceLifecycleTokenBootstrapPayload,
): boolean {
  return (
    Number.isSafeInteger(userId)
    && userId > 0
    && challenge.id === payload.challenge.id
    && challenge.nonce === payload.challenge.nonce
    && challenge.action === payload.action
    && challenge.account_id === payload.account_id
    && challenge.requester_device_id === payload.requester_device_id
    && challenge.target_device_id === payload.target_device_id
  );
}

function challengeExpired(challenge: DeviceLifecycleTokenBootstrapChallenge, nowMs: number): boolean {
  const expiresAtMs = Date.parse(challenge.expires_at);
  return !Number.isFinite(expiresAtMs) || expiresAtMs <= nowMs;
}

export async function issueDeviceLifecycleTokenBootstrapChallenge(
  client: DeviceLifecycleTokenBootstrapChallengeQueryClient,
  input: DeviceLifecycleTokenBootstrapChallengeIssueInput,
  options: DeviceLifecycleTokenBootstrapChallengeIssueOptions = {},
): Promise<DeviceLifecycleTokenBootstrapChallengeIssueResult> {
  const normalized = normalizeChallengeIssueInput(input);
  const nowMs = options.nowMs ?? Date.now();
  assertNowMs(nowMs);
  const ttlMs = normalizeTtlMs(options.ttlMs);
  const expiresAtMs = nowMs + ttlMs;
  if (!Number.isSafeInteger(expiresAtMs)) {
    throw new Error("bad_bootstrap_challenge_expiry");
  }

  const challengeId = normalizeGeneratedChallengeId(
    options.idFactory ? options.idFactory() : generatedId(),
  );
  const nonce = normalizeGeneratedNonce(
    options.nonceFactory ? options.nonceFactory() : generatedNonce(),
  );
  const createdAt = new Date(nowMs);
  const expiresAt = new Date(expiresAtMs);

  const inserted = await client.query(
    `INSERT INTO device_lifecycle_token_bootstrap_challenges
       (challenge_id, user_id, account_id, requester_device_id, target_device_id, action, nonce, created_at, expires_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8::timestamptz, $9::timestamptz)
     RETURNING challenge_id, user_id, account_id, requester_device_id, target_device_id, action, nonce, created_at, expires_at, consumed_at`,
    [
      challengeId,
      normalized.userId,
      normalized.accountId,
      normalized.requesterDeviceId,
      normalized.targetDeviceId,
      normalized.action,
      nonce,
      createdAt,
      expiresAt,
    ],
  );

  if (rowCount(inserted) < 1) {
    throw new Error("bootstrap_challenge_insert_failed");
  }

  const record = rowToChallenge(inserted.rows[0]);
  return {
    status: "issued",
    userId: record.userId,
    challenge: record.challenge,
  };
}

export async function loadDeviceLifecycleTokenBootstrapChallengeForUser(
  client: DeviceLifecycleTokenBootstrapChallengeQueryClient,
  input: { userId: number; challengeId: unknown },
): Promise<DeviceLifecycleTokenBootstrapChallengeLoadResult> {
  assertUserId(input.userId);
  const challengeId = normalizeGeneratedChallengeId(String(input.challengeId));
  const res = await client.query(
    `SELECT challenge_id, user_id, account_id, requester_device_id, target_device_id, action, nonce, created_at, expires_at, consumed_at
       FROM device_lifecycle_token_bootstrap_challenges
      WHERE user_id = $1
        AND challenge_id = $2
      LIMIT 1
      FOR UPDATE`,
    [input.userId, challengeId],
  );

  if (!res.rows[0]) {
    return { status: "challenge_not_found" };
  }
  const record = rowToChallenge(res.rows[0]);
  return {
    status: "found",
    userId: record.userId,
    challenge: record.challenge,
  };
}

export async function consumeDeviceLifecycleTokenBootstrapChallengeForPayload(
  client: DeviceLifecycleTokenBootstrapChallengeQueryClient,
  input: {
    userId: number;
    payload: DeviceLifecycleTokenBootstrapPayload;
  },
  options: { nowMs?: number } = {},
): Promise<DeviceLifecycleTokenBootstrapChallengeConsumeResult> {
  assertUserId(input.userId);
  const nowMs = options.nowMs ?? Date.now();
  assertNowMs(nowMs);

  const loaded = await loadDeviceLifecycleTokenBootstrapChallengeForUser(client, {
    userId: input.userId,
    challengeId: input.payload.challenge.id,
  });
  if (loaded.status !== "found") {
    return loaded;
  }

  if (loaded.challenge.consumed_at) {
    return { status: "challenge_already_used" };
  }
  if (!challengeMatchesPayload(loaded.challenge, loaded.userId, input.payload)) {
    return { status: "challenge_mismatch" };
  }
  if (challengeExpired(loaded.challenge, nowMs)) {
    return { status: "challenge_expired" };
  }

  const consumedAt = new Date(nowMs);
  const updated = await client.query(
    `UPDATE device_lifecycle_token_bootstrap_challenges
        SET consumed_at = $3::timestamptz
      WHERE user_id = $1
        AND challenge_id = $2
        AND consumed_at IS NULL
      RETURNING challenge_id, user_id, account_id, requester_device_id, target_device_id, action, nonce, created_at, expires_at, consumed_at`,
    [input.userId, input.payload.challenge.id, consumedAt],
  );

  if (rowCount(updated) < 1) {
    return { status: "challenge_already_used" };
  }

  const record = rowToChallenge(updated.rows[0]);
  return {
    status: "consumed",
    userId: record.userId,
    challenge: record.challenge,
  };
}

export async function issueRuntimeDeviceLifecycleTokenBootstrapChallenge(
  input: DeviceLifecycleTokenBootstrapChallengeIssueInput,
  options: DeviceLifecycleTokenBootstrapChallengeIssueOptions = {},
): Promise<DeviceLifecycleTokenBootstrapChallengeIssueResult> {
  const { pool } = await import("../models/db.js");
  return issueDeviceLifecycleTokenBootstrapChallenge(pool, input, options);
}
