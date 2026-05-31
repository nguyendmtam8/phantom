import {
  DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF,
  DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS,
  type DeviceLifecycleContactWarningNativeActionKey,
  type DeviceLifecycleContactWarningNativeActionPlatform,
} from "./deviceLifecycleContactWarningNativeActionHarness.js";
import {
  type DeviceLifecycleContactWarningNativePlatformAdapterOperation,
} from "./deviceLifecycleContactWarningNativePlatformAdapterFacade.js";
import {
  DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_PAYLOAD_FIXTURES_KIND,
  createDeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureReferenceDeclarations,
  createDeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureSet,
  type DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureDeclaration,
  type DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureEvaluation,
  type DeviceLifecycleContactWarningNativePlatformAdapterScenarioPayloadTrace,
} from "./deviceLifecycleContactWarningNativePlatformAdapterPayloadFixtures.js";
import {
  type DeviceLifecycleContactWarningNativePlatformAdapterScenarioFinalState,
} from "./deviceLifecycleContactWarningNativePlatformAdapterScenarioHarness.js";
import {
  type DeviceLifecycleContactWarningNativeUiScenario,
} from "./deviceLifecycleContactWarningNativeUiStateContract.js";

export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_REPLAY_IDEMPOTENCY_HARNESS_VERSION = 1;
export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_REPLAY_IDEMPOTENCY_HARNESS_KIND =
  "device-lifecycle-contact-warning-native-platform-adapter-replay-idempotency-harness";
export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_REPLAY_IDEMPOTENCY_HARNESS_FIXTURE_KIND =
  "device-lifecycle-contact-warning-native-platform-adapter-replay-idempotency-harness-fixtures";

export interface DeviceLifecycleContactWarningNativePlatformAdapterReplayCase {
  caseName: string;
  scenario: DeviceLifecycleContactWarningNativeUiScenario | string;
  action: DeviceLifecycleContactWarningNativeActionKey | string;
  sourceScenarioPayloadTraceRef: string;
  replayedOperationKinds: readonly string[];
  firstFinalState: DeviceLifecycleContactWarningNativePlatformAdapterScenarioFinalState;
  replayFinalState: DeviceLifecycleContactWarningNativePlatformAdapterScenarioFinalState;
  expectedIdempotencyKey: string;
  firstResult: string;
  replayResult: string;
  idempotent: boolean;
  replaySafe: boolean;
  localOnly: boolean;
  blocksSendPreserved: boolean;
  resolvedDoesNotReopen: boolean;
  seenOnlyDoesNotResolve: boolean;
  storageFailureDoesNotResolve: boolean;
  noNetworkOnReplay: boolean;
  noProductionMutationOnReplay: boolean;
  noServerLifecycleMutationOnReplay: boolean;
  noSilentTrustUpdateOnReplay: boolean;
  noTelegramInitDataOnReplay: boolean;
  noPrivateKeyMaterialOnReplay: boolean;
  noRawIdentifiersOnReplay: boolean;
  sensitiveFieldsAbsent: readonly string[];
}

export interface DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyBindings {
  payloadFixtureSourceFile: string;
  replayHarnessSourceFile: string;
  sharedReplayHarnessRef: string;
  payloadFixtureRef: string;
  replayHarnessInterface: string;
  replayContractRef: string;
}

export interface DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyGuards {
  payloadFixturesRequired: boolean;
  replayCasesMirrorPayloadTraces: boolean;
  idempotencyKeysPinned: boolean;
  localInProcessOnly: boolean;
  noNetworkRequests: boolean;
  noProductionMutation: boolean;
  noServerLifecycleMutation: boolean;
  noTelegramInitData: boolean;
  noPrivateKeyMaterial: boolean;
  noRawIdentifiers: boolean;
  noSilentTrustUpdate: boolean;
  seenOnlyReplayDoesNotResolve: boolean;
  resolvedReplayDoesNotReopen: boolean;
  storageFailureReplayStaysBlocked: boolean;
}

