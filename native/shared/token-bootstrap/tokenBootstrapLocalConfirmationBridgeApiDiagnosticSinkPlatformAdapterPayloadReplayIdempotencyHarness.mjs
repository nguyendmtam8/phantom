import {
  TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TRACE,
} from "./tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures.mjs";

const ABSENT_SENSITIVE_FIELDS = [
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

function replayCaseFromPayloadTrace(step) {
  return {
    caseName: `duplicate_${step.caseName}`,
    index: step.index,
    sourcePayloadTraceIndex: step.index,
    adapterEventName: step.adapterEventName,
    scenarioEventName: step.scenarioEventName,
    requestPayloadKind: step.request.kind,
    responsePayloadKind: step.response.kind,
    firstResult: "redacted_payload_dropped_without_export",
    replayResult: "same_redacted_drop_result_returned",
    expectedIdempotencyKey: `tb-diagnostic-sink-payload-idem:${step.index}:${step.adapterEventName}:${step.request.kind}`,
    replayPolicy: "same_payload_hash_drop_without_export",
    idempotent: true,
    localOnly: true,
    dropWithoutExport: true,
    replaySafe: true,
    noExportOnReplay: true,
    noOsTelemetryOnReplay: true,
    noMutationOnReplay: true,
    noIssuanceOnReplay: true,
    noIdentifierFieldsOnReplay: true,
    noOsHandleFieldsOnReplay: true,
    sensitiveFieldsAbsent: ABSENT_SENSITIVE_FIELDS,
  };
}

export const TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_CASES =
  TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TRACE.map(replayCaseFromPayloadTrace);

const FORBIDDEN_REPLAY_ACTIONS = [
  "os_network_telemetry_call",
  "os_crash_reporting_call",
  "os_console_dump_call",
  "os_file_write_call",
  "os_clipboard_export_call",
  "os_debug_export_call",
  "background_upload_call",
  "network_request",
  "production_mutation",
  "persistent_storage_write",
  "mutation_request",
  "issuance_request",
  "public_token_issuance",
  "identifier_export",
  "os_handle_export",
];

const REQUIRED_SOURCE_FILES = [
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
];

const PLATFORM_REPLAY_INTERFACES = {
  android: "AndroidNativeLocalConfirmationDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness",
  ios: "IosNativeLocalConfirmationDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness",
  desktop: "DesktopNativeLocalConfirmationDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness",
};

export function createTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness(options) {
  return {
    v: 1,
    kind: "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness",
    platform: options.platform,
    harnessName: `phantom-${options.platform}-token-bootstrap-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness`,
    harnessMarker: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness",
    currentServerState: "challenge_submit_public/disabled",
    publicTokenIssuance: "disabled",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    bridgeTransport: "local_in_process_native_bridge",
    payloadFixtures: options.payloadFixtures,
    replayCases: TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_CASES,
    forbiddenReplayActions: FORBIDDEN_REPLAY_ACTIONS,
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: {
      payloadFixtureSourceFile: options.payloadFixtureSourceFile,
      replayHarnessSourceFile: options.replayHarnessSourceFile,
      sharedReplayHarnessRef: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
      payloadFixtureRef: options.payloadFixtureSourceFile,
      payloadReplayInterface: PLATFORM_REPLAY_INTERFACES[options.platform],
      idempotencyContractRef: "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS.md#replay-cases",
    },
    guards: {
      payloadFixturesRequired: true,
      replayCasesMirrorPayloadTrace: true,
      idempotencyKeysPinned: true,
      localInProcessOnly: true,
      dropWithoutExportOnly: true,
      noExportOnReplay: true,
      noOsTelemetryOnReplay: true,
      noNetworkRequests: true,
      noProductionMutation: true,
      noPersistentStorageWrites: true,
      noTokenIssuance: true,
      noIdentifiers: true,
      noOsTelemetryHandles: true,
      noBackgroundUpload: true,
      noPublicTokenIssuance: true,
    },
  };
}

export function tokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessMarkers() {
  return [
    "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness",
    "TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS",
    "typed_bridge_api_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness",
    "diagnostic_sink_platform_adapter_payload_replay_cases",
    "payload_fixtures_required",
    "idempotency_key",
    "replay_safe",
    "drop_without_export",
    "no_export_on_replay",
    "no_os_telemetry_on_replay",
    "no_identifier_fields",
    "no_os_handle_fields",
    "no_mutation_on_replay",
    "no_issuance_on_replay",
    "challenge_submit_public/disabled",
    "no_public_token_issuance",
  ];
}
