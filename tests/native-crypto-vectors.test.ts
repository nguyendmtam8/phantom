import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const crypto = await import("../src/shared/phantomCrypto.js");
const { nativeAuthSigningMessage, verifyNativeAuthSignature } = await import(
  "../src/services/nativeAuthSignature.js"
);

const vectors = JSON.parse(
  readFileSync(new URL("./fixtures/protocol-vectors.v1.json", import.meta.url), "utf8"),
);

const hex = (bytes: Uint8Array) =>
  Array.from(bytes).map((b) => b.toString(16).padStart(2, "0")).join("");

test("base64url matches the canonical vector", () => {
  const bytes = crypto.hexToBytesLocal(vectors.base64url.sampleHex);
  assert.equal(crypto.bytesToBase64url(bytes), vectors.base64url.encoded);
  assert.equal(hex(crypto.base64urlToBytes(vectors.base64url.encoded)), vectors.base64url.sampleHex);
});

test("ECDH + HKDF derives the exact wrap key (WebCrypto-compatible)", () => {
  const alicePriv = crypto.base64urlToBytes(vectors.ecdh.alicePrivateJwk.d);
  const bobPub = crypto.base64urlToBytes(vectors.ecdh.bobPublicRaw);
  const wrapKey = crypto.deriveWrapKey(alicePriv, bobPub);
  assert.equal(hex(wrapKey), vectors.ecdh.wrapKeyHex);
});

test("public key fingerprint matches", () => {
  const alicePub = crypto.base64urlToBytes(vectors.ecdh.alicePublicRaw);
  assert.equal(crypto.publicKeyFingerprint(alicePub), vectors.ecdh.aliceFingerprint);
});

test("AES-256-GCM sender-key wrap is byte-exact and reversible (no AAD)", () => {
  const wrapKey = crypto.hexToBytesLocal(vectors.ecdh.wrapKeyHex);
  const senderKey = crypto.hexToBytesLocal(vectors.senderKeyWrap.senderKeyHex);
  const iv = crypto.base64urlToBytes(vectors.senderKeyWrap.iv);
  const wrapped = crypto.aesGcmEncrypt(wrapKey, iv, senderKey);
  assert.equal(crypto.bytesToBase64url(wrapped), vectors.senderKeyWrap.wrappedKey);
  const unwrapped = crypto.aesGcmDecrypt(wrapKey, iv, crypto.base64urlToBytes(vectors.senderKeyWrap.wrappedKey));
  assert.equal(hex(unwrapped), vectors.senderKeyWrap.senderKeyHex);
});

test("AES-256-GCM message ciphertext is byte-exact (no AAD)", () => {
  const key = crypto.hexToBytesLocal(vectors.message.senderKeyHex);
  const iv = crypto.base64urlToBytes(vectors.message.iv);
  const ct = crypto.aesGcmEncrypt(key, iv, crypto.utf8ToBytes(vectors.message.plaintext));
  assert.equal(crypto.bytesToBase64url(ct), vectors.message.ciphertext);
  assert.equal(crypto.decryptString(key, vectors.message.ciphertext, vectors.message.iv), vectors.message.plaintext);
});

for (const key of ["messageCiphertextAadV1", "messageCiphertextAadWithEpochV1"] as const) {
  test(`AES-256-GCM message ciphertext is byte-exact (${key}, with AAD)`, () => {
    const v = vectors[key];
    const sk = crypto.hexToBytesLocal(v.senderKeyHex);
    const iv = crypto.base64urlToBytes(v.iv);
    const aad = crypto.utf8ToBytes(v.aad);
    const ct = crypto.aesGcmEncrypt(sk, iv, crypto.utf8ToBytes(v.plaintext), aad);
    assert.equal(crypto.bytesToBase64url(ct), v.ciphertext);
    assert.equal(crypto.decryptString(sk, v.ciphertext, v.iv, aad), v.plaintext);
  });
}

test("Padmé padding matches the vector and round-trips", () => {
  const plaintext = crypto.hexToBytesLocal(vectors.attachment.plaintextHex);
  const padded = crypto.applyPadding(plaintext);
  assert.equal(hex(padded), vectors.attachment.paddedHex);
  assert.equal(padded.byteLength, vectors.attachment.paddedLength);
  assert.equal(hex(crypto.stripPadding(padded)), vectors.attachment.plaintextHex);
});

test("AES-256-GCM attachment ciphertext is byte-exact (padded, no AAD)", () => {
  const key = crypto.hexToBytesLocal(vectors.message.senderKeyHex);
  const iv = crypto.base64urlToBytes(vectors.attachment.iv);
  const padded = crypto.hexToBytesLocal(vectors.attachment.paddedHex);
  const ct = crypto.aesGcmEncrypt(key, iv, padded);
  assert.equal(crypto.bytesToBase64url(ct), vectors.attachment.ciphertext);
});

for (const key of ["attachmentCiphertextAadV1", "attachmentCiphertextAadWithEpochV1"] as const) {
  test(`AES-256-GCM attachment ciphertext is byte-exact (${key}, with AAD)`, () => {
    const v = vectors[key];
    const sk = crypto.hexToBytesLocal(v.senderKeyHex);
    const iv = crypto.base64urlToBytes(v.iv);
    const padded = crypto.hexToBytesLocal(v.paddedHex);
    const ct = crypto.aesGcmEncrypt(sk, iv, padded, crypto.utf8ToBytes(v.aad));
    assert.equal(crypto.bytesToBase64url(ct), v.ciphertext);
  });
}

test("noble ECDSA signatures verify under the server's WebCrypto verifier (native auth cross-compat)", async () => {
  const kp = crypto.generateSigningKeyPair();
  const pubB64u = crypto.bytesToBase64url(kp.publicKey);
  const message = nativeAuthSigningMessage("register", "acct_x", "dev_x", "challenge-abcdef0123456789");
  const sig = crypto.ecdsaSign(kp.privateKey, crypto.utf8ToBytes(message));
  // Server verifies with WebCrypto:
  assert.equal(await verifyNativeAuthSignature(pubB64u, message, crypto.bytesToBase64url(sig)), true);
  // And the adapter's own verify agrees:
  assert.equal(crypto.ecdsaVerify(kp.publicKey, crypto.utf8ToBytes(message), sig), true);
  // Tampered message fails both:
  const bad = nativeAuthSigningMessage("login", "acct_x", "dev_x", "challenge-abcdef0123456789");
  assert.equal(await verifyNativeAuthSignature(pubB64u, bad, crypto.bytesToBase64url(sig)), false);
  assert.equal(crypto.ecdsaVerify(kp.publicKey, crypto.utf8ToBytes(bad), sig), false);
});
