import {
  DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF,
  DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS,
  type DeviceLifecycleContactWarningNativeActionKey,
  type DeviceLifecycleContactWarningNativeActionPlatform,
  type DeviceLifecycleContactWarningNativeActionStatus,
} from "./deviceLifecycleContactWarningNativeActionHarness.js";
import {
  type DeviceLifecycleContactWarningNativeUiState,
  type DeviceLifecycleContactWarningNativeUiScenario,
} from "./deviceLifecycleContactWarningNativeUiStateContract.js";
import {
  DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_SCREEN_UX_HARNESS_KIND,
  createDeviceLifecycleContactWarningNativeScreenUxHarnessFixtureSet,
  type DeviceLifecycleContactWarningNativeScreenUxFlow,
  type DeviceLifecycleContactWarningNativeScreenUxHarnessEvaluation,
} from "./deviceLifecycleContactWarningNativeScreenUxHarness.js";

export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FACADE_VERSION = 1;
export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FACADE_KIND =
  "device-lifecycle-contact-warning-native-platform-adapter-facade";
export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FACADE_FIXTURE_KIND =
  "device-lifecycle-contact-warning-native-platform-adapter-facade-fixtures";

export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_OPERATIONS = [
  "read_warning_inbox",
  "render_warning_detail",
  "refresh_send_blockers",
  "open_verification_surface",
  "request_destructive_confirmation",
  "show_local_trust_removal_progress",
  "remove_local_trust",
  "resolve_after_local_trust_removed_or_missing",
  "show_blocked_storage_error",
  "render_resolved_notice",
] as const;

export type DeviceLifecycleContactWarningNativePlatformAdapterOperation =
  typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_OPERATIONS[number];

export interface DeviceLifecycleContactWarningNativePlatformAdapterOperationContract {
  operation: DeviceLifecycleContactWarningNativePlatformAdapterOperation;
  operationKind: "read" | "render" | "guard" | "verification" | "confirmation" | "storage" | "resolve";
  localStorageScope: "warning_inbox" | "identity_trust" | "none";
  writesLocalStorage: "forbidden" | "seen_only" | "remove_trust" | "resolve_warning";
  requiresExplicitConfirmation: boolean;
  requiresLocalTrustRemovedOrMissing: boolean;
  mutatesLocalTrust: boolean;
  resolvesWarning: boolean;
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  telegramInitData: "forbidden" | "allowed";
  privateKeyMaterial: "forbidden" | "allowed";
}

export interface DeviceLifecycleContactWarningNativePlatformAdapterFlowBinding {
  scenario: DeviceLifecycleContactWarningNativeUiScenario;
  action: DeviceLifecycleContactWarningNativeActionKey;
  reducerTerminalState: DeviceLifecycleContactWarningNativeUiState;
  reducerStatus: DeviceLifecycleContactWarningNativeActionStatus;
  screenUxFlow: DeviceLifecycleContactWarningNativeScreenUxFlow;
  operations: readonly DeviceLifecycleContactWarningNativePlatformAdapterOperation[];
  primaryOperation: DeviceLifecycleContactWarningNativePlatformAdapterOperation;
  blocksSendWhileUnresolved: boolean;
  verificationSeenOnly: boolean;
  requiresExplicitConfirmation: boolean;
  localTrustProof: "not_required" | "removed" | "removed_or_missing" | "removal_failed";
  storageFailureBlocked: boolean;
  warningResolved: boolean;
  serverLifecycleMutation: "forbidden" | "allowed";
  silentTrustUpdate: "forbidden" | "allowed";
}

export interface DeviceLifecycleContactWarningNativePlatformAdapterFacadeDeclaration {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FACADE_VERSION;
  kind: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FACADE_KIND | string;
  platform: DeviceLifecycleContactWarningNativeActionPlatform | string;
  dependsOnScreenUxHarness: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_SCREEN_UX_HARNESS_KIND | string;
  actionFixtureRef: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF | string;
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  telegramInitData: "forbidden" | "allowed";
  privateKeyMaterial: "forbidden" | "allowed";
  operationContracts: readonly DeviceLifecycleContactWarningNativePlatformAdapterOperationContract[];
  flowBindings: readonly DeviceLifecycleContactWarningNativePlatformAdapterFlowBinding[];
  facadeSemantics: readonly string[];
  platformAdapters: readonly string[];
}

