export const DEVICE_LIFECYCLE_ACCOUNT_RECOVERY_RESET_KIND = "account-recovery-reset";
export const DEVICE_LIFECYCLE_ACCOUNT_RECOVERY_ROUTE_PATH = "/api/me/device-lifecycle/account-recovery/reset";
export const DEVICE_LIFECYCLE_ACCOUNT_RECOVERY_DISABLED_REASON = "account_recovery_not_enabled";

export const DEVICE_LIFECYCLE_ACCOUNT_RECOVERY_REQUIRED_GATES = [
  "app_owned_account_auth",
  "non_server_held_recovery_credential",
  "fresh_local_confirmation",
  "native_secure_storage_evidence",
  "visible_account_reset_ux",
  "contact_reverification_fanout",
  "key_rotation_fanout_gate",
  "production_recovery_smoke",
] as const;

export const DEVICE_LIFECYCLE_ACCOUNT_RECOVERY_FORBIDDEN_BRIDGES = [
  "telegram_init_data",
  "device_link_approval",
  "server_only_reset",
] as const;

export type DeviceLifecycleAccountRecoveryRequiredGate =
  typeof DEVICE_LIFECYCLE_ACCOUNT_RECOVERY_REQUIRED_GATES[number];

export type DeviceLifecycleAccountRecoveryForbiddenBridge =
  typeof DEVICE_LIFECYCLE_ACCOUNT_RECOVERY_FORBIDDEN_BRIDGES[number];

export type DeviceLifecycleAccountRecoveryStatus =
  | "disabled_unmounted"
  | "blocked"
  | "ready_for_review";

export type DeviceLifecycleAccountRecoveryIssue =
  | "public_route_mounted"
  | "runtime_mutation_enabled"
  | "telegram_bridge_auth_allowed"
  | "device_link_approval_allowed"
  | "server_only_reset_allowed"
  | `missing_${DeviceLifecycleAccountRecoveryRequiredGate}`;

export interface DeviceLifecycleAccountRecoveryContractInput {
  publicRouteMounted?: boolean;
  runtimeMutationEnabled?: boolean;
  telegramBridgeAuthAllowed?: boolean;
  deviceLinkApprovalAllowed?: boolean;
  serverOnlyResetAllowed?: boolean;
  satisfiedGates?: readonly DeviceLifecycleAccountRecoveryRequiredGate[];
}

export interface DeviceLifecycleAccountRecoveryContractResult {
  status: DeviceLifecycleAccountRecoveryStatus;
  resetKind: typeof DEVICE_LIFECYCLE_ACCOUNT_RECOVERY_RESET_KIND;
  routePath: typeof DEVICE_LIFECYCLE_ACCOUNT_RECOVERY_ROUTE_PATH;
  disabledReason: typeof DEVICE_LIFECYCLE_ACCOUNT_RECOVERY_DISABLED_REASON;
  runtimeMutationAllowed: false;
  issues: DeviceLifecycleAccountRecoveryIssue[];
  missingGates: DeviceLifecycleAccountRecoveryRequiredGate[];
  requiredGates: readonly DeviceLifecycleAccountRecoveryRequiredGate[];
  forbiddenBridges: readonly DeviceLifecycleAccountRecoveryForbiddenBridge[];
}

function missingGates(
  satisfiedGates: readonly DeviceLifecycleAccountRecoveryRequiredGate[] = [],
): DeviceLifecycleAccountRecoveryRequiredGate[] {
  const satisfied = new Set(satisfiedGates);
  return DEVICE_LIFECYCLE_ACCOUNT_RECOVERY_REQUIRED_GATES.filter((gate) => !satisfied.has(gate));
}

export function isDeviceLifecycleAccountRecoveryPayloadKind(value: unknown): value is (
  typeof DEVICE_LIFECYCLE_ACCOUNT_RECOVERY_RESET_KIND
) {
  return value === DEVICE_LIFECYCLE_ACCOUNT_RECOVERY_RESET_KIND;
}

export function evaluateDeviceLifecycleAccountRecoveryContract(
  input: DeviceLifecycleAccountRecoveryContractInput = {},
): DeviceLifecycleAccountRecoveryContractResult {
  const issues: DeviceLifecycleAccountRecoveryIssue[] = [];
  if (input.publicRouteMounted) issues.push("public_route_mounted");
  if (input.runtimeMutationEnabled) issues.push("runtime_mutation_enabled");
  if (input.telegramBridgeAuthAllowed) issues.push("telegram_bridge_auth_allowed");
  if (input.deviceLinkApprovalAllowed) issues.push("device_link_approval_allowed");
  if (input.serverOnlyResetAllowed) issues.push("server_only_reset_allowed");

  const missing = missingGates(input.satisfiedGates);
  for (const gate of missing) {
    issues.push(`missing_${gate}`);
  }

  const unsafe = issues.some((issue) => (
    issue === "public_route_mounted"
    || issue === "runtime_mutation_enabled"
    || issue === "telegram_bridge_auth_allowed"
    || issue === "device_link_approval_allowed"
    || issue === "server_only_reset_allowed"
  ));

  return {
    status: unsafe ? "blocked" : missing.length === 0 ? "ready_for_review" : "disabled_unmounted",
    resetKind: DEVICE_LIFECYCLE_ACCOUNT_RECOVERY_RESET_KIND,
    routePath: DEVICE_LIFECYCLE_ACCOUNT_RECOVERY_ROUTE_PATH,
    disabledReason: DEVICE_LIFECYCLE_ACCOUNT_RECOVERY_DISABLED_REASON,
    runtimeMutationAllowed: false,
    issues,
    missingGates: missing,
    requiredGates: DEVICE_LIFECYCLE_ACCOUNT_RECOVERY_REQUIRED_GATES,
    forbiddenBridges: DEVICE_LIFECYCLE_ACCOUNT_RECOVERY_FORBIDDEN_BRIDGES,
  };
}
