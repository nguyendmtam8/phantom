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
  DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_SCENARIO_REDUCER_KIND,
  runDeviceLifecycleContactWarningNativeScenarioTrace,
  type DeviceLifecycleContactWarningNativeScenarioReducerEvaluation,
  type DeviceLifecycleContactWarningNativeScenarioReducerResult,
  type DeviceLifecycleContactWarningNativeScenarioReducerTrace,
} from "./deviceLifecycleContactWarningNativeScenarioReducer.js";

export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_SCREEN_UX_HARNESS_VERSION = 1;
export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_SCREEN_UX_HARNESS_KIND =
  "device-lifecycle-contact-warning-native-screen-ux-harness";
export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_SCREEN_UX_HARNESS_FIXTURE_KIND =
  "device-lifecycle-contact-warning-native-screen-ux-harness-fixtures";

export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_SCREEN_UX_STATES = [
  "warning_inbox_surface",
  "warning_detail_surface",
  "verification_surface",
  "destructive_confirmation_surface",
  "local_trust_removal_progress_surface",
  "blocked_storage_error_surface",
  "resolved_notice_surface",
  "unchanged_notice_surface",
] as const;

export type DeviceLifecycleContactWarningNativeScreenUxState =
  typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_SCREEN_UX_STATES[number];

export interface DeviceLifecycleContactWarningNativeScreenUxFlow {
  scenario: DeviceLifecycleContactWarningNativeUiScenario;
  action: DeviceLifecycleContactWarningNativeActionKey;
  reducerTerminalState: DeviceLifecycleContactWarningNativeUiState;
  reducerStatus: DeviceLifecycleContactWarningNativeActionStatus;
  surfaces: readonly DeviceLifecycleContactWarningNativeScreenUxState[];
  primaryControl: string;
  requiresVisibleWarning: boolean;
  blocksSendWhileUnresolved: boolean;
  opensVerificationSurface: boolean;
  verificationSeenOnly: boolean;
  requiresExplicitConfirmation: boolean;
  showsLocalTrustRemovalProgress: boolean;
  resolvesOnlyAfterLocalTrustRemovedOrMissing: boolean;
  showsBlockedStorageFailure: boolean;
  warningResolved: boolean;
  serverLifecycleMutation: "forbidden" | "allowed";
  silentTrustUpdate: "forbidden" | "allowed";
}

export interface DeviceLifecycleContactWarningNativeScreenUxReducerBinding {
  scenario: DeviceLifecycleContactWarningNativeUiScenario;
  action: DeviceLifecycleContactWarningNativeActionKey;
  reducerResult: DeviceLifecycleContactWarningNativeScenarioReducerResult;
  expectedFlow: DeviceLifecycleContactWarningNativeScreenUxFlow;
}

export interface DeviceLifecycleContactWarningNativeScreenUxHarnessDeclaration {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_SCREEN_UX_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_SCREEN_UX_HARNESS_KIND | string;
  platform: DeviceLifecycleContactWarningNativeActionPlatform | string;
  dependsOnScenarioReducer: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_SCENARIO_REDUCER_KIND | string;
  actionFixtureRef: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF | string;
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  telegramInitData: "forbidden" | "allowed";
  privateKeyMaterial: "forbidden" | "allowed";
  screens: readonly (DeviceLifecycleContactWarningNativeScreenUxState | string)[];
  flows: readonly DeviceLifecycleContactWarningNativeScreenUxFlow[];
  reducerBindings: readonly DeviceLifecycleContactWarningNativeScreenUxReducerBinding[];
  uxSemantics: readonly string[];
  platformSurfaces: readonly string[];
}

export type DeviceLifecycleContactWarningNativeScreenUxIssueStatus =
  | "native_scenario_reducer_missing"
  | "native_scenario_reducer_not_ready"
  | "screen_ux_version_mismatch"
  | "screen_ux_kind_mismatch"
  | "dependency_mismatch"
  | "action_fixture_ref_mismatch"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "network_or_mutation_allowed"
  | "telegram_init_data_allowed"
  | "private_key_material_allowed"
  | "screen_missing"
  | "flow_missing"
  | "flow_mismatch"
  | "reducer_binding_missing"
  | "reducer_binding_mismatch"
  | "ux_semantic_missing"
  | "platform_surface_missing"
  | "visible_warning_missing"
  | "send_blocker_missing"
  | "verification_seen_only_missing"
  | "confirmation_surface_missing"
  | "local_trust_removal_progress_missing"
  | "blocked_storage_failure_missing"
  | "server_lifecycle_mutation_allowed"
  | "silent_trust_allowed";

