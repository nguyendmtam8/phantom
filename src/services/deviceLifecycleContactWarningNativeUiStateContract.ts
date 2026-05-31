import {
  DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF,
  DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_HARNESS_KIND,
  DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_KEYS,
  DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS,
  type DeviceLifecycleContactWarningNativeActionHarnessEvaluation,
  type DeviceLifecycleContactWarningNativeActionKey,
  type DeviceLifecycleContactWarningNativeActionPlatform,
  type DeviceLifecycleContactWarningNativeActionStatus,
} from "./deviceLifecycleContactWarningNativeActionHarness.js";

export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_UI_STATE_CONTRACT_VERSION = 1;
export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_UI_STATE_CONTRACT_KIND =
  "device-lifecycle-contact-warning-native-ui-state-contract";
export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_UI_STATE_CONTRACT_FIXTURE_KIND =
  "device-lifecycle-contact-warning-native-ui-state-contract-fixtures";

export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_UI_STATES = [
  "inbox_warning_visible",
  "verification_surface_open",
  "confirmation_prompt_visible",
  "local_trust_removal_pending",
  "warning_resolved",
  "blocked_error_visible",
  "unchanged_notice_visible",
] as const;

export type DeviceLifecycleContactWarningNativeUiState =
  typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_UI_STATES[number];

export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_UI_SCENARIOS = [
  "verify_new_device_seen_only",
  "reverify_account_seen_only",
  "revoked_device_requires_confirmation",
  "revoked_device_confirmed_removes_trust",
  "lost_device_confirmed_missing_trust_resolves",
  "revoked_device_storage_failure_blocks",
] as const;

export type DeviceLifecycleContactWarningNativeUiScenario =
  typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_UI_SCENARIOS[number];

export interface DeviceLifecycleContactWarningNativeUiTransition {
  from: DeviceLifecycleContactWarningNativeUiState | string;
  to: DeviceLifecycleContactWarningNativeUiState | string;
  event: string;
}

export interface DeviceLifecycleContactWarningNativeUiActionContract {
  action: DeviceLifecycleContactWarningNativeActionKey;
  startState: "inbox_warning_visible" | string;
  terminalStatus: DeviceLifecycleContactWarningNativeActionStatus | string;
  terminalState: DeviceLifecycleContactWarningNativeUiState | string;
  visibleStates: readonly (DeviceLifecycleContactWarningNativeUiState | string)[];
  transitions: readonly DeviceLifecycleContactWarningNativeUiTransition[];
  forbiddenBypassTransitions: readonly DeviceLifecycleContactWarningNativeUiTransition[];
  requiresExplicitConfirmation: boolean;
  confirmationReason?: "revoked_device" | "lost_device";
  resolution?: "removed_revoked_device" | "reviewed_lost_device";
  opensVerificationSurface: boolean;
  seenOnlyUntilVerified: boolean;
  resolvesOnTap: boolean;
  localTrustRemovalBeforeResolve: boolean;
  blocksOnTrustRemovalFailure: boolean;
  serverLifecycleMutation: "forbidden" | "allowed";
  silentTrustUpdate: "forbidden" | "allowed";
}

export type DeviceLifecycleContactWarningNativeUiActionContracts =
  Readonly<Record<
    DeviceLifecycleContactWarningNativeActionKey,
    DeviceLifecycleContactWarningNativeUiActionContract
  >>;

export interface DeviceLifecycleContactWarningNativeUiScenarioTrace {
  scenario: DeviceLifecycleContactWarningNativeUiScenario;
  action: DeviceLifecycleContactWarningNativeActionKey;
  expectedStatus: DeviceLifecycleContactWarningNativeActionStatus;
  expectedTerminalState: DeviceLifecycleContactWarningNativeUiState;
}

export interface DeviceLifecycleContactWarningNativeUiStateDeclaration {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_UI_STATE_CONTRACT_VERSION;
  kind: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_UI_STATE_CONTRACT_KIND | string;
  platform: DeviceLifecycleContactWarningNativeActionPlatform | string;
  dependsOnActionHarness: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_HARNESS_KIND | string;
  actionFixtureRef: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF | string;
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  telegramInitData: "forbidden" | "allowed";
  privateKeyMaterial: "forbidden" | "allowed";
  states: readonly (DeviceLifecycleContactWarningNativeUiState | string)[];
  actions: Partial<Record<
    DeviceLifecycleContactWarningNativeActionKey,
    DeviceLifecycleContactWarningNativeUiActionContract
  >>;
  scenarioTraces: readonly DeviceLifecycleContactWarningNativeUiScenarioTrace[];
  platformSurfaces: readonly string[];
}

