import {
  TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_TELEMETRY_REDACTION_CASES,
} from "./tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs";

const FORBIDDEN_FIELDS = [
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
];

function diagnosticSinkCase(source) {
  return {
    caseIndex: source.caseIndex,
    caseName: `${source.caseName}_sink`,
    sourceTelemetryCaseIndex: source.caseIndex,
    telemetryEventName: source.telemetryEventName,
    sinkEventName: `${source.telemetryEventName}.redacted_sink`,
    allowedFields: source.allowedFields,
    forbiddenFields: FORBIDDEN_FIELDS,
    sinkMode: "local_in_memory_redacted_sink",
    transport: "none",
    persistence: "none",
    crashReporting: "forbidden",
    consoleOutput: "forbidden",
    fileOutput: "forbidden",
    deterministicShape: true,
    redactedInputRequired: true,
    boundedValueLengths: true,
    noChallengeSecret: true,
    noTokenMaterial: true,
    noPrivateKeyReference: true,
    noTelegramAuthArtifact: true,
    noDeviceIdentifyingMetadata: true,
  };
}

export const TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_CASES =
  TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_TELEMETRY_REDACTION_CASES.map(diagnosticSinkCase);

const REQUIRED_SOURCE_FILES = [
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkStubs.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkStubs.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkStubs.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkStubs.mjs",
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs",
];

const FORBIDDEN_SINK_APIS = [
  "network_analytics",
  "crash_reporting_payload",
  "persistent_telemetry",
  "console_dump",
  "file_write",
  "clipboard_export",
  "debug_export",
];

export function createTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubs(options) {
  return {
    v: 1,
    kind: "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-stubs",
    platform: options.platform,
    stubsName: `phantom-${options.platform}-token-bootstrap-local-confirmation-bridge-api-diagnostic-sink-stubs`,
    stubsMarker: "native_local_confirmation_bridge_api_diagnostic_sink_stubs",
    currentServerState: "challenge_submit_public/disabled",
    publicTokenIssuance: "disabled",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    telemetryRedactionHarness: options.telemetryRedactionHarness,
    diagnosticSinkCases: TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_CASES,
    forbiddenSinkApis: FORBIDDEN_SINK_APIS,
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: {
      telemetryRedactionHarnessSourceFile: options.telemetryRedactionHarnessSourceFile,
      diagnosticSinkStubsSourceFile: options.diagnosticSinkStubsSourceFile,
      sharedDiagnosticSinkStubsRef: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkStubs.mjs",
      telemetryRedactionHarnessRef: options.telemetryRedactionHarnessSourceFile,
      diagnosticSinkInterface: options.diagnosticSinkInterface,
      diagnosticSinkContractRef: "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_STUBS.md#diagnostic-sink-cases",
    },
    guards: {
      telemetryRedactionHarnessRequired: true,
      localInMemorySinkOnly: true,
      acceptsOnlyRedactedDiagnosticShape: true,
      deterministicShapeOnly: true,
      noNetworkTelemetry: true,
      noPersistentTelemetry: true,
      noCrashReportPayload: true,
      noConsoleDump: true,
      noFileWrite: true,
      challengeSecretRedacted: true,
      tokenMaterialRedacted: true,
      privateKeyReferenceRedacted: true,
      telegramAuthRedacted: true,
      deviceIdentifyingMetadataRedacted: true,
      noProductionMutation: true,
      noPublicTokenIssuance: true,
    },
  };
}

export function tokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsMarkers() {
  return [
    "native_local_confirmation_bridge_api_diagnostic_sink_stubs",
    "TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_STUBS",
    "typed_bridge_api_diagnostic_sink_stubs",
    "diagnostic_sink_cases",
    "telemetry_redaction_harness_required",
    "local_in_memory_redacted_sink",
    "accepts_only_redacted_diagnostic_shape",
    "no_network_telemetry",
    "no_persistent_telemetry",
    "no_crash_report_payload",
    "no_console_dump",
    "no_file_write",
    "challenge_secret_redacted",
    "token_material_redacted",
    "private_key_reference_redacted",
    "telegram_auth_redacted",
    "device_identifying_metadata_redacted",
    "challenge_submit_public/disabled",
    "no_public_token_issuance",
  ];
}