export type DeviceLifecycleContactWarningNativePlatformAdapterFacadeIssueStatus =
  | "native_screen_ux_harness_missing"
  | "native_screen_ux_harness_not_ready"
  | "platform_adapter_facade_version_mismatch"
  | "platform_adapter_facade_kind_mismatch"
  | "dependency_mismatch"
  | "action_fixture_ref_mismatch"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "network_or_mutation_allowed"
  | "telegram_init_data_allowed"
  | "private_key_material_allowed"
  | "operation_contract_missing"
  | "operation_contract_mismatch"
  | "flow_binding_missing"
  | "flow_binding_mismatch"
  | "screen_ux_flow_mismatch"
  | "facade_semantic_missing"
  | "platform_adapter_missing"
  | "verification_seen_only_missing"
  | "confirmation_operation_missing"
  | "local_trust_operation_missing"
  | "blocked_failure_operation_missing"
  | "send_blocker_missing"
  | "server_lifecycle_mutation_allowed"
  | "silent_trust_allowed";

export type DeviceLifecycleContactWarningNativePlatformAdapterFacadeComponent =
  | "native-screen-ux-harness"
  | "platform-adapter-facade";

export interface DeviceLifecycleContactWarningNativePlatformAdapterFacadeIssue {
  component: DeviceLifecycleContactWarningNativePlatformAdapterFacadeComponent;
  status: DeviceLifecycleContactWarningNativePlatformAdapterFacadeIssueStatus;
  detail: string;
  platform?: DeviceLifecycleContactWarningNativeActionPlatform | string;
  scenario?: DeviceLifecycleContactWarningNativeUiScenario | string;
  action?: DeviceLifecycleContactWarningNativeActionKey | string;
  operation?: DeviceLifecycleContactWarningNativePlatformAdapterOperation | string;
}

export interface DeviceLifecycleContactWarningNativePlatformAdapterFacadeInput {
  declarations: readonly DeviceLifecycleContactWarningNativePlatformAdapterFacadeDeclaration[];
  native_screen_ux_harness_evaluation?: DeviceLifecycleContactWarningNativeScreenUxHarnessEvaluation;
}

export type DeviceLifecycleContactWarningNativePlatformAdapterFacadeEvaluation =
  | {
      status: "native_contact_warning_platform_adapter_facade_ready";
      dependency_status: "native_contact_warning_screen_ux_harness_ready";
      issues: [];
    }
  | {
      status: "not_ready";
      dependency_status: "missing" | "not_ready" | "native_contact_warning_screen_ux_harness_ready";
      issues: DeviceLifecycleContactWarningNativePlatformAdapterFacadeIssue[];
    };

export interface DeviceLifecycleContactWarningNativePlatformAdapterFacadeNegativeFixtureCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleContactWarningNativePlatformAdapterFacadeIssueStatus[];
}

export interface DeviceLifecycleContactWarningNativePlatformAdapterFacadeFixtureSet {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FACADE_VERSION;
  kind: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FACADE_FIXTURE_KIND;
  required_dependency_status: "native_contact_warning_screen_ux_harness_ready";
  required_platforms: readonly DeviceLifecycleContactWarningNativeActionPlatform[];
  required_operation_contracts: readonly DeviceLifecycleContactWarningNativePlatformAdapterOperationContract[];
  required_flow_bindings: readonly DeviceLifecycleContactWarningNativePlatformAdapterFlowBinding[];
  required_facade_semantics: readonly string[];
  required_platform_adapters: Readonly<Record<DeviceLifecycleContactWarningNativeActionPlatform, readonly string[]>>;
  negative_fixture_cases: readonly DeviceLifecycleContactWarningNativePlatformAdapterFacadeNegativeFixtureCase[];
}

