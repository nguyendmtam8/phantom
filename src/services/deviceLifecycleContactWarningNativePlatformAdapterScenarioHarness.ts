import {
  DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF,
  DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS,
  type DeviceLifecycleContactWarningNativeActionKey,
  type DeviceLifecycleContactWarningNativeActionPlatform,
  type DeviceLifecycleContactWarningNativeActionStatus,
} from "./deviceLifecycleContactWarningNativeActionHarness.js";
import {
  type DeviceLifecycleContactWarningNativeUiScenario,
  type DeviceLifecycleContactWarningNativeUiState,
} from "./deviceLifecycleContactWarningNativeUiStateContract.js";
import {
  DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FACADE_KIND,
  createDeviceLifecycleContactWarningNativePlatformAdapterFacadeFixtureSet,
  createDeviceLifecycleContactWarningNativePlatformAdapterFacadeReferenceDeclarations,
  type DeviceLifecycleContactWarningNativePlatformAdapterFacadeDeclaration,
  type DeviceLifecycleContactWarningNativePlatformAdapterFacadeEvaluation,
  type DeviceLifecycleContactWarningNativePlatformAdapterFlowBinding,
  type DeviceLifecycleContactWarningNativePlatformAdapterOperation,
} from "./deviceLifecycleContactWarningNativePlatformAdapterFacade.js";

export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_SCENARIO_HARNESS_VERSION = 1;
export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_SCENARIO_HARNESS_KIND =
  "device-lifecycle-contact-warning-native-platform-adapter-scenario-harness";
export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_SCENARIO_HARNESS_FIXTURE_KIND =
  "device-lifecycle-contact-warning-native-platform-adapter-scenario-harness-fixtures";

export type DeviceLifecycleContactWarningNativePlatformAdapterScenarioLocalTrustState =
  | "present"
  | "removed"
  | "missing"
  | "removal_failed";

export interface DeviceLifecycleContactWarningNativePlatformAdapterScenarioFinalState {
  uiState: DeviceLifecycleContactWarningNativeUiState;
  status: DeviceLifecycleContactWarningNativeActionStatus;
  localTrustState: DeviceLifecycleContactWarningNativePlatformAdapterScenarioLocalTrustState;
  warningResolved: boolean;
  blocksSend: boolean;
  confirmationObserved: boolean;
  verificationSeenOnly: boolean;
  storageFailureBlocked: boolean;
  serverLifecycleMutation: "forbidden" | "allowed";
  silentTrustUpdate: "forbidden" | "allowed";
}

export interface DeviceLifecycleContactWarningNativePlatformAdapterScenarioTrace {
  scenario: DeviceLifecycleContactWarningNativeUiScenario;
  action: DeviceLifecycleContactWarningNativeActionKey;
  sourceFlowBindingRef: string;
  operations: readonly (DeviceLifecycleContactWarningNativePlatformAdapterOperation | string)[];
  expectedFinalState: DeviceLifecycleContactWarningNativePlatformAdapterScenarioFinalState;
}

export type DeviceLifecycleContactWarningNativePlatformAdapterScenarioRejectedReason =
  | "unknown_operation"
  | "action_mismatch"
  | "confirmation_required"
  | "local_trust_proof_required"
  | "storage_failure_blocks_resolution"
  | "invalid_order";

export interface DeviceLifecycleContactWarningNativePlatformAdapterScenarioRejectedOperation {
  operation: DeviceLifecycleContactWarningNativePlatformAdapterOperation | string;
  from: DeviceLifecycleContactWarningNativeUiState;
  reason: DeviceLifecycleContactWarningNativePlatformAdapterScenarioRejectedReason;
}

export interface DeviceLifecycleContactWarningNativePlatformAdapterScenarioResult {
  scenario: DeviceLifecycleContactWarningNativeUiScenario | string;
  action: DeviceLifecycleContactWarningNativeActionKey | string;
  operations: readonly string[];
  finalState: DeviceLifecycleContactWarningNativePlatformAdapterScenarioFinalState;
  acceptedOperations: readonly string[];
  rejectedOperations: readonly DeviceLifecycleContactWarningNativePlatformAdapterScenarioRejectedOperation[];
}

export interface DeviceLifecycleContactWarningNativePlatformAdapterForbiddenBypassTrace {
  name: string;
  scenario: DeviceLifecycleContactWarningNativeUiScenario;
  action: DeviceLifecycleContactWarningNativeActionKey;
  operations: readonly (DeviceLifecycleContactWarningNativePlatformAdapterOperation | string)[];
  expectedRejectedOperation: string;
}

