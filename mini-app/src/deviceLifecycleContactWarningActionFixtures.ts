import {
  applyDeviceLifecycleContactWarningAction,
  planDeviceLifecycleContactWarningAction,
  type DeviceLifecycleContactWarningActionPlan,
  type DeviceLifecycleContactWarningActionResult,
} from "./deviceLifecycleContactWarningActions";
import {
  activeDeviceLifecycleContactWarnings,
  contactWarningInboxStorageKey,
  loadDeviceLifecycleContactWarningInbox,
  recordDeviceLifecycleContactWarningResponse,
  type DeviceLifecycleContactWarningInboxItem,
  type KeyValueStorage,
} from "./deviceLifecycleContactWarningInbox";
import {
  deviceLifecycleContactWarningUiModel,
  type DeviceLifecycleContactWarning,
} from "./deviceLifecycleContactWarning";
import { identityDeviceTrustStorageKey } from "./identityTrust";

const ACCOUNT_ID = "acct_alice_vector";
const TARGET_DEVICE_ID = "dev_bob_laptop";
const ACTIVATION_EVENT_HASH = "0f85c48171134c860a377d696eac38a085c82de38621fb3b4104c188a5dc6d53";
const REVOCATION_EVENT_HASH = "91a2ffbb69ded01e2765117c146d0ab288650cf070782540fcb6cc5bb0f5a346";
const LOST_EVENT_HASH = "937c8fda36d042fd2aa8fe8f74be6c2829f79941dd462516652d777041ab2839";
const ACCOUNT_REVERIFY_EVENT_HASH = "3f390c8fc847b2313bb0b71c1f09a866e5a732fb847b474bb09d6fd071d814fb";