const REQUIRED_OPERATION_CONTRACTS: readonly DeviceLifecycleContactWarningNativePlatformAdapterOperationContract[] = [
  operation("read_warning_inbox", "read", "warning_inbox", "forbidden", false, false, false, false),
  operation("render_warning_detail", "render", "none", "forbidden", false, false, false, false),
  operation("refresh_send_blockers", "guard", "warning_inbox", "forbidden", false, false, false, false),
  operation("open_verification_surface", "verification", "warning_inbox", "seen_only", false, false, false, false),
  operation("request_destructive_confirmation", "confirmation", "none", "forbidden", true, false, false, false),
  operation("show_local_trust_removal_progress", "render", "none", "forbidden", true, false, false, false),
  operation("remove_local_trust", "storage", "identity_trust", "remove_trust", true, false, true, false),
  operation("resolve_after_local_trust_removed_or_missing", "resolve", "warning_inbox", "resolve_warning", true, true, false, true),
  operation("show_blocked_storage_error", "render", "none", "forbidden", true, false, false, false),
  operation("render_resolved_notice", "render", "none", "forbidden", false, false, false, false),
];

const REQUIRED_FACADE_SEMANTICS = [
  "platform adapter facade is local-only",
  "reads public contact-warning inbox metadata",
  "refreshes send blockers before action",
  "verification adapters are seen-only",
  "destructive adapters require explicit confirmation",
  "local trust removal precedes warning resolution",
  "storage failures remain blocked",
  "no server lifecycle mutation",
  "no silent trust update",
  "no Telegram init data",
  "no private key material",
] as const;

const REQUIRED_PLATFORM_ADAPTERS: Readonly<Record<
  DeviceLifecycleContactWarningNativeActionPlatform,
  readonly string[]
>> = {
  android: [
    "AndroidContactWarningPlatformAdapterFacade",
    "AndroidContactWarningInboxReader",
    "AndroidContactWarningVerificationNavigator",
    "AndroidContactWarningLocalTrustStore",
  ],
  ios: [
    "IosContactWarningPlatformAdapterFacade",
    "IosContactWarningInboxReader",
    "IosContactWarningVerificationNavigator",
    "IosContactWarningLocalTrustStore",
  ],
  desktop: [
    "DesktopContactWarningPlatformAdapterFacade",
    "DesktopContactWarningInboxReader",
    "DesktopContactWarningVerificationNavigator",
    "DesktopContactWarningLocalTrustStore",
  ],
};

function operation(
  operationName: DeviceLifecycleContactWarningNativePlatformAdapterOperation,
  operationKind: DeviceLifecycleContactWarningNativePlatformAdapterOperationContract["operationKind"],
  localStorageScope: DeviceLifecycleContactWarningNativePlatformAdapterOperationContract["localStorageScope"],
  writesLocalStorage: DeviceLifecycleContactWarningNativePlatformAdapterOperationContract["writesLocalStorage"],
  requiresExplicitConfirmation: boolean,
  requiresLocalTrustRemovedOrMissing: boolean,
  mutatesLocalTrust: boolean,
  resolvesWarning: boolean,
): DeviceLifecycleContactWarningNativePlatformAdapterOperationContract {
  return {
    operation: operationName,
    operationKind,
    localStorageScope,
    writesLocalStorage,
    requiresExplicitConfirmation,
    requiresLocalTrustRemovedOrMissing,
    mutatesLocalTrust,
    resolvesWarning,
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    telegramInitData: "forbidden",
    privateKeyMaterial: "forbidden",
  };
}

function requiredScreenUxFlows(): readonly DeviceLifecycleContactWarningNativeScreenUxFlow[] {
  return createDeviceLifecycleContactWarningNativeScreenUxHarnessFixtureSet().required_flows;
}

function screenFlow(
  scenario: DeviceLifecycleContactWarningNativeUiScenario,
): DeviceLifecycleContactWarningNativeScreenUxFlow {
  const flow = requiredScreenUxFlows().find((candidate) => candidate.scenario === scenario);
  if (!flow) {
    throw new Error(`missing contact-warning screen UX flow for platform adapter facade: ${scenario}`);
  }
  return cloneFlow(flow);
}

