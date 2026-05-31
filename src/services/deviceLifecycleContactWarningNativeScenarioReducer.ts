import {
  DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF,
  DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_KEYS,
  DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS,
  type DeviceLifecycleContactWarningNativeActionKey,
  type DeviceLifecycleContactWarningNativeActionPlatform,
  type DeviceLifecycleContactWarningNativeActionStatus,
} from "./deviceLifecycleContactWarningNativeActionHarness.js";
import {
  DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_UI_STATE_CONTRACT_KIND,
  type DeviceLifecycleContactWarningNativeUiState,
  type DeviceLifecycleContactWarningNativeUiStateEvaluation,
  type DeviceLifecycleContactWarningNativeUiScenario,
} from "./deviceLifecycleContactWarningNativeUiStateContract.js";

export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_SCENARIO_REDUCER_VERSION = 1;
export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_SCENARIO_REDUCER_KIND =
  "device-lifecycle-contact-warning-native-scenario-reducer";
export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_SCENARIO_REDUCER_FIXTURE_KIND =
  "device-lifecycle-contact-warning-native-scenario-reducer-fixtures";

export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_SCENARIO_REDUCER_EVENTS = [
  "warning_received",
  "open_verification",
  "request_confirmation",
  "confirm_revoked_device",
  "confirm_lost_device",
  "local_trust_removed",
  "local_trust_missing",
  "local_trust_removal_failed",
  "dismiss_unchanged",
] as const;

export type DeviceLifecycleContactWarningNativeScenarioReducerEvent =
  typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_SCENARIO_REDUCER_EVENTS[number];

export type DeviceLifecycleContactWarningNativeScenarioReducerLocalTrust =
  | "present"
  | "missing"
  | "removed";

export interface DeviceLifecycleContactWarningNativeScenarioReducerState {
  uiState: DeviceLifecycleContactWarningNativeUiState;
  action: DeviceLifecycleContactWarningNativeActionKey;
  status: DeviceLifecycleContactWarningNativeActionStatus;
  localTrust: DeviceLifecycleContactWarningNativeScenarioReducerLocalTrust;
  warningResolved: boolean;
  seenOnly: boolean;
  serverLifecycleMutation: "forbidden" | "allowed";
  silentTrustUpdate: "forbidden" | "allowed";
}

export interface DeviceLifecycleContactWarningNativeScenarioReducerTrace {
  scenario: DeviceLifecycleContactWarningNativeUiScenario;
  action: DeviceLifecycleContactWarningNativeActionKey;
  events: readonly (DeviceLifecycleContactWarningNativeScenarioReducerEvent | string)[];
  expectedFinalState: DeviceLifecycleContactWarningNativeScenarioReducerState;
}

export type DeviceLifecycleContactWarningNativeScenarioReducerRejectedReason =
  | "unknown_event"
  | "invalid_transition"
  | "action_mismatch";

export interface DeviceLifecycleContactWarningNativeScenarioReducerRejectedEvent {
  event: DeviceLifecycleContactWarningNativeScenarioReducerEvent | string;
  from: DeviceLifecycleContactWarningNativeUiState;
  reason: DeviceLifecycleContactWarningNativeScenarioReducerRejectedReason;
}

export interface DeviceLifecycleContactWarningNativeScenarioReducerResult {
  scenario: DeviceLifecycleContactWarningNativeUiScenario | string;
  action: DeviceLifecycleContactWarningNativeActionKey | string;
  events: readonly string[];
  finalState: DeviceLifecycleContactWarningNativeScenarioReducerState;
  acceptedEvents: readonly string[];
  rejectedEvents: readonly DeviceLifecycleContactWarningNativeScenarioReducerRejectedEvent[];
}

export interface DeviceLifecycleContactWarningNativeScenarioReducerForbiddenBypassTrace {
  name: string;
  action: DeviceLifecycleContactWarningNativeActionKey;
  events: readonly string[];
  expectedRejectedEvent: string;
}

export interface DeviceLifecycleContactWarningNativeScenarioReducerDeclaration {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_SCENARIO_REDUCER_VERSION;
  kind: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_SCENARIO_REDUCER_KIND | string;
  platform: DeviceLifecycleContactWarningNativeActionPlatform | string;
  dependsOnUiStateContract: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_UI_STATE_CONTRACT_KIND | string;
  actionFixtureRef: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF | string;
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  telegramInitData: "forbidden" | "allowed";
  privateKeyMaterial: "forbidden" | "allowed";
  scenarioTraces: readonly DeviceLifecycleContactWarningNativeScenarioReducerTrace[];
  scenarioResults: readonly DeviceLifecycleContactWarningNativeScenarioReducerResult[];
  forbiddenBypassTraces: readonly DeviceLifecycleContactWarningNativeScenarioReducerForbiddenBypassTrace[];
  reducerSemantics: readonly string[];
  platformSignals: readonly string[];
}

