import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { webcrypto } from "node:crypto";

import {
  executeDeviceLifecycleTokenBootstrapTransactionForUserWithPool,
  type DeviceLifecycleTokenBootstrapTransactionPool,
  type DeviceLifecycleTokenBootstrapTransactionQueryClient,
} from "../src/services/deviceLifecycleTokenBootstrapTransactionService.js";
import {
  decryptDeviceLifecycleTokenDeliveryEnvelope,
  importRawP256PublicKeyForDeviceLifecycleTokenDelivery,
} from "../src/services/deviceLifecycleTokenDeliveryEnvelope.js";
import {
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_SIGNATURE_KIND,
  type DeviceLifecycleTokenBootstrapPayload,
  type DeviceLifecycleTokenBootstrapSignatureEnvelope,
} from "../src/services/deviceLifecycleTokenBootstrapPolicy.js";
import {
  hashDeviceLifecycleAppAuthToken,
} from "../src/services/deviceLifecycleAppTokenResolver.js";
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
const NOW = Date.parse("2026-05-22T00:02:00.000Z");
const TOKEN_A = "token_A_0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const TOKEN_B = "token_B_0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const TOKEN_C = "token_C_0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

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

interface TokenRow {
  id: number;
  user_id: number;
  account_id: string;
  device_id: string;
  token_hash: string;
  created_at: Date;
  expires_at: Date;
  revoked_at: Date | null;
  last_used_at: Date | null;
}

interface AppAccountRow {
  id: number;
  user_id: number;
  account_id: string;
  identity_public_key: string;
  disabled_at: Date | string | null;
}

class UniqueViolation extends Error {
  code = "23505";
}

class FakeBootstrapTransactionDb {
  identityDevices: any[];
  appAccounts: AppAccountRow[];
  challenges: ChallengeRow[] = [];
  tokens: TokenRow[] = [];
  locks: string[] = [];
  clients: FakeBootstrapTransactionClient[] = [];
  nextTokenId = 1;

  constructor(identityDevices: IdentityDeviceRecord[], appAccounts?: AppAccountRow[]) {
    this.identityDevices = identityDevices.map((device) => ({ ...device }));
    this.appAccounts = (appAccounts ?? identityDevices.map((device, index) => ({
      id: index + 1,
      user_id: device.user_id,
      account_id: device.account_id,
      identity_public_key: device.identity_public_key,
      disabled_at: null,
    }))).map((account) => ({ ...account }));
  }

  seedChallenge(payload: DeviceLifecycleTokenBootstrapPayload): void {
    this.challenges.push({
      challenge_id: payload.challenge.id,
      user_id: USER_ID,
      account_id: payload.account_id,
      requester_device_id: payload.requester_device_id,
      target_device_id: payload.target_device_id,
      action: payload.action,
      nonce: payload.challenge.nonce,
      created_at: new Date(NOW - 30_000),
      expires_at: new Date(NOW + 60_000),
      consumed_at: null,
    });
  }

  seedToken(token: string, overrides: Partial<TokenRow> = {}): void {
    this.tokens.push({
      id: this.nextTokenId++,
      user_id: USER_ID,
      account_id: alice.accountId,
      device_id: alice.deviceId,
      token_hash: hashDeviceLifecycleAppAuthToken(token),
      created_at: new Date(NOW - 60_000),
      expires_at: new Date(NOW + 60_000),
      revoked_at: null,
      last_used_at: null,
      ...overrides,
    });
  }
}

class FakeBootstrapTransactionClient implements DeviceLifecycleTokenBootstrapTransactionQueryClient {
  statements: string[] = [];
  released = false;
  private snapshot: {
    identityDevices: any[];
    appAccounts: AppAccountRow[];
    challenges: ChallengeRow[];
    tokens: TokenRow[];
    nextTokenId: number;
  } | null = null;

  constructor(private readonly db: FakeBootstrapTransactionDb) {}

  release(): void {
    this.released = true;
  }

