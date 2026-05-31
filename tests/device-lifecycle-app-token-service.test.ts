import { test } from "node:test";
import assert from "node:assert/strict";

import {
  issueDeviceLifecycleAppAuthToken,
  revokeDeviceLifecycleAppAuthToken,
  revokeDeviceLifecycleAppAuthTokensForDevice,
  rotateDeviceLifecycleAppAuthToken,
} from "../src/services/deviceLifecycleAppTokenService.js";
import {
  hashDeviceLifecycleAppAuthToken,
  resolveDeviceLifecycleAppAuthToken,
  type DeviceLifecycleAppTokenQueryClient,
  type DeviceLifecycleAppTokenQueryResult,
} from "../src/services/deviceLifecycleAppTokenResolver.js";

const NOW = 1_770_000_000_000;
const TOKEN_A = "A".repeat(43);
const TOKEN_B = "B".repeat(43);
const TOKEN_C = "C".repeat(43);
const SIGNING_KEY = "S".repeat(87);
const IDENTITY_KEY = "I".repeat(87);

interface QueryCall {
  sql: string;
  params: unknown[];
}

interface IdentityDeviceRow {
  id: number;
  user_id: number;
  account_id: string;
  device_id: string;
  identity_public_key: string;
  signing_public_key: string | null;
  revoked_at: string | Date | null;
}

interface AppAccountRow {
  id: number;
  user_id: number;
  account_id: string;
  identity_public_key: string;
  disabled_at: string | Date | null;
}

interface TokenRow {
  id: number;
  user_id: number;
  account_id: string;
  device_id: string;
  token_hash: string;
  created_at: Date;
  expires_at: Date;
  revoked_at: Date | string | null;
  last_used_at: Date | null;
}

class UniqueViolation extends Error {
  code = "23505";
}

class FakeLifecycleTokenDb implements DeviceLifecycleAppTokenQueryClient {
  readonly calls: QueryCall[] = [];
  readonly identityDevices: IdentityDeviceRow[];
  readonly appAccounts: AppAccountRow[];
  readonly tokens: TokenRow[] = [];
  private nextTokenId = 1;

  constructor(identityDevices: IdentityDeviceRow[], appAccounts?: AppAccountRow[]) {
    this.identityDevices = identityDevices.map((device) => ({ ...device }));
    this.appAccounts = (appAccounts ?? identityDevices.map((device, index) => ({
      id: index + 1,
      user_id: device.user_id,
      account_id: device.account_id,
      identity_public_key: device.identity_public_key,
      disabled_at: null,
    }))).map((account) => ({ ...account }));
  }

  seedToken(token: string, overrides: Partial<TokenRow> = {}): TokenRow {
    const row: TokenRow = {
      id: this.nextTokenId++,
      user_id: 101,
      account_id: "acct_alice",
      device_id: "dev_alice_phone",
      token_hash: hashDeviceLifecycleAppAuthToken(token),
      created_at: new Date(NOW),
      expires_at: new Date(NOW + 60_000),
      revoked_at: null,
      last_used_at: null,
      ...overrides,
    };
    this.tokens.push(row);
    return row;
  }

