export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_HARNESS_VERSION = 1;
export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_HARNESS_KIND =
  "device-lifecycle-contact-warning-native-action-harness";
export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_HARNESS_FIXTURE_KIND =
  "device-lifecycle-contact-warning-native-action-harness-fixtures";
export const DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF =
  "tests/fixtures/device-lifecycle-contact-warning-actions.v1.json";
export const DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_CONTRACT =
  "device_lifecycle_contact_warning_actions";

export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS = [
  "android",
  "ios",
  "desktop",
] as const;

export type DeviceLifecycleContactWarningNativeActionPlatform =
  typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS[number];

export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_STATUSES = [
  "verification_required",
  "confirmation_required",
  "resolved",
  "unchanged",
  "blocked",
] as const;

export type DeviceLifecycleContactWarningNativeActionStatus =
  typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_STATUSES[number];

export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_KEYS = [
  "verify_new_device",
  "stop_using_revoked_device",
  "review_lost_device",
  "reverify_account",
] as const;

export type DeviceLifecycleContactWarningNativeActionKey =
  typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_KEYS[number];

export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_SCENARIOS = [
  "verify_new_device_seen_only",
  "reverify_account_seen_only",
  "revoked_device_requires_confirmation",
  "revoked_device_confirmed_removes_trust",
  "lost_device_confirmed_missing_trust_resolves",
  "revoked_device_storage_failure_blocks",
] as const;

export type DeviceLifecycleContactWarningNativeActionScenario =
  typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_SCENARIOS[number];

export type DeviceLifecycleContactWarningNativeActionPlanKind =
  | "open_verification"
  | "remove_local_trust";

export interface DeviceLifecycleContactWarningNativeActionRequirement {
  planKind: DeviceLifecycleContactWarningNativeActionPlanKind;
  requiresConfirmation: boolean;
  seenOnly: boolean;
  resolvesWarning: boolean;
  localTrustRemovalBeforeResolution: boolean;
  serverLifecycleMutation: "forbidden" | "allowed";
  silentTrustUpdate: "forbidden" | "allowed";
  confirmation?: "revoked_device" | "lost_device";
  resolution?: "removed_revoked_device" | "reviewed_lost_device";
}

export type DeviceLifecycleContactWarningNativeActionRequirements =
  Readonly<Record<
    DeviceLifecycleContactWarningNativeActionKey,
    DeviceLifecycleContactWarningNativeActionRequirement
  >>;

export interface DeviceLifecycleContactWarningNativeActionHarnessDeclaration {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_HARNESS_KIND | string;
  platform: DeviceLifecycleContactWarningNativeActionPlatform | string;
  fixtureRef: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF | string;
  contract: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_CONTRACT | string;
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  telegramInitData: "forbidden" | "allowed";
  privateKeyMaterial: "forbidden" | "allowed";
  requiredActionStatuses: readonly DeviceLifecycleContactWarningNativeActionStatus[] | readonly string[];
  scenarioTraces: readonly DeviceLifecycleContactWarningNativeActionScenario[] | readonly string[];
  actions: Partial<Record<
    DeviceLifecycleContactWarningNativeActionKey,
    DeviceLifecycleContactWarningNativeActionRequirement
  >>;
  platformSignals: readonly string[];
}

export interface DeviceLifecycleContactWarningActionFixturePlan {
  kind: string;
  action: string;
  requires_confirmation: boolean;
  confirmation?: string;
  resolution?: string;
}

export interface DeviceLifecycleContactWarningActionFixtureSet {
  fixture_version: number;
  contract: string;
  required_action_statuses: readonly string[];
  action_plans: readonly {
    name: string;
    plan: DeviceLifecycleContactWarningActionFixturePlan;
  }[];
  scenario_traces: readonly {
    name: string;
    result: {
      status: string;
    };
  }[];
}

