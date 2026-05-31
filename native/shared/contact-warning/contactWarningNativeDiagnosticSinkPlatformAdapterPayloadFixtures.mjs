import {
  CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_TRACE,
} from "./contactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.mjs";

export const CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES_MARKER =
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_fixtures";

export const CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES_SOURCE_MARKERS = [
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_fixtures",
  "CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES",
  "typed_contact_warning_diagnostic_sink_platform_adapter_payload_fixtures",
  "diagnostic_sink_platform_adapter_payload_trace",
  "platform_adapter_scenario_harness_required",
  "redacted_adapter_payload",
  "sensitive_fields_absent",
  "no_identifier_fields",
  "no_os_handle_fields",
  "drop_without_export",
  "no_platform_output",
  "no_server_lifecycle_mutation",
  "no_silent_trust_update",
];

const ABSENT_PAYLOAD_FIELDS = [
  "telegram_init_data",
  "telegram_user_id",
  "bot_token",
  "authorization",
  "cookie",
  "account_id",
  "user_id",
  "device_id",
  "session_id",
  "ip_address",
  "user_agent",
  "identity_public_key",
  "device_public_key",
  "signing_public_key",
  "identity_private_key",
  "device_private_key",
  "signing_private_key",
  "private_key_material",
  "lifecycle_auth_token",
  "plaintext_lifecycle_token",
  "token_hash",
  "failure_payload",
  "raw_failure_payload",
  "device_metadata",
  "os_handle",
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

const REQUIRED_SOURCE_FILES = [
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
];

const PLATFORM_PAYLOAD_INTERFACES = {
  android: "AndroidContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures",
  ios: "IosContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures",
  desktop: "DesktopContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures",
};

function payloadExample(kind, requiredFields, canonical) {
  return {
    kind,
    requiredFields,
    forbiddenFields: ABSENT_PAYLOAD_FIELDS,
    canonical: {
      payload_kind: kind,
      ...canonical,
    },
  };
}

function payloadTraceStep(source) {
  return {
    stepIndex: source.stepIndex,
    caseName: `${source.caseName}_payload`,
    scenario: source.scenario,
    action: source.action,
    sourceScenarioStepIndex: source.stepIndex,
    sourceScenarioCaseName: source.caseName,
    sourcePlatformAdapterCaseName: source.sourcePlatformAdapterCaseName,
    adapterEventName: source.adapterEventName,
    scenarioEventName: source.scenarioEventName,
    request: payloadExample(
      "contact_warning_diagnostic_sink_platform_adapter_redacted_request",
      [
        "payload_kind",
        "trace_index",
        "adapter_event_name",
        "scenario_event_name",
        "adapter_call",
        "redacted_event",
        "allowed_fields",
        "forbidden_fields",
        "local_only",
      ],
      {
        trace_index: source.stepIndex,
        adapter_event_name: source.adapterEventName,
        scenario_event_name: source.scenarioEventName,
        adapter_call: source.adapterCall,
        redacted_event: {
          event: source.sinkEventName,
          platform: "native",
          phase: "contact_warning_diagnostic_sink_platform_adapter",
          callback: source.adapterCall,
          case_name: source.caseName,
          status: "redacted",
          severity: "debug",
          retry_policy: "none",
          rollback_target: "drop_without_export",
          redaction_version: 1,
          correlation_scope: "local",
        },
        allowed_fields: source.allowedFields,
        forbidden_fields: source.forbiddenFields,
        local_only: true,
      },
    ),
    response: payloadExample(
      "contact_warning_diagnostic_sink_platform_adapter_drop_response",
      [
        "payload_kind",
        "trace_index",
        "outcome",
        "dropped_without_export",
        "platform_output",
        "denied_outputs",
      ],
      {
        trace_index: source.stepIndex,
        outcome: "dropped_without_export",
        dropped_without_export: true,
        platform_output: "none",
        os_telemetry_side_effects: "forbidden",
        network_telemetry: "forbidden",
        denied_outputs: [
          "os_network_telemetry_call",
          "os_telemetry_call",
          "os_crash_reporting_call",
          "os_console_dump_call",
          "os_file_write_call",
          "os_clipboard_export_call",
          "os_debug_export_call",
          "background_upload_call",
          "server_lifecycle_mutation_call",
          "silent_trust_update_call",
        ],
      },
    ),
    localOnly: true,
    dropWithoutExport: true,
    platformOutput: "none",
    sensitiveFieldsAbsent: ABSENT_PAYLOAD_FIELDS,
  };
}

export const CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TRACE =
  CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_TRACE.map(payloadTraceStep);

export function createContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures(
  platform,
  scenarioHarness,
) {
  const scenarioHarnessSourceFile =
    `native/${platform}/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.mjs`;
  const payloadFixtureSourceFile =
    `native/${platform}/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.mjs`;

  return {
    v: 1,
    kind: "device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-fixtures",
    platform,
    fixtureName: `phantom-${platform}-contact-warning-native-diagnostic-sink-platform-adapter-payload-fixtures`,
    fixtureMarker: CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES_MARKER,
    dependsOnScenarioHarness:
      "device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-scenario-harness",
    actionFixtureRef: "tests/fixtures/device-lifecycle-contact-warning-actions.v1.json",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    scenarioHarness,
    payloadTrace: CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TRACE,
    deniedPayloadFields: ABSENT_PAYLOAD_FIELDS,
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: {
      scenarioHarnessSourceFile,
      payloadFixtureSourceFile,
      sharedPayloadFixtureRef:
        "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
      platformScenarioHarnessRef: scenarioHarnessSourceFile,
      platformPayloadInterface: PLATFORM_PAYLOAD_INTERFACES[platform],
      payloadSchemaRef: "docs/PROTOCOL.md#contact-lifecycle-warnings",
    },
    guards: {
      scenarioHarnessRequired: true,
      typedAdapterPayloads: true,
      deterministicPayloadTrace: true,
      payloadTraceBoundToScenarioTrace: true,
      payloadKindsStable: true,
      localInProcessOnly: true,
      acceptsOnlyRedactedDiagnosticSinkEvents: true,
      dropWithoutExportOnly: true,
      noPlatformOutput: true,
      noNetworkRequests: true,
      noProductionMutation: true,
      noPersistentStorageWrites: true,
      noServerLifecycleMutation: true,
      noSilentTrustUpdate: true,
      noSecrets: true,
      noIdentifiers: true,
      noFailurePayloads: true,
      noOsTelemetryHandles: true,
    },
  };
}
