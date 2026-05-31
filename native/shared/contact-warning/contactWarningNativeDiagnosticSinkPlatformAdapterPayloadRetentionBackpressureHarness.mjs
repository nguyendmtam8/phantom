import {
  CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_CASES,
} from "./contactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs";

export const CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS_MARKER =
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness";

export const CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS_SOURCE_MARKERS = [
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness",
  "CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS",
  "typed_contact_warning_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness",
  "diagnostic_sink_platform_adapter_payload_retention_backpressure_cases",
  "payload_telemetry_redaction_harness_required",
  "bounded_in_memory_retention",
  "volatile_retention_only",
  "retention_cap_enforced",
  "drop_oldest_on_overflow",
  "dropped_locally_with_backpressure_signal",
  "deterministic_backpressure_signal",
  "no_queue_growth_beyond_cap",
  "no_persistent_storage_writes",
  "no_export_on_retention",
  "no_platform_output_on_retention",
  "no_os_telemetry_on_retention",
  "no_identifier_fields",
  "no_os_handle_fields",
  "no_failure_payloads",
  "no_secret_fields",
  "no_server_lifecycle_mutation",
  "no_silent_trust_update",
];

const REDACTED_RETENTION_FIELDS =
  CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_CASES[0].sensitiveFieldsAbsent;

function retentionCase(source) {
  return {
    caseName: `bounded_retention_${source.caseName}`,
    stepIndex: source.stepIndex,
    scenario: source.scenario,
    action: source.action,
    sourceTelemetryCaseName: source.caseName,
    sourceFailureCaseName: source.sourceFailureCaseName,
    sourceReplayCaseName: source.sourceReplayCaseName,
    sourcePayloadTraceStepIndex: source.sourcePayloadTraceStepIndex,
    adapterEventName: source.adapterEventName,
    scenarioEventName: source.scenarioEventName,
    diagnosticPayloadKind: source.diagnosticPayloadKind,
    diagnosticEventName: `${source.diagnosticEventName}.retention_backpressure`,
    retentionSlotKey: `contact-warning-diagnostic-sink-platform-adapter:${source.stepIndex}:${source.adapterEventName}`,
    retentionScope: "volatile_in_memory_process_only",
    retentionQueueName: "contact_warning_redacted_diagnostic_payload_local_ring",
    maxRetainedPayloads: 32,
    overflowPolicy: "drop_oldest_redacted_payload",
    overflowResult: "dropped_locally_with_backpressure_signal",
    backpressureSignal: "deterministic_backpressure_signal",
    dropReason: "contact_warning_diagnostic_payload_buffer_full",
    localOnly: true,
    boundedInMemory: true,
    volatileRetentionOnly: true,
    retentionCapEnforced: true,
    dropOldestOnOverflow: true,
    deterministicBackpressure: true,
    noQueueGrowthBeyondCap: true,
    noPersistentStorageWrites: true,
    noExportOnRetention: true,
    noPlatformOutputOnRetention: true,
    noOsTelemetryOnRetention: true,
    noNetworkOnRetention: true,
    noProductionMutationOnRetention: true,
    noServerLifecycleMutationOnRetention: true,
    noSilentTrustUpdateOnRetention: true,
    noIdentifierFieldsOnRetention: true,
    noFailurePayloadsOnRetention: true,
    noSecretsOnRetention: true,
    noOsHandleFieldsOnRetention: true,
    noTelegramAuthArtifact: true,
    sensitiveFieldsAbsent: REDACTED_RETENTION_FIELDS,
  };
}

export const CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_CASES =
  CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_CASES.map(retentionCase);

const FORBIDDEN_RETENTION_ACTIONS = [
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
];

const REQUIRED_SOURCE_FILES = [
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
];

const PLATFORM_PAYLOAD_RETENTION_INTERFACES = {
  android: "AndroidContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness",
  ios: "IosContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness",
  desktop: "DesktopContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness",
};

export function createContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness(
  platform,
  telemetryRedactionHarness,
) {
  const telemetryRedactionHarnessSourceFile =
    `native/${platform}/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs`;
  const retentionBackpressureHarnessSourceFile =
    `native/${platform}/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs`;

  return {
    v: 1,
    kind: "device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness",
    platform,
    harnessName:
      `phantom-${platform}-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness`,
    harnessMarker: CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS_MARKER,
    dependsOnTelemetryRedactionHarness:
      "device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness",
    actionFixtureRef: "tests/fixtures/device-lifecycle-contact-warning-actions.v1.json",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    bridgeTransport: "local_in_process_native_bridge",
    telemetryRedactionHarness,
    retentionCases: CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_CASES,
    forbiddenRetentionActions: FORBIDDEN_RETENTION_ACTIONS,
    forbiddenRetentionFields: REDACTED_RETENTION_FIELDS,
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: {
      telemetryRedactionHarnessSourceFile,
      retentionBackpressureHarnessSourceFile,
      sharedRetentionBackpressureHarnessRef:
        "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
      telemetryRedactionHarnessRef: telemetryRedactionHarnessSourceFile,
      payloadRetentionInterface: PLATFORM_PAYLOAD_RETENTION_INTERFACES[platform],
      retentionContractRef: "docs/PROTOCOL.md#contact-lifecycle-warnings",
    },
    guards: {
      telemetryRedactionHarnessRequired: true,
      retentionCasesMirrorTelemetryCases: true,
      boundedInMemoryRetention: true,
      volatileRetentionOnly: true,
      retentionCapEnforced: true,
      dropOldestOnOverflow: true,
      deterministicBackpressureSignal: true,
      noQueueGrowthBeyondCap: true,
      localInProcessOnly: true,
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
