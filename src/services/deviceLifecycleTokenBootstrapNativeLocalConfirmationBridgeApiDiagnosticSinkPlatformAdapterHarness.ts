import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsReferenceDeclarations,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkCase,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsEvaluation,
} from "./deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubs.js";
import {
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
  type DeviceLifecycleTokenBootstrapNativePlatform,
} from "./deviceLifecycleTokenBootstrapNativeClientContract.js";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS_VERSION = 1;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-harness";
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS_FIXTURE_SET_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-harness-fixtures";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterCase {
  caseIndex: number;
  caseName: string;
  sourceDiagnosticSinkCaseIndex: number;
  sinkEventName: string;
  adapterEventName: string;
  allowedFields: readonly string[];
  forbiddenFields: readonly string[];
  adapterMode: "deny_by_default_platform_adapter" | string;
  defaultAction: "drop_without_export" | string;
  platformOutput: "none" | "platform_api";
  networkTelemetry: "forbidden" | "allowed";
  crashReportingAdapter: "forbidden" | "allowed";
  persistentTelemetry: "forbidden" | "allowed";
  consoleOutput: "forbidden" | "allowed";
  fileOutput: "forbidden" | "allowed";
  clipboardExport: "forbidden" | "allowed";
  debugExport: "forbidden" | "allowed";
  deterministicShape: boolean;
  redactedInputRequired: boolean;
  boundedValueLengths: boolean;
  noChallengeSecret: boolean;
  noTokenMaterial: boolean;
  noPrivateKeyReference: boolean;
  noTelegramAuthArtifact: boolean;
  noDeviceIdentifyingMetadata: boolean;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessBindings {
  diagnosticSinkStubsSourceFile: string;
  platformAdapterHarnessSourceFile: string;
  sharedPlatformAdapterHarnessRef: string;
  diagnosticSinkStubsRef: string;
  platformAdapterInterface: string;
  platformAdapterContractRef: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessGuards {
  diagnosticSinkStubsRequired: boolean;
  denyByDefaultPlatformAdapter: boolean;
  acceptsOnlyRedactedDiagnosticSinkEvents: boolean;
  noNetworkTelemetryAdapter: boolean;
  noCrashReportingAdapter: boolean;
  noPersistentTelemetryAdapter: boolean;
  noConsoleDumpAdapter: boolean;
  noFileWriteAdapter: boolean;
  noClipboardExportAdapter: boolean;
  noDebugExportAdapter: boolean;
  challengeSecretRedacted: boolean;
  tokenMaterialRedacted: boolean;
  privateKeyReferenceRedacted: boolean;
  telegramAuthRedacted: boolean;
  deviceIdentifyingMetadataRedacted: boolean;
  noProductionMutation: boolean;
  noPublicTokenIssuance: boolean;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessDeclaration {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS_KIND | string;
  platform: DeviceLifecycleTokenBootstrapNativePlatform | string;
  harnessName: string;
  harnessMarker: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_harness" | string;
  currentServerState: "challenge_submit_public/disabled" | string;
  publicTokenIssuance: "disabled" | "enabled";
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  persistentStorageWrites: "forbidden" | "allowed";
  diagnosticSinkStubs: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsDeclaration;
  adapterCases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterCase[];
  deniedPlatformAdapterCategories: readonly string[];
  deniedPlatformBindings: readonly string[];
  sourceFiles: readonly string[];
  bindings: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessBindings;
  guards: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessGuards;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessIssueStatus =
  | "platform_adapter_harness_version_mismatch"
  | "platform_adapter_harness_kind_mismatch"
  | "platform_adapter_harness_name_mismatch"
  | "invalid_current_state"
  | "public_issuance_enabled"
  | "network_or_mutation_allowed"
  | "persistent_storage_write_allowed"
  | "native_local_confirmation_bridge_api_diagnostic_sink_stubs_missing"
  | "native_local_confirmation_bridge_api_diagnostic_sink_stubs_not_ready"
  | "diagnostic_sink_stubs_mismatch"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "platform_adapter_case_missing"
  | "platform_adapter_case_order_mismatch"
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
  | "current_public_issuance_marker_forbidden"
  | "contract_marker_missing"
  | "operations_marker_missing"
  | "verify_preflight_missing"
  | "ci_preflight_missing"
  | "deploy_preflight_missing";

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessComponent =
  | "bridge-api-diagnostic-sink-platform-adapter-harness"
  | "native-local-confirmation-bridge-api-diagnostic-sink-stubs"
  | "platform-diagnostic-sink-adapter-harness"
  | "platform-adapter-source"
  | "current-public-server"
  | "contract-document"
  | "operations-runbook"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessIssue {
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessComponent;
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessIssueStatus;
  detail: string;
  platform?: DeviceLifecycleTokenBootstrapNativePlatform | string;
  ref?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessSourceSnapshot {
  current_public_server_source?: string;
  platform_adapter_sources?: string;
  contract_document_source?: string;
  operations_runbook_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessInput {
  platformAdapterHarnesses: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessDeclaration[];
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessSourceSnapshot;
  native_local_confirmation_bridge_api_diagnostic_sink_stubs_evaluation?:
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsEvaluation;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessEvaluation =
  | {
      status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_harness_ready";
      current_public_mount_state: "challenge_submit_public";
      current_issuance_mode: "disabled";
      target_future_issuance_mode: "enabled";
      issues: [];
    }
  | {
      status: "not_ready";
      current_public_mount_state: "challenge_submit_public";
      current_issuance_mode: "disabled";
      target_future_issuance_mode: "enabled";
      issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessIssue[];
    };

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessNegativeCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessIssueStatus[];
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessFixtureSet {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS_FIXTURE_SET_KIND;
  required_native_local_confirmation_bridge_api_diagnostic_sink_stubs_status:
    "native_local_confirmation_bridge_api_diagnostic_sink_stubs_ready";
  required_platforms: readonly DeviceLifecycleTokenBootstrapNativePlatform[];
  required_diagnostic_sink_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkCase[];
  required_platform_adapter_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterCase[];
  denied_platform_adapter_categories: readonly string[];
  platform_denied_bindings: Record<DeviceLifecycleTokenBootstrapNativePlatform, readonly string[]>;
  required_source_files: readonly string[];
  required_platform_adapter_source_markers: readonly string[];
  forbidden_platform_adapter_source_markers: readonly string[];
  forbidden_current_public_markers: readonly string[];
  required_contract_markers: readonly string[];
  required_operations_markers: readonly string[];
  negative_fixture_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessNegativeCase[];
}

const DIAGNOSTIC_SINK_FIXTURE_SET = createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsFixtureSet();
const REQUIRED_DIAGNOSTIC_SINK_CASES = DIAGNOSTIC_SINK_FIXTURE_SET.required_diagnostic_sink_cases;
const FORBIDDEN_FIELDS = REQUIRED_DIAGNOSTIC_SINK_CASES[0]?.forbiddenFields ?? [];

function platformAdapterCase(
  source: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkCase,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterCase {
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

const REQUIRED_PLATFORM_ADAPTER_CASES = REQUIRED_DIAGNOSTIC_SINK_CASES.map(platformAdapterCase) as
  readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterCase[];

const DENIED_PLATFORM_ADAPTER_CATEGORIES = [
  "network_telemetry_adapter",
  "crash_reporting_adapter",
  "persistent_telemetry_adapter",
  "console_dump_adapter",
  "file_write_adapter",
  "clipboard_export_adapter",
  "debug_export_adapter",
  "background_upload_adapter",
] as const;

const PLATFORM_DENIED_BINDINGS: Record<DeviceLifecycleTokenBootstrapNativePlatform, readonly string[]> = {
  android: [
    "android_network_analytics_binding",
    "android_crash_reporting_binding",
    "android_logcat_export_binding",
    "android_file_telemetry_binding",
    "android_clipboard_export_binding",
    "android_debug_export_binding",
  ],
  ios: [
    "ios_network_analytics_binding",
    "ios_crash_reporting_binding",
    "ios_os_log_export_binding",
    "ios_file_telemetry_binding",
    "ios_clipboard_export_binding",
    "ios_debug_export_binding",
  ],
  desktop: [
    "desktop_network_analytics_binding",
    "desktop_crash_reporting_binding",
    "desktop_console_export_binding",
    "desktop_file_telemetry_binding",
    "desktop_clipboard_export_binding",
    "desktop_debug_export_binding",
  ],
};

const REQUIRED_SOURCE_FILES = [
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.mjs",
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkStubs.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkStubs.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkStubs.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkStubs.mjs",
] as const;

const REQUIRED_PLATFORM_ADAPTER_SOURCE_MARKERS = [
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
  "challengeSecret:",
  "lifecycleAuthToken:",
  "signingPrivateKey:",
  "telegramInitData:",
  "deviceId:",
] as const;

const FORBIDDEN_CURRENT_PUBLIC_MARKERS = [
  "deviceLifecycleTokenBootstrapRuntimeWiring",
  "createDeviceLifecycleTokenBootstrapRuntimeRouter",
  "createDeviceLifecycleTokenBootstrapRuntimeRouteDependencies",
  "executeDeviceLifecycleTokenBootstrapChallengeApiRequestWithRuntimeServices",
  "executeDeviceLifecycleTokenBootstrapSubmitApiRequestWithRuntimeServices",
  "executeDeviceLifecycleTokenBootstrapTransactionForUser",
  "issueRuntimeDeviceLifecycleTokenBootstrapChallenge",
  "issueDeviceLifecycleAppAuthToken",
] as const;

const REQUIRED_CONTRACT_MARKERS = [
  "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_harness",
  "typed native bridge API diagnostic sink platform adapter harness",
  "checked diagnostic sink stubs",
  "challenge_submit_public/disabled",
  "deny-by-default platform adapter",
  "accepts only redacted diagnostic sink events",
  "no network telemetry adapter",
  "no crash-reporting adapter",
  "no persistent telemetry adapter",
  "no console dump adapter",
  "no file write adapter",
  "no debug export adapter",
  "no public token issuance",
] as const;

const REQUIRED_OPERATIONS_MARKERS = [
  "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_harness",
  "npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-harness",
  "CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS=0",
  "typed native bridge API diagnostic sink platform adapter harness",
  "challenge_submit_public/disabled",
] as const;

const PLATFORM_BINDINGS: Record<DeviceLifecycleTokenBootstrapNativePlatform, DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessBindings> = {
  android: {
    diagnosticSinkStubsSourceFile: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkStubs.mjs",
    platformAdapterHarnessSourceFile: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.mjs",
    sharedPlatformAdapterHarnessRef: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.mjs",
    diagnosticSinkStubsRef: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkStubs.mjs",
    platformAdapterInterface: "AndroidNativeLocalConfirmationDiagnosticSinkPlatformAdapter",
    platformAdapterContractRef: "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS.md#platform-adapter-cases",
  },
  ios: {
    diagnosticSinkStubsSourceFile: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkStubs.mjs",
    platformAdapterHarnessSourceFile: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.mjs",
    sharedPlatformAdapterHarnessRef: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.mjs",
    diagnosticSinkStubsRef: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkStubs.mjs",
    platformAdapterInterface: "IosNativeLocalConfirmationDiagnosticSinkPlatformAdapter",
    platformAdapterContractRef: "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS.md#platform-adapter-cases",
  },
  desktop: {
    diagnosticSinkStubsSourceFile: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkStubs.mjs",
    platformAdapterHarnessSourceFile: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.mjs",
    sharedPlatformAdapterHarnessRef: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.mjs",
    diagnosticSinkStubsRef: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkStubs.mjs",
    platformAdapterInterface: "DesktopNativeLocalConfirmationDiagnosticSinkPlatformAdapter",
    platformAdapterContractRef: "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS.md#platform-adapter-cases",
  },
};

function expectedDiagnosticSinkStubs(platform: DeviceLifecycleTokenBootstrapNativePlatform) {
  return createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsReferenceDeclarations()
    .find((declaration) => declaration.platform === platform)!;
}

function isNativePlatform(platform: string): platform is DeviceLifecycleTokenBootstrapNativePlatform {
  return (DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS as readonly string[]).includes(platform);
}

function issue(
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessComponent,
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessIssueStatus,
  detail: string,
  extra: Pick<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessIssue, "platform" | "ref"> = {},
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessIssue {
  return { component, status, detail, ...extra };
}

function requireSource(
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessIssue[],
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessComponent,
  source: string | undefined,
): string | null {
  if (!source) {
    issues.push(issue(component, "source_missing", `${component} source snapshot is required`));
    return null;
  }
  return source;
}

function evaluateDependency(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessInput,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessIssue[],
) {
  const dependency = input.native_local_confirmation_bridge_api_diagnostic_sink_stubs_evaluation;
  if (!dependency) {
    issues.push(issue(
      "native-local-confirmation-bridge-api-diagnostic-sink-stubs",
      "native_local_confirmation_bridge_api_diagnostic_sink_stubs_missing",
      "native bridge API diagnostic sink platform adapter harness requires diagnostic sink stubs evaluation",
    ));
    return;
  }
  if (dependency.status !== "native_local_confirmation_bridge_api_diagnostic_sink_stubs_ready") {
    issues.push(issue(
      "native-local-confirmation-bridge-api-diagnostic-sink-stubs",
      "native_local_confirmation_bridge_api_diagnostic_sink_stubs_not_ready",
      "native bridge API diagnostic sink platform adapter harness requires ready diagnostic sink stubs",
    ));
  }
}

function evaluateAdapterCases(
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessIssue[],
) {
  if (declaration.adapterCases.length !== REQUIRED_PLATFORM_ADAPTER_CASES.length) {
    issues.push(issue("platform-diagnostic-sink-adapter-harness", "platform_adapter_case_missing", "native bridge API diagnostic sink platform adapter harness must preserve all adapter cases", {
      platform: declaration.platform,
    }));
  }

  for (let index = 0; index < REQUIRED_PLATFORM_ADAPTER_CASES.length; index += 1) {
    const actual = declaration.adapterCases[index];
    const expected = REQUIRED_PLATFORM_ADAPTER_CASES[index];
    if (!actual) {
      continue;
    }
    if (
      actual.caseIndex !== expected.caseIndex ||
      actual.caseName !== expected.caseName ||
      actual.sourceDiagnosticSinkCaseIndex !== expected.sourceDiagnosticSinkCaseIndex ||
      actual.sinkEventName !== expected.sinkEventName ||
      actual.adapterEventName !== expected.adapterEventName
    ) {
      issues.push(issue("platform-diagnostic-sink-adapter-harness", "platform_adapter_case_order_mismatch", "native bridge API diagnostic sink platform adapter cases must preserve sink order and event names", {
        platform: declaration.platform,
        ref: `${actual.caseIndex}:${actual.caseName}`,
      }));
    }
    if (
      actual.adapterMode !== "deny_by_default_platform_adapter" ||
      actual.defaultAction !== "drop_without_export" ||
      actual.platformOutput !== "none" ||
      actual.networkTelemetry !== "forbidden" ||
      actual.crashReportingAdapter !== "forbidden" ||
      actual.persistentTelemetry !== "forbidden" ||
      actual.consoleOutput !== "forbidden" ||
      actual.fileOutput !== "forbidden" ||
      actual.clipboardExport !== "forbidden" ||
      actual.debugExport !== "forbidden" ||
      actual.deterministicShape !== true ||
      actual.redactedInputRequired !== true ||
      actual.boundedValueLengths !== true
    ) {
      issues.push(issue("platform-diagnostic-sink-adapter-harness", "platform_adapter_policy_mismatch", "native bridge API diagnostic sink platform adapter cases must stay deny-by-default and local-only", {
        platform: declaration.platform,
        ref: `${actual.caseIndex}:${actual.caseName}`,
      }));
    }
    if (
      actual.noChallengeSecret !== true ||
      actual.noTokenMaterial !== true ||
      actual.noPrivateKeyReference !== true ||
      actual.noTelegramAuthArtifact !== true ||
      actual.noDeviceIdentifyingMetadata !== true
    ) {
      issues.push(issue("platform-diagnostic-sink-adapter-harness", "platform_adapter_redaction_missing", "native bridge API diagnostic sink platform adapter cases must keep every sensitive category redacted", {
        platform: declaration.platform,
        ref: `${actual.caseIndex}:${actual.caseName}`,
      }));
    }
    for (const field of FORBIDDEN_FIELDS) {
      if (!actual.forbiddenFields.includes(field)) {
        issues.push(issue("platform-diagnostic-sink-adapter-harness", "platform_adapter_redaction_missing", "native bridge API diagnostic sink platform adapter cases must preserve forbidden-field redaction", {
          platform: declaration.platform,
          ref: `${actual.caseIndex}:${actual.caseName}:${field}`,
        }));
      }
      if (actual.allowedFields.includes(field)) {
        issues.push(issue("platform-diagnostic-sink-adapter-harness", "platform_adapter_sensitive_field_present", "native bridge API diagnostic sink platform adapter cases must not allow sensitive fields", {
          platform: declaration.platform,
          ref: `${actual.caseIndex}:${actual.caseName}:${field}`,
        }));
      }
    }
  }
}

function evaluatePlatformDeclaration(
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessIssue[],
) {
  const platform = declaration.platform;
  const nativePlatform = isNativePlatform(String(platform))
    ? (String(platform) as DeviceLifecycleTokenBootstrapNativePlatform)
    : null;
  if (declaration.v !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS_VERSION) {
    issues.push(issue("platform-diagnostic-sink-adapter-harness", "platform_adapter_harness_version_mismatch", "native bridge API diagnostic sink platform adapter harness version must stay canonical", { platform }));
  }
  if (declaration.kind !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS_KIND) {
    issues.push(issue("platform-diagnostic-sink-adapter-harness", "platform_adapter_harness_kind_mismatch", "native bridge API diagnostic sink platform adapter harness kind must stay canonical", { platform }));
  }
  if (declaration.harnessName !== `phantom-${platform}-token-bootstrap-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-harness`) {
    issues.push(issue("platform-diagnostic-sink-adapter-harness", "platform_adapter_harness_name_mismatch", "native bridge API diagnostic sink platform adapter harness name must stay canonical", { platform }));
  }
  if (declaration.currentServerState !== "challenge_submit_public/disabled") {
    issues.push(issue("platform-diagnostic-sink-adapter-harness", "invalid_current_state", "native bridge API diagnostic sink platform adapter harness must target disabled public token bootstrap state", { platform }));
  }
  if (declaration.publicTokenIssuance !== "disabled") {
    issues.push(issue("platform-diagnostic-sink-adapter-harness", "public_issuance_enabled", "native bridge API diagnostic sink platform adapter harness must not enable token issuance", { platform }));
  }
  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(issue("platform-diagnostic-sink-adapter-harness", "network_or_mutation_allowed", "native bridge API diagnostic sink platform adapter harness must not allow network access or production mutation", { platform }));
  }
  if (declaration.persistentStorageWrites !== "forbidden") {
    issues.push(issue("platform-diagnostic-sink-adapter-harness", "persistent_storage_write_allowed", "native bridge API diagnostic sink platform adapter harness must not allow persistent storage writes", { platform }));
  }
  if (nativePlatform && JSON.stringify(declaration.diagnosticSinkStubs) !== JSON.stringify(expectedDiagnosticSinkStubs(nativePlatform))) {
    issues.push(issue("platform-diagnostic-sink-adapter-harness", "diagnostic_sink_stubs_mismatch", "native bridge API diagnostic sink platform adapter harness must consume canonical diagnostic sink stubs", { platform }));
  }

  evaluateAdapterCases(declaration, issues);

  for (const category of DENIED_PLATFORM_ADAPTER_CATEGORIES) {
    if (!declaration.deniedPlatformAdapterCategories.includes(category)) {
      issues.push(issue("platform-diagnostic-sink-adapter-harness", "platform_adapter_category_missing", `native bridge API diagnostic sink platform adapter harness must deny ${category}`, {
        platform,
        ref: category,
      }));
    }
  }

  const platformBindings = nativePlatform ? PLATFORM_DENIED_BINDINGS[nativePlatform] : [];
  for (const binding of platformBindings) {
    if (!declaration.deniedPlatformBindings.includes(binding)) {
      issues.push(issue("platform-diagnostic-sink-adapter-harness", "platform_binding_missing", `native bridge API diagnostic sink platform adapter harness must deny ${binding}`, {
        platform,
        ref: binding,
      }));
    }
  }

  for (const sourceFile of REQUIRED_SOURCE_FILES) {
    if (!declaration.sourceFiles.includes(sourceFile)) {
      issues.push(issue("platform-diagnostic-sink-adapter-harness", "source_file_missing", `native bridge API diagnostic sink platform adapter harness source files must include ${sourceFile}`, {
        platform,
        ref: sourceFile,
      }));
    }
  }

  const expectedBindings = nativePlatform ? PLATFORM_BINDINGS[nativePlatform] : null;
  for (const key of [
    "diagnosticSinkStubsSourceFile",
    "platformAdapterHarnessSourceFile",
    "sharedPlatformAdapterHarnessRef",
    "diagnosticSinkStubsRef",
    "platformAdapterInterface",
    "platformAdapterContractRef",
  ] as const) {
    if (!declaration.bindings?.[key] || (expectedBindings && declaration.bindings[key] !== expectedBindings[key])) {
      issues.push(issue("platform-diagnostic-sink-adapter-harness", "binding_missing", `native bridge API diagnostic sink platform adapter harness binding ${key} must stay canonical`, {
        platform,
        ref: key,
      }));
    }
  }

  for (const guard of [
    "diagnosticSinkStubsRequired",
    "denyByDefaultPlatformAdapter",
    "acceptsOnlyRedactedDiagnosticSinkEvents",
    "noNetworkTelemetryAdapter",
    "noCrashReportingAdapter",
    "noPersistentTelemetryAdapter",
    "noConsoleDumpAdapter",
    "noFileWriteAdapter",
    "noClipboardExportAdapter",
    "noDebugExportAdapter",
    "challengeSecretRedacted",
    "tokenMaterialRedacted",
    "privateKeyReferenceRedacted",
    "telegramAuthRedacted",
    "deviceIdentifyingMetadataRedacted",
    "noProductionMutation",
    "noPublicTokenIssuance",
  ] as const) {
    if (declaration.guards?.[guard] !== true) {
      issues.push(issue("platform-diagnostic-sink-adapter-harness", "platform_adapter_guard_missing", `native bridge API diagnostic sink platform adapter harness guard ${guard} must be enabled`, {
        platform,
        ref: guard,
      }));
    }
  }
}

function evaluatePlatforms(
  declarations: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessDeclaration[],
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessIssue[],
) {
  const seen = new Set<string>();
  for (const declaration of declarations) {
    if (!isNativePlatform(String(declaration.platform))) {
      issues.push(issue("platform-diagnostic-sink-adapter-harness", "unsupported_platform", `unsupported native bridge API diagnostic sink platform adapter harness platform ${declaration.platform}`, {
        platform: declaration.platform,
      }));
      continue;
    }
    if (seen.has(declaration.platform)) {
      issues.push(issue("platform-diagnostic-sink-adapter-harness", "duplicate_platform", `duplicate native bridge API diagnostic sink platform adapter harness platform ${declaration.platform}`, {
        platform: declaration.platform,
      }));
    }
    seen.add(declaration.platform);
    evaluatePlatformDeclaration(declaration, issues);
  }

  for (const platform of DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS) {
    if (!seen.has(platform)) {
      issues.push(issue("platform-diagnostic-sink-adapter-harness", "platform_missing", `native bridge API diagnostic sink platform adapter harness must include ${platform}`, { platform }));
    }
  }
}

function evaluateSources(
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessSourceSnapshot,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessIssue[],
) {
  const adapterSources = requireSource(issues, "platform-adapter-source", sources.platform_adapter_sources);
  if (adapterSources) {
    for (const marker of REQUIRED_PLATFORM_ADAPTER_SOURCE_MARKERS) {
      if (!adapterSources.includes(marker)) {
        issues.push(issue("platform-adapter-source", "platform_adapter_source_marker_missing", `platform adapter source must include ${marker}`, { ref: marker }));
      }
    }
    for (const marker of FORBIDDEN_PLATFORM_ADAPTER_SOURCE_MARKERS) {
      if (adapterSources.includes(marker)) {
        issues.push(issue("platform-adapter-source", "platform_adapter_source_forbidden_marker", `platform adapter source must not include ${marker}`, { ref: marker }));
      }
    }
  }

  const currentPublicSource = requireSource(issues, "current-public-server", sources.current_public_server_source);
  if (currentPublicSource) {
    for (const marker of FORBIDDEN_CURRENT_PUBLIC_MARKERS) {
      if (currentPublicSource.includes(marker)) {
        issues.push(issue("current-public-server", "current_public_issuance_marker_forbidden", `current public server source must not include runtime issuance marker ${marker}`, { ref: marker }));
      }
    }
  }

  const contractSource = requireSource(issues, "contract-document", sources.contract_document_source);
  if (contractSource) {
    for (const marker of REQUIRED_CONTRACT_MARKERS) {
      if (!contractSource.includes(marker)) {
        issues.push(issue("contract-document", "contract_marker_missing", `contract document must include ${marker}`, { ref: marker }));
      }
    }
  }

  const operationsSource = requireSource(issues, "operations-runbook", sources.operations_runbook_source);
  if (operationsSource) {
    for (const marker of REQUIRED_OPERATIONS_MARKERS) {
      if (!operationsSource.includes(marker)) {
        issues.push(issue("operations-runbook", "operations_marker_missing", `operations runbook must include ${marker}`, { ref: marker }));
      }
    }
  }

  const verifySource = requireSource(issues, "verify-script", sources.verify_script_source);
  if (verifySource && !verifySource.includes('["run", "check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-harness"]')) {
    issues.push(issue("verify-script", "verify_preflight_missing", "full verify must run native bridge API diagnostic sink platform adapter harness preflight"));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources.ci_workflow_source);
  if (ciSource) {
    if (!ciSource.includes("Run token bootstrap native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-harness preflight")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must expose native bridge API diagnostic sink platform adapter harness as a named preflight"));
    }
    if (!ciSource.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-harness")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must run native bridge API diagnostic sink platform adapter harness preflight"));
    }
  }

  const deploySource = requireSource(issues, "deploy-script", sources.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must expose native bridge API diagnostic sink platform adapter harness emergency override"));
    }
    if (!deploySource.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-harness")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must run native bridge API diagnostic sink platform adapter harness preflight"));
    }
  }
}

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessReferenceDeclarations():
  readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessDeclaration[] {
  return DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.map((platform) => ({
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS_KIND,
    platform,
    harnessName: `phantom-${platform}-token-bootstrap-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-harness`,
    harnessMarker: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_harness",
    currentServerState: "challenge_submit_public/disabled",
    publicTokenIssuance: "disabled",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    diagnosticSinkStubs: expectedDiagnosticSinkStubs(platform),
    adapterCases: REQUIRED_PLATFORM_ADAPTER_CASES,
    deniedPlatformAdapterCategories: DENIED_PLATFORM_ADAPTER_CATEGORIES,
    deniedPlatformBindings: PLATFORM_DENIED_BINDINGS[platform],
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: PLATFORM_BINDINGS[platform],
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
  }));
}

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessFixtureSet():
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS_FIXTURE_SET_KIND,
    required_native_local_confirmation_bridge_api_diagnostic_sink_stubs_status: "native_local_confirmation_bridge_api_diagnostic_sink_stubs_ready",
    required_platforms: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
    required_diagnostic_sink_cases: REQUIRED_DIAGNOSTIC_SINK_CASES,
    required_platform_adapter_cases: REQUIRED_PLATFORM_ADAPTER_CASES,
    denied_platform_adapter_categories: DENIED_PLATFORM_ADAPTER_CATEGORIES,
    platform_denied_bindings: PLATFORM_DENIED_BINDINGS,
    required_source_files: REQUIRED_SOURCE_FILES,
    required_platform_adapter_source_markers: REQUIRED_PLATFORM_ADAPTER_SOURCE_MARKERS,
    forbidden_platform_adapter_source_markers: FORBIDDEN_PLATFORM_ADAPTER_SOURCE_MARKERS,
    forbidden_current_public_markers: FORBIDDEN_CURRENT_PUBLIC_MARKERS,
    required_contract_markers: REQUIRED_CONTRACT_MARKERS,
    required_operations_markers: REQUIRED_OPERATIONS_MARKERS,
    negative_fixture_cases: [
      {
        name: "diagnostic-sink-stubs-not-ready",
        expected_issue_statuses: ["native_local_confirmation_bridge_api_diagnostic_sink_stubs_not_ready"],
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
        name: "current-public-runtime-marker",
        expected_issue_statuses: ["current_public_issuance_marker_forbidden"],
      },
    ],
  };
}

export function evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessInput,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessEvaluation {
  const issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessIssue[] = [];

  evaluateDependency(input, issues);
  evaluatePlatforms(input.platformAdapterHarnesses, issues);
  evaluateSources(input.sources, issues);

  if (issues.length > 0) {
    return {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues,
    };
  }

  return {
    status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_harness_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  };
}