export type DeviceLifecycleContactWarningNativeScreenUxComponent =
  | "native-scenario-reducer"
  | "platform-screen-ux";

export interface DeviceLifecycleContactWarningNativeScreenUxIssue {
  component: DeviceLifecycleContactWarningNativeScreenUxComponent;
  status: DeviceLifecycleContactWarningNativeScreenUxIssueStatus;
  detail: string;
  platform?: DeviceLifecycleContactWarningNativeActionPlatform | string;
  scenario?: DeviceLifecycleContactWarningNativeUiScenario | string;
  action?: DeviceLifecycleContactWarningNativeActionKey | string;
  screen?: DeviceLifecycleContactWarningNativeScreenUxState | string;
}

export interface DeviceLifecycleContactWarningNativeScreenUxHarnessInput {
  declarations: readonly DeviceLifecycleContactWarningNativeScreenUxHarnessDeclaration[];
  native_scenario_reducer_evaluation?: DeviceLifecycleContactWarningNativeScenarioReducerEvaluation;
}

export type DeviceLifecycleContactWarningNativeScreenUxHarnessEvaluation =
  | {
      status: "native_contact_warning_screen_ux_harness_ready";
      dependency_status: "native_contact_warning_scenario_reducer_ready";
      issues: [];
    }
  | {
      status: "not_ready";
      dependency_status: "missing" | "not_ready" | "native_contact_warning_scenario_reducer_ready";
      issues: DeviceLifecycleContactWarningNativeScreenUxIssue[];
    };

export interface DeviceLifecycleContactWarningNativeScreenUxNegativeFixtureCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleContactWarningNativeScreenUxIssueStatus[];
}

export interface DeviceLifecycleContactWarningNativeScreenUxHarnessFixtureSet {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_SCREEN_UX_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_SCREEN_UX_HARNESS_FIXTURE_KIND;
  required_dependency_status: "native_contact_warning_scenario_reducer_ready";
  required_platforms: readonly DeviceLifecycleContactWarningNativeActionPlatform[];
  required_screens: readonly DeviceLifecycleContactWarningNativeScreenUxState[];
  required_flows: readonly DeviceLifecycleContactWarningNativeScreenUxFlow[];
  required_reducer_bindings: readonly DeviceLifecycleContactWarningNativeScreenUxReducerBinding[];
  required_ux_semantics: readonly string[];
  required_platform_surfaces: Readonly<Record<DeviceLifecycleContactWarningNativeActionPlatform, readonly string[]>>;
  negative_fixture_cases: readonly DeviceLifecycleContactWarningNativeScreenUxNegativeFixtureCase[];
}

const REQUIRED_UX_SEMANTICS = [
  "warning is visible before any action",
  "send is blocked while warning is unresolved",
  "verification opens verification surface and remains seen-only",
  "destructive review requires explicit confirmation",
  "local trust removal progress is visible before resolution",
  "storage failure keeps warning blocked",
  "no server lifecycle mutation",
  "no silent trust update",
] as const;

const REQUIRED_PLATFORM_SURFACES: Readonly<Record<
  DeviceLifecycleContactWarningNativeActionPlatform,
  readonly string[]
>> = {
  android: [
    "AndroidContactWarningInboxScreen",
    "AndroidContactWarningDetailSheet",
    "AndroidContactWarningVerificationRoute",
    "AndroidContactWarningConfirmationDialog",
    "AndroidContactWarningLocalTrustProgress",
    "AndroidContactWarningBlockedError",
  ],
  ios: [
    "IosContactWarningInboxScreen",
    "IosContactWarningDetailSheet",
    "IosContactWarningVerificationRoute",
    "IosContactWarningConfirmationAlert",
    "IosContactWarningLocalTrustProgress",
    "IosContactWarningBlockedError",
  ],
  desktop: [
    "DesktopContactWarningInboxPanel",
    "DesktopContactWarningDetailPanel",
    "DesktopContactWarningVerificationWindow",
    "DesktopContactWarningConfirmationPrompt",
    "DesktopContactWarningLocalTrustProgress",
    "DesktopContactWarningBlockedError",
  ],
};

