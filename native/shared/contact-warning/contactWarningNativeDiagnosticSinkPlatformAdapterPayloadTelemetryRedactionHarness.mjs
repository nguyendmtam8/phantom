import {
  CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FAILURE_CASES,
} from "./contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs";

export const CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS_MARKER =
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness";

export const CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS_SOURCE_MARKERS = [
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness",
  "CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS",
  "typed_contact_warning_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness",
  "diagnostic_sink_platform_adapter_payload_telemetry_redaction_cases",
  "payload_failure_rollback_harness_required",
  "contact_warning_redacted_local_diagnostic_payload",
  "redacted_local_hash_ref_only",
  "local_stable_hash_only",
  "metadata_only_no_payload_export",
  "deterministic_diagnostic_event",
  "bounded_diagnostic_payload",
  "redaction_required",
  "no_export",
  "no_platform_output",
  "no_os_telemetry",
  "no_identifier_fields",
  "no_os_handle_fields",
  "no_failure_payloads",
  "no_secret_fields",
  "no_telegram_auth_artifact",
  "no_server_lifecycle_mutation",
  "no_silent_trust_update",
];

const SAFE_TELEMETRY_FIELDS = [
  "event",
  "platform",
  "case_name",
  "scenario",
  "action",
  "adapter_event",
  "scenario_event",
  "request_kind",
  "response_kind",
  "status",
  "severity",
  "retry_policy",
  "rollback_target",
  "redaction_version",
  "idempotency_key_scope",
  "payload_hash_scope",
  "correlation_scope",
];

const EXTRA_REDACTED_TELEMETRY_FIELDS = [
  "account_id",
  "user_id",
  "device_id",
  "peer_device_id",
  "contact_user_id",
  "session_id",
  "ip_address",
  "user_agent",
  "identity_public_key",
  "device_public_key",
  "signing_public_key",
  "private_key",
  "signing_private_key",
  "telegram_init_data",
  "telegram_user_id",
  "bot_token",
  "idempotency_key",
  "payload_hash",
  "request_payload",
  "response_payload",
  "diagnostic_payload",
  "failure_payload",
  "raw_failure_payload",
  "os_telemetry_handle",
  "crash_report_handle",
  "console_handle",
  "file_handle",
  "clipboard_handle",
  "debug_handle",
  "network_request",
  "mutation_request",
  "server_lifecycle_mutation",
  "silent_trust_update",
];

const REDACTED_TELEMETRY_FIELDS = [
  ...CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FAILURE_CASES[0].sensitiveFieldsAbsent,
  ...EXTRA_REDACTED_TELEMETRY_FIELDS,
];

function telemetryCase(source) {
  return {
    caseName: `redacted_diagnostic_${source.caseName}`,
    stepIndex: source.stepIndex,
    scenario: source.scenario,
    action: source.action,
    sourceFailureCaseName: source.caseName,
    sourceReplayCaseName: source.sourceReplayCaseName,
    sourcePayloadTraceStepIndex: source.sourcePayloadTraceStepIndex,
    adapterEventName: source.adapterEventName,
    scenarioEventName: source.scenarioEventName,
    requestPayloadKind: source.requestPayloadKind,
    responsePayloadKind: source.responsePayloadKind,
    diagnosticPayloadKind: "contact_warning_redacted_local_diagnostic_payload",
    diagnosticEventName: `contact_warning.diagnostic_sink_adapter_payload.${source.adapterEventName}.redacted_failure`,
    severity: "info",
    safeFields: SAFE_TELEMETRY_FIELDS,
    redactedFields: REDACTED_TELEMETRY_FIELDS,
    idempotencyKeyHandling: "redacted_local_hash_ref_only",
    payloadHashHandling: "local_stable_hash_only",
    diagnosticEnvelopeHandling: "metadata_only_no_payload_export",
    rollbackTargetState: "redacted_payload_dropped_without_export",
    localOnly: true,
    deterministicEvent: true,
    boundedPayload: true,
    redactionRequired: true,
    noExport: true,
    noPlatformOutput: true,
    noOsTelemetry: true,
    noNetworkRequests: true,
    noPersistentStorageWrites: true,
    noProductionMutation: true,
    noServerLifecycleMutation: true,
    noSilentTrustUpdate: true,
    noIdentifierFields: true,
    noOsHandleFields: true,
    noFailurePayloads: true,
    noSecrets: true,
    noTelegramAuthArtifact: true,
    sensitiveFieldsAbsent: REDACTED_TELEMETRY_FIELDS,
  };
}

export const CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_CASES =
  CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FAILURE_CASES.map(telemetryCase);

const FORBIDDEN_TELEMETRY_ACTIONS = [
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
  "os_handle_export",
  "payload_export",
  "diagnostic_export",
  "failure_payload_export",
  "secret_export",
  "raw_idempotency_key_export",
  "raw_payload_export",
];

const REQUIRED_SOURCE_FILES = [
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
];

const PLATFORM_PAYLOAD_TELEMETRY_INTERFACES = {
  android: "AndroidContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness",
  ios: "IosContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness",
  desktop: "DesktopContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness",
};

export function createContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness(
  platform,
  failureRollbackHarness,
) {
  const failureRollbackHarnessSourceFile =
    `native/${platform}/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs`;
  const telemetryRedactionHarnessSourceFile =
    `native/${platform}/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs`;

  return {
    v: 1,
    kind: "device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness",
    platform,
    harnessName:
      `phantom-${platform}-contact-warning-native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness`,
    harnessMarker: CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS_MARKER,
    dependsOnFailureRollbackHarness:
      "device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness",
    actionFixtureRef: "tests/fixtures/device-lifecycle-contact-warning-actions.v1.json",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    bridgeTransport: "local_in_process_native_bridge",
    failureRollbackHarness,
    telemetryCases: CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_CASES,
    forbiddenTelemetryActions: FORBIDDEN_TELEMETRY_ACTIONS,
    forbiddenTelemetryFields: REDACTED_TELEMETRY_FIELDS,
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: {
      failureRollbackHarnessSourceFile,
      telemetryRedactionHarnessSourceFile,
      sharedTelemetryRedactionHarnessRef:
        "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
      failureRollbackHarnessRef: failureRollbackHarnessSourceFile,
      payloadTelemetryInterface: PLATFORM_PAYLOAD_TELEMETRY_INTERFACES[platform],
      telemetryContractRef: "docs/PROTOCOL.md#contact-lifecycle-warnings",
    },
    guards: {
      failureRollbackHarnessRequired: true,
      telemetryCasesMirrorFailureCases: true,
      idempotencyKeysRedacted: true,
      payloadHashesLocalOnly: true,
      deterministicEventsOnly: true,
      boundedPayloads: true,
      localInProcessOnly: true,
      redactionRequired: true,
      noExport: true,
      noPlatformOutput: true,
      noOsTelemetry: true,
      noNetworkRequests: true,
      noProductionMutation: true,
      noPersistentStorageWrites: true,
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