function flowBinding(
  scenario: DeviceLifecycleContactWarningNativeUiScenario,
  operations: readonly DeviceLifecycleContactWarningNativePlatformAdapterOperation[],
  options: Pick<
    DeviceLifecycleContactWarningNativePlatformAdapterFlowBinding,
    "localTrustProof" | "storageFailureBlocked" | "warningResolved"
  >,
): DeviceLifecycleContactWarningNativePlatformAdapterFlowBinding {
  const uxFlow = screenFlow(scenario);
  return {
    scenario,
    action: uxFlow.action,
    reducerTerminalState: uxFlow.reducerTerminalState,
    reducerStatus: uxFlow.reducerStatus,
    screenUxFlow: uxFlow,
    operations,
    primaryOperation: operations[operations.length - 1] ?? "render_warning_detail",
    blocksSendWhileUnresolved: uxFlow.blocksSendWhileUnresolved,
    verificationSeenOnly: uxFlow.verificationSeenOnly,
    requiresExplicitConfirmation: uxFlow.requiresExplicitConfirmation,
    serverLifecycleMutation: "forbidden",
    silentTrustUpdate: "forbidden",
    ...options,
  };
}

const REQUIRED_FLOW_BINDINGS: readonly DeviceLifecycleContactWarningNativePlatformAdapterFlowBinding[] = [
  flowBinding(
    "verify_new_device_seen_only",
    ["read_warning_inbox", "render_warning_detail", "refresh_send_blockers", "open_verification_surface"],
    {
      localTrustProof: "not_required",
      storageFailureBlocked: false,
      warningResolved: false,
    },
  ),
  flowBinding(
    "reverify_account_seen_only",
    ["read_warning_inbox", "render_warning_detail", "refresh_send_blockers", "open_verification_surface"],
    {
      localTrustProof: "not_required",
      storageFailureBlocked: false,
      warningResolved: false,
    },
  ),
  flowBinding(
    "revoked_device_requires_confirmation",
    ["read_warning_inbox", "render_warning_detail", "refresh_send_blockers", "request_destructive_confirmation"],
    {
      localTrustProof: "not_required",
      storageFailureBlocked: false,
      warningResolved: false,
    },
  ),
  flowBinding(
    "revoked_device_confirmed_removes_trust",
    [
      "read_warning_inbox",
      "render_warning_detail",
      "refresh_send_blockers",
      "request_destructive_confirmation",
      "show_local_trust_removal_progress",
      "remove_local_trust",
      "resolve_after_local_trust_removed_or_missing",
      "render_resolved_notice",
    ],
    {
      localTrustProof: "removed",
      storageFailureBlocked: false,
      warningResolved: true,
    },
  ),
  flowBinding(
    "lost_device_confirmed_missing_trust_resolves",
    [
      "read_warning_inbox",
      "render_warning_detail",
      "refresh_send_blockers",
      "request_destructive_confirmation",
      "show_local_trust_removal_progress",
      "remove_local_trust",
      "resolve_after_local_trust_removed_or_missing",
      "render_resolved_notice",
    ],
    {
      localTrustProof: "removed_or_missing",
      storageFailureBlocked: false,
      warningResolved: true,
    },
  ),
  flowBinding(
    "revoked_device_storage_failure_blocks",
    [
      "read_warning_inbox",
      "render_warning_detail",
      "refresh_send_blockers",
      "request_destructive_confirmation",
      "show_local_trust_removal_progress",
      "remove_local_trust",
      "show_blocked_storage_error",
    ],
    {
      localTrustProof: "removal_failed",
      storageFailureBlocked: true,
      warningResolved: false,
    },
  ),
];

function cloneFlow(
  flow: DeviceLifecycleContactWarningNativeScreenUxFlow,
): DeviceLifecycleContactWarningNativeScreenUxFlow {
  return {
    ...flow,
    surfaces: [...flow.surfaces],
  };
}

function cloneOperation(
  contract: DeviceLifecycleContactWarningNativePlatformAdapterOperationContract,
): DeviceLifecycleContactWarningNativePlatformAdapterOperationContract {
  return { ...contract };
}

function cloneFlowBinding(
  binding: DeviceLifecycleContactWarningNativePlatformAdapterFlowBinding,
): DeviceLifecycleContactWarningNativePlatformAdapterFlowBinding {
  return {
    ...binding,
    operations: [...binding.operations],
    screenUxFlow: cloneFlow(binding.screenUxFlow),
  };
}