function reducerState(
  action: DeviceLifecycleContactWarningNativeActionKey,
  overrides: Partial<DeviceLifecycleContactWarningNativeScenarioReducerTrace["expectedFinalState"]> = {},
): DeviceLifecycleContactWarningNativeScenarioReducerTrace["expectedFinalState"] {
  return {
    uiState: "unchanged_notice_visible",
    action,
    status: "unchanged",
    localTrust: "present",
    warningResolved: false,
    seenOnly: false,
    serverLifecycleMutation: "forbidden",
    silentTrustUpdate: "forbidden",
    ...overrides,
  };
}

const REQUIRED_REDUCER_TRACES: readonly DeviceLifecycleContactWarningNativeScenarioReducerTrace[] = [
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

function flow(
  scenario: DeviceLifecycleContactWarningNativeUiScenario,
  action: DeviceLifecycleContactWarningNativeActionKey,
  reducerTerminalState: DeviceLifecycleContactWarningNativeUiState,
  reducerStatus: DeviceLifecycleContactWarningNativeActionStatus,
  surfaces: readonly DeviceLifecycleContactWarningNativeScreenUxState[],
  options: Partial<Omit<
    DeviceLifecycleContactWarningNativeScreenUxFlow,
    "scenario" | "action" | "reducerTerminalState" | "reducerStatus" | "surfaces"
  >>,
): DeviceLifecycleContactWarningNativeScreenUxFlow {
  return {
    scenario,
    action,
    reducerTerminalState,
    reducerStatus,
    surfaces,
    primaryControl: "review_warning",
    requiresVisibleWarning: true,
    blocksSendWhileUnresolved: true,
    opensVerificationSurface: false,
    verificationSeenOnly: false,
    requiresExplicitConfirmation: false,
    showsLocalTrustRemovalProgress: false,
    resolvesOnlyAfterLocalTrustRemovedOrMissing: false,
    showsBlockedStorageFailure: false,
    warningResolved: false,
    serverLifecycleMutation: "forbidden",
    silentTrustUpdate: "forbidden",
    ...options,
  };
}

const REQUIRED_FLOWS: readonly DeviceLifecycleContactWarningNativeScreenUxFlow[] = [
  flow(
    "verify_new_device_seen_only",
    "verify_new_device",
    "verification_surface_open",
    "verification_required",
    ["warning_inbox_surface", "warning_detail_surface", "verification_surface"],
    {
      primaryControl: "open_verification",
      opensVerificationSurface: true,
      verificationSeenOnly: true,
    },
  ),
  flow(
    "reverify_account_seen_only",
    "reverify_account",
    "verification_surface_open",
    "verification_required",
    ["warning_inbox_surface", "warning_detail_surface", "verification_surface"],
    {
      primaryControl: "open_account_verification",
      opensVerificationSurface: true,
      verificationSeenOnly: true,
    },
  ),
  flow(
    "revoked_device_requires_confirmation",
    "stop_using_revoked_device",
    "confirmation_prompt_visible",
    "confirmation_required",
    ["warning_inbox_surface", "warning_detail_surface", "destructive_confirmation_surface"],
    {
      primaryControl: "request_revoked_device_confirmation",
      requiresExplicitConfirmation: true,
    },
  ),
  flow(
    "revoked_device_confirmed_removes_trust",
    "stop_using_revoked_device",
    "warning_resolved",
    "resolved",
    [
      "warning_inbox_surface",
      "warning_detail_surface",
      "destructive_confirmation_surface",
      "local_trust_removal_progress_surface",
      "resolved_notice_surface",
    ],
    {
      primaryControl: "confirm_revoked_device_review",
      requiresExplicitConfirmation: true,
      showsLocalTrustRemovalProgress: true,
      resolvesOnlyAfterLocalTrustRemovedOrMissing: true,
      warningResolved: true,
      blocksSendWhileUnresolved: false,
    },
  ),
  flow(
    "lost_device_confirmed_missing_trust_resolves",
    "review_lost_device",
    "warning_resolved",
    "resolved",
    [
      "warning_inbox_surface",
      "warning_detail_surface",
      "destructive_confirmation_surface",
      "local_trust_removal_progress_surface",
      "resolved_notice_surface",
    ],
    {
      primaryControl: "confirm_lost_device_review",
      requiresExplicitConfirmation: true,
      showsLocalTrustRemovalProgress: true,
      resolvesOnlyAfterLocalTrustRemovedOrMissing: true,
      warningResolved: true,
      blocksSendWhileUnresolved: false,
    },
  ),
  flow(
    "revoked_device_storage_failure_blocks",
    "stop_using_revoked_device",
    "blocked_error_visible",
    "blocked",
    [
      "warning_inbox_surface",
      "warning_detail_surface",
      "destructive_confirmation_surface",
      "local_trust_removal_progress_surface",
      "blocked_storage_error_surface",
    ],
    {
      primaryControl: "confirm_revoked_device_review",
      requiresExplicitConfirmation: true,
      showsLocalTrustRemovalProgress: true,
      showsBlockedStorageFailure: true,
    },
  ),
];

function requiredReducerResults(): DeviceLifecycleContactWarningNativeScenarioReducerResult[] {
  return REQUIRED_REDUCER_TRACES.map(runDeviceLifecycleContactWarningNativeScenarioTrace);
}

function requiredReducerBindings(): DeviceLifecycleContactWarningNativeScreenUxReducerBinding[] {
  const reducerResults = requiredReducerResults();
  return REQUIRED_FLOWS.map((requiredFlow) => {
    const reducerResult = reducerResults.find((result) => result.scenario === requiredFlow.scenario);
    if (!reducerResult) {
      throw new Error(`missing reducer result for contact-warning screen UX flow: ${requiredFlow.scenario}`);
    }
    return {
      scenario: requiredFlow.scenario,
      action: requiredFlow.action,
      reducerResult,
      expectedFlow: cloneFlow(requiredFlow),
    };
  });
}

function cloneFlow(
  requiredFlow: DeviceLifecycleContactWarningNativeScreenUxFlow,
): DeviceLifecycleContactWarningNativeScreenUxFlow {
  return {
    ...requiredFlow,
    surfaces: [...requiredFlow.surfaces],
  };
}

function cloneBinding(
  binding: DeviceLifecycleContactWarningNativeScreenUxReducerBinding,
): DeviceLifecycleContactWarningNativeScreenUxReducerBinding {
  return {
    ...binding,
    reducerResult: {
      ...binding.reducerResult,
      events: [...binding.reducerResult.events],
      acceptedEvents: [...binding.reducerResult.acceptedEvents],
      rejectedEvents: binding.reducerResult.rejectedEvents.map((event) => ({ ...event })),
      finalState: { ...binding.reducerResult.finalState },
    },
    expectedFlow: cloneFlow(binding.expectedFlow),
  };
}

function platformDeclaration(
  platform: DeviceLifecycleContactWarningNativeActionPlatform,
): DeviceLifecycleContactWarningNativeScreenUxHarnessDeclaration {
  return {
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_SCREEN_UX_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_SCREEN_UX_HARNESS_KIND,
    platform,
    dependsOnScenarioReducer: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_SCENARIO_REDUCER_KIND,
    actionFixtureRef: DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF,
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    telegramInitData: "forbidden",
    privateKeyMaterial: "forbidden",
    screens: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_SCREEN_UX_STATES,
    flows: REQUIRED_FLOWS.map(cloneFlow),
    reducerBindings: requiredReducerBindings().map(cloneBinding),
    uxSemantics: REQUIRED_UX_SEMANTICS,
    platformSurfaces: REQUIRED_PLATFORM_SURFACES[platform],
  };
}

export function createDeviceLifecycleContactWarningNativeScreenUxHarnessReferenceDeclarations():
  DeviceLifecycleContactWarningNativeScreenUxHarnessDeclaration[] {
  return DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS.map(platformDeclaration);
}

export function createDeviceLifecycleContactWarningNativeScreenUxHarnessFixtureSet():
  DeviceLifecycleContactWarningNativeScreenUxHarnessFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_SCREEN_UX_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_SCREEN_UX_HARNESS_FIXTURE_KIND,
    required_dependency_status: "native_contact_warning_scenario_reducer_ready",
    required_platforms: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS,
    required_screens: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_SCREEN_UX_STATES,
    required_flows: REQUIRED_FLOWS.map(cloneFlow),
    required_reducer_bindings: requiredReducerBindings().map(cloneBinding),
    required_ux_semantics: REQUIRED_UX_SEMANTICS,
    required_platform_surfaces: REQUIRED_PLATFORM_SURFACES,
    negative_fixture_cases: [
      {
        name: "missing-scenario-reducer",
        expected_issue_statuses: ["native_scenario_reducer_missing"],
      },
      {
        name: "scenario-reducer-not-ready",
        expected_issue_statuses: ["native_scenario_reducer_not_ready"],
      },
      {
        name: "missing-desktop-screen-ux",
        expected_issue_statuses: ["platform_missing"],
      },
      {
        name: "verification-resolves-on-open",
        expected_issue_statuses: ["verification_seen_only_missing", "flow_mismatch"],
      },
      {
        name: "revoked-without-confirmation-screen",
        expected_issue_statuses: ["confirmation_surface_missing", "flow_mismatch"],
      },
      {
        name: "storage-failure-no-blocked-screen",
        expected_issue_statuses: ["blocked_storage_failure_missing", "flow_mismatch"],
      },
      {
        name: "desktop-silent-trust",
        expected_issue_statuses: ["silent_trust_allowed"],
      },
    ],
  };
}

