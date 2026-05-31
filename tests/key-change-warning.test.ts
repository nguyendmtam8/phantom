import { test } from "node:test";
import { strict as assert } from "node:assert";
import {
  assessPersistedPeerFingerprint,
  assessPeerPublicKey,
  loadPeerKeyTrustRecord,
  normalizePeerPublicKey,
  peerKeyTrustStorageKey,
  rememberPeerFingerprint,
} from "../mini-app/src/keyChangeWarning.ts";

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

test("peer public key assessment accepts the first key", () => {
  assert.deepEqual(assessPeerPublicKey(undefined, "pub_a"), {
    status: "new",
    publicKey: "pub_a",
  });
});

test("peer public key assessment accepts repeated identical keys", () => {
  assert.deepEqual(assessPeerPublicKey("pub_a", "pub_a"), {
    status: "unchanged",
    publicKey: "pub_a",
  });
});

test("peer public key assessment blocks changed keys", () => {
  assert.deepEqual(assessPeerPublicKey("pub_a", "pub_b"), {
    status: "changed",
    previousPublicKey: "pub_a",
    publicKey: "pub_b",
  });
});

test("peer public key assessment rejects missing or oversized keys", () => {
  assert.deepEqual(assessPeerPublicKey(undefined, ""), { status: "invalid" });
  assert.deepEqual(assessPeerPublicKey(undefined, "x".repeat(201)), { status: "invalid" });
  assert.deepEqual(assessPeerPublicKey(undefined, null), { status: "invalid" });
});

test("peer public key normalization trims transport whitespace", () => {
  assert.equal(normalizePeerPublicKey("  pub_a  "), "pub_a");
  assert.deepEqual(assessPeerPublicKey("pub_a", "  pub_a  "), {
    status: "unchanged",
    publicKey: "pub_a",
  });
});

test("peer trust storage key rejects invalid or self ids", () => {
  assert.equal(peerKeyTrustStorageKey(1, 2, "sess_a"), "phantom_peer_key_trust_v1:1:sess_a:2");
  assert.equal(peerKeyTrustStorageKey(1, 1, "sess_a"), null);
  assert.equal(peerKeyTrustStorageKey(0, 2, "sess_a"), null);
  assert.equal(peerKeyTrustStorageKey(1, -2, "sess_a"), null);
  assert.equal(peerKeyTrustStorageKey(1, 2, "../sess"), null);
});

test("persisted peer fingerprint assessment blocks same-session reload key changes", () => {
  const storage = new MemoryStorage();
  const fingerprintA = "AAAA BBBB CCCC DDDD EEEE FFFF 1111 2222";
  const fingerprintB = "AAAA BBBB CCCC DDDD EEEE FFFF 1111 3333";

  const record = rememberPeerFingerprint(storage, {
    ownerUserId: 1,
    peerUserId: 2,
    fingerprint: fingerprintA,
    sessionId: "sess_a",
    now: 1000,
  });

  assert.equal(record?.fingerprint, fingerprintA);
  assert.equal(record?.session_id, "sess_a");
  assert.deepEqual(assessPersistedPeerFingerprint(record, fingerprintA), {
    status: "unchanged",
    fingerprint: fingerprintA,
    record,
  });
  assert.deepEqual(assessPersistedPeerFingerprint(record, fingerprintB), {
    status: "changed",
    previousFingerprint: fingerprintA,
    fingerprint: fingerprintB,
    record,
  });
});

test("persisted peer fingerprint remembers only fingerprint metadata and preserves first seen", () => {
  const storage = new MemoryStorage();
  const fingerprint = "AAAA BBBB CCCC DDDD EEEE FFFF 1111 2222";
  const key = peerKeyTrustStorageKey(1, 2, "sess_a")!;

  rememberPeerFingerprint(storage, {
    ownerUserId: 1,
    peerUserId: 2,
    fingerprint,
    sessionId: "sess_a",
    now: 1000,
  });
  const updated = rememberPeerFingerprint(storage, {
    ownerUserId: 1,
    peerUserId: 2,
    fingerprint: " aaaa bbbb cccc dddd eeee ffff 1111 2222 ",
    sessionId: "sess_a",
    now: 2000,
  });

  assert.equal(updated?.first_seen_at, 1000);
  assert.equal(updated?.last_seen_at, 2000);
  assert.equal(updated?.session_id, "sess_a");
  assert.equal(storage.getItem(key)?.includes("pub_"), false);
  assert.deepEqual(loadPeerKeyTrustRecord(storage, 1, 2, "sess_a"), updated);
});

test("persisted peer fingerprint is scoped by session id", () => {
  const storage = new MemoryStorage();
  const fingerprintA = "AAAA BBBB CCCC DDDD EEEE FFFF 1111 2222";
  const fingerprintB = "AAAA BBBB CCCC DDDD EEEE FFFF 1111 3333";

  rememberPeerFingerprint(storage, {
    ownerUserId: 1,
    peerUserId: 2,
    fingerprint: fingerprintA,
    sessionId: "sess_a",
    now: 1000,
  });

  assert.equal(loadPeerKeyTrustRecord(storage, 1, 2, "sess_b"), null);
  const secondSessionRecord = rememberPeerFingerprint(storage, {
    ownerUserId: 1,
    peerUserId: 2,
    fingerprint: fingerprintB,
    sessionId: "sess_b",
    now: 2000,
  });

  assert.equal(secondSessionRecord?.fingerprint, fingerprintB);
  assert.equal(loadPeerKeyTrustRecord(storage, 1, 2, "sess_a")?.fingerprint, fingerprintA);
});

test("persisted peer fingerprint is session-scoped and ignores corrupt storage records", () => {
  const storage = new MemoryStorage();
  const key = peerKeyTrustStorageKey(1, 2, "sess_a")!;
  storage.setItem(key, "{not-json");

  assert.equal(loadPeerKeyTrustRecord(storage, 1, 2, "sess_a"), null);
  assert.deepEqual(assessPersistedPeerFingerprint(null, "AAAA BBBB CCCC DDDD EEEE FFFF 1111 2222"), {
    status: "untrusted",
    fingerprint: "AAAA BBBB CCCC DDDD EEEE FFFF 1111 2222",
  });
});