  query(sql: string, params: unknown[]): DeviceLifecycleAppTokenQueryResult {
    const normalized = sql.replace(/\s+/g, " ").trim();
    this.calls.push({ sql: normalized, params });

    if (normalized.startsWith("SELECT d.id, d.signing_public_key FROM identity_devices d")) {
      const [userId, accountId, deviceId] = params;
      const row = this.identityDevices.find((device) => (
        device.user_id === userId
        && device.account_id === accountId
        && device.device_id === deviceId
        && device.revoked_at === null
      ));
      const account = row ? this.appAccounts.find((candidate) => (
        candidate.user_id === row.user_id
        && candidate.account_id === row.account_id
        && candidate.identity_public_key === row.identity_public_key
        && candidate.disabled_at === null
      )) : null;
      if (!row || !account) return { rows: [], rowCount: 0 };
      return { rows: row ? [{ id: row.id, signing_public_key: row.signing_public_key }] : [], rowCount: row ? 1 : 0 };
    }

    if (
      normalized.startsWith("UPDATE device_lifecycle_auth_tokens SET revoked_at")
      && normalized.includes("WHERE user_id = $1")
    ) {
      const [userId, accountId, deviceId, revokedAt] = params;
      const rows = this.tokens.filter((token) => (
        token.user_id === userId
        && token.account_id === accountId
        && token.device_id === deviceId
        && token.revoked_at === null
      ));
      for (const row of rows) {
        row.revoked_at = revokedAt as Date;
      }
      return { rows: rows.map((row) => ({ id: row.id })), rowCount: rows.length };
    }

    if (
      normalized.startsWith("UPDATE device_lifecycle_auth_tokens SET revoked_at")
      && normalized.includes("WHERE token_hash = $1")
    ) {
      const [tokenHash, revokedAt] = params;
      const rows = this.tokens.filter((token) => (
        token.token_hash === tokenHash
        && token.revoked_at === null
      ));
      for (const row of rows) {
        row.revoked_at = revokedAt as Date;
      }
      return { rows: rows.map((row) => ({ id: row.id })), rowCount: rows.length };
    }

    if (normalized.startsWith("INSERT INTO device_lifecycle_auth_tokens")) {
      const [userId, accountId, deviceId, tokenHash, createdAt, expiresAt] = params;
      const tokenHashExists = this.tokens.some((token) => token.token_hash === tokenHash);
      const activeDeviceTokenExists = this.tokens.some((token) => (
        token.user_id === userId
        && token.account_id === accountId
        && token.device_id === deviceId
        && token.revoked_at === null
      ));
      if (tokenHashExists || activeDeviceTokenExists) {
        throw new UniqueViolation();
      }
      const row: TokenRow = {
        id: this.nextTokenId++,
        user_id: userId as number,
        account_id: accountId as string,
        device_id: deviceId as string,
        token_hash: tokenHash as string,
        created_at: createdAt as Date,
        expires_at: expiresAt as Date,
        revoked_at: null,
        last_used_at: null,
      };
      this.tokens.push(row);
      return { rows: [{ id: row.id }], rowCount: 1 };
    }

    if (normalized.startsWith("SELECT t.user_id")) {
      const [tokenHash] = params;
      const token = this.tokens.find((row) => row.token_hash === tokenHash);
      if (!token) return { rows: [], rowCount: 0 };
      const identityDevice = this.identityDevices.find((device) => (
        device.user_id === token.user_id
        && device.account_id === token.account_id
        && device.device_id === token.device_id
        && device.revoked_at === null
      ));
      const appAccount = identityDevice ? this.appAccounts.find((account) => (
        account.user_id === identityDevice.user_id
        && account.account_id === identityDevice.account_id
        && account.identity_public_key === identityDevice.identity_public_key
        && account.disabled_at === null
      )) : null;
      if (!identityDevice || !appAccount) return { rows: [], rowCount: 0 };
      return {
        rows: [{
          user_id: token.user_id,
          account_id: token.account_id,
          device_id: token.device_id,
          expires_at: token.expires_at,
          revoked_at: token.revoked_at,
          identity_device_id: identityDevice.id,
          device_revoked_at: identityDevice.revoked_at,
          device_identity_public_key: identityDevice.identity_public_key,
          app_account_id: appAccount.id,
          app_account_user_id: appAccount.user_id,
          app_account_account_id: appAccount.account_id,
          app_account_identity_public_key: appAccount.identity_public_key,
          app_account_disabled_at: appAccount.disabled_at,
        }],
        rowCount: 1,
      };
    }

    if (normalized.startsWith("UPDATE device_lifecycle_auth_tokens SET last_used_at")) {
      const [tokenHash] = params;
      const token = this.tokens.find((row) => row.token_hash === tokenHash && row.revoked_at === null);
      if (!token) return { rows: [], rowCount: 0 };
      token.last_used_at = new Date(NOW);
      return { rows: [{ id: token.id }], rowCount: 1 };
    }

    throw new Error(`unexpected query: ${normalized}`);
  }
}

function activeDevice(overrides: Partial<IdentityDeviceRow> = {}): IdentityDeviceRow {
  return {
    id: 1,
    user_id: 101,
    account_id: "acct_alice",
    device_id: "dev_alice_phone",
    identity_public_key: IDENTITY_KEY,
    signing_public_key: SIGNING_KEY,
    revoked_at: null,
    ...overrides,
  };
}

function activeAccount(overrides: Partial<AppAccountRow> = {}): AppAccountRow {
  return {
    id: 1,
    user_id: 101,
    account_id: "acct_alice",
    identity_public_key: IDENTITY_KEY,
    disabled_at: null,
    ...overrides,
  };
}

function allQueryParams(db: FakeLifecycleTokenDb): unknown[] {
  return db.calls.flatMap((call) => call.params);
}

