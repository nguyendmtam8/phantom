import {
  TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_CASES,
} from "./tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkStubs.mjs";

function platformAdapterCase(source) {
  return {
    caseIndex: source.caseIndex,
    caseName: `${source.caseName}_platform_adapter`,
    sourceDiagnosticSinkCaseIndex: source.caseIndex,
    sinkEventName: source.sinkEventName,
    adapterEventName: `${source.sinkEventName}.platform_adapter_denied`,
    allowedFields: source.allowedFields,
    forbiddenFields: source.forbiddenFields,
    adapterMode: "deny_by_default_platform_adapter",
    defaultAction: "drop_without_export",
    platformOutput: "none",
    networkTelemetry: "forbidden",
    crashReportingAdapter: "forbidden",
    persistentTelemetry: "forbidden",
    consoleOutput: "forbidden",
    fileOutput: "forbidden",
    clipboardExport: "forbidden",
    debugExport: "forbidden",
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

export const TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_CASES =
  TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_CASES.map(platformAdapterCase);

const DENIED_PLATFORM_ADAPTER_CATEGORIES = [
  "network_telemetry_adapter",
  "crash_reporting_adapter",
  "persistent_telemetry_adapter",
  "console_dump_adapter",
  "file_write_adapter",
  "clipboard_export_adapter",
  "debug_export_adapter",
  "background_upload_adapter",
];

const REQUIRED_SOURCE_FILES = [
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.mjs",
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkStubs.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkStubs.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkStubs.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkStubs.mjs",
];

export function createTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness(options) {
  return {
    v: 1,
    kind: "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-harness",
    platform: options.platform,
    harnessName: `phantom-${options.platform}-token-bootstrap-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-harness`,
    harnessMarker: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_harness",
    currentServerState: "challenge_submit_public/disabled",
    publicTokenIssuance: "disabled",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    diagnosticSinkStubs: options.diagnosticSinkStubs,
    adapterCases: TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_CASES,
    deniedPlatformAdapterCategories: DENIED_PLATFORM_ADAPTER_CATEGORIES,
    deniedPlatformBindings: options.deniedPlatformBindings,
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: {
      diagnosticSinkStubsSourceFile: options.diagnosticSinkStubsSourceFile,
      platformAdapterHarnessSourceFile: options.platformAdapterHarnessSourceFile,
      sharedPlatformAdapterHarnessRef: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.mjs",
      diagnosticSinkStubsRef: options.diagnosticSinkStubsSourceFile,
      platformAdapterInterface: options.platformAdapterInterface,
      platformAdapterContractRef: "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS.md#platform-adapter-cases",
    },
    guards: {
      diagnosticSinkStubsRequired: true,
      denyByDefaultPlatformAdapter: true,
      acceptsOnlyRedactedDiagnosticSinkEvents: true,
      noNetworkTelemetryAdapter: true,
      noCrashReportingAdapter: true,
      noPersistentTelemetryAdapter: true,
      noConsoleDumpAdapter: true,
      noFileWriteAdapter: true,
      noClipboardExportAdapter: true,
      noDebugExportAdapter: true,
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

export function tokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessMarkers() {
  return [
    "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_harness",
    "TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS",
    "typed_bridge_api_diagnostic_sink_platform_adapter_harness",
    "diagnostic_sink_platform_adapter_cases",
    "diagnostic_sink_stubs_required",
    "deny_by_default_platform_adapter",
    "accepts_only_redacted_diagnostic_sink_events",
    "no_network_telemetry_adapter",
    "no_crash_reporting_adapter",
    "no_persistent_telemetry_adapter",
    "no_console_dump_adapter",
    "no_file_write_adapter",
    "no_clipboard_export_adapter",
    "no_debug_export_adapter",
    "challenge_submit_public/disabled",
    "no_public_token_issuance",
  ];
}
