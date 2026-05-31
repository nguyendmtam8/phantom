import { test } from "node:test";
import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import {
  assessIdentityDeviceTrust,
  createIdentityDeviceTrustSnapshot,
  forgetIdentityDeviceTrustRecord,
  identityDeviceTrustStorageKey,
  loadIdentityDeviceTrustRecord,
  parseIdentityDeviceTrustRecord,
  rememberIdentityDeviceTrust,
} from "../mini-app/src/identityTrust.ts";

const vectors = JSON.parse(
  readFileSync(new URL("./fixtures/protocol-vectors.v1.json", import.meta.url), "utf8"),
);

const alice = vectors.identityDevice.alice;
const bob = vectors.identityDevice.bob;

class MemoryStorage {
  private values = new Map<string, string>();

  getItem(key: string): string | null {
    return this.values.get(key) ?? null;
  }

  setItem(key: string, value: string): void {
    this.values.set(key, value);
  }

  removeItem(key: string): void {
    this.values.delete(key);
  }
}

class FailingRemoveStorage extends MemoryStorage {
  removeItem(): void {
    throw new Error("remove_failed");
  }
}

test("identity-device trust storage key is scoped and rejects unsafe ids", () => {
  assert.equal(
    identityDeviceTrustStorageKey("acct_alice", "acct_bob", "dev_phone"),
    "phantom_identity_device_trust_v1:acct_alice:acct_bob:dev_phone",
  );
  assert.equal(identityDeviceTrustStorageKey("../alice", "acct_bob", "dev_phone"), null);
  assert.equal(identityDeviceTrustStorageKey("acct_alice", "acct/bob", "dev_phone"), null);
  assert.equal(identityDeviceTrustStorageKey("acct_alice", "acct_bob", ""), null);
});

test("identity-device trust snapshot matches protocol hash and fingerprint vectors", async () => {
  const snapshot = await createIdentityDeviceTrustSnapshot(bob);

  assert.equal(snapshot.account_id, bob.accountId);
  assert.equal(snapshot.device_id, bob.deviceId);
  assert.equal(snapshot.identity_fingerprint, bob.identityFingerprint);
  assert.equal(snapshot.device_fingerprint, bob.deviceFingerprint);
  assert.equal(snapshot.identity_public_key_sha256, bob.identityPublicKeySha256);
  assert.equal(snapshot.device_public_key_sha256, bob.devicePublicKeySha256);
});

test("identity-device trust remembers only hash/fingerprint metadata", async () => {
  const storage = new MemoryStorage();
  const result = await rememberIdentityDeviceTrust(storage, {
    ownerAccountId: alice.accountId,
    party: bob,
    verified: true,
    now: 1000,
  });

  assert.equal(result.status, "stored");
  assert.equal(result.status === "stored" ? result.record.verified_at : undefined, 1000);

  const key = identityDeviceTrustStorageKey(alice.accountId, bob.accountId, bob.deviceId)!;
  const raw = storage.getItem(key)!;
  assert.equal(raw.includes(bob.identityPublicKey), false);
  assert.equal(raw.includes(bob.devicePublicKey), false);
  assert.equal(raw.includes(bob.identityPublicKeySha256), true);

  const record = loadIdentityDeviceTrustRecord(storage, alice.accountId, bob.accountId, bob.deviceId);
  assert.equal(record?.identity_public_key_sha256, bob.identityPublicKeySha256);
  assert.equal(record?.device_public_key_sha256, bob.devicePublicKeySha256);
});

test("identity-device trust preserves first seen and upgrades verification", async () => {
  const storage = new MemoryStorage();

  const first = await rememberIdentityDeviceTrust(storage, {
    ownerAccountId: alice.accountId,
    party: bob,
    now: 1000,
  });
  assert.equal(first.status, "stored");
  assert.equal(first.status === "stored" ? first.record.verified_at : undefined, undefined);

  const second = await rememberIdentityDeviceTrust(storage, {
    ownerAccountId: alice.accountId,
    party: bob,
    verified: true,
    now: 2000,
  });

  assert.equal(second.status, "stored");
  if (second.status === "stored") {
    assert.equal(second.record.first_seen_at, 1000);
    assert.equal(second.record.last_seen_at, 2000);
    assert.equal(second.record.verified_at, 2000);
  }
});

test("identity-device trust can forget one local peer-device trust record", async () => {
  const storage = new MemoryStorage();

  assert.deepEqual(
    forgetIdentityDeviceTrustRecord(storage, alice.accountId, bob.accountId, bob.deviceId),
    { status: "missing" },
  );

  await rememberIdentityDeviceTrust(storage, {
    ownerAccountId: alice.accountId,
    party: bob,
    verified: true,
    now: 1000,
  });
  assert.notEqual(loadIdentityDeviceTrustRecord(storage, alice.accountId, bob.accountId, bob.deviceId), null);

  assert.deepEqual(
    forgetIdentityDeviceTrustRecord(storage, alice.accountId, bob.accountId, bob.deviceId),
    { status: "removed" },
  );
  assert.equal(loadIdentityDeviceTrustRecord(storage, alice.accountId, bob.accountId, bob.deviceId), null);
  assert.deepEqual(
    forgetIdentityDeviceTrustRecord(storage, "../bad", bob.accountId, bob.deviceId),
    { status: "invalid" },
  );
  assert.deepEqual(
    forgetIdentityDeviceTrustRecord(new FailingRemoveStorage(), alice.accountId, bob.accountId, bob.deviceId),
    { status: "storage_unavailable" },
  );
});

test("identity-device trust blocks silent identity key replacement", async () => {
  const storage = new MemoryStorage();
  await rememberIdentityDeviceTrust(storage, {
    ownerAccountId: alice.accountId,
    party: bob,
    now: 1000,
  });

  const changed = await rememberIdentityDeviceTrust(storage, {
    ownerAccountId: alice.accountId,
    party: { ...bob, identityPublicKey: alice.identityPublicKey },
    now: 2000,
  });

  assert.equal(changed.status, "changed");
  if (changed.status === "changed") {
    assert.deepEqual(changed.changes, ["identity_key_changed"]);
    assert.equal(changed.record.identity_public_key_sha256, bob.identityPublicKeySha256);
  }

  const record = loadIdentityDeviceTrustRecord(storage, alice.accountId, bob.accountId, bob.deviceId);
  assert.equal(record?.identity_public_key_sha256, bob.identityPublicKeySha256);
});

test("identity-device trust blocks silent device key replacement", async () => {
  const storage = new MemoryStorage();
  await rememberIdentityDeviceTrust(storage, {
    ownerAccountId: alice.accountId,
    party: bob,
    now: 1000,
  });

  const changed = await assessIdentityDeviceTrust(
    loadIdentityDeviceTrustRecord(storage, alice.accountId, bob.accountId, bob.deviceId),
    { ...bob, devicePublicKey: alice.devicePublicKey },
  );

  assert.equal(changed.status, "changed");
  if (changed.status === "changed") {
    assert.deepEqual(changed.changes, ["device_key_changed"]);
  }
});

test("identity-device trust ignores corrupt records", () => {
  assert.equal(parseIdentityDeviceTrustRecord("{not-json"), null);
  assert.equal(parseIdentityDeviceTrustRecord(JSON.stringify({ v: 1 })), null);
});
