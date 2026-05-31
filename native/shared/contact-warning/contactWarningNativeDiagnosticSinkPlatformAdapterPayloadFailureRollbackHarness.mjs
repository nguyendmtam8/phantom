import {
  CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_CASES,
} from "./contactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs";

export const CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FAILURE_ROLLBACK_HARNESS_MARKER =
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_failure_rollback_harness";

export const CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FAILURE_ROLLBACK_HARNESS_SOURCE_MARKERS = [
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_failure_rollback_harness",
  "CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FAILURE_ROLLBACK_HARNESS",
  "typed_contact_warning_diagnostic_sink_platform_adapter_payload_failure_rollback_harness",
  "diagnostic_sink_platform_adapter_payload_failure_cases",
  "payload_replay_idempotency_harness_required",
  "idempotency_key",
  "malformed_payload_rejected",
  "failed_duplicate_rollback",
  "rollback_required",
  "rollback_idempotent",
  "drop_without_export",
  "no_export_on_failure",
  "no_platform_output_on_failure",
  "no_os_telemetry_on_failure",
  "no_identifier_fields",
  "no_os_handle_fields",
  "no_mutation_on_failure",
  "no_server_lifecycle_mutation_on_failure",
  "no_silent_trust_update_on_failure",
];

const EXTRA_ABSENT_FAILURE_FIELDS = [
  "failure_network_request",
  "failure_mutation_request",
  "failure_server_lifecycle_mutation",
  "failure_silent_trust_update",
  "failure_export_handle",
  "failure_os_telemetry_handle",
  "failure_payload",
  "raw_failure_payload",
];

const FORBIDDEN_FAILURE_ACTIONS = [
  "os_network_telemetry_call",
  "os_telemetry_call",
  "os_crash_reporting_call",
  "os_console_dump_call",
  "os_file_write_call",
  "os_clipboard_export_call",
  "os_debug_export_call",
  "background_upload_call",
  "network_request",
  "platform_output",
  "production_mutation",
  "persistent_storage_write",
  "mutation_request",
  "server_lifecycle_mutation",
  "silent_trust_update",
  "identifier_export",
  "failure_payload_export",
  "secret_export",
  "os_handle_export",
  "payload_export",
  "retry_export",
  "partial_payload_commit",
];

const REQUIRED_SOURCE_FILES = [
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
];

const PLATFORM_PAYLOAD_FAILURE_INTERFACES = {
  android: "AndroidContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness",
  ios: "IosContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness",
  desktop: "DesktopContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness",
};

function absentFailureFields(source) {
  return [...source.sensitiveFieldsAbsent, ...EXTRA_ABSENT_FAILURE_FIELDS];
}

function failureCase(source) {
  return {
    caseName: `malformed_or_failed_${source.caseName}`,
    stepIndex: source.stepIndex,
    scenario: source.scenario,
    action: source.action,
    sourceReplayCaseName: source.caseName,
    sourcePayloadTraceStepIndex: source.sourcePayloadTraceStepIndex,
    adapterEventName: source.adapterEventName,
    scenarioEventName: source.scenarioEventName,
    requestPayloadKind: source.requestPayloadKind,
    responsePayloadKind: source.responsePayloadKind,
    expectedIdempotencyKey: source.expectedIdempotencyKey,
    failureTrigger: "malformed_duplicate_payload_or_drop_handler_failure",
    expectedLocalState: "duplicate_payload_rejected_and_drop_state_preserved",
    rollbackTargetState: "redacted_payload_dropped_without_export",
    retryPolicy: "reload_payload_fixture_then_retry_local_drop",
    localOnly: true,
    dropWithoutExport: true,
    rollbackRequired: true,
    rollbackIdempotent: true,
    malformedPayloadRejected: true,
    failedDuplicateRollback: true,
    noExportOnFailure: true,
    noPlatformOutputOnFailure: true,
    noOsTelemetryOnFailure: true,
    noNetworkOnFailure: true,
    noProductionMutationOnFailure: true,
    noPersistentStorageWritesOnFailure: true,
    noServerLifecycleMutationOnFailure: true,
    noSilentTrustUpdateOnFailure: true,
    noIdentifierFieldsOnFailure: true,
    noFailurePayloadsOnFailure: true,
    noSecretsOnFailure: true,
    noOsHandleFieldsOnFailure: true,
    sensitiveFieldsAbsent: absentFailureFields(source),
  };
}

export const CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FAILURE_CASES =
  CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_CASES.map(failureCase);

export function createContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness(
  platform,
  replayHarness,
) {
  const replayHarnessSourceFile =
    `native/${platform}/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs`;
  const failureRollbackHarnessSourceFile =
    `native/${platform}/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs`;

  return {
    v: 1,
    kind: "device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness",
    platform,
    harnessName:
      `phantom-${platform}-contact-warning-native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness`,
    harnessMarker: CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FAILURE_ROLLBACK_HARNESS_MARKER,
    dependsOnReplayIdempotencyHarness:
      "device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness",
    actionFixtureRef: "tests/fixtures/device-lifecycle-contact-warning-actions.v1.json",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    replayHarness,
    failureCases: CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FAILURE_CASES,
    forbiddenFailureActions: FORBIDDEN_FAILURE_ACTIONS,
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: {
      replayHarnessSourceFile,
      failureRollbackHarnessSourceFile,
      sharedFailureRollbackHarnessRef:
        "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
      replayHarnessRef: replayHarnessSourceFile,
      payloadFailureInterface: PLATFORM_PAYLOAD_FAILURE_INTERFACES[platform],
      rollbackContractRef: "docs/PROTOCOL.md#contact-lifecycle-warnings",
    },
    guards: {
      replayIdempotencyHarnessRequired: true,
      failureCasesMirrorReplayCases: true,
      idempotencyKeysPinned: true,
      rollbackTargetsPinned: true,
      localInProcessOnly: true,
      dropWithoutExportOnly: true,
      malformedPayloadRejected: true,
      failedDuplicateRollback: true,
      rollbackRequired: true,
      rollbackIdempotent: true,
      noExportOnFailure: true,
      noPlatformOutputOnFailure: true,
      noOsTelemetryOnFailure: true,
      noNetworkRequests: true,
      noProductionMutation: true,
      noPersistentStorageWrites: true,
      noServerLifecycleMutation: true,
      noSilentTrustUpdate: true,
      noIdentifiers: true,
      noFailurePayloads: true,
      noSecrets: true,
      noOsTelemetryHandles: true,
      noBackgroundUpload: true,
    },
  };
}
