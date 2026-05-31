import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { webcrypto } from "node:crypto";

import {
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_SIGNATURE_KIND,
  evaluateDeviceLifecycleTokenBootstrap,
  parseDeviceLifecycleTokenBootstrapSignatureEnvelope,
  serializeDeviceLifecycleTokenBootstrapSignatureEnvelope,
  serializeDeviceLifecycleTokenBootstrapSigningMaterial,
  type DeviceLifecycleTokenBootstrapChallenge,
  type DeviceLifecycleTokenBootstrapPayload,
  type DeviceLifecycleTokenBootstrapSignatureEnvelope,
} from "../src/services/deviceLifecycleTokenBootstrapPolicy.js";
import {
  DEVICE_LIFECYCLE_SIGNATURE_ALGORITHM,
  DEVICE_LIFECYCLE_VERSION,
  type DeviceLifecycleSigner,
} from "../src/services/deviceLifecycleEventValidation.js";
import type { IdentityDeviceRecord } from "../src/services/identityDeviceService.js";

const vectors = JSON.parse(
  readFileSync(new URL("./fixtures/protocol-vectors.v1.json", import.meta.url), "utf8"),
);

const alice = vectors.identityDevice.alice;
const bob = vectors.identityDevice.bob;
const lifecycleSigner = vectors.identityDevice.deviceLifecycleSigner;

const USER_ID = 101;
const NOW = Date.parse("2026-05-22T00:02:00.000Z");
const CHALLENGE_ISSUED_AT = "2026-05-22T00:01:00.000Z";
const CHALLENGE_EXPIRES_AT = "2026-05-22T00:06:00.000Z";
const CONFIRMED_AT = "2026-05-22T00:01:30.000Z";

