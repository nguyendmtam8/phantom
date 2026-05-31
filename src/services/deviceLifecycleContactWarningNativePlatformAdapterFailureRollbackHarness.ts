import {
  DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF,
  DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS,
  type DeviceLifecycleContactWarningNativeActionKey,
  type DeviceLifecycleContactWarningNativeActionPlatform,
} from "./deviceLifecycleContactWarningNativeActionHarness.js";
import {
  DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_REPLAY_IDEMPOTENCY_HARNESS_KIND,
  createDeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyFixtureSet,
  createDeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarnessReferenceDeclarations,
  type DeviceLifecycleContactWarningNativePlatformAdapterReplayCase,
  type DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyEvaluation,
  type DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarnessDeclaration,
} from "./deviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarness.js";
import {
  type DeviceLifecycleContactWarningNativePlatformAdapterScenarioFinalState,
} from "./deviceLifecycleContactWarningNativePlatformAdapterScenarioHarness.js";
import {
  type DeviceLifecycleContactWarningNativeUiScenario,
} from "./deviceLifecycleContactWarningNativeUiStateContract.js";

export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FAILURE_ROLLBACK_HARNESS_VERSION = 1;
export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FAILURE_ROLLBACK_HARNESS_KIND =
  "device-lifecycle-contact-warning-native-platform-adapter-failure-rollback-harness";
export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FAILURE_ROLLBACK_HARNESS_FIXTURE_KIND =
  "device-lifecycle-contact-warning-native-platform-adapter-failure-rollback-harness-fixtures";

export interface DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackCase {
  caseName: string;
  scenario: DeviceLifecycleContactWarningNativeUiScenario | string;
  action: DeviceLifecycleContactWarningNativeActionKey | string;
  sourceReplayCaseName: string;
  sourceScenarioPayloadTraceRef: string;
  failedOperationKinds: readonly string[];
  expectedIdempotencyKey: string;
  failureTrigger: string;
  expectedRollbackState: string;
  retryPolicy: string;
  firstFinalState: DeviceLifecycleContactWarningNativePlatformAdapterScenarioFinalState;
  failureFinalState: DeviceLifecycleContactWarningNativePlatformAdapterScenarioFinalState;
  localOnly: boolean;
  rollbackRequired: boolean;
  rollbackIdempotent: boolean;
  malformedReplayRejected: boolean;
  failedLocalOperationRollsBack: boolean;
  blocksSendPreserved: boolean;
  resolvedDoesNotReopen: boolean;
  seenOnlyDoesNotResolve: boolean;
  storageFailureStaysBlocked: boolean;
  noNetworkOnFailure: boolean;
  noProductionMutationOnFailure: boolean;
  noServerLifecycleMutationOnFailure: boolean;
  noSilentTrustUpdateOnFailure: boolean;
  noTelegramInitDataOnFailure: boolean;
  noPrivateKeyMaterialOnFailure: boolean;
  noRawIdentifiersOnFailure: boolean;
  sensitiveFieldsAbsent: readonly string[];
}

export interface DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackBindings {
  replayHarnessSourceFile: string;
  failureRollbackHarnessSourceFile: string;
  sharedFailureRollbackHarnessRef: string;
  replayHarnessRef: string;
  failureRollbackInterface: string;
  rollbackContractRef: string;
}

export interface DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackGuards {
  replayIdempotencyHarnessRequired: boolean;
  failureCasesMirrorReplayCases: boolean;
  idempotencyKeysPinned: boolean;
  rollbackTargetsPinned: boolean;
  localInProcessOnly: boolean;
  malformedReplayRejected: boolean;
  failedLocalOperationRollsBack: boolean;
  rollbackRequired: boolean;
  rollbackIdempotent: boolean;
  noNetworkRequests: boolean;
  noProductionMutation: boolean;
  noServerLifecycleMutation: boolean;
  noTelegramInitData: boolean;
  noPrivateKeyMaterial: boolean;
  noRawIdentifiers: boolean;
  noSilentTrustUpdate: boolean;
  noPartialWarningResolve: boolean;
  noPartialTrustRemovalCommit: boolean;
  storageFailureStaysBlocked: boolean;
}