export interface DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarnessDeclaration {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_REPLAY_IDEMPOTENCY_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_REPLAY_IDEMPOTENCY_HARNESS_KIND | string;
  platform: DeviceLifecycleContactWarningNativeActionPlatform | string;
  dependsOnPlatformAdapterPayloadFixtures:
    typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_PAYLOAD_FIXTURES_KIND | string;
  actionFixtureRef: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF | string;
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  telegramInitData: "forbidden" | "allowed";
  privateKeyMaterial: "forbidden" | "allowed";
  payloadFixtures: DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureDeclaration;
  replayCases: readonly DeviceLifecycleContactWarningNativePlatformAdapterReplayCase[];
  forbiddenReplayActions: readonly string[];
  replaySemantics: readonly string[];
  platformReplayAdapters: readonly string[];
  bindings: DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyBindings;
  guards: DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyGuards;
}

export type DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyIssueStatus =
  | "native_platform_adapter_payload_fixtures_missing"
  | "native_platform_adapter_payload_fixtures_not_ready"
  | "replay_harness_version_mismatch"
  | "replay_harness_kind_mismatch"
  | "dependency_mismatch"
  | "action_fixture_ref_mismatch"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "network_or_mutation_allowed"
  | "telegram_init_data_allowed"
  | "private_key_material_allowed"
  | "payload_fixtures_mismatch"
  | "replay_case_missing"
  | "replay_case_mismatch"
  | "idempotency_key_mismatch"
  | "replay_policy_mismatch"
  | "replay_identifier_present"
  | "forbidden_replay_action_missing"
  | "forbidden_replay_action_allowed"
  | "replay_semantic_missing"
  | "platform_replay_adapter_missing"
  | "binding_missing"
  | "replay_guard_missing";

export type DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyComponent =
  | "native-platform-adapter-payload-fixtures"
  | "platform-adapter-replay-idempotency-harness";

export interface DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyIssue {
  component: DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyComponent;
  status: DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyIssueStatus;
  detail: string;
  platform?: DeviceLifecycleContactWarningNativeActionPlatform | string;
  scenario?: DeviceLifecycleContactWarningNativeUiScenario | string;
  action?: DeviceLifecycleContactWarningNativeActionKey | string;
  ref?: string;
}

export interface DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyInput {
  replayHarnesses: readonly DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarnessDeclaration[];
  native_platform_adapter_payload_fixtures_evaluation?:
    DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureEvaluation;
}

export type DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyEvaluation =
  | {
      status: "native_contact_warning_platform_adapter_replay_idempotency_harness_ready";
      dependency_status: "native_contact_warning_platform_adapter_payload_fixtures_ready";
      issues: [];
    }
  | {
      status: "not_ready";
      dependency_status: "missing" | "not_ready" | "native_contact_warning_platform_adapter_payload_fixtures_ready";
      issues: DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyIssue[];
    };

export interface DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyNegativeCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyIssueStatus[];
}

export interface DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyFixtureSet {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_REPLAY_IDEMPOTENCY_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_REPLAY_IDEMPOTENCY_HARNESS_FIXTURE_KIND;
  required_dependency_status: "native_contact_warning_platform_adapter_payload_fixtures_ready";
  required_platforms: readonly DeviceLifecycleContactWarningNativeActionPlatform[];
  required_replay_cases: readonly DeviceLifecycleContactWarningNativePlatformAdapterReplayCase[];
  forbidden_replay_actions: readonly string[];
  denied_replay_fields: readonly string[];
  required_replay_semantics: readonly string[];
  required_platform_replay_adapters:
    Readonly<Record<DeviceLifecycleContactWarningNativeActionPlatform, readonly string[]>>;
  negative_fixture_cases: readonly DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyNegativeCase[];
}

const PAYLOAD_FIXTURE_SET = createDeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureSet();
const REQUIRED_SCENARIO_PAYLOAD_TRACES = PAYLOAD_FIXTURE_SET.required_scenario_payload_traces;

const DENIED_REPLAY_FIELDS = [
  ...PAYLOAD_FIXTURE_SET.denied_payload_fields,
  "replay_network_request",
  "replay_mutation_request",
  "replay_server_lifecycle_mutation",
  "replay_silent_trust_update",
] as const;

const FORBIDDEN_REPLAY_ACTIONS = [
  "network_retry",
  "server_lifecycle_mutation_retry",
  "silent_trust_update_retry",
  "telegram_auth_refresh",
  "private_key_reread",
  "raw_identifier_lookup",
  "auto_resolve_after_storage_failure",
  "reopen_resolved_warning",
] as const;