export type DeviceLifecycleContactWarningNativeScenarioReducerIssueStatus =
  | "native_ui_state_contract_missing"
  | "native_ui_state_contract_not_ready"
  | "reducer_version_mismatch"
  | "reducer_kind_mismatch"
  | "dependency_mismatch"
  | "action_fixture_ref_mismatch"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "network_or_mutation_allowed"
  | "telegram_init_data_allowed"
  | "private_key_material_allowed"
  | "scenario_trace_missing"
  | "scenario_trace_mismatch"
  | "scenario_result_missing"
  | "scenario_result_mismatch"
  | "forbidden_bypass_trace_missing"
  | "forbidden_bypass_allowed"
  | "reducer_semantic_missing"
  | "platform_signal_missing"
  | "confirmation_required_missing"
  | "verification_seen_only_missing"
  | "local_trust_removal_missing"
  | "blocked_failure_state_missing"
  | "server_lifecycle_mutation_allowed"
  | "silent_trust_allowed";

export type DeviceLifecycleContactWarningNativeScenarioReducerComponent =
  | "native-ui-state-contract"
  | "platform-scenario-reducer";

export interface DeviceLifecycleContactWarningNativeScenarioReducerIssue {
  component: DeviceLifecycleContactWarningNativeScenarioReducerComponent;
  status: DeviceLifecycleContactWarningNativeScenarioReducerIssueStatus;
  detail: string;
  platform?: DeviceLifecycleContactWarningNativeActionPlatform | string;
  action?: DeviceLifecycleContactWarningNativeActionKey | string;
  scenario?: DeviceLifecycleContactWarningNativeUiScenario | string;
}

export interface DeviceLifecycleContactWarningNativeScenarioReducerInput {
  declarations: readonly DeviceLifecycleContactWarningNativeScenarioReducerDeclaration[];
  native_ui_state_contract_evaluation?: DeviceLifecycleContactWarningNativeUiStateEvaluation;
}

export type DeviceLifecycleContactWarningNativeScenarioReducerEvaluation =
  | {
      status: "native_contact_warning_scenario_reducer_ready";
      dependency_status: "native_contact_warning_ui_state_contract_ready";
      issues: [];
    }
  | {
      status: "not_ready";
      dependency_status: "missing" | "not_ready" | "native_contact_warning_ui_state_contract_ready";
      issues: DeviceLifecycleContactWarningNativeScenarioReducerIssue[];
    };

export interface DeviceLifecycleContactWarningNativeScenarioReducerNegativeFixtureCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleContactWarningNativeScenarioReducerIssueStatus[];
}

export interface DeviceLifecycleContactWarningNativeScenarioReducerFixtureSet {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_SCENARIO_REDUCER_VERSION;
  kind: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_SCENARIO_REDUCER_FIXTURE_KIND;
  required_dependency_status: "native_contact_warning_ui_state_contract_ready";
  required_platforms: readonly DeviceLifecycleContactWarningNativeActionPlatform[];
  required_reducer_events: readonly DeviceLifecycleContactWarningNativeScenarioReducerEvent[];
  required_scenario_traces: readonly DeviceLifecycleContactWarningNativeScenarioReducerTrace[];
  required_forbidden_bypass_traces: readonly DeviceLifecycleContactWarningNativeScenarioReducerForbiddenBypassTrace[];
  required_reducer_semantics: readonly string[];
  required_platform_signals: Readonly<Record<DeviceLifecycleContactWarningNativeActionPlatform, readonly string[]>>;
  negative_fixture_cases: readonly DeviceLifecycleContactWarningNativeScenarioReducerNegativeFixtureCase[];
}

const REQUIRED_REDUCER_SEMANTICS = [
  "pure local reducer",
  "verification actions remain seen-only until verified trust exists",
  "destructive warning actions require explicit confirmation",
  "local trust is removed or proven missing before destructive warning resolution",
  "storage failures block resolution",
  "no server lifecycle mutation",
  "no silent trust update",
] as const;

const REQUIRED_PLATFORM_SIGNALS: Readonly<Record<
  DeviceLifecycleContactWarningNativeActionPlatform,
  readonly string[]
>> = {
  android: [
    "Android contact warning reducer",
    "Android explicit confirmation reducer event",
    "Android local trust removal reducer event",
  ],
  ios: [
    "iOS contact warning reducer",
    "iOS explicit confirmation reducer event",
    "iOS local trust removal reducer event",
  ],
  desktop: [
    "desktop contact warning reducer",
    "desktop explicit confirmation reducer event",
    "desktop local trust removal reducer event",
  ],
};