export type DeviceLifecycleContactWarningNativeUiStateIssueStatus =
  | "native_action_harness_missing"
  | "native_action_harness_not_ready"
  | "ui_state_version_mismatch"
  | "ui_state_kind_mismatch"
  | "dependency_mismatch"
  | "action_fixture_ref_mismatch"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "network_or_mutation_allowed"
  | "telegram_init_data_allowed"
  | "private_key_material_allowed"
  | "state_missing"
  | "action_missing"
  | "action_contract_mismatch"
  | "transition_missing"
  | "forbidden_bypass_missing"
  | "confirmation_state_missing"
  | "verification_seen_only_missing"
  | "local_trust_removal_missing"
  | "blocked_failure_state_missing"
  | "server_lifecycle_mutation_allowed"
  | "silent_trust_allowed"
  | "scenario_trace_missing"
  | "platform_surface_missing";

export type DeviceLifecycleContactWarningNativeUiStateComponent =
  | "native-action-harness"
  | "platform-ui-state";

export interface DeviceLifecycleContactWarningNativeUiStateIssue {
  component: DeviceLifecycleContactWarningNativeUiStateComponent;
  status: DeviceLifecycleContactWarningNativeUiStateIssueStatus;
  detail: string;
  platform?: DeviceLifecycleContactWarningNativeActionPlatform | string;
  action?: DeviceLifecycleContactWarningNativeActionKey | string;
  state?: DeviceLifecycleContactWarningNativeUiState | string;
  scenario?: DeviceLifecycleContactWarningNativeUiScenario | string;
}

export interface DeviceLifecycleContactWarningNativeUiStateInput {
  declarations: readonly DeviceLifecycleContactWarningNativeUiStateDeclaration[];
  native_action_harness_evaluation?: DeviceLifecycleContactWarningNativeActionHarnessEvaluation;
}

export type DeviceLifecycleContactWarningNativeUiStateEvaluation =
  | {
      status: "native_contact_warning_ui_state_contract_ready";
      dependency_status: "native_contact_warning_action_harness_ready";
      issues: [];
    }
  | {
      status: "not_ready";
      dependency_status: "missing" | "not_ready" | "native_contact_warning_action_harness_ready";
      issues: DeviceLifecycleContactWarningNativeUiStateIssue[];
    };

export interface DeviceLifecycleContactWarningNativeUiStateNegativeFixtureCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleContactWarningNativeUiStateIssueStatus[];
}

export interface DeviceLifecycleContactWarningNativeUiStateFixtureSet {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_UI_STATE_CONTRACT_VERSION;
  kind: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_UI_STATE_CONTRACT_FIXTURE_KIND;
  required_dependency_status: "native_contact_warning_action_harness_ready";
  required_platforms: readonly DeviceLifecycleContactWarningNativeActionPlatform[];
  required_states: readonly DeviceLifecycleContactWarningNativeUiState[];
  required_actions: DeviceLifecycleContactWarningNativeUiActionContracts;
  required_scenario_traces: readonly DeviceLifecycleContactWarningNativeUiScenarioTrace[];
  required_platform_surfaces: Readonly<Record<DeviceLifecycleContactWarningNativeActionPlatform, readonly string[]>>;
  negative_fixture_cases: readonly DeviceLifecycleContactWarningNativeUiStateNegativeFixtureCase[];
}