test("device lifecycle token service issues hash-only tokens for active signing devices", async () => {
  const db = new FakeLifecycleTokenDb([activeDevice()]);

  const result = await issueDeviceLifecycleAppAuthToken(
    db,
    { userId: 101, account_id: "acct_alice", device_id: "dev_alice_phone" },
    { nowMs: NOW, ttlMs: 60_000, tokenFactory: () => TOKEN_A },
  );

  assert.deepEqual(result, {
    status: "issued",
    token: TOKEN_A,
    userId: 101,
    accountId: "acct_alice",
    deviceId: "dev_alice_phone",
    issuedAtMs: NOW,
    expiresAtMs: NOW + 60_000,
  });
  assert.equal("tokenHash" in result, false);
  assert.equal(db.tokens.length, 1);
  assert.equal(db.tokens[0].token_hash, hashDeviceLifecycleAppAuthToken(TOKEN_A));
  assert.equal(db.tokens[0].created_at.toISOString(), new Date(NOW).toISOString());
  assert.equal(db.tokens[0].expires_at.toISOString(), new Date(NOW + 60_000).toISOString());
  assert.equal(allQueryParams(db).includes(TOKEN_A), false);
});

test("device lifecycle token service refuses missing, revoked, or non-signing devices", async () => {
  const missing = new FakeLifecycleTokenDb([]);
  assert.deepEqual(
    await issueDeviceLifecycleAppAuthToken(
      missing,
      { userId: 101, account_id: "acct_alice", device_id: "dev_alice_phone" },
      { nowMs: NOW, ttlMs: 60_000, tokenFactory: () => TOKEN_A },
    ),
    { status: "device_not_found" },
  );
  assert.equal(missing.tokens.length, 0);

  const revoked = new FakeLifecycleTokenDb([activeDevice({ revoked_at: "2026-05-22T00:00:00.000Z" })]);
  assert.deepEqual(
    await issueDeviceLifecycleAppAuthToken(
      revoked,
      { userId: 101, account_id: "acct_alice", device_id: "dev_alice_phone" },
      { nowMs: NOW, ttlMs: 60_000, tokenFactory: () => TOKEN_A },
    ),
    { status: "device_not_found" },
  );

  const bridgeOnly = new FakeLifecycleTokenDb([activeDevice({ signing_public_key: null })]);
  assert.deepEqual(
    await issueDeviceLifecycleAppAuthToken(
      bridgeOnly,
      { userId: 101, account_id: "acct_alice", device_id: "dev_alice_phone" },
      { nowMs: NOW, ttlMs: 60_000, tokenFactory: () => TOKEN_A },
    ),
    { status: "signing_key_missing" },
  );
  assert.equal(bridgeOnly.tokens.length, 0);
});

test("device lifecycle token service refuses devices without an active app account ledger", async () => {
  const missingAccount = new FakeLifecycleTokenDb([activeDevice()], []);
  assert.deepEqual(
    await issueDeviceLifecycleAppAuthToken(
      missingAccount,
      { userId: 101, account_id: "acct_alice", device_id: "dev_alice_phone" },
      { nowMs: NOW, ttlMs: 60_000, tokenFactory: () => TOKEN_A },
    ),
    { status: "device_not_found" },
  );
  assert.equal(missingAccount.tokens.length, 0);

  const disabledAccount = new FakeLifecycleTokenDb(
    [activeDevice()],
    [activeAccount({ disabled_at: "2026-05-24T00:00:00.000Z" })],
  );
  assert.deepEqual(
    await issueDeviceLifecycleAppAuthToken(
      disabledAccount,
      { userId: 101, account_id: "acct_alice", device_id: "dev_alice_phone" },
      { nowMs: NOW, ttlMs: 60_000, tokenFactory: () => TOKEN_A },
    ),
    { status: "device_not_found" },
  );

  const mismatchedAccountKey = new FakeLifecycleTokenDb(
    [activeDevice()],
    [activeAccount({ identity_public_key: "J".repeat(87) })],
  );
  assert.deepEqual(
    await issueDeviceLifecycleAppAuthToken(
      mismatchedAccountKey,
      { userId: 101, account_id: "acct_alice", device_id: "dev_alice_phone" },
      { nowMs: NOW, ttlMs: 60_000, tokenFactory: () => TOKEN_A },
    ),
    { status: "device_not_found" },
  );
});

test("device lifecycle token rotation revokes the previous device token", async () => {
  const db = new FakeLifecycleTokenDb([activeDevice()]);
  db.seedToken(TOKEN_A);

  const result = await rotateDeviceLifecycleAppAuthToken(
    db,
    { userId: 101, account_id: "acct_alice", device_id: "dev_alice_phone" },
    { nowMs: NOW + 1_000, ttlMs: 60_000, tokenFactory: () => TOKEN_B },
  );

  assert.equal(result.status, "issued");
  assert.equal(result.status === "issued" ? result.token : "", TOKEN_B);
  assert.equal(db.tokens.length, 2);
  assert.notEqual(db.tokens.find((row) => row.token_hash === hashDeviceLifecycleAppAuthToken(TOKEN_A))?.revoked_at, null);
  assert.equal(db.tokens.find((row) => row.token_hash === hashDeviceLifecycleAppAuthToken(TOKEN_B))?.revoked_at, null);

  assert.deepEqual(
    await resolveDeviceLifecycleAppAuthToken(db, TOKEN_A, { nowMs: NOW + 2_000, recordLastUsed: false }),
    { ok: false },
  );
  assert.equal(
    (await resolveDeviceLifecycleAppAuthToken(db, TOKEN_B, { nowMs: NOW + 2_000, recordLastUsed: false })).ok,
    true,
  );
});

