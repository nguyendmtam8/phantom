import {
  CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_REPLAY_CASES,
  CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_REPLAY_DENIED_FIELDS,
} from "./contactWarningNativePlatformAdapterReplayIdempotencyHarness.mjs";

export const CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FAILURE_DENIED_FIELDS = [
  ...CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_REPLAY_DENIED_FIELDS,
  "failure_network_request",
  "failure_mutation_request",
  "failure_server_lifecycle_mutation",
  "failure_silent_trust_update",
  "failure_partial_warning_resolve",
  "failure_partial_trust_removal_commit",
];

export const CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FORBIDDEN_FAILURE_ACTIONS = [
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
];

export const CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FAILURE_SEMANTICS = [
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
];

function expectedRollbackStateForReplay(replay) {
  if (replay.firstFinalState.storageFailureBlocked) return "blocked_storage_failure_preserved";
  if (replay.firstFinalState.warningResolved) return "resolved_state_preserved_without_reopen";
  if (replay.firstFinalState.confirmationObserved) return "confirmation_required_preserved";
  if (replay.firstFinalState.verificationSeenOnly) return "verification_seen_only_preserved";
  return "blocking_state_preserved";
}

function failureCaseFromReplay(replay) {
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
    blocksSendPreserved: replay.replayFinalState.warningResolved
      ? replay.replayFinalState.blocksSend === false
      : replay.replayFinalState.blocksSend === true,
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
    sensitiveFieldsAbsent: CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FAILURE_DENIED_FIELDS,
  };
}

export const CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FAILURE_CASES =
  CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_REPLAY_CASES.map(failureCaseFromReplay);

export function createContactWarningNativePlatformAdapterFailureRollbackHarness(
  platform,
  replayHarness,
  platformFailureRollbackAdapters,
) {
  const replayHarnessSourceFile = `native/${platform}/contact-warning/contactWarningNativePlatformAdapterReplayIdempotencyHarness.mjs`;
  const failureRollbackHarnessSourceFile = `native/${platform}/contact-warning/contactWarningNativePlatformAdapterFailureRollbackHarness.mjs`;
  return {
    v: 1,
    kind: "device-lifecycle-contact-warning-native-platform-adapter-failure-rollback-harness",
    platform,
    dependsOnReplayIdempotencyHarness: "device-lifecycle-contact-warning-native-platform-adapter-replay-idempotency-harness",
    actionFixtureRef: "tests/fixtures/device-lifecycle-contact-warning-actions.v1.json",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    telegramInitData: "forbidden",
    privateKeyMaterial: "forbidden",
    replayHarness,
    failureCases: CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FAILURE_CASES,
    forbiddenFailureActions: CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FORBIDDEN_FAILURE_ACTIONS,
    failureSemantics: CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FAILURE_SEMANTICS,
    platformFailureRollbackAdapters,
    bindings: {
      replayHarnessSourceFile,
      failureRollbackHarnessSourceFile,
      sharedFailureRollbackHarnessRef: "native/shared/contact-warning/contactWarningNativePlatformAdapterFailureRollbackHarness.mjs",
      replayHarnessRef: replayHarnessSourceFile,
      failureRollbackInterface: platform === "android"
        ? "AndroidContactWarningPlatformAdapterFailureRollbackHarness"
        : platform === "ios"
          ? "IosContactWarningPlatformAdapterFailureRollbackHarness"
          : "DesktopContactWarningPlatformAdapterFailureRollbackHarness",
      rollbackContractRef: "docs/PROTOCOL.md#contact-lifecycle-warnings",
    },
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