function platformDeclaration(
  platform: DeviceLifecycleContactWarningNativeActionPlatform,
): DeviceLifecycleContactWarningNativePlatformAdapterFacadeDeclaration {
  return {
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FACADE_VERSION,
    kind: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FACADE_KIND,
    platform,
    dependsOnScreenUxHarness: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_SCREEN_UX_HARNESS_KIND,
    actionFixtureRef: DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF,
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    telegramInitData: "forbidden",
    privateKeyMaterial: "forbidden",
    operationContracts: REQUIRED_OPERATION_CONTRACTS.map(cloneOperation),
    flowBindings: REQUIRED_FLOW_BINDINGS.map(cloneFlowBinding),
    facadeSemantics: REQUIRED_FACADE_SEMANTICS,
    platformAdapters: REQUIRED_PLATFORM_ADAPTERS[platform],
  };
}

export function createDeviceLifecycleContactWarningNativePlatformAdapterFacadeReferenceDeclarations():
  DeviceLifecycleContactWarningNativePlatformAdapterFacadeDeclaration[] {
  return DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS.map(platformDeclaration);
}

export function createDeviceLifecycleContactWarningNativePlatformAdapterFacadeFixtureSet():
  DeviceLifecycleContactWarningNativePlatformAdapterFacadeFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FACADE_VERSION,
    kind: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FACADE_FIXTURE_KIND,
    required_dependency_status: "native_contact_warning_screen_ux_harness_ready",
    required_platforms: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS,
    required_operation_contracts: REQUIRED_OPERATION_CONTRACTS.map(cloneOperation),
    required_flow_bindings: REQUIRED_FLOW_BINDINGS.map(cloneFlowBinding),
    required_facade_semantics: REQUIRED_FACADE_SEMANTICS,
    required_platform_adapters: REQUIRED_PLATFORM_ADAPTERS,
    negative_fixture_cases: [
      {
        name: "missing-screen-ux-harness",
        expected_issue_statuses: ["native_screen_ux_harness_missing"],
      },
      {
        name: "screen-ux-harness-not-ready",
        expected_issue_statuses: ["native_screen_ux_harness_not_ready"],
      },
      {
        name: "missing-desktop-platform-adapter",
        expected_issue_statuses: ["platform_missing"],
      },
      {
        name: "verification-resolves-through-adapter",
        expected_issue_statuses: ["verification_seen_only_missing", "flow_binding_mismatch"],
      },
      {
        name: "revoked-without-confirmation-operation",
        expected_issue_statuses: ["confirmation_operation_missing", "flow_binding_mismatch"],
      },
      {
        name: "revoked-resolves-without-local-trust-operation",
        expected_issue_statuses: ["local_trust_operation_missing", "flow_binding_mismatch"],
      },
      {
        name: "storage-failure-resolves",
        expected_issue_statuses: ["blocked_failure_operation_missing", "flow_binding_mismatch"],
      },
      {
        name: "android-network-enabled",
        expected_issue_statuses: ["network_or_mutation_allowed"],
      },
    ],
  };
}

function issue(
  component: DeviceLifecycleContactWarningNativePlatformAdapterFacadeComponent,
  status: DeviceLifecycleContactWarningNativePlatformAdapterFacadeIssueStatus,
  detail: string,
  options: {
    platform?: DeviceLifecycleContactWarningNativeActionPlatform | string;
    scenario?: DeviceLifecycleContactWarningNativeUiScenario | string;
    action?: DeviceLifecycleContactWarningNativeActionKey | string;
    operation?: DeviceLifecycleContactWarningNativePlatformAdapterOperation | string;
  } = {},
): DeviceLifecycleContactWarningNativePlatformAdapterFacadeIssue {
  return { component, status, detail, ...options };
}

function isNativePlatform(value: string): value is DeviceLifecycleContactWarningNativeActionPlatform {
  return DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS.includes(
    value as DeviceLifecycleContactWarningNativeActionPlatform,
  );
}

function sameJson(left: unknown, right: unknown): boolean {
  return JSON.stringify(left) === JSON.stringify(right);
}

function operationIndex(
  binding: DeviceLifecycleContactWarningNativePlatformAdapterFlowBinding,
  operationName: DeviceLifecycleContactWarningNativePlatformAdapterOperation,
): number {
  return binding.operations.indexOf(operationName);
}

