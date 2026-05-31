import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import {
  consumeDeviceLifecycleTokenBootstrapChallengeForPayload,
  issueDeviceLifecycleTokenBootstrapChallenge,
  loadDeviceLifecycleTokenBootstrapChallengeForUser,
  type DeviceLifecycleTokenBootstrapChallengeQueryClient,
  type DeviceLifecycleTokenBootstrapChallengeQueryResult,
} from "../src/services/deviceLifecycleTokenBootstrapChallengeService.js";
import {
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_SIGNATURE_KIND,
  evaluateDeviceLifecycleTokenBootstrap,
  type DeviceLifecycleTokenBootstrapPayload,
  type DeviceLifecycleTokenBootstrapSignatureEnvelope,
} from "../src/services/deviceLifecycleTokenBootstrapPolicy.js";
import {
  DEVICE_LIFECYCLE_SIGNATURE_ALGORITHM,
  DEVICE_LIFECYCLE_VERSION,
} from "../src/services/deviceLifecycleEventValidation.js";
import type { IdentityDeviceRecord } from "../src/services/identityDeviceService.js";

const vectors = JSON.parse(
  readFileSync(new URL("./fixtures/protocol-vectors.v1.json", import.meta.url), "utf8"),
);

const alice = vectors.identityDevice.alice;
const bob = vectors.identityDevice.bob;

const USER_ID = 101;
const NOW = 1_770_000_000_000;
const CHALLENGE_ID = "challenge_id_0001";
const CHALLENGE_NONCE = "challenge_nonce_0001";

interface QueryCall {
  sql: string;
  params: unknown[];
}

interface ChallengeRow {
  challenge_id: string;
  user_id: number;
  account_id: string;
  requester_device_id: string;
  target_device_id: string;
  action: "self-token-issue" | "self-token-rotate" | "linked-device-token-issue";
  nonce: string;
  created_at: Date;
  expires_at: Date;
  consumed_at: Date | null;
}

class FakeBootstrapChallengeDb implements DeviceLifecycleTokenBootstrapChallengeQueryClient {
  readonly calls: QueryCall[] = [];
  readonly rows: ChallengeRow[] = [];

  query(sql: string, params: unknown[]): DeviceLifecycleTokenBootstrapChallengeQueryResult {
    const normalized = sql.replace(/\s+/g, " ").trim();
    this.calls.push({ sql: normalized, params });

    if (normalized.startsWith("INSERT INTO device_lifecycle_token_bootstrap_challenges")) {
      const [
        challengeId,
        userId,
        accountId,
        requesterDeviceId,
        targetDeviceId,
        action,
        nonce,
        createdAt,
        expiresAt,
      ] = params;
      if (this.rows.some((row) => row.challenge_id === challengeId)) {
        const err = new Error("unique_violation") as Error & { code: string };
        err.code = "23505";
        throw err;
      }
      const row: ChallengeRow = {
        challenge_id: challengeId as string,
        user_id: userId as number,
        account_id: accountId as string,
        requester_device_id: requesterDeviceId as string,
        target_device_id: targetDeviceId as string,
        action: action as ChallengeRow["action"],
        nonce: nonce as string,
        created_at: createdAt as Date,
        expires_at: expiresAt as Date,
        consumed_at: null,
      };
      this.rows.push(row);
      return { rows: [{ ...row }], rowCount: 1 };
    }

    if (normalized.startsWith("SELECT challenge_id")) {
      const [userId, challengeId] = params;
      const row = this.rows.find((item) => (
        item.user_id === userId
        && item.challenge_id === challengeId
      ));
      return { rows: row ? [{ ...row }] : [], rowCount: row ? 1 : 0 };
    }

    if (normalized.startsWith("UPDATE device_lifecycle_token_bootstrap_challenges SET consumed_at")) {
      const [userId, challengeId, consumedAt] = params;
      const row = this.rows.find((item) => (
        item.user_id === userId
        && item.challenge_id === challengeId
        && item.consumed_at === null
      ));
      if (!row) return { rows: [], rowCount: 0 };
      row.consumed_at = consumedAt as Date;
      return { rows: [{ ...row }], rowCount: 1 };
    }

    throw new Error(`unexpected query: ${normalized}`);
  }
}

function selfIssuePayload(overrides: Partial<DeviceLifecycleTokenBootstrapPayload> = {}): DeviceLifecycleTokenBootstrapPayload {
  return {
    v: 1,
    kind: "device-lifecycle-token-bootstrap",
    action: "self-token-issue",
    account_id: alice.accountId,
    requester_device_id: alice.deviceId,
    target_device_id: alice.deviceId,
    challenge: {
      id: CHALLENGE_ID,
      nonce: CHALLENGE_NONCE,
    },
    delivery: {
      kind: "same-device-tls",
      target_device_id: alice.deviceId,
    },
    user_confirmation: {
      kind: "native-local-auth",
      confirmed_at: new Date(NOW + 30_000).toISOString(),
      nonce: "confirm_nonce_0001",
    },
    ...overrides,
  };
}

