import type { DeviceRevokeReason } from "./deviceLifecycleEventValidation.js";
import type { DeviceLifecycleStateDecision } from "./deviceLifecycleStateMachine.js";
import { IDENTITY_SAFE_ID_PATTERN } from "./identityDeviceValidation.js";

export type DeviceLifecycleContactWarningInput =
  | {
      kind: "device_linked";
      account_id: string;
      device_id: string;
    }
  | {
      kind: "device_revoked";
      account_id: string;
      device_id: string;
      revoke_reason: DeviceRevokeReason;
    }
  | {
      kind: "account_reset";
      account_id: string;
    }
  | {
      kind: "account_reset_required";
      account_id: string;
      device_id?: string;
    };

export type DeviceLifecycleContactWarningKind =
  | "new_device_linked"
  | "device_revoked"
  | "device_lost"
  | "account_reset"
  | "account_reset_required";

export type DeviceLifecycleContactWarningSeverity = "notice" | "warning" | "critical";

export type DeviceLifecycleContactTrustAction =
  | "preserve_account_trust"
  | "require_new_device_verification"
  | "remove_device_trust"
  | "force_account_reverification";

export type DeviceLifecycleContactSendAction =
  | "allow_existing_verified_devices"
  | "block_new_device_until_verified"
  | "block_revoked_device"
  | "block_account_until_reverified";

export type DeviceLifecycleContactWarningPlan =
  | { status: "invalid" }
  | {
      status: "visible_warning";
      warning: DeviceLifecycleContactWarningKind;
      severity: DeviceLifecycleContactWarningSeverity;
      account_id: string;
      device_id?: string;
      revoke_reason?: DeviceRevokeReason;
      trust_action: DeviceLifecycleContactTrustAction;
      send_action: DeviceLifecycleContactSendAction;
      requires_contact_notice: true;
      requires_contact_reverification: boolean;
      requires_key_rotation_fanout: boolean;
      accepted_lifecycle_mutation: boolean;
      may_silently_update_trust: false;
    };

export interface DeviceLifecycleContactWarningStateContext {
  account_id?: string;
}

function safeId(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const normalized = value.trim();
  return IDENTITY_SAFE_ID_PATTERN.test(normalized) ? normalized : null;
}

function visibleWarning(params: Omit<
  Extract<DeviceLifecycleContactWarningPlan, { status: "visible_warning" }>,
  "status" | "requires_contact_notice" | "may_silently_update_trust"
>): DeviceLifecycleContactWarningPlan {
  return {
    status: "visible_warning",
    requires_contact_notice: true,
    may_silently_update_trust: false,
    ...params,
  };
}

export function evaluateDeviceLifecycleContactWarning(
  input: DeviceLifecycleContactWarningInput,
): DeviceLifecycleContactWarningPlan {
  const accountId = safeId(input.account_id);
  if (!accountId) return { status: "invalid" };

  if (input.kind === "device_linked") {
    const deviceId = safeId(input.device_id);
    if (!deviceId) return { status: "invalid" };
    return visibleWarning({
      warning: "new_device_linked",
      severity: "notice",
      account_id: accountId,
      device_id: deviceId,
      trust_action: "require_new_device_verification",
      send_action: "block_new_device_until_verified",
      requires_contact_reverification: false,
      requires_key_rotation_fanout: true,
      accepted_lifecycle_mutation: true,
    });
  }

  if (input.kind === "device_revoked") {
    const deviceId = safeId(input.device_id);
    if (!deviceId) return { status: "invalid" };
    const lost = input.revoke_reason === "lost";
    return visibleWarning({
      warning: lost ? "device_lost" : "device_revoked",
      severity: lost ? "critical" : "warning",
      account_id: accountId,
      device_id: deviceId,
      revoke_reason: input.revoke_reason,
      trust_action: "remove_device_trust",
      send_action: "block_revoked_device",
      requires_contact_reverification: false,
      requires_key_rotation_fanout: true,
      accepted_lifecycle_mutation: true,
    });
  }

  if (input.kind === "account_reset") {
    return visibleWarning({
      warning: "account_reset",
      severity: "critical",
      account_id: accountId,
      trust_action: "force_account_reverification",
      send_action: "block_account_until_reverified",
      requires_contact_reverification: true,
      requires_key_rotation_fanout: true,
      accepted_lifecycle_mutation: true,
    });
  }

  if (input.kind === "account_reset_required") {
    const deviceId = input.device_id === undefined ? undefined : safeId(input.device_id);
    if (input.device_id !== undefined && !deviceId) return { status: "invalid" };
    return visibleWarning({
      warning: "account_reset_required",
      severity: "critical",
      account_id: accountId,
      ...(deviceId ? { device_id: deviceId } : {}),
      trust_action: "force_account_reverification",
      send_action: "block_account_until_reverified",
      requires_contact_reverification: true,
      requires_key_rotation_fanout: false,
      accepted_lifecycle_mutation: false,
    });
  }

  return { status: "invalid" };
}

export function deviceLifecycleContactWarningFromStateDecision(
  decision: DeviceLifecycleStateDecision,
  context: DeviceLifecycleContactWarningStateContext = {},
): DeviceLifecycleContactWarningPlan | null {
  if (decision.status === "activate_device") {
    return evaluateDeviceLifecycleContactWarning({
      kind: "device_linked",
      account_id: decision.activation.account_id,
      device_id: decision.activation.device_id,
    });
  }

  if (decision.status === "revoke_device") {
    return evaluateDeviceLifecycleContactWarning({
      kind: "device_revoked",
      account_id: decision.revocation.account_id,
      device_id: decision.revocation.device_id,
      revoke_reason: decision.revocation.reason,
    });
  }

  if (decision.status === "account_identity_key_mismatch") {
    const accountId = safeId(context.account_id);
    if (!accountId) return { status: "invalid" };
    return evaluateDeviceLifecycleContactWarning({
      kind: "account_reset_required",
      account_id: accountId,
      device_id: decision.target_device_id,
    });
  }

  return null;
}