function reducerState(
  action: DeviceLifecycleContactWarningNativeActionKey,
  state: Partial<DeviceLifecycleContactWarningNativeScenarioReducerState> = {},
): DeviceLifecycleContactWarningNativeScenarioReducerState {
  return {
    uiState: "unchanged_notice_visible",
    action,
    status: "unchanged",
    localTrust: "present",
    warningResolved: false,
    seenOnly: false,
    serverLifecycleMutation: "forbidden",
    silentTrustUpdate: "forbidden",
    ...state,
  };
}

const REQUIRED_SCENARIO_TRACES: readonly DeviceLifecycleContactWarningNativeScenarioReducerTrace[] = [
  {
    scenario: "verify_new_device_seen_only",
    action: "verify_new_device",
    events: ["warning_received", "open_verification"],
    expectedFinalState: reducerState("verify_new_device", {
      uiState: "verification_surface_open",
      status: "verification_required",
      seenOnly: true,
    }),
  },
  {
    scenario: "reverify_account_seen_only",
    action: "reverify_account",
    events: ["warning_received", "open_verification"],
    expectedFinalState: reducerState("reverify_account", {
      uiState: "verification_surface_open",
      status: "verification_required",
      seenOnly: true,
    }),
  },
  {
    scenario: "revoked_device_requires_confirmation",
    action: "stop_using_revoked_device",
    events: ["warning_received", "request_confirmation"],
    expectedFinalState: reducerState("stop_using_revoked_device", {
      uiState: "confirmation_prompt_visible",
      status: "confirmation_required",
    }),
  },
  {
    scenario: "revoked_device_confirmed_removes_trust",
    action: "stop_using_revoked_device",
    events: ["warning_received", "request_confirmation", "confirm_revoked_device", "local_trust_removed"],
    expectedFinalState: reducerState("stop_using_revoked_device", {
      uiState: "warning_resolved",
      status: "resolved",
      localTrust: "removed",
      warningResolved: true,
    }),
  },
  {
    scenario: "lost_device_confirmed_missing_trust_resolves",
    action: "review_lost_device",
    events: ["warning_received", "request_confirmation", "confirm_lost_device", "local_trust_missing"],
    expectedFinalState: reducerState("review_lost_device", {
      uiState: "warning_resolved",
      status: "resolved",
      localTrust: "missing",
      warningResolved: true,
    }),
  },
  {
    scenario: "revoked_device_storage_failure_blocks",
    action: "stop_using_revoked_device",
    events: ["warning_received", "request_confirmation", "confirm_revoked_device", "local_trust_removal_failed"],
    expectedFinalState: reducerState("stop_using_revoked_device", {
      uiState: "blocked_error_visible",
      status: "blocked",
    }),
  },
];

const REQUIRED_FORBIDDEN_BYPASS_TRACES: readonly DeviceLifecycleContactWarningNativeScenarioReducerForbiddenBypassTrace[] = [
  {
    name: "verification_tap_resolve_forbidden",
    action: "verify_new_device",
    events: ["warning_received", "forbidden_tap_resolve"],
    expectedRejectedEvent: "forbidden_tap_resolve",
  },
  {
    name: "revoked_no_confirmation_forbidden",
    action: "stop_using_revoked_device",
    events: ["warning_received", "forbidden_no_confirmation"],
    expectedRejectedEvent: "forbidden_no_confirmation",
  },
  {
    name: "revoked_no_local_trust_removal_forbidden",
    action: "stop_using_revoked_device",
    events: ["warning_received", "request_confirmation", "forbidden_no_local_trust_removal"],
    expectedRejectedEvent: "forbidden_no_local_trust_removal",
  },
  {
    name: "lost_no_confirmation_forbidden",
    action: "review_lost_device",
    events: ["warning_received", "forbidden_no_confirmation"],
    expectedRejectedEvent: "forbidden_no_confirmation",
  },
];

function issue(
  component: DeviceLifecycleContactWarningNativeScenarioReducerComponent,
  status: DeviceLifecycleContactWarningNativeScenarioReducerIssueStatus,
  detail: string,
  options: {
    platform?: DeviceLifecycleContactWarningNativeActionPlatform | string;
    action?: DeviceLifecycleContactWarningNativeActionKey | string;
    scenario?: DeviceLifecycleContactWarningNativeUiScenario | string;
  } = {},
): DeviceLifecycleContactWarningNativeScenarioReducerIssue {
  return { component, status, detail, ...options };
}