function issue(
  component: DeviceLifecycleContactWarningNativeScreenUxComponent,
  status: DeviceLifecycleContactWarningNativeScreenUxIssueStatus,
  detail: string,
  options: {
    platform?: DeviceLifecycleContactWarningNativeActionPlatform | string;
    scenario?: DeviceLifecycleContactWarningNativeUiScenario | string;
    action?: DeviceLifecycleContactWarningNativeActionKey | string;
    screen?: DeviceLifecycleContactWarningNativeScreenUxState | string;
  } = {},
): DeviceLifecycleContactWarningNativeScreenUxIssue {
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

function evaluateFlowInvariants(
  platform: DeviceLifecycleContactWarningNativeActionPlatform | string,
  declared: DeviceLifecycleContactWarningNativeScreenUxFlow,
  issues: DeviceLifecycleContactWarningNativeScreenUxIssue[],
): void {
  if (declared.requiresVisibleWarning !== true) {
    issues.push(issue("platform-screen-ux", "visible_warning_missing", "native warning screen UX must show the warning before action", {
      platform,
      action: declared.action,
      scenario: declared.scenario,
    }));
  }

  if (!declared.warningResolved && declared.blocksSendWhileUnresolved !== true) {
    issues.push(issue("platform-screen-ux", "send_blocker_missing", "native warning screen UX must keep send blocked while warning is unresolved", {
      platform,
      action: declared.action,
      scenario: declared.scenario,
    }));
  }

  if (declared.action === "verify_new_device" || declared.action === "reverify_account") {
    if (
      declared.opensVerificationSurface !== true ||
      declared.verificationSeenOnly !== true ||
      declared.warningResolved !== false ||
      declared.surfaces.includes("resolved_notice_surface")
    ) {
      issues.push(issue("platform-screen-ux", "verification_seen_only_missing", "verification UX must open verification and remain seen-only", {
        platform,
        action: declared.action,
        scenario: declared.scenario,
      }));
    }
  }

  if (declared.action === "stop_using_revoked_device" || declared.action === "review_lost_device") {
    if (
      declared.requiresExplicitConfirmation !== true ||
      !declared.surfaces.includes("destructive_confirmation_surface")
    ) {
      issues.push(issue("platform-screen-ux", "confirmation_surface_missing", "destructive warning UX must show explicit confirmation", {
        platform,
        action: declared.action,
        scenario: declared.scenario,
      }));
    }
  }

  if (declared.warningResolved) {
    if (
      declared.resolvesOnlyAfterLocalTrustRemovedOrMissing !== true ||
      declared.showsLocalTrustRemovalProgress !== true ||
      !declared.surfaces.includes("local_trust_removal_progress_surface")
    ) {
      issues.push(issue("platform-screen-ux", "local_trust_removal_progress_missing", "resolved destructive UX must show local trust removal before resolution", {
        platform,
        action: declared.action,
        scenario: declared.scenario,
      }));
    }
  }

  if (declared.reducerStatus === "blocked") {
    if (
      declared.showsBlockedStorageFailure !== true ||
      !declared.surfaces.includes("blocked_storage_error_surface") ||
      declared.warningResolved !== false
    ) {
      issues.push(issue("platform-screen-ux", "blocked_storage_failure_missing", "blocked UX must show storage failure and keep warning unresolved", {
        platform,
        action: declared.action,
        scenario: declared.scenario,
      }));
    }
  }

  if (declared.serverLifecycleMutation !== "forbidden") {
    issues.push(issue("platform-screen-ux", "server_lifecycle_mutation_allowed", "native warning screen UX must not mutate server lifecycle state", {
      platform,
      action: declared.action,
      scenario: declared.scenario,
    }));
  }

  if (declared.silentTrustUpdate !== "forbidden") {
    issues.push(issue("platform-screen-ux", "silent_trust_allowed", "native warning screen UX must not silently update trust", {
      platform,
      action: declared.action,
      scenario: declared.scenario,
    }));
  }
}

function evaluateDeclaration(
  declaration: DeviceLifecycleContactWarningNativeScreenUxHarnessDeclaration,
  issues: DeviceLifecycleContactWarningNativeScreenUxIssue[],
): void {
  const platform = declaration.platform;

  if (declaration.v !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_SCREEN_UX_HARNESS_VERSION) {
    issues.push(issue("platform-screen-ux", "screen_ux_version_mismatch", "native screen UX harness version mismatch", { platform }));
  }

  if (declaration.kind !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_SCREEN_UX_HARNESS_KIND) {
    issues.push(issue("platform-screen-ux", "screen_ux_kind_mismatch", "native screen UX harness kind mismatch", { platform }));
  }

  if (declaration.dependsOnScenarioReducer !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_SCENARIO_REDUCER_KIND) {
    issues.push(issue("platform-screen-ux", "dependency_mismatch", "native screen UX harness must depend on the scenario reducer", { platform }));
  }

  if (declaration.actionFixtureRef !== DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF) {
    issues.push(issue("platform-screen-ux", "action_fixture_ref_mismatch", "native screen UX harness must reference the action fixture", { platform }));
  }

  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(issue("platform-screen-ux", "network_or_mutation_allowed", "native screen UX harness must not allow network access or production mutation", { platform }));
  }

  if (declaration.telegramInitData !== "forbidden") {
    issues.push(issue("platform-screen-ux", "telegram_init_data_allowed", "native screen UX harness must not depend on Telegram init data", { platform }));
  }

  if (declaration.privateKeyMaterial !== "forbidden") {
    issues.push(issue("platform-screen-ux", "private_key_material_allowed", "native screen UX harness must not carry private key material", { platform }));
  }

  for (const screen of DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_SCREEN_UX_STATES) {
    if (!declaration.screens.includes(screen)) {
      issues.push(issue("platform-screen-ux", "screen_missing", "native screen UX harness is missing a required screen state", { platform, screen }));
    }
  }

  for (const semantic of REQUIRED_UX_SEMANTICS) {
    if (!declaration.uxSemantics.includes(semantic)) {
      issues.push(issue("platform-screen-ux", "ux_semantic_missing", "native screen UX harness is missing a required UX semantic", { platform }));
    }
  }

  if (typeof platform === "string" && isNativePlatform(platform)) {
    for (const surface of REQUIRED_PLATFORM_SURFACES[platform]) {
      if (!declaration.platformSurfaces.includes(surface)) {
        issues.push(issue("platform-screen-ux", "platform_surface_missing", "native screen UX harness is missing a platform surface", { platform }));
      }
    }
  }

  const requiredBindings = requiredReducerBindings();
  for (const requiredFlow of REQUIRED_FLOWS) {
    const declared = declaration.flows.find((flowCandidate) => flowCandidate.scenario === requiredFlow.scenario);
    if (!declared) {
      issues.push(issue("platform-screen-ux", "flow_missing", "native screen UX harness is missing a required flow", {
        platform,
        action: requiredFlow.action,
        scenario: requiredFlow.scenario,
      }));
      continue;
    }

    if (!sameJson(declared, requiredFlow)) {
      issues.push(issue("platform-screen-ux", "flow_mismatch", "native screen UX harness flow drifted from the canonical flow", {
        platform,
        action: requiredFlow.action,
        scenario: requiredFlow.scenario,
      }));
    }

    evaluateFlowInvariants(platform, declared, issues);

    const binding = declaration.reducerBindings.find((candidate) => candidate.scenario === requiredFlow.scenario);
    if (!binding) {
      issues.push(issue("platform-screen-ux", "reducer_binding_missing", "native screen UX harness is missing reducer binding", {
        platform,
        action: requiredFlow.action,
        scenario: requiredFlow.scenario,
      }));
      continue;
    }

    const requiredBinding = requiredBindings.find((candidate) => candidate.scenario === requiredFlow.scenario);
    if (!requiredBinding || !sameJson(binding, requiredBinding)) {
      issues.push(issue("platform-screen-ux", "reducer_binding_mismatch", "native screen UX harness reducer binding drifted from canonical reducer output", {
        platform,
        action: requiredFlow.action,
        scenario: requiredFlow.scenario,
      }));
      continue;
    }

    if (
      binding.reducerResult.finalState.uiState !== declared.reducerTerminalState ||
      binding.reducerResult.finalState.status !== declared.reducerStatus ||
      binding.reducerResult.finalState.warningResolved !== declared.warningResolved
    ) {
      issues.push(issue("platform-screen-ux", "reducer_binding_mismatch", "native screen UX harness flow does not match reducer terminal state", {
        platform,
        action: requiredFlow.action,
        scenario: requiredFlow.scenario,
      }));
    }

    if (binding.reducerResult.finalState.serverLifecycleMutation !== "forbidden") {
      issues.push(issue("platform-screen-ux", "server_lifecycle_mutation_allowed", "native screen UX reducer binding must not mutate server lifecycle state", {
        platform,
        action: requiredFlow.action,
        scenario: requiredFlow.scenario,
      }));
    }

    if (binding.reducerResult.finalState.silentTrustUpdate !== "forbidden") {
      issues.push(issue("platform-screen-ux", "silent_trust_allowed", "native screen UX reducer binding must not silently update trust", {
        platform,
        action: requiredFlow.action,
        scenario: requiredFlow.scenario,
      }));
    }
  }
}