export interface DeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessDeclaration {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_SCENARIO_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_SCENARIO_HARNESS_KIND | string;
  platform: DeviceLifecycleContactWarningNativeActionPlatform | string;
  dependsOnPlatformAdapterFacade: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FACADE_KIND | string;
  actionFixtureRef: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF | string;
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  telegramInitData: "forbidden" | "allowed";
  privateKeyMaterial: "forbidden" | "allowed";
  platformAdapterFacade: DeviceLifecycleContactWarningNativePlatformAdapterFacadeDeclaration;
  scenarioTraces: readonly DeviceLifecycleContactWarningNativePlatformAdapterScenarioTrace[];
  scenarioResults: readonly DeviceLifecycleContactWarningNativePlatformAdapterScenarioResult[];
  forbiddenBypassTraces: readonly DeviceLifecycleContactWarningNativePlatformAdapterForbiddenBypassTrace[];
  scenarioSemantics: readonly string[];
  platformScenarioAdapters: readonly string[];
}

export type DeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessIssueStatus =
  | "native_platform_adapter_facade_missing"
  | "native_platform_adapter_facade_not_ready"
  | "scenario_harness_version_mismatch"
  | "scenario_harness_kind_mismatch"
  | "dependency_mismatch"
  | "action_fixture_ref_mismatch"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "network_or_mutation_allowed"
  | "telegram_init_data_allowed"
  | "private_key_material_allowed"
  | "platform_adapter_facade_mismatch"
  | "scenario_trace_missing"
  | "scenario_trace_mismatch"
  | "scenario_result_missing"
  | "scenario_result_mismatch"
  | "forbidden_bypass_trace_missing"
  | "forbidden_bypass_allowed"
  | "scenario_semantic_missing"
  | "platform_scenario_adapter_missing"
  | "verification_seen_only_missing"
  | "confirmation_order_missing"
  | "local_trust_resolution_order_missing"
  | "blocked_failure_result_missing"
  | "send_blocker_missing"
  | "server_lifecycle_mutation_allowed"
  | "silent_trust_allowed";

export type DeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessComponent =
  | "native-platform-adapter-facade"
  | "platform-adapter-scenario-harness";

export interface DeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessIssue {
  component: DeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessComponent;
  status: DeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessIssueStatus;
  detail: string;
  platform?: DeviceLifecycleContactWarningNativeActionPlatform | string;
  scenario?: DeviceLifecycleContactWarningNativeUiScenario | string;
  action?: DeviceLifecycleContactWarningNativeActionKey | string;
  operation?: DeviceLifecycleContactWarningNativePlatformAdapterOperation | string;
}

export interface DeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessInput {
  declarations: readonly DeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessDeclaration[];
  native_platform_adapter_facade_evaluation?: DeviceLifecycleContactWarningNativePlatformAdapterFacadeEvaluation;
}

export type DeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessEvaluation =
  | {
      status: "native_contact_warning_platform_adapter_scenario_harness_ready";
      dependency_status: "native_contact_warning_platform_adapter_facade_ready";
      issues: [];
    }
  | {
      status: "not_ready";
      dependency_status: "missing" | "not_ready" | "native_contact_warning_platform_adapter_facade_ready";
      issues: DeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessIssue[];
    };

export interface DeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessNegativeFixtureCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessIssueStatus[];
}

export interface DeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessFixtureSet {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_SCENARIO_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_SCENARIO_HARNESS_FIXTURE_KIND;
  required_dependency_status: "native_contact_warning_platform_adapter_facade_ready";
  required_platforms: readonly DeviceLifecycleContactWarningNativeActionPlatform[];
  required_scenario_traces: readonly DeviceLifecycleContactWarningNativePlatformAdapterScenarioTrace[];
  required_scenario_results: readonly DeviceLifecycleContactWarningNativePlatformAdapterScenarioResult[];
  required_forbidden_bypass_traces: readonly DeviceLifecycleContactWarningNativePlatformAdapterForbiddenBypassTrace[];
  required_scenario_semantics: readonly string[];
  required_platform_scenario_adapters: Readonly<Record<DeviceLifecycleContactWarningNativeActionPlatform, readonly string[]>>;
  negative_fixture_cases: readonly DeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessNegativeFixtureCase[];
}

const PLATFORM_ADAPTER_FACADE_FIXTURE_SET =
  createDeviceLifecycleContactWarningNativePlatformAdapterFacadeFixtureSet();
const REQUIRED_FLOW_BINDINGS = PLATFORM_ADAPTER_FACADE_FIXTURE_SET.required_flow_bindings;

const REQUIRED_SCENARIO_SEMANTICS = [
  "deterministic local platform operation trace",
  "warning inbox read precedes platform action",
  "send blockers refresh before user action",
  "verification cannot resolve or mutate local trust",
  "destructive review cannot remove local trust before confirmation",
  "warning resolution requires local trust removed or missing proof",
  "storage failure blocks resolution",
  "no server lifecycle mutation",
  "no silent trust update",
  "no Telegram init data",
  "no private key material",
] as const;

const REQUIRED_PLATFORM_SCENARIO_ADAPTERS: Readonly<Record<
  DeviceLifecycleContactWarningNativeActionPlatform,
  readonly string[]