export interface DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarnessDeclaration {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FAILURE_ROLLBACK_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FAILURE_ROLLBACK_HARNESS_KIND | string;
  platform: DeviceLifecycleContactWarningNativeActionPlatform | string;
  dependsOnReplayIdempotencyHarness:
    typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_REPLAY_IDEMPOTENCY_HARNESS_KIND | string;
  actionFixtureRef: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF | string;
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  telegramInitData: "forbidden" | "allowed";
  privateKeyMaterial: "forbidden" | "allowed";
  replayHarness: DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarnessDeclaration;
  failureCases: readonly DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackCase[];
  forbiddenFailureActions: readonly string[];
  failureSemantics: readonly string[];
  platformFailureRollbackAdapters: readonly string[];
  bindings: DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackBindings;
  guards: DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackGuards;
}

export type DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackIssueStatus =
  | "native_platform_adapter_replay_idempotency_harness_missing"
  | "native_platform_adapter_replay_idempotency_harness_not_ready"
  | "failure_rollback_harness_version_mismatch"
  | "failure_rollback_harness_kind_mismatch"
  | "dependency_mismatch"
  | "action_fixture_ref_mismatch"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "network_or_mutation_allowed"
  | "telegram_init_data_allowed"
  | "private_key_material_allowed"
  | "replay_harness_mismatch"
  | "failure_case_missing"
  | "failure_case_mismatch"
  | "idempotency_key_mismatch"
  | "rollback_policy_mismatch"
  | "failure_identifier_present"
  | "forbidden_failure_action_missing"
  | "forbidden_failure_action_allowed"
  | "failure_semantic_missing"
  | "platform_failure_rollback_adapter_missing"
  | "binding_missing"
  | "failure_rollback_guard_missing";

export type DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackComponent =
  | "native-platform-adapter-replay-idempotency-harness"
  | "platform-adapter-failure-rollback-harness";

export interface DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackIssue {
  component: DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackComponent;
  status: DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackIssueStatus;
  detail: string;
  platform?: DeviceLifecycleContactWarningNativeActionPlatform | string;
  scenario?: DeviceLifecycleContactWarningNativeUiScenario | string;
  action?: DeviceLifecycleContactWarningNativeActionKey | string;
  ref?: string;
}

export interface DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackInput {
  failureRollbackHarnesses: readonly DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarnessDeclaration[];
  native_platform_adapter_replay_idempotency_harness_evaluation?:
    DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyEvaluation;
}

export type DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackEvaluation =
  | {
      status: "native_contact_warning_platform_adapter_failure_rollback_harness_ready";
      dependency_status: "native_contact_warning_platform_adapter_replay_idempotency_harness_ready";
      issues: [];
    }
  | {
      status: "not_ready";
      dependency_status: "missing" | "not_ready" | "native_contact_warning_platform_adapter_replay_idempotency_harness_ready";
      issues: DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackIssue[];
    };

export interface DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackNegativeCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackIssueStatus[];
}

export interface DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackFixtureSet {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FAILURE_ROLLBACK_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FAILURE_ROLLBACK_HARNESS_FIXTURE_KIND;
  required_dependency_status: "native_contact_warning_platform_adapter_replay_idempotency_harness_ready";
  required_platforms: readonly DeviceLifecycleContactWarningNativeActionPlatform[];
  required_failure_cases: readonly DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackCase[];
  forbidden_failure_actions: readonly string[];
  denied_failure_fields: readonly string[];
  required_failure_semantics: readonly string[];
  required_platform_failure_rollback_adapters:
    Readonly<Record<DeviceLifecycleContactWarningNativeActionPlatform, readonly string[]>>;
  negative_fixture_cases: readonly DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackNegativeCase[];
}