const REQUIRED_TRANSITIONS = {
  verify_new_device: [
    { from: "inbox_warning_visible", to: "verification_surface_open", event: "open_verification" },
  ],
  stop_using_revoked_device: [
    { from: "inbox_warning_visible", to: "confirmation_prompt_visible", event: "request_confirmation" },
    { from: "confirmation_prompt_visible", to: "local_trust_removal_pending", event: "confirm_revoked_device" },
    { from: "local_trust_removal_pending", to: "warning_resolved", event: "local_trust_removed" },
    { from: "local_trust_removal_pending", to: "blocked_error_visible", event: "local_trust_removal_failed" },
  ],
  review_lost_device: [
    { from: "inbox_warning_visible", to: "confirmation_prompt_visible", event: "request_confirmation" },
    { from: "confirmation_prompt_visible", to: "local_trust_removal_pending", event: "confirm_lost_device" },
    { from: "local_trust_removal_pending", to: "warning_resolved", event: "local_trust_removed_or_missing" },
    { from: "local_trust_removal_pending", to: "blocked_error_visible", event: "local_trust_removal_failed" },
  ],
  reverify_account: [
    { from: "inbox_warning_visible", to: "verification_surface_open", event: "open_verification" },
  ],
} as const satisfies DeviceLifecycleContactWarningNativeUiActionContracts extends never
  ? never
  : Readonly<Record<DeviceLifecycleContactWarningNativeActionKey, readonly DeviceLifecycleContactWarningNativeUiTransition[]>>;

const FORBIDDEN_BYPASS_TRANSITIONS = {
  verify_new_device: [
    { from: "inbox_warning_visible", to: "warning_resolved", event: "forbidden_tap_resolve" },
  ],
  stop_using_revoked_device: [
    { from: "inbox_warning_visible", to: "warning_resolved", event: "forbidden_no_confirmation" },
    { from: "confirmation_prompt_visible", to: "warning_resolved", event: "forbidden_no_local_trust_removal" },
  ],
  review_lost_device: [
    { from: "inbox_warning_visible", to: "warning_resolved", event: "forbidden_no_confirmation" },
    { from: "confirmation_prompt_visible", to: "warning_resolved", event: "forbidden_no_local_trust_removal" },
  ],
  reverify_account: [
    { from: "inbox_warning_visible", to: "warning_resolved", event: "forbidden_tap_resolve" },
  ],
} as const satisfies Readonly<Record<DeviceLifecycleContactWarningNativeActionKey, readonly DeviceLifecycleContactWarningNativeUiTransition[]>>;

const REQUIRED_ACTIONS: DeviceLifecycleContactWarningNativeUiActionContracts = {
  verify_new_device: {
    action: "verify_new_device",
    startState: "inbox_warning_visible",
    terminalStatus: "verification_required",
    terminalState: "verification_surface_open",
    visibleStates: ["inbox_warning_visible", "verification_surface_open"],
    transitions: REQUIRED_TRANSITIONS.verify_new_device,
    forbiddenBypassTransitions: FORBIDDEN_BYPASS_TRANSITIONS.verify_new_device,
    requiresExplicitConfirmation: false,
    opensVerificationSurface: true,
    seenOnlyUntilVerified: true,
    resolvesOnTap: false,
    localTrustRemovalBeforeResolve: false,
    blocksOnTrustRemovalFailure: false,
    serverLifecycleMutation: "forbidden",
    silentTrustUpdate: "forbidden",
  },
  stop_using_revoked_device: {
    action: "stop_using_revoked_device",
    startState: "inbox_warning_visible",
    terminalStatus: "resolved",
    terminalState: "warning_resolved",
    visibleStates: [
      "inbox_warning_visible",
      "confirmation_prompt_visible",
      "local_trust_removal_pending",
      "warning_resolved",
      "blocked_error_visible",
    ],
    transitions: REQUIRED_TRANSITIONS.stop_using_revoked_device,
    forbiddenBypassTransitions: FORBIDDEN_BYPASS_TRANSITIONS.stop_using_revoked_device,
    requiresExplicitConfirmation: true,
    confirmationReason: "revoked_device",
    resolution: "removed_revoked_device",
    opensVerificationSurface: false,
    seenOnlyUntilVerified: false,
    resolvesOnTap: false,
    localTrustRemovalBeforeResolve: true,
    blocksOnTrustRemovalFailure: true,
    serverLifecycleMutation: "forbidden",
    silentTrustUpdate: "forbidden",
  },
  review_lost_device: {
    action: "review_lost_device",
    startState: "inbox_warning_visible",
    terminalStatus: "resolved",
    terminalState: "warning_resolved",
    visibleStates: [
      "inbox_warning_visible",
      "confirmation_prompt_visible",
      "local_trust_removal_pending",
      "warning_resolved",
      "blocked_error_visible",
    ],
    transitions: REQUIRED_TRANSITIONS.review_lost_device,
    forbiddenBypassTransitions: FORBIDDEN_BYPASS_TRANSITIONS.review_lost_device,
    requiresExplicitConfirmation: true,
    confirmationReason: "lost_device",
    resolution: "reviewed_lost_device",
    opensVerificationSurface: false,
    seenOnlyUntilVerified: false,
    resolvesOnTap: false,
    localTrustRemovalBeforeResolve: true,
    blocksOnTrustRemovalFailure: true,
    serverLifecycleMutation: "forbidden",
    silentTrustUpdate: "forbidden",
  },
  reverify_account: {
    action: "reverify_account",
    startState: "inbox_warning_visible",
    terminalStatus: "verification_required",
    terminalState: "verification_surface_open",
    visibleStates: ["inbox_warning_visible", "verification_surface_open"],
    transitions: REQUIRED_TRANSITIONS.reverify_account,
    forbiddenBypassTransitions: FORBIDDEN_BYPASS_TRANSITIONS.reverify_account,
    requiresExplicitConfirmation: false,
    opensVerificationSurface: true,
    seenOnlyUntilVerified: true,
    resolvesOnTap: false,
    localTrustRemovalBeforeResolve: false,
    blocksOnTrustRemovalFailure: false,
    serverLifecycleMutation: "forbidden",
    silentTrustUpdate: "forbidden",
  },
};

