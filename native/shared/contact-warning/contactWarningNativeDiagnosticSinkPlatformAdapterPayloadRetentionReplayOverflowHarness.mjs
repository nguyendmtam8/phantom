import {
  CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_CASES,
} from "./contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs";

export const CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS_MARKER =
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness";

export const CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS_SOURCE_MARKERS = [
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness",
  "CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS",
  "typed_contact_warning_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness",
  "diagnostic_sink_platform_adapter_payload_retention_replay_overflow_cases",
  "retention_backpressure_harness_required",
  "overflow_replay_count",
  "buffer_full_replay_window_ms",
  "coalesce_repeated_overflow_signal",
  "repeated_overflow_deterministic",
  "same_backpressure_result",
  "no_signal_amplification",
  "no_queue_growth_beyond_cap",
  "drop_oldest_redacted_payload",
  "deterministic_backpressure_signal",
  "no_export_on_overflow_replay",
  "no_platform_output_on_overflow_replay",
  "no_os_telemetry_on_overflow_replay",
  "no_server_lifecycle_mutation",
  "no_silent_trust_update",
];

const REDACTED_REPLAY_OVERFLOW_FIELDS =
  CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_CASES[0].sensitiveFieldsAbsent;

function replayOverflowCase(source) {
  return {
    caseName: `replay_overflow_${source.caseName}`,
    stepIndex: source.stepIndex,
    scenario: source.scenario,
    action: source.action,
    sourceRetentionCaseName: source.caseName,
    sourceTelemetryCaseName: source.sourceTelemetryCaseName,
    sourceFailureCaseName: source.sourceFailureCaseName,
    sourceReplayCaseName: source.sourceReplayCaseName,
    sourcePayloadTraceStepIndex: source.sourcePayloadTraceStepIndex,
    adapterEventName: source.adapterEventName,
    scenarioEventName: source.scenarioEventName,
    diagnosticPayloadKind: source.diagnosticPayloadKind,
    diagnosticEventName: `${source.diagnosticEventName}.replay_overflow`,
    retentionSlotKey: source.retentionSlotKey,
    retentionQueueName: "contact_warning_redacted_diagnostic_payload_local_ring",
    maxRetainedPayloads: 32,
    overflowReplayCount: 3,
    bufferFullReplayWindowMs: 300000,
    overflowPolicy: "drop_oldest_redacted_payload",
    firstOverflowResult: "dropped_locally_with_backpressure_signal",
    replayedOverflowResult: "dropped_locally_with_backpressure_signal",
    backpressureSignal: "deterministic_backpressure_signal",
    dropReason: "contact_warning_diagnostic_payload_buffer_full",
    amplificationPolicy: "coalesce_repeated_overflow_signal",
    replayIdempotencyScope: "retention_slot_and_redacted_payload_hash",
    localOnly: true,
    boundedInMemory: true,
    volatileRetentionOnly: true,
    replaySafe: true,
    overflowReplaySafe: true,
    deterministicReplayOverflow: true,
    sameBackpressureResult: true,
    noSignalAmplification: true,
    noQueueGrowthBeyondCap: true,
    dropWithoutExport: true,
    noPersistentStorageWrites: true,
    noExportOnOverflowReplay: true,
    noPlatformOutputOnOverflowReplay: true,
    noOsTelemetryOnOverflowReplay: true,
    noNetworkOnOverflowReplay: true,
    noProductionMutationOnOverflowReplay: true,
    noServerLifecycleMutationOnOverflowReplay: true,
    noSilentTrustUpdateOnOverflowReplay: true,
    noIdentifierFields: true,
    noFailurePayloads: true,
    noSecrets: true,
    noOsHandleFields: true,
    noTelegramAuthArtifact: true,
    sensitiveFieldsAbsent: REDACTED_REPLAY_OVERFLOW_FIELDS,
  };
}

export const CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_CASES =
  CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_CASES.map(replayOverflowCase);

const FORBIDDEN_REPLAY_OVERFLOW_ACTIONS = [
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
  "database_write",
  "file_write",
  "mutation_request",
  "server_lifecycle_mutation",
  "silent_trust_update",
  "identifier_export",
  "os_handle_export",
  "payload_export",
  "diagnostic_export",
  "failure_payload_export",
  "secret_export",
  "raw_payload_export",
  "unbounded_queue_growth",
  "signal_amplification",
  "log_amplification",
];

const REQUIRED_SOURCE_FILES = [
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs",
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs",
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
];

const PLATFORM_PAYLOAD_REPLAY_OVERFLOW_INTERFACES = {
  android: "AndroidContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness",
  ios: "IosContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness",
  desktop: "DesktopContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness",
};

export function createContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness(
  platform,
  retentionBackpressureHarness,
) {
  const retentionBackpressureHarnessSourceFile =
    `native/${platform}/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs`;
  const retentionReplayOverflowHarnessSourceFile =
    `native/${platform}/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs`;

  return {
    v: 1,
    kind: "device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness",
    platform,
    harnessName:
      `phantom-${platform}-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness`,
    harnessMarker: CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS_MARKER,
    dependsOnRetentionBackpressureHarness:
      "device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness",
    actionFixtureRef: "tests/fixtures/device-lifecycle-contact-warning-actions.v1.json",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    bridgeTransport: "local_in_process_native_bridge",
    retentionBackpressureHarness,
    replayOverflowCases: CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_CASES,
    forbiddenReplayOverflowActions: FORBIDDEN_REPLAY_OVERFLOW_ACTIONS,
    forbiddenReplayOverflowFields: REDACTED_REPLAY_OVERFLOW_FIELDS,
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: {
      retentionBackpressureHarnessSourceFile,
      retentionReplayOverflowHarnessSourceFile,
      sharedRetentionReplayOverflowHarnessRef:
        "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs",
      retentionBackpressureHarnessRef: retentionBackpressureHarnessSourceFile,
      payloadRetentionReplayOverflowInterface: PLATFORM_PAYLOAD_REPLAY_OVERFLOW_INTERFACES[platform],
      replayOverflowContractRef: "docs/PROTOCOL.md#contact-lifecycle-warnings",
    },
    guards: {
      retentionBackpressureHarnessRequired: true,
      overflowCasesMirrorRetentionCases: true,
      repeatedOverflowDeterministic: true,
      sameBackpressureResult: true,
      noSignalAmplification: true,
      noQueueGrowthBeyondCap: true,
      localInProcessOnly: true,
      boundedInMemory: true,
      volatileRetentionOnly: true,
      noPersistentStorageWrites: true,
      noExport: true,
      noPlatformOutput: true,
      noOsTelemetry: true,
      noNetworkRequests: true,
      noProductionMutation: true,
      noServerLifecycleMutation: true,
      noSilentTrustUpdate: true,
      noIdentifiers: true,
      noOsTelemetryHandles: true,
      noFailurePayloads: true,
      noSecrets: true,
      noTelegramAuthArtifacts: true,
      noBackgroundUpload: true,
    },
  };
}