function linkedIssuePayload(overrides: Partial<DeviceLifecycleTokenBootstrapPayload> = {}): DeviceLifecycleTokenBootstrapPayload {
  return selfIssuePayload({
    action: "linked-device-token-issue",
    target_device_id: bob.deviceId,
    challenge: {
      id: "challenge_id_0002",
      nonce: "challenge_nonce_0002",
    },
    delivery: {
      kind: "target-device-encrypted",
      target_device_id: bob.deviceId,
      device_public_key: bob.devicePublicKey,
      encryption: "ECDH-P256-AES-GCM-SHA256",
    },
    ...overrides,
  });
}

function activeDevice(overrides: Partial<IdentityDeviceRecord> = {}): IdentityDeviceRecord {
  return {
    id: 1,
    user_id: USER_ID,
    account_id: alice.accountId,
    device_id: alice.deviceId,
    identity_public_key: alice.identityPublicKey,
    device_public_key: alice.devicePublicKey,
    signing_public_key: alice.signingPublicKey,
    created_at: new Date(NOW).toISOString(),
    last_seen_at: new Date(NOW).toISOString(),
    revoked_at: null,
    ...overrides,
  };
}

function envelopeFor(payload: DeviceLifecycleTokenBootstrapPayload): DeviceLifecycleTokenBootstrapSignatureEnvelope {
  return {
    v: DEVICE_LIFECYCLE_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_SIGNATURE_KIND,
    algorithm: DEVICE_LIFECYCLE_SIGNATURE_ALGORITHM,
    signer: {
      account_id: alice.accountId,
      device_id: alice.deviceId,
      signing_public_key: alice.signingPublicKey,
    },
    payload,
    signature: "A".repeat(86),
  };
}

function allSql(db: FakeBootstrapChallengeDb): string {
  return db.calls.map((call) => call.sql).join("\n");
}

test("device lifecycle bootstrap challenge service issues bounded one-time challenges", async () => {
  const db = new FakeBootstrapChallengeDb();

  const result = await issueDeviceLifecycleTokenBootstrapChallenge(
    db,
    {
      userId: USER_ID,
      account_id: alice.accountId,
      requester_device_id: alice.deviceId,
      target_device_id: alice.deviceId,
      action: "self-token-issue",
    },
    {
      nowMs: NOW,
      ttlMs: 60_000,
      idFactory: () => CHALLENGE_ID,
      nonceFactory: () => CHALLENGE_NONCE,
    },
  );

  assert.equal(result.status, "issued");
  assert.equal(result.userId, USER_ID);
  assert.deepEqual(result.challenge, {
    id: CHALLENGE_ID,
    nonce: CHALLENGE_NONCE,
    action: "self-token-issue",
    account_id: alice.accountId,
    requester_device_id: alice.deviceId,
    target_device_id: alice.deviceId,
    issued_at: new Date(NOW).toISOString(),
    expires_at: new Date(NOW + 60_000).toISOString(),
    consumed_at: null,
  });
  assert.equal(db.rows.length, 1);
});

test("device lifecycle bootstrap challenge service rejects unsafe issue inputs", async () => {
  const db = new FakeBootstrapChallengeDb();

  await assert.rejects(
    () => issueDeviceLifecycleTokenBootstrapChallenge(
      db,
      {
        userId: 0,
        account_id: alice.accountId,
        requester_device_id: alice.deviceId,
        target_device_id: alice.deviceId,
        action: "self-token-issue",
      },
      { nowMs: NOW, ttlMs: 60_000 },
    ),
    /bad_user_id/,
  );
  await assert.rejects(
    () => issueDeviceLifecycleTokenBootstrapChallenge(
      db,
      {
        userId: USER_ID,
        account_id: alice.accountId,
        requester_device_id: alice.deviceId,
        target_device_id: alice.deviceId,
        action: "self-token-issue",
      },
      { nowMs: NOW, ttlMs: 1_000 },
    ),
    /bad_bootstrap_challenge_ttl/,
  );
  await assert.rejects(
    () => issueDeviceLifecycleTokenBootstrapChallenge(
      db,
      {
        userId: USER_ID,
        account_id: alice.accountId,
        requester_device_id: alice.deviceId,
        target_device_id: alice.deviceId,
        action: "self-token-issue",
      },
      {
        nowMs: NOW,
        ttlMs: 60_000,
        idFactory: () => "short",
      },
    ),
    /bad_bootstrap_challenge_id/,
  );
});

