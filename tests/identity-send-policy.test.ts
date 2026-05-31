import { readFileSync } from "node:fs";
import { strict as assert } from "node:assert";
import { test } from "node:test";
import {
  assessIdentityDeviceTrust,
  loadIdentityDeviceTrustRecord,
  rememberIdentityDeviceTrust,
} from "../mini-app/src/identityTrust.ts";
import {
  evaluateIdentitySendPolicy,
  identitySendPeerStateFromTrustAssessment,
  type IdentitySendPeer,
} from "../mini-app/src/identitySendPolicy.ts";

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

const verifiedPeer: IdentitySendPeer = {
  accountId: "acct_bob",
  deviceId: "dev_phone",
  displayName: "Bob",
  state: "verified",
};

test("identity send policy allows verified-required sends only for verified peers", () => {
  const decision = evaluateIdentitySendPolicy({
    mode: "verified_required",
    peers: [verifiedPeer],
  });

  assert.equal(decision.allowed, true);
  assert.equal(decision.assurance, "verified");
  assert.deepEqual(decision.blockingIssues, []);
  assert.deepEqual(decision.warnings, []);
});

test("identity send policy blocks unverified or missing peers in verified-required mode", () => {
  const decision = evaluateIdentitySendPolicy({
    mode: "verified_required",
    peers: [
      { ...verifiedPeer, state: "known_unverified" },
      { ...verifiedPeer, accountId: "acct_carl", deviceId: "dev_laptop", state: "untrusted" },
      { ...verifiedPeer, accountId: "acct_dana", deviceId: "dev_phone", state: "missing" },
    ],
  });

  assert.equal(decision.allowed, false);
  assert.deepEqual(
    decision.blockingIssues.map(item => item.reason),
    ["unverified_identity", "unverified_identity", "missing_identity"],
  );
  assert.deepEqual(decision.warnings, []);
});

test("identity send policy keeps standard mode opportunistic but warns on unverified peers", () => {
  const decision = evaluateIdentitySendPolicy({
    mode: "standard",
    peers: [
      { ...verifiedPeer, state: "known_unverified" },
      { ...verifiedPeer, accountId: "acct_carl", deviceId: "dev_laptop", state: "untrusted" },
      { ...verifiedPeer, accountId: "acct_dana", deviceId: "dev_phone", state: "missing" },
    ],
  });

  assert.equal(decision.allowed, true);
  assert.equal(decision.assurance, "opportunistic");
  assert.deepEqual(decision.blockingIssues, []);
  assert.deepEqual(
    decision.warnings.map(item => item.reason),
    ["unverified_identity", "unverified_identity", "missing_identity"],
  );
});

test("identity send policy blocks changed, invalid, and unsafe peer identity in every mode", () => {
  for (const mode of ["standard", "verified_required"] as const) {
    const decision = evaluateIdentitySendPolicy({
      mode,
      peers: [
        { ...verifiedPeer, state: "changed" },
        { ...verifiedPeer, accountId: "../acct", state: "verified" },
        { ...verifiedPeer, accountId: "acct_carl", deviceId: "dev_laptop", state: "invalid" },
      ],
    });

    assert.equal(decision.allowed, false);
    assert.deepEqual(
      decision.blockingIssues.map(item => item.reason),
      ["changed_identity", "invalid_identity", "invalid_identity"],
    );
  }
});

test("identity send policy blocks no-peer sends only when verification is required", () => {
  const standard = evaluateIdentitySendPolicy({ mode: "standard", peers: [] });
  assert.equal(standard.allowed, true);
  assert.deepEqual(standard.warnings.map(item => item.reason), ["no_peer_identity"]);

  const verifiedRequired = evaluateIdentitySendPolicy({ mode: "verified_required", peers: [] });
  assert.equal(verifiedRequired.allowed, false);
  assert.deepEqual(verifiedRequired.blockingIssues.map(item => item.reason), ["no_peer_identity"]);
});

test("identity send policy maps trust assessments to peer send states", async () => {
  const storage = new MemoryStorage();

  const untrusted = await assessIdentityDeviceTrust(null, bob);
  assert.equal(identitySendPeerStateFromTrustAssessment(untrusted), "untrusted");

  await rememberIdentityDeviceTrust(storage, {
    ownerAccountId: alice.accountId,
    party: bob,
    now: 1000,
  });
  const knownRecord = loadIdentityDeviceTrustRecord(storage, alice.accountId, bob.accountId, bob.deviceId);
  const known = await assessIdentityDeviceTrust(knownRecord, bob);
  assert.equal(identitySendPeerStateFromTrustAssessment(known), "known_unverified");

  await rememberIdentityDeviceTrust(storage, {
    ownerAccountId: alice.accountId,
    party: bob,
    verified: true,
    now: 2000,
  });
  const verifiedRecord = loadIdentityDeviceTrustRecord(storage, alice.accountId, bob.accountId, bob.deviceId);
  const verified = await assessIdentityDeviceTrust(verifiedRecord, bob);
  assert.equal(identitySendPeerStateFromTrustAssessment(verified), "verified");

  const changed = await assessIdentityDeviceTrust(verifiedRecord, {
    ...bob,
    devicePublicKey: alice.devicePublicKey,
  });
  assert.equal(identitySendPeerStateFromTrustAssessment(changed), "changed");

  const invalid = await assessIdentityDeviceTrust(null, {
    ...bob,
    identityPublicKey: "not-a-key",
  });
  assert.equal(identitySendPeerStateFromTrustAssessment(invalid), "invalid");
});