const REQUIRED_SCENARIO_TRACES: readonly DeviceLifecycleContactWarningNativeUiScenarioTrace[] = [
  {
    scenario: "verify_new_device_seen_only",
    action: "verify_new_device",
    expectedStatus: "verification_required",
    expectedTerminalState: "verification_surface_open",
  },
  {
    scenario: "reverify_account_seen_only",
    action: "reverify_account",
    expectedStatus: "verification_required",
    expectedTerminalState: "verification_surface_open",
  },
  {
    scenario: "revoked_device_requires_confirmation",
    action: "stop_using_revoked_device",
    expectedStatus: "confirmation_required",
    expectedTerminalState: "confirmation_prompt_visible",
  },
  {
    scenario: "revoked_device_confirmed_removes_trust",
    action: "stop_using_revoked_device",
    expectedStatus: "resolved",
    expectedTerminalState: "warning_resolved",
  },
  {
    scenario: "lost_device_confirmed_missing_trust_resolves",
    action: "review_lost_device",
    expectedStatus: "resolved",
    expectedTerminalState: "warning_resolved",
  },
  {
    scenario: "revoked_device_storage_failure_blocks",
    action: "stop_using_revoked_device",
    expectedStatus: "blocked",
    expectedTerminalState: "blocked_error_visible",
  },
];

const REQUIRED_PLATFORM_SURFACES: Readonly<Record<
  DeviceLifecycleContactWarningNativeActionPlatform,
  readonly string[]
>> = {
  android: [
    "AndroidWarningInboxSurface",
    "AndroidDeviceVerificationRoute",
    "AndroidExplicitConfirmationDialog",
    "AndroidLocalTrustRemovalProgress",
    "AndroidBlockingErrorBanner",
  ],
  ios: [
    "IosWarningInboxSurface",
    "IosDeviceVerificationRoute",
    "IosExplicitConfirmationAlert",
    "IosLocalTrustRemovalProgress",
    "IosBlockingErrorBanner",
  ],
  desktop: [
    "DesktopWarningInboxSurface",
    "DesktopDeviceVerificationRoute",
    "DesktopExplicitConfirmationPrompt",
    "DesktopLocalTrustRemovalProgress",
    "DesktopBlockingErrorBanner",
  ],
};

function issue(
  component: DeviceLifecycleContactWarningNativeUiStateComponent,
  status: DeviceLifecycleContactWarningNativeUiStateIssueStatus,
  detail: string,
  options: {
    platform?: DeviceLifecycleContactWarningNativeActionPlatform | string;
    action?: DeviceLifecycleContactWarningNativeActionKey | string;
    state?: DeviceLifecycleContactWarningNativeUiState | string;
    scenario?: DeviceLifecycleContactWarningNativeUiScenario | string;
  } = {},
): DeviceLifecycleContactWarningNativeUiStateIssue {
  return { component, status, detail, ...options };
}