function activeDevice(overrides: Partial<IdentityDeviceRecord> = {}): IdentityDeviceRecord {
  return {
    id: 1,
    user_id: USER_ID,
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

function linkedTargetDevice(overrides: Partial<IdentityDeviceRecord> = {}): IdentityDeviceRecord {
  return activeDevice({
    id: 2,
    device_id: bob.deviceId,
    identity_public_key: alice.identityPublicKey,
    device_public_key: bob.devicePublicKey,
    signing_public_key: bob.signingPublicKey,
    ...overrides,
  });
}

function signer(overrides: Partial<DeviceLifecycleSigner> = {}): DeviceLifecycleSigner {
  return {
    account_id: alice.accountId,
    device_id: alice.deviceId,
    signing_public_key: alice.signingPublicKey,
    ...overrides,
  };
}

function selfIssuePayload(overrides: Partial<DeviceLifecycleTokenBootstrapPayload> = {}): DeviceLifecycleTokenBootstrapPayload {
  return {
    v: 1,
    kind: "device-lifecycle-token-bootstrap",
    action: "self-token-issue",
    account_id: alice.accountId,
    requester_device_id: alice.deviceId,
    target_device_id: alice.deviceId,
    challenge: {
      id: "challenge_self_001",
      nonce: "challenge_nonce_001",
    },
    delivery: {
      kind: "same-device-tls",
      target_device_id: alice.deviceId,
    },
    user_confirmation: {
      kind: "native-local-auth",
      confirmed_at: CONFIRMED_AT,
      nonce: "confirm_nonce_001",
    },
    ...overrides,
  };
}

function linkedIssuePayload(overrides: Partial<DeviceLifecycleTokenBootstrapPayload> = {}): DeviceLifecycleTokenBootstrapPayload {
  return selfIssuePayload({
    action: "linked-device-token-issue",
    target_device_id: bob.deviceId,
    challenge: {
      id: "challenge_linked_001",
      nonce: "challenge_nonce_002",
    },
    delivery: {
      kind: "target-device-encrypted",
      target_device_id: bob.deviceId,
      device_public_key: bob.devicePublicKey,
      encryption: "ECDH-P256-AES-GCM-SHA256",
    },
    ...overrides,
  });
}

function challengeFor(
  payload: DeviceLifecycleTokenBootstrapPayload,
  overrides: Partial<DeviceLifecycleTokenBootstrapChallenge> = {},
): DeviceLifecycleTokenBootstrapChallenge {
  return {
    id: payload.challenge.id,
    nonce: payload.challenge.nonce,
    action: payload.action,
    account_id: payload.account_id,
    requester_device_id: payload.requester_device_id,
    target_device_id: payload.target_device_id,
    issued_at: CHALLENGE_ISSUED_AT,
    expires_at: CHALLENGE_EXPIRES_AT,
    consumed_at: null,
    ...overrides,
  };
}

async function signedEnvelope(
  payload: DeviceLifecycleTokenBootstrapPayload,
  signerInput: DeviceLifecycleSigner = signer(),
): Promise<DeviceLifecycleTokenBootstrapSignatureEnvelope> {
  const privateKey = await webcrypto.subtle.importKey(
    "jwk",
    lifecycleSigner.testSigningPrivateJwk,
    { name: "ECDSA", namedCurve: "P-256" },
    false,
    ["sign"],
  );
  const material = serializeDeviceLifecycleTokenBootstrapSigningMaterial(payload, signerInput);
  const signature = Buffer.from(await webcrypto.subtle.sign(
    { name: "ECDSA", hash: "SHA-256" },
    privateKey,
    Buffer.from(material, "utf8"),
  )).toString("base64url");

  return {
    v: DEVICE_LIFECYCLE_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_SIGNATURE_KIND,
    algorithm: DEVICE_LIFECYCLE_SIGNATURE_ALGORITHM,
    signer: signerInput,
    payload,
    signature,
  };
}

test("device lifecycle token bootstrap signed envelope is canonical and verifies", async () => {
  const envelope = await signedEnvelope(selfIssuePayload());
  const raw = serializeDeviceLifecycleTokenBootstrapSignatureEnvelope(envelope);

  assert.deepEqual(
    await parseDeviceLifecycleTokenBootstrapSignatureEnvelope(raw),
    envelope,
  );
  assert.equal(
    serializeDeviceLifecycleTokenBootstrapSigningMaterial(envelope.payload, envelope.signer).includes(
      "device-lifecycle-token-bootstrap-signing-material",
    ),
    true,
  );

  const withExtraField = JSON.parse(raw);
  withExtraField.extra = true;
  assert.equal(await parseDeviceLifecycleTokenBootstrapSignatureEnvelope(JSON.stringify(withExtraField)), null);
});

test("device lifecycle token bootstrap allows same-device issue with fresh challenge and local confirmation", async () => {
  const envelope = await signedEnvelope(selfIssuePayload());

  assert.deepEqual(
    evaluateDeviceLifecycleTokenBootstrap(envelope, {
      nowMs: NOW,
      signerDevice: activeDevice(),
      targetDevice: activeDevice(),
      challenge: challengeFor(envelope.payload),
    }),
    {
      status: "allowed",
      action: "self-token-issue",
      userId: USER_ID,
      accountId: alice.accountId,
      requesterDeviceId: alice.deviceId,
      targetDeviceId: alice.deviceId,
      tokenPlaintextAllowed: true,
      delivery: envelope.payload.delivery,
    },
  );
});

test("device lifecycle token bootstrap allows linked-device issue only through encrypted target delivery", async () => {
  const envelope = await signedEnvelope(linkedIssuePayload());

  const decision = evaluateDeviceLifecycleTokenBootstrap(envelope, {
    nowMs: NOW,
    signerDevice: activeDevice(),
    targetDevice: linkedTargetDevice(),
    challenge: challengeFor(envelope.payload),
  });

  assert.equal(decision.status, "allowed");
  assert.equal(decision.status === "allowed" ? decision.tokenPlaintextAllowed : true, false);
  assert.equal(decision.status === "allowed" ? decision.targetDeviceId : "", bob.deviceId);

  const plaintextLinkedEnvelope = await signedEnvelope(linkedIssuePayload({
    delivery: {
      kind: "same-device-tls",
      target_device_id: bob.deviceId,
    },
  }));
  assert.deepEqual(
    evaluateDeviceLifecycleTokenBootstrap(plaintextLinkedEnvelope, {
      nowMs: NOW,
      signerDevice: activeDevice(),
      targetDevice: linkedTargetDevice(),
      challenge: challengeFor(plaintextLinkedEnvelope.payload),
    }),
    { status: "delivery_policy_mismatch" },
  );

  const wrongTargetKeyEnvelope = await signedEnvelope(linkedIssuePayload({
    delivery: {
      kind: "target-device-encrypted",
      target_device_id: bob.deviceId,
      device_public_key: alice.devicePublicKey,
      encryption: "ECDH-P256-AES-GCM-SHA256",
    },
  }));
  assert.deepEqual(
    evaluateDeviceLifecycleTokenBootstrap(wrongTargetKeyEnvelope, {
      nowMs: NOW,
      signerDevice: activeDevice(),
      targetDevice: linkedTargetDevice(),
      challenge: challengeFor(wrongTargetKeyEnvelope.payload),
    }),
    { status: "delivery_policy_mismatch" },
  );
});

test("device lifecycle token bootstrap rejects untrusted signer or signer payload mismatch", async () => {
  const envelope = await signedEnvelope(selfIssuePayload());

  assert.deepEqual(
    evaluateDeviceLifecycleTokenBootstrap(envelope, {
      nowMs: NOW,
      signerDevice: null,
      targetDevice: activeDevice(),
      challenge: challengeFor(envelope.payload),
    }),
    { status: "signer_not_found" },
  );

  assert.deepEqual(
    evaluateDeviceLifecycleTokenBootstrap(envelope, {
      nowMs: NOW,
      signerDevice: activeDevice({ revoked_at: "2026-05-22T00:01:00.000Z" }),
      targetDevice: activeDevice(),
      challenge: challengeFor(envelope.payload),
    }),
    { status: "signer_not_found" },
  );

  assert.deepEqual(
    evaluateDeviceLifecycleTokenBootstrap(envelope, {
      nowMs: NOW,
      signerDevice: activeDevice({ signing_public_key: bob.signingPublicKey }),
      targetDevice: activeDevice(),
      challenge: challengeFor(envelope.payload),
    }),
    { status: "signing_key_mismatch" },
  );

  const mismatchedSigner = await signedEnvelope(selfIssuePayload(), signer({ device_id: bob.deviceId }));
  assert.deepEqual(
    evaluateDeviceLifecycleTokenBootstrap(mismatchedSigner, {
      nowMs: NOW,
      signerDevice: activeDevice(),
      targetDevice: activeDevice(),
      challenge: challengeFor(mismatchedSigner.payload),
    }),
    { status: "signer_payload_mismatch" },
  );
});

test("device lifecycle token bootstrap rejects missing, used, expired, or mismatched challenges", async () => {
  const envelope = await signedEnvelope(selfIssuePayload());

  assert.deepEqual(
    evaluateDeviceLifecycleTokenBootstrap(envelope, {
      nowMs: NOW,
      signerDevice: activeDevice(),
      targetDevice: activeDevice(),
      challenge: null,
    }),
    { status: "challenge_not_found" },
  );
  assert.deepEqual(
    evaluateDeviceLifecycleTokenBootstrap(envelope, {
      nowMs: NOW,
      signerDevice: activeDevice(),
      targetDevice: activeDevice(),
      challenge: challengeFor(envelope.payload, { consumed_at: "2026-05-22T00:01:20.000Z" }),
    }),
    { status: "challenge_already_used" },
  );
  assert.deepEqual(
    evaluateDeviceLifecycleTokenBootstrap(envelope, {
      nowMs: NOW,
      signerDevice: activeDevice(),
      targetDevice: activeDevice(),
      challenge: challengeFor(envelope.payload, { expires_at: "2026-05-22T00:01:59.000Z" }),
    }),
    { status: "challenge_expired" },
  );
  assert.deepEqual(
    evaluateDeviceLifecycleTokenBootstrap(envelope, {
      nowMs: NOW,
      signerDevice: activeDevice(),
      targetDevice: activeDevice(),
      challenge: challengeFor(envelope.payload, { target_device_id: bob.deviceId }),
    }),
    { status: "challenge_mismatch" },
  );
});

test("device lifecycle token bootstrap rejects stale confirmation and invalid targets", async () => {
  const staleEnvelope = await signedEnvelope(selfIssuePayload({
    user_confirmation: {
      kind: "native-local-auth",
      confirmed_at: "2026-05-21T23:50:00.000Z",
      nonce: "confirm_nonce_001",
    },
  }));

  assert.deepEqual(
    evaluateDeviceLifecycleTokenBootstrap(staleEnvelope, {
      nowMs: NOW,
      signerDevice: activeDevice(),
      targetDevice: activeDevice(),
      challenge: challengeFor(staleEnvelope.payload),
    }),
    { status: "confirmation_stale" },
  );

  const envelope = await signedEnvelope(linkedIssuePayload());
  assert.deepEqual(
    evaluateDeviceLifecycleTokenBootstrap(envelope, {
      nowMs: NOW,
      signerDevice: activeDevice(),
      targetDevice: null,
      challenge: challengeFor(envelope.payload),
    }),
    { status: "target_not_found" },
  );
  assert.deepEqual(
    evaluateDeviceLifecycleTokenBootstrap(envelope, {
      nowMs: NOW,
      signerDevice: activeDevice(),
      targetDevice: linkedTargetDevice({ revoked_at: "2026-05-22T00:01:00.000Z" }),
      challenge: challengeFor(envelope.payload),
    }),
    { status: "target_revoked" },
  );
  assert.deepEqual(
    evaluateDeviceLifecycleTokenBootstrap(envelope, {
      nowMs: NOW,
      signerDevice: activeDevice(),
      targetDevice: linkedTargetDevice({ signing_public_key: undefined }),
      challenge: challengeFor(envelope.payload),
    }),
    { status: "target_signing_key_missing" },
  );
});
