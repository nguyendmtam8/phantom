import {
  DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF,
  DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS,
  type DeviceLifecycleContactWarningNativeActionKey,
  type DeviceLifecycleContactWarningNativeActionPlatform,
} from "./deviceLifecycleContactWarningNativeActionHarness.js";
import {
  DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_HARNESS_KIND,
  createDeviceLifecycleContactWarningNativeDiagnosticSinkFixtureSet,
  createDeviceLifecycleContactWarningNativeDiagnosticSinkHarnessReferenceDeclarations,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkCase,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkEvaluation,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkHarnessDeclaration,
} from "./deviceLifecycleContactWarningNativeDiagnosticSinkHarness.js";
import {
  type DeviceLifecycleContactWarningNativeUiScenario,
} from "./deviceLifecycleContactWarningNativeUiStateContract.js";

export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS_VERSION = 1;
export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS_KIND =
  "device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-harness";
export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS_FIXTURE_KIND =
  "device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-harness-fixtures";

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterCase {
  caseName: string;
  scenario: DeviceLifecycleContactWarningNativeUiScenario | string;
  action: DeviceLifecycleContactWarningNativeActionKey | string;
  sourceDiagnosticSinkCaseName: string;
  sourceTelemetryCaseName: string;
  sourceFailureCaseName: string;
  sinkEventName: string;
  adapterEventName: string;
  allowedFields: readonly string[];
  forbiddenFields: readonly string[];
  adapterMode: "deny_by_default_platform_adapter" | string;
  defaultAction: "drop_without_export" | string;
  platformOutput: "none" | "platform_api";
  networkTelemetry: "forbidden" | "allowed";
  osTelemetryAdapter: "forbidden" | "allowed";
  crashReportingAdapter: "forbidden" | "allowed";
  persistentTelemetry: "forbidden" | "allowed";
  consoleOutput: "forbidden" | "allowed";
  fileOutput: "forbidden" | "allowed";
  clipboardExport: "forbidden" | "allowed";
  debugExport: "forbidden" | "allowed";
  deterministicShape: boolean;
  redactedInputRequired: boolean;
  boundedValueLengths: boolean;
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

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessBindings {
  diagnosticSinkHarnessSourceFile: string;
  platformAdapterHarnessSourceFile: string;
  sharedPlatformAdapterHarnessRef: string;
  diagnosticSinkHarnessRef: string;
  platformAdapterInterface: string;
  platformAdapterContractRef: string;
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessGuards {
  diagnosticSinkHarnessRequired: boolean;
  denyByDefaultPlatformAdapter: boolean;
  acceptsOnlyRedactedDiagnosticSinkEvents: boolean;
  noNetworkTelemetryAdapter: boolean;
  noOsTelemetryAdapter: boolean;
  noCrashReportingAdapter: boolean;
  noPersistentTelemetryAdapter: boolean;
  noConsoleDumpAdapter: boolean;
  noFileWriteAdapter: boolean;
  noClipboardExportAdapter: boolean;
  noDebugExportAdapter: boolean;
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

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessDeclaration {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS_KIND | string;
  platform: DeviceLifecycleContactWarningNativeActionPlatform | string;
  harnessName: string;
  harnessMarker: "native_contact_warning_diagnostic_sink_platform_adapter_harness" | string;
  dependsOnDiagnosticSinkHarness:
    typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_HARNESS_KIND | string;
  actionFixtureRef: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF | string;
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  persistentStorageWrites: "forbidden" | "allowed";
  diagnosticSinkHarness: DeviceLifecycleContactWarningNativeDiagnosticSinkHarnessDeclaration;
  adapterCases: readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterCase[];
  deniedPlatformAdapterCategories: readonly string[];
  deniedPlatformBindings: readonly string[];
  sourceFiles: readonly string[];
  bindings: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessBindings;
  guards: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessGuards;
}

export type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessIssueStatus =
  | "native_diagnostic_sink_harness_missing"
  | "native_diagnostic_sink_harness_not_ready"
  | "platform_adapter_harness_version_mismatch"
  | "platform_adapter_harness_kind_mismatch"
  | "platform_adapter_harness_name_mismatch"
  | "dependency_mismatch"
  | "action_fixture_ref_mismatch"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "network_or_mutation_allowed"
  | "persistent_storage_write_allowed"
  | "diagnostic_sink_harness_mismatch"
  | "platform_adapter_case_missing"
  | "platform_adapter_case_order_mismatch"
  | "platform_adapter_case_mismatch"
  | "platform_adapter_policy_mismatch"
  | "platform_adapter_sensitive_field_present"
  | "platform_adapter_redaction_missing"
  | "platform_adapter_category_missing"
  | "platform_binding_missing"
  | "source_file_missing"
  | "binding_missing"
  | "platform_adapter_guard_missing"
  | "source_missing"
  | "platform_adapter_source_marker_missing"
  | "platform_adapter_source_forbidden_marker"
  | "public_server_marker_forbidden"
  | "protocol_marker_missing"
  | "security_model_marker_missing"
  | "verify_preflight_missing"
  | "ci_preflight_missing"
  | "deploy_preflight_missing";

export type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessComponent =
  | "native-diagnostic-sink-harness"
  | "native-diagnostic-sink-platform-adapter-harness"
  | "platform-adapter-source"
  | "current-public-server"
  | "protocol-document"
  | "security-model"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessIssue {
  component: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessComponent;
  status: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessIssueStatus;
  detail: string;
  platform?: DeviceLifecycleContactWarningNativeActionPlatform | string;
  scenario?: DeviceLifecycleContactWarningNativeUiScenario | string;
  action?: DeviceLifecycleContactWarningNativeActionKey | string;
  ref?: string;
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessSourceSnapshot {
  platform_adapter_sources?: string;
  current_public_server_source?: string;
  protocol_document_source?: string;
  security_model_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessInput {
  platformAdapterHarnesses:
    readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessDeclaration[];
  sources?: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessSourceSnapshot;
  native_diagnostic_sink_harness_evaluation?: DeviceLifecycleContactWarningNativeDiagnosticSinkEvaluation;
}

export type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessEvaluation =
  | {
      status: "native_contact_warning_diagnostic_sink_platform_adapter_harness_ready";
      dependency_status: "native_contact_warning_diagnostic_sink_harness_ready";
      issues: [];
    }
  | {
      status: "not_ready";
      dependency_status: "missing" | "not_ready" | "native_contact_warning_diagnostic_sink_harness_ready";
      issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessIssue[];
    };

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessNegativeCase {
  name: string;
  expected_issue_statuses:
    readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessIssueStatus[];
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessFixtureSet {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS_FIXTURE_KIND;
  required_dependency_status: "native_contact_warning_diagnostic_sink_harness_ready";
  required_platforms: readonly DeviceLifecycleContactWarningNativeActionPlatform[];
  required_diagnostic_sink_cases: readonly DeviceLifecycleContactWarningNativeDiagnosticSinkCase[];
  required_platform_adapter_cases:
    readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterCase[];
  denied_platform_adapter_categories: readonly string[];
  platform_denied_bindings: Readonly<Record<DeviceLifecycleContactWarningNativeActionPlatform, readonly string[]>>;
  required_source_files: readonly string[];
  required_platform_adapter_source_markers: readonly string[];
  forbidden_platform_adapter_source_markers: readonly string[];
  forbidden_public_server_markers: readonly string[];
  required_protocol_markers: readonly string[];
  required_security_model_markers: readonly string[];
  negative_fixture_cases: readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessNegativeCase[];
}

const DIAGNOSTIC_SINK_FIXTURE_SET = createDeviceLifecycleContactWarningNativeDiagnosticSinkFixtureSet();
const REQUIRED_DIAGNOSTIC_SINK_CASES = DIAGNOSTIC_SINK_FIXTURE_SET.required_diagnostic_sink_cases;
const FORBIDDEN_FIELDS = DIAGNOSTIC_SINK_FIXTURE_SET.denied_sink_fields;

function platformAdapterCase(
  source: DeviceLifecycleContactWarningNativeDiagnosticSinkCase,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterCase {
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

const REQUIRED_PLATFORM_ADAPTER_CASES = REQUIRED_DIAGNOSTIC_SINK_CASES.map(platformAdapterCase) as
  readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterCase[];

const DENIED_PLATFORM_ADAPTER_CATEGORIES = [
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
] as const;

const PLATFORM_DENIED_BINDINGS: Readonly<Record<DeviceLifecycleContactWarningNativeActionPlatform, readonly string[]>> = {
  android: [
    "android_network_analytics_binding",
    "android_crash_reporting_binding",
    "android_logcat_export_binding",
    "android_file_telemetry_binding",
    "android_clipboard_export_binding",
    "android_debug_export_binding",
    "android_background_upload_binding",
  ],
  ios: [
    "ios_network_analytics_binding",
    "ios_crash_reporting_binding",
    "ios_os_log_export_binding",
    "ios_file_telemetry_binding",
    "ios_clipboard_export_binding",
    "ios_debug_export_binding",
    "ios_background_upload_binding",
  ],
  desktop: [
    "desktop_network_analytics_binding",
    "desktop_crash_reporting_binding",
    "desktop_console_export_binding",
    "desktop_file_telemetry_binding",
    "desktop_clipboard_export_binding",
    "desktop_debug_export_binding",
    "desktop_background_upload_binding",
  ],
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
] as const;

const REQUIRED_PLATFORM_ADAPTER_SOURCE_MARKERS = [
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
] as const;

const FORBIDDEN_PLATFORM_ADAPTER_SOURCE_MARKERS = [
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
  "deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarness",
  "contact-warning-native-diagnostic-sink-platform-adapter-harness",
  "native_contact_warning_diagnostic_sink_platform_adapter_harness",
] as const;

const REQUIRED_PROTOCOL_MARKERS = [
  "native_contact_warning_diagnostic_sink_platform_adapter_harness",
  "contact-warning native diagnostic sink platform adapter",
  "deny-by-default platform adapter",
  "accepts only redacted diagnostic sink events",
  "no network telemetry adapter",
  "no OS telemetry adapter",
  "no crash-reporting adapter",
  "no persistent telemetry adapter",
  "no console dump adapter",
  "no file write adapter",
  "no clipboard export adapter",
  "no debug export adapter",
  "no server lifecycle mutation",
] as const;

const REQUIRED_SECURITY_MODEL_MARKERS = [
  "Native contact-warning diagnostic sink platform adapters",
  "native_contact_warning_diagnostic_sink_platform_adapter_harness",
  "deny-by-default platform adapter",
  "redacted diagnostic sink events",
  "no network telemetry adapter",
  "no OS telemetry adapter",
  "no crash-reporting adapter",
  "no persistent telemetry adapter",
  "no server lifecycle mutation",
] as const;

const PLATFORM_ADAPTER_SOURCE_FILES: Record<DeviceLifecycleContactWarningNativeActionPlatform, string> = {
  android: "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterHarness.mjs",
  ios: "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterHarness.mjs",
  desktop: "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterHarness.mjs",
};

const PLATFORM_DIAGNOSTIC_SINK_SOURCE_FILES: Record<DeviceLifecycleContactWarningNativeActionPlatform, string> = {
  android: "native/android/contact-warning/contactWarningNativeDiagnosticSinkHarness.mjs",
  ios: "native/ios/contact-warning/contactWarningNativeDiagnosticSinkHarness.mjs",
  desktop: "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkHarness.mjs",
};

const PLATFORM_ADAPTER_INTERFACES: Record<DeviceLifecycleContactWarningNativeActionPlatform, string> = {
  android: "AndroidContactWarningNativeDiagnosticSinkPlatformAdapter",
  ios: "IosContactWarningNativeDiagnosticSinkPlatformAdapter",
  desktop: "DesktopContactWarningNativeDiagnosticSinkPlatformAdapter",
};

const PLATFORM_BINDINGS: Readonly<Record<
  DeviceLifecycleContactWarningNativeActionPlatform,
  DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessBindings
>> = {
  android: {
    diagnosticSinkHarnessSourceFile: PLATFORM_DIAGNOSTIC_SINK_SOURCE_FILES.android,
    platformAdapterHarnessSourceFile: PLATFORM_ADAPTER_SOURCE_FILES.android,
    sharedPlatformAdapterHarnessRef:
      "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterHarness.mjs",
    diagnosticSinkHarnessRef: PLATFORM_DIAGNOSTIC_SINK_SOURCE_FILES.android,
    platformAdapterInterface: PLATFORM_ADAPTER_INTERFACES.android,
    platformAdapterContractRef: "docs/PROTOCOL.md#contact-lifecycle-warnings",
  },
  ios: {
    diagnosticSinkHarnessSourceFile: PLATFORM_DIAGNOSTIC_SINK_SOURCE_FILES.ios,
    platformAdapterHarnessSourceFile: PLATFORM_ADAPTER_SOURCE_FILES.ios,
    sharedPlatformAdapterHarnessRef:
      "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterHarness.mjs",
    diagnosticSinkHarnessRef: PLATFORM_DIAGNOSTIC_SINK_SOURCE_FILES.ios,
    platformAdapterInterface: PLATFORM_ADAPTER_INTERFACES.ios,
    platformAdapterContractRef: "docs/PROTOCOL.md#contact-lifecycle-warnings",
  },
  desktop: {
    diagnosticSinkHarnessSourceFile: PLATFORM_DIAGNOSTIC_SINK_SOURCE_FILES.desktop,
    platformAdapterHarnessSourceFile: PLATFORM_ADAPTER_SOURCE_FILES.desktop,
    sharedPlatformAdapterHarnessRef:
      "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterHarness.mjs",
    diagnosticSinkHarnessRef: PLATFORM_DIAGNOSTIC_SINK_SOURCE_FILES.desktop,
    platformAdapterInterface: PLATFORM_ADAPTER_INTERFACES.desktop,
    platformAdapterContractRef: "docs/PROTOCOL.md#contact-lifecycle-warnings",
  },
};

function issue(
  component: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessComponent,
  status: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessIssueStatus,
  detail: string,
  extras: Partial<Omit<
    DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessIssue,
    "component" | "status" | "detail"
  >> = {},
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessIssue {
  return { component, status, detail, ...extras };
}

function isNativePlatform(value: string): value is DeviceLifecycleContactWarningNativeActionPlatform {
  return DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS.includes(
    value as DeviceLifecycleContactWarningNativeActionPlatform,
  );
}

function expectedDiagnosticSinkHarness(
  platform: DeviceLifecycleContactWarningNativeActionPlatform,
): DeviceLifecycleContactWarningNativeDiagnosticSinkHarnessDeclaration {
  const declaration = createDeviceLifecycleContactWarningNativeDiagnosticSinkHarnessReferenceDeclarations()
    .find((candidate) => candidate.platform === platform);
  if (!declaration) {
    throw new Error(`missing contact-warning diagnostic sink declaration: ${platform}`);
  }
  return declaration;
}

function platformDeclaration(
  platform: DeviceLifecycleContactWarningNativeActionPlatform,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessDeclaration {
  return {
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS_KIND,
    platform,
    harnessName: `phantom-${platform}-contact-warning-native-diagnostic-sink-platform-adapter-harness`,
    harnessMarker: "native_contact_warning_diagnostic_sink_platform_adapter_harness",
    dependsOnDiagnosticSinkHarness: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_HARNESS_KIND,
    actionFixtureRef: DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF,
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    diagnosticSinkHarness: expectedDiagnosticSinkHarness(platform),
    adapterCases: REQUIRED_PLATFORM_ADAPTER_CASES,
    deniedPlatformAdapterCategories: DENIED_PLATFORM_ADAPTER_CATEGORIES,
    deniedPlatformBindings: PLATFORM_DENIED_BINDINGS[platform],
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: PLATFORM_BINDINGS[platform],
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

export function createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessReferenceDeclarations():
  DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessDeclaration[] {
  return DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS.map(platformDeclaration);
}

export function createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessFixtureSet():
  DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS_FIXTURE_KIND,
    required_dependency_status: "native_contact_warning_diagnostic_sink_harness_ready",
    required_platforms: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS,
    required_diagnostic_sink_cases: REQUIRED_DIAGNOSTIC_SINK_CASES,
    required_platform_adapter_cases: REQUIRED_PLATFORM_ADAPTER_CASES,
    denied_platform_adapter_categories: DENIED_PLATFORM_ADAPTER_CATEGORIES,
    platform_denied_bindings: PLATFORM_DENIED_BINDINGS,
    required_source_files: REQUIRED_SOURCE_FILES,
    required_platform_adapter_source_markers: REQUIRED_PLATFORM_ADAPTER_SOURCE_MARKERS,
    forbidden_platform_adapter_source_markers: FORBIDDEN_PLATFORM_ADAPTER_SOURCE_MARKERS,
    forbidden_public_server_markers: FORBIDDEN_PUBLIC_SERVER_MARKERS,
    required_protocol_markers: REQUIRED_PROTOCOL_MARKERS,
    required_security_model_markers: REQUIRED_SECURITY_MODEL_MARKERS,
    negative_fixture_cases: [
      {
        name: "diagnostic-sink-harness-not-ready",
        expected_issue_statuses: ["native_diagnostic_sink_harness_not_ready"],
      },
      {
        name: "missing-desktop-platform-adapter-harness",
        expected_issue_statuses: ["platform_missing"],
      },
      {
        name: "android-platform-adapter-case-order-drift",
        expected_issue_statuses: ["platform_adapter_case_order_mismatch"],
      },
      {
        name: "ios-platform-adapter-network-enabled",
        expected_issue_statuses: ["platform_adapter_policy_mismatch"],
      },
      {
        name: "desktop-crash-adapter-allowed",
        expected_issue_statuses: ["platform_adapter_policy_mismatch"],
      },
      {
        name: "android-sensitive-field-allowed",
        expected_issue_statuses: ["platform_adapter_sensitive_field_present"],
      },
      {
        name: "missing-platform-adapter-source-marker",
        expected_issue_statuses: ["platform_adapter_source_marker_missing"],
      },
      {
        name: "forbidden-platform-adapter-source-debug-export",
        expected_issue_statuses: ["platform_adapter_source_forbidden_marker"],
      },
      {
        name: "public-server-marker-forbidden",
        expected_issue_statuses: ["public_server_marker_forbidden"],
      },
    ],
  };
}

function evaluateDependency(
  input: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessInput,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessIssue[],
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessEvaluation["dependency_status"] {
  const dependency = input.native_diagnostic_sink_harness_evaluation;
  if (!dependency) {
    issues.push(issue(
      "native-diagnostic-sink-harness",
      "native_diagnostic_sink_harness_missing",
      "contact-warning native diagnostic sink platform adapter requires diagnostic sink evaluation",
    ));
    return "missing";
  }
  if (dependency.status !== "native_contact_warning_diagnostic_sink_harness_ready") {
    issues.push(issue(
      "native-diagnostic-sink-harness",
      "native_diagnostic_sink_harness_not_ready",
      "contact-warning native diagnostic sink platform adapter requires ready diagnostic sink harness",
    ));
    return "not_ready";
  }
  return "native_contact_warning_diagnostic_sink_harness_ready";
}

function platformAdapterPolicyIssues(
  actual: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterCase,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessIssueStatus[] {
  const statuses = new Set<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessIssueStatus>();
  if (
    actual.adapterMode !== "deny_by_default_platform_adapter" ||
    actual.defaultAction !== "drop_without_export" ||
    actual.platformOutput !== "none"
  ) {
    statuses.add("platform_adapter_policy_mismatch");
  }
  if (
    actual.networkTelemetry !== "forbidden" ||
    actual.osTelemetryAdapter !== "forbidden" ||
    actual.crashReportingAdapter !== "forbidden" ||
    actual.persistentTelemetry !== "forbidden" ||
    actual.consoleOutput !== "forbidden" ||
    actual.fileOutput !== "forbidden" ||
    actual.clipboardExport !== "forbidden" ||
    actual.debugExport !== "forbidden"
  ) {
    statuses.add("platform_adapter_policy_mismatch");
  }
  if (!actual.deterministicShape || !actual.redactedInputRequired || !actual.boundedValueLengths) {
    statuses.add("platform_adapter_policy_mismatch");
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
    statuses.add("platform_adapter_redaction_missing");
  }
  if (!actual.noProductionMutation || !actual.noServerLifecycleMutation || !actual.noSilentTrustUpdate) {
    statuses.add("platform_adapter_policy_mismatch");
  }
  for (const field of FORBIDDEN_FIELDS) {
    if (actual.allowedFields.includes(field)) {
      statuses.add("platform_adapter_sensitive_field_present");
    }
    if (!actual.forbiddenFields.includes(field)) {
      statuses.add("platform_adapter_redaction_missing");
    }
  }
  return [...statuses];
}

function evaluateAdapterCases(
  declaration: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessDeclaration,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessIssue[],
) {
  for (let index = 0; index < REQUIRED_PLATFORM_ADAPTER_CASES.length; index += 1) {
    const required = REQUIRED_PLATFORM_ADAPTER_CASES[index]!;
    const sameSlot = declaration.adapterCases[index];
    if (sameSlot && sameSlot.caseName !== required.caseName) {
      issues.push(issue(
        "native-diagnostic-sink-platform-adapter-harness",
        "platform_adapter_case_order_mismatch",
        "contact-warning diagnostic sink platform adapter case order drifted",
        { platform: declaration.platform, scenario: required.scenario, action: required.action },
      ));
    }
    const actual = declaration.adapterCases.find((candidate) => candidate.caseName === required.caseName);
    if (!actual) {
      issues.push(issue(
        "native-diagnostic-sink-platform-adapter-harness",
        "platform_adapter_case_missing",
        "contact-warning diagnostic sink platform adapter case is missing",
        { platform: declaration.platform, scenario: required.scenario, action: required.action },
      ));
      continue;
    }
    if (JSON.stringify(actual) !== JSON.stringify(required)) {
      issues.push(issue(
        "native-diagnostic-sink-platform-adapter-harness",
        "platform_adapter_case_mismatch",
        "contact-warning diagnostic sink platform adapter case drifted",
        { platform: declaration.platform, scenario: required.scenario, action: required.action },
      ));
    }
    for (const status of platformAdapterPolicyIssues(actual)) {
      issues.push(issue(
        "native-diagnostic-sink-platform-adapter-harness",
        status,
        "contact-warning diagnostic sink platform adapter policy is unsafe",
        { platform: declaration.platform, scenario: actual.scenario, action: actual.action },
      ));
    }
  }
}

function evaluatePlatformDeclaration(
  declaration: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessDeclaration,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessIssue[],
) {
  if (declaration.v !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS_VERSION) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-harness", "platform_adapter_harness_version_mismatch", "contact-warning diagnostic sink platform adapter harness version mismatch", { platform: declaration.platform }));
  }
  if (declaration.kind !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS_KIND) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-harness", "platform_adapter_harness_kind_mismatch", "contact-warning diagnostic sink platform adapter harness kind mismatch", { platform: declaration.platform }));
  }
  if (declaration.harnessName !== `phantom-${declaration.platform}-contact-warning-native-diagnostic-sink-platform-adapter-harness`) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-harness", "platform_adapter_harness_name_mismatch", "contact-warning diagnostic sink platform adapter harness name mismatch", { platform: declaration.platform }));
  }
  if (declaration.dependsOnDiagnosticSinkHarness !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_HARNESS_KIND) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-harness", "dependency_mismatch", "contact-warning diagnostic sink platform adapter must depend on diagnostic sink harness", { platform: declaration.platform }));
  }
  if (declaration.actionFixtureRef !== DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-harness", "action_fixture_ref_mismatch", "contact-warning diagnostic sink platform adapter must reference action fixture", { platform: declaration.platform }));
  }
  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(issue("native-diagnostic-sink-platform-adapter-harness", "network_or_mutation_allowed", "contact-warning diagnostic sink platform adapter must forbid network access and production mutation", { platform: declaration.platform }));
  }
  if (declaration.persistentStorageWrites !== "forbidden") {
    issues.push(issue("native-diagnostic-sink-platform-adapter-harness", "persistent_storage_write_allowed", "contact-warning diagnostic sink platform adapter must forbid persistent storage writes", { platform: declaration.platform }));
  }

  if (isNativePlatform(String(declaration.platform))) {
    const platform = String(declaration.platform) as DeviceLifecycleContactWarningNativeActionPlatform;
    if (JSON.stringify(declaration.diagnosticSinkHarness) !== JSON.stringify(expectedDiagnosticSinkHarness(platform))) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-harness", "diagnostic_sink_harness_mismatch", "contact-warning diagnostic sink platform adapter must consume canonical diagnostic sink harness", { platform }));
    }
    for (const binding of PLATFORM_DENIED_BINDINGS[platform]) {
      if (!declaration.deniedPlatformBindings.includes(binding)) {
        issues.push(issue("native-diagnostic-sink-platform-adapter-harness", "platform_binding_missing", "contact-warning diagnostic sink platform adapter denied binding is missing", { platform, ref: binding }));
      }
    }
    for (const [key, value] of Object.entries(PLATFORM_BINDINGS[platform])) {
      if (declaration.bindings[key as keyof DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessBindings] !== value) {
        issues.push(issue("native-diagnostic-sink-platform-adapter-harness", "binding_missing", "contact-warning diagnostic sink platform adapter binding drifted", { platform, ref: key }));
      }
    }
  }

  evaluateAdapterCases(declaration, issues);

  for (const category of DENIED_PLATFORM_ADAPTER_CATEGORIES) {
    if (!declaration.deniedPlatformAdapterCategories.includes(category)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-harness", "platform_adapter_category_missing", "contact-warning diagnostic sink platform adapter denied category is missing", { platform: declaration.platform, ref: category }));
    }
  }

  for (const sourceFile of REQUIRED_SOURCE_FILES) {
    if (!declaration.sourceFiles.includes(sourceFile)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-harness", "source_file_missing", "contact-warning diagnostic sink platform adapter source file ref is missing", { platform: declaration.platform, ref: sourceFile }));
    }
  }

  for (const [guard, value] of Object.entries(declaration.guards)) {
    if (value !== true) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-harness", "platform_adapter_guard_missing", "contact-warning diagnostic sink platform adapter guard is disabled", { platform: declaration.platform, ref: guard }));
    }
  }
}

function evaluatePlatforms(
  declarations: readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessDeclaration[],
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessIssue[],
) {
  const seen = new Set<string>();
  for (const declaration of declarations) {
    const platform = String(declaration.platform);
    if (!isNativePlatform(platform)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-harness", "unsupported_platform", "contact-warning diagnostic sink platform adapter uses an unsupported platform", { platform }));
    } else if (seen.has(platform)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-harness", "duplicate_platform", "contact-warning diagnostic sink platform adapter platform is duplicated", { platform }));
    } else {
      seen.add(platform);
    }
    evaluatePlatformDeclaration(declaration, issues);
  }

  for (const platform of DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS) {
    if (!seen.has(platform)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-harness", "platform_missing", "contact-warning diagnostic sink platform adapter is missing a required platform", { platform }));
    }
  }
}

function requireSource(
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessIssue[],
  component: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessComponent,
  source: string | undefined,
): string | null {
  if (!source) {
    issues.push(issue(component, "source_missing", "contact-warning diagnostic sink platform adapter source snapshot is missing"));
    return null;
  }
  return source;
}

function evaluateSources(
  sources: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessSourceSnapshot | undefined,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessIssue[],
) {
  const platformSources = requireSource(issues, "platform-adapter-source", sources?.platform_adapter_sources);
  if (platformSources) {
    for (const marker of REQUIRED_PLATFORM_ADAPTER_SOURCE_MARKERS) {
      if (!platformSources.includes(marker)) {
        issues.push(issue("platform-adapter-source", "platform_adapter_source_marker_missing", "contact-warning diagnostic sink platform adapter source marker is missing", { ref: marker }));
      }
    }
    for (const marker of FORBIDDEN_PLATFORM_ADAPTER_SOURCE_MARKERS) {
      if (platformSources.includes(marker)) {
        issues.push(issue("platform-adapter-source", "platform_adapter_source_forbidden_marker", "contact-warning diagnostic sink platform adapter source contains forbidden marker", { ref: marker }));
      }
    }
  }

  const serverSource = requireSource(issues, "current-public-server", sources?.current_public_server_source);
  if (serverSource) {
    for (const marker of FORBIDDEN_PUBLIC_SERVER_MARKERS) {
      if (serverSource.includes(marker)) {
        issues.push(issue("current-public-server", "public_server_marker_forbidden", "contact-warning diagnostic sink platform adapter must remain unmounted from public server", { ref: marker }));
      }
    }
  }

  const protocolSource = requireSource(issues, "protocol-document", sources?.protocol_document_source);
  if (protocolSource) {
    for (const marker of REQUIRED_PROTOCOL_MARKERS) {
      if (!protocolSource.includes(marker)) {
        issues.push(issue("protocol-document", "protocol_marker_missing", "contact-warning diagnostic sink platform adapter protocol marker is missing", { ref: marker }));
      }
    }
  }

  const securitySource = requireSource(issues, "security-model", sources?.security_model_source);
  if (securitySource) {
    for (const marker of REQUIRED_SECURITY_MODEL_MARKERS) {
      if (!securitySource.includes(marker)) {
        issues.push(issue("security-model", "security_model_marker_missing", "contact-warning diagnostic sink platform adapter security marker is missing", { ref: marker }));
      }
    }
  }

  const verifySource = requireSource(issues, "verify-script", sources?.verify_script_source);
  if (verifySource && !verifySource.includes('["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-harness"]')) {
    issues.push(issue("verify-script", "verify_preflight_missing", "full verify must run contact-warning diagnostic sink platform adapter harness preflight"));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources?.ci_workflow_source);
  if (ciSource) {
    if (!ciSource.includes("Run contact-warning native-diagnostic-sink-platform-adapter-harness preflight")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must expose contact-warning diagnostic sink platform adapter as a named preflight"));
    }
    if (!ciSource.includes("npm run check:contact-warning-native-diagnostic-sink-platform-adapter-harness")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must run contact-warning diagnostic sink platform adapter preflight"));
    }
  }

  const deploySource = requireSource(issues, "deploy-script", sources?.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must expose contact-warning diagnostic sink platform adapter override"));
    }
    if (!deploySource.includes("npm run check:contact-warning-native-diagnostic-sink-platform-adapter-harness")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must run contact-warning diagnostic sink platform adapter preflight"));
    }
  }
}

export function evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarness(
  input: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessInput,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessEvaluation {
  const issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessIssue[] = [];
  const dependencyStatus = evaluateDependency(input, issues);

  evaluatePlatforms(input.platformAdapterHarnesses, issues);
  evaluateSources(input.sources, issues);

  if (issues.length === 0) {
    return {
      status: "native_contact_warning_diagnostic_sink_platform_adapter_harness_ready",
      dependency_status: "native_contact_warning_diagnostic_sink_harness_ready",
      issues: [],
    };
  }

  return {
    status: "not_ready",
    dependency_status: dependencyStatus,
    issues,
  };
}
