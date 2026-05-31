import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessReferenceDeclarations,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterCase,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessEvaluation,
} from "./deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.js";
import {
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
  type DeviceLifecycleTokenBootstrapNativePlatform,
} from "./deviceLifecycleTokenBootstrapNativeClientContract.js";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS_VERSION = 1;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-scenario-harness";
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS_FIXTURE_SET_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-scenario-harness-fixtures";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioTraceStep {
  index: number;
  caseName: string;
  sourcePlatformAdapterCaseIndex: number;
  sinkEventName: string;
  adapterEventName: string;
  scenarioEventName: string;
  adapterCall: "accept_redacted_diagnostic_sink_event" | string;
  outcome: "dropped_without_export" | string;
  localOnly: boolean;
  dropWithoutExport: boolean;
  platformOutput: "none" | "platform_api";
  networkTelemetry: "forbidden" | "allowed";
  crashReportingAdapter: "forbidden" | "allowed";
  persistentTelemetry: "forbidden" | "allowed";
  consoleOutput: "forbidden" | "allowed";
  fileOutput: "forbidden" | "allowed";
  clipboardExport: "forbidden" | "allowed";
  debugExport: "forbidden" | "allowed";
  osTelemetrySideEffects: "forbidden" | "allowed";
  allowedFields: readonly string[];
  forbiddenFields: readonly string[];
  noChallengeSecret: boolean;
  noTokenMaterial: boolean;
  noPrivateKeyReference: boolean;
  noTelegramAuthArtifact: boolean;
  noDeviceIdentifyingMetadata: boolean;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessBindings {
  platformAdapterHarnessSourceFile: string;
  scenarioHarnessSourceFile: string;
  sharedScenarioHarnessRef: string;
  platformAdapterHarnessRef: string;
  platformScenarioAdapterInterface: string;
  scenarioContractRef: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessGuards {
  platformAdapterHarnessRequired: boolean;
  deterministicAdapterTrace: boolean;
  acceptsOnlyRedactedDiagnosticSinkEvents: boolean;
  dropWithoutExportOnly: boolean;
  noPlatformOutput: boolean;
  noNetworkTelemetryAdapter: boolean;
  noCrashReportingAdapter: boolean;
  noPersistentTelemetryAdapter: boolean;
  noConsoleOutput: boolean;
  noFileOutput: boolean;
  noClipboardExport: boolean;
  noDebugExport: boolean;
  noOsTelemetrySideEffects: boolean;
  challengeSecretRedacted: boolean;
  tokenMaterialRedacted: boolean;
  privateKeyReferenceRedacted: boolean;
  telegramAuthRedacted: boolean;
  deviceIdentifyingMetadataRedacted: boolean;
  noProductionMutation: boolean;
  noPublicTokenIssuance: boolean;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessDeclaration {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS_KIND | string;
  platform: DeviceLifecycleTokenBootstrapNativePlatform | string;
  harnessName: string;
  harnessMarker: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_scenario_harness" | string;
  currentServerState: "challenge_submit_public/disabled" | string;
  publicTokenIssuance: "disabled" | "enabled";
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  persistentStorageWrites: "forbidden" | "allowed";
  platformAdapterHarness: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessDeclaration;
  scenarioTrace: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioTraceStep[];
  deniedScenarioOutputs: readonly string[];
  sourceFiles: readonly string[];
  bindings: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessBindings;
  guards: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessGuards;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessIssueStatus =
  | "scenario_harness_version_mismatch"
  | "scenario_harness_kind_mismatch"
  | "scenario_harness_name_mismatch"
  | "invalid_current_state"
  | "public_issuance_enabled"
  | "network_or_mutation_allowed"
  | "persistent_storage_write_allowed"
  | "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_harness_missing"
  | "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_harness_not_ready"
  | "platform_adapter_harness_mismatch"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "scenario_trace_missing"
  | "scenario_trace_order_mismatch"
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
  | "current_public_issuance_marker_forbidden"
  | "contract_marker_missing"
  | "operations_marker_missing"
  | "verify_preflight_missing"
  | "ci_preflight_missing"
  | "deploy_preflight_missing";

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessComponent =
  | "bridge-api-diagnostic-sink-platform-adapter-scenario-harness"
  | "native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-harness"
  | "platform-diagnostic-sink-adapter-scenario-harness"
  | "platform-adapter-scenario-source"
  | "current-public-server"
  | "contract-document"
  | "operations-runbook"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessIssue {
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessComponent;
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessIssueStatus;
  detail: string;
  platform?: DeviceLifecycleTokenBootstrapNativePlatform | string;
  ref?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessSourceSnapshot {
  current_public_server_source?: string;
  scenario_harness_sources?: string;
  contract_document_source?: string;
  operations_runbook_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessInput {
  scenarioHarnesses: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessDeclaration[];
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessSourceSnapshot;
  native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_harness_evaluation?:
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessEvaluation;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessEvaluation =
  | {
      status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_scenario_harness_ready";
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
      issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessIssue[];
    };

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessNegativeCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessIssueStatus[];
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessFixtureSet {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS_FIXTURE_SET_KIND;
  required_native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_harness_status:
    "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_harness_ready";
  required_platforms: readonly DeviceLifecycleTokenBootstrapNativePlatform[];
  required_platform_adapter_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterCase[];
  required_scenario_trace: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioTraceStep[];
  denied_scenario_outputs: readonly string[];
  required_source_files: readonly string[];
  required_scenario_source_markers: readonly string[];
  forbidden_scenario_source_markers: readonly string[];
  forbidden_current_public_markers: readonly string[];
  required_contract_markers: readonly string[];
  required_operations_markers: readonly string[];
  negative_fixture_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessNegativeCase[];
}

const PLATFORM_ADAPTER_FIXTURE_SET = createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessFixtureSet();
const REQUIRED_PLATFORM_ADAPTER_CASES = PLATFORM_ADAPTER_FIXTURE_SET.required_platform_adapter_cases;
const FORBIDDEN_FIELDS = REQUIRED_PLATFORM_ADAPTER_CASES[0]?.forbiddenFields ?? [];

function scenarioTraceStep(
  source: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterCase,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioTraceStep {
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

const REQUIRED_SCENARIO_TRACE = REQUIRED_PLATFORM_ADAPTER_CASES.map(scenarioTraceStep) as
  readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioTraceStep[];

const DENIED_SCENARIO_OUTPUTS = [
  "os_network_telemetry_call",
  "os_crash_reporting_call",
  "os_console_dump_call",
  "os_file_write_call",
  "os_clipboard_export_call",
  "os_debug_export_call",
  "background_upload_call",
  "public_issuance_call",
] as const;

const REQUIRED_SOURCE_FILES = [
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.mjs",
] as const;

const REQUIRED_SCENARIO_SOURCE_MARKERS = [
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
  "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_scenario_harness",
  "typed native bridge API diagnostic sink platform adapter scenario harness",
  "checked diagnostic sink platform adapter harness",
  "challenge_submit_public/disabled",
  "deterministic adapter trace",
  "drop-without-export",
  "accepts only redacted diagnostic sink events",
  "no OS telemetry side effects",
  "no network telemetry adapter",
  "no crash-reporting adapter",
  "no file write adapter",
  "no public token issuance",
] as const;

const REQUIRED_OPERATIONS_MARKERS = [
  "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_scenario_harness",
  "npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-scenario-harness",
  "CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS=0",
  "typed native bridge API diagnostic sink platform adapter scenario harness",
  "challenge_submit_public/disabled",
] as const;

const PLATFORM_SCENARIO_SOURCE_FILES: Record<DeviceLifecycleTokenBootstrapNativePlatform, string> = {
  android: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
  ios: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
  desktop: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
};

const PLATFORM_ADAPTER_HARNESS_SOURCE_FILES: Record<DeviceLifecycleTokenBootstrapNativePlatform, string> = {
  android: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.mjs",
  ios: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.mjs",
  desktop: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.mjs",
};

const PLATFORM_SCENARIO_INTERFACES: Record<DeviceLifecycleTokenBootstrapNativePlatform, string> = {
  android: "AndroidNativeLocalConfirmationDiagnosticSinkPlatformAdapterScenarioHarness",
  ios: "IosNativeLocalConfirmationDiagnosticSinkPlatformAdapterScenarioHarness",
  desktop: "DesktopNativeLocalConfirmationDiagnosticSinkPlatformAdapterScenarioHarness",
};

const PLATFORM_BINDINGS: Record<DeviceLifecycleTokenBootstrapNativePlatform, DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessBindings> = {
  android: {
    platformAdapterHarnessSourceFile: PLATFORM_ADAPTER_HARNESS_SOURCE_FILES.android,
    scenarioHarnessSourceFile: PLATFORM_SCENARIO_SOURCE_FILES.android,
    sharedScenarioHarnessRef: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
    platformAdapterHarnessRef: PLATFORM_ADAPTER_HARNESS_SOURCE_FILES.android,
    platformScenarioAdapterInterface: PLATFORM_SCENARIO_INTERFACES.android,
    scenarioContractRef: "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS.md#scenario-trace",
  },
  ios: {
    platformAdapterHarnessSourceFile: PLATFORM_ADAPTER_HARNESS_SOURCE_FILES.ios,
    scenarioHarnessSourceFile: PLATFORM_SCENARIO_SOURCE_FILES.ios,
    sharedScenarioHarnessRef: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
    platformAdapterHarnessRef: PLATFORM_ADAPTER_HARNESS_SOURCE_FILES.ios,
    platformScenarioAdapterInterface: PLATFORM_SCENARIO_INTERFACES.ios,
    scenarioContractRef: "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS.md#scenario-trace",
  },
  desktop: {
    platformAdapterHarnessSourceFile: PLATFORM_ADAPTER_HARNESS_SOURCE_FILES.desktop,
    scenarioHarnessSourceFile: PLATFORM_SCENARIO_SOURCE_FILES.desktop,
    sharedScenarioHarnessRef: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
    platformAdapterHarnessRef: PLATFORM_ADAPTER_HARNESS_SOURCE_FILES.desktop,
    platformScenarioAdapterInterface: PLATFORM_SCENARIO_INTERFACES.desktop,
    scenarioContractRef: "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS.md#scenario-trace",
  },
};

function issue(
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessComponent,
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessIssueStatus,
  detail: string,
  extras: Partial<Omit<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessIssue, "component" | "status" | "detail">> = {},
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessIssue {
  return { component, status, detail, ...extras };
}

function isNativePlatform(value: string): value is DeviceLifecycleTokenBootstrapNativePlatform {
  return DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.includes(value as DeviceLifecycleTokenBootstrapNativePlatform);
}

function requireSource(
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessIssue[],
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessComponent,
  source: string | undefined,
): string | null {
  if (!source) {
    issues.push(issue(component, "source_missing", `${component} source is required for native bridge API diagnostic sink platform adapter scenario checks`));
    return null;
  }
  return source;
}

function expectedPlatformAdapterHarness(platform: DeviceLifecycleTokenBootstrapNativePlatform):
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessDeclaration {
  return createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessReferenceDeclarations()
    .find((declaration) => declaration.platform === platform)!;
}

function traceIdentity(trace: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioTraceStep[]) {
  return trace.map((step) => ({
    index: step.index,
    caseName: step.caseName,
    sourcePlatformAdapterCaseIndex: step.sourcePlatformAdapterCaseIndex,
    sinkEventName: step.sinkEventName,
    adapterEventName: step.adapterEventName,
    scenarioEventName: step.scenarioEventName,
    adapterCall: step.adapterCall,
    outcome: step.outcome,
    localOnly: step.localOnly,
    dropWithoutExport: step.dropWithoutExport,
    platformOutput: step.platformOutput,
  }));
}

function evaluateDependency(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessInput,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessIssue[],
) {
  if (!input.native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_harness_evaluation) {
    issues.push(issue(
      "native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-harness",
      "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_harness_missing",
      "diagnostic sink platform adapter scenario harness must depend on checked platform adapter harness readiness",
    ));
    return;
  }

  if (
    input.native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_harness_evaluation.status !==
    "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_harness_ready"
  ) {
    issues.push(issue(
      "native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-harness",
      "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_harness_not_ready",
      "checked diagnostic sink platform adapter harness must be ready before scenario traces are accepted",
    ));
  }
}

function evaluateScenarioTrace(
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessIssue[],
) {
  if (!declaration.scenarioTrace || declaration.scenarioTrace.length === 0) {
    issues.push(issue("platform-diagnostic-sink-adapter-scenario-harness", "scenario_trace_missing", "diagnostic sink platform adapter scenario harness must include a scenario trace", {
      platform: declaration.platform,
    }));
    return;
  }

  if (JSON.stringify(traceIdentity(declaration.scenarioTrace)) !== JSON.stringify(traceIdentity(REQUIRED_SCENARIO_TRACE))) {
    issues.push(issue("platform-diagnostic-sink-adapter-scenario-harness", "scenario_trace_order_mismatch", "diagnostic sink platform adapter scenario trace must stay canonical", {
      platform: declaration.platform,
    }));
  }

  for (const actual of declaration.scenarioTrace) {
    if (
      actual.adapterCall !== "accept_redacted_diagnostic_sink_event" ||
      actual.outcome !== "dropped_without_export" ||
      actual.localOnly !== true ||
      actual.dropWithoutExport !== true ||
      actual.platformOutput !== "none" ||
      actual.networkTelemetry !== "forbidden" ||
      actual.crashReportingAdapter !== "forbidden" ||
      actual.persistentTelemetry !== "forbidden" ||
      actual.consoleOutput !== "forbidden" ||
      actual.fileOutput !== "forbidden" ||
      actual.clipboardExport !== "forbidden" ||
      actual.debugExport !== "forbidden" ||
      actual.osTelemetrySideEffects !== "forbidden"
    ) {
      issues.push(issue("platform-diagnostic-sink-adapter-scenario-harness", "scenario_trace_policy_mismatch", "diagnostic sink platform adapter scenario trace must drop without export and forbid OS telemetry side effects", {
        platform: declaration.platform,
        ref: `${actual.index}:${actual.caseName}`,
      }));
    }

    if (
      actual.noChallengeSecret !== true ||
      actual.noTokenMaterial !== true ||
      actual.noPrivateKeyReference !== true ||
      actual.noTelegramAuthArtifact !== true ||
      actual.noDeviceIdentifyingMetadata !== true
    ) {
      issues.push(issue("platform-diagnostic-sink-adapter-scenario-harness", "scenario_trace_redaction_missing", "diagnostic sink platform adapter scenario trace must keep every sensitive category redacted", {
        platform: declaration.platform,
        ref: `${actual.index}:${actual.caseName}`,
      }));
    }

    for (const field of FORBIDDEN_FIELDS) {
      if (!actual.forbiddenFields.includes(field)) {
        issues.push(issue("platform-diagnostic-sink-adapter-scenario-harness", "scenario_trace_redaction_missing", "diagnostic sink platform adapter scenario trace must preserve forbidden-field redaction", {
          platform: declaration.platform,
          ref: `${actual.index}:${actual.caseName}:${field}`,
        }));
      }
      if (actual.allowedFields.includes(field)) {
        issues.push(issue("platform-diagnostic-sink-adapter-scenario-harness", "scenario_trace_sensitive_field_present", "diagnostic sink platform adapter scenario trace must not allow sensitive fields", {
          platform: declaration.platform,
          ref: `${actual.index}:${actual.caseName}:${field}`,
        }));
      }
    }
  }
}

function evaluatePlatformDeclaration(
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessIssue[],
) {
  const platform = declaration.platform;
  const nativePlatform = isNativePlatform(String(platform))
    ? (String(platform) as DeviceLifecycleTokenBootstrapNativePlatform)
    : null;
  if (declaration.v !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS_VERSION) {
    issues.push(issue("platform-diagnostic-sink-adapter-scenario-harness", "scenario_harness_version_mismatch", "diagnostic sink platform adapter scenario harness version must stay canonical", { platform }));
  }
  if (declaration.kind !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS_KIND) {
    issues.push(issue("platform-diagnostic-sink-adapter-scenario-harness", "scenario_harness_kind_mismatch", "diagnostic sink platform adapter scenario harness kind must stay canonical", { platform }));
  }
  if (declaration.harnessName !== `phantom-${platform}-token-bootstrap-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-scenario-harness`) {
    issues.push(issue("platform-diagnostic-sink-adapter-scenario-harness", "scenario_harness_name_mismatch", "diagnostic sink platform adapter scenario harness name must stay canonical", { platform }));
  }
  if (declaration.currentServerState !== "challenge_submit_public/disabled") {
    issues.push(issue("platform-diagnostic-sink-adapter-scenario-harness", "invalid_current_state", "diagnostic sink platform adapter scenario harness must target disabled public token-bootstrap state", { platform }));
  }
  if (declaration.publicTokenIssuance !== "disabled") {
    issues.push(issue("platform-diagnostic-sink-adapter-scenario-harness", "public_issuance_enabled", "diagnostic sink platform adapter scenario harness must not enable public token issuance", { platform }));
  }
  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(issue("platform-diagnostic-sink-adapter-scenario-harness", "network_or_mutation_allowed", "diagnostic sink platform adapter scenario harness must not allow network access or production mutation", { platform }));
  }
  if (declaration.persistentStorageWrites !== "forbidden") {
    issues.push(issue("platform-diagnostic-sink-adapter-scenario-harness", "persistent_storage_write_allowed", "diagnostic sink platform adapter scenario harness must not allow persistent storage writes", { platform }));
  }
  if (nativePlatform && JSON.stringify(declaration.platformAdapterHarness) !== JSON.stringify(expectedPlatformAdapterHarness(nativePlatform))) {
    issues.push(issue("platform-diagnostic-sink-adapter-scenario-harness", "platform_adapter_harness_mismatch", "diagnostic sink platform adapter scenario harness must consume the canonical checked platform adapter harness", { platform }));
  }

  evaluateScenarioTrace(declaration, issues);

  for (const deniedOutput of DENIED_SCENARIO_OUTPUTS) {
    if (!declaration.deniedScenarioOutputs.includes(deniedOutput)) {
      issues.push(issue("platform-diagnostic-sink-adapter-scenario-harness", "denied_scenario_output_missing", `diagnostic sink platform adapter scenario harness must deny ${deniedOutput}`, {
        platform,
        ref: deniedOutput,
      }));
    }
  }

  for (const sourceFile of REQUIRED_SOURCE_FILES) {
    if (!declaration.sourceFiles.includes(sourceFile)) {
      issues.push(issue("platform-diagnostic-sink-adapter-scenario-harness", "source_file_missing", `diagnostic sink platform adapter scenario harness source files must include ${sourceFile}`, {
        platform,
        ref: sourceFile,
      }));
    }
  }

  const expectedBindings = nativePlatform ? PLATFORM_BINDINGS[nativePlatform] : null;
  for (const key of [
    "platformAdapterHarnessSourceFile",
    "scenarioHarnessSourceFile",
    "sharedScenarioHarnessRef",
    "platformAdapterHarnessRef",
    "platformScenarioAdapterInterface",
    "scenarioContractRef",
  ] as const) {
    if (!declaration.bindings?.[key] || (expectedBindings && declaration.bindings[key] !== expectedBindings[key])) {
      issues.push(issue("platform-diagnostic-sink-adapter-scenario-harness", "binding_missing", `diagnostic sink platform adapter scenario harness binding ${key} must stay canonical`, {
        platform,
        ref: key,
      }));
    }
  }

  for (const guard of [
    "platformAdapterHarnessRequired",
    "deterministicAdapterTrace",
    "acceptsOnlyRedactedDiagnosticSinkEvents",
    "dropWithoutExportOnly",
    "noPlatformOutput",
    "noNetworkTelemetryAdapter",
    "noCrashReportingAdapter",
    "noPersistentTelemetryAdapter",
    "noConsoleOutput",
    "noFileOutput",
    "noClipboardExport",
    "noDebugExport",
    "noOsTelemetrySideEffects",
    "challengeSecretRedacted",
    "tokenMaterialRedacted",
    "privateKeyReferenceRedacted",
    "telegramAuthRedacted",
    "deviceIdentifyingMetadataRedacted",
    "noProductionMutation",
    "noPublicTokenIssuance",
  ] as const) {
    if (declaration.guards?.[guard] !== true) {
      issues.push(issue("platform-diagnostic-sink-adapter-scenario-harness", "scenario_guard_missing", `diagnostic sink platform adapter scenario harness guard ${guard} must be enabled`, {
        platform,
        ref: guard,
      }));
    }
  }
}

function evaluatePlatforms(
  declarations: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessDeclaration[],
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessIssue[],
) {
  const seen = new Set<string>();
  for (const declaration of declarations) {
    if (!isNativePlatform(String(declaration.platform))) {
      issues.push(issue("platform-diagnostic-sink-adapter-scenario-harness", "unsupported_platform", `unsupported native bridge API diagnostic sink platform adapter scenario harness platform ${declaration.platform}`, {
        platform: declaration.platform,
      }));
      continue;
    }
    if (seen.has(declaration.platform)) {
      issues.push(issue("platform-diagnostic-sink-adapter-scenario-harness", "duplicate_platform", `duplicate native bridge API diagnostic sink platform adapter scenario harness platform ${declaration.platform}`, {
        platform: declaration.platform,
      }));
    }
    seen.add(declaration.platform);
    evaluatePlatformDeclaration(declaration, issues);
  }

  for (const platform of DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS) {
    if (!seen.has(platform)) {
      issues.push(issue("platform-diagnostic-sink-adapter-scenario-harness", "platform_missing", `diagnostic sink platform adapter scenario harness must include ${platform}`, { platform }));
    }
  }
}

function evaluateSources(
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessSourceSnapshot,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessIssue[],
) {
  const scenarioHarnessSources = requireSource(issues, "platform-adapter-scenario-source", sources.scenario_harness_sources);
  if (scenarioHarnessSources) {
    for (const marker of REQUIRED_SCENARIO_SOURCE_MARKERS) {
      if (!scenarioHarnessSources.includes(marker)) {
        issues.push(issue("platform-adapter-scenario-source", "scenario_source_marker_missing", `platform adapter scenario source must include ${marker}`, { ref: marker }));
      }
    }
    for (const marker of FORBIDDEN_SCENARIO_SOURCE_MARKERS) {
      if (scenarioHarnessSources.includes(marker)) {
        issues.push(issue("platform-adapter-scenario-source", "scenario_source_forbidden_marker", `platform adapter scenario source must not include ${marker}`, { ref: marker }));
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
  if (verifySource && !verifySource.includes('["run", "check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-scenario-harness"]')) {
    issues.push(issue("verify-script", "verify_preflight_missing", "full verify must run native bridge API diagnostic sink platform adapter scenario harness preflight"));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources.ci_workflow_source);
  if (ciSource) {
    if (!ciSource.includes("Run token bootstrap native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-scenario-harness preflight")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must expose native bridge API diagnostic sink platform adapter scenario harness as a named preflight"));
    }
    if (!ciSource.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-scenario-harness")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must run native bridge API diagnostic sink platform adapter scenario harness preflight"));
    }
  }

  const deploySource = requireSource(issues, "deploy-script", sources.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must expose native bridge API diagnostic sink platform adapter scenario harness emergency override"));
    }
    if (!deploySource.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-scenario-harness")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must run native bridge API diagnostic sink platform adapter scenario harness preflight"));
    }
  }
}

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessReferenceDeclarations():
  readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessDeclaration[] {
  return DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.map((platform) => ({
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS_KIND,
    platform,
    harnessName: `phantom-${platform}-token-bootstrap-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-scenario-harness`,
    harnessMarker: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_scenario_harness",
    currentServerState: "challenge_submit_public/disabled",
    publicTokenIssuance: "disabled",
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
  }));
}

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessFixtureSet():
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS_FIXTURE_SET_KIND,
    required_native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_harness_status:
      "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_harness_ready",
    required_platforms: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
    required_platform_adapter_cases: REQUIRED_PLATFORM_ADAPTER_CASES,
    required_scenario_trace: REQUIRED_SCENARIO_TRACE,
    denied_scenario_outputs: DENIED_SCENARIO_OUTPUTS,
    required_source_files: REQUIRED_SOURCE_FILES,
    required_scenario_source_markers: REQUIRED_SCENARIO_SOURCE_MARKERS,
    forbidden_scenario_source_markers: FORBIDDEN_SCENARIO_SOURCE_MARKERS,
    forbidden_current_public_markers: FORBIDDEN_CURRENT_PUBLIC_MARKERS,
    required_contract_markers: REQUIRED_CONTRACT_MARKERS,
    required_operations_markers: REQUIRED_OPERATIONS_MARKERS,
    negative_fixture_cases: [
      {
        name: "platform-adapter-harness-not-ready",
        expected_issue_statuses: ["native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_harness_not_ready"],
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
        name: "current-public-runtime-marker",
        expected_issue_statuses: ["current_public_issuance_marker_forbidden"],
      },
    ],
  };
}

export function evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessInput,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessEvaluation {
  const issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessIssue[] = [];

  evaluateDependency(input, issues);
  evaluatePlatforms(input.scenarioHarnesses, issues);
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
    status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_scenario_harness_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  };
}