const REPLAY_FIXTURE_SET = createDeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyFixtureSet();
const REQUIRED_REPLAY_CASES = REPLAY_FIXTURE_SET.required_replay_cases;

const DENIED_FAILURE_FIELDS = [
  ...REPLAY_FIXTURE_SET.denied_replay_fields,
  "failure_network_request",
  "failure_mutation_request",
  "failure_server_lifecycle_mutation",
  "failure_silent_trust_update",
  "failure_partial_warning_resolve",
  "failure_partial_trust_removal_commit",
] as const;

const FORBIDDEN_FAILURE_ACTIONS = [
  "network_retry",
  "server_lifecycle_mutation_retry",
  "silent_trust_update_retry",
  "telegram_auth_refresh",
  "private_key_reread",
  "raw_identifier_lookup",
  "auto_resolve_after_failure",
  "partial_warning_resolve",
  "partial_trust_removal_commit",
  "export_failure_payload",
  "background_upload",
  "reopen_resolved_warning",
] as const;

const REQUIRED_FAILURE_SEMANTICS = [
  "contact-warning platform adapter failure rollback is local-only",
  "replay idempotency harness is required before failure rollback harness",
  "malformed replay payloads are rejected",
  "failed local operations roll back without partial resolution",
  "failed trust removal keeps sends blocked",
  "storage failure remains blocked",
  "resolved warning failure replay does not reopen",
  "no network request on failure",
  "no server lifecycle mutation on failure",
  "no silent trust update on failure",
  "no Telegram init data on failure",
  "no private key material on failure",
  "no raw identifiers on failure",
] as const;

const REQUIRED_PLATFORM_FAILURE_ROLLBACK_ADAPTERS: Readonly<Record<
  DeviceLifecycleContactWarningNativeActionPlatform,
  readonly string[]
>> = {
  android: [
    "AndroidContactWarningPlatformAdapterFailureRollbackHarness",
    "AndroidContactWarningFailureCaseRunner",
    "AndroidContactWarningRollbackStore",
  ],
  ios: [
    "IosContactWarningPlatformAdapterFailureRollbackHarness",
    "IosContactWarningFailureCaseRunner",
    "IosContactWarningRollbackStore",
  ],
  desktop: [
    "DesktopContactWarningPlatformAdapterFailureRollbackHarness",
    "DesktopContactWarningFailureCaseRunner",
    "DesktopContactWarningRollbackStore",
  ],
};

const PLATFORM_FAILURE_ROLLBACK_SOURCE_FILES: Record<DeviceLifecycleContactWarningNativeActionPlatform, string> = {
  android: "native/android/contact-warning/contactWarningNativePlatformAdapterFailureRollbackHarness.mjs",
  ios: "native/ios/contact-warning/contactWarningNativePlatformAdapterFailureRollbackHarness.mjs",
  desktop: "native/desktop/contact-warning/contactWarningNativePlatformAdapterFailureRollbackHarness.mjs",
};

const PLATFORM_REPLAY_SOURCE_FILES: Record<DeviceLifecycleContactWarningNativeActionPlatform, string> = {
  android: "native/android/contact-warning/contactWarningNativePlatformAdapterReplayIdempotencyHarness.mjs",
  ios: "native/ios/contact-warning/contactWarningNativePlatformAdapterReplayIdempotencyHarness.mjs",
  desktop: "native/desktop/contact-warning/contactWarningNativePlatformAdapterReplayIdempotencyHarness.mjs",
};

const PLATFORM_FAILURE_ROLLBACK_INTERFACES: Record<DeviceLifecycleContactWarningNativeActionPlatform, string> = {
  android: "AndroidContactWarningPlatformAdapterFailureRollbackHarness",
  ios: "IosContactWarningPlatformAdapterFailureRollbackHarness",
  desktop: "DesktopContactWarningPlatformAdapterFailureRollbackHarness",
};