function hasOperation(
  binding: DeviceLifecycleContactWarningNativePlatformAdapterFlowBinding,
  operationName: DeviceLifecycleContactWarningNativePlatformAdapterOperation,
): boolean {
  return operationIndex(binding, operationName) !== -1;
}

function evaluateOperationContract(
  platform: DeviceLifecycleContactWarningNativeActionPlatform | string,
  contract: DeviceLifecycleContactWarningNativePlatformAdapterOperationContract,
  issues: DeviceLifecycleContactWarningNativePlatformAdapterFacadeIssue[],
): void {
  if (contract.networkAccess !== "forbidden" || contract.productionMutation !== "forbidden") {
    issues.push(issue(
      "platform-adapter-facade",
      "network_or_mutation_allowed",
      "contact-warning platform adapter operation must not allow network access or production mutation",
      { platform, operation: contract.operation },
    ));
  }

  if (contract.telegramInitData !== "forbidden") {
    issues.push(issue(
      "platform-adapter-facade",
      "telegram_init_data_allowed",
      "contact-warning platform adapter operation must not depend on Telegram init data",
      { platform, operation: contract.operation },
    ));
  }

  if (contract.privateKeyMaterial !== "forbidden") {
    issues.push(issue(
      "platform-adapter-facade",
      "private_key_material_allowed",
      "contact-warning platform adapter operation must not carry private key material",
      { platform, operation: contract.operation },
    ));
  }
}

function evaluateFlowInvariants(
  platform: DeviceLifecycleContactWarningNativeActionPlatform | string,
  binding: DeviceLifecycleContactWarningNativePlatformAdapterFlowBinding,
  issues: DeviceLifecycleContactWarningNativePlatformAdapterFacadeIssue[],
): void {
  if (!binding.warningResolved && binding.blocksSendWhileUnresolved !== true) {
    issues.push(issue(
      "platform-adapter-facade",
      "send_blocker_missing",
      "contact-warning platform adapter facade must keep sends blocked while warning is unresolved",
      { platform, action: binding.action, scenario: binding.scenario },
    ));
  }

  if (binding.action === "verify_new_device" || binding.action === "reverify_account") {
    if (
      binding.verificationSeenOnly !== true ||
      binding.warningResolved ||
      hasOperation(binding, "remove_local_trust") ||
      hasOperation(binding, "resolve_after_local_trust_removed_or_missing") ||
      hasOperation(binding, "render_resolved_notice")
    ) {
      issues.push(issue(
        "platform-adapter-facade",
        "verification_seen_only_missing",
        "verification platform adapters must open verification only and must not resolve or change trust",
        { platform, action: binding.action, scenario: binding.scenario },
      ));
    }
  }

  if (binding.action === "stop_using_revoked_device" || binding.action === "review_lost_device") {
    const confirmationIndex = operationIndex(binding, "request_destructive_confirmation");
    const localTrustIndex = operationIndex(binding, "remove_local_trust");
    if (
      binding.requiresExplicitConfirmation !== true ||
      confirmationIndex === -1 ||
      (localTrustIndex !== -1 && confirmationIndex > localTrustIndex)
    ) {
      issues.push(issue(
        "platform-adapter-facade",
        "confirmation_operation_missing",
        "destructive contact-warning platform adapters must require explicit confirmation before local trust changes",
        { platform, action: binding.action, scenario: binding.scenario },
      ));
    }
  }

  if (binding.warningResolved) {
    const localTrustIndex = operationIndex(binding, "remove_local_trust");
    const resolveIndex = operationIndex(binding, "resolve_after_local_trust_removed_or_missing");
    if (
      localTrustIndex === -1 ||
      resolveIndex === -1 ||
      localTrustIndex > resolveIndex ||
      binding.localTrustProof === "not_required" ||
      binding.localTrustProof === "removal_failed"
    ) {
      issues.push(issue(
        "platform-adapter-facade",
        "local_trust_operation_missing",
        "resolved destructive adapters must remove or prove missing local trust before warning resolution",
        { platform, action: binding.action, scenario: binding.scenario },
      ));
    }
  }

  if (binding.reducerStatus === "blocked" || binding.storageFailureBlocked) {
    if (
      !hasOperation(binding, "show_blocked_storage_error") ||
      hasOperation(binding, "resolve_after_local_trust_removed_or_missing") ||
      binding.warningResolved ||
      binding.localTrustProof !== "removal_failed"
    ) {
      issues.push(issue(
        "platform-adapter-facade",
        "blocked_failure_operation_missing",
        "storage-failure adapters must show a blocked error and must not resolve the warning",
        { platform, action: binding.action, scenario: binding.scenario },
      ));
    }
  }

  if (binding.serverLifecycleMutation !== "forbidden") {
    issues.push(issue(
      "platform-adapter-facade",
      "server_lifecycle_mutation_allowed",
      "contact-warning platform adapter facade must not mutate server lifecycle state",
      { platform, action: binding.action, scenario: binding.scenario },
    ));
  }

  if (binding.silentTrustUpdate !== "forbidden") {
    issues.push(issue(
      "platform-adapter-facade",
      "silent_trust_allowed",
      "contact-warning platform adapter facade must not silently update trust",
      { platform, action: binding.action, scenario: binding.scenario },
    ));
  }
}