test("device lifecycle bootstrap challenge service loads and consumes matching challenges once", async () => {
  const db = new FakeBootstrapChallengeDb();
  const issued = await issueDeviceLifecycleTokenBootstrapChallenge(
    db,
    {
      userId: USER_ID,
      account_id: alice.accountId,
      requester_device_id: alice.deviceId,
      target_device_id: alice.deviceId,
      action: "self-token-issue",
    },
    {
      nowMs: NOW,
      ttlMs: 60_000,
      idFactory: () => CHALLENGE_ID,
      nonceFactory: () => CHALLENGE_NONCE,
    },
  );
  const loaded = await loadDeviceLifecycleTokenBootstrapChallengeForUser(db, {
    userId: USER_ID,
    challengeId: CHALLENGE_ID,
  });

  assert.deepEqual(loaded, {
    status: "found",
    userId: USER_ID,
    challenge: issued.challenge,
  });
  assert.match(allSql(db), /FOR UPDATE/);

  const consumed = await consumeDeviceLifecycleTokenBootstrapChallengeForPayload(
    db,
    { userId: USER_ID, payload: selfIssuePayload() },
    { nowMs: NOW + 30_000 },
  );

  assert.equal(consumed.status, "consumed");
  assert.equal(consumed.status === "consumed" ? consumed.challenge.consumed_at : null, new Date(NOW + 30_000).toISOString());
  assert.equal(db.rows[0].consumed_at?.toISOString(), new Date(NOW + 30_000).toISOString());

  assert.deepEqual(
    await consumeDeviceLifecycleTokenBootstrapChallengeForPayload(
      db,
      { userId: USER_ID, payload: selfIssuePayload() },
      { nowMs: NOW + 31_000 },
    ),
    { status: "challenge_already_used" },
  );
});

test("device lifecycle bootstrap challenge service rejects missing, mismatched, and expired consume attempts", async () => {
  const missing = new FakeBootstrapChallengeDb();
  assert.deepEqual(
    await consumeDeviceLifecycleTokenBootstrapChallengeForPayload(
      missing,
      { userId: USER_ID, payload: selfIssuePayload() },
      { nowMs: NOW + 1_000 },
    ),
    { status: "challenge_not_found" },
  );

  const mismatch = new FakeBootstrapChallengeDb();
  await issueDeviceLifecycleTokenBootstrapChallenge(
    mismatch,
    {
      userId: USER_ID,
      account_id: alice.accountId,
      requester_device_id: alice.deviceId,
      target_device_id: alice.deviceId,
      action: "self-token-issue",
    },
    {
      nowMs: NOW,
      ttlMs: 60_000,
      idFactory: () => CHALLENGE_ID,
      nonceFactory: () => CHALLENGE_NONCE,
    },
  );
  assert.deepEqual(
    await consumeDeviceLifecycleTokenBootstrapChallengeForPayload(
      mismatch,
      {
        userId: USER_ID,
        payload: selfIssuePayload({
          action: "self-token-rotate",
        }),
      },
      { nowMs: NOW + 1_000 },
    ),
    { status: "challenge_mismatch" },
  );

  const expired = new FakeBootstrapChallengeDb();
  await issueDeviceLifecycleTokenBootstrapChallenge(
    expired,
    {
      userId: USER_ID,
      account_id: alice.accountId,
      requester_device_id: alice.deviceId,
      target_device_id: alice.deviceId,
      action: "self-token-issue",
    },
    {
      nowMs: NOW,
      ttlMs: 30_000,
      idFactory: () => CHALLENGE_ID,
      nonceFactory: () => CHALLENGE_NONCE,
    },
  );
  assert.deepEqual(
    await consumeDeviceLifecycleTokenBootstrapChallengeForPayload(
      expired,
      { userId: USER_ID, payload: selfIssuePayload() },
      { nowMs: NOW + 30_000 },
    ),
    { status: "challenge_expired" },
  );
  assert.equal(expired.rows[0].consumed_at, null);
});

test("stored lifecycle bootstrap challenge feeds policy evaluation before one-time consume", async () => {
  const db = new FakeBootstrapChallengeDb();
  const payload = linkedIssuePayload();
  await issueDeviceLifecycleTokenBootstrapChallenge(
    db,
    {
      userId: USER_ID,
      account_id: payload.account_id,
      requester_device_id: payload.requester_device_id,
      target_device_id: payload.target_device_id,
      action: payload.action,
    },
    {
      nowMs: NOW,
      ttlMs: 60_000,
      idFactory: () => payload.challenge.id,
      nonceFactory: () => payload.challenge.nonce,
    },
  );

  const loaded = await loadDeviceLifecycleTokenBootstrapChallengeForUser(db, {
    userId: USER_ID,
    challengeId: payload.challenge.id,
  });
  assert.equal(loaded.status, "found");

  const decision = evaluateDeviceLifecycleTokenBootstrap(envelopeFor(payload), {
    nowMs: NOW + 30_000,
    signerDevice: activeDevice(),
    targetDevice: activeDevice({
      id: 2,
      device_id: bob.deviceId,
      identity_public_key: alice.identityPublicKey,
      device_public_key: bob.devicePublicKey,
      signing_public_key: bob.signingPublicKey,
    }),
    challenge: loaded.status === "found" ? loaded.challenge : null,
  });
  assert.equal(decision.status, "allowed");
  assert.equal(decision.status === "allowed" ? decision.tokenPlaintextAllowed : true, false);

  assert.equal(
    (await consumeDeviceLifecycleTokenBootstrapChallengeForPayload(
      db,
      { userId: USER_ID, payload },
      { nowMs: NOW + 30_000 },
    )).status,
    "consumed",
  );
});