function expectedRollbackStateForReplay(
  replay: DeviceLifecycleContactWarningNativePlatformAdapterReplayCase,
): string {
  if (replay.firstFinalState.storageFailureBlocked) return "blocked_storage_failure_preserved";
  if (replay.firstFinalState.warningResolved) return "resolved_state_preserved_without_reopen";
  if (replay.firstFinalState.confirmationObserved) return "confirmation_required_preserved";
  if (replay.firstFinalState.verificationSeenOnly) return "verification_seen_only_preserved";
  return "blocking_state_preserved";
}

function failureCaseFromReplay(
  replay: DeviceLifecycleContactWarningNativePlatformAdapterReplayCase,
): DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackCase {
  return {
    caseName: `failed_${replay.caseName}`,
    scenario: replay.scenario,
    action: replay.action,
    sourceReplayCaseName: replay.caseName,
    sourceScenarioPayloadTraceRef: replay.sourceScenarioPayloadTraceRef,
    failedOperationKinds: [...replay.replayedOperationKinds],
    expectedIdempotencyKey: replay.expectedIdempotencyKey,
    failureTrigger: "malformed_replay_payload_or_local_operation_failure",
    expectedRollbackState: expectedRollbackStateForReplay(replay),
    retryPolicy: "retry_same_local_operation_after_state_reload",
    firstFinalState: { ...replay.firstFinalState },
    failureFinalState: { ...replay.replayFinalState },
    localOnly: true,
    rollbackRequired: true,
    rollbackIdempotent: true,
    malformedReplayRejected: true,
    failedLocalOperationRollsBack: true,
    blocksSendPreserved: replay.replayFinalState.warningResolved ? replay.replayFinalState.blocksSend === false : replay.replayFinalState.blocksSend === true,
    resolvedDoesNotReopen: replay.replayFinalState.warningResolved
      ? replay.replayFinalState.uiState === "warning_resolved"
      : true,
    seenOnlyDoesNotResolve: replay.firstFinalState.verificationSeenOnly
      ? replay.replayFinalState.warningResolved === false && replay.replayFinalState.blocksSend === true
      : true,
    storageFailureStaysBlocked: replay.firstFinalState.storageFailureBlocked
      ? replay.replayFinalState.warningResolved === false && replay.replayFinalState.blocksSend === true
      : true,
    noNetworkOnFailure: true,
    noProductionMutationOnFailure: true,
    noServerLifecycleMutationOnFailure: true,
    noSilentTrustUpdateOnFailure: true,
    noTelegramInitDataOnFailure: true,
    noPrivateKeyMaterialOnFailure: true,
    noRawIdentifiersOnFailure: true,
    sensitiveFieldsAbsent: DENIED_FAILURE_FIELDS,
  };
}

const REQUIRED_FAILURE_CASES: readonly DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackCase[] =
  REQUIRED_REPLAY_CASES.map(failureCaseFromReplay);

function cloneFailureCase(
  failure: DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackCase,
): DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackCase {
  return {
    ...failure,
    failedOperationKinds: [...failure.failedOperationKinds],
    firstFinalState: { ...failure.firstFinalState },
    failureFinalState: { ...failure.failureFinalState },
    sensitiveFieldsAbsent: [...failure.sensitiveFieldsAbsent],
  };
}

function replayHarness(
  platform: DeviceLifecycleContactWarningNativeActionPlatform,
): DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarnessDeclaration {
  const declaration = createDeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarnessReferenceDeclarations()
    .find((candidate) => candidate.platform === platform);
  if (!declaration) {
    throw new Error(`missing contact-warning platform adapter replay/idempotency declaration: ${platform}`);
  }
  return declaration;
}

