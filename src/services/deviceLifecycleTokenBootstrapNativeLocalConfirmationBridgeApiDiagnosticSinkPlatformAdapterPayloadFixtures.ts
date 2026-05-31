import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessReferenceDeclarations,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessEvaluation,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioTraceStep,
} from "./deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness.js";
import {
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
  type DeviceLifecycleTokenBootstrapNativePlatform,
} from "./deviceLifecycleTokenBootstrapNativeClientContract.js";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES_VERSION = 1;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-fixtures";
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURE_SET_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-fixture-set";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadSchemaExample {
  kind: string;
  requiredFields: readonly string[];
  forbiddenFields: readonly string[];
  canonical: Record<string, unknown>;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTraceStep {
  index: number;
  caseName: string;
  sourceScenarioTraceIndex: number;
  adapterEventName: string;
  scenarioEventName: string;
  request: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadSchemaExample;
  response: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadSchemaExample;
  localOnly: boolean;
  dropWithoutExport: boolean;
  platformOutput: "none" | "platform_api";
  sensitiveFieldsAbsent: readonly string[];
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureBindings {
  scenarioHarnessSourceFile: string;
  payloadFixtureSourceFile: string;
  sharedPayloadFixtureRef: string;
  platformScenarioHarnessRef: string;
  platformPayloadInterface: string;
  payloadSchemaRef: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureGuards {
  scenarioHarnessRequired: boolean;
  typedAdapterPayloads: boolean;
  deterministicPayloadTrace: boolean;
  payloadTraceBoundToScenarioTrace: boolean;
  payloadKindsStable: boolean;
  localInProcessOnly: boolean;
  acceptsOnlyRedactedDiagnosticSinkEvents: boolean;
  dropWithoutExportOnly: boolean;
  noPlatformOutput: boolean;
  noNetworkRequests: boolean;
  noProductionMutation: boolean;
  noPersistentStorageWrites: boolean;
  noTokenIssuance: boolean;
  noSecrets: boolean;
  noIdentifiers: boolean;
  noOsTelemetryHandles: boolean;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureDeclaration {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES_KIND | string;
  platform: DeviceLifecycleTokenBootstrapNativePlatform | string;
  fixtureName: string;
  fixtureMarker: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_fixtures" | string;
  currentServerState: "challenge_submit_public/disabled" | string;
  publicTokenIssuance: "disabled" | "enabled";
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  persistentStorageWrites: "forbidden" | "allowed";
  scenarioHarness: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessDeclaration;
  payloadTrace: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTraceStep[];
  deniedPayloadFields: readonly string[];
  sourceFiles: readonly string[];
  bindings: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureBindings;
  guards: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureGuards;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureIssueStatus =
  | "payload_fixtures_version_mismatch"
  | "payload_fixtures_kind_mismatch"
  | "payload_fixtures_name_mismatch"
  | "invalid_current_state"
  | "public_issuance_enabled"
  | "network_or_mutation_allowed"
  | "persistent_storage_write_allowed"
  | "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_scenario_harness_missing"
  | "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_scenario_harness_not_ready"
  | "scenario_harness_mismatch"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "payload_trace_missing"
  | "payload_trace_order_mismatch"
  | "payload_trace_policy_mismatch"
  | "adapter_payload_kind_mismatch"
  | "adapter_payload_required_field_missing"
  | "forbidden_payload_field_present"
  | "denied_payload_field_missing"
  | "source_file_missing"
  | "binding_missing"
  | "payload_guard_missing"
  | "source_missing"
  | "payload_source_marker_missing"
  | "payload_source_forbidden_marker"
  | "current_public_issuance_marker_forbidden"
  | "contract_marker_missing"
  | "operations_marker_missing"
  | "verify_preflight_missing"
  | "ci_preflight_missing"
  | "deploy_preflight_missing";

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureComponent =
  | "bridge-api-diagnostic-sink-platform-adapter-payload-fixtures"
  | "native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-scenario-harness"
  | "platform-diagnostic-sink-adapter-payload-fixtures"
  | "payload-fixture-source"
  | "current-public-server"
  | "contract-document"
  | "operations-runbook"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureIssue {
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureComponent;
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureIssueStatus;
  detail: string;
  platform?: DeviceLifecycleTokenBootstrapNativePlatform | string;
  ref?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureSourceSnapshot {
  current_public_server_source?: string;
  payload_fixture_sources?: string;
  contract_document_source?: string;
  operations_runbook_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureInput {
  payloadFixtures: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureDeclaration[];
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureSourceSnapshot;
  native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_scenario_harness_evaluation?:
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessEvaluation;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureEvaluation =
  | {
      status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_fixtures_ready";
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
      issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureIssue[];
    };

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureNegativeCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureIssueStatus[];
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureSet {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURE_SET_KIND;
  required_native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_scenario_harness_status:
    "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_scenario_harness_ready";
  required_platforms: readonly DeviceLifecycleTokenBootstrapNativePlatform[];
  required_payload_trace: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTraceStep[];
  denied_payload_fields: readonly string[];
  required_source_files: readonly string[];
  required_payload_source_markers: readonly string[];
  forbidden_payload_source_markers: readonly string[];
  forbidden_current_public_markers: readonly string[];
  required_contract_markers: readonly string[];
  required_operations_markers: readonly string[];
  negative_fixture_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureNegativeCase[];
}

const ABSENT_PAYLOAD_FIELDS = [
  "challenge_secret",
  "challenge_nonce",
  "challenge_ref",
  "signed_envelope",
  "plaintext_lifecycle_token",
  "lifecycle_auth_token",
  "token_hash",
  "signing_private_key",
  "device_private_key",
  "private_key_ref",
  "telegram_init_data",
  "telegram_user_id",
  "bot_token",
  "account_id",
  "user_id",
  "device_id",
  "session_id",
  "ip_address",
  "user_agent",
  "os_telemetry_handle",
  "crash_report_handle",
  "console_handle",
  "file_handle",
  "clipboard_handle",
  "debug_handle",
  "network_request",
  "mutation_request",
  "issuance_request",
  "public_token_issuance",
] as const;

const REFERENCE_SCENARIO_HARNESSES = createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessReferenceDeclarations();
const REQUIRED_SCENARIO_TRACE = REFERENCE_SCENARIO_HARNESSES[0]?.scenarioTrace ?? [];

function payloadExample(
  kind: string,
  requiredFields: readonly string[],
  canonical: Record<string, unknown>,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadSchemaExample {
  return {
    kind,
    requiredFields,
    forbiddenFields: ABSENT_PAYLOAD_FIELDS,
    canonical: {
      payload_kind: kind,
      ...canonical,
    },
  };
}

function payloadTraceStep(
  source: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioTraceStep,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTraceStep {
  return {
    index: source.index,
    caseName: `${source.caseName}_payload`,
    sourceScenarioTraceIndex: source.index,
    adapterEventName: source.adapterEventName,
    scenarioEventName: source.scenarioEventName,
    request: payloadExample(
      "redacted_diagnostic_sink_platform_adapter_request",
      ["payload_kind", "trace_index", "adapter_event_name", "scenario_event_name", "adapter_call", "redacted_event", "allowed_fields", "forbidden_fields", "local_only"],
      {
        trace_index: source.index,
        adapter_event_name: source.adapterEventName,
        scenario_event_name: source.scenarioEventName,
        adapter_call: source.adapterCall,
        redacted_event: {
          event: source.sinkEventName,
          platform: "native",
          phase: "diagnostic_sink_platform_adapter",
          callback: source.adapterCall,
          case_name: source.caseName,
          status: "redacted",
          severity: "debug",
          retry_policy: "none",
          rollback_target: "disabled",
          redaction_version: 1,
          correlation_scope: "local",
        },
        allowed_fields: source.allowedFields,
        forbidden_fields: source.forbiddenFields,
        local_only: true,
      },
    ),
    response: payloadExample(
      "redacted_diagnostic_sink_platform_adapter_drop_response",
      ["payload_kind", "trace_index", "outcome", "dropped_without_export", "platform_output", "denied_outputs"],
      {
        trace_index: source.index,
        outcome: "dropped_without_export",
        dropped_without_export: true,
        platform_output: "none",
        os_telemetry_side_effects: "forbidden",
        denied_outputs: [
          "os_network_telemetry_call",
          "os_crash_reporting_call",
          "os_console_dump_call",
          "os_file_write_call",
          "os_clipboard_export_call",
          "os_debug_export_call",
          "background_upload_call",
        ],
      },
    ),
    localOnly: true,
    dropWithoutExport: true,
    platformOutput: "none",
    sensitiveFieldsAbsent: ABSENT_PAYLOAD_FIELDS,
  };
}

const REQUIRED_PAYLOAD_TRACE = REQUIRED_SCENARIO_TRACE.map(payloadTraceStep) as
  readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTraceStep[];

const REQUIRED_SOURCE_FILES = [
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
] as const;

const REQUIRED_PAYLOAD_SOURCE_MARKERS = [
  "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_fixtures",
  "TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES",
  "typed_bridge_api_diagnostic_sink_platform_adapter_payload_fixtures",
  "diagnostic_sink_platform_adapter_payload_trace",
  "platform_adapter_scenario_harness_required",
  "redacted_adapter_payload",
  "sensitive_fields_absent",
  "no_identifier_fields",
  "no_os_handle_fields",
  "drop_without_export",
  "challenge_submit_public/disabled",
  "no_public_token_issuance",
] as const;

const FORBIDDEN_PAYLOAD_SOURCE_MARKERS = [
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
  "accountId:",
  "userId:",
  "sessionId:",
  "ipAddress:",
  "userAgent:",
  "osTelemetryHandle:",
  "crashReportHandle:",
  "fileHandle:",
  "clipboardHandle:",
  "debugHandle:",
  "mutationRequest:",
  "issuanceRequest:",
  "public_token_issuance:",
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
  "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_fixtures",
  "typed native bridge API diagnostic sink platform adapter payload fixtures",
  "checked diagnostic sink platform adapter scenario harness",
  "challenge_submit_public/disabled",
  "redacted adapter payload",
  "sensitive fields absent",
  "no identifier fields",
  "no OS telemetry handles",
  "drop-without-export",
  "no public token issuance",
] as const;

const REQUIRED_OPERATIONS_MARKERS = [
  "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_fixtures",
  "npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-fixtures",
  "CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES=0",
  "typed native bridge API diagnostic sink platform adapter payload fixtures",
  "challenge_submit_public/disabled",
] as const;

const PLATFORM_PAYLOAD_FIXTURE_SOURCE_FILES: Record<DeviceLifecycleTokenBootstrapNativePlatform, string> = {
  android: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
  ios: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
  desktop: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
};

const PLATFORM_SCENARIO_SOURCE_FILES: Record<DeviceLifecycleTokenBootstrapNativePlatform, string> = {
  android: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
  ios: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
  desktop: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
};

const PLATFORM_PAYLOAD_INTERFACES: Record<DeviceLifecycleTokenBootstrapNativePlatform, string> = {
  android: "AndroidNativeLocalConfirmationDiagnosticSinkPlatformAdapterPayloadFixtures",
  ios: "IosNativeLocalConfirmationDiagnosticSinkPlatformAdapterPayloadFixtures",
  desktop: "DesktopNativeLocalConfirmationDiagnosticSinkPlatformAdapterPayloadFixtures",
};

const PLATFORM_BINDINGS: Record<DeviceLifecycleTokenBootstrapNativePlatform, DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureBindings> = {
  android: {
    scenarioHarnessSourceFile: PLATFORM_SCENARIO_SOURCE_FILES.android,
    payloadFixtureSourceFile: PLATFORM_PAYLOAD_FIXTURE_SOURCE_FILES.android,
    sharedPayloadFixtureRef: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
    platformScenarioHarnessRef: PLATFORM_SCENARIO_SOURCE_FILES.android,
    platformPayloadInterface: PLATFORM_PAYLOAD_INTERFACES.android,
    payloadSchemaRef: "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES.md#payload-trace",
  },
  ios: {
    scenarioHarnessSourceFile: PLATFORM_SCENARIO_SOURCE_FILES.ios,
    payloadFixtureSourceFile: PLATFORM_PAYLOAD_FIXTURE_SOURCE_FILES.ios,
    sharedPayloadFixtureRef: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
    platformScenarioHarnessRef: PLATFORM_SCENARIO_SOURCE_FILES.ios,
    platformPayloadInterface: PLATFORM_PAYLOAD_INTERFACES.ios,
    payloadSchemaRef: "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES.md#payload-trace",
  },
  desktop: {
    scenarioHarnessSourceFile: PLATFORM_SCENARIO_SOURCE_FILES.desktop,
    payloadFixtureSourceFile: PLATFORM_PAYLOAD_FIXTURE_SOURCE_FILES.desktop,
    sharedPayloadFixtureRef: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
    platformScenarioHarnessRef: PLATFORM_SCENARIO_SOURCE_FILES.desktop,
    platformPayloadInterface: PLATFORM_PAYLOAD_INTERFACES.desktop,
    payloadSchemaRef: "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES.md#payload-trace",
  },
};

function issue(
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureComponent,
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureIssueStatus,
  detail: string,
  extras: Partial<Omit<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureIssue, "component" | "status" | "detail">> = {},
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureIssue {
  return { component, status, detail, ...extras };
}

function isNativePlatform(value: string): value is DeviceLifecycleTokenBootstrapNativePlatform {
  return DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.includes(value as DeviceLifecycleTokenBootstrapNativePlatform);
}

function requireSource(
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureIssue[],
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureComponent,
  source: string | undefined,
): string | null {
  if (!source) {
    issues.push(issue(component, "source_missing", `${component} source is required for diagnostic sink platform adapter payload fixture checks`));
    return null;
  }
  return source;
}

function expectedScenarioHarness(platform: DeviceLifecycleTokenBootstrapNativePlatform):
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessDeclaration {
  return REFERENCE_SCENARIO_HARNESSES.find((declaration) => declaration.platform === platform)!;
}

function hasOwnRecursive(value: unknown, field: string): boolean {
  if (!value || typeof value !== "object") {
    return false;
  }
  if (Object.prototype.hasOwnProperty.call(value, field)) {
    return true;
  }
  if (Array.isArray(value)) {
    return value.some((item) => hasOwnRecursive(item, field));
  }
  return Object.values(value).some((item) => hasOwnRecursive(item, field));
}

function traceShape(trace: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTraceStep[]) {
  return trace.map((step) => ({
    index: step.index,
    caseName: step.caseName,
    sourceScenarioTraceIndex: step.sourceScenarioTraceIndex,
    adapterEventName: step.adapterEventName,
    scenarioEventName: step.scenarioEventName,
    requestKind: step.request.kind,
    responseKind: step.response.kind,
    localOnly: step.localOnly,
    dropWithoutExport: step.dropWithoutExport,
    platformOutput: step.platformOutput,
  }));
}

function evaluateDependency(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureInput,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureIssue[],
) {
  if (!input.native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_scenario_harness_evaluation) {
    issues.push(issue(
      "native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-scenario-harness",
      "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_scenario_harness_missing",
      "diagnostic sink platform adapter payload fixtures must depend on scenario harness readiness",
    ));
    return;
  }

  if (
    input.native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_scenario_harness_evaluation.status !==
    "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_scenario_harness_ready"
  ) {
    issues.push(issue(
      "native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-scenario-harness",
      "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_scenario_harness_not_ready",
      "diagnostic sink platform adapter scenario harness must be ready before payload fixtures are accepted",
    ));
  }
}

function evaluatePayloadTrace(
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureIssue[],
) {
  if (!declaration.payloadTrace || declaration.payloadTrace.length === 0) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-fixtures", "payload_trace_missing", "diagnostic sink platform adapter payload fixtures must include a payload trace", { platform: declaration.platform }));
    return;
  }

  if (JSON.stringify(traceShape(declaration.payloadTrace)) !== JSON.stringify(traceShape(REQUIRED_PAYLOAD_TRACE))) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-fixtures", "payload_trace_order_mismatch", "diagnostic sink platform adapter payload fixture trace must stay canonical", { platform: declaration.platform }));
  }

  const expectedByIndex = new Map<number, DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTraceStep>(
    REQUIRED_PAYLOAD_TRACE.map((step) => [step.index, step]),
  );
  for (const step of declaration.payloadTrace) {
    const expected = expectedByIndex.get(step.index);
    if (!expected) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-fixtures", "payload_trace_order_mismatch", "diagnostic sink platform adapter payload fixture step index is not canonical", {
        platform: declaration.platform,
        ref: String(step.index),
      }));
      continue;
    }

    if (step.localOnly !== true || step.dropWithoutExport !== true || step.platformOutput !== "none") {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-fixtures", "payload_trace_policy_mismatch", "diagnostic sink platform adapter payload fixtures must stay local, drop without export, and produce no platform output", {
        platform: declaration.platform,
        ref: `${step.index}:${step.caseName}`,
      }));
    }

    if (step.request.kind !== expected.request.kind || step.response.kind !== expected.response.kind) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-fixtures", "adapter_payload_kind_mismatch", "diagnostic sink platform adapter payload kinds must stay canonical", {
        platform: declaration.platform,
        ref: `${step.index}:${step.caseName}`,
      }));
    }

    for (const field of step.request.requiredFields) {
      if (!hasOwnRecursive(step.request.canonical, field)) {
        issues.push(issue("platform-diagnostic-sink-adapter-payload-fixtures", "adapter_payload_required_field_missing", "diagnostic sink platform adapter request payload is missing a required field", {
          platform: declaration.platform,
          ref: `${step.index}:request:${field}`,
        }));
      }
    }

    for (const field of step.response.requiredFields) {
      if (!hasOwnRecursive(step.response.canonical, field)) {
        issues.push(issue("platform-diagnostic-sink-adapter-payload-fixtures", "adapter_payload_required_field_missing", "diagnostic sink platform adapter response payload is missing a required field", {
          platform: declaration.platform,
          ref: `${step.index}:response:${field}`,
        }));
      }
    }

    for (const field of ABSENT_PAYLOAD_FIELDS) {
      if (
        !step.sensitiveFieldsAbsent.includes(field) ||
        step.request.forbiddenFields.includes(field) !== true ||
        step.response.forbiddenFields.includes(field) !== true ||
        hasOwnRecursive(step.request.canonical, field) ||
        hasOwnRecursive(step.response.canonical, field)
      ) {
        issues.push(issue("platform-diagnostic-sink-adapter-payload-fixtures", "forbidden_payload_field_present", `diagnostic sink platform adapter payload fixture must not expose ${field}`, {
          platform: declaration.platform,
          ref: `${step.index}:${field}`,
        }));
      }
    }
  }
}

