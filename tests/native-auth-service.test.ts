import { test } from "node:test";
import assert from "node:assert/strict";
import { webcrypto } from "node:crypto";

const { nativeAuthSigningMessage, verifyNativeAuthSignature } = await import(
  "../src/services/nativeAuthSignature.js"
);

const ECDSA_KEYGEN = { name: "ECDSA", namedCurve: "P-256" } as const;
const ECDSA_SIGN = { name: "ECDSA", hash: "SHA-256" } as const;

async function makeSigningKeypair() {
  const pair = await webcrypto.subtle.generateKey(ECDSA_KEYGEN, true, ["sign", "verify"]);
  const rawPub = await webcrypto.subtle.exportKey("raw", pair.publicKey);
  return {
    privateKey: pair.privateKey,
    signingPublicKey: Buffer.from(rawPub).toString("base64url"),
  };
}

async function signMessage(privateKey: CryptoKey, message: string): Promise<string> {
  const sig = await webcrypto.subtle.sign(ECDSA_SIGN, privateKey, Buffer.from(message, "utf8"));
  return Buffer.from(sig).toString("base64url");
}

test("nativeAuthSigningMessage binds version, action, account, device, challenge", () => {
  const msg = nativeAuthSigningMessage("register", "acct-1", "dev-1", "chal-XYZ");
  assert.equal(msg, "phantom-native-auth-v1\nregister\nacct-1\ndev-1\nchal-XYZ");
  // login produces a distinct message even with identical account/device/challenge.
  const login = nativeAuthSigningMessage("login", "acct-1", "dev-1", "chal-XYZ");
  assert.notEqual(msg, login);
});

test("verifyNativeAuthSignature accepts a valid ECDSA P-256 signature over the canonical message", async () => {
  const { privateKey, signingPublicKey } = await makeSigningKeypair();
  const message = nativeAuthSigningMessage("register", "acct-1", "dev-1", "challenge0001challenge");
  const signature = await signMessage(privateKey, message);
  assert.equal(await verifyNativeAuthSignature(signingPublicKey, message, signature), true);
});

test("verifyNativeAuthSignature rejects a tampered message", async () => {
  const { privateKey, signingPublicKey } = await makeSigningKeypair();
  const message = nativeAuthSigningMessage("login", "acct-1", "dev-1", "challenge0001challenge");
  const signature = await signMessage(privateKey, message);
  const tampered = nativeAuthSigningMessage("login", "acct-1", "dev-2", "challenge0001challenge");
  assert.equal(await verifyNativeAuthSignature(signingPublicKey, tampered, signature), false);
});

test("verifyNativeAuthSignature rejects a signature from a different key", async () => {
  const a = await makeSigningKeypair();
  const b = await makeSigningKeypair();
  const message = nativeAuthSigningMessage("register", "acct-1", "dev-1", "challenge0001challenge");
  const signature = await signMessage(a.privateKey, message);
  assert.equal(await verifyNativeAuthSignature(b.signingPublicKey, message, signature), false);
});

test("verifyNativeAuthSignature rejects malformed signatures", async () => {
  const { signingPublicKey } = await makeSigningKeypair();
  const message = nativeAuthSigningMessage("register", "acct-1", "dev-1", "challenge0001challenge");
  assert.equal(await verifyNativeAuthSignature(signingPublicKey, message, "not-base64url!!"), false);
  assert.equal(await verifyNativeAuthSignature(signingPublicKey, message, "AAAA"), false); // wrong length
  assert.equal(await verifyNativeAuthSignature(signingPublicKey, message, 12345), false); // wrong type
});
