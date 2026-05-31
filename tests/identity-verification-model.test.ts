import { readFileSync } from "node:fs";
import { test } from "node:test";
import { strict as assert } from "node:assert";
import { encodeIdentityVerificationQrPayload } from "../mini-app/src/identityQr.ts";
import {
  assessIdentityVerificationQr,
  identityPartyFromPublicRecord,
  rememberVerifiedIdentityQrPeer,
} from "../mini-app/src/identityVerificationModel.ts";
import {
  activeDeviceLifecycleContactWarnings,
  contactWarningInboxStorageKey,
  loadDeviceLifecycleContactWarningInbox,
  recordDeviceLifecycleContactWarningResponse,
} from "../mini-app/src/deviceLifecycleContactWarningInbox.ts";
import type { IdentityDevicePublicRecord } from "../mini-app/src/api.ts";

const vectors = JSON.parse(
  readFileSync(new URL("./fixtures/protocol-vectors.v1.json", import.meta.url), "utf8"),
);

const alice = vectors.identityDevice.alice;
const bob = vectors.identityDevice.bob;
const contactWarningVectors = vectors.deviceLifecycleContactWarning;

class MemoryStorage {
  private values = new Map<string, string>();

  getItem(key: string): string | null {
    return this.values.get(key) ?? null;
  }

  setItem(key: string, value: string): void {
    this.values.set(key, value);
  }

  removeItem(key: string): void {
    this.values.delete(key);
  }
}

function recordFromVector(value: typeof alice): IdentityDevicePublicRecord {
  return {
    account_id: value.accountId,
    device_id: value.deviceId,
    identity_public_key: value.identityPublicKey,
    device_public_key: value.devicePublicKey,
    created_at: "2026-05-22T00:00:00.000Z",
    last_seen_at: "2026-05-22T00:00:00.000Z",
  };
}

test("identity verification model adapts API records to protocol parties", () => {
  assert.deepEqual(identityPartyFromPublicRecord(recordFromVector(alice)), {
    accountId: alice.accountId,
    deviceId: alice.deviceId,
    identityPublicKey: alice.identityPublicKey,
    devicePublicKey: alice.devicePublicKey,
  });
});

test("identity verification model assesses untrusted QR and stores verification", async () => {
  const storage = new MemoryStorage();
  const owner = recordFromVector(alice);
  const bobQr = await encodeIdentityVerificationQrPayload(bob);

  const first = await assessIdentityVerificationQr(storage, owner, bobQr);
  assert.equal(first.status, "untrusted");
  assert.equal(first.status === "untrusted" ? first.safetyNumber.digits : "", vectors.identityDevice.safetyDigits);

  const remembered = await rememberVerifiedIdentityQrPeer(storage, owner, bobQr, 1000);
  assert.equal(remembered.status, "unchanged");
  if (remembered.status === "unchanged") {
    assert.equal(remembered.record.verified_at, 1000);
    assert.equal(remembered.safetyNumber.display, vectors.identityDevice.safetyDisplay);
  }
});

test("identity verification model resolves matching new-device lifecycle warnings", async () => {
  const storage = new MemoryStorage();
  const owner = recordFromVector(alice);

  recordDeviceLifecycleContactWarningResponse(
    storage,
    alice.accountId,
    contactWarningVectors.activationSuccessResponse,
    1000,
  );
  assert.equal(activeDeviceLifecycleContactWarnings(
    loadDeviceLifecycleContactWarningInbox(storage, alice.accountId),
  ).length, 1);

  const unrelatedBobQr = await encodeIdentityVerificationQrPayload(bob);
  await rememberVerifiedIdentityQrPeer(storage, owner, unrelatedBobQr, 1100);
  assert.equal(activeDeviceLifecycleContactWarnings(
    loadDeviceLifecycleContactWarningInbox(storage, alice.accountId),
  ).length, 1);

  const linkedAliceDeviceQr = await encodeIdentityVerificationQrPayload({
    accountId: alice.accountId,
    deviceId: bob.deviceId,
    identityPublicKey: alice.identityPublicKey,
    devicePublicKey: bob.devicePublicKey,
  });
  const remembered = await rememberVerifiedIdentityQrPeer(storage, owner, linkedAliceDeviceQr, 1200);
  assert.equal(remembered.status, "unchanged");

  const inbox = loadDeviceLifecycleContactWarningInbox(storage, alice.accountId);
  assert.equal(activeDeviceLifecycleContactWarnings(inbox).length, 0);
  assert.equal(inbox.items[0].resolved_at, 1200);
  assert.equal(inbox.items[0].resolution, "verified_new_device");
});