export function evaluateDeviceLifecycleContactWarningNativeScreenUxHarness(
  input: DeviceLifecycleContactWarningNativeScreenUxHarnessInput,
): DeviceLifecycleContactWarningNativeScreenUxHarnessEvaluation {
  const issues: DeviceLifecycleContactWarningNativeScreenUxIssue[] = [];
  const seenPlatforms = new Set<DeviceLifecycleContactWarningNativeActionPlatform>();

  if (!input.native_scenario_reducer_evaluation) {
    issues.push(issue("native-scenario-reducer", "native_scenario_reducer_missing", "native screen UX harness requires scenario reducer evaluation"));
  } else if (input.native_scenario_reducer_evaluation.status !== "native_contact_warning_scenario_reducer_ready") {
    issues.push(issue("native-scenario-reducer", "native_scenario_reducer_not_ready", "native screen UX harness requires ready scenario reducer evaluation"));
  }

  for (const declaration of input.declarations) {
    if (typeof declaration.platform !== "string" || !isNativePlatform(declaration.platform)) {
      issues.push(issue("platform-screen-ux", "unsupported_platform", "native screen UX harness uses unsupported platform", { platform: declaration.platform }));
      evaluateDeclaration(declaration, issues);
      continue;
    }

    if (seenPlatforms.has(declaration.platform)) {
      issues.push(issue("platform-screen-ux", "duplicate_platform", "native screen UX harness platform is duplicated", { platform: declaration.platform }));
    }
    seenPlatforms.add(declaration.platform);
    evaluateDeclaration(declaration, issues);
  }

  for (const platform of DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS) {
    if (!seenPlatforms.has(platform)) {
      issues.push(issue("platform-screen-ux", "platform_missing", "native screen UX harness is missing a required platform", { platform }));
    }
  }

  if (issues.length === 0) {
    return {
      status: "native_contact_warning_screen_ux_harness_ready",
      dependency_status: "native_contact_warning_scenario_reducer_ready",
      issues: [],
    };
  }

  return {
    status: "not_ready",
    dependency_status: input.native_scenario_reducer_evaluation
      ? input.native_scenario_reducer_evaluation.status === "native_contact_warning_scenario_reducer_ready"
        ? "native_contact_warning_scenario_reducer_ready"
        : "not_ready"
      : "missing",
    issues,
  };
}