function isNativePlatform(value: string): value is DeviceLifecycleContactWarningNativeActionPlatform {
  return DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS.includes(
    value as DeviceLifecycleContactWarningNativeActionPlatform,
  );
}

function isNativeAction(value: string): value is DeviceLifecycleContactWarningNativeActionKey {
  return DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_KEYS.includes(
    value as DeviceLifecycleContactWarningNativeActionKey,
  );
}

function isKnownReducerEvent(value: string): value is DeviceLifecycleContactWarningNativeScenarioReducerEvent {
  return DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_SCENARIO_REDUCER_EVENTS.includes(
    value as DeviceLifecycleContactWarningNativeScenarioReducerEvent,
  );
}

function cloneState(
  state: DeviceLifecycleContactWarningNativeScenarioReducerState,
): DeviceLifecycleContactWarningNativeScenarioReducerState {
  return { ...state };
}

function cloneTrace(
  trace: DeviceLifecycleContactWarningNativeScenarioReducerTrace,
): DeviceLifecycleContactWarningNativeScenarioReducerTrace {
  return {
    ...trace,
    events: [...trace.events],
    expectedFinalState: cloneState(trace.expectedFinalState),
  };
}

function cloneForbiddenBypassTrace(
  trace: DeviceLifecycleContactWarningNativeScenarioReducerForbiddenBypassTrace,
): DeviceLifecycleContactWarningNativeScenarioReducerForbiddenBypassTrace {
  return {
    ...trace,
    events: [...trace.events],
  };
}

function actionIsVerification(action: DeviceLifecycleContactWarningNativeActionKey): boolean {
  return action === "verify_new_device" || action === "reverify_account";
}

function actionIsDestructive(action: DeviceLifecycleContactWarningNativeActionKey): boolean {
  return action === "stop_using_revoked_device" || action === "review_lost_device";
}

function reject(
  state: DeviceLifecycleContactWarningNativeScenarioReducerState,
  event: string,
  reason: DeviceLifecycleContactWarningNativeScenarioReducerRejectedReason,
): DeviceLifecycleContactWarningNativeScenarioReducerRejectedEvent {
  return { event, from: state.uiState, reason };
}

function applyReducerEvent(
  state: DeviceLifecycleContactWarningNativeScenarioReducerState,
  event: string,
): {
  state: DeviceLifecycleContactWarningNativeScenarioReducerState;
  rejected?: DeviceLifecycleContactWarningNativeScenarioReducerRejectedEvent;
} {
  if (!isKnownReducerEvent(event)) {
    return { state, rejected: reject(state, event, "unknown_event") };
  }

  if (event === "warning_received") {
    return {
      state: {
        ...state,
        uiState: "inbox_warning_visible",
        status: "unchanged",
        warningResolved: false,
        seenOnly: false,
      },
    };
  }

  if (event === "open_verification") {
    if (state.uiState !== "inbox_warning_visible") {
      return { state, rejected: reject(state, event, "invalid_transition") };
    }
    if (!actionIsVerification(state.action)) {
      return { state, rejected: reject(state, event, "action_mismatch") };
    }
    return {
      state: {
        ...state,
        uiState: "verification_surface_open",
        status: "verification_required",
        seenOnly: true,
        warningResolved: false,
      },
    };
  }

  if (event === "request_confirmation") {
    if (state.uiState !== "inbox_warning_visible") {
      return { state, rejected: reject(state, event, "invalid_transition") };
    }
    if (!actionIsDestructive(state.action)) {
      return { state, rejected: reject(state, event, "action_mismatch") };
    }
    return {
      state: {
        ...state,
        uiState: "confirmation_prompt_visible",
        status: "confirmation_required",
        warningResolved: false,
      },
    };
  }

  if (event === "confirm_revoked_device") {
    if (state.uiState !== "confirmation_prompt_visible") {
      return { state, rejected: reject(state, event, "invalid_transition") };
    }
    if (state.action !== "stop_using_revoked_device") {
      return { state, rejected: reject(state, event, "action_mismatch") };
    }
    return {
      state: {
        ...state,
        uiState: "local_trust_removal_pending",
        status: "confirmation_required",
      },
    };
  }

  if (event === "confirm_lost_device") {
    if (state.uiState !== "confirmation_prompt_visible") {
      return { state, rejected: reject(state, event, "invalid_transition") };
    }
    if (state.action !== "review_lost_device") {
      return { state, rejected: reject(state, event, "action_mismatch") };
    }
    return {
      state: {
        ...state,
        uiState: "local_trust_removal_pending",
        status: "confirmation_required",
      },
    };
  }

  if (event === "local_trust_removed") {
    if (state.uiState !== "local_trust_removal_pending") {
      return { state, rejected: reject(state, event, "invalid_transition") };
    }
    if (!actionIsDestructive(state.action)) {
      return { state, rejected: reject(state, event, "action_mismatch") };
    }
    return {
      state: {
        ...state,
        uiState: "warning_resolved",
        status: "resolved",
        localTrust: "removed",
        warningResolved: true,
      },
    };
  }

  if (event === "local_trust_missing") {
    if (state.uiState !== "local_trust_removal_pending") {
      return { state, rejected: reject(state, event, "invalid_transition") };
    }
    if (state.action !== "review_lost_device") {
      return { state, rejected: reject(state, event, "action_mismatch") };
    }
    return {
      state: {
        ...state,
        uiState: "warning_resolved",
        status: "resolved",
        localTrust: "missing",
        warningResolved: true,
      },
    };
  }

  if (event === "local_trust_removal_failed") {
    if (state.uiState !== "local_trust_removal_pending") {
      return { state, rejected: reject(state, event, "invalid_transition") };
    }
    if (!actionIsDestructive(state.action)) {
      return { state, rejected: reject(state, event, "action_mismatch") };
    }
    return {
      state: {
        ...state,
        uiState: "blocked_error_visible",
        status: "blocked",
        localTrust: "present",
        warningResolved: false,
      },
    };
  }

  if (event === "dismiss_unchanged") {
    if (state.uiState !== "inbox_warning_visible") {
      return { state, rejected: reject(state, event, "invalid_transition") };
    }
    return {
      state: {
        ...state,
        uiState: "unchanged_notice_visible",
        status: "unchanged",
        warningResolved: false,
        seenOnly: false,
      },
    };
  }

  return { state, rejected: reject(state, event, "unknown_event") };
}