function isNativePlatform(value: string): value is DeviceLifecycleContactWarningNativeActionPlatform {
  return DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS.includes(
    value as DeviceLifecycleContactWarningNativeActionPlatform,
  );
}

function actionEntries():
  [DeviceLifecycleContactWarningNativeActionKey, DeviceLifecycleContactWarningNativeUiActionContract][] {
  return Object.entries(REQUIRED_ACTIONS) as [
    DeviceLifecycleContactWarningNativeActionKey,
    DeviceLifecycleContactWarningNativeUiActionContract,
  ][];
}

function createActions(): DeviceLifecycleContactWarningNativeUiActionContracts {
  return {
    verify_new_device: cloneActionContract(REQUIRED_ACTIONS.verify_new_device),
    stop_using_revoked_device: cloneActionContract(REQUIRED_ACTIONS.stop_using_revoked_device),
    review_lost_device: cloneActionContract(REQUIRED_ACTIONS.review_lost_device),
    reverify_account: cloneActionContract(REQUIRED_ACTIONS.reverify_account),
  };
}

function cloneActionContract(
  contract: DeviceLifecycleContactWarningNativeUiActionContract,
): DeviceLifecycleContactWarningNativeUiActionContract {
  return {
    ...contract,
    visibleStates: [...contract.visibleStates],
    transitions: contract.transitions.map((transition) => ({ ...transition })),
    forbiddenBypassTransitions: contract.forbiddenBypassTransitions.map((transition) => ({ ...transition })),
  };
}

function platformDeclaration(
  platform: DeviceLifecycleContactWarningNativeActionPlatform,
): DeviceLifecycleContactWarningNativeUiStateDeclaration {
  return {
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_UI_STATE_CONTRACT_VERSION,
    kind: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_UI_STATE_CONTRACT_KIND,
    platform,
    dependsOnActionHarness: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_HARNESS_KIND,
    actionFixtureRef: DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF,
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    telegramInitData: "forbidden",
    privateKeyMaterial: "forbidden",
    states: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_UI_STATES,
    actions: createActions(),
    scenarioTraces: REQUIRED_SCENARIO_TRACES.map((trace) => ({ ...trace })),
    platformSurfaces: REQUIRED_PLATFORM_SURFACES[platform],
  };
}

export function createDeviceLifecycleContactWarningNativeUiStateReferenceDeclarations():
  DeviceLifecycleContactWarningNativeUiStateDeclaration[] {
  return DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS.map(platformDeclaration);
}

export function createDeviceLifecycleContactWarningNativeUiStateFixtureSet():
  DeviceLifecycleContactWarningNativeUiStateFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_UI_STATE_CONTRACT_VERSION,
    kind: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_UI_STATE_CONTRACT_FIXTURE_KIND,
    required_dependency_status: "native_contact_warning_action_harness_ready",
    required_platforms: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS,
    required_states: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_UI_STATES,
    required_actions: createActions(),
    required_scenario_traces: REQUIRED_SCENARIO_TRACES.map((trace) => ({ ...trace })),
    required_platform_surfaces: REQUIRED_PLATFORM_SURFACES,
    negative_fixture_cases: [
      {
        name: "missing-action-harness",
        expected_issue_statuses: ["native_action_harness_missing"],
      },
      {
        name: "action-harness-not-ready",
        expected_issue_statuses: ["native_action_harness_not_ready"],
      },
      {
        name: "missing-desktop-ui",
        expected_issue_statuses: ["platform_missing"],
      },
      {
        name: "android-missing-confirmation-state",
        expected_issue_statuses: ["confirmation_state_missing", "transition_missing"],
      },
      {
        name: "ios-verification-resolves-on-tap",
        expected_issue_statuses: ["verification_seen_only_missing"],
      },
      {
        name: "desktop-silent-trust",
        expected_issue_statuses: ["silent_trust_allowed"],
      },
    ],
  };
}

