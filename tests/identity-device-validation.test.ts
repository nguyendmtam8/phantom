import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import {
  computeIdentityDevicePublicKeyFingerprint,
  IDENTITY_DEVICE_CONTRACT_VERSION,
  IdentityDeviceValidationError,
  normalizeIdentityDeviceClaim,
  normalizeIdentityDeviceId,
  normalizeIdentityDeviceRegistration,
  normalizeIdentityDeviceSigningPublicKey,
  normalizeLegacyUserPublicKey,
} from "../src/services/identityDeviceValidation.js";

const vectors = JSON.parse(readFileSync("tests/fixtures/protocol-vectors.v1.json", "utf8"));
const { alice, bob } = vectors.identityDevice;

test("server identity-device contract version is explicit", () => {
  assert.equal(IDENTITY_DEVICE_CONTRACT_VERSION, 1);
});

test("server identity-device registration normalization accepts canonical snake_case", async () => {
  const normalized = await normalizeIdentityDeviceRegistration({
    account_id: ` ${alice.accountId} `,
    device_id: ` ${alice.deviceId} `,
    identity_public_key: ` ${alice.identityPublicKey} `,
    device_public_key: ` ${alice.devicePublicKey} `,
    signing_public_key: ` ${alice.signingPublicKey} `,
  });

  assert.deepEqual(normalized, {
    account_id: alice.accountId,
    device_id: alice.deviceId,
    identity_public_key: alice.identityPublicKey,
    device_public_key: alice.devicePublicKey,
    signing_public_key: alice.signingPublicKey,
  });
});

test("server identity-device registration normalization accepts client camelCase", async () => {
  const normalized = await normalizeIdentityDeviceRegistration({
    accountId: bob.accountId,
    deviceId: bob.deviceId,
    identityPublicKey: bob.identityPublicKey,
    devicePublicKey: bob.devicePublicKey,
  });

  assert.equal(normalized.account_id, bob.accountId);
  assert.equal(normalized.device_id, bob.deviceId);
  assert.equal(normalized.identity_public_key, bob.identityPublicKey);
  assert.equal(normalized.device_public_key, bob.devicePublicKey);
  assert.equal(normalized.signing_public_key, undefined);
});

test("server identity-device registration accepts optional signing public key", async () => {
  assert.equal(
    await normalizeIdentityDeviceSigningPublicKey(` ${bob.signingPublicKey} `),
    bob.signingPublicKey,
  );

  const normalized = await normalizeIdentityDeviceRegistration({
    accountId: bob.accountId,
    deviceId: bob.deviceId,
    identityPublicKey: bob.identityPublicKey,
    devicePublicKey: bob.devicePublicKey,
    signingPublicKey: bob.signingPublicKey,
  });

  assert.equal(normalized.signing_public_key, bob.signingPublicKey);
});

test("server identity-device claim normalization accepts only safe ids", () => {
  assert.deepEqual(
    normalizeIdentityDeviceClaim({
      accountId: ` ${bob.accountId} `,
      deviceId: ` ${bob.deviceId} `,
    }),
    {
      account_id: bob.accountId,
      device_id: bob.deviceId,
    },
  );

  assert.throws(
    () => normalizeIdentityDeviceClaim({ account_id: "../acct", device_id: bob.deviceId }),
    (err) => err instanceof IdentityDeviceValidationError && err.code === "bad_account_id",
  );
  assert.throws(
    () => normalizeIdentityDeviceClaim({ account_id: bob.accountId, device_id: "" }),
    (err) => err instanceof IdentityDeviceValidationError && err.code === "bad_device_id",
  );
});

test("server identity-device id normalization accepts only safe device ids", () => {
  assert.equal(normalizeIdentityDeviceId(` ${bob.deviceId} `), bob.deviceId);
  assert.throws(
    () => normalizeIdentityDeviceId("../device"),
    (err) => err instanceof IdentityDeviceValidationError && err.code === "bad_device_id",
  );
});

test("server identity-device registration rejects unsafe ids and malformed keys", async () => {
  await assert.rejects(
    normalizeIdentityDeviceRegistration({
      account_id: "../alice",
      device_id: alice.deviceId,
      identity_public_key: alice.identityPublicKey,
      device_public_key: alice.devicePublicKey,
    }),
    (err) => err instanceof IdentityDeviceValidationError && err.code === "bad_account_id",
  );

  await assert.rejects(
    normalizeIdentityDeviceRegistration({
      account_id: alice.accountId,
      device_id: alice.deviceId,
      identity_public_key: "not-a-p256-key",
      device_public_key: alice.devicePublicKey,
    }),
    (err) => err instanceof IdentityDeviceValidationError && err.code === "bad_identity_public_key",
  );

  await assert.rejects(
    normalizeIdentityDeviceRegistration({
      account_id: alice.accountId,
      device_id: alice.deviceId,
      identity_public_key: alice.identityPublicKey,
      device_public_key: alice.devicePublicKey,
      signing_public_key: "not-a-signing-key",
    }),
    (err) => err instanceof IdentityDeviceValidationError && err.code === "bad_signing_public_key",
  );
});

test("server identity-device public-key fingerprints match protocol vectors", async () => {
  assert.equal(
    await computeIdentityDevicePublicKeyFingerprint(alice.identityPublicKey),
    alice.identityFingerprint,
  );
  assert.equal(
    await computeIdentityDevicePublicKeyFingerprint(alice.devicePublicKey),
    alice.deviceFingerprint,
  );
});

test("legacy user public-key normalization accepts only canonical P-256 ECDH keys", async () => {
  assert.equal(await normalizeLegacyUserPublicKey(` ${alice.devicePublicKey} `), alice.devicePublicKey);

  await assert.rejects(
    normalizeLegacyUserPublicKey("not-a-p256-key"),
    (err) => err instanceof IdentityDeviceValidationError && err.code === "bad_device_public_key",
  );
});
