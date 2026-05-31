import {
  CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_CASES,
} from "./contactWarningNativeDiagnosticSinkPlatformAdapterHarness.mjs";

export const CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS_MARKER =
  "native_contact_warning_diagnostic_sink_platform_adapter_scenario_harness";

export const CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS_SOURCE_MARKERS = [
  "native_contact_warning_diagnostic_sink_platform_adapter_scenario_harness",
  "CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS",
  "typed_contact_warning_diagnostic_sink_platform_adapter_scenario_harness",
  "diagnostic_sink_platform_adapter_scenario_trace",
  "platform_adapter_harness_required",
  "deterministic_adapter_trace",
  "drop_without_export",
  "accepts_only_redacted_diagnostic_sink_events",
  "no_os_telemetry_side_effects",
  "no_network_telemetry_adapter",
  "no_crash_reporting_adapter",
  "no_file_write_adapter",
  "no_server_lifecycle_mutation",
  "no_silent_trust_update",
];

export const CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_DENIED_OUTPUTS = [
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
];

const PLATFORM_SCENARIO_INTERFACES = {
  android: "AndroidContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness",
  ios: "IosContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness",
  desktop: "DesktopContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness",
};

const REQUIRED_SOURCE_FILES = [
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterHarness.mjs",
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterHarness.mjs",
];

function scenarioTraceStep(source, stepIndex) {
  return {
    stepIndex,
    caseName: `${source.caseName}_scenario`,
    scenario: source.scenario,
    action: source.action,
    sourcePlatformAdapterCaseName: source.caseName,
    sourceDiagnosticSinkCaseName: source.sourceDiagnosticSinkCaseName,
    sourceTelemetryCaseName: source.sourceTelemetryCaseName,
    sourceFailureCaseName: source.sourceFailureCaseName,
    sinkEventName: source.sinkEventName,
    adapterEventName: source.adapterEventName,
    scenarioEventName: `${source.adapterEventName}.scenario_trace`,
    adapterCall: "accept_redacted_diagnostic_sink_event",
    outcome: "dropped_without_export",
    localOnly: true,
    dropWithoutExport: true,
    platformOutput: "none",
    networkTelemetry: "forbidden",
    osTelemetrySideEffects: "forbidden",
    crashReportingAdapter: "forbidden",
    persistentTelemetry: "forbidden",
    consoleOutput: "forbidden",
    fileOutput: "forbidden",
    clipboardExport: "forbidden",
    debugExport: "forbidden",
    allowedFields: source.allowedFields,
    forbiddenFields: source.forbiddenFields,
    noRawIdentifiers: true,
    noFailurePayload: true,
    noKeyMaterial: true,
    noPrivateKeyMaterial: true,
    noTelegramAuthArtifact: true,
    noDeviceIdentifyingMetadata: true,
    noOsTelemetryHandles: true,
    noProductionMutation: true,
    noServerLifecycleMutation: true,
    noSilentTrustUpdate: true,
  };
}

export const CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_TRACE =
  CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_CASES.map(scenarioTraceStep);

export function createContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness(
  platform,
  platformAdapterHarness,
) {
  const platformAdapterHarnessSourceFile =
    `native/${platform}/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterHarness.mjs`;
  const scenarioHarnessSourceFile =
    `native/${platform}/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.mjs`;

  return {
    v: 1,
    kind: "device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-scenario-harness",
    platform,
    harnessName: `phantom-${platform}-contact-warning-native-diagnostic-sink-platform-adapter-scenario-harness`,
    harnessMarker: CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS_MARKER,
    dependsOnPlatformAdapterHarness:
      "device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-harness",
    actionFixtureRef: "tests/fixtures/device-lifecycle-contact-warning-actions.v1.json",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    platformAdapterHarness,
    scenarioTrace: CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_TRACE,
    deniedScenarioOutputs:
      CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_DENIED_OUTPUTS,
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: {
      platformAdapterHarnessSourceFile,
      scenarioHarnessSourceFile,
      sharedScenarioHarnessRef:
        "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
      platformAdapterHarnessRef: platformAdapterHarnessSourceFile,
      platformScenarioAdapterInterface: PLATFORM_SCENARIO_INTERFACES[platform],
      scenarioContractRef: "docs/PROTOCOL.md#contact-lifecycle-warnings",
    },
    guards: {
      platformAdapterHarnessRequired: true,
      deterministicAdapterTrace: true,
      acceptsOnlyRedactedDiagnosticSinkEvents: true,
      dropWithoutExportOnly: true,
      noPlatformOutput: true,
      noNetworkTelemetryAdapter: true,
      noOsTelemetrySideEffects: true,
      noCrashReportingAdapter: true,
      noPersistentTelemetryAdapter: true,
      noConsoleOutput: true,
      noFileOutput: true,
      noClipboardExport: true,
      noDebugExport: true,
      rawIdentifiersRedacted: true,
      failurePayloadRedacted: true,
      keyMaterialRedacted: true,
      privateKeyMaterialRedacted: true,
      telegramAuthRedacted: true,
      deviceIdentifyingMetadataRedacted: true,
      noProductionMutation: true,
      noServerLifecycleMutation: true,
      noSilentTrustUpdate: true,
    },
  };
}