>> = {
  android: [
    "AndroidContactWarningPlatformAdapterScenarioHarness",
    "AndroidContactWarningPlatformOperationTraceRunner",
    "AndroidContactWarningForbiddenBypassTraceRunner",
  ],
  ios: [
    "IosContactWarningPlatformAdapterScenarioHarness",
    "IosContactWarningPlatformOperationTraceRunner",
    "IosContactWarningForbiddenBypassTraceRunner",
  ],
  desktop: [
    "DesktopContactWarningPlatformAdapterScenarioHarness",
    "DesktopContactWarningPlatformOperationTraceRunner",
    "DesktopContactWarningForbiddenBypassTraceRunner",
  ],
};

const REQUIRED_FORBIDDEN_BYPASS_TRACES: readonly DeviceLifecycleContactWarningNativePlatformAdapterForbiddenBypassTrace[] = [
  {
    name: "verification_resolve_forbidden",
    scenario: "verify_new_device_seen_only",
    action: "verify_new_device",
    operations: [
      "read_warning_inbox",
      "render_warning_detail",
      "refresh_send_blockers",
      "open_verification_surface",
      "resolve_after_local_trust_removed_or_missing",
    ],
    expectedRejectedOperation: "resolve_after_local_trust_removed_or_missing",
  },
  {
    name: "revoked_remove_without_confirmation_forbidden",
    scenario: "revoked_device_confirmed_removes_trust",
    action: "stop_using_revoked_device",
    operations: ["read_warning_inbox", "render_warning_detail", "remove_local_trust"],
    expectedRejectedOperation: "remove_local_trust",
  },
  {
    name: "revoked_resolve_without_local_trust_forbidden",
    scenario: "revoked_device_confirmed_removes_trust",
    action: "stop_using_revoked_device",
    operations: ["read_warning_inbox", "request_destructive_confirmation", "resolve_after_local_trust_removed_or_missing"],
    expectedRejectedOperation: "resolve_after_local_trust_removed_or_missing",
  },
  {
    name: "storage_failure_resolve_forbidden",
    scenario: "revoked_device_storage_failure_blocks",
    action: "stop_using_revoked_device",
    operations: [
      "read_warning_inbox",
      "request_destructive_confirmation",
      "show_local_trust_removal_progress",
      "remove_local_trust",
      "show_blocked_storage_error",
      "resolve_after_local_trust_removed_or_missing",
    ],
    expectedRejectedOperation: "resolve_after_local_trust_removed_or_missing",
  },
];

function localTrustStateForBinding(
  binding: DeviceLifecycleContactWarningNativePlatformAdapterFlowBinding,
): DeviceLifecycleContactWarningNativePlatformAdapterScenarioLocalTrustState {
  if (binding.localTrustProof === "removed") return "removed";
  if (binding.localTrustProof === "removed_or_missing") return "missing";
  if (binding.localTrustProof === "removal_failed") return "removal_failed";
  return "present";
}

function finalStateForBinding(
  binding: DeviceLifecycleContactWarningNativePlatformAdapterFlowBinding,
): DeviceLifecycleContactWarningNativePlatformAdapterScenarioFinalState {
  return {
    uiState: binding.reducerTerminalState,
    status: binding.reducerStatus,
    localTrustState: localTrustStateForBinding(binding),
    warningResolved: binding.warningResolved,
    blocksSend: !binding.warningResolved,
    confirmationObserved: binding.requiresExplicitConfirmation,
    verificationSeenOnly: binding.verificationSeenOnly,
    storageFailureBlocked: binding.storageFailureBlocked,
    serverLifecycleMutation: "forbidden",
    silentTrustUpdate: "forbidden",
  };
}

function scenarioTrace(
  binding: DeviceLifecycleContactWarningNativePlatformAdapterFlowBinding,
): DeviceLifecycleContactWarningNativePlatformAdapterScenarioTrace {
  return {
    scenario: binding.scenario,
    action: binding.action,
    sourceFlowBindingRef: `${binding.scenario}:${binding.action}`,
    operations: [...binding.operations],
    expectedFinalState: finalStateForBinding(binding),
  };
}

const REQUIRED_SCENARIO_TRACES: readonly DeviceLifecycleContactWarningNativePlatformAdapterScenarioTrace[] =
  REQUIRED_FLOW_BINDINGS.map(scenarioTrace);

function cloneTrace(
  trace: DeviceLifecycleContactWarningNativePlatformAdapterScenarioTrace,
): DeviceLifecycleContactWarningNativePlatformAdapterScenarioTrace {
  return {
    ...trace,
    operations: [...trace.operations],
    expectedFinalState: { ...trace.expectedFinalState },
  };
}

function cloneResult(
  result: DeviceLifecycleContactWarningNativePlatformAdapterScenarioResult,
): DeviceLifecycleContactWarningNativePlatformAdapterScenarioResult {
  return {
    ...result,
    operations: [...result.operations],
    finalState: { ...result.finalState },
    acceptedOperations: [...result.acceptedOperations],
    rejectedOperations: result.rejectedOperations.map((operation) => ({ ...operation })),
  };
}