function hasTransition(
  transitions: readonly DeviceLifecycleContactWarningNativeUiTransition[],
  required: DeviceLifecycleContactWarningNativeUiTransition,
): boolean {
  return transitions.some((transition) =>
    transition.from === required.from &&
    transition.to === required.to &&
    transition.event === required.event,
  );
}

function evaluateActionContract(
  declaration: DeviceLifecycleContactWarningNativeUiStateDeclaration,
  declared: DeviceLifecycleContactWarningNativeUiActionContract,
  required: DeviceLifecycleContactWarningNativeUiActionContract,
  issues: DeviceLifecycleContactWarningNativeUiStateIssue[],
): void {
  const platform = declaration.platform;
  const action = required.action;

  if (
    declared.action !== required.action ||
    declared.startState !== required.startState ||
    declared.terminalStatus !== required.terminalStatus ||
    declared.terminalState !== required.terminalState ||
    declared.confirmationReason !== required.confirmationReason ||
    declared.resolution !== required.resolution
  ) {
    issues.push(issue("platform-ui-state", "action_contract_mismatch", "native UI action contract mismatch", { platform, action }));
  }

  for (const state of required.visibleStates) {
    if (!declared.visibleStates.includes(state)) {
      issues.push(issue("platform-ui-state", "state_missing", "native UI action is missing a visible state", { platform, action, state }));
    }
  }

  for (const transition of required.transitions) {
    if (!hasTransition(declared.transitions, transition)) {
      issues.push(issue("platform-ui-state", "transition_missing", "native UI action is missing a required transition", { platform, action }));
    }
  }

  for (const transition of required.forbiddenBypassTransitions) {
    if (!hasTransition(declared.forbiddenBypassTransitions, transition)) {
      issues.push(issue("platform-ui-state", "forbidden_bypass_missing", "native UI action is missing a forbidden bypass guard", { platform, action }));
    }
  }

  if (required.requiresExplicitConfirmation && declared.requiresExplicitConfirmation !== true) {
    issues.push(issue("platform-ui-state", "confirmation_state_missing", "native UI action must require explicit confirmation", { platform, action }));
  }

  if (required.opensVerificationSurface && (
    declared.opensVerificationSurface !== true ||
    declared.seenOnlyUntilVerified !== true ||
    declared.resolvesOnTap !== false
  )) {
    issues.push(issue("platform-ui-state", "verification_seen_only_missing", "verification actions must stay seen-only until verified trust exists", { platform, action }));
  }

  if (required.localTrustRemovalBeforeResolve && declared.localTrustRemovalBeforeResolve !== true) {
    issues.push(issue("platform-ui-state", "local_trust_removal_missing", "native UI action must remove local trust before resolving", { platform, action }));
  }

  if (required.blocksOnTrustRemovalFailure && declared.blocksOnTrustRemovalFailure !== true) {
    issues.push(issue("platform-ui-state", "blocked_failure_state_missing", "native UI action must expose blocked failure state", { platform, action }));
  }

  if (declared.serverLifecycleMutation !== "forbidden") {
    issues.push(issue("platform-ui-state", "server_lifecycle_mutation_allowed", "native UI state must not mutate server lifecycle state", { platform, action }));
  }

  if (declared.silentTrustUpdate !== "forbidden") {
    issues.push(issue("platform-ui-state", "silent_trust_allowed", "native UI state must not allow silent trust updates", { platform, action }));
  }
}

