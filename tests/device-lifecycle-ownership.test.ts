import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import {
  parseDeviceLifecycleSignatureEnvelope,
  type DeviceLifecycleSignatureEnvelope,
} from "../src/services/deviceLifecycleEventValidation.js";
import {
  evaluateDeviceLifecycleSignerOwnership,
} from "../src/services/deviceLifecycleOwnership.js";
import type { IdentityDeviceRecord } from "../src/services/identityDeviceService.js";

const vectors = JSON.parse(
  readFileSync(new URL("./fixtures/protocol-vectors.v1.json", import.meta.url), "utf8"),
);
const { alice, bob } = vectors.identityDevice;

async function linkEnvelope(): Promise<DeviceLifecycleSignatureEnvelope> {
  const envelope = await parseDeviceLifecycleSignatureEnvelope(
    vectors.identityDevice.deviceLinkApprovalEnvelopeJson,
  );
  assert.notEqual(envelope, null);
  return envelope!;
}

function signerRecord(overrides: Partial<IdentityDeviceRecord> = {}): IdentityDeviceRecord {
  return {
    id: 1,
    user_id: 101,
    account_id: alice.accountId,
    device_id: alice.deviceId,
    identity_public_key: alice.identityPublicKey,
    device_public_key: alice.devicePublicKey,
    signing_public_key: alice.signingPublicKey,
    created_at: "2026-05-22T00:00:00.000Z",
    last_seen_at: "2026-05-22T00:00:00.000Z",
    revoked_at: null,
    ...overrides,
  };
}

test("device lifecycle ownership accepts trusted active signer", async () => {
  const result = evaluateDeviceLifecycleSignerOwnership(await linkEnvelope(), signerRecord());
  assert.equal(result.status, "trusted");
  assert.equal(result.signerDevice?.device_id, alice.deviceId);
});

test("device lifecycle ownership rejects missing signer", async () => {
  const result = evaluateDeviceLifecycleSignerOwnership(await linkEnvelope(), null);
  assert.equal(result.status, "signer_not_found");
});

test("device lifecycle ownership rejects revoked signer", async () => {
  const result = evaluateDeviceLifecycleSignerOwnership(
    await linkEnvelope(),
    signerRecord({ revoked_at: "2026-05-22T00:10:00.000Z" }),
  );
  assert.equal(result.status, "signer_not_found");
});

test("device lifecycle ownership rejects signer without registered signing key", async () => {
  const result = evaluateDeviceLifecycleSignerOwnership(
    await linkEnvelope(),
    signerRecord({ signing_public_key: undefined }),
  );
  assert.equal(result.status, "signing_key_missing");
});

test("device lifecycle ownership rejects signing key mismatch", async () => {
  const result = evaluateDeviceLifecycleSignerOwnership(
    await linkEnvelope(),
    signerRecord({ signing_public_key: bob.signingPublicKey }),
  );
  assert.equal(result.status, "signing_key_mismatch");
});

test("device lifecycle ownership rejects signer and payload mismatch", async () => {
  const envelope = await linkEnvelope();
  const result = evaluateDeviceLifecycleSignerOwnership(
    {
      ...envelope,
      signer: {
        ...envelope.signer,
        device_id: bob.deviceId,
      },
    },
    signerRecord({ device_id: bob.deviceId }),
  );
  assert.equal(result.status, "signer_payload_mismatch");
});
