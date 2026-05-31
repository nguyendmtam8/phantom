import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessReferenceDeclarations,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureCase,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessEvaluation,
} from "./deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.js";
import {
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
  type DeviceLifecycleTokenBootstrapNativePlatform,
} from "./deviceLifecycleTokenBootstrapNativeClientContract.js";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS_VERSION = 1;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness";
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS_FIXTURE_SET_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness-fixture-set";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowCase {
  caseName: string;
  index: number;
  sourceRetentionCaseIndex: number;
  sourceTelemetryCaseIndex: number;
  sourceFailureCaseIndex: number;
  sourceReplayCaseIndex: number;
  sourcePayloadTraceIndex: number;
  adapterEventName: string;
  scenarioEventName: string;
  diagnosticPayloadKind: string;
  retentionQueueName: "redacted_diagnostic_payload_local_ring" | string;
  maxBufferedPayloads: 8 | number;
  maxPayloadBytes: 1024 | number;
  retentionTtlMs: 300000 | number;
  overflowReplayCount: 3 | number;
  bufferFullReplayWindowMs: 300000 | number;
  overflowPolicy: "drop_newest_without_export" | string;
  firstOverflowResult: "dropped_locally_with_backpressure_signal" | string;
  replayedOverflowResult: "dropped_locally_with_backpressure_signal" | string;
  backpressureSignal: "deterministic_backpressure_signal" | string;
  dropReason: "diagnostic_payload_buffer_full" | string;
  amplificationPolicy: "coalesce_repeated_overflow_signal" | string;
  replayIdempotencyScope: "retention_queue_and_payload_hash" | string;
  localOnly: boolean;
  inMemoryOnly: boolean;
  replaySafe: boolean;
  overflowReplaySafe: boolean;
  deterministicReplayOverflow: boolean;
  sameBackpressureResult: boolean;
  noSignalAmplification: boolean;
  noQueueGrowthBeyondCap: boolean;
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

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessBindings {
  retentionBackpressureHarnessSourceFile: string;
  retentionReplayOverflowHarnessSourceFile: string;
  sharedRetentionReplayOverflowHarnessRef: string;
  retentionBackpressureHarnessRef: string;
  payloadRetentionReplayOverflowInterface: string;
  replayOverflowContractRef: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessGuards {
  retentionBackpressureHarnessRequired: boolean;
  overflowCasesMirrorRetentionCases: boolean;
  repeatedOverflowDeterministic: boolean;
  sameBackpressureResult: boolean;
  noSignalAmplification: boolean;
  noQueueGrowthBeyondCap: boolean;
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

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessDeclaration {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS_KIND | string;
  platform: DeviceLifecycleTokenBootstrapNativePlatform | string;
  harnessName: string;
  harnessMarker: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness" | string;
  currentServerState: "challenge_submit_public/disabled" | string;
  publicTokenIssuance: "disabled" | "enabled";
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  persistentStorageWrites: "forbidden" | "allowed";
  bridgeTransport: "local_in_process_native_bridge" | string;
  retentionBackpressureHarness: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessDeclaration;
  replayOverflowCases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowCase[];
  forbiddenReplayOverflowActions: readonly string[];
  forbiddenReplayOverflowFields: readonly string[];
  sourceFiles: readonly string[];
  bindings: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessBindings;
  guards: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessGuards;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessIssueStatus =
  | "retention_replay_overflow_harness_version_mismatch"
  | "retention_replay_overflow_harness_kind_mismatch"
  | "retention_replay_overflow_harness_name_mismatch"
  | "invalid_current_state"
  | "public_issuance_enabled"
  | "network_or_mutation_allowed"
  | "persistent_storage_write_allowed"
  | "invalid_bridge_transport"
  | "retention_backpressure_harness_missing"
  | "retention_backpressure_harness_not_ready"
  | "retention_backpressure_harness_mismatch"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "overflow_case_missing"
  | "overflow_case_order_mismatch"
  | "overflow_case_policy_mismatch"
  | "overflow_amplification_present"
  | "overflow_export_present"
  | "overflow_persistence_present"
  | "overflow_os_telemetry_present"
  | "overflow_mutation_present"
  | "overflow_issuance_present"
  | "overflow_identifier_present"
  | "overflow_os_handle_present"
  | "overflow_redaction_missing"
  | "source_file_missing"
  | "binding_missing"
  | "retention_replay_overflow_guard_missing"
  | "source_missing"
  | "replay_overflow_source_marker_missing"
  | "replay_overflow_source_forbidden_marker"
  | "current_public_issuance_marker_forbidden"
  | "contract_marker_missing"
  | "operations_marker_missing"
  | "verify_preflight_missing"
  | "ci_preflight_missing"
  | "deploy_preflight_missing";

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessComponent =
  | "bridge-api-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness"
  | "native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness"
  | "platform-diagnostic-sink-adapter-payload-retention-replay-overflow-harness"
  | "retention-replay-overflow-source"
  | "current-public-server"
  | "contract-document"
  | "operations-runbook"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessIssue {
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessComponent;
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessIssueStatus;
  detail: string;
  platform?: DeviceLifecycleTokenBootstrapNativePlatform | string;
  ref?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessSourceSnapshot {
  current_public_server_source?: string;
  retention_replay_overflow_sources?: string;
  contract_document_source?: string;
  operations_runbook_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessInput {
  retentionReplayOverflowHarnesses: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessDeclaration[];
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessSourceSnapshot;
  native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness_evaluation?:
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessEvaluation;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessEvaluation =
  | {
      status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness_ready";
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
      issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessIssue[];
    };

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessNegativeCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessIssueStatus[];
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessFixtureSet {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS_FIXTURE_SET_KIND;
  required_native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness_status:
    "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness_ready";
  required_platforms: readonly DeviceLifecycleTokenBootstrapNativePlatform[];
  required_retention_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureCase[];
  required_replay_overflow_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowCase[];
  forbidden_replay_overflow_actions: readonly string[];
  forbidden_replay_overflow_fields: readonly string[];
  required_source_files: readonly string[];
  required_replay_overflow_source_markers: readonly string[];
  forbidden_replay_overflow_source_markers: readonly string[];
  forbidden_current_public_markers: readonly string[];
  required_contract_markers: readonly string[];
  required_operations_markers: readonly string[];
  negative_fixture_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessNegativeCase[];
}

const REQUIRED_RETENTION_FIXTURE_SET =
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessFixtureSet();
const REQUIRED_RETENTION_CASES = REQUIRED_RETENTION_FIXTURE_SET.required_retention_cases;
const REDACTED_REPLAY_OVERFLOW_FIELDS = REQUIRED_RETENTION_FIXTURE_SET.forbidden_retention_fields;

function replayOverflowCaseFromRetentionCase(
  source: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureCase,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowCase {
  return {
    caseName: `replay_overflow_${source.caseName}`,
    index: source.index,
    sourceRetentionCaseIndex: source.index,
    sourceTelemetryCaseIndex: source.sourceTelemetryCaseIndex,
    sourceFailureCaseIndex: source.sourceFailureCaseIndex,
    sourceReplayCaseIndex: source.sourceReplayCaseIndex,
    sourcePayloadTraceIndex: source.sourcePayloadTraceIndex,
    adapterEventName: source.adapterEventName,
    scenarioEventName: source.scenarioEventName,
    diagnosticPayloadKind: source.diagnosticPayloadKind,
    retentionQueueName: "redacted_diagnostic_payload_local_ring",
    maxBufferedPayloads: 8,
    maxPayloadBytes: 1024,
    retentionTtlMs: 300000,
    overflowReplayCount: 3,
    bufferFullReplayWindowMs: 300000,
    overflowPolicy: "drop_newest_without_export",
    firstOverflowResult: "dropped_locally_with_backpressure_signal",
    replayedOverflowResult: "dropped_locally_with_backpressure_signal",
    backpressureSignal: "deterministic_backpressure_signal",
    dropReason: "diagnostic_payload_buffer_full",
    amplificationPolicy: "coalesce_repeated_overflow_signal",
    replayIdempotencyScope: "retention_queue_and_payload_hash",
    localOnly: true,
    inMemoryOnly: true,
    replaySafe: true,
    overflowReplaySafe: true,
    deterministicReplayOverflow: true,
    sameBackpressureResult: true,
    noSignalAmplification: true,
    noQueueGrowthBeyondCap: true,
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
    sensitiveFieldsAbsent: REDACTED_REPLAY_OVERFLOW_FIELDS,
  };
}

const REQUIRED_REPLAY_OVERFLOW_CASES = REQUIRED_RETENTION_CASES.map(replayOverflowCaseFromRetentionCase) as
  readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowCase[];

const FORBIDDEN_REPLAY_OVERFLOW_ACTIONS = [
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
  "signal_amplification",
  "log_amplification",
] as const;

const REQUIRED_SOURCE_FILES = [
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs",
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
] as const;

const REQUIRED_REPLAY_OVERFLOW_SOURCE_MARKERS = [
  "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness",
  "TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS",
  "typed_bridge_api_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness",
  "diagnostic_sink_platform_adapter_payload_retention_replay_overflow_cases",
  "retention_backpressure_harness_required",
  "overflow_replay_count",
  "buffer_full_replay_window_ms",
  "coalesce_repeated_overflow_signal",
  "same_backpressure_result",
  "no_signal_amplification",
  "no_queue_growth_beyond_cap",
  "drop_newest_without_export",
  "deterministic_backpressure_signal",
  "challenge_submit_public/disabled",
  "no_public_token_issuance",
] as const;

const FORBIDDEN_REPLAY_OVERFLOW_SOURCE_MARKERS = [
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
  "persistentQueue",
  "replayLogFile:",
  "overflowLogPath:",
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
  "issueDeviceLifecycleAppToken",
  "rotateDeviceLifecycleAppToken",
  "createDeviceLifecycleTokenBootstrapTransactionService",
] as const;

const REQUIRED_CONTRACT_MARKERS = [
  "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness",
  "typed native bridge API diagnostic sink platform adapter payload retention replay/overflow harness",
  "checked diagnostic sink platform adapter payload retention/backpressure harness",
  "challenge_submit_public/disabled",
  "repeat overflow",
  "buffer full",
  "same backpressure result",
  "no signal amplification",
  "no queue growth beyond cap",
  "no persistent storage writes",
  "no export",
  "no OS telemetry",
  "no public token issuance",
] as const;

const REQUIRED_OPERATIONS_MARKERS = [
  "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness",
  "npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness",
  "CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS=0",
  "typed native bridge API diagnostic sink platform adapter payload retention replay/overflow harness",
  "same backpressure result",
] as const;

const PLATFORM_SOURCE_FILES: Record<DeviceLifecycleTokenBootstrapNativePlatform, string> = {
  android: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs",
  ios: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs",
  desktop: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs",
};

const PLATFORM_INTERFACES: Record<DeviceLifecycleTokenBootstrapNativePlatform, string> = {
  android: "AndroidNativeLocalConfirmationDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness",
  ios: "IosNativeLocalConfirmationDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness",
  desktop: "DesktopNativeLocalConfirmationDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness",
};

const PLATFORM_BINDINGS: Record<DeviceLifecycleTokenBootstrapNativePlatform, DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessBindings> =
  Object.fromEntries(DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.map((platform) => [
    platform,
    {
      retentionBackpressureHarnessSourceFile:
        `native/${platform}/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs`,
      retentionReplayOverflowHarnessSourceFile: PLATFORM_SOURCE_FILES[platform],
      sharedRetentionReplayOverflowHarnessRef:
        "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs",
      retentionBackpressureHarnessRef:
        `native/${platform}/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs`,
      payloadRetentionReplayOverflowInterface: PLATFORM_INTERFACES[platform],
      replayOverflowContractRef:
        "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS.md#replay-overflow-cases",
    },
  ])) as Record<DeviceLifecycleTokenBootstrapNativePlatform, DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessBindings>;

function isNativePlatform(platform: string): platform is DeviceLifecycleTokenBootstrapNativePlatform {
  return DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.includes(platform as DeviceLifecycleTokenBootstrapNativePlatform);
}

function expectedRetentionBackpressureHarness(platform: DeviceLifecycleTokenBootstrapNativePlatform) {
  const declaration = createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessReferenceDeclarations()
    .find((item) => item.platform === platform);
  if (!declaration) {
    throw new Error(`missing retention/backpressure declaration for ${platform}`);
  }
  return declaration;
}

function issue(
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessComponent,
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessIssueStatus,
  detail: string,
  extras: Partial<Omit<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessIssue, "component" | "status" | "detail">> = {},
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessIssue {
  return { component, status, detail, ...extras };
}

function requireSource(
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessIssue[],
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessComponent,
  source: string | undefined,
) {
  if (!source) {
    issues.push(issue(component, "source_missing", `${component} source is required for diagnostic sink platform adapter payload retention replay/overflow checks`));
    return "";
  }
  return source;
}

function evaluateDependency(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessInput,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessIssue[],
) {
  const evaluation = input.native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness_evaluation;
  if (!evaluation) {
    issues.push(issue(
      "native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness",
      "retention_backpressure_harness_missing",
      "diagnostic sink platform adapter payload retention replay/overflow harness requires retention/backpressure readiness",
    ));
    return;
  }
  if (evaluation.status !== "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness_ready") {
    issues.push(issue(
      "native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness",
      "retention_backpressure_harness_not_ready",
      "diagnostic sink platform adapter payload retention/backpressure harness must be ready before replay/overflow declarations are accepted",
    ));
  }
}

function evaluateReplayOverflowCases(
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessIssue[],
) {
  if (declaration.replayOverflowCases.length !== REQUIRED_REPLAY_OVERFLOW_CASES.length) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-replay-overflow-harness", "overflow_case_missing", "diagnostic sink platform adapter payload retention replay/overflow harness must preserve all overflow cases", {
      platform: declaration.platform,
    }));
  }

  for (const expected of REQUIRED_REPLAY_OVERFLOW_CASES) {
    const actualAtPosition = declaration.replayOverflowCases[expected.index - 1];
    if (actualAtPosition && actualAtPosition.index !== expected.index) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-replay-overflow-harness", "overflow_case_order_mismatch", "diagnostic sink platform adapter payload retention replay/overflow case order must remain canonical", {
        platform: declaration.platform,
        ref: expected.caseName,
      }));
    }
    const actual = declaration.replayOverflowCases.find((item) => item.index === expected.index);
    if (!actual) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-replay-overflow-harness", "overflow_case_missing", `missing retention replay/overflow case ${expected.caseName}`, {
        platform: declaration.platform,
        ref: expected.caseName,
      }));
      continue;
    }
    if (JSON.stringify(actual) !== JSON.stringify(expected)) {
      if (
        actual.caseName !== expected.caseName ||
        actual.sourceRetentionCaseIndex !== expected.sourceRetentionCaseIndex ||
        actual.sourceTelemetryCaseIndex !== expected.sourceTelemetryCaseIndex ||
        actual.sourceFailureCaseIndex !== expected.sourceFailureCaseIndex ||
        actual.sourceReplayCaseIndex !== expected.sourceReplayCaseIndex ||
        actual.sourcePayloadTraceIndex !== expected.sourcePayloadTraceIndex ||
        actual.adapterEventName !== expected.adapterEventName ||
        actual.scenarioEventName !== expected.scenarioEventName ||
        actual.diagnosticPayloadKind !== expected.diagnosticPayloadKind
      ) {
        issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-replay-overflow-harness", "overflow_case_order_mismatch", "diagnostic sink platform adapter payload retention replay/overflow cases must mirror retention/backpressure cases", {
          platform: declaration.platform,
          ref: expected.caseName,
        }));
      }
      if (
        actual.retentionQueueName !== "redacted_diagnostic_payload_local_ring" ||
        actual.maxBufferedPayloads !== 8 ||
        actual.maxPayloadBytes !== 1024 ||
        actual.retentionTtlMs !== 300000 ||
        actual.overflowReplayCount !== 3 ||
        actual.bufferFullReplayWindowMs !== 300000 ||
        actual.overflowPolicy !== "drop_newest_without_export" ||
        actual.firstOverflowResult !== "dropped_locally_with_backpressure_signal" ||
        actual.replayedOverflowResult !== "dropped_locally_with_backpressure_signal" ||
        actual.backpressureSignal !== "deterministic_backpressure_signal" ||
        actual.dropReason !== "diagnostic_payload_buffer_full" ||
        actual.amplificationPolicy !== "coalesce_repeated_overflow_signal" ||
        actual.replayIdempotencyScope !== "retention_queue_and_payload_hash" ||
        !actual.localOnly ||
        !actual.inMemoryOnly ||
        !actual.replaySafe ||
        !actual.overflowReplaySafe ||
        !actual.deterministicReplayOverflow ||
        !actual.sameBackpressureResult ||
        !actual.noQueueGrowthBeyondCap ||
        !actual.dropWithoutExport
      ) {
        issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-replay-overflow-harness", "overflow_case_policy_mismatch", "diagnostic sink platform adapter payload retention replay/overflow cases must stay bounded, replay-safe, and deterministic", {
          platform: declaration.platform,
          ref: expected.caseName,
        }));
      }
      if (!actual.noSignalAmplification) {
        issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-replay-overflow-harness", "overflow_amplification_present", "replayed overflow must not amplify local diagnostic signals", {
          platform: declaration.platform,
          ref: expected.caseName,
        }));
      }
      if (!actual.noExport) {
        issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-replay-overflow-harness", "overflow_export_present", "replayed overflow must not export diagnostic payloads", {
          platform: declaration.platform,
          ref: expected.caseName,
        }));
      }
      if (!actual.noPersistentStorageWrites) {
        issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-replay-overflow-harness", "overflow_persistence_present", "replayed overflow must not persist diagnostic payloads", {
          platform: declaration.platform,
          ref: expected.caseName,
        }));
      }
      if (!actual.noOsTelemetry) {
        issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-replay-overflow-harness", "overflow_os_telemetry_present", "replayed overflow must not call OS telemetry", {
          platform: declaration.platform,
          ref: expected.caseName,
        }));
      }
      if (!actual.noProductionMutation) {
        issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-replay-overflow-harness", "overflow_mutation_present", "replayed overflow must not mutate production state", {
          platform: declaration.platform,
          ref: expected.caseName,
        }));
      }
      if (!actual.noTokenIssuance || !actual.noPublicTokenIssuance) {
        issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-replay-overflow-harness", "overflow_issuance_present", "replayed overflow must not issue tokens", {
          platform: declaration.platform,
          ref: expected.caseName,
        }));
      }
      if (!actual.noIdentifierFields) {
        issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-replay-overflow-harness", "overflow_identifier_present", "replayed overflow must not contain identifier fields", {
          platform: declaration.platform,
          ref: expected.caseName,
        }));
      }
      if (!actual.noOsHandleFields) {
        issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-replay-overflow-harness", "overflow_os_handle_present", "replayed overflow must not contain OS handle fields", {
          platform: declaration.platform,
          ref: expected.caseName,
        }));
      }
      if (
        !actual.noTokenMaterial ||
        !actual.noPrivateKeyReference ||
        !actual.noTelegramAuthArtifact ||
        JSON.stringify(actual.sensitiveFieldsAbsent) !== JSON.stringify(REDACTED_REPLAY_OVERFLOW_FIELDS)
      ) {
        issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-replay-overflow-harness", "overflow_redaction_missing", "replayed overflow must preserve redaction exclusions", {
          platform: declaration.platform,
          ref: expected.caseName,
        }));
      }
    }
  }

  const serializedOverflow = JSON.stringify({
    replayOverflowCases: declaration.replayOverflowCases,
    forbiddenReplayOverflowActions: declaration.forbiddenReplayOverflowActions,
  });
  for (const forbidden of FORBIDDEN_REPLAY_OVERFLOW_ACTIONS) {
    if (!declaration.forbiddenReplayOverflowActions.includes(forbidden)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-replay-overflow-harness", "retention_replay_overflow_guard_missing", `diagnostic sink platform adapter payload retention replay/overflow must forbid ${forbidden}`, {
        platform: declaration.platform,
        ref: forbidden,
      }));
    }
    if (serializedOverflow.includes(`"allowed_${forbidden}"`)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-replay-overflow-harness", "overflow_export_present", `diagnostic sink platform adapter payload retention replay/overflow must not allow ${forbidden}`, {
        platform: declaration.platform,
        ref: forbidden,
      }));
    }
  }
}

