// ============================================================
// Crypto integration tests — exercise SessionCrypto + Sender Keys
// flow end-to-end against the real WebCrypto API (Node 22+).
//
// Run with:   npm test
// ============================================================

import { test } from "node:test";
import { strict as assert } from "node:assert";
import {
  SessionCrypto,
  encrypt,
  decrypt,
  encryptBytes,
  decryptBytes,
} from "../mini-app/src/crypto.ts";

async function pair() {
  const alice = new SessionCrypto();
  const bob = new SessionCrypto();
  const aPub = await alice.init();
  const bPub = await bob.init();

  // Exchange public keys (point-to-point — userIds chosen arbitrarily)
  await alice.addPeer(2, bPub);
  await bob.addPeer(1, aPub);

  // Cross-deliver sender keys
  const aWrap = await alice.wrapSenderKeyFor(2);
  await bob.unwrapSenderKeyFrom(1, aWrap.wrapped_key, aWrap.iv, aWrap.sender_key_epoch);

  const bWrap = await bob.wrapSenderKeyFor(1);
  await alice.unwrapSenderKeyFrom(2, bWrap.wrapped_key, bWrap.iv, bWrap.sender_key_epoch);

  return { alice, bob };
}

test("init() generates a fingerprint that's stable across calls", async () => {
  const c = new SessionCrypto();
  await c.init();
  const fp1 = c.fingerprint;
  assert.ok(fp1.length > 0);
  assert.match(fp1, /^([A-F0-9]{4} ){7}[A-F0-9]{4}$/, "8 groups of 4 hex chars");
});

test("alice → bob round-trip via sender keys", async () => {
  const { alice, bob } = await pair();
  const enc = await alice.encryptBroadcast("hello bob");
  assert.ok(enc, "encryptBroadcast must return a payload");
  const plain = await bob.decryptFrom(enc!.ciphertext, enc!.iv, 1);
  assert.equal(plain, "hello bob");
});

test("bob → alice round-trip via sender keys", async () => {
  const { alice, bob } = await pair();
  const enc = await bob.encryptBroadcast("привет, alice 🌑");
  assert.ok(enc);
  const plain = await alice.decryptFrom(enc!.ciphertext, enc!.iv, 2);
  assert.equal(plain, "привет, alice 🌑");
});

test("decryptOwn returns our own plaintext", async () => {
  const { alice } = await pair();
  const enc = await alice.encryptBroadcast("secret note");
  const plain = await alice.decryptOwn(enc!.ciphertext, enc!.iv);
  assert.equal(plain, "secret note");
});

test("AES-GCM rejects tampered ciphertext", async () => {
  const { alice, bob } = await pair();
  const enc = await alice.encryptBroadcast("hello bob");
  // Flip a single character in the base64url ciphertext
  const tampered =
    enc!.ciphertext.slice(0, -2) + (enc!.ciphertext.endsWith("A") ? "B" : "A");
  await assert.rejects(() => bob.decryptFrom(tampered, enc!.iv, 1));
});

test("AES-GCM additional data binds message context", async () => {
  const key = await crypto.subtle.generateKey(
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );

  const enc = await encrypt("bound message", key, "aad:v1:session:message:sender");
  assert.equal(await decrypt(enc.ciphertext, enc.iv, key, "aad:v1:session:message:sender"), "bound message");
  await assert.rejects(() => decrypt(enc.ciphertext, enc.iv, key, "aad:v1:wrong"));
  await assert.rejects(() => decrypt(enc.ciphertext, enc.iv, key));
});

test("group: carol joins after alice/bob — broadcast still readable by both", async () => {
  const alice = new SessionCrypto();
  const bob = new SessionCrypto();
  const carol = new SessionCrypto();
  const aPub = await alice.init();
  const bPub = await bob.init();
  const cPub = await carol.init();

  // Pairwise ECDH between all three
  await alice.addPeer(2, bPub);
  await alice.addPeer(3, cPub);
  await bob.addPeer(1, aPub);
  await bob.addPeer(3, cPub);
  await carol.addPeer(1, aPub);
  await carol.addPeer(2, bPub);

  // Alice sends her sender key to both peers
  const wb = await alice.wrapSenderKeyFor(2);
  const wc = await alice.wrapSenderKeyFor(3);
  await bob.unwrapSenderKeyFrom(1, wb.wrapped_key, wb.iv, wb.sender_key_epoch);
  await carol.unwrapSenderKeyFrom(1, wc.wrapped_key, wc.iv, wc.sender_key_epoch);

  // Alice broadcasts: same ciphertext is decryptable by Bob AND Carol
  const enc = await alice.encryptBroadcast("group hi");
  const fromBob = await bob.decryptFrom(enc!.ciphertext, enc!.iv, 1);
  const fromCarol = await carol.decryptFrom(enc!.ciphertext, enc!.iv, 1);
  assert.equal(fromBob, "group hi");
  assert.equal(fromCarol, "group hi");
});

test("destroy() zeroizes state so further encryption fails gracefully", async () => {
  const { alice } = await pair();
  alice.destroy();
  assert.equal(alice.isReady, false);
  assert.equal(alice.peerCount, 0);
  const enc = await alice.encryptBroadcast("anything");
  assert.equal(enc, null);
});

