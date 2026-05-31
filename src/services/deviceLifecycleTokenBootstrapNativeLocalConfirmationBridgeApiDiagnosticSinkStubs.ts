import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessReferenceDeclarations,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionCase,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessEvaluation,
} from "./deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarness.js";
import {
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
  type DeviceLifecycleTokenBootstrapNativePlatform,
} from "./deviceLifecycleTokenBootstrapNativeClientContract.js";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_STUBS_VERSION = 1;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_STUBS_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-stubs";
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_STUBS_FIXTURE_SET_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-stubs-fixtures";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkCase {
  caseIndex: number;
  caseName: string;
  sourceTelemetryCaseIndex: number;
  telemetryEventName: string;
  sinkEventName: string;
  allowedFields: readonly string[];
  forbiddenFields: readonly string[];
  sinkMode: "local_in_memory_redacted_sink" | string;
  transport: "none" | "network";
  persistence: "none" | "persistent";
  crashReporting: "forbidden" | "allowed";
  consoleOutput: "forbidden" | "allowed";
  fileOutput: "forbidden" | "allowed";
  deterministicShape: boolean;
  redactedInputRequired: boolean;
  boundedValueLengths: boolean;
  noChallengeSecret: boolean;
  noTokenMaterial: boolean;
  noPrivateKeyReference: boolean;
  noTelegramAuthArtifact: boolean;
  noDeviceIdentifyingMetadata: boolean;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsBindings {
  telemetryRedactionHarnessSourceFile: string;
  diagnosticSinkStubsSourceFile: string;
  sharedDiagnosticSinkStubsRef: string;
  telemetryRedactionHarnessRef: string;
  diagnosticSinkInterface: string;
  diagnosticSinkContractRef: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsGuards {
  telemetryRedactionHarnessRequired: boolean;
  localInMemorySinkOnly: boolean;
  acceptsOnlyRedactedDiagnosticShape: boolean;
  deterministicShapeOnly: boolean;
  noNetworkTelemetry: boolean;
  noPersistentTelemetry: boolean;
  noCrashReportPayload: boolean;
  noConsoleDump: boolean;
  noFileWrite: boolean;
  challengeSecretRedacted: boolean;
  tokenMaterialRedacted: boolean;
  privateKeyReferenceRedacted: boolean;
  telegramAuthRedacted: boolean;
  deviceIdentifyingMetadataRedacted: boolean;
  noProductionMutation: boolean;
  noPublicTokenIssuance: boolean;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsDeclaration {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_STUBS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_STUBS_KIND | string;
  platform: DeviceLifecycleTokenBootstrapNativePlatform | string;
  stubsName: string;
  stubsMarker: "native_local_confirmation_bridge_api_diagnostic_sink_stubs" | string;
  currentServerState: "challenge_submit_public/disabled" | string;
  publicTokenIssuance: "disabled" | "enabled";
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  persistentStorageWrites: "forbidden" | "allowed";
  telemetryRedactionHarness: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessDeclaration;
  diagnosticSinkCases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkCase[];
  forbiddenSinkApis: readonly string[];
  sourceFiles: readonly string[];
  bindings: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsBindings;
  guards: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsGuards;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsIssueStatus =
  | "diagnostic_sink_stubs_version_mismatch"
  | "diagnostic_sink_stubs_kind_mismatch"
  | "diagnostic_sink_stubs_name_mismatch"
  | "invalid_current_state"
  | "public_issuance_enabled"
  | "network_or_mutation_allowed"
  | "persistent_storage_write_allowed"
  | "native_local_confirmation_bridge_api_telemetry_redaction_harness_missing"
  | "native_local_confirmation_bridge_api_telemetry_redaction_harness_not_ready"
  | "telemetry_redaction_harness_mismatch"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "diagnostic_sink_case_missing"
  | "diagnostic_sink_case_order_mismatch"
  | "diagnostic_sink_policy_mismatch"
  | "diagnostic_sink_sensitive_field_present"
  | "diagnostic_sink_redaction_missing"
  | "source_file_missing"
  | "binding_missing"
  | "diagnostic_sink_guard_missing"
  | "source_missing"
  | "diagnostic_sink_source_marker_missing"
  | "diagnostic_sink_source_forbidden_marker"
  | "current_public_issuance_marker_forbidden"
  | "contract_marker_missing"
  | "operations_marker_missing"
  | "verify_preflight_missing"
  | "ci_preflight_missing"
  | "deploy_preflight_missing";

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsComponent =
  | "bridge-api-diagnostic-sink-stubs"
  | "native-local-confirmation-bridge-api-telemetry-redaction-harness"
  | "platform-diagnostic-sink-stubs"
  | "diagnostic-sink-source"
  | "current-public-server"
  | "contract-document"
  | "operations-runbook"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsIssue {
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsComponent;
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsIssueStatus;
  detail: string;
  platform?: DeviceLifecycleTokenBootstrapNativePlatform | string;
  ref?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsSourceSnapshot {
  current_public_server_source?: string;
  diagnostic_sink_sources?: string;
  contract_document_source?: string;
  operations_runbook_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsInput {
  diagnosticSinkStubs: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsDeclaration[];
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsSourceSnapshot;
  native_local_confirmation_bridge_api_telemetry_redaction_harness_evaluation?:
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessEvaluation;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsEvaluation =
  | {
      status: "native_local_confirmation_bridge_api_diagnostic_sink_stubs_ready";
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
      issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsIssue[];
    };

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsNegativeCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsIssueStatus[];
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsFixtureSet {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_STUBS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_STUBS_FIXTURE_SET_KIND;
  required_native_local_confirmation_bridge_api_telemetry_redaction_harness_status:
    "native_local_confirmation_bridge_api_telemetry_redaction_harness_ready";
  required_platforms: readonly DeviceLifecycleTokenBootstrapNativePlatform[];
  required_telemetry_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionCase[];
  required_diagnostic_sink_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkCase[];
  forbidden_sink_apis: readonly string[];
  required_source_files: readonly string[];
  required_diagnostic_sink_source_markers: readonly string[];
  forbidden_diagnostic_sink_source_markers: readonly string[];
  forbidden_current_public_markers: readonly string[];
  required_contract_markers: readonly string[];
  required_operations_markers: readonly string[];
  negative_fixture_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsNegativeCase[];
}

const FORBIDDEN_FIELDS = createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessFixtureSet()
  .forbidden_telemetry_fields;

const REQUIRED_TELEMETRY_CASES = createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessFixtureSet()
  .required_telemetry_cases;

function diagnosticSinkCase(
  source: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionCase,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkCase {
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

const REQUIRED_DIAGNOSTIC_SINK_CASES = REQUIRED_TELEMETRY_CASES.map(diagnosticSinkCase) as
  readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkCase[];

const FORBIDDEN_SINK_APIS = [
  "network_analytics",
  "crash_reporting_payload",
  "persistent_telemetry",
  "console_dump",
  "file_write",
  "clipboard_export",
  "debug_export",
] as const;

const REQUIRED_SOURCE_FILES = [
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkStubs.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkStubs.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkStubs.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkStubs.mjs",
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs",
] as const;

const REQUIRED_DIAGNOSTIC_SINK_SOURCE_MARKERS = [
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
] as const;

const FORBIDDEN_DIAGNOSTIC_SINK_SOURCE_MARKERS = [
  "fetch(",
  "XMLHttpRequest",
  "WebSocket(",
  "axios.",
  "analytics.",
  "Sentry.",
  "Crashlytics",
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
  "native_local_confirmation_bridge_api_diagnostic_sink_stubs",
  "typed native bridge API diagnostic sink stubs",
  "checked telemetry/redaction harness",
  "challenge_submit_public/disabled",
  "local in-memory redacted sink",
  "accepts only redacted diagnostic shape",
  "no network telemetry",
  "no persistent telemetry",
  "no crash-report payload",
  "no console dump",
  "no file write",
  "no public token issuance",
] as const;

const REQUIRED_OPERATIONS_MARKERS = [
  "native_local_confirmation_bridge_api_diagnostic_sink_stubs",
  "npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-stubs",
  "CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_STUBS=0",
  "typed native bridge API diagnostic sink stubs",
  "challenge_submit_public/disabled",
] as const;

const PLATFORM_BINDINGS: Record<DeviceLifecycleTokenBootstrapNativePlatform, DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsBindings> = {
  android: {
    telemetryRedactionHarnessSourceFile: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs",
    diagnosticSinkStubsSourceFile: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkStubs.mjs",
    sharedDiagnosticSinkStubsRef: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkStubs.mjs",
    telemetryRedactionHarnessRef: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs",
    diagnosticSinkInterface: "AndroidNativeLocalConfirmationDiagnosticSink",
    diagnosticSinkContractRef: "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_STUBS.md#diagnostic-sink-cases",
  },
  ios: {
    telemetryRedactionHarnessSourceFile: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs",
    diagnosticSinkStubsSourceFile: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkStubs.mjs",
    sharedDiagnosticSinkStubsRef: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkStubs.mjs",
    telemetryRedactionHarnessRef: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs",
    diagnosticSinkInterface: "IosNativeLocalConfirmationDiagnosticSink",
    diagnosticSinkContractRef: "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_STUBS.md#diagnostic-sink-cases",
  },
  desktop: {
    telemetryRedactionHarnessSourceFile: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs",
    diagnosticSinkStubsSourceFile: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkStubs.mjs",
    sharedDiagnosticSinkStubsRef: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkStubs.mjs",
    telemetryRedactionHarnessRef: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs",
    diagnosticSinkInterface: "DesktopNativeLocalConfirmationDiagnosticSink",
    diagnosticSinkContractRef: "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_STUBS.md#diagnostic-sink-cases",
  },
};

function expectedTelemetryRedactionHarness(platform: DeviceLifecycleTokenBootstrapNativePlatform) {
  return createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessReferenceDeclarations()
    .find((declaration) => declaration.platform === platform)!;
}

function isNativePlatform(platform: string): platform is DeviceLifecycleTokenBootstrapNativePlatform {
  return (DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS as readonly string[]).includes(platform);
}

function issue(
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsComponent,
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsIssueStatus,
  detail: string,
  extra: Pick<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsIssue, "platform" | "ref"> = {},
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsIssue {
  return { component, status, detail, ...extra };
}

function requireSource(
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsIssue[],
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsComponent,
  source: string | undefined,
): string | null {
  if (!source) {
    issues.push(issue(component, "source_missing", `${component} source snapshot is required`));
    return null;
  }
  return source;
}

function evaluateDependency(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsInput,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsIssue[],
) {
  const dependency = input.native_local_confirmation_bridge_api_telemetry_redaction_harness_evaluation;
  if (!dependency) {
    issues.push(issue(
      "native-local-confirmation-bridge-api-telemetry-redaction-harness",
      "native_local_confirmation_bridge_api_telemetry_redaction_harness_missing",
      "native bridge API diagnostic sink stubs require telemetry/redaction harness evaluation",
    ));
    return;
  }
  if (dependency.status !== "native_local_confirmation_bridge_api_telemetry_redaction_harness_ready") {
    issues.push(issue(
      "native-local-confirmation-bridge-api-telemetry-redaction-harness",
      "native_local_confirmation_bridge_api_telemetry_redaction_harness_not_ready",
      "native bridge API diagnostic sink stubs require ready telemetry/redaction harness",
    ));
  }
}

function evaluateDiagnosticSinkCases(
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsIssue[],
) {
  if (declaration.diagnosticSinkCases.length !== REQUIRED_DIAGNOSTIC_SINK_CASES.length) {
    issues.push(issue("platform-diagnostic-sink-stubs", "diagnostic_sink_case_missing", "native bridge API diagnostic sink stubs must preserve all sink cases", {
      platform: declaration.platform,
    }));
  }

  for (let index = 0; index < REQUIRED_DIAGNOSTIC_SINK_CASES.length; index += 1) {
    const actual = declaration.diagnosticSinkCases[index];
    const expected = REQUIRED_DIAGNOSTIC_SINK_CASES[index];
    if (!actual) {
      continue;
    }
    if (
      actual.caseIndex !== expected.caseIndex ||
      actual.caseName !== expected.caseName ||
      actual.sourceTelemetryCaseIndex !== expected.sourceTelemetryCaseIndex ||
      actual.telemetryEventName !== expected.telemetryEventName ||
      actual.sinkEventName !== expected.sinkEventName
    ) {
      issues.push(issue("platform-diagnostic-sink-stubs", "diagnostic_sink_case_order_mismatch", "native bridge API diagnostic sink cases must preserve telemetry order and event names", {
        platform: declaration.platform,
        ref: `${actual.caseIndex}:${actual.caseName}`,
      }));
    }
    if (
      actual.sinkMode !== "local_in_memory_redacted_sink" ||
      actual.transport !== "none" ||
      actual.persistence !== "none" ||
      actual.crashReporting !== "forbidden" ||
      actual.consoleOutput !== "forbidden" ||
      actual.fileOutput !== "forbidden" ||
      actual.deterministicShape !== true ||
      actual.redactedInputRequired !== true ||
      actual.boundedValueLengths !== true
    ) {
      issues.push(issue("platform-diagnostic-sink-stubs", "diagnostic_sink_policy_mismatch", "native bridge API diagnostic sink cases must stay local, non-persistent, deterministic, and redacted-shape only", {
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
      issues.push(issue("platform-diagnostic-sink-stubs", "diagnostic_sink_redaction_missing", "native bridge API diagnostic sink cases must keep every sensitive category redacted", {
        platform: declaration.platform,
        ref: `${actual.caseIndex}:${actual.caseName}`,
      }));
    }
    for (const field of FORBIDDEN_FIELDS) {
      if (!actual.forbiddenFields.includes(field)) {
        issues.push(issue("platform-diagnostic-sink-stubs", "diagnostic_sink_redaction_missing", "native bridge API diagnostic sink cases must preserve forbidden-field redaction", {
          platform: declaration.platform,
          ref: `${actual.caseIndex}:${actual.caseName}:${field}`,
        }));
      }
      if (actual.allowedFields.includes(field)) {
        issues.push(issue("platform-diagnostic-sink-stubs", "diagnostic_sink_sensitive_field_present", "native bridge API diagnostic sink cases must not allow sensitive fields", {
          platform: declaration.platform,
          ref: `${actual.caseIndex}:${actual.caseName}:${field}`,
        }));
      }
    }
  }
}

function evaluatePlatformDeclaration(
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsIssue[],
) {
  const platform = declaration.platform;
  const nativePlatform = isNativePlatform(String(platform))
    ? (String(platform) as DeviceLifecycleTokenBootstrapNativePlatform)
    : null;
  if (declaration.v !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_STUBS_VERSION) {
    issues.push(issue("platform-diagnostic-sink-stubs", "diagnostic_sink_stubs_version_mismatch", "native bridge API diagnostic sink stubs version must stay canonical", { platform }));
  }
  if (declaration.kind !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_STUBS_KIND) {
    issues.push(issue("platform-diagnostic-sink-stubs", "diagnostic_sink_stubs_kind_mismatch", "native bridge API diagnostic sink stubs kind must stay canonical", { platform }));
  }
  if (declaration.stubsName !== `phantom-${platform}-token-bootstrap-local-confirmation-bridge-api-diagnostic-sink-stubs`) {
    issues.push(issue("platform-diagnostic-sink-stubs", "diagnostic_sink_stubs_name_mismatch", "native bridge API diagnostic sink stubs name must stay canonical", { platform }));
  }
  if (declaration.currentServerState !== "challenge_submit_public/disabled") {
    issues.push(issue("platform-diagnostic-sink-stubs", "invalid_current_state", "native bridge API diagnostic sink stubs must target disabled public token bootstrap state", { platform }));
  }
  if (declaration.publicTokenIssuance !== "disabled") {
    issues.push(issue("platform-diagnostic-sink-stubs", "public_issuance_enabled", "native bridge API diagnostic sink stubs must not enable token issuance", { platform }));
  }
  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(issue("platform-diagnostic-sink-stubs", "network_or_mutation_allowed", "native bridge API diagnostic sink stubs must not allow network access or production mutation", { platform }));
  }
  if (declaration.persistentStorageWrites !== "forbidden") {
    issues.push(issue("platform-diagnostic-sink-stubs", "persistent_storage_write_allowed", "native bridge API diagnostic sink stubs must not allow persistent storage writes", { platform }));
  }
  if (nativePlatform && JSON.stringify(declaration.telemetryRedactionHarness) !== JSON.stringify(expectedTelemetryRedactionHarness(nativePlatform))) {
    issues.push(issue("platform-diagnostic-sink-stubs", "telemetry_redaction_harness_mismatch", "native bridge API diagnostic sink stubs must consume canonical telemetry/redaction harness", { platform }));
  }

  evaluateDiagnosticSinkCases(declaration, issues);

  for (const forbiddenApi of FORBIDDEN_SINK_APIS) {
    if (!declaration.forbiddenSinkApis.includes(forbiddenApi)) {
      issues.push(issue("platform-diagnostic-sink-stubs", "diagnostic_sink_guard_missing", `native bridge API diagnostic sink stubs must forbid ${forbiddenApi}`, {
        platform,
        ref: forbiddenApi,
      }));
    }
  }

  for (const sourceFile of REQUIRED_SOURCE_FILES) {
    if (!declaration.sourceFiles.includes(sourceFile)) {
      issues.push(issue("platform-diagnostic-sink-stubs", "source_file_missing", `native bridge API diagnostic sink stubs source files must include ${sourceFile}`, {
        platform,
        ref: sourceFile,
      }));
    }
  }

  const expectedBindings = nativePlatform ? PLATFORM_BINDINGS[nativePlatform] : null;
  for (const key of [
    "telemetryRedactionHarnessSourceFile",
    "diagnosticSinkStubsSourceFile",
    "sharedDiagnosticSinkStubsRef",
    "telemetryRedactionHarnessRef",
    "diagnosticSinkInterface",
    "diagnosticSinkContractRef",
  ] as const) {
    if (!declaration.bindings?.[key] || (expectedBindings && declaration.bindings[key] !== expectedBindings[key])) {
      issues.push(issue("platform-diagnostic-sink-stubs", "binding_missing", `native bridge API diagnostic sink stubs binding ${key} must stay canonical`, {
        platform,
        ref: key,
      }));
    }
  }

  for (const guard of [
    "telemetryRedactionHarnessRequired",
    "localInMemorySinkOnly",
    "acceptsOnlyRedactedDiagnosticShape",
    "deterministicShapeOnly",
    "noNetworkTelemetry",
    "noPersistentTelemetry",
    "noCrashReportPayload",
    "noConsoleDump",
    "noFileWrite",
    "challengeSecretRedacted",
    "tokenMaterialRedacted",
    "privateKeyReferenceRedacted",
    "telegramAuthRedacted",
    "deviceIdentifyingMetadataRedacted",
    "noProductionMutation",
    "noPublicTokenIssuance",
  ] as const) {
    if (declaration.guards?.[guard] !== true) {
      issues.push(issue("platform-diagnostic-sink-stubs", "diagnostic_sink_guard_missing", `native bridge API diagnostic sink stubs guard ${guard} must be enabled`, {
        platform,
        ref: guard,
      }));
    }
  }
}

function evaluatePlatforms(
  declarations: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsDeclaration[],
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsIssue[],
) {
  const seen = new Set<string>();
  for (const declaration of declarations) {
    if (!isNativePlatform(String(declaration.platform))) {
      issues.push(issue("platform-diagnostic-sink-stubs", "unsupported_platform", `unsupported native bridge API diagnostic sink stubs platform ${declaration.platform}`, {
        platform: declaration.platform,
      }));
      continue;
    }
    if (seen.has(declaration.platform)) {
      issues.push(issue("platform-diagnostic-sink-stubs", "duplicate_platform", `duplicate native bridge API diagnostic sink stubs platform ${declaration.platform}`, {
        platform: declaration.platform,
      }));
    }
    seen.add(declaration.platform);
    evaluatePlatformDeclaration(declaration, issues);
  }

  for (const platform of DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS) {
    if (!seen.has(platform)) {
      issues.push(issue("platform-diagnostic-sink-stubs", "platform_missing", `native bridge API diagnostic sink stubs must include ${platform}`, { platform }));
    }
  }
}

function evaluateSources(
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsSourceSnapshot,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsIssue[],
) {
  const diagnosticSinkSources = requireSource(issues, "diagnostic-sink-source", sources.diagnostic_sink_sources);
  if (diagnosticSinkSources) {
    for (const marker of REQUIRED_DIAGNOSTIC_SINK_SOURCE_MARKERS) {
      if (!diagnosticSinkSources.includes(marker)) {
        issues.push(issue("diagnostic-sink-source", "diagnostic_sink_source_marker_missing", `diagnostic sink source must include ${marker}`, { ref: marker }));
      }
    }
    for (const marker of FORBIDDEN_DIAGNOSTIC_SINK_SOURCE_MARKERS) {
      if (diagnosticSinkSources.includes(marker)) {
        issues.push(issue("diagnostic-sink-source", "diagnostic_sink_source_forbidden_marker", `diagnostic sink source must not include ${marker}`, { ref: marker }));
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
  if (verifySource && !verifySource.includes('["run", "check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-stubs"]')) {
    issues.push(issue("verify-script", "verify_preflight_missing", "full verify must run native bridge API diagnostic sink stubs preflight"));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources.ci_workflow_source);
  if (ciSource) {
    if (!ciSource.includes("Run token bootstrap native-local-confirmation-bridge-api-diagnostic-sink-stubs preflight")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must expose native bridge API diagnostic sink stubs as a named preflight"));
    }
    if (!ciSource.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-stubs")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must run native bridge API diagnostic sink stubs preflight"));
    }
  }

  const deploySource = requireSource(issues, "deploy-script", sources.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_STUBS")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must expose native bridge API diagnostic sink stubs emergency override"));
    }
    if (!deploySource.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-stubs")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must run native bridge API diagnostic sink stubs preflight"));
    }
  }
}

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsReferenceDeclarations():
  readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsDeclaration[] {
  return DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.map((platform) => ({
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_STUBS_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_STUBS_KIND,
    platform,
    stubsName: `phantom-${platform}-token-bootstrap-local-confirmation-bridge-api-diagnostic-sink-stubs`,
    stubsMarker: "native_local_confirmation_bridge_api_diagnostic_sink_stubs",
    currentServerState: "challenge_submit_public/disabled",
    publicTokenIssuance: "disabled",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    telemetryRedactionHarness: expectedTelemetryRedactionHarness(platform),
    diagnosticSinkCases: REQUIRED_DIAGNOSTIC_SINK_CASES,
    forbiddenSinkApis: FORBIDDEN_SINK_APIS,
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: PLATFORM_BINDINGS[platform],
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
  }));
}

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsFixtureSet():
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_STUBS_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_STUBS_FIXTURE_SET_KIND,
    required_native_local_confirmation_bridge_api_telemetry_redaction_harness_status: "native_local_confirmation_bridge_api_telemetry_redaction_harness_ready",
    required_platforms: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
    required_telemetry_cases: REQUIRED_TELEMETRY_CASES,
    required_diagnostic_sink_cases: REQUIRED_DIAGNOSTIC_SINK_CASES,
    forbidden_sink_apis: FORBIDDEN_SINK_APIS,
    required_source_files: REQUIRED_SOURCE_FILES,
    required_diagnostic_sink_source_markers: REQUIRED_DIAGNOSTIC_SINK_SOURCE_MARKERS,
    forbidden_diagnostic_sink_source_markers: FORBIDDEN_DIAGNOSTIC_SINK_SOURCE_MARKERS,
    forbidden_current_public_markers: FORBIDDEN_CURRENT_PUBLIC_MARKERS,
    required_contract_markers: REQUIRED_CONTRACT_MARKERS,
    required_operations_markers: REQUIRED_OPERATIONS_MARKERS,
    negative_fixture_cases: [
      {
        name: "telemetry-harness-not-ready",
        expected_issue_statuses: ["native_local_confirmation_bridge_api_telemetry_redaction_harness_not_ready"],
      },
      {
        name: "missing-desktop-diagnostic-sink-stubs",
        expected_issue_statuses: ["platform_missing"],
      },
      {
        name: "android-diagnostic-sink-case-order-drift",
        expected_issue_statuses: ["diagnostic_sink_case_order_mismatch"],
      },
      {
        name: "ios-diagnostic-sink-network-enabled",
        expected_issue_statuses: ["diagnostic_sink_policy_mismatch"],
      },
      {
        name: "desktop-sensitive-field-allowed",
        expected_issue_statuses: ["diagnostic_sink_sensitive_field_present"],
      },
      {
        name: "missing-diagnostic-sink-source-marker",
        expected_issue_statuses: ["diagnostic_sink_source_marker_missing"],
      },
      {
        name: "forbidden-diagnostic-sink-source-crash-report",
        expected_issue_statuses: ["diagnostic_sink_source_forbidden_marker"],
      },
      {
        name: "current-public-runtime-marker",
        expected_issue_statuses: ["current_public_issuance_marker_forbidden"],
      },
    ],
  };
}

export function evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubs(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsInput,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsEvaluation {
  const issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsIssue[] = [];

  evaluateDependency(input, issues);
  evaluatePlatforms(input.diagnosticSinkStubs, issues);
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
    status: "native_local_confirmation_bridge_api_diagnostic_sink_stubs_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  };
}
