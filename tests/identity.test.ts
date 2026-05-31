import { readFileSync } from "node:fs";
import { test } from "node:test";
import { strict as assert } from "node:assert";
import {
  computeIdentitySafetyNumber,
  normalizeIdentityDeviceParty,
  serializeIdentitySafetyNumberMaterial,
} from "../mini-app/src/identity.ts";

const vectors = JSON.parse(
  readFileSync(new URL("./fixtures/protocol-vectors.v1.json", import.meta.url), "utf8"),
);

const alice = vectors.identityDevice.alice;
const bob = vectors.identityDevice.bob;

test("identity/device party normalization preserves canonical fields", async () => {
  assert.deepEqual(await normalizeIdentityDeviceParty({
    accountId: ` ${alice.accountId} `,
    deviceId: ` ${alice.deviceId} `,
    identityPublicKey: ` ${alice.identityPublicKey} `,
    devicePublicKey: ` ${alice.devicePublicKey} `,
  }), {
    account_id: alice.accountId,
    device_id: alice.deviceId,
    identity_public_key: alice.identityPublicKey,
    device_public_key: alice.devicePublicKey,
  });
});

test("identity/device safety number rejects invalid parties", async () => {
  await assert.rejects(() => normalizeIdentityDeviceParty({
    ...alice,
    accountId: "../alice",
  }));

  await assert.rejects(() => normalizeIdentityDeviceParty({
    ...alice,
    identityPublicKey: "not-a-p256-key",
  }));

  await assert.rejects(() => serializeIdentitySafetyNumberMaterial(alice, alice));
});

test("identity/device safety number changes when a device key changes", async () => {
  const baseline = await computeIdentitySafetyNumber(alice, bob);
  const changed = await computeIdentitySafetyNumber(alice, {
    ...bob,
    deviceId: "dev_bob_phone",
  });

  assert.notEqual(changed.material, baseline.material);
  assert.notEqual(changed.digits, baseline.digits);
});
