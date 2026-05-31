import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import {
  processTrustedDeviceLifecycleEventIntake,
} from "../src/services/deviceLifecycleEventIntake.js";
import {
  normalizeDeviceLifecycleEventForStorage,
} from "../src/services/deviceLifecycleEventService.js";
import type {
  DeviceLifecycleSignatureEnvelope,
} from "../src/services/deviceLifecycleEventValidation.js";
import type { IdentityDeviceRecord } from "../src/services/identityDeviceService.js";

const vectors = JSON.parse(
  readFileSync(new URL("./fixtures/protocol-vectors.v1.json", import.meta.url), "utf8"),
);
const { alice, bob } = vectors.identityDevice;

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

function storedEvent(envelope: DeviceLifecycleSignatureEnvelope) {
  return {
    ...normalizeDeviceLifecycleEventForStorage(envelope),
    id: 1,
    created_at: "2026-05-22T00:00:00.000Z",
  };
}

test("trusted lifecycle intake validates ownership before append-only storage", async () => {
  let ownershipCalls = 0;
  let storeCalls = 0;

  const result = await processTrustedDeviceLifecycleEventIntake(
    vectors.identityDevice.deviceLinkApprovalEnvelopeJson,
    {
      evaluateOwnership: (envelope) => {
        ownershipCalls += 1;
        assert.equal(envelope.signer.device_id, alice.deviceId);
        return { status: "trusted", signerDevice: signerRecord() };
      },
      storeTrustedEnvelope: (envelope) => {
        storeCalls += 1;
        return storedEvent(envelope);
      },
    },
  );

  assert.equal(result.status, "stored");
  assert.equal(ownershipCalls, 1);
  assert.equal(storeCalls, 1);
  assert.equal(result.status === "stored" ? result.event.event_kind : "", "device-link-approval");
});

test("trusted lifecycle intake rejects malformed envelopes before ownership lookup", async () => {
  const result = await processTrustedDeviceLifecycleEventIntake(
    "{not-json",
    {
      evaluateOwnership: () => {
        throw new Error("ownership should not run for invalid envelopes");
      },
      storeTrustedEnvelope: () => {
        throw new Error("storage should not run for invalid envelopes");
      },
    },
  );

  assert.equal(result.status, "invalid_envelope");
});

test("trusted lifecycle intake does not store untrusted signer events", async () => {
  let storeCalls = 0;

  const result = await processTrustedDeviceLifecycleEventIntake(
    vectors.identityDevice.deviceRevokeEventEnvelopeJson,
    {
      evaluateOwnership: () => ({
        status: "signing_key_mismatch",
        signerDevice: signerRecord({ signing_public_key: bob.signingPublicKey }),
      }),
      storeTrustedEnvelope: (envelope) => {
        storeCalls += 1;
        return storedEvent(envelope);
      },
    },
  );

  assert.equal(result.status, "signing_key_mismatch");
  assert.equal(storeCalls, 0);
});

test("trusted lifecycle intake preserves signer payload mismatch as a typed rejection", async () => {
  const result = await processTrustedDeviceLifecycleEventIntake(
    vectors.identityDevice.deviceLinkApprovalEnvelopeJson,
    {
      evaluateOwnership: () => ({ status: "signer_payload_mismatch" }),
      storeTrustedEnvelope: (envelope) => storedEvent(envelope),
    },
  );

  assert.equal(result.status, "signer_payload_mismatch");
  assert.equal(result.status !== "stored" ? result.envelope?.payload.kind : "", "device-link-approval");
});