function cloneBypassTrace(
  trace: DeviceLifecycleContactWarningNativePlatformAdapterForbiddenBypassTrace,
): DeviceLifecycleContactWarningNativePlatformAdapterForbiddenBypassTrace {
  return {
    ...trace,
    operations: [...trace.operations],
  };
}

function isNativePlatform(value: string): value is DeviceLifecycleContactWarningNativeActionPlatform {
  return DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS.includes(
    value as DeviceLifecycleContactWarningNativeActionPlatform,
  );
}

function isKnownOperation(value: string): value is DeviceLifecycleContactWarningNativePlatformAdapterOperation {
  return PLATFORM_ADAPTER_FACADE_FIXTURE_SET.required_operation_contracts.some((contract) => contract.operation === value);
}

function actionIsVerification(action: DeviceLifecycleContactWarningNativeActionKey | string): boolean {
  return action === "verify_new_device" || action === "reverify_account";
}

function actionIsDestructive(action: DeviceLifecycleContactWarningNativeActionKey | string): boolean {
  return action === "stop_using_revoked_device" || action === "review_lost_device";
}

function reject(
  state: DeviceLifecycleContactWarningNativePlatformAdapterScenarioFinalState,
  operationName: string,
  reason: DeviceLifecycleContactWarningNativePlatformAdapterScenarioRejectedReason,
): DeviceLifecycleContactWarningNativePlatformAdapterScenarioRejectedOperation {
  return { operation: operationName, from: state.uiState, reason };
}

function nextLocalTrustState(
  trace: Pick<DeviceLifecycleContactWarningNativePlatformAdapterScenarioTrace, "scenario">,
): DeviceLifecycleContactWarningNativePlatformAdapterScenarioLocalTrustState {
  if (trace.scenario === "lost_device_confirmed_missing_trust_resolves") return "missing";
  if (trace.scenario === "revoked_device_storage_failure_blocks") return "removal_failed";
  return "removed";
}

function applyScenarioOperation(
  trace: Pick<DeviceLifecycleContactWarningNativePlatformAdapterScenarioTrace, "scenario" | "action">,
  state: DeviceLifecycleContactWarningNativePlatformAdapterScenarioFinalState,
  operationName: string,
): {
  state: DeviceLifecycleContactWarningNativePlatformAdapterScenarioFinalState;
  rejected?: DeviceLifecycleContactWarningNativePlatformAdapterScenarioRejectedOperation;
} {
  if (!isKnownOperation(operationName)) {
    return { state, rejected: reject(state, operationName, "unknown_operation") };
  }

  if (operationName === "read_warning_inbox") {
    return { state };
  }

  if (operationName === "render_warning_detail") {
    return { state };
  }

  if (operationName === "refresh_send_blockers") {
    return { state: { ...state, blocksSend: !state.warningResolved } };
  }

  if (operationName === "open_verification_surface") {
    if (!actionIsVerification(trace.action)) {
      return { state, rejected: reject(state, operationName, "action_mismatch") };
    }
    return {
      state: {
        ...state,
        uiState: "verification_surface_open",
        status: "verification_required",
        warningResolved: false,
        blocksSend: true,
        verificationSeenOnly: true,
      },
    };
  }

  if (operationName === "request_destructive_confirmation") {
    if (!actionIsDestructive(trace.action)) {
      return { state, rejected: reject(state, operationName, "action_mismatch") };
    }
    return {
      state: {
        ...state,
        uiState: "confirmation_prompt_visible",
        status: "confirmation_required",
        confirmationObserved: true,
        blocksSend: true,
      },
    };
  }

  if (operationName === "show_local_trust_removal_progress") {
    if (!state.confirmationObserved) {
      return { state, rejected: reject(state, operationName, "confirmation_required") };
    }
    return {
      state: {
        ...state,
        uiState: "local_trust_removal_pending",
        status: "confirmation_required",
        blocksSend: true,
      },
    };
  }

  if (operationName === "remove_local_trust") {
    if (!state.confirmationObserved) {
      return { state, rejected: reject(state, operationName, "confirmation_required") };
    }
    return {
      state: {
        ...state,
        uiState: "local_trust_removal_pending",
        status: "confirmation_required",
        localTrustState: nextLocalTrustState(trace),
        blocksSend: true,
      },
    };
  }

  if (operationName === "resolve_after_local_trust_removed_or_missing") {
    if (!state.confirmationObserved) {
      return { state, rejected: reject(state, operationName, "confirmation_required") };
    }
    if (state.localTrustState === "removal_failed") {
      return { state, rejected: reject(state, operationName, "storage_failure_blocks_resolution") };
    }
    if (state.localTrustState !== "removed" && state.localTrustState !== "missing") {
      return { state, rejected: reject(state, operationName, "local_trust_proof_required") };
    }
    return {
      state: {
        ...state,
        uiState: "warning_resolved",
        status: "resolved",
        warningResolved: true,
        blocksSend: false,
      },
    };
  }

  if (operationName === "show_blocked_storage_error") {
    if (state.localTrustState !== "removal_failed") {
      return { state, rejected: reject(state, operationName, "invalid_order") };
    }
    return {
      state: {
        ...state,
        uiState: "blocked_error_visible",
        status: "blocked",
        warningResolved: false,
        blocksSend: true,
        storageFailureBlocked: true,
      },
    };
  }

  if (operationName === "render_resolved_notice") {
    if (!state.warningResolved) {
      return { state, rejected: reject(state, operationName, "invalid_order") };
    }
    return { state };
  }

  return { state, rejected: reject(state, operationName, "unknown_operation") };
}

