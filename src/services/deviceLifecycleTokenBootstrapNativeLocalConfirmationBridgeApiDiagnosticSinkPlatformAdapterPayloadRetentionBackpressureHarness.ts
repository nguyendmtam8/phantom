import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessReferenceDeclarations,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionCase,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessEvaluation,
} from "./deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.js";
import {
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
  type DeviceLifecycleTokenBootstrapNativePlatform,
} from "./deviceLifecycleTokenBootstrapNativeClientContract.js";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS_VERSION = 1;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness";
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS_FIXTURE_SET_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness-fixture-set";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureCase {
  caseName: string;
  index: number;
  sourceTelemetryCaseIndex: number;
  sourceFailureCaseIndex: number;
  sourceReplayCaseIndex: number;
  sourcePayloadTraceIndex: number;
  adapterEventName: string;
  scenarioEventName: string;
  diagnosticPayloadKind: string;
  retentionScope: "volatile_in_memory_process_only" | string;
  retentionQueueName: "redacted_diagnostic_payload_local_ring" | string;
  maxBufferedPayloads: 8 | number;
  maxPayloadBytes: 1024 | number;
  retentionTtlMs: 300000 | number;
  overflowPolicy: "drop_newest_without_export" | string;
  overflowResult: "dropped_locally_with_backpressure_signal" | string;
  backpressureSignal: "deterministic_backpressure_signal" | string;
  dropReason: "diagnostic_payload_buffer_full" | string;
  localOnly: boolean;
  inMemoryOnly: boolean;
  boundedRetention: boolean;
  deterministicOverflow: boolean;
  dropWithoutExport: boolean;
  noPersistentStorageWrites: boolean;
  noExport: boolean;
  noOsTelemetry: boolean;
  noNetworkRequests: boolean;
  noProductionMutation: boolean;
  noTokenIssuance: boolean;
  noPublicTokenIssuance: boolean;
  noIdentifierFields: boolean;
  noOsHandleFields: boolean;
  noTokenMaterial: boolean;
  noPrivateKeyReference: boolean;
  noTelegramAuthArtifact: boolean;
  sensitiveFieldsAbsent: readonly string[];
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessBindings {
  telemetryRedactionHarnessSourceFile: string;
  retentionBackpressureHarnessSourceFile: string;
  sharedRetentionBackpressureHarnessRef: string;
  telemetryRedactionHarnessRef: string;
  payloadRetentionInterface: string;
  retentionContractRef: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessGuards {
  telemetryRedactionHarnessRequired: boolean;
  retentionCasesMirrorTelemetryCases: boolean;
  boundedInMemoryRetention: boolean;
  maxBufferedPayloadsPinned: boolean;
  maxPayloadBytesPinned: boolean;
  retentionTtlPinned: boolean;
  deterministicDropOnOverflow: boolean;
  backpressureSignalPinned: boolean;
  localInProcessOnly: boolean;
  inMemoryOnly: boolean;
  noPersistentStorageWrites: boolean;
  noExport: boolean;
  noOsTelemetry: boolean;
  noNetworkRequests: boolean;
  noProductionMutation: boolean;
  noTokenIssuance: boolean;
  noIdentifiers: boolean;
  noOsTelemetryHandles: boolean;
  noTokenMaterial: boolean;
  noPrivateKeyReferences: boolean;
  noTelegramAuthArtifacts: boolean;
  noBackgroundUpload: boolean;
  noPublicTokenIssuance: boolean;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessDeclaration {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS_KIND | string;
  platform: DeviceLifecycleTokenBootstrapNativePlatform | string;
  harnessName: string;
  harnessMarker: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness" | string;
  currentServerState: "challenge_submit_public/disabled" | string;
  publicTokenIssuance: "disabled" | "enabled";
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  persistentStorageWrites: "forbidden" | "allowed";
  bridgeTransport: "local_in_process_native_bridge" | string;
  telemetryRedactionHarness: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessDeclaration;
  retentionCases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureCase[];
  forbiddenRetentionActions: readonly string[];
  forbiddenRetentionFields: readonly string[];
  sourceFiles: readonly string[];
  bindings: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessBindings;
  guards: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessGuards;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessIssueStatus =
  | "retention_backpressure_harness_version_mismatch"
  | "retention_backpressure_harness_kind_mismatch"
  | "retention_backpressure_harness_name_mismatch"
  | "invalid_current_state"
  | "public_issuance_enabled"
  | "network_or_mutation_allowed"
  | "persistent_storage_write_allowed"
  | "invalid_bridge_transport"
  | "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness_missing"
  | "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness_not_ready"
  | "payload_telemetry_redaction_harness_mismatch"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "retention_case_missing"
  | "retention_case_order_mismatch"
  | "retention_case_policy_mismatch"
  | "retention_export_present"
  | "retention_persistence_present"
  | "retention_os_telemetry_present"
  | "retention_mutation_present"
  | "retention_issuance_present"
  | "retention_identifier_present"
  | "retention_os_handle_present"
  | "retention_redaction_missing"
  | "source_file_missing"
  | "binding_missing"
  | "retention_backpressure_guard_missing"
  | "source_missing"
  | "retention_source_marker_missing"
  | "retention_source_forbidden_marker"
  | "current_public_issuance_marker_forbidden"
  | "contract_marker_missing"
  | "operations_marker_missing"
  | "verify_preflight_missing"
  | "ci_preflight_missing"
  | "deploy_preflight_missing";

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessComponent =
  | "bridge-api-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness"
  | "native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness"
  | "platform-diagnostic-sink-adapter-payload-retention-backpressure-harness"
  | "retention-backpressure-source"
  | "current-public-server"
  | "contract-document"
  | "operations-runbook"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessIssue {
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessComponent;
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessIssueStatus;
  detail: string;
  platform?: DeviceLifecycleTokenBootstrapNativePlatform | string;
  ref?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessSourceSnapshot {
  current_public_server_source?: string;
  retention_backpressure_sources?: string;
  contract_document_source?: string;
  operations_runbook_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessInput {
  retentionBackpressureHarnesses: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessDeclaration[];
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessSourceSnapshot;
  native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness_evaluation?:
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessEvaluation;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessEvaluation =
  | {
      status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness_ready";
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
      issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessIssue[];
    };

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessNegativeCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessIssueStatus[];
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessFixtureSet {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS_FIXTURE_SET_KIND;
  required_native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness_status:
    "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness_ready";
  required_platforms: readonly DeviceLifecycleTokenBootstrapNativePlatform[];
  required_telemetry_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionCase[];
  required_retention_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureCase[];
  forbidden_retention_actions: readonly string[];
  forbidden_retention_fields: readonly string[];
  required_source_files: readonly string[];
  required_retention_source_markers: readonly string[];
  forbidden_retention_source_markers: readonly string[];
  forbidden_current_public_markers: readonly string[];
  required_contract_markers: readonly string[];
  required_operations_markers: readonly string[];
  negative_fixture_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessNegativeCase[];
}

const REQUIRED_TELEMETRY_FIXTURE_SET =
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessFixtureSet();
const REQUIRED_TELEMETRY_CASES = REQUIRED_TELEMETRY_FIXTURE_SET.required_telemetry_cases;
const REDACTED_RETENTION_FIELDS = REQUIRED_TELEMETRY_FIXTURE_SET.forbidden_telemetry_fields;

function retentionCaseFromTelemetryCase(
  source: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionCase,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureCase {
  return {
    caseName: `bounded_retention_${source.caseName}`,
    index: source.index,
    sourceTelemetryCaseIndex: source.index,
    sourceFailureCaseIndex: source.sourceFailureCaseIndex,
    sourceReplayCaseIndex: source.sourceReplayCaseIndex,
    sourcePayloadTraceIndex: source.sourcePayloadTraceIndex,
    adapterEventName: source.adapterEventName,
    scenarioEventName: source.scenarioEventName,
    diagnosticPayloadKind: source.diagnosticPayloadKind,
    retentionScope: "volatile_in_memory_process_only",
    retentionQueueName: "redacted_diagnostic_payload_local_ring",
    maxBufferedPayloads: 8,
    maxPayloadBytes: 1024,
    retentionTtlMs: 300000,
    overflowPolicy: "drop_newest_without_export",
    overflowResult: "dropped_locally_with_backpressure_signal",
    backpressureSignal: "deterministic_backpressure_signal",
    dropReason: "diagnostic_payload_buffer_full",
    localOnly: true,
    inMemoryOnly: true,
    boundedRetention: true,
    deterministicOverflow: true,
    dropWithoutExport: true,
    noPersistentStorageWrites: true,
    noExport: true,
    noOsTelemetry: true,
    noNetworkRequests: true,
    noProductionMutation: true,
    noTokenIssuance: true,
    noPublicTokenIssuance: true,
    noIdentifierFields: true,
    noOsHandleFields: true,
    noTokenMaterial: true,
    noPrivateKeyReference: true,
    noTelegramAuthArtifact: true,
    sensitiveFieldsAbsent: REDACTED_RETENTION_FIELDS,
  };
}

const REQUIRED_RETENTION_CASES = REQUIRED_TELEMETRY_CASES.map(retentionCaseFromTelemetryCase) as
  readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureCase[];

const FORBIDDEN_RETENTION_ACTIONS = [
  "os_network_telemetry_call",
  "os_crash_reporting_call",
  "os_console_dump_call",
  "os_file_write_call",
  "os_clipboard_export_call",
  "os_debug_export_call",
  "background_upload_call",
  "network_request",
  "production_mutation",
  "persistent_storage_write",
  "database_write",
  "file_write",
  "mutation_request",
  "issuance_request",
  "public_token_issuance",
  "identifier_export",
  "os_handle_export",
  "payload_export",
  "diagnostic_export",
  "raw_payload_export",
  "unbounded_queue_growth",
] as const;

const REQUIRED_SOURCE_FILES = [
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
] as const;

const REQUIRED_RETENTION_SOURCE_MARKERS = [
  "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness",
  "TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS",
  "typed_bridge_api_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness",
  "diagnostic_sink_platform_adapter_payload_retention_cases",
  "payload_telemetry_redaction_harness_required",
  "volatile_in_memory_process_only",
  "redacted_diagnostic_payload_local_ring",
  "max_buffered_payloads",
  "max_payload_bytes",
  "retention_ttl_ms",
  "drop_newest_without_export",
  "dropped_locally_with_backpressure_signal",
  "deterministic_backpressure_signal",
  "bounded_in_memory_retention",
  "no_persistent_storage_writes",
  "no_export",
  "no_os_telemetry",
  "challenge_submit_public/disabled",
  "no_public_token_issuance",
] as const;

const FORBIDDEN_RETENTION_SOURCE_MARKERS = [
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
  "SQLite",
  "RoomDatabase",
  "CoreData",
  "Realm.",
  "diskQueue",
  "retentionFilePath:",
  "unboundedQueue:",
  "challengeSecret:",
  "plaintextLifecycleToken:",
  "lifecycleAuthToken:",
  "signingPrivateKey:",
  "devicePrivateKey:",
  "telegramInitData:",
  "deviceId:",
  "accountId:",
  "userId:",
  "sessionId:",
  "ipAddress:",
  "userAgent:",
  "osTelemetryHandle:",
  "crashReportHandle:",
  "consoleHandle:",
  "fileHandle:",
  "clipboardHandle:",
  "debugHandle:",
  "rawPayload:",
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
  "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness",
  "typed native bridge API diagnostic sink platform adapter payload retention/backpressure harness",
  "checked diagnostic sink platform adapter payload telemetry/redaction harness",
  "challenge_submit_public/disabled",
  "volatile in-memory process-only",
  "redacted diagnostic payload local ring",
  "max buffered payloads",
  "max payload bytes",
  "retention TTL",
  "drop newest without export",
  "deterministic backpressure signal",
  "bounded in-memory retention",
  "no persistent storage writes",
  "no export",
  "no OS telemetry",
  "no public token issuance",
] as const;

const REQUIRED_OPERATIONS_MARKERS = [
  "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness",
  "npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness",
  "CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS=0",
  "typed native bridge API diagnostic sink platform adapter payload retention/backpressure harness",
  "challenge_submit_public/disabled",
] as const;

const PLATFORM_TELEMETRY_REDACTION_HARNESS_SOURCE_FILES: Record<DeviceLifecycleTokenBootstrapNativePlatform, string> = {
  android: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
  ios: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
  desktop: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
};

const PLATFORM_RETENTION_BACKPRESSURE_HARNESS_SOURCE_FILES: Record<DeviceLifecycleTokenBootstrapNativePlatform, string> = {
  android: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
  ios: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
  desktop: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
};

const PLATFORM_PAYLOAD_RETENTION_INTERFACES: Record<DeviceLifecycleTokenBootstrapNativePlatform, string> = {
  android: "AndroidNativeLocalConfirmationDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness",
  ios: "IosNativeLocalConfirmationDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness",
  desktop: "DesktopNativeLocalConfirmationDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness",
};

const PLATFORM_BINDINGS: Record<DeviceLifecycleTokenBootstrapNativePlatform, DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessBindings> = {
  android: {
    telemetryRedactionHarnessSourceFile: PLATFORM_TELEMETRY_REDACTION_HARNESS_SOURCE_FILES.android,
    retentionBackpressureHarnessSourceFile: PLATFORM_RETENTION_BACKPRESSURE_HARNESS_SOURCE_FILES.android,
    sharedRetentionBackpressureHarnessRef:
      "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
    telemetryRedactionHarnessRef: PLATFORM_TELEMETRY_REDACTION_HARNESS_SOURCE_FILES.android,
    payloadRetentionInterface: PLATFORM_PAYLOAD_RETENTION_INTERFACES.android,
    retentionContractRef:
      "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS.md#retention-backpressure-cases",
  },
  ios: {
    telemetryRedactionHarnessSourceFile: PLATFORM_TELEMETRY_REDACTION_HARNESS_SOURCE_FILES.ios,
    retentionBackpressureHarnessSourceFile: PLATFORM_RETENTION_BACKPRESSURE_HARNESS_SOURCE_FILES.ios,
    sharedRetentionBackpressureHarnessRef:
      "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
    telemetryRedactionHarnessRef: PLATFORM_TELEMETRY_REDACTION_HARNESS_SOURCE_FILES.ios,
    payloadRetentionInterface: PLATFORM_PAYLOAD_RETENTION_INTERFACES.ios,
    retentionContractRef:
      "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS.md#retention-backpressure-cases",
  },
  desktop: {
    telemetryRedactionHarnessSourceFile: PLATFORM_TELEMETRY_REDACTION_HARNESS_SOURCE_FILES.desktop,
    retentionBackpressureHarnessSourceFile: PLATFORM_RETENTION_BACKPRESSURE_HARNESS_SOURCE_FILES.desktop,
    sharedRetentionBackpressureHarnessRef:
      "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
    telemetryRedactionHarnessRef: PLATFORM_TELEMETRY_REDACTION_HARNESS_SOURCE_FILES.desktop,
    payloadRetentionInterface: PLATFORM_PAYLOAD_RETENTION_INTERFACES.desktop,
    retentionContractRef:
      "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS.md#retention-backpressure-cases",
  },
};

function isNativePlatform(value: string): value is DeviceLifecycleTokenBootstrapNativePlatform {
  return (DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS as readonly string[]).includes(value);
}

function expectedTelemetryRedactionHarness(
  platform: DeviceLifecycleTokenBootstrapNativePlatform,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessDeclaration {
  const declaration = createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessReferenceDeclarations()
    .find((item) => item.platform === platform);
  if (!declaration) {
    throw new Error(`missing diagnostic sink platform adapter payload telemetry/redaction harness for ${platform}`);
  }
  return declaration;
}

function issue(
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessComponent,
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessIssueStatus,
  detail: string,
  options: { platform?: DeviceLifecycleTokenBootstrapNativePlatform | string; ref?: string } = {},
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessIssue {
  return { component, status, detail, ...options };
}

function requireSource(
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessIssue[],
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessComponent,
  source: string | undefined,
): string | null {
  if (source && source.length > 0) {
    return source;
  }
  issues.push(issue(component, "source_missing", `${component} source is required`));
  return null;
}

function evaluateDependency(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessInput,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessIssue[],
) {
  const dependency = input.native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness_evaluation;
  if (!dependency) {
    issues.push(issue(
      "native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness",
      "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness_missing",
      "diagnostic sink platform adapter payload retention/backpressure harness requires payload telemetry/redaction readiness",
    ));
    return;
  }
  if (dependency.status !== "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness_ready") {
    issues.push(issue(
      "native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness",
      "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness_not_ready",
      "diagnostic sink platform adapter payload retention/backpressure harness requires ready payload telemetry/redaction harness",
    ));
  }
}

function evaluateRetentionCases(
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessIssue[],
) {
  if (declaration.retentionCases.length !== REQUIRED_RETENTION_CASES.length) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-backpressure-harness", "retention_case_missing", "diagnostic sink platform adapter payload retention/backpressure harness must preserve all retention cases", {
      platform: declaration.platform,
    }));
  }

  for (let index = 0; index < REQUIRED_RETENTION_CASES.length; index += 1) {
    const actual = declaration.retentionCases[index];
    const expected = REQUIRED_RETENTION_CASES[index];
    if (!actual) {
      continue;
    }
    if (
      actual.index !== expected.index ||
      actual.caseName !== expected.caseName ||
      actual.sourceTelemetryCaseIndex !== expected.sourceTelemetryCaseIndex ||
      actual.sourceFailureCaseIndex !== expected.sourceFailureCaseIndex ||
      actual.sourceReplayCaseIndex !== expected.sourceReplayCaseIndex ||
      actual.sourcePayloadTraceIndex !== expected.sourcePayloadTraceIndex ||
      actual.adapterEventName !== expected.adapterEventName ||
      actual.scenarioEventName !== expected.scenarioEventName ||
      actual.diagnosticPayloadKind !== expected.diagnosticPayloadKind
    ) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-backpressure-harness", "retention_case_order_mismatch", "diagnostic sink platform adapter payload retention/backpressure cases must mirror telemetry/redaction cases", {
        platform: declaration.platform,
        ref: `${actual.index}:${actual.caseName}`,
      }));
    }
    if (
      actual.retentionScope !== "volatile_in_memory_process_only" ||
      actual.retentionQueueName !== "redacted_diagnostic_payload_local_ring" ||
      actual.maxBufferedPayloads !== 8 ||
      actual.maxPayloadBytes !== 1024 ||
      actual.retentionTtlMs !== 300000 ||
      actual.overflowPolicy !== "drop_newest_without_export" ||
      actual.overflowResult !== "dropped_locally_with_backpressure_signal" ||
      actual.backpressureSignal !== "deterministic_backpressure_signal" ||
      actual.dropReason !== "diagnostic_payload_buffer_full" ||
      !actual.localOnly ||
      !actual.inMemoryOnly ||
      !actual.boundedRetention ||
      !actual.deterministicOverflow ||
      !actual.dropWithoutExport
    ) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-backpressure-harness", "retention_case_policy_mismatch", "diagnostic sink platform adapter payload retention/backpressure cases must stay bounded, in-memory, and deterministic", {
        platform: declaration.platform,
        ref: `${actual.index}:${actual.caseName}`,
      }));
    }
    if (!actual.noPersistentStorageWrites) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-backpressure-harness", "retention_persistence_present", "diagnostic sink platform adapter payload retention must not write persistent storage", {
        platform: declaration.platform,
        ref: `${actual.index}:${actual.caseName}`,
      }));
    }
    if (!actual.noExport) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-backpressure-harness", "retention_export_present", "diagnostic sink platform adapter payload retention must not export payloads", {
        platform: declaration.platform,
        ref: `${actual.index}:${actual.caseName}`,
      }));
    }
    if (!actual.noOsTelemetry) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-backpressure-harness", "retention_os_telemetry_present", "diagnostic sink platform adapter payload retention must not call OS telemetry", {
        platform: declaration.platform,
        ref: `${actual.index}:${actual.caseName}`,
      }));
    }
    if (!actual.noProductionMutation) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-backpressure-harness", "retention_mutation_present", "diagnostic sink platform adapter payload retention must not mutate production state", {
        platform: declaration.platform,
        ref: `${actual.index}:${actual.caseName}`,
      }));
    }
    if (!actual.noTokenIssuance || !actual.noPublicTokenIssuance) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-backpressure-harness", "retention_issuance_present", "diagnostic sink platform adapter payload retention must not issue tokens", {
        platform: declaration.platform,
        ref: `${actual.index}:${actual.caseName}`,
      }));
    }
    if (!actual.noIdentifierFields) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-backpressure-harness", "retention_identifier_present", "diagnostic sink platform adapter payload retention must not expose identifiers", {
        platform: declaration.platform,
        ref: `${actual.index}:${actual.caseName}`,
      }));
    }
    if (!actual.noOsHandleFields) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-backpressure-harness", "retention_os_handle_present", "diagnostic sink platform adapter payload retention must not expose OS handles", {
        platform: declaration.platform,
        ref: `${actual.index}:${actual.caseName}`,
      }));
    }
    if (!actual.noTokenMaterial || !actual.noPrivateKeyReference || !actual.noTelegramAuthArtifact) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-backpressure-harness", "retention_redaction_missing", "diagnostic sink platform adapter payload retention must redact token material, private key refs, and Telegram auth", {
        platform: declaration.platform,
        ref: `${actual.index}:${actual.caseName}`,
      }));
    }
    for (const field of REDACTED_RETENTION_FIELDS) {
      if (!actual.sensitiveFieldsAbsent.includes(field)) {
        issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-backpressure-harness", "retention_redaction_missing", "diagnostic sink platform adapter payload retention must preserve sensitive-field exclusions", {
          platform: declaration.platform,
          ref: `${actual.index}:${actual.caseName}:${field}`,
        }));
      }
    }
  }

  for (const field of REDACTED_RETENTION_FIELDS) {
    if (!declaration.forbiddenRetentionFields.includes(field)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-backpressure-harness", "retention_redaction_missing", `diagnostic sink platform adapter payload retention must forbid ${field}`, {
        platform: declaration.platform,
        ref: field,
      }));
    }
  }

  const serializedRetention = JSON.stringify({
    retentionCases: declaration.retentionCases,
    forbiddenRetentionActions: declaration.forbiddenRetentionActions,
  });
  for (const forbidden of FORBIDDEN_RETENTION_ACTIONS) {
    if (!declaration.forbiddenRetentionActions.includes(forbidden)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-backpressure-harness", "retention_backpressure_guard_missing", `diagnostic sink platform adapter payload retention must forbid ${forbidden}`, {
        platform: declaration.platform,
        ref: forbidden,
      }));
    }
    if (serializedRetention.includes(`"allowed_${forbidden}"`)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-backpressure-harness", "retention_export_present", `diagnostic sink platform adapter payload retention must not allow ${forbidden}`, {
        platform: declaration.platform,
        ref: forbidden,
      }));
    }
  }
}