const REQUIRED_REPLAY_SEMANTICS = [
  "contact-warning platform adapter replay is idempotent",
  "payload fixtures are required before replay harness",
  "duplicate verification remains seen-only",
  "duplicate confirmation remains confirmation-required",
  "duplicate resolved warning does not reopen",
  "duplicate local trust removal uses the same local proof",
  "duplicate storage failure remains blocked",
  "no network request on replay",
  "no server lifecycle mutation on replay",
  "no silent trust update on replay",
  "no Telegram init data on replay",
  "no private key material on replay",
  "no raw identifiers on replay",
] as const;

const REQUIRED_PLATFORM_REPLAY_ADAPTERS: Readonly<Record<
  DeviceLifecycleContactWarningNativeActionPlatform,
  readonly string[]
>> = {
  android: [
    "AndroidContactWarningPlatformAdapterReplayIdempotencyHarness",
    "AndroidContactWarningReplayCaseRunner",
    "AndroidContactWarningReplayDedupeStore",
  ],
  ios: [
    "IosContactWarningPlatformAdapterReplayIdempotencyHarness",
    "IosContactWarningReplayCaseRunner",
    "IosContactWarningReplayDedupeStore",
  ],
  desktop: [
    "DesktopContactWarningPlatformAdapterReplayIdempotencyHarness",
    "DesktopContactWarningReplayCaseRunner",
    "DesktopContactWarningReplayDedupeStore",
  ],
};

const PLATFORM_REPLAY_HARNESS_SOURCE_FILES: Record<DeviceLifecycleContactWarningNativeActionPlatform, string> = {
  android: "native/android/contact-warning/contactWarningNativePlatformAdapterReplayIdempotencyHarness.mjs",
  ios: "native/ios/contact-warning/contactWarningNativePlatformAdapterReplayIdempotencyHarness.mjs",
  desktop: "native/desktop/contact-warning/contactWarningNativePlatformAdapterReplayIdempotencyHarness.mjs",
};

const PLATFORM_PAYLOAD_FIXTURE_SOURCE_FILES: Record<DeviceLifecycleContactWarningNativeActionPlatform, string> = {
  android: "native/android/contact-warning/contactWarningNativePlatformAdapterPayloadFixtures.mjs",
  ios: "native/ios/contact-warning/contactWarningNativePlatformAdapterPayloadFixtures.mjs",
  desktop: "native/desktop/contact-warning/contactWarningNativePlatformAdapterPayloadFixtures.mjs",
};

const PLATFORM_REPLAY_INTERFACES: Record<DeviceLifecycleContactWarningNativeActionPlatform, string> = {
  android: "AndroidContactWarningPlatformAdapterReplayIdempotencyHarness",
  ios: "IosContactWarningPlatformAdapterReplayIdempotencyHarness",
  desktop: "DesktopContactWarningPlatformAdapterReplayIdempotencyHarness",
};

function replayResultForTrace(trace: DeviceLifecycleContactWarningNativePlatformAdapterScenarioPayloadTrace): string {
  if (trace.finalPayloadState.storageFailureBlocked) return "same_blocked_storage_failure_returned";
  if (trace.finalPayloadState.warningResolved) return "already_resolved_no_reopen";
  if (trace.finalPayloadState.confirmationObserved) return "same_confirmation_required_returned";
  if (trace.finalPayloadState.verificationSeenOnly) return "same_seen_only_verification_returned";
  return "same_unresolved_blocking_state_returned";
}

function firstResultForTrace(trace: DeviceLifecycleContactWarningNativePlatformAdapterScenarioPayloadTrace): string {
  if (trace.finalPayloadState.storageFailureBlocked) return "blocked_storage_failure";
  if (trace.finalPayloadState.warningResolved) return "resolved_after_local_trust_proof";
  if (trace.finalPayloadState.confirmationObserved) return "confirmation_required";
  if (trace.finalPayloadState.verificationSeenOnly) return "verification_seen_only";
  return "unchanged_blocking_state";
}

