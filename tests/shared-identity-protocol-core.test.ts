import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

import {
  computeIdentitySafetyNumber,
  serializeIdentitySafetyNumberMaterial,
} from "../mini-app/src/identity.ts";
import {
  encodeIdentityVerificationQrPayload,
  parseIdentityVerificationQrPayload,
  serializeIdentityVerificationQrPayload,
} from "../mini-app/src/identityQr.ts";
import {
  computeSharedIdentitySafetyNumber,
  computeSharedIdentitySafetyNumberFromQrPayload,
  createSharedIdentityVerificationQrPayload,
  encodeSharedIdentityVerificationQrPayload,
  parseSharedIdentityVerificationQrPayload,
  serializeSharedIdentitySafetyNumberMaterial,
  serializeSharedIdentityVerificationQrPayload,
  sharedIdentityPartyFromVerificationQrPayload,
  SHARED_IDENTITY_PROTOCOL_CORE_VERSION,
} from "../src/shared/identityProtocolCore.js";

const vectors = JSON.parse(readFileSync("tests/fixtures/protocol-vectors.v1.json", "utf8"));
const { alice, bob } = vectors.identityDevice;

function replaceQrPayloadJson(rawQr: string, json: string): string {
  return `${vectors.identityDevice.verificationQrPrefix}${Buffer.from(json, "utf8").toString("base64url")}`;
}

test("shared identity protocol core has an explicit version", () => {
  assert.equal(SHARED_IDENTITY_PROTOCOL_CORE_VERSION, 1);
});

test("shared identity safety-number material matches protocol vectors and Mini App behavior", async () => {
  const material = await serializeSharedIdentitySafetyNumberMaterial(alice, bob);
  const miniAppMaterial = await serializeIdentitySafetyNumberMaterial(alice, bob);
  const safety = await computeSharedIdentitySafetyNumber(alice, bob);
  const miniAppSafety = await computeIdentitySafetyNumber(alice, bob);

  assert.equal(material, vectors.identityDevice.safetyMaterial);
  assert.equal(material, miniAppMaterial);
  assert.deepEqual(safety, miniAppSafety);
  assert.equal(safety.hash_hex, vectors.identityDevice.safetyHashHex);
  assert.equal(safety.digits, vectors.identityDevice.safetyDigits);
  assert.equal(safety.display, vectors.identityDevice.safetyDisplay);
});

test("shared identity core accepts canonical snake_case parties for native adapters", async () => {
  const safety = await computeSharedIdentitySafetyNumber(
    {
      account_id: alice.accountId,
      device_id: alice.deviceId,
      identity_public_key: alice.identityPublicKey,
      device_public_key: alice.devicePublicKey,
    },
    {
      account_id: bob.accountId,
      device_id: bob.deviceId,
      identity_public_key: bob.identityPublicKey,
      device_public_key: bob.devicePublicKey,
    },
  );

  assert.equal(safety.digits, vectors.identityDevice.safetyDigits);
});

test("shared identity verification QR payload matches protocol vectors and Mini App behavior", async () => {
  const payload = await createSharedIdentityVerificationQrPayload(alice);
  const miniAppPayload = await parseIdentityVerificationQrPayload(vectors.identityDevice.aliceVerificationQr);

  assert.deepEqual(payload, miniAppPayload);
  assert.equal(
    serializeSharedIdentityVerificationQrPayload(payload),
    vectors.identityDevice.aliceVerificationPayloadJson,
  );
  assert.equal(
    serializeSharedIdentityVerificationQrPayload(payload),
    miniAppPayload ? serializeIdentityVerificationQrPayload(miniAppPayload) : null,
  );
  assert.equal(
    await encodeSharedIdentityVerificationQrPayload(alice),
    vectors.identityDevice.aliceVerificationQr,
  );
  assert.equal(
    await encodeSharedIdentityVerificationQrPayload(alice),
    await encodeIdentityVerificationQrPayload(alice),
  );
});

test("shared identity verification QR parses back to a party and safety number", async () => {
  const parsed = await parseSharedIdentityVerificationQrPayload(vectors.identityDevice.aliceVerificationQr);
  assert.notEqual(parsed, null);
  assert.deepEqual(parsed ? sharedIdentityPartyFromVerificationQrPayload(parsed) : null, {
    accountId: alice.accountId,
    deviceId: alice.deviceId,
    identityPublicKey: alice.identityPublicKey,
    devicePublicKey: alice.devicePublicKey,
  });

  const safety = await computeSharedIdentitySafetyNumberFromQrPayload(
    bob,
    vectors.identityDevice.aliceVerificationQr,
  );
  assert.equal(safety?.digits, vectors.identityDevice.safetyDigits);
});

test("shared identity verification QR rejects malformed and non-canonical payloads", async () => {
  assert.equal(await parseSharedIdentityVerificationQrPayload("not-a-phantom-payload"), null);
  assert.equal(
    await parseSharedIdentityVerificationQrPayload(`${vectors.identityDevice.verificationQrPrefix}***`),
    null,
  );

  const payload = JSON.parse(vectors.identityDevice.aliceVerificationPayloadJson);
  const extraField = JSON.stringify({ ...payload, trust: "verified" });
  assert.equal(await parseSharedIdentityVerificationQrPayload(replaceQrPayloadJson(
    vectors.identityDevice.aliceVerificationQr,
    extraField,
  )), null);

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
  assert.equal(await parseSharedIdentityVerificationQrPayload(replaceQrPayloadJson(
    vectors.identityDevice.aliceVerificationQr,
    nonCanonicalOrder,
  )), null);
});

test("shared identity protocol core remains public-material only", () => {
  const source = readFileSync("src/shared/identityProtocolCore.ts", "utf8");

  assert.doesNotMatch(source, /private[_-]?key|secret|token|init_data|x-init-data|telegram/i);
  assert.doesNotMatch(source, /fetch|XMLHttpRequest|WebSocket|server lifecycle|issue|rotate/i);
});

test("shared identity protocol core preflight is wired into release gates", () => {
  const packageJson = JSON.parse(readFileSync("package.json", "utf8"));
  const verifySource = readFileSync("scripts/verify.js", "utf8");
  const ciSource = readFileSync(".github/workflows/verify.yml", "utf8");
  const deploySource = readFileSync("scripts/deploy.sh", "utf8");
  const contractSource = readFileSync("docs/SHARED_IDENTITY_PROTOCOL_CORE.md", "utf8");

  assert.equal(
    packageJson.scripts["check:shared-identity-protocol-core"],
    "node scripts/check-shared-identity-protocol-core.js",
  );
  assert.match(verifySource, /check:shared-identity-protocol-core/);
  assert.match(ciSource, /check:shared-identity-protocol-core/);
  assert.match(deploySource, /CHECK_SHARED_IDENTITY_PROTOCOL_CORE/);
  assert.match(contractSource, /shared_identity_protocol_core_phase_1_gate/);
});