function evaluatePlatformDeclaration(
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessIssue[],
) {
  const platform = declaration.platform;
  const nativePlatform = isNativePlatform(String(platform))
    ? (String(platform) as DeviceLifecycleTokenBootstrapNativePlatform)
    : null;
  if (declaration.v !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS_VERSION) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-backpressure-harness", "retention_backpressure_harness_version_mismatch", "diagnostic sink platform adapter payload retention/backpressure harness version mismatch", { platform }));
  }
  if (declaration.kind !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS_KIND) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-backpressure-harness", "retention_backpressure_harness_kind_mismatch", "diagnostic sink platform adapter payload retention/backpressure harness kind mismatch", { platform }));
  }
  if (declaration.harnessName !== `phantom-${platform}-token-bootstrap-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness`) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-backpressure-harness", "retention_backpressure_harness_name_mismatch", "diagnostic sink platform adapter payload retention/backpressure harness name mismatch", { platform }));
  }
  if (declaration.currentServerState !== "challenge_submit_public/disabled") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-backpressure-harness", "invalid_current_state", "diagnostic sink platform adapter payload retention/backpressure harness must describe disabled public bootstrap state", { platform }));
  }
  if (declaration.publicTokenIssuance !== "disabled") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-backpressure-harness", "public_issuance_enabled", "diagnostic sink platform adapter payload retention/backpressure harness must not enable public token issuance", { platform }));
  }
  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-backpressure-harness", "network_or_mutation_allowed", "diagnostic sink platform adapter payload retention/backpressure harness must not allow network access or production mutation", { platform }));
  }
  if (declaration.persistentStorageWrites !== "forbidden") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-backpressure-harness", "persistent_storage_write_allowed", "diagnostic sink platform adapter payload retention/backpressure harness must not write persistent storage", { platform }));
  }
  if (declaration.bridgeTransport !== "local_in_process_native_bridge") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-backpressure-harness", "invalid_bridge_transport", "diagnostic sink platform adapter payload retention/backpressure harness must stay local in-process", { platform }));
  }
  if (nativePlatform && JSON.stringify(declaration.telemetryRedactionHarness) !== JSON.stringify(expectedTelemetryRedactionHarness(nativePlatform))) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-backpressure-harness", "payload_telemetry_redaction_harness_mismatch", "diagnostic sink platform adapter payload retention/backpressure harness must consume checked telemetry/redaction declaration", { platform }));
  }
  if (nativePlatform && JSON.stringify(declaration.bindings) !== JSON.stringify(PLATFORM_BINDINGS[nativePlatform])) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-backpressure-harness", "binding_missing", `${nativePlatform} diagnostic sink platform adapter payload retention/backpressure bindings must remain canonical`, { platform }));
  }

  evaluateRetentionCases(declaration, issues);

  for (const sourceFile of REQUIRED_SOURCE_FILES) {
    if (!declaration.sourceFiles.includes(sourceFile)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-backpressure-harness", "source_file_missing", `diagnostic sink platform adapter payload retention/backpressure harness must reference ${sourceFile}`, {
        platform,
        ref: sourceFile,
      }));
    }
  }

  const guards = declaration.guards;
  if (
    !guards?.telemetryRedactionHarnessRequired ||
    !guards.retentionCasesMirrorTelemetryCases ||
    !guards.boundedInMemoryRetention ||
    !guards.maxBufferedPayloadsPinned ||
    !guards.maxPayloadBytesPinned ||
    !guards.retentionTtlPinned ||
    !guards.deterministicDropOnOverflow ||
    !guards.backpressureSignalPinned ||
    !guards.localInProcessOnly ||
    !guards.inMemoryOnly ||
    !guards.noPersistentStorageWrites ||
    !guards.noExport ||
    !guards.noOsTelemetry ||
    !guards.noNetworkRequests ||
    !guards.noProductionMutation ||
    !guards.noTokenIssuance ||
    !guards.noIdentifiers ||
    !guards.noOsTelemetryHandles ||
    !guards.noTokenMaterial ||
    !guards.noPrivateKeyReferences ||
    !guards.noTelegramAuthArtifacts ||
    !guards.noBackgroundUpload ||
    !guards.noPublicTokenIssuance
  ) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-backpressure-harness", "retention_backpressure_guard_missing", "diagnostic sink platform adapter payload retention/backpressure guards must all be true", { platform }));
  }
}