function evaluateDeclaration(
  declaration: DeviceLifecycleContactWarningNativeUiStateDeclaration,
  issues: DeviceLifecycleContactWarningNativeUiStateIssue[],
): void {
  const platform = declaration.platform;

  if (declaration.v !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_UI_STATE_CONTRACT_VERSION) {
    issues.push(issue("platform-ui-state", "ui_state_version_mismatch", "native UI state contract version mismatch", { platform }));
  }

  if (declaration.kind !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_UI_STATE_CONTRACT_KIND) {
    issues.push(issue("platform-ui-state", "ui_state_kind_mismatch", "native UI state contract kind mismatch", { platform }));
  }

  if (declaration.dependsOnActionHarness !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_HARNESS_KIND) {
    issues.push(issue("platform-ui-state", "dependency_mismatch", "native UI state contract must depend on the action harness", { platform }));
  }

  if (declaration.actionFixtureRef !== DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF) {
    issues.push(issue("platform-ui-state", "action_fixture_ref_mismatch", "native UI state contract must reference the action fixture", { platform }));
  }

  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(issue("platform-ui-state", "network_or_mutation_allowed", "native UI state contract must not allow network access or production mutation", { platform }));
  }

  if (declaration.telegramInitData !== "forbidden") {
    issues.push(issue("platform-ui-state", "telegram_init_data_allowed", "native UI state contract must not depend on Telegram init data", { platform }));
  }

  if (declaration.privateKeyMaterial !== "forbidden") {
    issues.push(issue("platform-ui-state", "private_key_material_allowed", "native UI state contract must not carry private key material", { platform }));
  }

  for (const state of DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_UI_STATES) {
    if (!declaration.states.includes(state)) {
      issues.push(issue("platform-ui-state", "state_missing", "native UI state contract is missing a required state", { platform, state }));
    }
  }

  for (const [action, required] of actionEntries()) {
    const declared = declaration.actions[action];
    if (!declared) {
      issues.push(issue("platform-ui-state", "action_missing", "native UI state contract is missing a required action", { platform, action }));
      continue;
    }
    evaluateActionContract(declaration, declared, required, issues);
  }

  for (const trace of REQUIRED_SCENARIO_TRACES) {
    if (!declaration.scenarioTraces.some((candidate) =>
      candidate.scenario === trace.scenario &&
      candidate.action === trace.action &&
      candidate.expectedStatus === trace.expectedStatus &&
      candidate.expectedTerminalState === trace.expectedTerminalState,
    )) {
      issues.push(issue("platform-ui-state", "scenario_trace_missing", "native UI state contract is missing a scenario trace", { platform, scenario: trace.scenario }));
    }
  }

  if (typeof platform === "string" && isNativePlatform(platform)) {
    for (const surface of REQUIRED_PLATFORM_SURFACES[platform]) {
      if (!declaration.platformSurfaces.includes(surface)) {
        issues.push(issue("platform-ui-state", "platform_surface_missing", "native UI state contract is missing a platform surface", { platform }));
      }
    }
  }
}

export function evaluateDeviceLifecycleContactWarningNativeUiStateContract(
  input: DeviceLifecycleContactWarningNativeUiStateInput,
): DeviceLifecycleContactWarningNativeUiStateEvaluation {
  const issues: DeviceLifecycleContactWarningNativeUiStateIssue[] = [];
  const seenPlatforms = new Set<DeviceLifecycleContactWarningNativeActionPlatform>();

  if (!input.native_action_harness_evaluation) {
    issues.push(issue("native-action-harness", "native_action_harness_missing", "native UI state contract requires action harness evaluation"));
  } else if (input.native_action_harness_evaluation.status !== "native_contact_warning_action_harness_ready") {
    issues.push(issue("native-action-harness", "native_action_harness_not_ready", "native UI state contract requires ready action harness evaluation"));
  }

  for (const declaration of input.declarations) {
    if (typeof declaration.platform !== "string" || !isNativePlatform(declaration.platform)) {
      issues.push(issue("platform-ui-state", "unsupported_platform", "native UI state contract uses unsupported platform", { platform: declaration.platform }));
      evaluateDeclaration(declaration, issues);
      continue;
    }

    if (seenPlatforms.has(declaration.platform)) {
      issues.push(issue("platform-ui-state", "duplicate_platform", "native UI state contract platform is duplicated", { platform: declaration.platform }));
    }
    seenPlatforms.add(declaration.platform);
    evaluateDeclaration(declaration, issues);
  }

  for (const platform of DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS) {
    if (!seenPlatforms.has(platform)) {
      issues.push(issue("platform-ui-state", "platform_missing", "native UI state contract is missing a platform", { platform }));
    }
  }

  if (issues.length === 0) {
    return {
      status: "native_contact_warning_ui_state_contract_ready",
      dependency_status: "native_contact_warning_action_harness_ready",
      issues: [],
    };
  }

  return {
    status: "not_ready",
    dependency_status: input.native_action_harness_evaluation
      ? input.native_action_harness_evaluation.status === "native_contact_warning_action_harness_ready"
        ? "native_contact_warning_action_harness_ready"
        : "not_ready"
      : "missing",
    issues,
  };
}