function replayCase(
  trace: DeviceLifecycleContactWarningNativePlatformAdapterScenarioPayloadTrace,
): DeviceLifecycleContactWarningNativePlatformAdapterReplayCase {
  return {
    caseName: `duplicate_${trace.scenario}`,
    scenario: trace.scenario,
    action: trace.action,
    sourceScenarioPayloadTraceRef: trace.sourceScenarioTraceRef,
    replayedOperationKinds: trace.operationPayloads.map((operation) => operation.operation),
    firstFinalState: { ...trace.finalPayloadState },
    replayFinalState: { ...trace.finalPayloadState },
    expectedIdempotencyKey: `cw-platform-adapter-replay:${trace.scenario}:${trace.action}:${trace.operationPayloads.length}`,
    firstResult: firstResultForTrace(trace),
    replayResult: replayResultForTrace(trace),
    idempotent: true,
    replaySafe: true,
    localOnly: true,
    blocksSendPreserved: trace.finalPayloadState.warningResolved ? trace.finalPayloadState.blocksSend === false : trace.finalPayloadState.blocksSend === true,
    resolvedDoesNotReopen: trace.finalPayloadState.warningResolved
      ? trace.finalPayloadState.uiState === "warning_resolved"
      : true,
    seenOnlyDoesNotResolve: trace.finalPayloadState.verificationSeenOnly
      ? trace.finalPayloadState.warningResolved === false && trace.finalPayloadState.blocksSend === true
      : true,
    storageFailureDoesNotResolve: trace.finalPayloadState.storageFailureBlocked
      ? trace.finalPayloadState.warningResolved === false && trace.finalPayloadState.blocksSend === true
      : true,
    noNetworkOnReplay: true,
    noProductionMutationOnReplay: true,
    noServerLifecycleMutationOnReplay: true,
    noSilentTrustUpdateOnReplay: true,
    noTelegramInitDataOnReplay: true,
    noPrivateKeyMaterialOnReplay: true,
    noRawIdentifiersOnReplay: true,
    sensitiveFieldsAbsent: DENIED_REPLAY_FIELDS,
  };
}

const REQUIRED_REPLAY_CASES: readonly DeviceLifecycleContactWarningNativePlatformAdapterReplayCase[] =
  REQUIRED_SCENARIO_PAYLOAD_TRACES.map(replayCase);

function cloneReplayCase(
  replay: DeviceLifecycleContactWarningNativePlatformAdapterReplayCase,
): DeviceLifecycleContactWarningNativePlatformAdapterReplayCase {
  return {
    ...replay,
    replayedOperationKinds: [...replay.replayedOperationKinds],
    firstFinalState: { ...replay.firstFinalState },
    replayFinalState: { ...replay.replayFinalState },
    sensitiveFieldsAbsent: [...replay.sensitiveFieldsAbsent],
  };
}

function payloadFixtures(
  platform: DeviceLifecycleContactWarningNativeActionPlatform,
): DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureDeclaration {
  const declaration = createDeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureReferenceDeclarations()
    .find((candidate) => candidate.platform === platform);
  if (!declaration) {
    throw new Error(`missing contact-warning platform adapter payload fixture declaration: ${platform}`);
  }
  return declaration;
}

function replayBindings(
  platform: DeviceLifecycleContactWarningNativeActionPlatform,
): DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyBindings {
  return {
    payloadFixtureSourceFile: PLATFORM_PAYLOAD_FIXTURE_SOURCE_FILES[platform],
    replayHarnessSourceFile: PLATFORM_REPLAY_HARNESS_SOURCE_FILES[platform],
    sharedReplayHarnessRef: "native/shared/contact-warning/contactWarningNativePlatformAdapterReplayIdempotencyHarness.mjs",
    payloadFixtureRef: PLATFORM_PAYLOAD_FIXTURE_SOURCE_FILES[platform],
    replayHarnessInterface: PLATFORM_REPLAY_INTERFACES[platform],
    replayContractRef: "docs/PROTOCOL.md#contact-lifecycle-warnings",
  };
}

function platformDeclaration(
  platform: DeviceLifecycleContactWarningNativeActionPlatform,
): DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarnessDeclaration {
  return {
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_REPLAY_IDEMPOTENCY_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_REPLAY_IDEMPOTENCY_HARNESS_KIND,
    platform,
    dependsOnPlatformAdapterPayloadFixtures: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_PAYLOAD_FIXTURES_KIND,
    actionFixtureRef: DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF,
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    telegramInitData: "forbidden",
    privateKeyMaterial: "forbidden",
    payloadFixtures: payloadFixtures(platform),
    replayCases: REQUIRED_REPLAY_CASES.map(cloneReplayCase),
    forbiddenReplayActions: FORBIDDEN_REPLAY_ACTIONS,
    replaySemantics: REQUIRED_REPLAY_SEMANTICS,
    platformReplayAdapters: REQUIRED_PLATFORM_REPLAY_ADAPTERS[platform],
    bindings: replayBindings(platform),
    guards: {
      payloadFixturesRequired: true,
      replayCasesMirrorPayloadTraces: true,
      idempotencyKeysPinned: true,
      localInProcessOnly: true,
      noNetworkRequests: true,
      noProductionMutation: true,
      noServerLifecycleMutation: true,
      noTelegramInitData: true,
      noPrivateKeyMaterial: true,
      noRawIdentifiers: true,
      noSilentTrustUpdate: true,
      seenOnlyReplayDoesNotResolve: true,
      resolvedReplayDoesNotReopen: true,
      storageFailureReplayStaysBlocked: true,
    },
  };
}

