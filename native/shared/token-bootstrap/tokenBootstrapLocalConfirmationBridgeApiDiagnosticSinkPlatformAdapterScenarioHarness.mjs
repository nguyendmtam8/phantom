import {
  TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_CASES,
} from "./tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.mjs";

function scenarioTraceStep(source) {
  return {
    index: source.caseIndex,
    caseName: `${source.caseName}_scenario`,
    sourcePlatformAdapterCaseIndex: source.caseIndex,
    sinkEventName: source.sinkEventName,
    adapterEventName: source.adapterEventName,
    scenarioEventName: `${source.adapterEventName}.scenario_trace`,
    adapterCall: "accept_redacted_diagnostic_sink_event",
    outcome: "dropped_without_export",
    localOnly: true,
    dropWithoutExport: true,
    platformOutput: "none",
    networkTelemetry: "forbidden",
    crashReportingAdapter: "forbidden",
    persistentTelemetry: "forbidden",
    consoleOutput: "forbidden",
    fileOutput: "forbidden",
    clipboardExport: "forbidden",
    debugExport: "forbidden",
    osTelemetrySideEffects: "forbidden",
    allowedFields: source.allowedFields,
    forbiddenFields: source.forbiddenFields,
    noChallengeSecret: true,
    noTokenMaterial: true,
    noPrivateKeyReference: true,
    noTelegramAuthArtifact: true,
    noDeviceIdentifyingMetadata: true,
  };
}

export const TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_TRACE =
  TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_CASES.map(scenarioTraceStep);

const DENIED_SCENARIO_OUTPUTS = [
  "os_network_telemetry_call",
  "os_crash_reporting_call",
  "os_console_dump_call",
  "os_file_write_call",
  "os_clipboard_export_call",
  "os_debug_export_call",
  "background_upload_call",
  "public_issuance_call",
];

const REQUIRED_SOURCE_FILES = [
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.mjs",
];

const PLATFORM_SCENARIO_INTERFACES = {
  android: "AndroidNativeLocalConfirmationDiagnosticSinkPlatformAdapterScenarioHarness",
  ios: "IosNativeLocalConfirmationDiagnosticSinkPlatformAdapterScenarioHarness",
  desktop: "DesktopNativeLocalConfirmationDiagnosticSinkPlatformAdapterScenarioHarness",
};

export function createTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness(options) {
  return {
    v: 1,
    kind: "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-scenario-harness",
    platform: options.platform,
    harnessName: `phantom-${options.platform}-token-bootstrap-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-scenario-harness`,
    harnessMarker: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_scenario_harness",
    currentServerState: "challenge_submit_public/disabled",
    publicTokenIssuance: "disabled",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    platformAdapterHarness: options.platformAdapterHarness,
    scenarioTrace: TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_TRACE,
    deniedScenarioOutputs: DENIED_SCENARIO_OUTPUTS,
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: {
      platformAdapterHarnessSourceFile: options.platformAdapterHarnessSourceFile,
      scenarioHarnessSourceFile: options.scenarioHarnessSourceFile,
      sharedScenarioHarnessRef: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
      platformAdapterHarnessRef: options.platformAdapterHarnessSourceFile,
      platformScenarioAdapterInterface: PLATFORM_SCENARIO_INTERFACES[options.platform],
      scenarioContractRef: "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS.md#scenario-trace",
    },
    guards: {
      platformAdapterHarnessRequired: true,
      deterministicAdapterTrace: true,
      acceptsOnlyRedactedDiagnosticSinkEvents: true,
      dropWithoutExportOnly: true,
      noPlatformOutput: true,
      noNetworkTelemetryAdapter: true,
      noCrashReportingAdapter: true,
      noPersistentTelemetryAdapter: true,
      noConsoleOutput: true,
      noFileOutput: true,
      noClipboardExport: true,
      noDebugExport: true,
      noOsTelemetrySideEffects: true,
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

export function tokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessMarkers() {
  return [
    "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_scenario_harness",
    "TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS",
    "typed_bridge_api_diagnostic_sink_platform_adapter_scenario_harness",
    "diagnostic_sink_platform_adapter_scenario_trace",
    "platform_adapter_harness_required",
    "deterministic_adapter_trace",
    "drop_without_export",
    "accepts_only_redacted_diagnostic_sink_events",
    "no_os_telemetry_side_effects",
    "no_network_telemetry_adapter",
    "no_crash_reporting_adapter",
    "no_file_write_adapter",
    "challenge_submit_public/disabled",
    "no_public_token_issuance",
  ];
}