test("identity verification model resolves matching account re-verification warnings", async () => {
  const storage = new MemoryStorage();
  const owner = recordFromVector(alice);
  const key = contactWarningInboxStorageKey(alice.accountId)!;
  storage.setItem(key, JSON.stringify({
    v: 1,
    account_id: alice.accountId,
    items: [
      {
        v: 1,
        account_id: alice.accountId,
        event_hash: "ed6a11c7cb8fdc04165a9540e6b442d4f8a3fa0fcbf8a952b7823389fcd5e917",
        target_device_id: bob.deviceId,
        api_status: "device_revoked",
        warning: contactWarningVectors.accountResetRequiredWarning,
        first_seen_at: 1000,
        last_seen_at: 1000,
      },
    ],
  }));

  const unrelatedBobQr = await encodeIdentityVerificationQrPayload(bob);
  await rememberVerifiedIdentityQrPeer(storage, owner, unrelatedBobQr, 1100);
  assert.equal(activeDeviceLifecycleContactWarnings(
    loadDeviceLifecycleContactWarningInbox(storage, alice.accountId),
  ).length, 1);

  const linkedAliceDeviceQr = await encodeIdentityVerificationQrPayload({
    accountId: alice.accountId,
    deviceId: bob.deviceId,
    identityPublicKey: alice.identityPublicKey,
    devicePublicKey: bob.devicePublicKey,
  });
  const remembered = await rememberVerifiedIdentityQrPeer(storage, owner, linkedAliceDeviceQr, 1200);
  assert.equal(remembered.status, "unchanged");

  const inbox = loadDeviceLifecycleContactWarningInbox(storage, alice.accountId);
  assert.equal(activeDeviceLifecycleContactWarnings(inbox).length, 0);
  assert.equal(inbox.items[0].resolved_at, 1200);
  assert.equal(inbox.items[0].resolution, "reverified_account");
});

test("identity verification model rejects empty, invalid, and self QR payloads", async () => {
  const storage = new MemoryStorage();
  const owner = recordFromVector(alice);

  assert.deepEqual(await assessIdentityVerificationQr(storage, owner, "  "), { status: "empty" });
  assert.deepEqual(await assessIdentityVerificationQr(storage, owner, "bad"), { status: "invalid_qr" });

  const self = await assessIdentityVerificationQr(storage, owner, vectors.identityDevice.aliceVerificationQr);
  assert.equal(self.status, "self_qr");
});

test("identity verification model reports changed verified keys without overwriting", async () => {
  const storage = new MemoryStorage();
  const owner = recordFromVector(alice);
  const bobQr = await encodeIdentityVerificationQrPayload(bob);

  await rememberVerifiedIdentityQrPeer(storage, owner, bobQr, 1000);
  const changedQr = await encodeIdentityVerificationQrPayload({
    ...bob,
    devicePublicKey: alice.devicePublicKey,
  });
  const changed = await assessIdentityVerificationQr(storage, owner, changedQr);

  assert.equal(changed.status, "changed");
  if (changed.status === "changed") {
    assert.deepEqual(changed.changes, ["device_key_changed"]);
    assert.equal(changed.record.device_public_key_sha256, bob.devicePublicKeySha256);
  }
});
