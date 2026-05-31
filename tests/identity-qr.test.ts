import { readFileSync } from "node:fs";
import { test } from "node:test";
import { strict as assert } from "node:assert";
import { base64urlToBuffer, bufferToBase64url } from "../mini-app/src/crypto.ts";
import {
  computeIdentitySafetyNumberFromQrPayload,
  createIdentityVerificationQrPayload,
  encodeIdentityVerificationQrPayload,
  identityPartyFromVerificationQrPayload,
  parseIdentityVerificationQrPayload,
  serializeIdentityVerificationQrPayload,
} from "../mini-app/src/identityQr.ts";

const vectors = JSON.parse(
  readFileSync(new URL("./fixtures/protocol-vectors.v1.json", import.meta.url), "utf8"),
);

const fixture = vectors.identityDevice;
const alice = fixture.alice;
const bob = fixture.bob;

function decodeQrJson(qrPayload: string): string {
  const encoded = qrPayload.slice(fixture.verificationQrPrefix.length);
  return new TextDecoder().decode(base64urlToBuffer(encoded));
}

function encodeQrJson(json: string): string {
  const encoded = new TextEncoder().encode(json);
  const buffer = encoded.buffer.slice(encoded.byteOffset, encoded.byteOffset + encoded.byteLength) as ArrayBuffer;
  return `${fixture.verificationQrPrefix}${bufferToBase64url(buffer)}`;
}

test("identity verification QR payload matches deterministic vector", async () => {
  const payload = await createIdentityVerificationQrPayload(alice);

  assert.deepEqual(payload, {
    v: 1,
    kind: "identity-device-verification",
    account_id: alice.accountId,
    device_id: alice.deviceId,
    identity_public_key: alice.identityPublicKey,
    device_public_key: alice.devicePublicKey,
    identity_fingerprint: alice.identityFingerprint,
    device_fingerprint: alice.deviceFingerprint,
    identity_public_key_sha256: alice.identityPublicKeySha256,
    device_public_key_sha256: alice.devicePublicKeySha256,
  });
  assert.equal(serializeIdentityVerificationQrPayload(payload), fixture.aliceVerificationPayloadJson);
  assert.equal(await encodeIdentityVerificationQrPayload(alice), fixture.aliceVerificationQr);
});

test("identity verification QR payload parses back to a safety number", async () => {
  const parsed = await parseIdentityVerificationQrPayload(fixture.aliceVerificationQr);
  assert.notEqual(parsed, null);
  assert.deepEqual(parsed ? identityPartyFromVerificationQrPayload(parsed) : null, {
    accountId: alice.accountId,
    deviceId: alice.deviceId,
    identityPublicKey: alice.identityPublicKey,
    devicePublicKey: alice.devicePublicKey,
  });

  const safety = await computeIdentitySafetyNumberFromQrPayload(bob, fixture.aliceVerificationQr);
  assert.equal(safety?.digits, fixture.safetyDigits);
  assert.equal(safety?.display, fixture.safetyDisplay);
});

test("identity verification QR payload rejects malformed or non-canonical input", async () => {
  assert.equal(await parseIdentityVerificationQrPayload("not-a-phantom-payload"), null);
  assert.equal(await parseIdentityVerificationQrPayload(`${fixture.verificationQrPrefix}***`), null);

  const withExtraField = JSON.stringify({
    ...JSON.parse(fixture.aliceVerificationPayloadJson),
    extra: "ignored-by-buggy-clients",
  });
  assert.equal(await parseIdentityVerificationQrPayload(encodeQrJson(withExtraField)), null);

  const nonCanonicalOrder = JSON.stringify({
    kind: "identity-device-verification",
    v: 1,
    account_id: alice.accountId,
    device_id: alice.deviceId,
    identity_public_key: alice.identityPublicKey,
    device_public_key: alice.devicePublicKey,
    identity_fingerprint: alice.identityFingerprint,
    device_fingerprint: alice.deviceFingerprint,
    identity_public_key_sha256: alice.identityPublicKeySha256,
    device_public_key_sha256: alice.devicePublicKeySha256,
  });
  assert.equal(await parseIdentityVerificationQrPayload(encodeQrJson(nonCanonicalOrder)), null);
});

test("identity verification QR payload rejects tampered fingerprints and hashes", async () => {
  const parsed = JSON.parse(decodeQrJson(fixture.aliceVerificationQr));
  parsed.identity_public_key_sha256 = bob.identityPublicKeySha256;
  assert.equal(await parseIdentityVerificationQrPayload(encodeQrJson(JSON.stringify(parsed))), null);

  const parsedFingerprint = JSON.parse(decodeQrJson(fixture.aliceVerificationQr));
  parsedFingerprint.device_fingerprint = bob.deviceFingerprint;
  assert.equal(await parseIdentityVerificationQrPayload(encodeQrJson(JSON.stringify(parsedFingerprint))), null);
});

test("identity verification QR payload carries no private, auth, or trust state", () => {
  const raw = fixture.aliceVerificationPayloadJson;
  assert.doesNotMatch(raw, /private|secret|init_data|x-init-data|telegram/i);
  assert.doesNotMatch(raw, /first_seen|last_seen|verified_at|trust/i);
});
