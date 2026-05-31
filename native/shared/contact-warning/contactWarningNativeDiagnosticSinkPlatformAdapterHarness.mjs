import {
  CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_CASES,
} from "./contactWarningNativeDiagnosticSinkHarness.mjs";

export const CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS_MARKER =
  "native_contact_warning_diagnostic_sink_platform_adapter_harness";

export const CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS_SOURCE_MARKERS = [
  "native_contact_warning_diagnostic_sink_platform_adapter_harness",
  "CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS",
  "typed_contact_warning_diagnostic_sink_platform_adapter_harness",
  "diagnostic_sink_platform_adapter_cases",
  "diagnostic_sink_harness_required",
  "deny_by_default_platform_adapter",
  "accepts_only_redacted_diagnostic_sink_events",
  "no_network_telemetry_adapter",
  "no_os_telemetry_adapter",
  "no_crash_reporting_adapter",
  "no_persistent_telemetry_adapter",
  "no_console_dump_adapter",
  "no_file_write_adapter",
  "no_clipboard_export_adapter",
  "no_debug_export_adapter",
  "no_server_lifecycle_mutation",
  "no_silent_trust_update",
];

export const CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_DENIED_CATEGORIES = [
  "network_telemetry_adapter",
  "os_telemetry_adapter",
  "crash_reporting_adapter",
  "persistent_telemetry_adapter",
  "console_dump_adapter",
  "file_write_adapter",
  "clipboard_export_adapter",
  "debug_export_adapter",
  "background_upload_adapter",
  "server_mutation_adapter",
  "silent_trust_update_adapter",
];

const PLATFORM_ADAPTER_INTERFACES = {
  android: "AndroidContactWarningNativeDiagnosticSinkPlatformAdapter",
  ios: "IosContactWarningNativeDiagnosticSinkPlatformAdapter",
  desktop: "DesktopContactWarningNativeDiagnosticSinkPlatformAdapter",
};

const REQUIRED_SOURCE_FILES = [
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterHarness.mjs",
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterHarness.mjs",
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkHarness.mjs",
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkHarness.mjs",
];

function diagnosticSinkPlatformAdapterCase(source) {
  return {
    caseName: `${source.caseName}_platform_adapter`,
    scenario: source.scenario,
    action: source.action,
    sourceDiagnosticSinkCaseName: source.caseName,
    sourceTelemetryCaseName: source.sourceTelemetryCaseName,
    sourceFailureCaseName: source.sourceFailureCaseName,
    sinkEventName: source.sinkEventName,
    adapterEventName: `${source.sinkEventName}.platform_adapter_denied`,
    allowedFields: source.allowedFields,
    forbiddenFields: source.forbiddenFields,
    adapterMode: "deny_by_default_platform_adapter",
    defaultAction: "drop_without_export",
    platformOutput: "none",
    networkTelemetry: "forbidden",
    osTelemetryAdapter: "forbidden",
    crashReportingAdapter: "forbidden",
    persistentTelemetry: "forbidden",
    consoleOutput: "forbidden",
    fileOutput: "forbidden",
    clipboardExport: "forbidden",
    debugExport: "forbidden",
    deterministicShape: true,
    redactedInputRequired: true,
    boundedValueLengths: true,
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

export const CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_CASES =
  CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_CASES.map(diagnosticSinkPlatformAdapterCase);

export function createContactWarningNativeDiagnosticSinkPlatformAdapterHarness(
  platform,
  diagnosticSinkHarness,
  deniedPlatformBindings,
) {
  const diagnosticSinkHarnessSourceFile =
    `native/${platform}/contact-warning/contactWarningNativeDiagnosticSinkHarness.mjs`;
  const platformAdapterHarnessSourceFile =
    `native/${platform}/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterHarness.mjs`;

  return {
    v: 1,
    kind: "device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-harness",
    platform,
    harnessName: `phantom-${platform}-contact-warning-native-diagnostic-sink-platform-adapter-harness`,
    harnessMarker: CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS_MARKER,
    dependsOnDiagnosticSinkHarness:
      "device-lifecycle-contact-warning-native-diagnostic-sink-harness",
    actionFixtureRef: "tests/fixtures/device-lifecycle-contact-warning-actions.v1.json",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    diagnosticSinkHarness,
    adapterCases: CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_CASES,
    deniedPlatformAdapterCategories:
      CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_DENIED_CATEGORIES,
    deniedPlatformBindings,
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: {
      diagnosticSinkHarnessSourceFile,
      platformAdapterHarnessSourceFile,
      sharedPlatformAdapterHarnessRef:
        "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterHarness.mjs",
      diagnosticSinkHarnessRef: diagnosticSinkHarnessSourceFile,
      platformAdapterInterface: PLATFORM_ADAPTER_INTERFACES[platform],
      platformAdapterContractRef: "docs/PROTOCOL.md#contact-lifecycle-warnings",
    },
    guards: {
      diagnosticSinkHarnessRequired: true,
      denyByDefaultPlatformAdapter: true,
      acceptsOnlyRedactedDiagnosticSinkEvents: true,
      noNetworkTelemetryAdapter: true,
      noOsTelemetryAdapter: true,
      noCrashReportingAdapter: true,
      noPersistentTelemetryAdapter: true,
      noConsoleDumpAdapter: true,
      noFileWriteAdapter: true,
      noClipboardExportAdapter: true,
      noDebugExportAdapter: true,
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