export type DeviceLifecycleContactWarningNativeActionHarnessIssueStatus =
  | "action_fixture_missing"
  | "action_fixture_contract_mismatch"
  | "action_fixture_status_missing"
  | "action_fixture_plan_missing"
  | "action_fixture_plan_mismatch"
  | "action_fixture_scenario_missing"
  | "harness_version_mismatch"
  | "harness_kind_mismatch"
  | "fixture_ref_mismatch"
  | "contract_mismatch"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "action_missing"
  | "action_plan_mismatch"
  | "action_status_missing"
  | "scenario_trace_missing"
  | "platform_signal_missing"
  | "network_or_mutation_allowed"
  | "telegram_init_data_allowed"
  | "private_key_material_allowed"
  | "silent_trust_allowed"
  | "confirmation_required_missing"
  | "local_trust_removal_missing"
  | "verification_seen_only_missing"
  | "server_lifecycle_mutation_allowed";

export type DeviceLifecycleContactWarningNativeActionHarnessComponent =
  | "action-fixture"
  | "platform-harness";

export interface DeviceLifecycleContactWarningNativeActionHarnessIssue {
  component: DeviceLifecycleContactWarningNativeActionHarnessComponent;
  status: DeviceLifecycleContactWarningNativeActionHarnessIssueStatus;
  detail: string;
  platform?: DeviceLifecycleContactWarningNativeActionPlatform | string;
  action?: DeviceLifecycleContactWarningNativeActionKey | string;
  scenario?: DeviceLifecycleContactWarningNativeActionScenario | string;
}

export interface DeviceLifecycleContactWarningNativeActionHarnessInput {
  harnesses: readonly DeviceLifecycleContactWarningNativeActionHarnessDeclaration[];
  action_fixture?: DeviceLifecycleContactWarningActionFixtureSet;
}

export type DeviceLifecycleContactWarningNativeActionHarnessEvaluation =
  | {
      status: "native_contact_warning_action_harness_ready";
      contract: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_CONTRACT;
      fixture_ref: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF;
      issues: [];
    }
  | {
      status: "not_ready";
      contract: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_CONTRACT;
      fixture_ref: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF;
      issues: DeviceLifecycleContactWarningNativeActionHarnessIssue[];
    };

export interface DeviceLifecycleContactWarningNativeActionHarnessNegativeFixtureCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleContactWarningNativeActionHarnessIssueStatus[];
}

export interface DeviceLifecycleContactWarningNativeActionHarnessFixtureSet {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_HARNESS_FIXTURE_KIND;
  required_harness_status: "native_contact_warning_action_harness_ready";
  action_fixture_ref: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF;
  action_fixture_contract: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_CONTRACT;
  required_platforms: readonly DeviceLifecycleContactWarningNativeActionPlatform[];
  required_action_statuses: readonly DeviceLifecycleContactWarningNativeActionStatus[];
  required_action_plans: DeviceLifecycleContactWarningNativeActionRequirements;
  required_scenario_traces: readonly DeviceLifecycleContactWarningNativeActionScenario[];
  required_platform_signals: Readonly<Record<DeviceLifecycleContactWarningNativeActionPlatform, readonly string[]>>;
  negative_fixture_cases: readonly DeviceLifecycleContactWarningNativeActionHarnessNegativeFixtureCase[];
}

const REQUIRED_PLATFORM_SIGNALS: Readonly<Record<
  DeviceLifecycleContactWarningNativeActionPlatform,
  readonly string[]
>> = {
  android: [
    "Android lifecycle warning UI",
    "Android explicit confirmation dialog",
    "Android local identity-trust storage",
  ],
  ios: [
    "iOS lifecycle warning UI",
    "iOS explicit confirmation alert",
    "iOS local identity-trust storage",
  ],
  desktop: [
    "desktop lifecycle warning UI",
    "desktop explicit confirmation prompt",
    "desktop local identity-trust storage",
  ],
};

