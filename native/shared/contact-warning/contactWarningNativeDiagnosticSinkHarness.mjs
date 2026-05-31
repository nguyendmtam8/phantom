import {
  CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_TELEMETRY_REDACTION_CASES,
  CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_TELEMETRY_REDACTED_FIELDS,
} from "./contactWarningNativePlatformAdapterTelemetryRedactionHarness.mjs";

export const CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_FORBIDDEN_APIS = [
  "network_analytics",
  "os_telemetry",
  "crash_reporting_payload",
  "persistent_telemetry",
  "console_dump",
  "file_write",
  "clipboard_export",
  "debug_export",
  "server_lifecycle_mutation",
  "silent_trust_update",
];

export const CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_SEMANTICS = [
  "contact-warning native diagnostic sink consumes checked telemetry/redaction",
  "diagnostic sink accepts only redacted diagnostic shape",
  "diagnostic sink is local in-memory only",
  "diagnostic sink does not use network telemetry",
  "diagnostic sink does not write persistent telemetry",
  "diagnostic sink does not emit OS telemetry or crash reports",
  "diagnostic sink does not dump console/file/clipboard/debug payloads",
  "diagnostic sink does not expose raw identifiers",
  "diagnostic sink does not expose failure payloads",
  "diagnostic sink does not expose key material or Telegram auth",
  "diagnostic sink cannot mutate server lifecycle state",
];

function diagnosticSinkCaseFromTelemetry(telemetry) {
  return {
    caseName: `${telemetry.caseName}_sink`,
    scenario: telemetry.scenario,
    action: telemetry.action,
    sourceTelemetryCaseName: telemetry.caseName,
    sourceFailureCaseName: telemetry.sourceFailureCaseName,
    telemetryEventName: telemetry.telemetryEventName,
    sinkEventName: `${telemetry.telemetryEventName}.local_sink`,
    allowedFields: telemetry.safeFields,
    forbiddenFields: CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_TELEMETRY_REDACTED_FIELDS,
    sinkMode: "local_in_memory_redacted_sink",
    transport: "none",
    persistence: "none",
    osTelemetry: "forbidden",
    crashReporting: "forbidden",
    consoleOutput: "forbidden",
    fileOutput: "forbidden",
    clipboardOutput: "forbidden",
    debugOutput: "forbidden",
    deterministicShape: true,
    redactedInputRequired: true,
    boundedValueLengths: true,
    noRawIdentifiers: true,
    noFailurePayload: true,
    noKeyMaterial: true,
    noPrivateKeyMaterial: true,
    noTelegramAuthArtifact: true,
    noOsTelemetryHandles: true,
    noProductionMutation: true,
    noServerLifecycleMutation: true,
    noSilentTrustUpdate: true,
  };
}

export const CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_CASES =
  CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_TELEMETRY_REDACTION_CASES.map(diagnosticSinkCaseFromTelemetry);

const PLATFORM_DIAGNOSTIC_SINK_INTERFACES = {
  android: "AndroidContactWarningNativeDiagnosticSinkHarness",
  ios: "IosContactWarningNativeDiagnosticSinkHarness",
  desktop: "DesktopContactWarningNativeDiagnosticSinkHarness",
};

export function createContactWarningNativeDiagnosticSinkHarness(
  platform,
  telemetryRedactionHarness,
  platformDiagnosticSinkAdapters,
) {
  const telemetryRedactionHarnessSourceFile =
    `native/${platform}/contact-warning/contactWarningNativePlatformAdapterTelemetryRedactionHarness.mjs`;
  const diagnosticSinkHarnessSourceFile =
    `native/${platform}/contact-warning/contactWarningNativeDiagnosticSinkHarness.mjs`;
  return {
    v: 1,
    kind: "device-lifecycle-contact-warning-native-diagnostic-sink-harness",
    platform,
    dependsOnTelemetryRedactionHarness:
      "device-lifecycle-contact-warning-native-platform-adapter-telemetry-redaction-harness",
    actionFixtureRef: "tests/fixtures/device-lifecycle-contact-warning-actions.v1.json",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    telemetryRedactionHarness,
    diagnosticSinkCases: CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_CASES,
    forbiddenSinkApis: CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_FORBIDDEN_APIS,
    sinkSemantics: CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_SEMANTICS,
    platformDiagnosticSinkAdapters,
    bindings: {
      telemetryRedactionHarnessSourceFile,
      diagnosticSinkHarnessSourceFile,
      sharedDiagnosticSinkHarnessRef:
        "native/shared/contact-warning/contactWarningNativeDiagnosticSinkHarness.mjs",
      telemetryRedactionHarnessRef: telemetryRedactionHarnessSourceFile,
      diagnosticSinkInterface: PLATFORM_DIAGNOSTIC_SINK_INTERFACES[platform],
      diagnosticSinkContractRef: "docs/PROTOCOL.md#contact-lifecycle-warnings",
    },
    guards: {
      telemetryRedactionHarnessRequired: true,
      localInMemorySinkOnly: true,
      acceptsOnlyRedactedDiagnosticShape: true,
      deterministicShapeOnly: true,
      boundedValueLengths: true,
      noNetworkTelemetry: true,
      noPersistentTelemetry: true,
      noOsTelemetry: true,
      noCrashReportPayload: true,
      noConsoleDump: true,
      noFileWrite: true,
      noClipboardExport: true,
      noDebugExport: true,
      noRawIdentifiers: true,
      noFailurePayload: true,
      noKeyMaterial: true,
      noPrivateKeyMaterial: true,
      noTelegramAuthArtifacts: true,
      noProductionMutation: true,
      noServerLifecycleMutation: true,
      noSilentTrustUpdate: true,
    },
  };
}