function evaluatePlatformDeclaration(
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureIssue[],
) {
  const platform = declaration.platform;
  const nativePlatform = isNativePlatform(String(platform))
    ? (String(platform) as DeviceLifecycleTokenBootstrapNativePlatform)
    : null;
  if (declaration.v !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES_VERSION) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-fixtures", "payload_fixtures_version_mismatch", "diagnostic sink platform adapter payload fixtures version mismatch", { platform }));
  }
  if (declaration.kind !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES_KIND) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-fixtures", "payload_fixtures_kind_mismatch", "diagnostic sink platform adapter payload fixtures kind mismatch", { platform }));
  }
  if (declaration.fixtureName !== `phantom-${platform}-token-bootstrap-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-fixtures`) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-fixtures", "payload_fixtures_name_mismatch", "diagnostic sink platform adapter payload fixtures name mismatch", { platform }));
  }
  if (declaration.currentServerState !== "challenge_submit_public/disabled") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-fixtures", "invalid_current_state", "diagnostic sink platform adapter payload fixtures must describe disabled public bootstrap state", { platform }));
  }
  if (declaration.publicTokenIssuance !== "disabled") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-fixtures", "public_issuance_enabled", "diagnostic sink platform adapter payload fixtures must not enable public token issuance", { platform }));
  }
  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-fixtures", "network_or_mutation_allowed", "diagnostic sink platform adapter payload fixtures must not allow network access or production mutation", { platform }));
  }
  if (declaration.persistentStorageWrites !== "forbidden") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-fixtures", "persistent_storage_write_allowed", "diagnostic sink platform adapter payload fixtures must not write persistent storage", { platform }));
  }
  if (nativePlatform && JSON.stringify(declaration.scenarioHarness) !== JSON.stringify(expectedScenarioHarness(nativePlatform))) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-fixtures", "scenario_harness_mismatch", "diagnostic sink platform adapter payload fixtures must consume the checked scenario harness declaration", { platform }));
  }
  if (nativePlatform && JSON.stringify(declaration.bindings) !== JSON.stringify(PLATFORM_BINDINGS[nativePlatform])) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-fixtures", "binding_missing", `${nativePlatform} diagnostic sink platform adapter payload fixture bindings must remain canonical`, { platform }));
  }

  evaluatePayloadTrace(declaration, issues);

  for (const field of ABSENT_PAYLOAD_FIELDS) {
    if (!declaration.deniedPayloadFields.includes(field)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-fixtures", "denied_payload_field_missing", `diagnostic sink platform adapter payload fixtures must deny ${field}`, {
        platform,
        ref: field,
      }));
    }
  }

  for (const sourceFile of REQUIRED_SOURCE_FILES) {
    if (!declaration.sourceFiles.includes(sourceFile)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-fixtures", "source_file_missing", `diagnostic sink platform adapter payload fixtures must reference ${sourceFile}`, {
        platform,
        ref: sourceFile,
      }));
    }
  }

  const guards = declaration.guards;
  if (
    !guards?.scenarioHarnessRequired ||
    !guards.typedAdapterPayloads ||
    !guards.deterministicPayloadTrace ||
    !guards.payloadTraceBoundToScenarioTrace ||
    !guards.payloadKindsStable ||
    !guards.localInProcessOnly ||
    !guards.acceptsOnlyRedactedDiagnosticSinkEvents ||
    !guards.dropWithoutExportOnly ||
    !guards.noPlatformOutput ||
    !guards.noNetworkRequests ||
    !guards.noProductionMutation ||
    !guards.noPersistentStorageWrites ||
    !guards.noTokenIssuance ||
    !guards.noSecrets ||
    !guards.noIdentifiers ||
    !guards.noOsTelemetryHandles
  ) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-fixtures", "payload_guard_missing", "diagnostic sink platform adapter payload fixture guards must all be true", { platform }));
  }
}

