import {
  markDeviceLifecycleContactWarningSeen,
  resolveDeviceLifecycleContactWarningsForRemovedPeerDevice,
  resolveDeviceLifecycleContactWarningsForReviewedLostDevice,
  type DeviceLifecycleContactWarningInbox,
  type DeviceLifecycleContactWarningInboxItem,
  type DeviceLifecycleContactWarningResolution,
  type DeviceLifecycleContactWarningUpdateResult,
  type KeyValueStorage,
} from "./deviceLifecycleContactWarningInbox";
import {
  forgetIdentityDeviceTrustRecord,
  type ForgetIdentityDeviceTrustResult,
} from "./identityTrust";

type VerificationAction = "verify_new_device" | "reverify_account";
type TrustRemovalAction = "stop_using_revoked_device" | "review_lost_device";

export type DeviceLifecycleContactWarningActionPlan =
  | {
      kind: "open_verification";
      action: VerificationAction;
      account_id: string;
      target_device_id: string;
      requires_confirmation: false;
    }
  | {
      kind: "remove_local_trust";
      action: TrustRemovalAction;
      account_id: string;
      target_device_id: string;
      requires_confirmation: true;
      confirmation: "revoked_device" | "lost_device";
      resolution: Extract<DeviceLifecycleContactWarningResolution, "removed_revoked_device" | "reviewed_lost_device">;
    };

export type DeviceLifecycleContactWarningActionResult =
  | {
      status: "verification_required";
      plan: Extract<DeviceLifecycleContactWarningActionPlan, { kind: "open_verification" }>;
      seen: DeviceLifecycleContactWarningUpdateResult;
    }
  | {
      status: "confirmation_required";
      reason: "confirmation_missing";
      plan: Extract<DeviceLifecycleContactWarningActionPlan, { kind: "remove_local_trust" }>;
      seen: DeviceLifecycleContactWarningUpdateResult;
    }
  | {
      status: "resolved" | "unchanged";
      plan: Extract<DeviceLifecycleContactWarningActionPlan, { kind: "remove_local_trust" }>;
      trust_removal: Extract<ForgetIdentityDeviceTrustResult, { status: "removed" | "missing" }>;
      resolved_count: number;
      inbox: DeviceLifecycleContactWarningInbox;
    }
  | {
      status: "blocked";
      reason: "seen_update_failed" | "confirmation_missing" | "trust_removal_failed" | "resolution_failed";
      plan: DeviceLifecycleContactWarningActionPlan;
      seen?: DeviceLifecycleContactWarningUpdateResult;
      trust_removal?: ForgetIdentityDeviceTrustResult;
    };

export interface ApplyDeviceLifecycleContactWarningActionOptions {
  confirmed?: boolean;
  now?: number;
}

export function planDeviceLifecycleContactWarningAction(
  item: DeviceLifecycleContactWarningInboxItem,
): DeviceLifecycleContactWarningActionPlan {
  const accountId = item.account_id;
  const targetDeviceId = item.target_device_id;
  switch (item.ui.action) {
    case "verify_new_device":
      return {
        kind: "open_verification",
        action: "verify_new_device",
        account_id: accountId,
        target_device_id: targetDeviceId,
        requires_confirmation: false,
      };
    case "reverify_account":
      return {
        kind: "open_verification",
        action: "reverify_account",
        account_id: accountId,
        target_device_id: targetDeviceId,
        requires_confirmation: false,
      };
    case "stop_using_revoked_device":
      return {
        kind: "remove_local_trust",
        action: "stop_using_revoked_device",
        account_id: accountId,
        target_device_id: targetDeviceId,
        requires_confirmation: true,
        confirmation: "revoked_device",
        resolution: "removed_revoked_device",
      };
    case "review_lost_device":
      return {
        kind: "remove_local_trust",
        action: "review_lost_device",
        account_id: accountId,
        target_device_id: targetDeviceId,
        requires_confirmation: true,
        confirmation: "lost_device",
        resolution: "reviewed_lost_device",
      };
  }
}

function markSeenForAction(
  storage: KeyValueStorage,
  ownerAccountId: string,
  item: DeviceLifecycleContactWarningInboxItem,
  now?: number,
): DeviceLifecycleContactWarningUpdateResult {
  return markDeviceLifecycleContactWarningSeen(storage, ownerAccountId, {
    event_hash: item.event_hash,
    target_device_id: item.target_device_id,
    warning: item.warning.warning,
  }, now);
}

export function applyDeviceLifecycleContactWarningAction(
  storage: KeyValueStorage,
  ownerAccountId: string,
  item: DeviceLifecycleContactWarningInboxItem,
  options: ApplyDeviceLifecycleContactWarningActionOptions = {},
): DeviceLifecycleContactWarningActionResult {
  const plan = planDeviceLifecycleContactWarningAction(item);
  const seen = markSeenForAction(storage, ownerAccountId, item, options.now);
  if (seen.status === "invalid_selector" || seen.status === "storage_unavailable") {
    return { status: "blocked", reason: "seen_update_failed", plan, seen };
  }

  if (plan.kind === "open_verification") {
    return { status: "verification_required", plan, seen };
  }

  if (options.confirmed !== true) {
    return { status: "confirmation_required", reason: "confirmation_missing", plan, seen };
  }

  const trustRemoval = forgetIdentityDeviceTrustRecord(
    storage,
    ownerAccountId,
    plan.account_id,
    plan.target_device_id,
  );
  if (trustRemoval.status === "invalid" || trustRemoval.status === "storage_unavailable") {
    return {
      status: "blocked",
      reason: "trust_removal_failed",
      plan,
      seen,
      trust_removal: trustRemoval,
    };
  }

  const resolved = plan.action === "stop_using_revoked_device"
    ? resolveDeviceLifecycleContactWarningsForRemovedPeerDevice(
      storage,
      ownerAccountId,
      { account_id: plan.account_id, device_id: plan.target_device_id },
      options.now,
    )
    : resolveDeviceLifecycleContactWarningsForReviewedLostDevice(
      storage,
      ownerAccountId,
      { account_id: plan.account_id, device_id: plan.target_device_id },
      options.now,
    );

  if (resolved.status === "invalid_selector" || resolved.status === "storage_unavailable") {
    return {
      status: "blocked",
      reason: "resolution_failed",
      plan,
      seen,
      trust_removal: trustRemoval,
    };
  }

  return {
    status: resolved.status,
    plan,
    trust_removal: trustRemoval,
    resolved_count: resolved.resolved_count,
    inbox: resolved.inbox,
  };
}
