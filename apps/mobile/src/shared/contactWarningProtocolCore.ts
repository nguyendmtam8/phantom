// Inlined from src/services/identityDeviceValidation.ts to keep this native-clean.
const IDENTITY_SAFE_ID_PATTERN = /^[A-Za-z0-9_-]{1,128}$/;

export const SHARED_CONTACT_WARNING_PROTOCOL_CORE_VERSION = 1;

export type SharedDeviceLifecycleApiAcceptedStatus =
  | "device_activated"
  | "device_revoked"
  | "replay";

export type SharedDeviceLifecycleContactWarningKind =
  | "new_device_linked"
  | "device_revoked"
  | "device_lost"
  | "account_reset"
  | "account_reset_required";

export type SharedDeviceLifecycleContactWarningSeverity =
  | "notice"
  | "warning"
  | "critical";

export type SharedDeviceLifecycleContactTrustAction =
  | "preserve_account_trust"
  | "require_new_device_verification"
  | "remove_device_trust"
  | "force_account_reverification";

export type SharedDeviceLifecycleContactSendAction =
  | "allow_existing_verified_devices"
  | "block_new_device_until_verified"
  | "block_revoked_device"
  | "block_account_until_reverified";

export type SharedDeviceLifecycleContactRevokeReason =
  | "user_removed"
  | "lost"
  | "replaced";

export interface SharedDeviceLifecycleContactWarning {
  status: "visible_warning";
  warning: SharedDeviceLifecycleContactWarningKind;
  severity: SharedDeviceLifecycleContactWarningSeverity;
  account_id: string;
  device_id?: string;
  revoke_reason?: SharedDeviceLifecycleContactRevokeReason;
  trust_action: SharedDeviceLifecycleContactTrustAction;
  send_action: SharedDeviceLifecycleContactSendAction;
  requires_contact_notice: true;
  requires_contact_reverification: boolean;
  requires_key_rotation_fanout: boolean;
  accepted_lifecycle_mutation: boolean;
  may_silently_update_trust: false;
}

export interface SharedDeviceLifecycleContactWarningUiModel {
  surface: "banner";
  severity: SharedDeviceLifecycleContactWarningSeverity;
  action:
    | "verify_new_device"
    | "stop_using_revoked_device"
    | "review_lost_device"
    | "reverify_account";
  trust_action: SharedDeviceLifecycleContactTrustAction;
  send_action: SharedDeviceLifecycleContactSendAction;
  blocks_new_device: boolean;
  blocks_revoked_device: boolean;
  blocks_account: boolean;
  requires_contact_reverification: boolean;
  requires_key_rotation_fanout: boolean;
  may_silently_update_trust: false;
}

export type SharedDeviceLifecycleContactWarningConsumption =
  | {
      status: "must_surface";
      api_status: Exclude<SharedDeviceLifecycleApiAcceptedStatus, "replay">;
      warning: SharedDeviceLifecycleContactWarning;
      ui: SharedDeviceLifecycleContactWarningUiModel;
    }
  | {
      status: "no_warning_required";
      api_status: "replay";
    }
  | {
      status: "blocked";
      reason:
        | "invalid_response"
        | "missing_contact_warning"
        | "invalid_contact_warning"
        | "unexpected_contact_warning"
        | "contact_warning_status_mismatch";
    };