function evaluatePlatformDeclarations(
  declarations: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureDeclaration[],
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureIssue[],
) {
  const seen = new Set<string>();
  for (const declaration of declarations) {
    if (!isNativePlatform(String(declaration.platform))) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-fixtures", "unsupported_platform", `unsupported diagnostic sink platform adapter payload fixtures platform ${declaration.platform}`, { platform: declaration.platform }));
      continue;
    }
    if (seen.has(declaration.platform)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-fixtures", "duplicate_platform", `duplicate diagnostic sink platform adapter payload fixtures platform ${declaration.platform}`, { platform: declaration.platform }));
    }
    seen.add(declaration.platform);
    evaluatePlatformDeclaration(declaration, issues);
  }

  for (const platform of DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS) {
    if (!seen.has(platform)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-fixtures", "platform_missing", `diagnostic sink platform adapter payload fixtures must include ${platform}`, { platform }));
    }
  }
}

function evaluateSources(
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureSourceSnapshot,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureIssue[],
) {
  const payloadFixtureSources = requireSource(issues, "payload-fixture-source", sources.payload_fixture_sources);
  if (payloadFixtureSources) {
    for (const marker of REQUIRED_PAYLOAD_SOURCE_MARKERS) {
      if (!payloadFixtureSources.includes(marker)) {
        issues.push(issue("payload-fixture-source", "payload_source_marker_missing", `payload fixture source must include ${marker}`, { ref: marker }));
      }
    }
    for (const marker of FORBIDDEN_PAYLOAD_SOURCE_MARKERS) {
      if (payloadFixtureSources.includes(marker)) {
        issues.push(issue("payload-fixture-source", "payload_source_forbidden_marker", `payload fixture source must not include ${marker}`, { ref: marker }));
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
  if (verifySource && !verifySource.includes('["run", "check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-fixtures"]')) {
    issues.push(issue("verify-script", "verify_preflight_missing", "full verify must run diagnostic sink platform adapter payload fixtures preflight"));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources.ci_workflow_source);
  if (ciSource) {
    if (!ciSource.includes("Run token bootstrap native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-fixtures preflight")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must expose diagnostic sink platform adapter payload fixtures as a named preflight"));
    }
    if (!ciSource.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-fixtures")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must run diagnostic sink platform adapter payload fixtures preflight"));
    }
  }

  const deploySource = requireSource(issues, "deploy-script", sources.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must expose diagnostic sink platform adapter payload fixtures emergency override"));
    }
    if (!deploySource.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-fixtures")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must run diagnostic sink platform adapter payload fixtures preflight"));
    }
  }
}

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReferenceFixtures():
  readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureDeclaration[] {
  return DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.map((platform) => ({
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES_KIND,
    platform,
    fixtureName: `phantom-${platform}-token-bootstrap-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-fixtures`,
    fixtureMarker: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_fixtures",
    currentServerState: "challenge_submit_public/disabled",
    publicTokenIssuance: "disabled",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    scenarioHarness: expectedScenarioHarness(platform),
    payloadTrace: REQUIRED_PAYLOAD_TRACE,
    deniedPayloadFields: ABSENT_PAYLOAD_FIELDS,
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: PLATFORM_BINDINGS[platform],
    guards: {
      scenarioHarnessRequired: true,
      typedAdapterPayloads: true,
      deterministicPayloadTrace: true,
      payloadTraceBoundToScenarioTrace: true,
      payloadKindsStable: true,
      localInProcessOnly: true,
      acceptsOnlyRedactedDiagnosticSinkEvents: true,
      dropWithoutExportOnly: true,
      noPlatformOutput: true,
      noNetworkRequests: true,
      noProductionMutation: true,
      noPersistentStorageWrites: true,
      noTokenIssuance: true,
      noSecrets: true,
      noIdentifiers: true,
      noOsTelemetryHandles: true,
    },
  }));
}

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureSet():
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURE_SET_KIND,
    required_native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_scenario_harness_status:
      "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_scenario_harness_ready",
    required_platforms: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
    required_payload_trace: REQUIRED_PAYLOAD_TRACE,
    denied_payload_fields: ABSENT_PAYLOAD_FIELDS,
    required_source_files: REQUIRED_SOURCE_FILES,
    required_payload_source_markers: REQUIRED_PAYLOAD_SOURCE_MARKERS,
    forbidden_payload_source_markers: FORBIDDEN_PAYLOAD_SOURCE_MARKERS,
    forbidden_current_public_markers: FORBIDDEN_CURRENT_PUBLIC_MARKERS,
    required_contract_markers: REQUIRED_CONTRACT_MARKERS,
    required_operations_markers: REQUIRED_OPERATIONS_MARKERS,
    negative_fixture_cases: [
      {
        name: "scenario-harness-not-ready",
        expected_issue_statuses: ["native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_scenario_harness_not_ready"],
      },
      {
        name: "missing-desktop-payload-fixtures",
        expected_issue_statuses: ["platform_missing"],
      },
      {
        name: "android-payload-order-drift",
        expected_issue_statuses: ["payload_trace_order_mismatch"],
      },
      {
        name: "ios-adapter-payload-kind-drift",
        expected_issue_statuses: ["adapter_payload_kind_mismatch", "payload_trace_order_mismatch"],
      },
      {
        name: "desktop-identifier-leak",
        expected_issue_statuses: ["forbidden_payload_field_present"],
      },
      {
        name: "android-os-handle-leak",
        expected_issue_statuses: ["forbidden_payload_field_present"],
      },
      {
        name: "missing-denied-payload-field",
        expected_issue_statuses: ["denied_payload_field_missing"],
      },
      {
        name: "missing-payload-source-marker",
        expected_issue_statuses: ["payload_source_marker_missing"],
      },
      {
        name: "forbidden-payload-source-os-handle",
        expected_issue_statuses: ["payload_source_forbidden_marker"],
      },
      {
        name: "current-public-runtime-marker",
        expected_issue_statuses: ["current_public_issuance_marker_forbidden"],
      },
    ],
  };
}

export function evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureInput,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureEvaluation {
  const issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureIssue[] = [];

  evaluateDependency(input, issues);
  evaluatePlatformDeclarations(input.payloadFixtures, issues);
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
    status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_fixtures_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  };
}