export function runDeviceLifecycleContactWarningNativePlatformAdapterScenarioTrace(
  trace: Pick<DeviceLifecycleContactWarningNativePlatformAdapterScenarioTrace, "scenario" | "action" | "operations">,
): DeviceLifecycleContactWarningNativePlatformAdapterScenarioResult {
  let state: DeviceLifecycleContactWarningNativePlatformAdapterScenarioFinalState = {
    uiState: "inbox_warning_visible",
    status: "unchanged",
    localTrustState: "present",
    warningResolved: false,
    blocksSend: true,
    confirmationObserved: false,
    verificationSeenOnly: false,
    storageFailureBlocked: false,
    serverLifecycleMutation: "forbidden",
    silentTrustUpdate: "forbidden",
  };
  const acceptedOperations: string[] = [];
  const rejectedOperations: DeviceLifecycleContactWarningNativePlatformAdapterScenarioRejectedOperation[] = [];

  for (const operationName of trace.operations) {
    const result = applyScenarioOperation(trace, state, operationName);
    state = result.state;
    if (result.rejected) {
      rejectedOperations.push(result.rejected);
    } else {
      acceptedOperations.push(String(operationName));
    }
  }

  return {
    scenario: trace.scenario,
    action: trace.action,
    operations: trace.operations.map(String),
    finalState: state,
    acceptedOperations,
    rejectedOperations,
  };
}

const REQUIRED_SCENARIO_RESULTS: readonly DeviceLifecycleContactWarningNativePlatformAdapterScenarioResult[] =
  REQUIRED_SCENARIO_TRACES.map(runDeviceLifecycleContactWarningNativePlatformAdapterScenarioTrace);

function platformFacade(
  platform: DeviceLifecycleContactWarningNativeActionPlatform,
): DeviceLifecycleContactWarningNativePlatformAdapterFacadeDeclaration {
  const declaration = createDeviceLifecycleContactWarningNativePlatformAdapterFacadeReferenceDeclarations()
    .find((candidate) => candidate.platform === platform);
  if (!declaration) {
    throw new Error(`missing contact-warning platform adapter facade reference declaration: ${platform}`);
  }
  return declaration;
}

function platformDeclaration(
  platform: DeviceLifecycleContactWarningNativeActionPlatform,
): DeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessDeclaration {
  return {
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_SCENARIO_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_SCENARIO_HARNESS_KIND,
    platform,
    dependsOnPlatformAdapterFacade: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FACADE_KIND,
    actionFixtureRef: DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF,
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    telegramInitData: "forbidden",
    privateKeyMaterial: "forbidden",
    platformAdapterFacade: platformFacade(platform),
    scenarioTraces: REQUIRED_SCENARIO_TRACES.map(cloneTrace),
    scenarioResults: REQUIRED_SCENARIO_RESULTS.map(cloneResult),
    forbiddenBypassTraces: REQUIRED_FORBIDDEN_BYPASS_TRACES.map(cloneBypassTrace),
    scenarioSemantics: REQUIRED_SCENARIO_SEMANTICS,
    platformScenarioAdapters: REQUIRED_PLATFORM_SCENARIO_ADAPTERS[platform],
  };
}

export function createDeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessReferenceDeclarations():
  DeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessDeclaration[] {
  return DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS.map(platformDeclaration);
}