export function runDeviceLifecycleContactWarningNativeScenarioTrace(
  trace: DeviceLifecycleContactWarningNativeScenarioReducerTrace,
): DeviceLifecycleContactWarningNativeScenarioReducerResult {
  const action = isNativeAction(trace.action) ? trace.action : "verify_new_device";
  let state = reducerState(action);
  const acceptedEvents: string[] = [];
  const rejectedEvents: DeviceLifecycleContactWarningNativeScenarioReducerRejectedEvent[] = [];

  for (const event of trace.events) {
    const result = applyReducerEvent(state, event);
    state = result.state;
    if (result.rejected) {
      rejectedEvents.push(result.rejected);
    } else {
      acceptedEvents.push(event);
    }
  }

  return {
    scenario: trace.scenario,
    action: trace.action,
    events: trace.events.map(String),
    finalState: cloneState(state),
    acceptedEvents,
    rejectedEvents,
  };
}

function requiredScenarioResults(): DeviceLifecycleContactWarningNativeScenarioReducerResult[] {
  return REQUIRED_SCENARIO_TRACES.map(runDeviceLifecycleContactWarningNativeScenarioTrace);
}

function platformDeclaration(
  platform: DeviceLifecycleContactWarningNativeActionPlatform,
): DeviceLifecycleContactWarningNativeScenarioReducerDeclaration {
  return {
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_SCENARIO_REDUCER_VERSION,
    kind: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_SCENARIO_REDUCER_KIND,
    platform,
    dependsOnUiStateContract: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_UI_STATE_CONTRACT_KIND,
    actionFixtureRef: DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF,
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    telegramInitData: "forbidden",
    privateKeyMaterial: "forbidden",
    scenarioTraces: REQUIRED_SCENARIO_TRACES.map(cloneTrace),
    scenarioResults: requiredScenarioResults(),
    forbiddenBypassTraces: REQUIRED_FORBIDDEN_BYPASS_TRACES.map(cloneForbiddenBypassTrace),
    reducerSemantics: REQUIRED_REDUCER_SEMANTICS,
    platformSignals: REQUIRED_PLATFORM_SIGNALS[platform],
  };
}

export function createDeviceLifecycleContactWarningNativeScenarioReducerReferenceDeclarations():
  DeviceLifecycleContactWarningNativeScenarioReducerDeclaration[] {
  return DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS.map(platformDeclaration);
}