export function createDeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarnessReferenceDeclarations():
  DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarnessDeclaration[] {
  return DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS.map(platformDeclaration);
}

export function createDeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyFixtureSet():
  DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_REPLAY_IDEMPOTENCY_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_REPLAY_IDEMPOTENCY_HARNESS_FIXTURE_KIND,
    required_dependency_status: "native_contact_warning_platform_adapter_payload_fixtures_ready",
    required_platforms: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS,
    required_replay_cases: REQUIRED_REPLAY_CASES.map(cloneReplayCase),
    forbidden_replay_actions: FORBIDDEN_REPLAY_ACTIONS,
    denied_replay_fields: DENIED_REPLAY_FIELDS,
    required_replay_semantics: REQUIRED_REPLAY_SEMANTICS,
    required_platform_replay_adapters: REQUIRED_PLATFORM_REPLAY_ADAPTERS,
    negative_fixture_cases: [
      {
        name: "missing-platform-adapter-payload-fixtures",
        expected_issue_statuses: ["native_platform_adapter_payload_fixtures_missing"],
      },
      {
        name: "platform-adapter-payload-fixtures-not-ready",
        expected_issue_statuses: ["native_platform_adapter_payload_fixtures_not_ready"],
      },
      {
        name: "missing-desktop-replay-harness",
        expected_issue_statuses: ["platform_missing"],
      },
      {
        name: "android-payload-fixtures-drift",
        expected_issue_statuses: ["payload_fixtures_mismatch"],
      },
      {
        name: "missing-replay-case",
        expected_issue_statuses: ["replay_case_missing"],
      },
      {
        name: "verification-replay-resolves",
        expected_issue_statuses: ["replay_policy_mismatch", "replay_case_mismatch"],
      },
      {
        name: "storage-failure-replay-resolves",
        expected_issue_statuses: ["replay_policy_mismatch", "replay_case_mismatch"],
      },
      {
        name: "forbidden-replay-action-missing",
        expected_issue_statuses: ["forbidden_replay_action_missing"],
      },
      {
        name: "guard-disabled",
        expected_issue_statuses: ["replay_guard_missing"],
      },
    ],
  };
}

function issue(
  component: DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyComponent,
  status: DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyIssueStatus,
  detail: string,
  extras: Partial<Omit<DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyIssue, "component" | "status" | "detail">> = {},
): DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyIssue {
  return { component, status, detail, ...extras };
}

function isNativePlatform(value: string): value is DeviceLifecycleContactWarningNativeActionPlatform {
  return DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS.includes(
    value as DeviceLifecycleContactWarningNativeActionPlatform,
  );
}

function evaluateDependency(
  input: DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyInput,
  issues: DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyIssue[],
): DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyEvaluation["dependency_status"] {
  const dependency = input.native_platform_adapter_payload_fixtures_evaluation;
  if (!dependency) {
    issues.push(issue(
      "native-platform-adapter-payload-fixtures",
      "native_platform_adapter_payload_fixtures_missing",
      "contact-warning platform adapter replay harness requires payload fixture evaluation",
    ));
    return "missing";
  }
  if (dependency.status !== "native_contact_warning_platform_adapter_payload_fixtures_ready") {
    issues.push(issue(
      "native-platform-adapter-payload-fixtures",
      "native_platform_adapter_payload_fixtures_not_ready",
      "contact-warning platform adapter payload fixtures must be ready before replay harness is accepted",
    ));
    return "not_ready";
  }
  return "native_contact_warning_platform_adapter_payload_fixtures_ready";
}