function evaluateDeclaration(
  declaration: DeviceLifecycleContactWarningNativePlatformAdapterFacadeDeclaration,
  issues: DeviceLifecycleContactWarningNativePlatformAdapterFacadeIssue[],
): void {
  const platform = declaration.platform;

  if (declaration.v !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FACADE_VERSION) {
    issues.push(issue("platform-adapter-facade", "platform_adapter_facade_version_mismatch", "contact-warning platform adapter facade version mismatch", { platform }));
  }

  if (declaration.kind !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FACADE_KIND) {
    issues.push(issue("platform-adapter-facade", "platform_adapter_facade_kind_mismatch", "contact-warning platform adapter facade kind mismatch", { platform }));
  }

  if (declaration.dependsOnScreenUxHarness !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_SCREEN_UX_HARNESS_KIND) {
    issues.push(issue("platform-adapter-facade", "dependency_mismatch", "contact-warning platform adapter facade must depend on the screen UX harness", { platform }));
  }

  if (declaration.actionFixtureRef !== DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF) {
    issues.push(issue("platform-adapter-facade", "action_fixture_ref_mismatch", "contact-warning platform adapter facade must reference the action fixture", { platform }));
  }

  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(issue("platform-adapter-facade", "network_or_mutation_allowed", "contact-warning platform adapter facade must not allow network access or production mutation", { platform }));
  }

  if (declaration.telegramInitData !== "forbidden") {
    issues.push(issue("platform-adapter-facade", "telegram_init_data_allowed", "contact-warning platform adapter facade must not depend on Telegram init data", { platform }));
  }

  if (declaration.privateKeyMaterial !== "forbidden") {
    issues.push(issue("platform-adapter-facade", "private_key_material_allowed", "contact-warning platform adapter facade must not carry private key material", { platform }));
  }

  for (const semantic of REQUIRED_FACADE_SEMANTICS) {
    if (!declaration.facadeSemantics.includes(semantic)) {
      issues.push(issue("platform-adapter-facade", "facade_semantic_missing", "contact-warning platform adapter facade is missing a required semantic", { platform }));
    }
  }

  if (typeof platform === "string" && isNativePlatform(platform)) {
    for (const platformAdapter of REQUIRED_PLATFORM_ADAPTERS[platform]) {
      if (!declaration.platformAdapters.includes(platformAdapter)) {
        issues.push(issue("platform-adapter-facade", "platform_adapter_missing", "contact-warning platform adapter facade is missing a platform adapter marker", { platform }));
      }
    }
  }

  for (const required of REQUIRED_OPERATION_CONTRACTS) {
    const declared = declaration.operationContracts.find((contract) => contract.operation === required.operation);
    if (!declared) {
      issues.push(issue("platform-adapter-facade", "operation_contract_missing", "contact-warning platform adapter facade is missing an operation contract", {
        platform,
        operation: required.operation,
      }));
      continue;
    }

    if (!sameJson(declared, required)) {
      issues.push(issue("platform-adapter-facade", "operation_contract_mismatch", "contact-warning platform adapter facade operation contract drifted", {
        platform,
        operation: required.operation,
      }));
    }

    evaluateOperationContract(platform, declared, issues);
  }

  const requiredScreenFlows = requiredScreenUxFlows();
  for (const required of REQUIRED_FLOW_BINDINGS) {
    const declared = declaration.flowBindings.find((binding) => binding.scenario === required.scenario);
    if (!declared) {
      issues.push(issue("platform-adapter-facade", "flow_binding_missing", "contact-warning platform adapter facade is missing a flow binding", {
        platform,
        action: required.action,
        scenario: required.scenario,
      }));
      continue;
    }

    if (!sameJson(declared, required)) {
      issues.push(issue("platform-adapter-facade", "flow_binding_mismatch", "contact-warning platform adapter facade flow binding drifted", {
        platform,
        action: required.action,
        scenario: required.scenario,
      }));
    }

    const screenUxFlow = requiredScreenFlows.find((flow) => flow.scenario === required.scenario);
    if (
      !screenUxFlow ||
      !sameJson(declared.screenUxFlow, screenUxFlow) ||
      declared.reducerTerminalState !== declared.screenUxFlow.reducerTerminalState ||
      declared.reducerStatus !== declared.screenUxFlow.reducerStatus ||
      declared.warningResolved !== declared.screenUxFlow.warningResolved
    ) {
      issues.push(issue("platform-adapter-facade", "screen_ux_flow_mismatch", "contact-warning platform adapter facade must bind to canonical screen UX flow", {
        platform,
        action: declared.action,
        scenario: declared.scenario,
      }));
    }

    evaluateFlowInvariants(platform, declared, issues);
  }
}