function evaluatePlatforms(
  declarations: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessDeclaration[],
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessIssue[],
) {
  const seen = new Set<string>();
  for (const declaration of declarations) {
    if (!isNativePlatform(String(declaration.platform))) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-backpressure-harness", "unsupported_platform", `unsupported diagnostic sink platform adapter payload retention/backpressure platform ${declaration.platform}`, {
        platform: declaration.platform,
      }));
      continue;
    }
    if (seen.has(declaration.platform)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-backpressure-harness", "duplicate_platform", `duplicate diagnostic sink platform adapter payload retention/backpressure platform ${declaration.platform}`, {
        platform: declaration.platform,
      }));
    }
    seen.add(declaration.platform);
    evaluatePlatformDeclaration(declaration, issues);
  }

  for (const platform of DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS) {
    if (!seen.has(platform)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-backpressure-harness", "platform_missing", `diagnostic sink platform adapter payload retention/backpressure harness must include ${platform}`, { platform }));
    }
  }
}

function evaluateSources(
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessSourceSnapshot,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessIssue[],
) {
  const retentionSources = requireSource(issues, "retention-backpressure-source", sources.retention_backpressure_sources);
  if (retentionSources) {
    for (const marker of REQUIRED_RETENTION_SOURCE_MARKERS) {
      if (!retentionSources.includes(marker)) {
        issues.push(issue("retention-backpressure-source", "retention_source_marker_missing", `retention/backpressure source must include ${marker}`, { ref: marker }));
      }
    }
    for (const marker of FORBIDDEN_RETENTION_SOURCE_MARKERS) {
      if (retentionSources.includes(marker)) {
        issues.push(issue("retention-backpressure-source", "retention_source_forbidden_marker", `retention/backpressure source must not include ${marker}`, { ref: marker }));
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
  if (verifySource && !verifySource.includes('["run", "check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness"]')) {
    issues.push(issue("verify-script", "verify_preflight_missing", "full verify must run diagnostic sink platform adapter payload retention/backpressure preflight"));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources.ci_workflow_source);
  if (ciSource) {
    if (!ciSource.includes("Run token bootstrap native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness preflight")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must expose diagnostic sink platform adapter payload retention/backpressure harness as a named preflight"));
    }
    if (!ciSource.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must run diagnostic sink platform adapter payload retention/backpressure harness preflight"));
    }
  }

  const deploySource = requireSource(issues, "deploy-script", sources.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must expose diagnostic sink platform adapter payload retention/backpressure emergency override"));
    }
    if (!deploySource.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must run diagnostic sink platform adapter payload retention/backpressure preflight"));
    }
  }
}

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessReferenceDeclarations():
  readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessDeclaration[] {
  return DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.map((platform) => ({
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS_KIND,
    platform,
    harnessName: `phantom-${platform}-token-bootstrap-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness`,
    harnessMarker: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness",
    currentServerState: "challenge_submit_public/disabled",
    publicTokenIssuance: "disabled",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    bridgeTransport: "local_in_process_native_bridge",
    telemetryRedactionHarness: expectedTelemetryRedactionHarness(platform),
    retentionCases: REQUIRED_RETENTION_CASES,
    forbiddenRetentionActions: FORBIDDEN_RETENTION_ACTIONS,
    forbiddenRetentionFields: REDACTED_RETENTION_FIELDS,
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: PLATFORM_BINDINGS[platform],
    guards: {
      telemetryRedactionHarnessRequired: true,
      retentionCasesMirrorTelemetryCases: true,
      boundedInMemoryRetention: true,
      maxBufferedPayloadsPinned: true,
      maxPayloadBytesPinned: true,
      retentionTtlPinned: true,
      deterministicDropOnOverflow: true,
      backpressureSignalPinned: true,
      localInProcessOnly: true,
      inMemoryOnly: true,
      noPersistentStorageWrites: true,
      noExport: true,
      noOsTelemetry: true,
      noNetworkRequests: true,
      noProductionMutation: true,
      noTokenIssuance: true,
      noIdentifiers: true,
      noOsTelemetryHandles: true,
      noTokenMaterial: true,
      noPrivateKeyReferences: true,
      noTelegramAuthArtifacts: true,
      noBackgroundUpload: true,
      noPublicTokenIssuance: true,
    },
  }));
}

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessFixtureSet():
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS_FIXTURE_SET_KIND,
    required_native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness_status:
      "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness_ready",
    required_platforms: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
    required_telemetry_cases: REQUIRED_TELEMETRY_CASES,
    required_retention_cases: REQUIRED_RETENTION_CASES,
    forbidden_retention_actions: FORBIDDEN_RETENTION_ACTIONS,
    forbidden_retention_fields: REDACTED_RETENTION_FIELDS,
    required_source_files: REQUIRED_SOURCE_FILES,
    required_retention_source_markers: REQUIRED_RETENTION_SOURCE_MARKERS,
    forbidden_retention_source_markers: FORBIDDEN_RETENTION_SOURCE_MARKERS,
    forbidden_current_public_markers: FORBIDDEN_CURRENT_PUBLIC_MARKERS,
    required_contract_markers: REQUIRED_CONTRACT_MARKERS,
    required_operations_markers: REQUIRED_OPERATIONS_MARKERS,
    negative_fixture_cases: [
      {
        name: "payload-telemetry-redaction-harness-not-ready",
        expected_issue_statuses: ["native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness_not_ready"],
      },
      {
        name: "missing-desktop-retention-backpressure-harness",
        expected_issue_statuses: ["platform_missing"],
      },
      {
        name: "android-retention-order-drift",
        expected_issue_statuses: ["retention_case_order_mismatch"],
      },
      {
        name: "ios-unbounded-payload-count",
        expected_issue_statuses: ["retention_case_policy_mismatch"],
      },
      {
        name: "desktop-persistent-storage-write",
        expected_issue_statuses: ["retention_persistence_present"],
      },
      {
        name: "android-export-on-overflow",
        expected_issue_statuses: ["retention_export_present"],
      },
      {
        name: "ios-os-telemetry-on-overflow",
        expected_issue_statuses: ["retention_os_telemetry_present"],
      },
      {
        name: "missing-retention-source-marker",
        expected_issue_statuses: ["retention_source_marker_missing"],
      },
      {
        name: "forbidden-retention-source-disk-queue",
        expected_issue_statuses: ["retention_source_forbidden_marker"],
      },
      {
        name: "current-public-runtime-marker",
        expected_issue_statuses: ["current_public_issuance_marker_forbidden"],
      },
    ],
  };
}

export function evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessInput,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessEvaluation {
  const issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessIssue[] = [];

  evaluateDependency(input, issues);
  evaluatePlatforms(input.retentionBackpressureHarnesses, issues);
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
    status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  };
}
