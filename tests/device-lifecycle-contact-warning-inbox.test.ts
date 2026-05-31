import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import {
  activeDeviceLifecycleContactWarnings,
  contactWarningInboxStorageKey,
  deviceLifecycleContactWarningInboxItemKey,
  evaluateDeviceLifecycleContactWarningPeerBlock,
  loadDeviceLifecycleContactWarningInbox,
  markDeviceLifecycleContactWarningSeen,
  recordDeviceLifecycleContactWarningResponse,
  resolveDeviceLifecycleContactWarningsForRemovedPeerDevice,
  resolveDeviceLifecycleContactWarningsForReviewedLostDevice,
  resolveDeviceLifecycleContactWarningsForReverifiedAccount,
  resolveDeviceLifecycleContactWarningsForVerifiedPeer,
  resolveDeviceLifecycleContactWarning,
  summarizeDeviceLifecycleContactWarningInbox,
  type KeyValueStorage,
} from "../mini-app/src/deviceLifecycleContactWarningInbox.ts";

const vectors = JSON.parse(
  readFileSync(new URL("./fixtures/protocol-vectors.v1.json", import.meta.url), "utf8"),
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

class FailingStorage extends MemoryStorage {
  setItem(): void {
    throw new Error("storage_failed");
  }
}

function activationSelector() {
  return {
    event_hash: contactWarningVectors.activationEventHash,
    target_device_id: bob.deviceId,
    warning: "new_device_linked" as const,
  };
}

test("contact-warning inbox records canonical activation warnings and exposes blocking summary", () => {
  const storage = new MemoryStorage();
  const result = recordDeviceLifecycleContactWarningResponse(
    storage,
    alice.accountId,
    contactWarningVectors.activationSuccessResponse,
    1000,
  );

  assert.equal(result.status, "recorded");
  if (result.status !== "recorded") return;
  assert.equal(result.item.account_id, alice.accountId);
  assert.equal(result.item.event_hash, contactWarningVectors.activationEventHash);
  assert.equal(result.item.warning.warning, "new_device_linked");
  assert.equal(result.item.ui.action, "verify_new_device");
  assert.equal(result.item.first_seen_at, 1000);
  assert.equal(result.item.last_seen_at, 1000);
  assert.equal(result.item.seen_at, undefined);
  assert.equal(result.item.resolved_at, undefined);
  assert.equal(
    deviceLifecycleContactWarningInboxItemKey(result.item),
    `${contactWarningVectors.activationEventHash}:${bob.deviceId}:new_device_linked`,
  );

  const key = contactWarningInboxStorageKey(alice.accountId);
  assert.notEqual(key, null);
  assert.equal(storage.getItem(key!)?.includes("telegram"), false);

  const inbox = loadDeviceLifecycleContactWarningInbox(storage, alice.accountId);
  assert.equal(inbox.items.length, 1);
  assert.deepEqual(summarizeDeviceLifecycleContactWarningInbox(inbox), {
    unresolved_count: 1,
    unseen_count: 1,
    highest_severity: "notice",
    blocks_new_device: true,
    blocks_revoked_device: false,
    blocks_account: false,
    requires_contact_reverification: false,
    requires_key_rotation_fanout: true,
  });
});

test("contact-warning inbox deduplicates repeated API responses without losing first seen time", () => {
  const storage = new MemoryStorage();
  assert.equal(
    recordDeviceLifecycleContactWarningResponse(
      storage,
      alice.accountId,
      contactWarningVectors.activationSuccessResponse,
      1000,
    ).status,
    "recorded",
  );

  const updated = recordDeviceLifecycleContactWarningResponse(
    storage,
    alice.accountId,
    contactWarningVectors.activationSuccessResponse,
    2000,
  );

  assert.equal(updated.status, "updated");
  if (updated.status !== "updated") return;
  assert.equal(updated.item.first_seen_at, 1000);
  assert.equal(updated.item.last_seen_at, 2000);
  assert.equal(updated.inbox.items.length, 1);
});

test("contact-warning inbox ignores replay and blocks malformed or mismatched success responses", () => {
  const storage = new MemoryStorage();

  assert.deepEqual(
    recordDeviceLifecycleContactWarningResponse(
      storage,
      alice.accountId,
      contactWarningVectors.replaySuccessResponse,
      1000,
    ),
    { status: "ignored", reason: "no_warning_required" },
  );

  assert.deepEqual(
    recordDeviceLifecycleContactWarningResponse(
      storage,
      alice.accountId,
      contactWarningVectors.activationMissingWarningResponse,
      1000,
    ),
    { status: "blocked", reason: "missing_contact_warning" },
  );

  assert.deepEqual(
    recordDeviceLifecycleContactWarningResponse(
      storage,
      alice.accountId,
      contactWarningVectors.activationMismatchedWarningResponse,
      1000,
    ),
    { status: "blocked", reason: "contact_warning_status_mismatch" },
  );

  assert.deepEqual(
    recordDeviceLifecycleContactWarningResponse(
      storage,
      "acct_other",
      contactWarningVectors.activationSuccessResponse,
      1000,
    ),
    { status: "blocked", reason: "account_mismatch" },
  );

  assert.equal(loadDeviceLifecycleContactWarningInbox(storage, alice.accountId).items.length, 0);
});

test("contact-warning inbox seen state never clears blocking until matching resolution", () => {
  const storage = new MemoryStorage();
  recordDeviceLifecycleContactWarningResponse(
    storage,
    alice.accountId,
    contactWarningVectors.activationSuccessResponse,
    1000,
  );

  const seen = markDeviceLifecycleContactWarningSeen(
    storage,
    alice.accountId,
    activationSelector(),
    1100,
  );
  assert.equal(seen.status, "updated");
  if (seen.status !== "updated") return;
  assert.equal(seen.item.seen_at, 1100);
  assert.equal(seen.item.resolved_at, undefined);

  const afterSeen = loadDeviceLifecycleContactWarningInbox(storage, alice.accountId);
  assert.deepEqual(summarizeDeviceLifecycleContactWarningInbox(afterSeen), {
    unresolved_count: 1,
    unseen_count: 0,
    highest_severity: "notice",
    blocks_new_device: true,
    blocks_revoked_device: false,
    blocks_account: false,
    requires_contact_reverification: false,
    requires_key_rotation_fanout: true,
  });

  assert.deepEqual(
    resolveDeviceLifecycleContactWarning(
      storage,
      alice.accountId,
      activationSelector(),
      "removed_revoked_device",
      1200,
    ),
    { status: "invalid_resolution" },
  );

  const resolved = resolveDeviceLifecycleContactWarning(
    storage,
    alice.accountId,
    activationSelector(),
    "verified_new_device",
    1300,
  );
  assert.equal(resolved.status, "updated");
  if (resolved.status !== "updated") return;
  assert.equal(resolved.item.seen_at, 1100);
  assert.equal(resolved.item.resolved_at, 1300);
  assert.equal(resolved.item.resolution, "verified_new_device");
  assert.deepEqual(summarizeDeviceLifecycleContactWarningInbox(resolved.inbox), {
    unresolved_count: 0,
    unseen_count: 0,
    highest_severity: null,
    blocks_new_device: false,
    blocks_revoked_device: false,
    blocks_account: false,
    requires_contact_reverification: false,
    requires_key_rotation_fanout: false,
  });
});

test("contact-warning inbox blocks sends only to affected active peer devices", () => {
  const storage = new MemoryStorage();
  recordDeviceLifecycleContactWarningResponse(
    storage,
    alice.accountId,
    contactWarningVectors.activationSuccessResponse,
    1000,
  );
  const inbox = loadDeviceLifecycleContactWarningInbox(storage, alice.accountId);
  const active = activeDeviceLifecycleContactWarnings(inbox);

  const blocked = evaluateDeviceLifecycleContactWarningPeerBlock(active, {
    account_id: alice.accountId,
    device_id: bob.deviceId,
  });
  assert.equal(blocked.blocked, true);
  if (blocked.blocked) {
    assert.equal(blocked.reason, "new_device_unverified");
    assert.equal(blocked.item.warning.warning, "new_device_linked");
  }

  assert.deepEqual(evaluateDeviceLifecycleContactWarningPeerBlock(active, {
    account_id: alice.accountId,
    device_id: "dev_other",
  }), { blocked: false });
  assert.deepEqual(evaluateDeviceLifecycleContactWarningPeerBlock(active, {
    account_id: "acct_other",
    device_id: bob.deviceId,
  }), { blocked: false });

  const resolved = resolveDeviceLifecycleContactWarning(
    storage,
    alice.accountId,
    activationSelector(),
    "verified_new_device",
    1300,
  );
  assert.equal(resolved.status, "updated");
  if (resolved.status !== "updated") return;
  assert.deepEqual(evaluateDeviceLifecycleContactWarningPeerBlock(resolved.inbox.items, {
    account_id: alice.accountId,
    device_id: bob.deviceId,
  }), { blocked: false });
});

test("contact-warning inbox resolves matching verification actions only", () => {
  const storage = new MemoryStorage();
  recordDeviceLifecycleContactWarningResponse(
    storage,
    alice.accountId,
    contactWarningVectors.activationSuccessResponse,
    1000,
  );

  assert.deepEqual(resolveDeviceLifecycleContactWarningsForVerifiedPeer(
    storage,
    alice.accountId,
    { account_id: alice.accountId, device_id: "dev_other" },
    1100,
  ).status, "unchanged");

  const resolved = resolveDeviceLifecycleContactWarningsForVerifiedPeer(
    storage,
    alice.accountId,
    { account_id: alice.accountId, device_id: bob.deviceId },
    1200,
  );
  assert.equal(resolved.status, "resolved");
  assert.equal(resolved.resolved_count, 1);
  if (resolved.status !== "resolved") return;
  assert.equal(resolved.inbox.items[0].resolved_at, 1200);
  assert.equal(resolved.inbox.items[0].resolution, "verified_new_device");
  assert.equal(activeDeviceLifecycleContactWarnings(resolved.inbox).length, 0);

  assert.deepEqual(resolveDeviceLifecycleContactWarningsForReverifiedAccount(
    storage,
    alice.accountId,
    alice.accountId,
    1300,
  ).status, "unchanged");
});

test("contact-warning inbox resolves revoked and lost device reviews only for matching device", () => {
  const storage = new MemoryStorage();
  const lostResponse = {
    ...contactWarningVectors.revocationSuccessResponse,
    event_hash: "8d94f5fbcf844fb47d1f18c03821c7088f33ab2376b5a58dd46e326c1b9d0a39",
    contact_warning: contactWarningVectors.lostDeviceWarning,
  };
  recordDeviceLifecycleContactWarningResponse(
    storage,
    alice.accountId,
    contactWarningVectors.revocationSuccessResponse,
    1000,
  );
  recordDeviceLifecycleContactWarningResponse(
    storage,
    alice.accountId,
    lostResponse,
    1100,
  );
  assert.equal(activeDeviceLifecycleContactWarnings(
    loadDeviceLifecycleContactWarningInbox(storage, alice.accountId),
  ).length, 2);

  assert.equal(resolveDeviceLifecycleContactWarningsForRemovedPeerDevice(
    storage,
    alice.accountId,
    { account_id: alice.accountId, device_id: "dev_other" },
    1200,
  ).status, "unchanged");

  const removed = resolveDeviceLifecycleContactWarningsForRemovedPeerDevice(
    storage,
    alice.accountId,
    { account_id: alice.accountId, device_id: bob.deviceId },
    1300,
  );
  assert.equal(removed.status, "resolved");
  assert.equal(removed.resolved_count, 1);
  assert.equal(activeDeviceLifecycleContactWarnings(
    loadDeviceLifecycleContactWarningInbox(storage, alice.accountId),
  ).length, 1);

  const reviewed = resolveDeviceLifecycleContactWarningsForReviewedLostDevice(
    storage,
    alice.accountId,
    { account_id: alice.accountId, device_id: bob.deviceId },
    1400,
  );
  assert.equal(reviewed.status, "resolved");
  assert.equal(reviewed.resolved_count, 1);
  if (reviewed.status !== "resolved") return;
  assert.equal(activeDeviceLifecycleContactWarnings(reviewed.inbox).length, 0);
  assert.deepEqual(
    reviewed.inbox.items.map(item => item.resolution).sort(),
    ["removed_revoked_device", "reviewed_lost_device"],
  );
});

test("contact-warning inbox preserves and resolves account re-verification warnings when present", () => {
  const storage = new MemoryStorage();
  const key = contactWarningInboxStorageKey(alice.accountId)!;
  storage.setItem(key, JSON.stringify({
    v: 1,
    account_id: alice.accountId,
    items: [
      {
        v: 1,
        account_id: alice.accountId,
        event_hash: "3f390c8fc847b2313bb0b71c1f09a866e5a732fb847b474bb09d6fd071d814fb",
        target_device_id: bob.deviceId,
        api_status: "device_revoked",
        warning: contactWarningVectors.accountResetRequiredWarning,
        first_seen_at: 1000,
        last_seen_at: 1000,
      },
    ],
  }));

  const before = loadDeviceLifecycleContactWarningInbox(storage, alice.accountId);
  assert.equal(activeDeviceLifecycleContactWarnings(before).length, 1);
  assert.equal(before.items[0].ui.action, "reverify_account");
  assert.equal(summarizeDeviceLifecycleContactWarningInbox(before).blocks_account, true);

  assert.equal(resolveDeviceLifecycleContactWarningsForReverifiedAccount(
    storage,
    alice.accountId,
    "acct_other",
    1100,
  ).status, "unchanged");

  const resolved = resolveDeviceLifecycleContactWarningsForReverifiedAccount(
    storage,
    alice.accountId,
    alice.accountId,
    1200,
  );
  assert.equal(resolved.status, "resolved");
  assert.equal(resolved.resolved_count, 1);
  if (resolved.status !== "resolved") return;
  assert.equal(activeDeviceLifecycleContactWarnings(resolved.inbox).length, 0);
  assert.equal(resolved.inbox.items[0].resolved_at, 1200);
  assert.equal(resolved.inbox.items[0].resolution, "reverified_account");
});

test("contact-warning inbox sorts active warnings by severity and prunes corrupt storage", () => {
  const storage = new MemoryStorage();
  const key = contactWarningInboxStorageKey(alice.accountId)!;
  storage.setItem(key, "{bad-json");
  assert.equal(loadDeviceLifecycleContactWarningInbox(storage, alice.accountId).items.length, 0);

  const lostResponse = {
    ...contactWarningVectors.revocationSuccessResponse,
    contact_warning: contactWarningVectors.lostDeviceWarning,
  };
  recordDeviceLifecycleContactWarningResponse(
    storage,
    alice.accountId,
    contactWarningVectors.activationSuccessResponse,
    1000,
  );
  recordDeviceLifecycleContactWarningResponse(
    storage,
    alice.accountId,
    lostResponse,
    2000,
  );

  const inbox = loadDeviceLifecycleContactWarningInbox(storage, alice.accountId);
  const active = activeDeviceLifecycleContactWarnings(inbox);
  assert.equal(active.length, 2);
  assert.equal(active[0].warning.warning, "device_lost");
  assert.equal(active[0].ui.action, "review_lost_device");
  assert.deepEqual(summarizeDeviceLifecycleContactWarningInbox(inbox), {
    unresolved_count: 2,
    unseen_count: 2,
    highest_severity: "critical",
    blocks_new_device: true,
    blocks_revoked_device: true,
    blocks_account: false,
    requires_contact_reverification: false,
    requires_key_rotation_fanout: true,
  });
});

test("contact-warning inbox fails closed when local storage cannot persist", () => {
  const result = recordDeviceLifecycleContactWarningResponse(
    new FailingStorage(),
    alice.accountId,
    contactWarningVectors.activationSuccessResponse,
    1000,
  );

  assert.deepEqual(result, { status: "blocked", reason: "storage_unavailable" });
});