const ACTION_REQUIREMENTS: DeviceLifecycleContactWarningNativeActionRequirements = {
  verify_new_device: {
    planKind: "open_verification",
    requiresConfirmation: false,
    seenOnly: true,
    resolvesWarning: false,
    localTrustRemovalBeforeResolution: false,
    serverLifecycleMutation: "forbidden",
    silentTrustUpdate: "forbidden",
  },
  stop_using_revoked_device: {
    planKind: "remove_local_trust",
    requiresConfirmation: true,
    seenOnly: false,
    resolvesWarning: true,
    localTrustRemovalBeforeResolution: true,
    serverLifecycleMutation: "forbidden",
    silentTrustUpdate: "forbidden",
    confirmation: "revoked_device",
    resolution: "removed_revoked_device",
  },
  review_lost_device: {
    planKind: "remove_local_trust",
    requiresConfirmation: true,
    seenOnly: false,
    resolvesWarning: true,
    localTrustRemovalBeforeResolution: true,
    serverLifecycleMutation: "forbidden",
    silentTrustUpdate: "forbidden",
    confirmation: "lost_device",
    resolution: "reviewed_lost_device",
  },
  reverify_account: {
    planKind: "open_verification",
    requiresConfirmation: false,
    seenOnly: true,
    resolvesWarning: false,
    localTrustRemovalBeforeResolution: false,
    serverLifecycleMutation: "forbidden",
    silentTrustUpdate: "forbidden",
  },
};

function issue(
  component: DeviceLifecycleContactWarningNativeActionHarnessComponent,
  status: DeviceLifecycleContactWarningNativeActionHarnessIssueStatus,
  detail: string,
  options: {
    platform?: DeviceLifecycleContactWarningNativeActionPlatform | string;
    action?: DeviceLifecycleContactWarningNativeActionKey | string;
    scenario?: DeviceLifecycleContactWarningNativeActionScenario | string;
  } = {},
): DeviceLifecycleContactWarningNativeActionHarnessIssue {
  return {
    component,
    status,
    detail,
    ...options,
  };
}

function isNativeActionPlatform(value: string): value is DeviceLifecycleContactWarningNativeActionPlatform {
  return DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS.includes(
    value as DeviceLifecycleContactWarningNativeActionPlatform,
  );
}

function actionEntries(): [DeviceLifecycleContactWarningNativeActionKey, DeviceLifecycleContactWarningNativeActionRequirement][] {
  return Object.entries(ACTION_REQUIREMENTS) as [
    DeviceLifecycleContactWarningNativeActionKey,
    DeviceLifecycleContactWarningNativeActionRequirement,
  ][];
}

function createActions(): DeviceLifecycleContactWarningNativeActionRequirements {
  return Object.fromEntries(
    actionEntries().map(([action, requirement]) => [action, { ...requirement }]),
  ) as DeviceLifecycleContactWarningNativeActionRequirements;
}

function platformHarness(
  platform: DeviceLifecycleContactWarningNativeActionPlatform,
): DeviceLifecycleContactWarningNativeActionHarnessDeclaration {
  return {
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_HARNESS_KIND,
    platform,
    fixtureRef: DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF,
    contract: DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_CONTRACT,
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    telegramInitData: "forbidden",
    privateKeyMaterial: "forbidden",
    requiredActionStatuses: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_STATUSES,
    scenarioTraces: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_SCENARIOS,
    actions: createActions(),
    platformSignals: REQUIRED_PLATFORM_SIGNALS[platform],
  };
}

export function createDeviceLifecycleContactWarningNativeActionReferenceHarnesses():
  DeviceLifecycleContactWarningNativeActionHarnessDeclaration[] {
  return DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS.map(platformHarness);
}

export function createDeviceLifecycleContactWarningNativeActionHarnessFixtureSet():
  DeviceLifecycleContactWarningNativeActionHarnessFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_HARNESS_FIXTURE_KIND,
    required_harness_status: "native_contact_warning_action_harness_ready",
    action_fixture_ref: DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF,
    action_fixture_contract: DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_CONTRACT,
    required_platforms: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS,
    required_action_statuses: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_STATUSES,
    required_action_plans: createActions(),
    required_scenario_traces: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_SCENARIOS,
    required_platform_signals: REQUIRED_PLATFORM_SIGNALS,
    negative_fixture_cases: [
      {
        name: "missing-action-fixture",
        expected_issue_statuses: ["action_fixture_missing"],
      },
      {
        name: "missing-desktop-harness",
        expected_issue_statuses: ["platform_missing"],
      },
      {
        name: "ios-network-access",
        expected_issue_statuses: ["network_or_mutation_allowed"],
      },
      {
        name: "android-silent-trust",
        expected_issue_statuses: ["silent_trust_allowed"],
      },
      {
        name: "revoked-without-confirmation",
        expected_issue_statuses: ["confirmation_required_missing"],
      },
      {
        name: "action-fixture-plan-drift",
        expected_issue_statuses: ["action_fixture_plan_mismatch"],
      },
    ],
  };
}

