import { readFileSync } from "node:fs";
import { strict as assert } from "node:assert";
import { test } from "node:test";
import type { IdentityDevicePublicRecord } from "../mini-app/src/api.ts";
import { rememberIdentityDeviceTrust } from "../mini-app/src/identityTrust.ts";
import {
  evaluateIdentitySessionSendPolicy,
  normalizeIdentityDevicePublicRecord,
} from "../mini-app/src/identitySessionPolicy.ts";

const vectors = JSON.parse(
  readFileSync(new URL("./fixtures/protocol-vectors.v1.json", import.meta.url), "utf8"),
);

const alice = vectors.identityDevice.alice;
const bob = vectors.identityDevice.bob;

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
    ...(value.signingPublicKey ? { signing_public_key: value.signingPublicKey } : {}),
    created_at: "2026-05-22T00:00:00.000Z",
    last_seen_at: "2026-05-22T00:00:00.000Z",
  };
}

test("identity session policy normalizes public identity-device records", () => {
  assert.deepEqual(normalizeIdentityDevicePublicRecord(recordFromVector(bob)), recordFromVector(bob));
  assert.equal(normalizeIdentityDevicePublicRecord({ ...recordFromVector(bob), account_id: "../acct" }), null);
  assert.equal(normalizeIdentityDevicePublicRecord({ ...recordFromVector(bob), device_public_key: "bad" }), null);
  assert.equal(normalizeIdentityDevicePublicRecord({ ...recordFromVector(bob), signing_public_key: "bad" }), null);
});

test("identity session policy treats missing peer devices as warnings in standard mode", async () => {
  const decision = await evaluateIdentitySessionSendPolicy(new MemoryStorage(), {
    mode: "standard",
    ownerAccountId: alice.accountId,
    peers: [{ userId: 2, displayName: "Bob", identityDevice: null }],
  });

  assert.equal(decision.allowed, true);
  assert.deepEqual(decision.warnings.map(item => item.reason), ["missing_identity"]);
});

test("identity session policy blocks missing peer devices in verified-required mode", async () => {
  const decision = await evaluateIdentitySessionSendPolicy(new MemoryStorage(), {
    mode: "verified_required",
    ownerAccountId: alice.accountId,
    peers: [{ userId: 2, displayName: "Bob", identityDevice: null }],
  });

  assert.equal(decision.allowed, false);
  assert.deepEqual(decision.blockingIssues.map(item => item.reason), ["missing_identity"]);
  assert.equal(decision.blockingIssues[0].peer?.displayName, "Bob");
  assert.equal(decision.blockingIssues[0].peer?.accountId, "missing_user_2");
  assert.equal(decision.blockingIssues[0].peer?.deviceId, "missing_device");
});

test("identity session policy exposes unverified peer device details for UI blockers", async () => {
  const decision = await evaluateIdentitySessionSendPolicy(new MemoryStorage(), {
    mode: "verified_required",
    ownerAccountId: alice.accountId,
    peers: [{ userId: 2, displayName: "Bob", identityDevice: recordFromVector(bob) }],
  });

  assert.equal(decision.allowed, false);
  assert.deepEqual(decision.blockingIssues.map(item => item.reason), ["unverified_identity"]);
  assert.equal(decision.blockingIssues[0].peer?.displayName, "Bob");
  assert.equal(decision.blockingIssues[0].peer?.accountId, bob.accountId);
  assert.equal(decision.blockingIssues[0].peer?.deviceId, bob.deviceId);
});

test("identity session policy allows verified peer devices in verified-required mode", async () => {
  const storage = new MemoryStorage();
  await rememberIdentityDeviceTrust(storage, {
    ownerAccountId: alice.accountId,
    party: bob,
    verified: true,
    now: 1000,
  });

  const decision = await evaluateIdentitySessionSendPolicy(storage, {
    mode: "verified_required",
    ownerAccountId: alice.accountId,
    peers: [{ userId: 2, displayName: "Bob", identityDevice: recordFromVector(bob) }],
  });

  assert.equal(decision.allowed, true);
  assert.equal(decision.assurance, "verified");
});

test("identity session policy blocks changed peer device keys before send", async () => {
  const storage = new MemoryStorage();
  await rememberIdentityDeviceTrust(storage, {
    ownerAccountId: alice.accountId,
    party: bob,
    verified: true,
    now: 1000,
  });

  const changedBob = recordFromVector(bob);
  changedBob.device_public_key = alice.devicePublicKey;

  const decision = await evaluateIdentitySessionSendPolicy(storage, {
    mode: "standard",
    ownerAccountId: alice.accountId,
    peers: [{ userId: 2, displayName: "Bob", identityDevice: changedBob }],
  });

  assert.equal(decision.allowed, false);
  assert.deepEqual(decision.blockingIssues.map(item => item.reason), ["changed_identity"]);
});