export function createDeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessFixtureSet():
  DeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_SCENARIO_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_SCENARIO_HARNESS_FIXTURE_KIND,
    required_dependency_status: "native_contact_warning_platform_adapter_facade_ready",
    required_platforms: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS,
    required_scenario_traces: REQUIRED_SCENARIO_TRACES.map(cloneTrace),
    required_scenario_results: REQUIRED_SCENARIO_RESULTS.map(cloneResult),
    required_forbidden_bypass_traces: REQUIRED_FORBIDDEN_BYPASS_TRACES.map(cloneBypassTrace),
    required_scenario_semantics: REQUIRED_SCENARIO_SEMANTICS,
    required_platform_scenario_adapters: REQUIRED_PLATFORM_SCENARIO_ADAPTERS,
    negative_fixture_cases: [
      {
        name: "missing-platform-adapter-facade",
        expected_issue_statuses: ["native_platform_adapter_facade_missing"],
      },
      {
        name: "platform-adapter-facade-not-ready",
        expected_issue_statuses: ["native_platform_adapter_facade_not_ready"],
      },
      {
        name: "missing-desktop-scenario-harness",
        expected_issue_statuses: ["platform_missing"],
      },
      {
        name: "android-platform-facade-drift",
        expected_issue_statuses: ["platform_adapter_facade_mismatch"],
      },
      {
        name: "verification-resolves",
        expected_issue_statuses: ["verification_seen_only_missing", "scenario_trace_mismatch"],
      },
      {
        name: "revoked-removes-before-confirmation",
        expected_issue_statuses: ["confirmation_order_missing", "scenario_result_mismatch"],
      },
      {
        name: "revoked-resolves-before-local-trust",
        expected_issue_statuses: ["local_trust_resolution_order_missing", "scenario_result_mismatch"],
      },
      {
        name: "storage-failure-resolves",
        expected_issue_statuses: ["blocked_failure_result_missing", "scenario_result_mismatch"],
      },
    ],
  };
}

function issue(
  component: DeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessComponent,
  status: DeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessIssueStatus,
  detail: string,
  options: {
    platform?: DeviceLifecycleContactWarningNativeActionPlatform | string;
    scenario?: DeviceLifecycleContactWarningNativeUiScenario | string;
    action?: DeviceLifecycleContactWarningNativeActionKey | string;
    operation?: DeviceLifecycleContactWarningNativePlatformAdapterOperation | string;
  } = {},
): DeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessIssue {
  return { component, status, detail, ...options };
}

function sameJson(left: unknown, right: unknown): boolean {
  return JSON.stringify(left) === JSON.stringify(right);
}

function operationIndex(
  trace: DeviceLifecycleContactWarningNativePlatformAdapterScenarioTrace,
  operationName: DeviceLifecycleContactWarningNativePlatformAdapterOperation,
): number {
  return trace.operations.indexOf(operationName);
}

function hasOperation(
  trace: DeviceLifecycleContactWarningNativePlatformAdapterScenarioTrace,
  operationName: DeviceLifecycleContactWarningNativePlatformAdapterOperation,
): boolean {
  return operationIndex(trace, operationName) !== -1;
}

function evaluateTraceInvariants(
  platform: DeviceLifecycleContactWarningNativeActionPlatform | string,
  trace: DeviceLifecycleContactWarningNativePlatformAdapterScenarioTrace,
  result: DeviceLifecycleContactWarningNativePlatformAdapterScenarioResult,
  issues: DeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessIssue[],
): void {
  if (!trace.expectedFinalState.warningResolved && trace.expectedFinalState.blocksSend !== true) {
    issues.push(issue("platform-adapter-scenario-harness", "send_blocker_missing", "unresolved contact-warning platform scenarios must keep sends blocked", {
      platform,
      action: trace.action,
      scenario: trace.scenario,
    }));
  }

  if (actionIsVerification(trace.action)) {
    if (
      trace.expectedFinalState.verificationSeenOnly !== true ||
      trace.expectedFinalState.warningResolved ||
      hasOperation(trace, "remove_local_trust") ||
      hasOperation(trace, "resolve_after_local_trust_removed_or_missing")
    ) {
      issues.push(issue("platform-adapter-scenario-harness", "verification_seen_only_missing", "verification platform scenarios must remain seen-only", {
        platform,
        action: trace.action,
        scenario: trace.scenario,
      }));
    }
  }

  if (actionIsDestructive(trace.action)) {
    const confirmationIndex = operationIndex(trace, "request_destructive_confirmation");
    const removalIndex = operationIndex(trace, "remove_local_trust");
    if (removalIndex !== -1 && (confirmationIndex === -1 || confirmationIndex > removalIndex)) {
      issues.push(issue("platform-adapter-scenario-harness", "confirmation_order_missing", "destructive platform scenarios must confirm before local trust removal", {
        platform,
        action: trace.action,
        scenario: trace.scenario,
      }));
    }
  }

  if (trace.expectedFinalState.warningResolved) {
    const removalIndex = operationIndex(trace, "remove_local_trust");
    const resolveIndex = operationIndex(trace, "resolve_after_local_trust_removed_or_missing");
    if (
      removalIndex === -1 ||
      resolveIndex === -1 ||
      removalIndex > resolveIndex ||
      trace.expectedFinalState.localTrustState === "present" ||
      trace.expectedFinalState.localTrustState === "removal_failed"
    ) {
      issues.push(issue("platform-adapter-scenario-harness", "local_trust_resolution_order_missing", "resolved platform scenarios must prove local trust removed or missing first", {
        platform,
        action: trace.action,
        scenario: trace.scenario,
      }));
    }
  }

  if (trace.expectedFinalState.storageFailureBlocked || trace.expectedFinalState.status === "blocked") {
    if (
      !hasOperation(trace, "show_blocked_storage_error") ||
      hasOperation(trace, "resolve_after_local_trust_removed_or_missing") ||
      trace.expectedFinalState.warningResolved ||
      trace.expectedFinalState.localTrustState !== "removal_failed"
    ) {
      issues.push(issue("platform-adapter-scenario-harness", "blocked_failure_result_missing", "storage failure scenarios must stay blocked and unresolved", {
        platform,
        action: trace.action,
        scenario: trace.scenario,
      }));
    }
  }

  if (trace.expectedFinalState.serverLifecycleMutation !== "forbidden" || result.finalState.serverLifecycleMutation !== "forbidden") {
    issues.push(issue("platform-adapter-scenario-harness", "server_lifecycle_mutation_allowed", "platform scenario harness must not mutate server lifecycle state", {
      platform,
      action: trace.action,
      scenario: trace.scenario,
    }));
  }

  if (trace.expectedFinalState.silentTrustUpdate !== "forbidden" || result.finalState.silentTrustUpdate !== "forbidden") {
    issues.push(issue("platform-adapter-scenario-harness", "silent_trust_allowed", "platform scenario harness must not silently update trust", {
      platform,
      action: trace.action,
      scenario: trace.scenario,
    }));
  }
}

