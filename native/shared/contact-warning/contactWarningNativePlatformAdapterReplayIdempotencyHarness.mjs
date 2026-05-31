import {
  CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_PAYLOAD_DENIED_FIELDS,
  CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_SCENARIO_PAYLOAD_TRACES,
} from "./contactWarningNativePlatformAdapterPayloadFixtures.mjs";

export const CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_REPLAY_DENIED_FIELDS = [
  ...CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_PAYLOAD_DENIED_FIELDS,
  "replay_network_request",
  "replay_mutation_request",
  "replay_server_lifecycle_mutation",
  "replay_silent_trust_update",
];

export const CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FORBIDDEN_REPLAY_ACTIONS = [
  "network_retry",
  "server_lifecycle_mutation_retry",
  "silent_trust_update_retry",
  "telegram_auth_refresh",
  "private_key_reread",
  "raw_identifier_lookup",
  "auto_resolve_after_storage_failure",
  "reopen_resolved_warning",
];

export const CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_REPLAY_SEMANTICS = [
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
];

function replayResultForTrace(trace) {
  if (trace.finalPayloadState.storageFailureBlocked) return "same_blocked_storage_failure_returned";
  if (trace.finalPayloadState.warningResolved) return "already_resolved_no_reopen";
  if (trace.finalPayloadState.confirmationObserved) return "same_confirmation_required_returned";
  if (trace.finalPayloadState.verificationSeenOnly) return "same_seen_only_verification_returned";
  return "same_unresolved_blocking_state_returned";
}

function firstResultForTrace(trace) {
  if (trace.finalPayloadState.storageFailureBlocked) return "blocked_storage_failure";
  if (trace.finalPayloadState.warningResolved) return "resolved_after_local_trust_proof";
  if (trace.finalPayloadState.confirmationObserved) return "confirmation_required";
  if (trace.finalPayloadState.verificationSeenOnly) return "verification_seen_only";
  return "unchanged_blocking_state";
}

function replayCase(trace) {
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
    sensitiveFieldsAbsent: CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_REPLAY_DENIED_FIELDS,
  };
}

export const CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_REPLAY_CASES =
  CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_SCENARIO_PAYLOAD_TRACES.map(replayCase);

export function createContactWarningNativePlatformAdapterReplayIdempotencyHarness(
  platform,
  payloadFixtures,
  platformReplayAdapters,
) {
  const payloadFixtureSourceFile = `native/${platform}/contact-warning/contactWarningNativePlatformAdapterPayloadFixtures.mjs`;
  const replayHarnessSourceFile = `native/${platform}/contact-warning/contactWarningNativePlatformAdapterReplayIdempotencyHarness.mjs`;
  return {
    v: 1,
    kind: "device-lifecycle-contact-warning-native-platform-adapter-replay-idempotency-harness",
    platform,
    dependsOnPlatformAdapterPayloadFixtures: "device-lifecycle-contact-warning-native-platform-adapter-payload-fixtures",
    actionFixtureRef: "tests/fixtures/device-lifecycle-contact-warning-actions.v1.json",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    telegramInitData: "forbidden",
    privateKeyMaterial: "forbidden",
    payloadFixtures,
    replayCases: CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_REPLAY_CASES,
    forbiddenReplayActions: CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FORBIDDEN_REPLAY_ACTIONS,
    replaySemantics: CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_REPLAY_SEMANTICS,
    platformReplayAdapters,
    bindings: {
      payloadFixtureSourceFile,
      replayHarnessSourceFile,
      sharedReplayHarnessRef: "native/shared/contact-warning/contactWarningNativePlatformAdapterReplayIdempotencyHarness.mjs",
      payloadFixtureRef: payloadFixtureSourceFile,
      replayHarnessInterface: platform === "android"
        ? "AndroidContactWarningPlatformAdapterReplayIdempotencyHarness"
        : platform === "ios"
          ? "IosContactWarningPlatformAdapterReplayIdempotencyHarness"
          : "DesktopContactWarningPlatformAdapterReplayIdempotencyHarness",
      replayContractRef: "docs/PROTOCOL.md#contact-lifecycle-warnings",
    },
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