export function createDeviceLifecycleContactWarningNativeScenarioReducerFixtureSet():
  DeviceLifecycleContactWarningNativeScenarioReducerFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_SCENARIO_REDUCER_VERSION,
    kind: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_SCENARIO_REDUCER_FIXTURE_KIND,
    required_dependency_status: "native_contact_warning_ui_state_contract_ready",
    required_platforms: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS,
    required_reducer_events: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_SCENARIO_REDUCER_EVENTS,
    required_scenario_traces: REQUIRED_SCENARIO_TRACES.map(cloneTrace),
    required_forbidden_bypass_traces: REQUIRED_FORBIDDEN_BYPASS_TRACES.map(cloneForbiddenBypassTrace),
    required_reducer_semantics: REQUIRED_REDUCER_SEMANTICS,
    required_platform_signals: REQUIRED_PLATFORM_SIGNALS,
    negative_fixture_cases: [
      {
        name: "missing-ui-state-contract",
        expected_issue_statuses: ["native_ui_state_contract_missing"],
      },
      {
        name: "ui-state-contract-not-ready",
        expected_issue_statuses: ["native_ui_state_contract_not_ready"],
      },
      {
        name: "missing-desktop-reducer",
        expected_issue_statuses: ["platform_missing"],
      },
      {
        name: "verification-resolves-on-open",
        expected_issue_statuses: ["verification_seen_only_missing", "scenario_trace_mismatch"],
      },
      {
        name: "revoked-skips-confirmation",
        expected_issue_statuses: ["scenario_trace_mismatch", "forbidden_bypass_trace_missing"],
      },
      {
        name: "storage-failure-resolves",
        expected_issue_statuses: ["blocked_failure_state_missing", "scenario_trace_mismatch"],
      },
      {
        name: "desktop-silent-trust",
        expected_issue_statuses: ["silent_trust_allowed"],
      },
    ],
  };
}

function sameJson(left: unknown, right: unknown): boolean {
  return JSON.stringify(left) === JSON.stringify(right);
}

function scenarioByName(
  scenario: DeviceLifecycleContactWarningNativeUiScenario,
): DeviceLifecycleContactWarningNativeScenarioReducerTrace {
  const trace = REQUIRED_SCENARIO_TRACES.find((candidate) => candidate.scenario === scenario);
  if (!trace) {
    throw new Error(`unknown contact-warning native reducer scenario: ${scenario}`);
  }
  return trace;
}

function evaluateScenarioTraceInvariants(
  declaration: DeviceLifecycleContactWarningNativeScenarioReducerDeclaration,
  trace: DeviceLifecycleContactWarningNativeScenarioReducerTrace,
  issues: DeviceLifecycleContactWarningNativeScenarioReducerIssue[],
): void {
  const platform = declaration.platform;
  const finalState = trace.expectedFinalState;

  if (trace.scenario === "verify_new_device_seen_only" || trace.scenario === "reverify_account_seen_only") {
    if (
      finalState.uiState !== "verification_surface_open" ||
      finalState.status !== "verification_required" ||
      finalState.seenOnly !== true ||
      finalState.warningResolved !== false
    ) {
      issues.push(issue(
        "platform-scenario-reducer",
        "verification_seen_only_missing",
        "verification scenario must stay seen-only and unresolved until verified trust exists",
        { platform, action: trace.action, scenario: trace.scenario },
      ));
    }
  }

  if (trace.scenario === "revoked_device_requires_confirmation") {
    if (
      finalState.uiState !== "confirmation_prompt_visible" ||
      finalState.status !== "confirmation_required" ||
      finalState.warningResolved !== false
    ) {
      issues.push(issue(
        "platform-scenario-reducer",
        "confirmation_required_missing",
        "revoked-device scenario must stop at explicit confirmation before local trust removal",
        { platform, action: trace.action, scenario: trace.scenario },
      ));
    }
  }

  if (trace.scenario === "revoked_device_confirmed_removes_trust") {
    if (
      finalState.uiState !== "warning_resolved" ||
      finalState.status !== "resolved" ||
      finalState.localTrust !== "removed" ||
      finalState.warningResolved !== true
    ) {
      issues.push(issue(
        "platform-scenario-reducer",
        "local_trust_removal_missing",
        "revoked-device scenario must remove local trust before warning resolution",
        { platform, action: trace.action, scenario: trace.scenario },
      ));
    }
  }

  if (trace.scenario === "lost_device_confirmed_missing_trust_resolves") {
    if (
      finalState.uiState !== "warning_resolved" ||
      finalState.status !== "resolved" ||
      finalState.localTrust !== "missing" ||
      finalState.warningResolved !== true
    ) {
      issues.push(issue(
        "platform-scenario-reducer",
        "local_trust_removal_missing",
        "lost-device scenario must prove local trust removed or missing before resolution",
        { platform, action: trace.action, scenario: trace.scenario },
      ));
    }
  }

  if (trace.scenario === "revoked_device_storage_failure_blocks") {
    if (
      finalState.uiState !== "blocked_error_visible" ||
      finalState.status !== "blocked" ||
      finalState.warningResolved !== false ||
      finalState.localTrust !== "present"
    ) {
      issues.push(issue(
        "platform-scenario-reducer",
        "blocked_failure_state_missing",
        "storage-removal failure must keep the warning blocked and unresolved",
        { platform, action: trace.action, scenario: trace.scenario },
      ));
    }
  }

  if (finalState.serverLifecycleMutation !== "forbidden") {
    issues.push(issue(
      "platform-scenario-reducer",
      "server_lifecycle_mutation_allowed",
      "native contact-warning reducer must not mutate server lifecycle state",
      { platform, action: trace.action, scenario: trace.scenario },
    ));
  }

  if (finalState.silentTrustUpdate !== "forbidden") {
    issues.push(issue(
      "platform-scenario-reducer",
      "silent_trust_allowed",
      "native contact-warning reducer must not silently update trust",
      { platform, action: trace.action, scenario: trace.scenario },
    ));
  }
}