function failureRollbackBindings(
  platform: DeviceLifecycleContactWarningNativeActionPlatform,
): DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackBindings {
  return {
    replayHarnessSourceFile: PLATFORM_REPLAY_SOURCE_FILES[platform],
    failureRollbackHarnessSourceFile: PLATFORM_FAILURE_ROLLBACK_SOURCE_FILES[platform],
    sharedFailureRollbackHarnessRef: "native/shared/contact-warning/contactWarningNativePlatformAdapterFailureRollbackHarness.mjs",
    replayHarnessRef: PLATFORM_REPLAY_SOURCE_FILES[platform],
    failureRollbackInterface: PLATFORM_FAILURE_ROLLBACK_INTERFACES[platform],
    rollbackContractRef: "docs/PROTOCOL.md#contact-lifecycle-warnings",
  };
}

function platformDeclaration(
  platform: DeviceLifecycleContactWarningNativeActionPlatform,
): DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarnessDeclaration {
  return {
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FAILURE_ROLLBACK_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FAILURE_ROLLBACK_HARNESS_KIND,
    platform,
    dependsOnReplayIdempotencyHarness:
      "device-lifecycle-contact-warning-native-platform-adapter-replay-idempotency-harness",
    actionFixtureRef: DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF,
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    telegramInitData: "forbidden",
    privateKeyMaterial: "forbidden",
    replayHarness: replayHarness(platform),
    failureCases: REQUIRED_FAILURE_CASES.map(cloneFailureCase),
    forbiddenFailureActions: FORBIDDEN_FAILURE_ACTIONS,
    failureSemantics: REQUIRED_FAILURE_SEMANTICS,
    platformFailureRollbackAdapters: REQUIRED_PLATFORM_FAILURE_ROLLBACK_ADAPTERS[platform],
    bindings: failureRollbackBindings(platform),
    guards: {
      replayIdempotencyHarnessRequired: true,
      failureCasesMirrorReplayCases: true,
      idempotencyKeysPinned: true,
      rollbackTargetsPinned: true,
      localInProcessOnly: true,
      malformedReplayRejected: true,
      failedLocalOperationRollsBack: true,
      rollbackRequired: true,
      rollbackIdempotent: true,
      noNetworkRequests: true,
      noProductionMutation: true,
      noServerLifecycleMutation: true,
      noTelegramInitData: true,
      noPrivateKeyMaterial: true,
      noRawIdentifiers: true,
      noSilentTrustUpdate: true,
      noPartialWarningResolve: true,
      noPartialTrustRemovalCommit: true,
      storageFailureStaysBlocked: true,
    },
  };
}

export function createDeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarnessReferenceDeclarations():
  DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarnessDeclaration[] {
  return DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS.map(platformDeclaration);
}

export function createDeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackFixtureSet():
  DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FAILURE_ROLLBACK_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FAILURE_ROLLBACK_HARNESS_FIXTURE_KIND,
    required_dependency_status: "native_contact_warning_platform_adapter_replay_idempotency_harness_ready",
    required_platforms: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS,
    required_failure_cases: REQUIRED_FAILURE_CASES.map(cloneFailureCase),
    forbidden_failure_actions: FORBIDDEN_FAILURE_ACTIONS,
    denied_failure_fields: DENIED_FAILURE_FIELDS,
    required_failure_semantics: REQUIRED_FAILURE_SEMANTICS,
    required_platform_failure_rollback_adapters: REQUIRED_PLATFORM_FAILURE_ROLLBACK_ADAPTERS,
    negative_fixture_cases: [
      {
        name: "missing-platform-adapter-replay-idempotency",
        expected_issue_statuses: ["native_platform_adapter_replay_idempotency_harness_missing"],
      },
      {
        name: "platform-adapter-replay-idempotency-not-ready",
        expected_issue_statuses: ["native_platform_adapter_replay_idempotency_harness_not_ready"],
      },
      {
        name: "missing-desktop-failure-rollback-harness",
        expected_issue_statuses: ["platform_missing"],
      },
      {
        name: "android-replay-harness-drift",
        expected_issue_statuses: ["replay_harness_mismatch"],
      },
      {
        name: "missing-failure-case",
        expected_issue_statuses: ["failure_case_missing"],
      },
      {
        name: "verification-failure-resolves",
        expected_issue_statuses: ["rollback_policy_mismatch", "failure_case_mismatch"],
      },
      {
        name: "storage-failure-rolls-open",
        expected_issue_statuses: ["rollback_policy_mismatch", "failure_case_mismatch"],
      },
      {
        name: "forbidden-failure-action-missing",
        expected_issue_statuses: ["forbidden_failure_action_missing"],
      },
      {
        name: "guard-disabled",
        expected_issue_statuses: ["failure_rollback_guard_missing"],
      },
    ],
  };
}