class MemoryStorage implements KeyValueStorage {
  private readonly values = new Map<string, string>();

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

function newDeviceWarning(): DeviceLifecycleContactWarning {
  return {
    status: "visible_warning",
    warning: "new_device_linked",
    severity: "notice",
    account_id: ACCOUNT_ID,
    device_id: TARGET_DEVICE_ID,
    trust_action: "require_new_device_verification",
    send_action: "block_new_device_until_verified",
    requires_contact_notice: true,
    requires_contact_reverification: false,
    requires_key_rotation_fanout: true,
    accepted_lifecycle_mutation: true,
    may_silently_update_trust: false,
  };
}

function revokedDeviceWarning(): DeviceLifecycleContactWarning {
  return {
    status: "visible_warning",
    warning: "device_revoked",
    severity: "warning",
    account_id: ACCOUNT_ID,
    device_id: TARGET_DEVICE_ID,
    revoke_reason: "user_removed",
    trust_action: "remove_device_trust",
    send_action: "block_revoked_device",
    requires_contact_notice: true,
    requires_contact_reverification: false,
    requires_key_rotation_fanout: true,
    accepted_lifecycle_mutation: true,
    may_silently_update_trust: false,
  };
}

function lostDeviceWarning(): DeviceLifecycleContactWarning {
  return {
    ...revokedDeviceWarning(),
    warning: "device_lost",
    severity: "critical",
    revoke_reason: "lost",
  };
}

function accountReverifyWarning(): DeviceLifecycleContactWarning {
  return {
    status: "visible_warning",
    warning: "account_reset_required",
    severity: "critical",
    account_id: ACCOUNT_ID,
    device_id: TARGET_DEVICE_ID,
    trust_action: "force_account_reverification",
    send_action: "block_account_until_reverified",
    requires_contact_notice: true,
    requires_contact_reverification: true,
    requires_key_rotation_fanout: false,
    accepted_lifecycle_mutation: false,
    may_silently_update_trust: false,
  };
}

function activationResponse() {
  return {
    ok: true,
    status: "device_activated",
    event_hash: ACTIVATION_EVENT_HASH,
    target_device_id: TARGET_DEVICE_ID,
    key_rotation: {
      required: true,
      reason: "device_linked",
      account_id: ACCOUNT_ID,
      device_id: TARGET_DEVICE_ID,
    },
    contact_warning: newDeviceWarning(),
  };
}

function revokeResponse(eventHash = REVOCATION_EVENT_HASH, warning: DeviceLifecycleContactWarning = revokedDeviceWarning()) {
  return {
    ok: true,
    status: "device_revoked",
    event_hash: eventHash,
    target_device_id: TARGET_DEVICE_ID,
    key_rotation: {
      required: true,
      reason: "device_revoked",
      account_id: ACCOUNT_ID,
      device_id: TARGET_DEVICE_ID,
    },
    contact_warning: warning,
  };
}

function recordItem(
  response: unknown,
  now: number,
): { storage: MemoryStorage; item: DeviceLifecycleContactWarningInboxItem } {
  const storage = new MemoryStorage();
  const result = recordDeviceLifecycleContactWarningResponse(storage, ACCOUNT_ID, response, now);
  if (result.status !== "recorded") {
    throw new Error("contact warning action fixture record failed");
  }
  return { storage, item: result.item };
}

function accountReverifyItem(now: number): DeviceLifecycleContactWarningInboxItem {
  const warning = accountReverifyWarning();
  return {
    v: 1,
    account_id: ACCOUNT_ID,
    event_hash: ACCOUNT_REVERIFY_EVENT_HASH,
    target_device_id: TARGET_DEVICE_ID,
    api_status: "device_revoked",
    warning,
    ui: deviceLifecycleContactWarningUiModel(warning),
    first_seen_at: now,
    last_seen_at: now,
  };
}

function seedTrust(storage: KeyValueStorage): void {
  const key = identityDeviceTrustStorageKey(ACCOUNT_ID, ACCOUNT_ID, TARGET_DEVICE_ID);
  if (!key) throw new Error("contact warning action fixture trust key failed");
  storage.setItem(key, "fixture-trust-record");
}

function trustExists(storage: KeyValueStorage): boolean {
  const key = identityDeviceTrustStorageKey(ACCOUNT_ID, ACCOUNT_ID, TARGET_DEVICE_ID);
  return !!key && storage.getItem(key) !== null;
}

function activeCount(storage: KeyValueStorage): number {
  return activeDeviceLifecycleContactWarnings(
    loadDeviceLifecycleContactWarningInbox(storage, ACCOUNT_ID),
  ).length;
}

function persistAccountReverifyItem(storage: KeyValueStorage, item: DeviceLifecycleContactWarningInboxItem): void {
  const key = contactWarningInboxStorageKey(ACCOUNT_ID);
  if (!key) throw new Error("contact warning action fixture inbox key failed");
  storage.setItem(key, JSON.stringify({
    v: 1,
    account_id: ACCOUNT_ID,
    items: [item],
  }));
}

function summarizeResult(
  result: DeviceLifecycleContactWarningActionResult,
  storage: KeyValueStorage,
): Record<string, unknown> {
  const base: Record<string, unknown> = {
    status: result.status,
    trust_exists_after: trustExists(storage),
    active_warnings_after: activeCount(storage),
  };
  if ("reason" in result) base.reason = result.reason;
  if ("trust_removal" in result) base.trust_removal = result.trust_removal.status;
  if ("resolved_count" in result) base.resolved_count = result.resolved_count;
  if ("inbox" in result) {
    const firstItem = result.inbox.items[0];
    base.first_item_resolution = firstItem?.resolution ?? null;
    base.first_item_resolved_at = firstItem?.resolved_at ?? null;
  }
  return base;
}

function actionPlanFixture(
  name: string,
  item: DeviceLifecycleContactWarningInboxItem,
): { name: string; plan: DeviceLifecycleContactWarningActionPlan } {
  return {
    name,
    plan: planDeviceLifecycleContactWarningAction(item),
  };
}

export function createDeviceLifecycleContactWarningActionFixtureSet() {
  const activation = recordItem(activationResponse(), 1000);
  const revoked = recordItem(revokeResponse(), 1000);
  const lost = recordItem(revokeResponse(LOST_EVENT_HASH, lostDeviceWarning()), 1000);
  const accountReverify = accountReverifyItem(1000);

  const verifySeen = recordItem(activationResponse(), 1000);
  const verifyResult = applyDeviceLifecycleContactWarningAction(
    verifySeen.storage,
    ACCOUNT_ID,
    verifySeen.item,
    { now: 1200 },
  );

  const reverifyStorage = new MemoryStorage();
  persistAccountReverifyItem(reverifyStorage, accountReverify);
  const reverifyResult = applyDeviceLifecycleContactWarningAction(
    reverifyStorage,
    ACCOUNT_ID,
    accountReverify,
    { now: 1250 },
  );

  const revokedNeedsConfirmation = recordItem(revokeResponse(), 1000);
  seedTrust(revokedNeedsConfirmation.storage);
  const confirmationResult = applyDeviceLifecycleContactWarningAction(
    revokedNeedsConfirmation.storage,
    ACCOUNT_ID,
    revokedNeedsConfirmation.item,
    { now: 1300 },
  );

  const revokedConfirmed = recordItem(revokeResponse(), 1000);
  seedTrust(revokedConfirmed.storage);
  const revokedResolved = applyDeviceLifecycleContactWarningAction(
    revokedConfirmed.storage,
    ACCOUNT_ID,
    revokedConfirmed.item,
    { confirmed: true, now: 1400 },
  );

  const lostConfirmed = recordItem(revokeResponse(LOST_EVENT_HASH, lostDeviceWarning()), 1000);
  const lostResolved = applyDeviceLifecycleContactWarningAction(
    lostConfirmed.storage,
    ACCOUNT_ID,
    lostConfirmed.item,
    { confirmed: true, now: 1500 },
  );

  const failingStorage = new FailingRemoveStorage();
  const failedRecord = recordDeviceLifecycleContactWarningResponse(
    failingStorage,
    ACCOUNT_ID,
    revokeResponse(),
    1000,
  );
  if (failedRecord.status !== "recorded") {
    throw new Error("contact warning action fixture failure record failed");
  }
  seedTrust(failingStorage);
  const failedResult = applyDeviceLifecycleContactWarningAction(
    failingStorage,
    ACCOUNT_ID,
    failedRecord.item,
    { confirmed: true, now: 1600 },
  );

  return {
    fixture_version: 1,
    contract: "device_lifecycle_contact_warning_actions",
    account_id: ACCOUNT_ID,
    target_device_id: TARGET_DEVICE_ID,
    required_action_statuses: [
      "verification_required",
      "confirmation_required",
      "resolved",
      "unchanged",
      "blocked",
    ],
    action_plans: [
      actionPlanFixture("verify_new_device", activation.item),
      actionPlanFixture("stop_using_revoked_device", revoked.item),
      actionPlanFixture("review_lost_device", lost.item),
      actionPlanFixture("reverify_account", accountReverify),
    ],
    scenario_traces: [
      {
        name: "verify_new_device_seen_only",
        result: summarizeResult(verifyResult, verifySeen.storage),
      },
      {
        name: "reverify_account_seen_only",
        result: summarizeResult(reverifyResult, reverifyStorage),
      },
      {
        name: "revoked_device_requires_confirmation",
        result: summarizeResult(confirmationResult, revokedNeedsConfirmation.storage),
      },
      {
        name: "revoked_device_confirmed_removes_trust",
        result: summarizeResult(revokedResolved, revokedConfirmed.storage),
      },
      {
        name: "lost_device_confirmed_missing_trust_resolves",
        result: summarizeResult(lostResolved, lostConfirmed.storage),
      },
      {
        name: "revoked_device_storage_failure_blocks",
        result: summarizeResult(failedResult, failingStorage),
      },
    ],
  };
}