function evaluatePlatformDeclaration(
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessIssue[],
) {
  const platform = declaration.platform;
  const nativePlatform = isNativePlatform(String(platform))
    ? (String(platform) as DeviceLifecycleTokenBootstrapNativePlatform)
    : null;
  if (declaration.v !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS_VERSION) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-replay-overflow-harness", "retention_replay_overflow_harness_version_mismatch", "diagnostic sink platform adapter payload retention replay/overflow harness version mismatch", { platform }));
  }
  if (declaration.kind !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS_KIND) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-replay-overflow-harness", "retention_replay_overflow_harness_kind_mismatch", "diagnostic sink platform adapter payload retention replay/overflow harness kind mismatch", { platform }));
  }
  if (declaration.harnessName !== `phantom-${platform}-token-bootstrap-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness`) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-replay-overflow-harness", "retention_replay_overflow_harness_name_mismatch", "diagnostic sink platform adapter payload retention replay/overflow harness name mismatch", { platform }));
  }
  if (declaration.currentServerState !== "challenge_submit_public/disabled") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-replay-overflow-harness", "invalid_current_state", "diagnostic sink platform adapter payload retention replay/overflow harness must describe disabled public bootstrap state", { platform }));
  }
  if (declaration.publicTokenIssuance !== "disabled") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-replay-overflow-harness", "public_issuance_enabled", "diagnostic sink platform adapter payload retention replay/overflow harness must not enable public token issuance", { platform }));
  }
  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-replay-overflow-harness", "network_or_mutation_allowed", "diagnostic sink platform adapter payload retention replay/overflow harness must not allow network access or production mutation", { platform }));
  }
  if (declaration.persistentStorageWrites !== "forbidden") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-replay-overflow-harness", "persistent_storage_write_allowed", "diagnostic sink platform adapter payload retention replay/overflow harness must not write persistent storage", { platform }));
  }
  if (declaration.bridgeTransport !== "local_in_process_native_bridge") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-replay-overflow-harness", "invalid_bridge_transport", "diagnostic sink platform adapter payload retention replay/overflow harness must stay local in-process", { platform }));
  }
  if (nativePlatform && JSON.stringify(declaration.retentionBackpressureHarness) !== JSON.stringify(expectedRetentionBackpressureHarness(nativePlatform))) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-replay-overflow-harness", "retention_backpressure_harness_mismatch", "diagnostic sink platform adapter payload retention replay/overflow harness must consume checked retention/backpressure declaration", { platform }));
  }
  if (nativePlatform && JSON.stringify(declaration.bindings) !== JSON.stringify(PLATFORM_BINDINGS[nativePlatform])) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-replay-overflow-harness", "binding_missing", `${nativePlatform} diagnostic sink platform adapter payload retention replay/overflow bindings must remain canonical`, { platform }));
  }

  evaluateReplayOverflowCases(declaration, issues);

  for (const sourceFile of REQUIRED_SOURCE_FILES) {
    if (!declaration.sourceFiles.includes(sourceFile)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-replay-overflow-harness", "source_file_missing", `diagnostic sink platform adapter payload retention replay/overflow harness must reference ${sourceFile}`, {
        platform,
        ref: sourceFile,
      }));
    }
  }

  const guards = declaration.guards;
  if (
    !guards?.retentionBackpressureHarnessRequired ||
    !guards.overflowCasesMirrorRetentionCases ||
    !guards.repeatedOverflowDeterministic ||
    !guards.sameBackpressureResult ||
    !guards.noSignalAmplification ||
    !guards.noQueueGrowthBeyondCap ||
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
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-replay-overflow-harness", "retention_replay_overflow_guard_missing", "diagnostic sink platform adapter payload retention replay/overflow guards must all be true", { platform }));
  }
}