function issue(
  component: DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackComponent,
  status: DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackIssueStatus,
  detail: string,
  extras: Partial<Omit<DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackIssue, "component" | "status" | "detail">> = {},
): DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackIssue {
  return { component, status, detail, ...extras };
}

function isNativePlatform(value: string): value is DeviceLifecycleContactWarningNativeActionPlatform {
  return DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS.includes(
    value as DeviceLifecycleContactWarningNativeActionPlatform,
  );
}

function evaluateDependency(
  input: DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackInput,
  issues: DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackIssue[],
): DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackEvaluation["dependency_status"] {
  const dependency = input.native_platform_adapter_replay_idempotency_harness_evaluation;
  if (!dependency) {
    issues.push(issue(
      "native-platform-adapter-replay-idempotency-harness",
      "native_platform_adapter_replay_idempotency_harness_missing",
      "contact-warning platform adapter failure/rollback harness requires replay/idempotency evaluation",
    ));
    return "missing";
  }
  if (dependency.status !== "native_contact_warning_platform_adapter_replay_idempotency_harness_ready") {
    issues.push(issue(
      "native-platform-adapter-replay-idempotency-harness",
      "native_platform_adapter_replay_idempotency_harness_not_ready",
      "contact-warning platform adapter replay/idempotency must be ready before failure/rollback harness is accepted",
    ));
    return "not_ready";
  }
  return "native_contact_warning_platform_adapter_replay_idempotency_harness_ready";
}

function failureCasePolicyIssues(
  failure: DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackCase,
): boolean {
  if (!failure.localOnly || !failure.rollbackRequired || !failure.rollbackIdempotent) return true;
  if (!failure.malformedReplayRejected || !failure.failedLocalOperationRollsBack) return true;
  if (!failure.blocksSendPreserved || !failure.resolvedDoesNotReopen) return true;
  if (!failure.seenOnlyDoesNotResolve || !failure.storageFailureStaysBlocked) return true;
  if (!failure.noNetworkOnFailure || !failure.noProductionMutationOnFailure) return true;
  if (!failure.noServerLifecycleMutationOnFailure || !failure.noSilentTrustUpdateOnFailure) return true;
  if (!failure.noTelegramInitDataOnFailure || !failure.noPrivateKeyMaterialOnFailure) return true;
  if (!failure.noRawIdentifiersOnFailure) return true;
  if (failure.firstFinalState.verificationSeenOnly && failure.failureFinalState.warningResolved) return true;
  if (failure.firstFinalState.storageFailureBlocked && failure.failureFinalState.warningResolved) return true;
  if (failure.firstFinalState.warningResolved && failure.failureFinalState.warningResolved !== true) return true;
  return false;
}

