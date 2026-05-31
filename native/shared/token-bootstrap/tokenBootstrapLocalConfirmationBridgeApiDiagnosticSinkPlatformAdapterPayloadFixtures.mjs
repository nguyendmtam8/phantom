import {
  TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_TRACE,
} from "./tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness.mjs";

const ABSENT_PAYLOAD_FIELDS = [
  "challenge_secret",
  "challenge_nonce",
  "challenge_ref",
  "signed_envelope",
  "plaintext_lifecycle_token",
  "lifecycle_auth_token",
  "token_hash",
  "signing_private_key",
  "device_private_key",
  "private_key_ref",
  "telegram_init_data",
  "telegram_user_id",
  "bot_token",
  "account_id",
  "user_id",
  "device_id",
  "session_id",
  "ip_address",
  "user_agent",
  "os_telemetry_handle",
  "crash_report_handle",
  "console_handle",
  "file_handle",
  "clipboard_handle",
  "debug_handle",
  "network_request",
  "mutation_request",
  "issuance_request",
  "public_token_issuance",
];

const DENIED_PAYLOAD_OUTPUTS = [
  "os_network_telemetry_call",
  "os_crash_reporting_call",
  "os_console_dump_call",
  "os_file_write_call",
  "os_clipboard_export_call",
  "os_debug_export_call",
  "background_upload_call",
];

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
    index: source.index,
    caseName: `${source.caseName}_payload`,
    sourceScenarioTraceIndex: source.index,
    adapterEventName: source.adapterEventName,
    scenarioEventName: source.scenarioEventName,
    request: payloadExample(
      "redacted_diagnostic_sink_platform_adapter_request",
      ["payload_kind", "trace_index", "adapter_event_name", "scenario_event_name", "adapter_call", "redacted_event", "allowed_fields", "forbidden_fields", "local_only"],
      {
        trace_index: source.index,
        adapter_event_name: source.adapterEventName,
        scenario_event_name: source.scenarioEventName,
        adapter_call: source.adapterCall,
        redacted_event: {
          event: source.sinkEventName,
          platform: "native",
          phase: "diagnostic_sink_platform_adapter",
          callback: source.adapterCall,
          case_name: source.caseName,
          status: "redacted",
          severity: "debug",
          retry_policy: "none",
          rollback_target: "disabled",
          redaction_version: 1,
          correlation_scope: "local",
        },
        allowed_fields: source.allowedFields,
        forbidden_fields: source.forbiddenFields,
        local_only: true,
      },
    ),
    response: payloadExample(
      "redacted_diagnostic_sink_platform_adapter_drop_response",
      ["payload_kind", "trace_index", "outcome", "dropped_without_export", "platform_output", "denied_outputs"],
      {
        trace_index: source.index,
        outcome: "dropped_without_export",
        dropped_without_export: true,
        platform_output: "none",
        os_telemetry_side_effects: "forbidden",
        denied_outputs: DENIED_PAYLOAD_OUTPUTS,
      },
    ),
    localOnly: true,
    dropWithoutExport: true,
    platformOutput: "none",
    sensitiveFieldsAbsent: ABSENT_PAYLOAD_FIELDS,
  };
}

export const TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TRACE =
  TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_TRACE.map(payloadTraceStep);

const REQUIRED_SOURCE_FILES = [
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
];

const PLATFORM_PAYLOAD_INTERFACES = {
  android: "AndroidNativeLocalConfirmationDiagnosticSinkPlatformAdapterPayloadFixtures",
  ios: "IosNativeLocalConfirmationDiagnosticSinkPlatformAdapterPayloadFixtures",
  desktop: "DesktopNativeLocalConfirmationDiagnosticSinkPlatformAdapterPayloadFixtures",
};

export function createTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures(options) {
  return {
    v: 1,
    kind: "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-fixtures",
    platform: options.platform,
    fixtureName: `phantom-${options.platform}-token-bootstrap-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-fixtures`,
    fixtureMarker: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_fixtures",
    currentServerState: "challenge_submit_public/disabled",
    publicTokenIssuance: "disabled",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    scenarioHarness: options.scenarioHarness,
    payloadTrace: TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TRACE,
    deniedPayloadFields: ABSENT_PAYLOAD_FIELDS,
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: {
      scenarioHarnessSourceFile: options.scenarioHarnessSourceFile,
      payloadFixtureSourceFile: options.payloadFixtureSourceFile,
      sharedPayloadFixtureRef: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
      platformScenarioHarnessRef: options.scenarioHarnessSourceFile,
      platformPayloadInterface: PLATFORM_PAYLOAD_INTERFACES[options.platform],
      payloadSchemaRef: "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES.md#payload-trace",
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
      noTokenIssuance: true,
      noSecrets: true,
      noIdentifiers: true,
      noOsTelemetryHandles: true,
    },
  };
}

export function tokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixturesMarkers() {
  return [
    "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_fixtures",
    "TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES",
    "typed_bridge_api_diagnostic_sink_platform_adapter_payload_fixtures",
    "diagnostic_sink_platform_adapter_payload_trace",
    "platform_adapter_scenario_harness_required",
    "redacted_adapter_payload",
    "sensitive_fields_absent",
    "no_identifier_fields",
    "no_os_handle_fields",
    "drop_without_export",
    "challenge_submit_public/disabled",
    "no_public_token_issuance",
  ];
}