function evaluatePlatforms(
  declarations: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessDeclaration[],
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessIssue[],
) {
  const seen = new Set<string>();
  for (const declaration of declarations) {
    if (!isNativePlatform(String(declaration.platform))) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-replay-overflow-harness", "unsupported_platform", `unsupported diagnostic sink platform adapter payload retention replay/overflow platform ${declaration.platform}`, {
        platform: declaration.platform,
      }));
      continue;
    }
    if (seen.has(declaration.platform)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-replay-overflow-harness", "duplicate_platform", `duplicate diagnostic sink platform adapter payload retention replay/overflow platform ${declaration.platform}`, {
        platform: declaration.platform,
      }));
    }
    seen.add(declaration.platform);
    evaluatePlatformDeclaration(declaration, issues);
  }

  for (const platform of DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS) {
    if (!seen.has(platform)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-replay-overflow-harness", "platform_missing", `diagnostic sink platform adapter payload retention replay/overflow harness must include ${platform}`, { platform }));
    }
  }
}

function evaluateSources(
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessSourceSnapshot,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessIssue[],
) {
  const replayOverflowSources = requireSource(issues, "retention-replay-overflow-source", sources.retention_replay_overflow_sources);
  if (replayOverflowSources) {
    for (const marker of REQUIRED_REPLAY_OVERFLOW_SOURCE_MARKERS) {
      if (!replayOverflowSources.includes(marker)) {
        issues.push(issue("retention-replay-overflow-source", "replay_overflow_source_marker_missing", `retention replay/overflow source must include ${marker}`, { ref: marker }));
      }
    }
    for (const marker of FORBIDDEN_REPLAY_OVERFLOW_SOURCE_MARKERS) {
      if (replayOverflowSources.includes(marker)) {
        issues.push(issue("retention-replay-overflow-source", "replay_overflow_source_forbidden_marker", `retention replay/overflow source must not include ${marker}`, { ref: marker }));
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
  if (verifySource && !verifySource.includes('["run", "check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness"]')) {
    issues.push(issue("verify-script", "verify_preflight_missing", "full verify must run diagnostic sink platform adapter payload retention replay/overflow preflight"));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources.ci_workflow_source);
  if (ciSource) {
    if (!ciSource.includes("Run token bootstrap native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness preflight")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must expose diagnostic sink platform adapter payload retention replay/overflow harness as a named preflight"));
    }
    if (!ciSource.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must run diagnostic sink platform adapter payload retention replay/overflow harness preflight"));
    }
  }

  const deploySource = requireSource(issues, "deploy-script", sources.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must expose diagnostic sink platform adapter payload retention replay/overflow emergency override"));
    }
    if (!deploySource.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must run diagnostic sink platform adapter payload retention replay/overflow preflight"));
    }
  }
}

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessReferenceDeclarations():
  readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessDeclaration[] {
  return DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.map((platform) => ({
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS_KIND,
    platform,
    harnessName: `phantom-${platform}-token-bootstrap-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness`,
    harnessMarker: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness",
    currentServerState: "challenge_submit_public/disabled",
    publicTokenIssuance: "disabled",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    bridgeTransport: "local_in_process_native_bridge",
    retentionBackpressureHarness: expectedRetentionBackpressureHarness(platform),
    replayOverflowCases: REQUIRED_REPLAY_OVERFLOW_CASES,
    forbiddenReplayOverflowActions: FORBIDDEN_REPLAY_OVERFLOW_ACTIONS,
    forbiddenReplayOverflowFields: REDACTED_REPLAY_OVERFLOW_FIELDS,
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: PLATFORM_BINDINGS[platform],
    guards: {
      retentionBackpressureHarnessRequired: true,
      overflowCasesMirrorRetentionCases: true,
      repeatedOverflowDeterministic: true,
      sameBackpressureResult: true,
      noSignalAmplification: true,
      noQueueGrowthBeyondCap: true,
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

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessFixtureSet():
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS_FIXTURE_SET_KIND,
    required_native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness_status:
      "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness_ready",
    required_platforms: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
    required_retention_cases: REQUIRED_RETENTION_CASES,
    required_replay_overflow_cases: REQUIRED_REPLAY_OVERFLOW_CASES,
    forbidden_replay_overflow_actions: FORBIDDEN_REPLAY_OVERFLOW_ACTIONS,
    forbidden_replay_overflow_fields: REDACTED_REPLAY_OVERFLOW_FIELDS,
    required_source_files: REQUIRED_SOURCE_FILES,
    required_replay_overflow_source_markers: REQUIRED_REPLAY_OVERFLOW_SOURCE_MARKERS,
    forbidden_replay_overflow_source_markers: FORBIDDEN_REPLAY_OVERFLOW_SOURCE_MARKERS,
    forbidden_current_public_markers: FORBIDDEN_CURRENT_PUBLIC_MARKERS,
    required_contract_markers: REQUIRED_CONTRACT_MARKERS,
    required_operations_markers: REQUIRED_OPERATIONS_MARKERS,
    negative_fixture_cases: [
      {
        name: "retention-backpressure-harness-not-ready",
        expected_issue_statuses: ["retention_backpressure_harness_not_ready"],
      },
      {
        name: "missing-desktop-retention-replay-overflow-harness",
        expected_issue_statuses: ["platform_missing"],
      },
      {
        name: "android-overflow-order-drift",
        expected_issue_statuses: ["overflow_case_order_mismatch"],
      },
      {
        name: "ios-overflow-signal-amplification",
        expected_issue_statuses: ["overflow_amplification_present"],
      },
      {
        name: "desktop-queue-growth-beyond-cap",
        expected_issue_statuses: ["overflow_case_policy_mismatch"],
      },
      {
        name: "android-export-on-overflow-replay",
        expected_issue_statuses: ["overflow_export_present"],
      },
      {
        name: "ios-os-telemetry-on-overflow-replay",
        expected_issue_statuses: ["overflow_os_telemetry_present"],
      },
      {
        name: "missing-replay-overflow-source-marker",
        expected_issue_statuses: ["replay_overflow_source_marker_missing"],
      },
      {
        name: "forbidden-replay-overflow-source-log-amplification",
        expected_issue_statuses: ["replay_overflow_source_forbidden_marker"],
      },
      {
        name: "current-public-runtime-marker",
        expected_issue_statuses: ["current_public_issuance_marker_forbidden"],
      },
    ],
  };
}

export function evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessInput,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessEvaluation {
  const issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessIssue[] = [];

  evaluateDependency(input, issues);
  evaluatePlatforms(input.retentionReplayOverflowHarnesses, issues);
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
    status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  };
}