  async query(sql: string, params: unknown[] = []): Promise<{ rows: any[]; rowCount?: number }> {
    const normalized = sql.replace(/\s+/g, " ").trim();
    this.statements.push(normalized);

    if (normalized === "BEGIN") {
      this.snapshot = {
        identityDevices: this.db.identityDevices.map((row) => ({ ...row })),
        appAccounts: this.db.appAccounts.map((row) => ({ ...row })),
        challenges: this.db.challenges.map((row) => ({ ...row })),
        tokens: this.db.tokens.map((row) => ({ ...row })),
        nextTokenId: this.db.nextTokenId,
      };
      return { rows: [] };
    }

    if (normalized === "COMMIT") {
      this.snapshot = null;
      return { rows: [] };
    }

    if (normalized === "ROLLBACK") {
      if (this.snapshot) {
        this.db.identityDevices = this.snapshot.identityDevices.map((row) => ({ ...row }));
        this.db.appAccounts = this.snapshot.appAccounts.map((row) => ({ ...row }));
        this.db.challenges = this.snapshot.challenges.map((row) => ({ ...row }));
        this.db.tokens = this.snapshot.tokens.map((row) => ({ ...row }));
        this.db.nextTokenId = this.snapshot.nextTokenId;
        this.snapshot = null;
      }
      return { rows: [] };
    }

    if (normalized.startsWith("SELECT pg_advisory_xact_lock")) {
      this.db.locks.push(params[0] as string);
      return { rows: [] };
    }

    if (normalized.startsWith("SELECT * FROM identity_devices")) {
      const [userId, accountId, deviceId] = params;
      const row = this.db.identityDevices.find((device) => (
        device.user_id === userId
        && device.account_id === accountId
        && device.device_id === deviceId
      ));
      return { rows: row ? [{ ...row }] : [], rowCount: row ? 1 : 0 };
    }

    if (normalized.startsWith("SELECT challenge_id")) {
      const [userId, challengeId] = params;
      const row = this.db.challenges.find((challenge) => (
        challenge.user_id === userId
        && challenge.challenge_id === challengeId
      ));
      return { rows: row ? [{ ...row }] : [], rowCount: row ? 1 : 0 };
    }

    if (normalized.startsWith("UPDATE device_lifecycle_token_bootstrap_challenges SET consumed_at")) {
      const [userId, challengeId, consumedAt] = params;
      const row = this.db.challenges.find((challenge) => (
        challenge.user_id === userId
        && challenge.challenge_id === challengeId
        && challenge.consumed_at === null
      ));
      if (!row) return { rows: [], rowCount: 0 };
      row.consumed_at = consumedAt as Date;
      return { rows: [{ ...row }], rowCount: 1 };
    }

    if (normalized.startsWith("SELECT d.id, d.signing_public_key FROM identity_devices d")) {
      const [userId, accountId, deviceId] = params;
      const row = this.db.identityDevices.find((device) => (
        device.user_id === userId
        && device.account_id === accountId
        && device.device_id === deviceId
        && device.revoked_at === null
      ));
      const account = row ? this.db.appAccounts.find((candidate) => (
        candidate.user_id === row.user_id
        && candidate.account_id === row.account_id
        && candidate.identity_public_key === row.identity_public_key
        && candidate.disabled_at === null
      )) : null;
      return {
        rows: row && account ? [{ id: row.id, signing_public_key: row.signing_public_key ?? null }] : [],
        rowCount: row && account ? 1 : 0,
      };
    }

    if (
      normalized.startsWith("UPDATE device_lifecycle_auth_tokens SET revoked_at")
      && normalized.includes("WHERE user_id = $1")
    ) {
      const [userId, accountId, deviceId, revokedAt] = params;
      const rows = this.db.tokens.filter((token) => (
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

    if (normalized.startsWith("INSERT INTO device_lifecycle_auth_tokens")) {
      const [userId, accountId, deviceId, tokenHash, createdAt, expiresAt] = params;
      const tokenHashExists = this.db.tokens.some((token) => token.token_hash === tokenHash);
      const activeDeviceTokenExists = this.db.tokens.some((token) => (
        token.user_id === userId
        && token.account_id === accountId
        && token.device_id === deviceId
        && token.revoked_at === null
      ));
      if (tokenHashExists || activeDeviceTokenExists) {
        throw new UniqueViolation();
      }
      const row: TokenRow = {
        id: this.db.nextTokenId++,
        user_id: userId as number,
        account_id: accountId as string,
        device_id: deviceId as string,
        token_hash: tokenHash as string,
        created_at: createdAt as Date,
        expires_at: expiresAt as Date,
        revoked_at: null,
        last_used_at: null,
      };
      this.db.tokens.push(row);
      return { rows: [{ id: row.id }], rowCount: 1 };
    }

    throw new Error(`unexpected query: ${normalized}`);
  }
}

class FakeBootstrapTransactionPool implements DeviceLifecycleTokenBootstrapTransactionPool {
  constructor(private readonly db: FakeBootstrapTransactionDb) {}

  connect(): FakeBootstrapTransactionClient {
    const client = new FakeBootstrapTransactionClient(this.db);
    this.db.clients.push(client);
    return client;
  }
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

function targetDevice(overrides: Partial<IdentityDeviceRecord> = {}): IdentityDeviceRecord {
  return activeDevice({
    id: 2,
    device_id: bob.deviceId,
    identity_public_key: alice.identityPublicKey,
    device_public_key: vectors.ecdh.bobPublicRaw,
    signing_public_key: bob.signingPublicKey,
    ...overrides,
  });
}

function selfPayload(
  action: "self-token-issue" | "self-token-rotate" = "self-token-issue",
  overrides: Partial<DeviceLifecycleTokenBootstrapPayload> = {},
): DeviceLifecycleTokenBootstrapPayload {
  return {
    v: 1,
    kind: "device-lifecycle-token-bootstrap",
    action,
    account_id: alice.accountId,
    requester_device_id: alice.deviceId,
    target_device_id: alice.deviceId,
    challenge: {
      id: `challenge_${action.replaceAll("-", "_")}`,
      nonce: "challenge_nonce_self_001",
    },
    delivery: {
      kind: "same-device-tls",
      target_device_id: alice.deviceId,
    },
    user_confirmation: {
      kind: "native-local-auth",
      confirmed_at: new Date(NOW - 10_000).toISOString(),
      nonce: "confirm_nonce_001",
    },
    ...overrides,
  };
}

function linkedPayload(overrides: Partial<DeviceLifecycleTokenBootstrapPayload> = {}): DeviceLifecycleTokenBootstrapPayload {
  return selfPayload("self-token-issue", {
    action: "linked-device-token-issue",
    target_device_id: bob.deviceId,
    challenge: {
      id: "challenge_linked_001",
      nonce: "challenge_nonce_002",
    },
    delivery: {
      kind: "target-device-encrypted",
      target_device_id: bob.deviceId,
      device_public_key: vectors.ecdh.bobPublicRaw,
      encryption: "ECDH-P256-AES-GCM-SHA256",
    },
    ...overrides,
  });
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

async function importP256Private(jwk: JsonWebKey): Promise<CryptoKey> {
  return webcrypto.subtle.importKey(
    "jwk",
    jwk,
    { name: "ECDH", namedCurve: "P-256" },
    false,
    ["deriveBits"],
  );
}

async function deterministicServerEphemeralKeyPair(): Promise<CryptoKeyPair> {
  return {
    privateKey: await importP256Private(vectors.ecdh.alicePrivateJwk),
    publicKey: await importRawP256PublicKeyForDeviceLifecycleTokenDelivery(vectors.ecdh.alicePublicRaw),
  };
}

function allStatements(db: FakeBootstrapTransactionDb): string {
  return db.clients.flatMap((client) => client.statements).join("\n");
}

function allParams(db: FakeBootstrapTransactionDb): unknown[] {
  return db.clients.flatMap((client) => client.statements).flatMap(() => []);
}

test("token bootstrap transaction issues same-device plaintext token and consumes challenge atomically", async () => {
  const payload = selfPayload();
  const db = new FakeBootstrapTransactionDb([activeDevice()]);
  db.seedChallenge(payload);

  const result = await executeDeviceLifecycleTokenBootstrapTransactionForUserWithPool(
    USER_ID,
    envelopeFor(payload),
    new FakeBootstrapTransactionPool(db),
    { nowMs: NOW, tokenTtlMs: 60_000, tokenFactory: () => TOKEN_A },
  );

  assert.equal(result.status, "token_issued");
  assert.equal(result.status === "token_issued" ? result.token : "", TOKEN_A);
  assert.equal(result.status === "token_issued" ? result.tokenPlaintextAllowed : false, true);
  assert.equal(db.challenges[0].consumed_at?.toISOString(), new Date(NOW).toISOString());
  assert.equal(db.tokens.length, 1);
  assert.equal(db.tokens[0].account_id, alice.accountId);
  assert.equal(db.tokens[0].device_id, alice.deviceId);
  assert.equal(db.tokens[0].token_hash, hashDeviceLifecycleAppAuthToken(TOKEN_A));
  assert.match(allStatements(db), /^BEGIN/);
  assert.match(allStatements(db), /FOR UPDATE/);
  assert.match(allStatements(db), /COMMIT/);
  assert.equal(db.clients[0].released, true);
});

test("token bootstrap transaction rotates same-device lifecycle tokens", async () => {
  const payload = selfPayload("self-token-rotate");
  const db = new FakeBootstrapTransactionDb([activeDevice()]);
  db.seedChallenge(payload);
  db.seedToken(TOKEN_A);

  const result = await executeDeviceLifecycleTokenBootstrapTransactionForUserWithPool(
    USER_ID,
    envelopeFor(payload),
    new FakeBootstrapTransactionPool(db),
    { nowMs: NOW, tokenTtlMs: 60_000, tokenFactory: () => TOKEN_B },
  );

  assert.equal(result.status, "token_rotated");
  assert.equal(result.status === "token_rotated" ? result.token : "", TOKEN_B);
  assert.equal(db.tokens.length, 2);
  assert.notEqual(db.tokens[0].revoked_at, null);
  assert.equal(db.tokens[1].token_hash, hashDeviceLifecycleAppAuthToken(TOKEN_B));
});

test("token bootstrap transaction encrypts linked-device token delivery without returning plaintext", async () => {
  const payload = linkedPayload();
  const db = new FakeBootstrapTransactionDb([activeDevice(), targetDevice()]);
  db.seedChallenge(payload);

  const result = await executeDeviceLifecycleTokenBootstrapTransactionForUserWithPool(
    USER_ID,
    envelopeFor(payload),
    new FakeBootstrapTransactionPool(db),
    {
      nowMs: NOW,
      tokenTtlMs: 60_000,
      tokenFactory: () => TOKEN_C,
      deliveryEncryptOptions: {
        ephemeralKeyPair: await deterministicServerEphemeralKeyPair(),
        iv: vectors.deviceLifecycleTokenDelivery.iv,
      },
    },
  );

  assert.equal(result.status, "encrypted_token_issued");
  assert.equal(result.status === "encrypted_token_issued" ? result.tokenPlaintextAllowed : true, false);
  assert.equal(JSON.stringify(result).includes(TOKEN_C), false);
  assert.equal(db.tokens.length, 1);
  assert.equal(db.tokens[0].device_id, bob.deviceId);
  assert.equal(db.tokens[0].token_hash, hashDeviceLifecycleAppAuthToken(TOKEN_C));

  const targetPrivateKey = await importP256Private(vectors.ecdh.bobPrivateJwk);
  const decrypted = result.status === "encrypted_token_issued"
    ? await decryptDeviceLifecycleTokenDeliveryEnvelope(result.encryptedToken, targetPrivateKey)
    : null;
  assert.equal(decrypted?.token, TOKEN_C);
  assert.equal(decrypted?.device_id, bob.deviceId);
});

test("token bootstrap transaction rolls back consumed challenge when token issue fails", async () => {
  const payload = selfPayload();
  const db = new FakeBootstrapTransactionDb([activeDevice()]);
  db.seedChallenge(payload);
  db.seedToken(TOKEN_A, { device_id: "dev_existing_other" });

  const result = await executeDeviceLifecycleTokenBootstrapTransactionForUserWithPool(
    USER_ID,
    envelopeFor(payload),
    new FakeBootstrapTransactionPool(db),
    { nowMs: NOW, tokenTtlMs: 60_000, tokenFactory: () => TOKEN_A },
  );

  assert.deepEqual(result, { status: "token_conflict" });
  assert.equal(db.challenges[0].consumed_at, null);
  assert.equal(db.tokens.length, 1);
  assert.match(allStatements(db), /ROLLBACK/);
});

test("token bootstrap transaction requires app account ownership before token issue", async () => {
  const payload = selfPayload();
  const db = new FakeBootstrapTransactionDb([activeDevice()], []);
  db.seedChallenge(payload);

  const result = await executeDeviceLifecycleTokenBootstrapTransactionForUserWithPool(
    USER_ID,
    envelopeFor(payload),
    new FakeBootstrapTransactionPool(db),
    { nowMs: NOW, tokenTtlMs: 60_000, tokenFactory: () => TOKEN_A },
  );

  assert.deepEqual(result, { status: "device_not_found" });
  assert.equal(db.challenges[0].consumed_at, null);
  assert.equal(db.tokens.length, 0);
  assert.match(allStatements(db), /app_accounts/);
  assert.match(allStatements(db), /ROLLBACK/);
});

test("token bootstrap transaction rejects untrusted policy results before token issue", async () => {
  const payload = selfPayload();
  const db = new FakeBootstrapTransactionDb([activeDevice({ signing_public_key: undefined })]);
  db.seedChallenge(payload);

  const result = await executeDeviceLifecycleTokenBootstrapTransactionForUserWithPool(
    USER_ID,
    envelopeFor(payload),
    new FakeBootstrapTransactionPool(db),
    { nowMs: NOW, tokenTtlMs: 60_000, tokenFactory: () => TOKEN_A },
  );

  assert.deepEqual(result, { status: "signing_key_missing" });
  assert.equal(db.challenges[0].consumed_at, null);
  assert.equal(db.tokens.length, 0);
});

test("token bootstrap transaction service is private and not imported by the public server", () => {
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");
  assert.equal(serverSource.includes("deviceLifecycleTokenBootstrapTransactionService"), false);
});
