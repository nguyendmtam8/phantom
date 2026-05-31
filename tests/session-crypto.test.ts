import { test } from "node:test";
import assert from "node:assert/strict";

const { SessionCrypto } = await import("../src/shared/sessionCrypto.js");
const { utf8ToBytes } = await import("../src/shared/phantomCrypto.js");

const ALICE = 1;
const BOB = 2;

function handshake() {
  const alice = new SessionCrypto();
  const bob = new SessionCrypto();
  const alicePub = alice.init();
  const bobPub = bob.init();
  alice.addPeer(BOB, bobPub);
  bob.addPeer(ALICE, alicePub);
  // Exchange wrapped sender keys both ways.
  const aToB = alice.wrapSenderKeyFor(BOB);
  bob.unwrapSenderKeyFrom(ALICE, aToB.wrapped_key, aToB.iv, aToB.sender_key_epoch);
  const bToA = bob.wrapSenderKeyFor(ALICE);
  alice.unwrapSenderKeyFrom(BOB, bToA.wrapped_key, bToA.iv, bToA.sender_key_epoch);
  return { alice, bob };
}

test("ECDH wrap keys agree and a broadcast round-trips both ways", () => {
  const { alice, bob } = handshake();
  assert.equal(alice.isReady, true);
  assert.equal(bob.isReady, true);
  // Symmetric fingerprints: each sees the other's key fingerprint.
  assert.equal(alice.getPeerFingerprint(BOB), bob.fingerprint);
  assert.equal(bob.getPeerFingerprint(ALICE), alice.fingerprint);

  const aMsg = alice.encryptBroadcast("hello from alice")!;
  assert.equal(bob.decryptFrom(aMsg.ciphertext, aMsg.iv, ALICE, undefined, aMsg.sender_key_epoch), "hello from alice");
  assert.equal(alice.decryptOwn(aMsg.ciphertext, aMsg.iv, undefined, aMsg.sender_key_epoch), "hello from alice");

  const bMsg = bob.encryptBroadcast("hello from bob")!;
  assert.equal(alice.decryptFrom(bMsg.ciphertext, bMsg.iv, BOB, undefined, bMsg.sender_key_epoch), "hello from bob");
});

test("AAD binding is enforced (wrong AAD fails to decrypt)", () => {
  const { alice, bob } = handshake();
  const aad = "{\"v\":1,\"kind\":\"message-aad\",\"session_id\":\"s1\"}";
  const msg = alice.encryptBroadcast("secret", aad)!;
  assert.equal(bob.decryptFrom(msg.ciphertext, msg.iv, ALICE, aad, msg.sender_key_epoch), "secret");
  assert.throws(() => bob.decryptFrom(msg.ciphertext, msg.iv, ALICE, "{\"v\":1,\"kind\":\"message-aad\",\"session_id\":\"s2\"}", msg.sender_key_epoch));
});

test("binary attachment (Padmé-padded) round-trips", () => {
  const { alice, bob } = handshake();
  const bytes = utf8ToBytes("voice-bytes-payload-of-some-length");
  const att = alice.encryptBytesBroadcast(bytes)!;
  const decoded = bob.decryptBytesFrom(att.ciphertext, att.iv, ALICE, undefined, att.sender_key_epoch);
  assert.deepEqual(Array.from(decoded), Array.from(bytes));
});

test("sender-key rotation: new epoch decrypts and old epoch still works from history", () => {
  const { alice, bob } = handshake();
  const oldMsg = alice.encryptBroadcast("old-epoch message")!;

  // Alice rotates and redistributes to peers.
  const wraps = alice.rotateSenderKey();
  const forBob = wraps.get(BOB)!;
  bob.unwrapSenderKeyFrom(ALICE, forBob.wrapped_key, forBob.iv, forBob.sender_key_epoch);

  const newMsg = alice.encryptBroadcast("new-epoch message")!;
  assert.notEqual(newMsg.sender_key_epoch, oldMsg.sender_key_epoch);

  // Bob decrypts the new epoch, and the old epoch still decrypts from history.
  assert.equal(bob.decryptFrom(newMsg.ciphertext, newMsg.iv, ALICE, undefined, newMsg.sender_key_epoch), "new-epoch message");
  assert.equal(bob.decryptFrom(oldMsg.ciphertext, oldMsg.iv, ALICE, undefined, oldMsg.sender_key_epoch), "old-epoch message");
  // Alice can still read her own old message after rotation.
  assert.equal(alice.decryptOwn(oldMsg.ciphertext, oldMsg.iv, undefined, oldMsg.sender_key_epoch), "old-epoch message");
});

test("three-party group: each member decrypts the others' broadcasts", () => {
  const a = new SessionCrypto();
  const b = new SessionCrypto();
  const c = new SessionCrypto();
  const pubs = { 1: a.init(), 2: b.init(), 3: c.init() } as Record<number, string>;
  const members: Array<[number, InstanceType<typeof SessionCrypto>]> = [[1, a], [2, b], [3, c]];

  // Full mesh ECDH + sender-key distribution.
  for (const [id, self] of members) {
    for (const [otherId] of members) {
      if (otherId !== id) self.addPeer(otherId, pubs[otherId]);
    }
  }
  for (const [id, self] of members) {
    for (const [otherId, other] of members) {
      if (otherId !== id) {
        const w = self.wrapSenderKeyFor(otherId);
        other.unwrapSenderKeyFrom(id, w.wrapped_key, w.iv, w.sender_key_epoch);
      }
    }
  }

  const msg = b.encryptBroadcast("group hello")!;
  assert.equal(a.decryptFrom(msg.ciphertext, msg.iv, 2, undefined, msg.sender_key_epoch), "group hello");
  assert.equal(c.decryptFrom(msg.ciphertext, msg.iv, 2, undefined, msg.sender_key_epoch), "group hello");
  assert.equal(b.decryptOwn(msg.ciphertext, msg.iv, undefined, msg.sender_key_epoch), "group hello");
});