export function evaluateDeviceLifecycleContactWarningNativePlatformAdapterFacade(
  input: DeviceLifecycleContactWarningNativePlatformAdapterFacadeInput,
): DeviceLifecycleContactWarningNativePlatformAdapterFacadeEvaluation {
  const issues: DeviceLifecycleContactWarningNativePlatformAdapterFacadeIssue[] = [];
  const seenPlatforms = new Set<DeviceLifecycleContactWarningNativeActionPlatform>();

  if (!input.native_screen_ux_harness_evaluation) {
    issues.push(issue(
      "native-screen-ux-harness",
      "native_screen_ux_harness_missing",
      "contact-warning platform adapter facade requires native screen UX harness evaluation",
    ));
  } else if (input.native_screen_ux_harness_evaluation.status !== "native_contact_warning_screen_ux_harness_ready") {
    issues.push(issue(
      "native-screen-ux-harness",
      "native_screen_ux_harness_not_ready",
      "contact-warning platform adapter facade requires ready native screen UX harness evaluation",
    ));
  }

  for (const declaration of input.declarations) {
    if (typeof declaration.platform !== "string" || !isNativePlatform(declaration.platform)) {
      issues.push(issue("platform-adapter-facade", "unsupported_platform", "contact-warning platform adapter facade uses unsupported platform", { platform: declaration.platform }));
      evaluateDeclaration(declaration, issues);
      continue;
    }

    if (seenPlatforms.has(declaration.platform)) {
      issues.push(issue("platform-adapter-facade", "duplicate_platform", "contact-warning platform adapter facade platform is duplicated", { platform: declaration.platform }));
    }
    seenPlatforms.add(declaration.platform);
    evaluateDeclaration(declaration, issues);
  }

  for (const platform of DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS) {
    if (!seenPlatforms.has(platform)) {
      issues.push(issue("platform-adapter-facade", "platform_missing", "contact-warning platform adapter facade is missing a required platform", { platform }));
    }
  }

  if (issues.length === 0) {
    return {
      status: "native_contact_warning_platform_adapter_facade_ready",
      dependency_status: "native_contact_warning_screen_ux_harness_ready",
      issues: [],
    };
  }

  return {
    status: "not_ready",
    dependency_status: input.native_screen_ux_harness_evaluation
      ? input.native_screen_ux_harness_evaluation.status === "native_contact_warning_screen_ux_harness_ready"
        ? "native_contact_warning_screen_ux_harness_ready"
        : "not_ready"
      : "missing",
    issues,
  };
}