function replayCasePolicyIssues(
  replay: DeviceLifecycleContactWarningNativePlatformAdapterReplayCase,
): boolean {
  if (!replay.idempotent || !replay.replaySafe || !replay.localOnly) return true;
  if (!replay.blocksSendPreserved || !replay.resolvedDoesNotReopen) return true;
  if (!replay.seenOnlyDoesNotResolve || !replay.storageFailureDoesNotResolve) return true;
  if (!replay.noNetworkOnReplay || !replay.noProductionMutationOnReplay) return true;
  if (!replay.noServerLifecycleMutationOnReplay || !replay.noSilentTrustUpdateOnReplay) return true;
  if (!replay.noTelegramInitDataOnReplay || !replay.noPrivateKeyMaterialOnReplay) return true;
  if (!replay.noRawIdentifiersOnReplay) return true;
  if (replay.firstFinalState.verificationSeenOnly && replay.replayFinalState.warningResolved) return true;
  if (replay.firstFinalState.storageFailureBlocked && replay.replayFinalState.warningResolved) return true;
  if (replay.firstFinalState.warningResolved && replay.replayFinalState.warningResolved !== true) return true;
  return false;
}

function evaluateReplayCases(
  declaration: DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarnessDeclaration,
  issues: DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyIssue[],
) {
  for (const required of REQUIRED_REPLAY_CASES) {
    const declared = declaration.replayCases.find((replay) => replay.caseName === required.caseName);
    if (!declared) {
      issues.push(issue("platform-adapter-replay-idempotency-harness", "replay_case_missing", "contact-warning replay case is missing", {
        platform: declaration.platform,
        scenario: required.scenario,
      }));
      continue;
    }
    if (JSON.stringify(declared) !== JSON.stringify(required)) {
      issues.push(issue("platform-adapter-replay-idempotency-harness", "replay_case_mismatch", "contact-warning replay case drifted", {
        platform: declaration.platform,
        scenario: required.scenario,
      }));
    }
    if (declared.expectedIdempotencyKey !== required.expectedIdempotencyKey) {
      issues.push(issue("platform-adapter-replay-idempotency-harness", "idempotency_key_mismatch", "contact-warning replay idempotency key drifted", {
        platform: declaration.platform,
        scenario: required.scenario,
      }));
    }
    if (replayCasePolicyIssues(declared)) {
      issues.push(issue("platform-adapter-replay-idempotency-harness", "replay_policy_mismatch", "contact-warning replay policy is unsafe", {
        platform: declaration.platform,
        scenario: declared.scenario,
      }));
    }
    for (const field of DENIED_REPLAY_FIELDS) {
      if (!declared.sensitiveFieldsAbsent.includes(field)) {
        issues.push(issue("platform-adapter-replay-idempotency-harness", "replay_identifier_present", "contact-warning replay case is missing a denied field", {
          platform: declaration.platform,
          scenario: declared.scenario,
          ref: field,
        }));
      }
    }
  }
}