function evaluateDeclaration(
  declaration: DeviceLifecycleContactWarningNativeScenarioReducerDeclaration,
  issues: DeviceLifecycleContactWarningNativeScenarioReducerIssue[],
): void {
  const platform = declaration.platform;

  if (declaration.v !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_SCENARIO_REDUCER_VERSION) {
    issues.push(issue("platform-scenario-reducer", "reducer_version_mismatch", "native scenario reducer version mismatch", { platform }));
  }

  if (declaration.kind !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_SCENARIO_REDUCER_KIND) {
    issues.push(issue("platform-scenario-reducer", "reducer_kind_mismatch", "native scenario reducer kind mismatch", { platform }));
  }

  if (declaration.dependsOnUiStateContract !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_UI_STATE_CONTRACT_KIND) {
    issues.push(issue("platform-scenario-reducer", "dependency_mismatch", "native scenario reducer must depend on the UI state contract", { platform }));
  }

  if (declaration.actionFixtureRef !== DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF) {
    issues.push(issue("platform-scenario-reducer", "action_fixture_ref_mismatch", "native scenario reducer must reference the action fixture", { platform }));
  }

  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(issue("platform-scenario-reducer", "network_or_mutation_allowed", "native scenario reducer must not allow network access or production mutation", { platform }));
  }

  if (declaration.telegramInitData !== "forbidden") {
    issues.push(issue("platform-scenario-reducer", "telegram_init_data_allowed", "native scenario reducer must not depend on Telegram init data", { platform }));
  }

  if (declaration.privateKeyMaterial !== "forbidden") {
    issues.push(issue("platform-scenario-reducer", "private_key_material_allowed", "native scenario reducer must not carry private key material", { platform }));
  }

  for (const semantic of REQUIRED_REDUCER_SEMANTICS) {
    if (!declaration.reducerSemantics.includes(semantic)) {
      issues.push(issue("platform-scenario-reducer", "reducer_semantic_missing", "native scenario reducer is missing a required semantic marker", { platform }));
    }
  }

  if (typeof platform === "string" && isNativePlatform(platform)) {
    for (const signal of REQUIRED_PLATFORM_SIGNALS[platform]) {
      if (!declaration.platformSignals.includes(signal)) {
        issues.push(issue("platform-scenario-reducer", "platform_signal_missing", "native scenario reducer is missing a platform signal", { platform }));
      }
    }
  }

  for (const required of REQUIRED_SCENARIO_TRACES) {
    const declared = declaration.scenarioTraces.find((trace) => trace.scenario === required.scenario);
    if (!declared) {
      issues.push(issue("platform-scenario-reducer", "scenario_trace_missing", "native scenario reducer is missing a required scenario trace", { platform, scenario: required.scenario }));
      continue;
    }

    if (!sameJson(declared, required)) {
      issues.push(issue("platform-scenario-reducer", "scenario_trace_mismatch", "native scenario reducer trace drifted from the canonical trace", { platform, action: required.action, scenario: required.scenario }));
    }

    evaluateScenarioTraceInvariants(declaration, declared, issues);

    const runResult = runDeviceLifecycleContactWarningNativeScenarioTrace(declared);
    if (runResult.rejectedEvents.length > 0 || !sameJson(runResult.finalState, declared.expectedFinalState)) {
      issues.push(issue("platform-scenario-reducer", "scenario_result_mismatch", "native scenario reducer did not reach the declared final state", { platform, action: declared.action, scenario: declared.scenario }));
    }

    const declaredResult = declaration.scenarioResults.find((result) => result.scenario === required.scenario);
    if (!declaredResult) {
      issues.push(issue("platform-scenario-reducer", "scenario_result_missing", "native scenario reducer is missing a required scenario result", { platform, scenario: required.scenario }));
      continue;
    }

    const requiredRun = runDeviceLifecycleContactWarningNativeScenarioTrace(scenarioByName(required.scenario));
    if (!sameJson(declaredResult, requiredRun)) {
      issues.push(issue("platform-scenario-reducer", "scenario_result_mismatch", "native scenario reducer result drifted from the canonical reducer output", { platform, action: required.action, scenario: required.scenario }));
    }

    if (declaredResult.finalState.serverLifecycleMutation !== "forbidden") {
      issues.push(issue("platform-scenario-reducer", "server_lifecycle_mutation_allowed", "native scenario reducer result must not mutate server lifecycle state", { platform, action: required.action, scenario: required.scenario }));
    }

    if (declaredResult.finalState.silentTrustUpdate !== "forbidden") {
      issues.push(issue("platform-scenario-reducer", "silent_trust_allowed", "native scenario reducer result must not silently update trust", { platform, action: required.action, scenario: required.scenario }));
    }
  }

  for (const required of REQUIRED_FORBIDDEN_BYPASS_TRACES) {
    const declared = declaration.forbiddenBypassTraces.find((trace) => trace.name === required.name);
    if (!declared) {
      issues.push(issue("platform-scenario-reducer", "forbidden_bypass_trace_missing", "native scenario reducer is missing a forbidden bypass trace", { platform, action: required.action }));
      continue;
    }

    if (!sameJson(declared, required)) {
      issues.push(issue("platform-scenario-reducer", "forbidden_bypass_trace_missing", "native scenario reducer forbidden bypass trace drifted", { platform, action: required.action }));
    }

    const bypassResult = runDeviceLifecycleContactWarningNativeScenarioTrace({
      scenario: "revoked_device_storage_failure_blocks",
      action: declared.action,
      events: declared.events,
      expectedFinalState: reducerState(declared.action),
    });
    if (
      bypassResult.rejectedEvents.every((rejected) => rejected.event !== declared.expectedRejectedEvent) ||
      bypassResult.finalState.warningResolved ||
      bypassResult.finalState.status === "resolved"
    ) {
      issues.push(issue("platform-scenario-reducer", "forbidden_bypass_allowed", "native scenario reducer allowed a forbidden bypass", { platform, action: declared.action }));
    }
  }
}

