import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import {
  applyDeviceLifecycleContactWarningAction,
  planDeviceLifecycleContactWarningAction,
} from "../mini-app/src/deviceLifecycleContactWarningActions.ts";
import {
  createDeviceLifecycleContactWarningActionFixtureSet,
} from "../mini-app/src/deviceLifecycleContactWarningActionFixtures.ts";
import {
  activeDeviceLifecycleContactWarnings,
  loadDeviceLifecycleContactWarningInbox,
  recordDeviceLifecycleContactWarningResponse,
  type KeyValueStorage,
} from "../mini-app/src/deviceLifecycleContactWarningInbox.ts";
import {
  loadIdentityDeviceTrustRecord,
  rememberIdentityDeviceTrust,
} from "../mini-app/src/identityTrust.ts";

const vectors = JSON.parse(
  readFileSync(new URL("./fixtures/protocol-vectors.v1.json", import.meta.url), "utf8"),
);
const actionFixtures = JSON.parse(
  readFileSync(new URL("./fixtures/device-lifecycle-contact-warning-actions.v1.json", import.meta.url), "utf8"),
);
const { alice, bob } = vectors.identityDevice;
const contactWarningVectors = vectors.deviceLifecycleContactWarning;

class MemoryStorage implements KeyValueStorage {
  readonly values = new Map<string, string>();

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

class FailingRemoveStorage extends MemoryStorage {
  removeItem(): void {
    throw new Error("remove_failed");
  }
}

function linkedAliceDeviceParty() {
  return {
    accountId: alice.accountId,
    deviceId: bob.deviceId,
    identityPublicKey: alice.identityPublicKey,
    devicePublicKey: bob.devicePublicKey,
  };
}

async function rememberLinkedAliceDevice(storage: KeyValueStorage): Promise<void> {
  await rememberIdentityDeviceTrust(storage, {
    ownerAccountId: alice.accountId,
    party: linkedAliceDeviceParty(),
    verified: true,
    now: 900,
  });
}

function recordRevokedWarning(storage: KeyValueStorage, now = 1000) {
  const result = recordDeviceLifecycleContactWarningResponse(
    storage,
    alice.accountId,
    contactWarningVectors.revocationSuccessResponse,
    now,
  );
  assert.equal(result.status, "recorded");
  if (result.status !== "recorded") throw new Error("revoked warning was not recorded");
  return result.item;
}

function recordActivationWarning(storage: KeyValueStorage, now = 1000) {
  const result = recordDeviceLifecycleContactWarningResponse(
    storage,
    alice.accountId,
    contactWarningVectors.activationSuccessResponse,
    now,
  );
  assert.equal(result.status, "recorded");
  if (result.status !== "recorded") throw new Error("activation warning was not recorded");
  return result.item;
}

function recordLostWarning(storage: KeyValueStorage, now = 1000) {
  const result = recordDeviceLifecycleContactWarningResponse(
    storage,
    alice.accountId,
    {
      ...contactWarningVectors.revocationSuccessResponse,
      event_hash: "937c8fda36d042fd2aa8fe8f74be6c2829f79941dd462516652d777041ab2839",
      contact_warning: contactWarningVectors.lostDeviceWarning,
    },
    now,
  );
  assert.equal(result.status, "recorded");
  if (result.status !== "recorded") throw new Error("lost warning was not recorded");
  return result.item;
}

test("contact-warning action fixtures are canonical for future native clients", () => {
  const generated = createDeviceLifecycleContactWarningActionFixtureSet();
  assert.equal(`${JSON.stringify(generated, null, 2)}\n`, `${JSON.stringify(actionFixtures, null, 2)}\n`);
  assert.deepEqual(generated.required_action_statuses, [
    "verification_required",
    "confirmation_required",
    "resolved",
    "unchanged",
    "blocked",
  ]);
  assert.equal(JSON.stringify(generated).includes("init_data"), false);
  assert.equal(JSON.stringify(generated).includes("private"), false);
});

test("contact-warning action adapter plans verification and trust-removal actions", () => {
  const storage = new MemoryStorage();
  const activationItem = recordActivationWarning(storage);
  const revokedItem = recordRevokedWarning(storage, 1100);
  const lostItem = recordLostWarning(storage, 1200);

  assert.deepEqual(planDeviceLifecycleContactWarningAction(activationItem), {
    kind: "open_verification",
    action: "verify_new_device",
    account_id: alice.accountId,
    target_device_id: bob.deviceId,
    requires_confirmation: false,
  });
  assert.deepEqual(planDeviceLifecycleContactWarningAction(revokedItem), {
    kind: "remove_local_trust",
    action: "stop_using_revoked_device",
    account_id: alice.accountId,
    target_device_id: bob.deviceId,
    requires_confirmation: true,
    confirmation: "revoked_device",
    resolution: "removed_revoked_device",
  });
  assert.equal(planDeviceLifecycleContactWarningAction(lostItem).confirmation, "lost_device");
});

test("contact-warning action adapter keeps verification actions seen-only", () => {
  const storage = new MemoryStorage();
  const item = recordActivationWarning(storage);

  const result = applyDeviceLifecycleContactWarningAction(
    storage,
    alice.accountId,
    item,
    { now: 1200 },
  );

  assert.equal(result.status, "verification_required");
  const inbox = loadDeviceLifecycleContactWarningInbox(storage, alice.accountId);
  assert.equal(activeDeviceLifecycleContactWarnings(inbox).length, 1);
  assert.equal(inbox.items[0].seen_at, 1200);
  assert.equal(inbox.items[0].resolved_at, undefined);
});

test("contact-warning action adapter requires confirmation before removing revoked-device trust", async () => {
  const storage = new MemoryStorage();
  await rememberLinkedAliceDevice(storage);
  const item = recordRevokedWarning(storage);

  const result = applyDeviceLifecycleContactWarningAction(
    storage,
    alice.accountId,
    item,
    { now: 1200 },
  );

  assert.equal(result.status, "confirmation_required");
  assert.notEqual(
    loadIdentityDeviceTrustRecord(storage, alice.accountId, alice.accountId, bob.deviceId),
    null,
  );
  const inbox = loadDeviceLifecycleContactWarningInbox(storage, alice.accountId);
  assert.equal(activeDeviceLifecycleContactWarnings(inbox).length, 1);
  assert.equal(inbox.items[0].resolved_at, undefined);
});

test("contact-warning action adapter removes revoked-device trust before resolving", async () => {
  const storage = new MemoryStorage();
  await rememberLinkedAliceDevice(storage);
  const item = recordRevokedWarning(storage);

  const result = applyDeviceLifecycleContactWarningAction(
    storage,
    alice.accountId,
    item,
    { confirmed: true, now: 1300 },
  );

  assert.equal(result.status, "resolved");
  if (result.status !== "resolved") return;
  assert.equal(result.trust_removal.status, "removed");
  assert.equal(result.resolved_count, 1);
  assert.equal(result.inbox.items[0].resolution, "removed_revoked_device");
  assert.equal(result.inbox.items[0].resolved_at, 1300);
  assert.equal(
    loadIdentityDeviceTrustRecord(storage, alice.accountId, alice.accountId, bob.deviceId),
    null,
  );
  assert.equal(activeDeviceLifecycleContactWarnings(result.inbox).length, 0);
});

test("contact-warning action adapter accepts missing local trust but still resolves lost-device review", () => {
  const storage = new MemoryStorage();
  const item = recordLostWarning(storage);

  const result = applyDeviceLifecycleContactWarningAction(
    storage,
    alice.accountId,
    item,
    { confirmed: true, now: 1400 },
  );

  assert.equal(result.status, "resolved");
  if (result.status !== "resolved") return;
  assert.equal(result.trust_removal.status, "missing");
  assert.equal(result.inbox.items[0].resolution, "reviewed_lost_device");
});

test("contact-warning action adapter fails closed when local trust removal fails", () => {
  const storage = new FailingRemoveStorage();
  const item = recordRevokedWarning(storage);

  const result = applyDeviceLifecycleContactWarningAction(
    storage,
    alice.accountId,
    item,
    { confirmed: true, now: 1500 },
  );

  assert.equal(result.status, "blocked");
  if (result.status !== "blocked") return;
  assert.equal(result.reason, "trust_removal_failed");
  const inbox = loadDeviceLifecycleContactWarningInbox(storage, alice.accountId);
  assert.equal(activeDeviceLifecycleContactWarnings(inbox).length, 1);
  assert.equal(inbox.items[0].resolved_at, undefined);
});