test("device lifecycle token service can revoke by token without using plaintext SQL params", async () => {
  const db = new FakeLifecycleTokenDb([activeDevice()]);
  db.seedToken(TOKEN_A);

  assert.deepEqual(
    await revokeDeviceLifecycleAppAuthToken(db, TOKEN_A, { nowMs: NOW + 5_000 }),
    { status: "revoked", revokedCount: 1 },
  );
  assert.equal(db.tokens[0].revoked_at instanceof Date, true);
  assert.equal(allQueryParams(db).includes(TOKEN_A), false);

  const callsBeforeBadToken = db.calls.length;
  assert.deepEqual(
    await revokeDeviceLifecycleAppAuthToken(db, "short", { nowMs: NOW + 5_000 }),
    { status: "bad_token", revokedCount: 0 },
  );
  assert.equal(db.calls.length, callsBeforeBadToken);
});

test("device lifecycle token service revokes all tokens scoped to a device", async () => {
  const db = new FakeLifecycleTokenDb([
    activeDevice(),
    activeDevice({ id: 2, device_id: "dev_alice_laptop" }),
  ]);
  db.seedToken(TOKEN_A);
  db.seedToken(TOKEN_B, { device_id: "dev_alice_laptop" });

  assert.deepEqual(
    await revokeDeviceLifecycleAppAuthTokensForDevice(
      db,
      { userId: 101, account_id: "acct_alice", device_id: "dev_alice_phone" },
      { nowMs: NOW + 7_000 },
    ),
    { status: "revoked", revokedCount: 1 },
  );
  assert.notEqual(db.tokens.find((row) => row.token_hash === hashDeviceLifecycleAppAuthToken(TOKEN_A))?.revoked_at, null);
  assert.equal(db.tokens.find((row) => row.token_hash === hashDeviceLifecycleAppAuthToken(TOKEN_B))?.revoked_at, null);
});

test("device lifecycle token service enforces ttl, user, and one-active-token policy", async () => {
  const db = new FakeLifecycleTokenDb([activeDevice()]);
  await assert.rejects(
    () => issueDeviceLifecycleAppAuthToken(
      db,
      { userId: 101, account_id: "acct_alice", device_id: "dev_alice_phone" },
      { nowMs: NOW, ttlMs: 1_000, tokenFactory: () => TOKEN_A },
    ),
    /bad_lifecycle_token_ttl/,
  );
  await assert.rejects(
    () => issueDeviceLifecycleAppAuthToken(
      db,
      { userId: 0, account_id: "acct_alice", device_id: "dev_alice_phone" },
      { nowMs: NOW, ttlMs: 60_000, tokenFactory: () => TOKEN_A },
    ),
    /bad_user_id/,
  );

  db.seedToken(TOKEN_A);
  assert.deepEqual(
    await issueDeviceLifecycleAppAuthToken(
      db,
      { userId: 101, account_id: "acct_alice", device_id: "dev_alice_phone" },
      {
        nowMs: NOW,
        ttlMs: 60_000,
        tokenFactory: () => TOKEN_B,
        revokeExistingTokens: false,
      },
    ),
    { status: "token_conflict" },
  );
});

test("device lifecycle token service retries token-hash collisions without exposing plaintext", async () => {
  const db = new FakeLifecycleTokenDb([activeDevice()]);
  db.seedToken(TOKEN_A, {
    user_id: 202,
    account_id: "acct_bob",
    device_id: "dev_bob_phone",
    revoked_at: "2026-05-22T00:00:00.000Z",
  });
  const generated = [TOKEN_A, TOKEN_C];

  const result = await issueDeviceLifecycleAppAuthToken(
    db,
    { userId: 101, account_id: "acct_alice", device_id: "dev_alice_phone" },
    {
      nowMs: NOW,
      ttlMs: 60_000,
      tokenFactory: () => generated.shift()!,
    },
  );

  assert.equal(result.status, "issued");
  assert.equal(result.status === "issued" ? result.token : "", TOKEN_C);
  assert.equal(db.tokens.some((row) => row.token_hash === hashDeviceLifecycleAppAuthToken(TOKEN_C)), true);
  assert.equal(allQueryParams(db).includes(TOKEN_A), false);
  assert.equal(allQueryParams(db).includes(TOKEN_C), false);
});