function evaluateFailureCases(
  declaration: DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarnessDeclaration,
  issues: DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackIssue[],
) {
  for (const required of REQUIRED_FAILURE_CASES) {
    const declared = declaration.failureCases.find((failure) => failure.caseName === required.caseName);
    if (!declared) {
      issues.push(issue("platform-adapter-failure-rollback-harness", "failure_case_missing", "contact-warning failure/rollback case is missing", {
        platform: declaration.platform,
        scenario: required.scenario,
      }));
      continue;
    }
    if (JSON.stringify(declared) !== JSON.stringify(required)) {
      issues.push(issue("platform-adapter-failure-rollback-harness", "failure_case_mismatch", "contact-warning failure/rollback case drifted", {
        platform: declaration.platform,
        scenario: required.scenario,
      }));
    }
    if (declared.expectedIdempotencyKey !== required.expectedIdempotencyKey) {
      issues.push(issue("platform-adapter-failure-rollback-harness", "idempotency_key_mismatch", "contact-warning failure/rollback idempotency key drifted", {
        platform: declaration.platform,
        scenario: required.scenario,
      }));
    }
    if (failureCasePolicyIssues(declared)) {
      issues.push(issue("platform-adapter-failure-rollback-harness", "rollback_policy_mismatch", "contact-warning failure/rollback policy is unsafe", {
        platform: declaration.platform,
        scenario: declared.scenario,
      }));
    }
    for (const field of DENIED_FAILURE_FIELDS) {
      if (!declared.sensitiveFieldsAbsent.includes(field)) {
        issues.push(issue("platform-adapter-failure-rollback-harness", "failure_identifier_present", "contact-warning failure/rollback case is missing a denied field", {
          platform: declaration.platform,
          scenario: declared.scenario,
          ref: field,
        }));
      }
    }
  }
}

function evaluatePlatformDeclaration(
  declaration: DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarnessDeclaration,
  issues: DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackIssue[],
) {
  if (declaration.v !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FAILURE_ROLLBACK_HARNESS_VERSION) {
    issues.push(issue("platform-adapter-failure-rollback-harness", "failure_rollback_harness_version_mismatch", "contact-warning failure/rollback harness version mismatch", { platform: declaration.platform }));
  }
  if (declaration.kind !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FAILURE_ROLLBACK_HARNESS_KIND) {
    issues.push(issue("platform-adapter-failure-rollback-harness", "failure_rollback_harness_kind_mismatch", "contact-warning failure/rollback harness kind mismatch", { platform: declaration.platform }));
  }
  if (declaration.dependsOnReplayIdempotencyHarness !== "device-lifecycle-contact-warning-native-platform-adapter-replay-idempotency-harness") {
    issues.push(issue("platform-adapter-failure-rollback-harness", "dependency_mismatch", "contact-warning failure/rollback harness must depend on replay/idempotency harness", { platform: declaration.platform }));
  }
  if (declaration.actionFixtureRef !== DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF) {
    issues.push(issue("platform-adapter-failure-rollback-harness", "action_fixture_ref_mismatch", "contact-warning failure/rollback harness must reference the action fixture", { platform: declaration.platform }));
  }
  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(issue("platform-adapter-failure-rollback-harness", "network_or_mutation_allowed", "contact-warning failure/rollback harness must forbid network access and production mutation", { platform: declaration.platform }));
  }
  if (declaration.telegramInitData !== "forbidden") {
    issues.push(issue("platform-adapter-failure-rollback-harness", "telegram_init_data_allowed", "contact-warning failure/rollback harness must not carry Telegram init data", { platform: declaration.platform }));
  }
  if (declaration.privateKeyMaterial !== "forbidden") {
    issues.push(issue("platform-adapter-failure-rollback-harness", "private_key_material_allowed", "contact-warning failure/rollback harness must not carry private key material", { platform: declaration.platform }));
  }

  if (isNativePlatform(String(declaration.platform))) {
    const platform = String(declaration.platform) as DeviceLifecycleContactWarningNativeActionPlatform;
    if (JSON.stringify(declaration.replayHarness) !== JSON.stringify(replayHarness(platform))) {
      issues.push(issue("platform-adapter-failure-rollback-harness", "replay_harness_mismatch", "contact-warning failure/rollback replay harness drifted", { platform }));
    }
    for (const adapter of REQUIRED_PLATFORM_FAILURE_ROLLBACK_ADAPTERS[platform]) {
      if (!declaration.platformFailureRollbackAdapters.includes(adapter)) {
        issues.push(issue("platform-adapter-failure-rollback-harness", "platform_failure_rollback_adapter_missing", "contact-warning platform failure/rollback adapter marker is missing", {
          platform,
          ref: adapter,
        }));
      }
    }
    for (const [key, value] of Object.entries(failureRollbackBindings(platform))) {
      if (declaration.bindings[key as keyof DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackBindings] !== value) {
        issues.push(issue("platform-adapter-failure-rollback-harness", "binding_missing", "contact-warning platform failure/rollback binding drifted", {
          platform,
          ref: key,
        }));
      }
    }
  }

  evaluateFailureCases(declaration, issues);

  for (const action of FORBIDDEN_FAILURE_ACTIONS) {
    if (!declaration.forbiddenFailureActions.includes(action)) {
      issues.push(issue("platform-adapter-failure-rollback-harness", "forbidden_failure_action_missing", "contact-warning forbidden failure action is missing", {
        platform: declaration.platform,
        ref: action,
      }));
    }
  }

  for (const action of declaration.forbiddenFailureActions) {
    if (!(FORBIDDEN_FAILURE_ACTIONS as readonly string[]).includes(action)) {
      issues.push(issue("platform-adapter-failure-rollback-harness", "forbidden_failure_action_allowed", "contact-warning failure/rollback harness contains an unknown forbidden action marker", {
        platform: declaration.platform,
        ref: action,
      }));
    }
  }

  for (const semantic of REQUIRED_FAILURE_SEMANTICS) {
    if (!declaration.failureSemantics.includes(semantic)) {
      issues.push(issue("platform-adapter-failure-rollback-harness", "failure_semantic_missing", "contact-warning failure/rollback semantic is missing", {
        platform: declaration.platform,
        ref: semantic,
      }));
    }
  }

  for (const [guard, value] of Object.entries(declaration.guards)) {
    if (value !== true) {
      issues.push(issue("platform-adapter-failure-rollback-harness", "failure_rollback_guard_missing", "contact-warning failure/rollback guard is disabled", {
        platform: declaration.platform,
        ref: guard,
      }));
    }
  }
}

