import {
  DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF,
  DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS,
  type DeviceLifecycleContactWarningNativeActionKey,
  type DeviceLifecycleContactWarningNativeActionPlatform,
} from "./deviceLifecycleContactWarningNativeActionHarness.js";
import {
  DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS_KIND,
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessFixtureSet,
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessReferenceDeclarations,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterCase,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessDeclaration,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessEvaluation,
} from "./deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarness.js";
import {
  type DeviceLifecycleContactWarningNativeUiScenario,
} from "./deviceLifecycleContactWarningNativeUiStateContract.js";

export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS_VERSION = 1;
export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS_KIND =
  "device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-scenario-harness";
export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS_FIXTURE_KIND =
  "device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-scenario-harness-fixtures";

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioTraceStep {
  stepIndex: number;
  caseName: string;
  scenario: DeviceLifecycleContactWarningNativeUiScenario | string;
  action: DeviceLifecycleContactWarningNativeActionKey | string;
  sourcePlatformAdapterCaseName: string;
  sourceDiagnosticSinkCaseName: string;
  sourceTelemetryCaseName: string;
  sourceFailureCaseName: string;
  sinkEventName: string;
  adapterEventName: string;
  scenarioEventName: string;
  adapterCall: "accept_redacted_diagnostic_sink_event" | string;
  outcome: "dropped_without_export" | string;
  localOnly: boolean;
  dropWithoutExport: boolean;
  platformOutput: "none" | "platform_api";
  networkTelemetry: "forbidden" | "allowed";
  osTelemetrySideEffects: "forbidden" | "allowed";
  crashReportingAdapter: "forbidden" | "allowed";
  persistentTelemetry: "forbidden" | "allowed";
  consoleOutput: "forbidden" | "allowed";
  fileOutput: "forbidden" | "allowed";
  clipboardExport: "forbidden" | "allowed";
  debugExport: "forbidden" | "allowed";
  allowedFields: readonly string[];
  forbiddenFields: readonly string[];
  noRawIdentifiers: boolean;
  noFailurePayload: boolean;
  noKeyMaterial: boolean;
  noPrivateKeyMaterial: boolean;
  noTelegramAuthArtifact: boolean;
  noDeviceIdentifyingMetadata: boolean;
  noOsTelemetryHandles: boolean;
  noProductionMutation: boolean;
  noServerLifecycleMutation: boolean;
  noSilentTrustUpdate: boolean;
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessBindings {
  platformAdapterHarnessSourceFile: string;
  scenarioHarnessSourceFile: string;
  sharedScenarioHarnessRef: string;
  platformAdapterHarnessRef: string;
  platformScenarioAdapterInterface: string;
  scenarioContractRef: string;
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessGuards {
  platformAdapterHarnessRequired: boolean;
  deterministicAdapterTrace: boolean;
  acceptsOnlyRedactedDiagnosticSinkEvents: boolean;
  dropWithoutExportOnly: boolean;
  noPlatformOutput: boolean;
  noNetworkTelemetryAdapter: boolean;
  noOsTelemetrySideEffects: boolean;
  noCrashReportingAdapter: boolean;
  noPersistentTelemetryAdapter: boolean;
  noConsoleOutput: boolean;
  noFileOutput: boolean;
  noClipboardExport: boolean;
  noDebugExport: boolean;
  rawIdentifiersRedacted: boolean;
  failurePayloadRedacted: boolean;
  keyMaterialRedacted: boolean;
  privateKeyMaterialRedacted: boolean;
  telegramAuthRedacted: boolean;
  deviceIdentifyingMetadataRedacted: boolean;
  noProductionMutation: boolean;
  noServerLifecycleMutation: boolean;
  noSilentTrustUpdate: boolean;
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessDeclaration {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS_KIND | string;
  platform: DeviceLifecycleContactWarningNativeActionPlatform | string;
  harnessName: string;
  harnessMarker: "native_contact_warning_diagnostic_sink_platform_adapter_scenario_harness" | string;
  dependsOnPlatformAdapterHarness:
    typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS_KIND | string;
  actionFixtureRef: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF | string;
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  persistentStorageWrites: "forbidden" | "allowed";
  platformAdapterHarness: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessDeclaration;
  scenarioTrace: readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioTraceStep[];
  deniedScenarioOutputs: readonly string[];
  sourceFiles: readonly string[];
  bindings: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessBindings;
  guards: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessGuards;
}

export type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessIssueStatus =
  | "native_diagnostic_sink_platform_adapter_harness_missing"
  | "native_diagnostic_sink_platform_adapter_harness_not_ready"
  | "scenario_harness_version_mismatch"
  | "scenario_harness_kind_mismatch"
  | "scenario_harness_name_mismatch"
  | "dependency_mismatch"
  | "action_fixture_ref_mismatch"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "network_or_mutation_allowed"
  | "persistent_storage_write_allowed"
  | "platform_adapter_harness_mismatch"
  | "scenario_trace_missing"
  | "scenario_trace_order_mismatch"
  | "scenario_trace_mismatch"
  | "scenario_trace_policy_mismatch"
  | "scenario_trace_sensitive_field_present"
  | "scenario_trace_redaction_missing"
  | "denied_scenario_output_missing"
  | "source_file_missing"
  | "binding_missing"
  | "scenario_guard_missing"
  | "source_missing"
  | "scenario_source_marker_missing"
  | "scenario_source_forbidden_marker"
  | "public_server_marker_forbidden"
  | "protocol_marker_missing"
  | "security_model_marker_missing"
  | "verify_preflight_missing"
  | "ci_preflight_missing"
  | "deploy_preflight_missing";

export type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessComponent =
  | "native-diagnostic-sink-platform-adapter-harness"
  | "native-diagnostic-sink-platform-adapter-scenario-harness"
  | "platform-adapter-scenario-source"
  | "current-public-server"
  | "protocol-document"
  | "security-model"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessIssue {
  component: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessComponent;
  status: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessIssueStatus;
  detail: string;
  platform?: DeviceLifecycleContactWarningNativeActionPlatform | string;
  scenario?: DeviceLifecycleContactWarningNativeUiScenario | string;
  action?: DeviceLifecycleContactWarningNativeActionKey | string;
  ref?: string;
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessSourceSnapshot {
  scenario_harness_sources?: string;
  current_public_server_source?: string;
  protocol_document_source?: string;
  security_model_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessInput {
  scenarioHarnesses:
    readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessDeclaration[];
  sources?: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessSourceSnapshot;
  native_diagnostic_sink_platform_adapter_harness_evaluation?:
    DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessEvaluation;
}

export type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessEvaluation =
  | {
      status: "native_contact_warning_diagnostic_sink_platform_adapter_scenario_harness_ready";
      dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_harness_ready";
      issues: [];
    }
  | {
      status: "not_ready";
      dependency_status:
        "missing" | "not_ready" | "native_contact_warning_diagnostic_sink_platform_adapter_harness_ready";
      issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessIssue[];
    };

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessNegativeCase {
  name: string;
  expected_issue_statuses:
    readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessIssueStatus[];
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessFixtureSet {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS_FIXTURE_KIND;
  required_dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_harness_ready";
  required_platforms: readonly DeviceLifecycleContactWarningNativeActionPlatform[];
  required_platform_adapter_cases:
    readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterCase[];
  required_scenario_trace:
    readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioTraceStep[];
  denied_scenario_outputs: readonly string[];
  required_source_files: readonly string[];
  required_scenario_source_markers: readonly string[];
  forbidden_scenario_source_markers: readonly string[];
  forbidden_public_server_markers: readonly string[];
  required_protocol_markers: readonly string[];
  required_security_model_markers: readonly string[];
  negative_fixture_cases:
    readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessNegativeCase[];
}

const PLATFORM_ADAPTER_FIXTURE_SET =
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessFixtureSet();
const REQUIRED_PLATFORM_ADAPTER_CASES = PLATFORM_ADAPTER_FIXTURE_SET.required_platform_adapter_cases;
const FORBIDDEN_FIELDS = REQUIRED_PLATFORM_ADAPTER_CASES[0]?.forbiddenFields ?? [];

function scenarioTraceStep(
  source: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterCase,
  stepIndex: number,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioTraceStep {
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

const REQUIRED_SCENARIO_TRACE = REQUIRED_PLATFORM_ADAPTER_CASES.map(scenarioTraceStep) as
  readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioTraceStep[];

const DENIED_SCENARIO_OUTPUTS = [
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
] as const;

const REQUIRED_SOURCE_FILES = [
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterHarness.mjs",
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterHarness.mjs",
] as const;

const REQUIRED_SCENARIO_SOURCE_MARKERS = [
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
] as const;

const FORBIDDEN_SCENARIO_SOURCE_MARKERS = [
  "fetch(",
  "XMLHttpRequest",
  "WebSocket(",
  "axios.",
  "analytics.",
  "Sentry.",
  "Crashlytics.",
  "captureException(",
  "recordException(",
  "console.log(",
  "console.error(",
  "writeFileSync",
  "appendFileSync",
  "localStorage",
  "sessionStorage",
  "IndexedDB",
  "AsyncStorage",
  "SharedPreferences",
  "UserDefaults",
  "UIPasteboard",
  "ClipboardManager",
  "accountId:",
  "deviceId:",
  "privateKey:",
  "signingPrivateKey:",
  "telegramInitData:",
  "failurePayload:",
  "serverMutation:",
] as const;

const FORBIDDEN_PUBLIC_SERVER_MARKERS = [
  "deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness",
  "contact-warning-native-diagnostic-sink-platform-adapter-scenario-harness",
  "native_contact_warning_diagnostic_sink_platform_adapter_scenario_harness",
] as const;

const REQUIRED_PROTOCOL_MARKERS = [
  "native_contact_warning_diagnostic_sink_platform_adapter_scenario_harness",
  "contact-warning native diagnostic sink platform adapter scenario",
  "deterministic adapter trace",
  "drop-without-export",
  "accepts only redacted diagnostic sink events",
  "no OS telemetry side effects",
  "no network telemetry adapter",
  "no crash-reporting adapter",
  "no file write adapter",
  "no server lifecycle mutation",
] as const;

const REQUIRED_SECURITY_MODEL_MARKERS = [
  "Native contact-warning diagnostic sink platform adapter scenario harnesses",
  "native_contact_warning_diagnostic_sink_platform_adapter_scenario_harness",
  "deterministic adapter trace",
  "drop-without-export",
  "redacted diagnostic sink events",
  "no OS telemetry side effects",
  "no network telemetry adapter",
  "no server lifecycle mutation",
] as const;

const PLATFORM_SCENARIO_SOURCE_FILES: Record<DeviceLifecycleContactWarningNativeActionPlatform, string> = {
  android: "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
  ios: "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
  desktop: "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
};

const PLATFORM_ADAPTER_HARNESS_SOURCE_FILES: Record<DeviceLifecycleContactWarningNativeActionPlatform, string> = {
  android: "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterHarness.mjs",
  ios: "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterHarness.mjs",
  desktop: "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterHarness.mjs",
};

const PLATFORM_SCENARIO_INTERFACES: Record<DeviceLifecycleContactWarningNativeActionPlatform, string> = {
  android: "AndroidContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness",
  ios: "IosContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness",
  desktop: "DesktopContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness",
};

const PLATFORM_BINDINGS: Readonly<Record<
  DeviceLifecycleContactWarningNativeActionPlatform,
  DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessBindings
>> = {
  android: {
    platformAdapterHarnessSourceFile: PLATFORM_ADAPTER_HARNESS_SOURCE_FILES.android,
    scenarioHarnessSourceFile: PLATFORM_SCENARIO_SOURCE_FILES.android,
    sharedScenarioHarnessRef:
      "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
    platformAdapterHarnessRef: PLATFORM_ADAPTER_HARNESS_SOURCE_FILES.android,
    platformScenarioAdapterInterface: PLATFORM_SCENARIO_INTERFACES.android,
    scenarioContractRef: "docs/PROTOCOL.md#contact-lifecycle-warnings",
  },
  ios: {
    platformAdapterHarnessSourceFile: PLATFORM_ADAPTER_HARNESS_SOURCE_FILES.ios,
    scenarioHarnessSourceFile: PLATFORM_SCENARIO_SOURCE_FILES.ios,
    sharedScenarioHarnessRef:
      "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
    platformAdapterHarnessRef: PLATFORM_ADAPTER_HARNESS_SOURCE_FILES.ios,
    platformScenarioAdapterInterface: PLATFORM_SCENARIO_INTERFACES.ios,
    scenarioContractRef: "docs/PROTOCOL.md#contact-lifecycle-warnings",
  },
  desktop: {
    platformAdapterHarnessSourceFile: PLATFORM_ADAPTER_HARNESS_SOURCE_FILES.desktop,
    scenarioHarnessSourceFile: PLATFORM_SCENARIO_SOURCE_FILES.desktop,
    sharedScenarioHarnessRef:
      "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
    platformAdapterHarnessRef: PLATFORM_ADAPTER_HARNESS_SOURCE_FILES.desktop,
    platformScenarioAdapterInterface: PLATFORM_SCENARIO_INTERFACES.desktop,
    scenarioContractRef: "docs/PROTOCOL.md#contact-lifecycle-warnings",
  },
};

function issue(
  component: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessComponent,
  status: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessIssueStatus,
  detail: string,
  extras: Partial<Omit<
    DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessIssue,
    "component" | "status" | "detail"
  >> = {},
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessIssue {
  return { component, status, detail, ...extras };
}

function isNativePlatform(value: string): value is DeviceLifecycleContactWarningNativeActionPlatform {
  return DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS.includes(
    value as DeviceLifecycleContactWarningNativeActionPlatform,
  );
}

function expectedPlatformAdapterHarness(
  platform: DeviceLifecycleContactWarningNativeActionPlatform,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessDeclaration {
  const declaration = createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessReferenceDeclarations()
    .find((candidate) => candidate.platform === platform);
  if (!declaration) {
    throw new Error(`missing contact-warning diagnostic sink platform adapter declaration: ${platform}`);
  }
  return declaration;
}

function platformDeclaration(
  platform: DeviceLifecycleContactWarningNativeActionPlatform,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessDeclaration {
  return {
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS_KIND,
    platform,
    harnessName: `phantom-${platform}-contact-warning-native-diagnostic-sink-platform-adapter-scenario-harness`,
    harnessMarker: "native_contact_warning_diagnostic_sink_platform_adapter_scenario_harness",
    dependsOnPlatformAdapterHarness:
      DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS_KIND,
    actionFixtureRef: DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF,
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    platformAdapterHarness: expectedPlatformAdapterHarness(platform),
    scenarioTrace: REQUIRED_SCENARIO_TRACE,
    deniedScenarioOutputs: DENIED_SCENARIO_OUTPUTS,
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: PLATFORM_BINDINGS[platform],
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

export function createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessReferenceDeclarations():
  DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessDeclaration[] {
  return DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS.map(platformDeclaration);
}

export function createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessFixtureSet():
  DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS_FIXTURE_KIND,
    required_dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_harness_ready",
    required_platforms: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS,
    required_platform_adapter_cases: REQUIRED_PLATFORM_ADAPTER_CASES,
    required_scenario_trace: REQUIRED_SCENARIO_TRACE,
    denied_scenario_outputs: DENIED_SCENARIO_OUTPUTS,
    required_source_files: REQUIRED_SOURCE_FILES,
    required_scenario_source_markers: REQUIRED_SCENARIO_SOURCE_MARKERS,
    forbidden_scenario_source_markers: FORBIDDEN_SCENARIO_SOURCE_MARKERS,
    forbidden_public_server_markers: FORBIDDEN_PUBLIC_SERVER_MARKERS,
    required_protocol_markers: REQUIRED_PROTOCOL_MARKERS,
    required_security_model_markers: REQUIRED_SECURITY_MODEL_MARKERS,
    negative_fixture_cases: [
      {
        name: "platform-adapter-harness-not-ready",
        expected_issue_statuses: ["native_diagnostic_sink_platform_adapter_harness_not_ready"],
      },
      {
        name: "missing-ios-scenario-harness",
        expected_issue_statuses: ["platform_missing"],
      },
      {
        name: "android-platform-adapter-harness-drift",
        expected_issue_statuses: ["platform_adapter_harness_mismatch"],
      },
      {
        name: "ios-scenario-trace-order-drift",
        expected_issue_statuses: ["scenario_trace_order_mismatch"],
      },
      {
        name: "desktop-os-telemetry-side-effect",
        expected_issue_statuses: ["scenario_trace_policy_mismatch"],
      },
      {
        name: "android-sensitive-field-allowed",
        expected_issue_statuses: ["scenario_trace_sensitive_field_present"],
      },
      {
        name: "missing-denied-scenario-output",
        expected_issue_statuses: ["denied_scenario_output_missing"],
      },
      {
        name: "missing-scenario-source-marker",
        expected_issue_statuses: ["scenario_source_marker_missing"],
      },
      {
        name: "forbidden-scenario-crash-client",
        expected_issue_statuses: ["scenario_source_forbidden_marker"],
      },
      {
        name: "public-server-marker-forbidden",
        expected_issue_statuses: ["public_server_marker_forbidden"],
      },
    ],
  };
}

function evaluateDependency(
  input: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessInput,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessIssue[],
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessEvaluation["dependency_status"] {
  const dependency = input.native_diagnostic_sink_platform_adapter_harness_evaluation;
  if (!dependency) {
    issues.push(issue(
      "native-diagnostic-sink-platform-adapter-harness",
      "native_diagnostic_sink_platform_adapter_harness_missing",
      "contact-warning diagnostic sink platform adapter scenario requires platform adapter evaluation",
    ));
    return "missing";
  }
  if (dependency.status !== "native_contact_warning_diagnostic_sink_platform_adapter_harness_ready") {
    issues.push(issue(
      "native-diagnostic-sink-platform-adapter-harness",
      "native_diagnostic_sink_platform_adapter_harness_not_ready",
      "contact-warning diagnostic sink platform adapter scenario requires ready platform adapter harness",
    ));
    return "not_ready";
  }
  return "native_contact_warning_diagnostic_sink_platform_adapter_harness_ready";
}

function scenarioTracePolicyIssues(
  actual: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioTraceStep,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessIssueStatus[] {
  const statuses = new Set<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessIssueStatus>();
  if (
    actual.adapterCall !== "accept_redacted_diagnostic_sink_event" ||
    actual.outcome !== "dropped_without_export" ||
    actual.localOnly !== true ||
    actual.dropWithoutExport !== true ||
    actual.platformOutput !== "none"
  ) {
    statuses.add("scenario_trace_policy_mismatch");
  }
  if (
    actual.networkTelemetry !== "forbidden" ||
    actual.osTelemetrySideEffects !== "forbidden" ||
    actual.crashReportingAdapter !== "forbidden" ||
    actual.persistentTelemetry !== "forbidden" ||
    actual.consoleOutput !== "forbidden" ||
    actual.fileOutput !== "forbidden" ||
    actual.clipboardExport !== "forbidden" ||
    actual.debugExport !== "forbidden"
  ) {
    statuses.add("scenario_trace_policy_mismatch");
  }
  if (
    !actual.noRawIdentifiers ||
    !actual.noFailurePayload ||
    !actual.noKeyMaterial ||
    !actual.noPrivateKeyMaterial ||
    !actual.noTelegramAuthArtifact ||
    !actual.noDeviceIdentifyingMetadata ||
    !actual.noOsTelemetryHandles
  ) {
    statuses.add("scenario_trace_redaction_missing");
  }
  if (!actual.noProductionMutation || !actual.noServerLifecycleMutation || !actual.noSilentTrustUpdate) {
    statuses.add("scenario_trace_policy_mismatch");
  }
  for (const field of FORBIDDEN_FIELDS) {
    if (actual.allowedFields.includes(field)) {
      statuses.add("scenario_trace_sensitive_field_present");
    }
    if (!actual.forbiddenFields.includes(field)) {
      statuses.add("scenario_trace_redaction_missing");
    }
  }
  return [...statuses];
}

function evaluateScenarioTrace(
  declaration: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessDeclaration,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessIssue[],
) {
  for (let index = 0; index < REQUIRED_SCENARIO_TRACE.length; index += 1) {
    const required = REQUIRED_SCENARIO_TRACE[index]!;
    const sameSlot = declaration.scenarioTrace[index];
    if (sameSlot && sameSlot.caseName !== required.caseName) {
      issues.push(issue(
        "native-diagnostic-sink-platform-adapter-scenario-harness",
        "scenario_trace_order_mismatch",
        "contact-warning diagnostic sink platform adapter scenario trace order drifted",
        { platform: declaration.platform, scenario: required.scenario, action: required.action },
      ));
    }
    const actual = declaration.scenarioTrace.find((candidate) => candidate.caseName === required.caseName);
    if (!actual) {
      issues.push(issue(
        "native-diagnostic-sink-platform-adapter-scenario-harness",
        "scenario_trace_missing",
        "contact-warning diagnostic sink platform adapter scenario trace step is missing",
        { platform: declaration.platform, scenario: required.scenario, action: required.action },
      ));
      continue;
    }
    if (JSON.stringify(actual) !== JSON.stringify(required)) {
      issues.push(issue(
        "native-diagnostic-sink-platform-adapter-scenario-harness",
        "scenario_trace_mismatch",
        "contact-warning diagnostic sink platform adapter scenario trace step drifted",
        { platform: declaration.platform, scenario: required.scenario, action: required.action },
      ));
    }
    for (const status of scenarioTracePolicyIssues(actual)) {
      issues.push(issue(
        "native-diagnostic-sink-platform-adapter-scenario-harness",
        status,
        "contact-warning diagnostic sink platform adapter scenario trace is unsafe",
        { platform: declaration.platform, scenario: actual.scenario, action: actual.action },
      ));
    }
  }
}

function evaluatePlatformDeclaration(
  declaration: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessDeclaration,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessIssue[],
) {
  if (declaration.v !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS_VERSION) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-scenario-harness", "scenario_harness_version_mismatch", "contact-warning diagnostic sink platform adapter scenario harness version mismatch", { platform: declaration.platform }));
  }
  if (declaration.kind !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS_KIND) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-scenario-harness", "scenario_harness_kind_mismatch", "contact-warning diagnostic sink platform adapter scenario harness kind mismatch", { platform: declaration.platform }));
  }
  if (declaration.harnessName !== `phantom-${declaration.platform}-contact-warning-native-diagnostic-sink-platform-adapter-scenario-harness`) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-scenario-harness", "scenario_harness_name_mismatch", "contact-warning diagnostic sink platform adapter scenario harness name mismatch", { platform: declaration.platform }));
  }
  if (declaration.dependsOnPlatformAdapterHarness !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS_KIND) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-scenario-harness", "dependency_mismatch", "contact-warning diagnostic sink platform adapter scenario must depend on platform adapter harness", { platform: declaration.platform }));
  }
  if (declaration.actionFixtureRef !== DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-scenario-harness", "action_fixture_ref_mismatch", "contact-warning diagnostic sink platform adapter scenario must reference action fixture", { platform: declaration.platform }));
  }
  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(issue("native-diagnostic-sink-platform-adapter-scenario-harness", "network_or_mutation_allowed", "contact-warning diagnostic sink platform adapter scenario must forbid network access and production mutation", { platform: declaration.platform }));
  }
  if (declaration.persistentStorageWrites !== "forbidden") {
    issues.push(issue("native-diagnostic-sink-platform-adapter-scenario-harness", "persistent_storage_write_allowed", "contact-warning diagnostic sink platform adapter scenario must forbid persistent storage writes", { platform: declaration.platform }));
  }

  if (isNativePlatform(String(declaration.platform))) {
    const platform = String(declaration.platform) as DeviceLifecycleContactWarningNativeActionPlatform;
    if (JSON.stringify(declaration.platformAdapterHarness) !== JSON.stringify(expectedPlatformAdapterHarness(platform))) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-scenario-harness", "platform_adapter_harness_mismatch", "contact-warning diagnostic sink platform adapter scenario must consume canonical platform adapter harness", { platform }));
    }
    for (const [key, value] of Object.entries(PLATFORM_BINDINGS[platform])) {
      if (declaration.bindings[key as keyof DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessBindings] !== value) {
        issues.push(issue("native-diagnostic-sink-platform-adapter-scenario-harness", "binding_missing", "contact-warning diagnostic sink platform adapter scenario binding drifted", { platform, ref: key }));
      }
    }
  }

  evaluateScenarioTrace(declaration, issues);

  for (const deniedOutput of DENIED_SCENARIO_OUTPUTS) {
    if (!declaration.deniedScenarioOutputs.includes(deniedOutput)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-scenario-harness", "denied_scenario_output_missing", "contact-warning diagnostic sink platform adapter scenario denied output is missing", { platform: declaration.platform, ref: deniedOutput }));
    }
  }

  for (const sourceFile of REQUIRED_SOURCE_FILES) {
    if (!declaration.sourceFiles.includes(sourceFile)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-scenario-harness", "source_file_missing", "contact-warning diagnostic sink platform adapter scenario source file ref is missing", { platform: declaration.platform, ref: sourceFile }));
    }
  }

  for (const [guard, value] of Object.entries(declaration.guards)) {
    if (value !== true) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-scenario-harness", "scenario_guard_missing", "contact-warning diagnostic sink platform adapter scenario guard is disabled", { platform: declaration.platform, ref: guard }));
    }
  }
}

function evaluatePlatforms(
  declarations: readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessDeclaration[],
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessIssue[],
) {
  const seen = new Set<string>();
  for (const declaration of declarations) {
    const platform = String(declaration.platform);
    if (!isNativePlatform(platform)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-scenario-harness", "unsupported_platform", "contact-warning diagnostic sink platform adapter scenario uses an unsupported platform", { platform }));
    } else if (seen.has(platform)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-scenario-harness", "duplicate_platform", "contact-warning diagnostic sink platform adapter scenario platform is duplicated", { platform }));
    } else {
      seen.add(platform);
    }
    evaluatePlatformDeclaration(declaration, issues);
  }

  for (const platform of DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS) {
    if (!seen.has(platform)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-scenario-harness", "platform_missing", "contact-warning diagnostic sink platform adapter scenario is missing a required platform", { platform }));
    }
  }
}

function requireSource(
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessIssue[],
  component: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessComponent,
  source: string | undefined,
): string | null {
  if (!source) {
    issues.push(issue(component, "source_missing", "contact-warning diagnostic sink platform adapter scenario source snapshot is missing"));
    return null;
  }
  return source;
}

function evaluateSources(
  sources: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessSourceSnapshot | undefined,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessIssue[],
) {
  const scenarioSources = requireSource(issues, "platform-adapter-scenario-source", sources?.scenario_harness_sources);
  if (scenarioSources) {
    for (const marker of REQUIRED_SCENARIO_SOURCE_MARKERS) {
      if (!scenarioSources.includes(marker)) {
        issues.push(issue("platform-adapter-scenario-source", "scenario_source_marker_missing", "contact-warning diagnostic sink platform adapter scenario source marker is missing", { ref: marker }));
      }
    }
    for (const marker of FORBIDDEN_SCENARIO_SOURCE_MARKERS) {
      if (scenarioSources.includes(marker)) {
        issues.push(issue("platform-adapter-scenario-source", "scenario_source_forbidden_marker", "contact-warning diagnostic sink platform adapter scenario source contains forbidden marker", { ref: marker }));
      }
    }
  }

  const serverSource = requireSource(issues, "current-public-server", sources?.current_public_server_source);
  if (serverSource) {
    for (const marker of FORBIDDEN_PUBLIC_SERVER_MARKERS) {
      if (serverSource.includes(marker)) {
        issues.push(issue("current-public-server", "public_server_marker_forbidden", "contact-warning diagnostic sink platform adapter scenario must remain unmounted from public server", { ref: marker }));
      }
    }
  }

  const protocolSource = requireSource(issues, "protocol-document", sources?.protocol_document_source);
  if (protocolSource) {
    for (const marker of REQUIRED_PROTOCOL_MARKERS) {
      if (!protocolSource.includes(marker)) {
        issues.push(issue("protocol-document", "protocol_marker_missing", "contact-warning diagnostic sink platform adapter scenario protocol marker is missing", { ref: marker }));
      }
    }
  }

  const securitySource = requireSource(issues, "security-model", sources?.security_model_source);
  if (securitySource) {
    for (const marker of REQUIRED_SECURITY_MODEL_MARKERS) {
      if (!securitySource.includes(marker)) {
        issues.push(issue("security-model", "security_model_marker_missing", "contact-warning diagnostic sink platform adapter scenario security marker is missing", { ref: marker }));
      }
    }
  }

  const verifySource = requireSource(issues, "verify-script", sources?.verify_script_source);
  if (verifySource && !verifySource.includes('["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-scenario-harness"]')) {
    issues.push(issue("verify-script", "verify_preflight_missing", "full verify must run contact-warning diagnostic sink platform adapter scenario harness preflight"));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources?.ci_workflow_source);
  if (ciSource) {
    if (!ciSource.includes("Run contact-warning native-diagnostic-sink-platform-adapter-scenario-harness preflight")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must expose contact-warning diagnostic sink platform adapter scenario as a named preflight"));
    }
    if (!ciSource.includes("npm run check:contact-warning-native-diagnostic-sink-platform-adapter-scenario-harness")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must run contact-warning diagnostic sink platform adapter scenario preflight"));
    }
  }

  const deploySource = requireSource(issues, "deploy-script", sources?.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must expose contact-warning diagnostic sink platform adapter scenario override"));
    }
    if (!deploySource.includes("npm run check:contact-warning-native-diagnostic-sink-platform-adapter-scenario-harness")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must run contact-warning diagnostic sink platform adapter scenario preflight"));
    }
  }
}

export function evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness(
  input: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessInput,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessEvaluation {
  const issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessIssue[] = [];
  const dependencyStatus = evaluateDependency(input, issues);

  evaluatePlatforms(input.scenarioHarnesses, issues);
  evaluateSources(input.sources, issues);

  if (issues.length === 0) {
    return {
      status: "native_contact_warning_diagnostic_sink_platform_adapter_scenario_harness_ready",
      dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_harness_ready",
      issues: [],
    };
  }

  return {
    status: "not_ready",
    dependency_status: dependencyStatus,
    issues,
  };
}