function evaluateActionFixture(
  actionFixture: DeviceLifecycleContactWarningActionFixtureSet | undefined,
  issues: DeviceLifecycleContactWarningNativeActionHarnessIssue[],
): void {
  if (!actionFixture) {
    issues.push(issue("action-fixture", "action_fixture_missing", "contact-warning action fixture is required"));
    return;
  }

  if (actionFixture.contract !== DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_CONTRACT) {
    issues.push(issue(
      "action-fixture",
      "action_fixture_contract_mismatch",
      "contact-warning action fixture must use the canonical contract marker",
    ));
  }

  for (const status of DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_STATUSES) {
    if (!actionFixture.required_action_statuses.includes(status)) {
      issues.push(issue(
        "action-fixture",
        "action_fixture_status_missing",
        "contact-warning action fixture is missing a required action status",
      ));
    }
  }

  for (const [action, requirement] of actionEntries()) {
    const fixturePlan = actionFixture.action_plans.find((entry) => entry.name === action)?.plan;
    if (!fixturePlan) {
      issues.push(issue(
        "action-fixture",
        "action_fixture_plan_missing",
        "contact-warning action fixture is missing a required action plan",
        { action },
      ));
      continue;
    }

    if (
      fixturePlan.action !== action ||
      fixturePlan.kind !== requirement.planKind ||
      fixturePlan.requires_confirmation !== requirement.requiresConfirmation ||
      fixturePlan.confirmation !== requirement.confirmation ||
      fixturePlan.resolution !== requirement.resolution
    ) {
      issues.push(issue(
        "action-fixture",
        "action_fixture_plan_mismatch",
        "contact-warning action fixture plan drifted from native harness requirements",
        { action },
      ));
    }
  }

  for (const scenario of DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_SCENARIOS) {
    if (!actionFixture.scenario_traces.some((entry) => entry.name === scenario)) {
      issues.push(issue(
        "action-fixture",
        "action_fixture_scenario_missing",
        "contact-warning action fixture is missing a required scenario trace",
        { scenario },
      ));
    }
  }
}