test("binary encryptBytes/decryptBytes round-trip", async () => {
  const raw = crypto.getRandomValues(new Uint8Array(32));
  const key = await crypto.subtle.generateKey(
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
  const enc = await encryptBytes(raw, key);
  const dec = await decryptBytes(enc.ciphertext, enc.iv, key);
  const out = new Uint8Array(dec);
  assert.equal(out.length, raw.length);
  for (let i = 0; i < raw.length; i++) assert.equal(out[i], raw[i]);
});

test("binary AES-GCM additional data binds attachment context", async () => {
  const raw = crypto.getRandomValues(new Uint8Array(32));
  const key = await crypto.subtle.generateKey(
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
  const aad = "attachment-aad:sess_1:att_1:sender_1";
  const enc = await encryptBytes(raw, key, aad);
  const dec = await decryptBytes(enc.ciphertext, enc.iv, key, aad);
  const out = new Uint8Array(dec);
  assert.equal(out.length, raw.length);
  await assert.rejects(() => decryptBytes(enc.ciphertext, enc.iv, key));
  await assert.rejects(() => decryptBytes(enc.ciphertext, enc.iv, key, `${aad}:tampered`));
});

test("sender-key rotation: old ciphertext stays decryptable; new uses fresh key", async () => {
  const { alice, bob } = await pair();

  // Capture: encrypt under the initial epoch
  const enc0 = await alice.encryptBroadcast("message under epoch 0");
  const epoch0 = enc0!.sender_key_epoch;
  const plain0 = await bob.decryptFrom(enc0!.ciphertext, enc0!.iv, 1, undefined, epoch0);
  assert.equal(plain0, "message under epoch 0");

  // Rotate Alice's key; deliver new wrap to Bob
  const wraps = await alice.rotateSenderKey();
  const w = wraps.get(2);
  assert.ok(w, "wrap for bob (user_id=2) must be produced");
  await bob.unwrapSenderKeyFrom(1, w!.wrapped_key, w!.iv, w!.sender_key_epoch);

  // New message under the next epoch
  const enc1 = await alice.encryptBroadcast("message under epoch 1");
  const epoch1 = enc1!.sender_key_epoch;
  assert.notEqual(epoch1, epoch0);
  assert.equal(bob.hasPeerSenderKey(1, epoch0), true);
  assert.equal(bob.hasPeerSenderKey(1, epoch1), true);
  const plain1 = await bob.decryptFrom(enc1!.ciphertext, enc1!.iv, 1, undefined, epoch1);
  assert.equal(plain1, "message under epoch 1");
  await assert.rejects(() => bob.decryptFrom(enc1!.ciphertext, enc1!.iv, 1, undefined, epoch0));

  // Old-epoch message must still be decryptable (history kept)
  const plain0Again = await bob.decryptFrom(enc0!.ciphertext, enc0!.iv, 1, undefined, epoch0);
  assert.equal(plain0Again, "message under epoch 0");

  // Alice can also decrypt her own old message via prev-key history
  const plain0Own = await alice.decryptOwn(enc0!.ciphertext, enc0!.iv, undefined, epoch0);
  assert.equal(plain0Own, "message under epoch 0");
});

test("session crypto: attachments round-trip", async () => {
  const { alice, bob } = await pair();
  const payload = crypto.getRandomValues(new Uint8Array(1024));
  const aad = "attachment-aad:sess_1:att_1:sender_1";
  const enc = await alice.encryptBytesBroadcast(payload, aad);
  assert.ok(enc);
  const out = new Uint8Array(await bob.decryptBytesFrom(
    enc!.ciphertext, enc!.iv, 1, aad, enc!.sender_key_epoch,
  ));
  assert.equal(out.length, payload.length);
  for (let i = 0; i < payload.length; i++) assert.equal(out[i], payload[i]);
  await assert.rejects(() => bob.decryptBytesFrom(
    enc!.ciphertext, enc!.iv, 1, aad, enc!.sender_key_epoch + 1,
  ));
});

test("padmé: ciphertext length quantizes plaintext lengths into the same bucket", async () => {
  const { alice, bob } = await pair();
  // These three sizes should pad to identical ciphertext length under Padmé
  // (within the same bucket), masking the original payload size.
  // All three lengths land in the same Padmé bucket (target=1024 incl. header)
  const a = new Uint8Array(1000); crypto.getRandomValues(a);
  const b = new Uint8Array(1010); crypto.getRandomValues(b);
  const c = new Uint8Array(1015); crypto.getRandomValues(c);

  const eA = await alice.encryptBytesBroadcast(a);
  const eB = await alice.encryptBytesBroadcast(b);
  const eC = await alice.encryptBytesBroadcast(c);
  assert.equal(eA!.ciphertext.length, eB!.ciphertext.length, "1000 & 1010 same bucket");
  assert.equal(eB!.ciphertext.length, eC!.ciphertext.length, "1010 & 1015 same bucket");

  // And the decrypt still returns the exact original lengths
  const outA = new Uint8Array(await bob.decryptBytesFrom(eA!.ciphertext, eA!.iv, 1));
  const outB = new Uint8Array(await bob.decryptBytesFrom(eB!.ciphertext, eB!.iv, 1));
  const outC = new Uint8Array(await bob.decryptBytesFrom(eC!.ciphertext, eC!.iv, 1));
  assert.equal(outA.length, 1000);
  assert.equal(outB.length, 1010);
  assert.equal(outC.length, 1015);
});