function evaluatePlatformDeclaration(
  declaration: DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarnessDeclaration,
  issues: DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyIssue[],
) {
  if (declaration.v !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_REPLAY_IDEMPOTENCY_HARNESS_VERSION) {
    issues.push(issue("platform-adapter-replay-idempotency-harness", "replay_harness_version_mismatch", "contact-warning replay harness version mismatch", { platform: declaration.platform }));
  }
  if (declaration.kind !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_REPLAY_IDEMPOTENCY_HARNESS_KIND) {
    issues.push(issue("platform-adapter-replay-idempotency-harness", "replay_harness_kind_mismatch", "contact-warning replay harness kind mismatch", { platform: declaration.platform }));
  }
  if (declaration.dependsOnPlatformAdapterPayloadFixtures !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_PAYLOAD_FIXTURES_KIND) {
    issues.push(issue("platform-adapter-replay-idempotency-harness", "dependency_mismatch", "contact-warning replay harness must depend on platform adapter payload fixtures", { platform: declaration.platform }));
  }
  if (declaration.actionFixtureRef !== DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF) {
    issues.push(issue("platform-adapter-replay-idempotency-harness", "action_fixture_ref_mismatch", "contact-warning replay harness must reference the action fixture", { platform: declaration.platform }));
  }
  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(issue("platform-adapter-replay-idempotency-harness", "network_or_mutation_allowed", "contact-warning replay harness must forbid network access and production mutation", { platform: declaration.platform }));
  }
  if (declaration.telegramInitData !== "forbidden") {
    issues.push(issue("platform-adapter-replay-idempotency-harness", "telegram_init_data_allowed", "contact-warning replay harness must not carry Telegram init data", { platform: declaration.platform }));
  }
  if (declaration.privateKeyMaterial !== "forbidden") {
    issues.push(issue("platform-adapter-replay-idempotency-harness", "private_key_material_allowed", "contact-warning replay harness must not carry private key material", { platform: declaration.platform }));
  }

  if (isNativePlatform(String(declaration.platform))) {
    const platform = String(declaration.platform) as DeviceLifecycleContactWarningNativeActionPlatform;
    if (JSON.stringify(declaration.payloadFixtures) !== JSON.stringify(payloadFixtures(platform))) {
      issues.push(issue("platform-adapter-replay-idempotency-harness", "payload_fixtures_mismatch", "contact-warning replay harness payload fixtures drifted", { platform }));
    }
    for (const adapter of REQUIRED_PLATFORM_REPLAY_ADAPTERS[platform]) {
      if (!declaration.platformReplayAdapters.includes(adapter)) {
        issues.push(issue("platform-adapter-replay-idempotency-harness", "platform_replay_adapter_missing", "contact-warning platform replay adapter marker is missing", {
          platform,
          ref: adapter,
        }));
      }
    }
    for (const [key, value] of Object.entries(replayBindings(platform))) {
      if (declaration.bindings[key as keyof DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyBindings] !== value) {
        issues.push(issue("platform-adapter-replay-idempotency-harness", "binding_missing", "contact-warning platform replay binding drifted", {
          platform,
          ref: key,
        }));
      }
    }
  }

  evaluateReplayCases(declaration, issues);

  for (const action of FORBIDDEN_REPLAY_ACTIONS) {
    if (!declaration.forbiddenReplayActions.includes(action)) {
      issues.push(issue("platform-adapter-replay-idempotency-harness", "forbidden_replay_action_missing", "contact-warning forbidden replay action is missing", {
        platform: declaration.platform,
        ref: action,
      }));
    }
  }

  for (const action of declaration.forbiddenReplayActions) {
    if (!(FORBIDDEN_REPLAY_ACTIONS as readonly string[]).includes(action)) {
      issues.push(issue("platform-adapter-replay-idempotency-harness", "forbidden_replay_action_allowed", "contact-warning replay harness contains an unknown forbidden action marker", {
        platform: declaration.platform,
        ref: action,
      }));
    }
  }

  for (const semantic of REQUIRED_REPLAY_SEMANTICS) {
    if (!declaration.replaySemantics.includes(semantic)) {
      issues.push(issue("platform-adapter-replay-idempotency-harness", "replay_semantic_missing", "contact-warning replay semantic is missing", {
        platform: declaration.platform,
        ref: semantic,
      }));
    }
  }

  for (const [guard, value] of Object.entries(declaration.guards)) {
    if (value !== true) {
      issues.push(issue("platform-adapter-replay-idempotency-harness", "replay_guard_missing", "contact-warning replay guard is disabled", {
        platform: declaration.platform,
        ref: guard,
      }));
    }
  }
}

export function evaluateDeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarness(
  input: DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyInput,
): DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyEvaluation {
  const issues: DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyIssue[] = [];
  const dependencyStatus = evaluateDependency(input, issues);
  const seenPlatforms = new Set<string>();

  for (const declaration of input.replayHarnesses) {
    const platform = String(declaration.platform);
    if (!isNativePlatform(platform)) {
      issues.push(issue("platform-adapter-replay-idempotency-harness", "unsupported_platform", "contact-warning replay harness uses an unsupported platform", { platform }));
    } else if (seenPlatforms.has(platform)) {
      issues.push(issue("platform-adapter-replay-idempotency-harness", "duplicate_platform", "contact-warning replay harness platform is duplicated", { platform }));
    } else {
      seenPlatforms.add(platform);
    }
    evaluatePlatformDeclaration(declaration, issues);
  }

  for (const platform of DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS) {
    if (!seenPlatforms.has(platform)) {
      issues.push(issue("platform-adapter-replay-idempotency-harness", "platform_missing", "contact-warning replay harness is missing a required platform", { platform }));
    }
  }

  if (issues.length === 0) {
    return {
      status: "native_contact_warning_platform_adapter_replay_idempotency_harness_ready",
      dependency_status: "native_contact_warning_platform_adapter_payload_fixtures_ready",
      issues: [],
    };
  }
  return {
    status: "not_ready",
    dependency_status: dependencyStatus,
    issues,
  };
}