export function evaluateDeviceLifecycleContactWarningNativeScenarioReducer(
  input: DeviceLifecycleContactWarningNativeScenarioReducerInput,
): DeviceLifecycleContactWarningNativeScenarioReducerEvaluation {
  const issues: DeviceLifecycleContactWarningNativeScenarioReducerIssue[] = [];
  const seenPlatforms = new Set<DeviceLifecycleContactWarningNativeActionPlatform>();

  if (!input.native_ui_state_contract_evaluation) {
    issues.push(issue("native-ui-state-contract", "native_ui_state_contract_missing", "native scenario reducer requires UI state contract evaluation"));
  } else if (input.native_ui_state_contract_evaluation.status !== "native_contact_warning_ui_state_contract_ready") {
    issues.push(issue("native-ui-state-contract", "native_ui_state_contract_not_ready", "native scenario reducer requires ready UI state contract evaluation"));
  }

  for (const declaration of input.declarations) {
    if (typeof declaration.platform !== "string" || !isNativePlatform(declaration.platform)) {
      issues.push(issue("platform-scenario-reducer", "unsupported_platform", "native scenario reducer uses unsupported platform", { platform: declaration.platform }));
      evaluateDeclaration(declaration, issues);
      continue;
    }

    if (seenPlatforms.has(declaration.platform)) {
      issues.push(issue("platform-scenario-reducer", "duplicate_platform", "native scenario reducer platform is duplicated", { platform: declaration.platform }));
    }
    seenPlatforms.add(declaration.platform);
    evaluateDeclaration(declaration, issues);
  }

  for (const platform of DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS) {
    if (!seenPlatforms.has(platform)) {
      issues.push(issue("platform-scenario-reducer", "platform_missing", "native scenario reducer is missing a required platform", { platform }));
    }
  }

  if (issues.length === 0) {
    return {
      status: "native_contact_warning_scenario_reducer_ready",
      dependency_status: "native_contact_warning_ui_state_contract_ready",
      issues: [],
    };
  }

  return {
    status: "not_ready",
    dependency_status: input.native_ui_state_contract_evaluation
      ? input.native_ui_state_contract_evaluation.status === "native_contact_warning_ui_state_contract_ready"
        ? "native_contact_warning_ui_state_contract_ready"
        : "not_ready"
      : "missing",
    issues,
  };
}