function evaluateHarnessDeclaration(
  harness: DeviceLifecycleContactWarningNativeActionHarnessDeclaration,
  issues: DeviceLifecycleContactWarningNativeActionHarnessIssue[],
): void {
  const platform = harness.platform;

  if (harness.v !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_HARNESS_VERSION) {
    issues.push(issue("platform-harness", "harness_version_mismatch", "native action harness version mismatch", { platform }));
  }

  if (harness.kind !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_HARNESS_KIND) {
    issues.push(issue("platform-harness", "harness_kind_mismatch", "native action harness kind mismatch", { platform }));
  }

  if (harness.fixtureRef !== DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF) {
    issues.push(issue("platform-harness", "fixture_ref_mismatch", "native action harness must consume the canonical action fixture", { platform }));
  }

  if (harness.contract !== DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_CONTRACT) {
    issues.push(issue("platform-harness", "contract_mismatch", "native action harness contract marker mismatch", { platform }));
  }

  if (harness.networkAccess !== "forbidden" || harness.productionMutation !== "forbidden") {
    issues.push(issue("platform-harness", "network_or_mutation_allowed", "native action harness must not allow network access or production mutation", { platform }));
  }

  if (harness.telegramInitData !== "forbidden") {
    issues.push(issue("platform-harness", "telegram_init_data_allowed", "native action harness must not depend on Telegram init data", { platform }));
  }

  if (harness.privateKeyMaterial !== "forbidden") {
    issues.push(issue("platform-harness", "private_key_material_allowed", "native action harness must not carry private key material", { platform }));
  }

  for (const status of DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_STATUSES) {
    if (!harness.requiredActionStatuses.includes(status)) {
      issues.push(issue("platform-harness", "action_status_missing", "native action harness is missing a required outcome status", { platform }));
    }
  }

  for (const scenario of DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_SCENARIOS) {
    if (!harness.scenarioTraces.includes(scenario)) {
      issues.push(issue("platform-harness", "scenario_trace_missing", "native action harness is missing a required scenario trace", { platform, scenario }));
    }
  }

  if (typeof platform === "string" && isNativeActionPlatform(platform)) {
    for (const signal of REQUIRED_PLATFORM_SIGNALS[platform]) {
      if (!harness.platformSignals.includes(signal)) {
        issues.push(issue("platform-harness", "platform_signal_missing", "native action harness is missing a platform signal", { platform }));
      }
    }
  }

  for (const [action, requirement] of actionEntries()) {
    const declared = harness.actions[action];
    if (!declared) {
      issues.push(issue("platform-harness", "action_missing", "native action harness is missing a required action", { platform, action }));
      continue;
    }

    if (
      declared.planKind !== requirement.planKind ||
      declared.requiresConfirmation !== requirement.requiresConfirmation ||
      declared.resolvesWarning !== requirement.resolvesWarning ||
      declared.resolution !== requirement.resolution
    ) {
      issues.push(issue("platform-harness", "action_plan_mismatch", "native action harness action plan mismatch", { platform, action }));
    }

    if (requirement.requiresConfirmation && declared.requiresConfirmation !== true) {
      issues.push(issue("platform-harness", "confirmation_required_missing", "native action harness must require confirmation for destructive warning actions", { platform, action }));
    }

    if (requirement.localTrustRemovalBeforeResolution && declared.localTrustRemovalBeforeResolution !== true) {
      issues.push(issue("platform-harness", "local_trust_removal_missing", "native action harness must remove local trust before resolving revoked/lost warnings", { platform, action }));
    }

    if (requirement.seenOnly && declared.seenOnly !== true) {
      issues.push(issue("platform-harness", "verification_seen_only_missing", "native action harness verification actions must remain seen-only", { platform, action }));
    }

    if (declared.serverLifecycleMutation !== "forbidden") {
      issues.push(issue("platform-harness", "server_lifecycle_mutation_allowed", "native action harness must not mutate server lifecycle state", { platform, action }));
    }

    if (declared.silentTrustUpdate !== "forbidden") {
      issues.push(issue("platform-harness", "silent_trust_allowed", "native action harness must not allow silent trust updates", { platform, action }));
    }
  }
}

export function evaluateDeviceLifecycleContactWarningNativeActionHarness(
  input: DeviceLifecycleContactWarningNativeActionHarnessInput,
): DeviceLifecycleContactWarningNativeActionHarnessEvaluation {
  const issues: DeviceLifecycleContactWarningNativeActionHarnessIssue[] = [];
  const seenPlatforms = new Set<DeviceLifecycleContactWarningNativeActionPlatform>();

  evaluateActionFixture(input.action_fixture, issues);

  for (const harness of input.harnesses) {
    if (typeof harness.platform !== "string" || !isNativeActionPlatform(harness.platform)) {
      issues.push(issue("platform-harness", "unsupported_platform", "native action harness uses an unsupported platform", { platform: harness.platform }));
      evaluateHarnessDeclaration(harness, issues);
      continue;
    }

    if (seenPlatforms.has(harness.platform)) {
      issues.push(issue("platform-harness", "duplicate_platform", "native action harness platform is duplicated", { platform: harness.platform }));
    }
    seenPlatforms.add(harness.platform);
    evaluateHarnessDeclaration(harness, issues);
  }

  for (const platform of DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS) {
    if (!seenPlatforms.has(platform)) {
      issues.push(issue("platform-harness", "platform_missing", "native action harness is missing a required platform", { platform }));
    }
  }

  if (issues.length === 0) {
    return {
      status: "native_contact_warning_action_harness_ready",
      contract: DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_CONTRACT,
      fixture_ref: DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF,
      issues: [],
    };
  }

  return {
    status: "not_ready",
    contract: DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_CONTRACT,
    fixture_ref: DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF,
    issues,
  };
}