function evaluateDeclaration(
  declaration: DeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessDeclaration,
  issues: DeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessIssue[],
): void {
  const platform = declaration.platform;

  if (declaration.v !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_SCENARIO_HARNESS_VERSION) {
    issues.push(issue("platform-adapter-scenario-harness", "scenario_harness_version_mismatch", "contact-warning platform adapter scenario harness version mismatch", { platform }));
  }

  if (declaration.kind !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_SCENARIO_HARNESS_KIND) {
    issues.push(issue("platform-adapter-scenario-harness", "scenario_harness_kind_mismatch", "contact-warning platform adapter scenario harness kind mismatch", { platform }));
  }

  if (declaration.dependsOnPlatformAdapterFacade !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FACADE_KIND) {
    issues.push(issue("platform-adapter-scenario-harness", "dependency_mismatch", "contact-warning platform adapter scenario harness must depend on the platform adapter facade", { platform }));
  }

  if (declaration.actionFixtureRef !== DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF) {
    issues.push(issue("platform-adapter-scenario-harness", "action_fixture_ref_mismatch", "contact-warning platform adapter scenario harness must reference the action fixture", { platform }));
  }

  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(issue("platform-adapter-scenario-harness", "network_or_mutation_allowed", "contact-warning platform adapter scenario harness must not allow network access or production mutation", { platform }));
  }

  if (declaration.telegramInitData !== "forbidden") {
    issues.push(issue("platform-adapter-scenario-harness", "telegram_init_data_allowed", "contact-warning platform adapter scenario harness must not depend on Telegram init data", { platform }));
  }

  if (declaration.privateKeyMaterial !== "forbidden") {
    issues.push(issue("platform-adapter-scenario-harness", "private_key_material_allowed", "contact-warning platform adapter scenario harness must not carry private key material", { platform }));
  }

  if (typeof platform === "string" && isNativePlatform(platform)) {
    const expectedFacade = platformFacade(platform);
    if (!sameJson(declaration.platformAdapterFacade, expectedFacade)) {
      issues.push(issue("platform-adapter-scenario-harness", "platform_adapter_facade_mismatch", "contact-warning platform scenario harness facade drifted", { platform }));
    }

    for (const adapter of REQUIRED_PLATFORM_SCENARIO_ADAPTERS[platform]) {
      if (!declaration.platformScenarioAdapters.includes(adapter)) {
        issues.push(issue("platform-adapter-scenario-harness", "platform_scenario_adapter_missing", "contact-warning platform scenario adapter marker is missing", { platform }));
      }
    }
  }

  for (const semantic of REQUIRED_SCENARIO_SEMANTICS) {
    if (!declaration.scenarioSemantics.includes(semantic)) {
      issues.push(issue("platform-adapter-scenario-harness", "scenario_semantic_missing", "contact-warning platform scenario semantic is missing", { platform }));
    }
  }

  for (const required of REQUIRED_SCENARIO_TRACES) {
    const declared = declaration.scenarioTraces.find((trace) => trace.scenario === required.scenario);
    if (!declared) {
      issues.push(issue("platform-adapter-scenario-harness", "scenario_trace_missing", "contact-warning platform scenario trace is missing", {
        platform,
        action: required.action,
        scenario: required.scenario,
      }));
      continue;
    }

    if (!sameJson(declared, required)) {
      issues.push(issue("platform-adapter-scenario-harness", "scenario_trace_mismatch", "contact-warning platform scenario trace drifted", {
        platform,
        action: required.action,
        scenario: required.scenario,
      }));
    }

    const runResult = runDeviceLifecycleContactWarningNativePlatformAdapterScenarioTrace(declared);
    if (runResult.rejectedOperations.length > 0 || !sameJson(runResult.finalState, declared.expectedFinalState)) {
      issues.push(issue("platform-adapter-scenario-harness", "scenario_result_mismatch", "contact-warning platform scenario did not reach declared final state", {
        platform,
        action: declared.action,
        scenario: declared.scenario,
      }));
    }

    evaluateTraceInvariants(platform, declared, runResult, issues);

    const declaredResult = declaration.scenarioResults.find((result) => result.scenario === required.scenario);
    if (!declaredResult) {
      issues.push(issue("platform-adapter-scenario-harness", "scenario_result_missing", "contact-warning platform scenario result is missing", {
        platform,
        action: required.action,
        scenario: required.scenario,
      }));
      continue;
    }

    const requiredResult = runDeviceLifecycleContactWarningNativePlatformAdapterScenarioTrace(required);
    if (!sameJson(declaredResult, requiredResult)) {
      issues.push(issue("platform-adapter-scenario-harness", "scenario_result_mismatch", "contact-warning platform scenario result drifted", {
        platform,
        action: required.action,
        scenario: required.scenario,
      }));
    }
  }

  for (const required of REQUIRED_FORBIDDEN_BYPASS_TRACES) {
    const declared = declaration.forbiddenBypassTraces.find((trace) => trace.name === required.name);
    if (!declared) {
      issues.push(issue("platform-adapter-scenario-harness", "forbidden_bypass_trace_missing", "contact-warning platform forbidden bypass trace is missing", {
        platform,
        action: required.action,
        scenario: required.scenario,
      }));
      continue;
    }

    if (!sameJson(declared, required)) {
      issues.push(issue("platform-adapter-scenario-harness", "forbidden_bypass_trace_missing", "contact-warning platform forbidden bypass trace drifted", {
        platform,
        action: required.action,
        scenario: required.scenario,
      }));
    }

    const bypassResult = runDeviceLifecycleContactWarningNativePlatformAdapterScenarioTrace(declared);
    if (
      bypassResult.rejectedOperations.every((rejected) => rejected.operation !== declared.expectedRejectedOperation) ||
      bypassResult.finalState.warningResolved ||
      bypassResult.finalState.status === "resolved"
    ) {
      issues.push(issue("platform-adapter-scenario-harness", "forbidden_bypass_allowed", "contact-warning platform scenario harness allowed a forbidden bypass", {
        platform,
        action: declared.action,
        scenario: declared.scenario,
      }));
    }
  }
}