const EVENT_HASH_RE = /^[0-9a-f]{64}$/;
const WARNING_FIELDS = new Set([
  "status",
  "warning",
  "severity",
  "account_id",
  "device_id",
  "revoke_reason",
  "trust_action",
  "send_action",
  "requires_contact_notice",
  "requires_contact_reverification",
  "requires_key_rotation_fanout",
  "accepted_lifecycle_mutation",
  "may_silently_update_trust",
]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

function safeId(value: unknown): string | null {
  return typeof value === "string" && IDENTITY_SAFE_ID_PATTERN.test(value) ? value : null;
}

function isWarningKind(value: unknown): value is SharedDeviceLifecycleContactWarningKind {
  return (
    value === "new_device_linked"
    || value === "device_revoked"
    || value === "device_lost"
    || value === "account_reset"
    || value === "account_reset_required"
  );
}

function isSeverity(value: unknown): value is SharedDeviceLifecycleContactWarningSeverity {
  return value === "notice" || value === "warning" || value === "critical";
}

function isTrustAction(value: unknown): value is SharedDeviceLifecycleContactTrustAction {
  return (
    value === "preserve_account_trust"
    || value === "require_new_device_verification"
    || value === "remove_device_trust"
    || value === "force_account_reverification"
  );
}

function isSendAction(value: unknown): value is SharedDeviceLifecycleContactSendAction {
  return (
    value === "allow_existing_verified_devices"
    || value === "block_new_device_until_verified"
    || value === "block_revoked_device"
    || value === "block_account_until_reverified"
  );
}

function isRevokeReason(value: unknown): value is SharedDeviceLifecycleContactRevokeReason {
  return value === "user_removed" || value === "lost" || value === "replaced";
}

function contactWarningShapeMatchesSemantics(
  warning: SharedDeviceLifecycleContactWarning,
): boolean {
  if (warning.warning === "new_device_linked") {
    return (
      !!warning.device_id
      && warning.severity === "notice"
      && warning.trust_action === "require_new_device_verification"
      && warning.send_action === "block_new_device_until_verified"
      && warning.requires_contact_reverification === false
      && warning.requires_key_rotation_fanout === true
      && warning.accepted_lifecycle_mutation === true
      && warning.revoke_reason === undefined
    );
  }

  if (warning.warning === "device_revoked" || warning.warning === "device_lost") {
    return (
      !!warning.device_id
      && warning.severity === (warning.warning === "device_lost" ? "critical" : "warning")
      && warning.trust_action === "remove_device_trust"
      && warning.send_action === "block_revoked_device"
      && warning.requires_contact_reverification === false
      && warning.requires_key_rotation_fanout === true
      && warning.accepted_lifecycle_mutation === true
      && (warning.warning === "device_lost"
        ? warning.revoke_reason === "lost"
        : warning.revoke_reason === "user_removed" || warning.revoke_reason === "replaced")
    );
  }

  if (warning.warning === "account_reset") {
    return (
      warning.device_id === undefined
      && warning.revoke_reason === undefined
      && warning.severity === "critical"
      && warning.trust_action === "force_account_reverification"
      && warning.send_action === "block_account_until_reverified"
      && warning.requires_contact_reverification === true
      && warning.requires_key_rotation_fanout === true
      && warning.accepted_lifecycle_mutation === true
    );
  }

  return (
    warning.warning === "account_reset_required"
    && warning.revoke_reason === undefined
    && warning.severity === "critical"
    && warning.trust_action === "force_account_reverification"
    && warning.send_action === "block_account_until_reverified"
    && warning.requires_contact_reverification === true
    && warning.requires_key_rotation_fanout === false
    && warning.accepted_lifecycle_mutation === false
  );
}

export function normalizeSharedDeviceLifecycleContactWarning(
  value: unknown,
): SharedDeviceLifecycleContactWarning | null {
  if (!isRecord(value)) return null;
  if (Object.keys(value).some((key) => !WARNING_FIELDS.has(key))) return null;
  if (value.status !== "visible_warning") return null;
  if (!isWarningKind(value.warning)) return null;
  if (!isSeverity(value.severity)) return null;
  const accountId = safeId(value.account_id);
  if (!accountId) return null;
  const deviceId = value.device_id === undefined ? undefined : safeId(value.device_id);
  if (value.device_id !== undefined && !deviceId) return null;
  if (value.revoke_reason !== undefined && !isRevokeReason(value.revoke_reason)) return null;
  if (!isTrustAction(value.trust_action)) return null;
  if (!isSendAction(value.send_action)) return null;
  if (value.requires_contact_notice !== true) return null;
  if (typeof value.requires_contact_reverification !== "boolean") return null;
  if (typeof value.requires_key_rotation_fanout !== "boolean") return null;
  if (typeof value.accepted_lifecycle_mutation !== "boolean") return null;
  if (value.may_silently_update_trust !== false) return null;

  const warning: SharedDeviceLifecycleContactWarning = {
    status: "visible_warning",
    warning: value.warning,
    severity: value.severity,
    account_id: accountId,
    ...(deviceId ? { device_id: deviceId } : {}),
    ...(value.revoke_reason ? { revoke_reason: value.revoke_reason as SharedDeviceLifecycleContactRevokeReason } : {}),
    trust_action: value.trust_action,
    send_action: value.send_action,
    requires_contact_notice: true,
    requires_contact_reverification: value.requires_contact_reverification,
    requires_key_rotation_fanout: value.requires_key_rotation_fanout,
    accepted_lifecycle_mutation: value.accepted_lifecycle_mutation,
    may_silently_update_trust: false,
  };

  return contactWarningShapeMatchesSemantics(warning) ? warning : null;
}

export function sharedDeviceLifecycleContactWarningUiModel(
  warning: SharedDeviceLifecycleContactWarning,
): SharedDeviceLifecycleContactWarningUiModel {
  return {
    surface: "banner",
    severity: warning.severity,
    action: warning.warning === "new_device_linked"
      ? "verify_new_device"
      : warning.warning === "device_lost"
        ? "review_lost_device"
        : warning.warning === "device_revoked"
          ? "stop_using_revoked_device"
          : "reverify_account",
    trust_action: warning.trust_action,
    send_action: warning.send_action,
    blocks_new_device: warning.send_action === "block_new_device_until_verified",
    blocks_revoked_device: warning.send_action === "block_revoked_device",
    blocks_account: warning.send_action === "block_account_until_reverified",
    requires_contact_reverification: warning.requires_contact_reverification,
    requires_key_rotation_fanout: warning.requires_key_rotation_fanout,
    may_silently_update_trust: false,
  };
}

export function evaluateSharedDeviceLifecycleApiContactWarningConsumption(
  response: unknown,
): SharedDeviceLifecycleContactWarningConsumption {
  if (!isRecord(response) || response.ok !== true) return { status: "blocked", reason: "invalid_response" };
  if (
    response.status !== "device_activated"
    && response.status !== "device_revoked"
    && response.status !== "replay"
  ) {
    return { status: "blocked", reason: "invalid_response" };
  }
  if (typeof response.event_hash !== "string" || !EVENT_HASH_RE.test(response.event_hash)) {
    return { status: "blocked", reason: "invalid_response" };
  }
  if (!safeId(response.target_device_id)) return { status: "blocked", reason: "invalid_response" };

  if (response.status === "replay") {
    if ("contact_warning" in response) {
      return { status: "blocked", reason: "unexpected_contact_warning" };
    }
    return { status: "no_warning_required", api_status: "replay" };
  }

  if (!("contact_warning" in response)) {
    return { status: "blocked", reason: "missing_contact_warning" };
  }

  const warning = normalizeSharedDeviceLifecycleContactWarning(response.contact_warning);
  if (!warning) {
    return { status: "blocked", reason: "invalid_contact_warning" };
  }

  const matchesStatus = response.status === "device_activated"
    ? warning.warning === "new_device_linked"
    : warning.warning === "device_revoked" || warning.warning === "device_lost";
  if (!matchesStatus || warning.device_id !== response.target_device_id) {
    return { status: "blocked", reason: "contact_warning_status_mismatch" };
  }

  return {
    status: "must_surface",
    api_status: response.status,
    warning,
    ui: sharedDeviceLifecycleContactWarningUiModel(warning),
  };
}