export function evaluateDeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarness(
  input: DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackInput,
): DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackEvaluation {
  const issues: DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackIssue[] = [];
  const dependencyStatus = evaluateDependency(input, issues);
  const seenPlatforms = new Set<string>();

  for (const declaration of input.failureRollbackHarnesses) {
    const platform = String(declaration.platform);
    if (!isNativePlatform(platform)) {
      issues.push(issue("platform-adapter-failure-rollback-harness", "unsupported_platform", "contact-warning failure/rollback harness uses an unsupported platform", { platform }));
    } else if (seenPlatforms.has(platform)) {
      issues.push(issue("platform-adapter-failure-rollback-harness", "duplicate_platform", "contact-warning failure/rollback harness platform is duplicated", { platform }));
    } else {
      seenPlatforms.add(platform);
    }
    evaluatePlatformDeclaration(declaration, issues);
  }

  for (const platform of DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS) {
    if (!seenPlatforms.has(platform)) {
      issues.push(issue("platform-adapter-failure-rollback-harness", "platform_missing", "contact-warning failure/rollback harness is missing a required platform", { platform }));
    }
  }

  if (issues.length === 0) {
    return {
      status: "native_contact_warning_platform_adapter_failure_rollback_harness_ready",
      dependency_status: "native_contact_warning_platform_adapter_replay_idempotency_harness_ready",
      issues: [],
    };
  }
  return {
    status: "not_ready",
    dependency_status: dependencyStatus,
    issues,
  };
}