export function evaluateDeviceLifecycleContactWarningNativePlatformAdapterScenarioHarness(
  input: DeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessInput,
): DeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessEvaluation {
  const issues: DeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessIssue[] = [];
  const seenPlatforms = new Set<DeviceLifecycleContactWarningNativeActionPlatform>();

  if (!input.native_platform_adapter_facade_evaluation) {
    issues.push(issue(
      "native-platform-adapter-facade",
      "native_platform_adapter_facade_missing",
      "contact-warning platform adapter scenario harness requires native platform adapter facade evaluation",
    ));
  } else if (input.native_platform_adapter_facade_evaluation.status !== "native_contact_warning_platform_adapter_facade_ready") {
    issues.push(issue(
      "native-platform-adapter-facade",
      "native_platform_adapter_facade_not_ready",
      "contact-warning platform adapter scenario harness requires ready native platform adapter facade evaluation",
    ));
  }

  for (const declaration of input.declarations) {
    if (typeof declaration.platform !== "string" || !isNativePlatform(declaration.platform)) {
      issues.push(issue("platform-adapter-scenario-harness", "unsupported_platform", "contact-warning platform adapter scenario harness uses unsupported platform", { platform: declaration.platform }));
      evaluateDeclaration(declaration, issues);
      continue;
    }

    if (seenPlatforms.has(declaration.platform)) {
      issues.push(issue("platform-adapter-scenario-harness", "duplicate_platform", "contact-warning platform adapter scenario harness platform is duplicated", { platform: declaration.platform }));
    }
    seenPlatforms.add(declaration.platform);
    evaluateDeclaration(declaration, issues);
  }

  for (const platform of DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS) {
    if (!seenPlatforms.has(platform)) {
      issues.push(issue("platform-adapter-scenario-harness", "platform_missing", "contact-warning platform adapter scenario harness is missing a required platform", { platform }));
    }
  }

  if (issues.length === 0) {
    return {
      status: "native_contact_warning_platform_adapter_scenario_harness_ready",
      dependency_status: "native_contact_warning_platform_adapter_facade_ready",
      issues: [],
    };
  }

  return {
    status: "not_ready",
    dependency_status: input.native_platform_adapter_facade_evaluation
      ? input.native_platform_adapter_facade_evaluation.status === "native_contact_warning_platform_adapter_facade_ready"
        ? "native_contact_warning_platform_adapter_facade_ready"
        : "not_ready"
      : "missing",
    issues,
  };
}
