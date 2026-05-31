import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessReferenceDeclarations,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowCase,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessEvaluation,
} from "./deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.js";
import {
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
  type DeviceLifecycleTokenBootstrapNativePlatform,
} from "./deviceLifecycleTokenBootstrapNativeClientContract.js";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS_VERSION = 1;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness";
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS_FIXTURE_SET_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness-fixture-set";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryCase {
  caseName: string;
  index: number;
  sourceReplayOverflowCaseIndex: number;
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
  ttlClock: "monotonic_local_clock" | string;
  ttlExpiryTrigger: "ttl_expired_local_cleanup" | string;
  cleanupPolicy: "drop_expired_without_export" | string;
  expiredPayloadResult: "expired_locally_without_export" | string;
  cleanupResult: "removed_from_in_memory_ring" | string;
  repeatedCleanupResult: "no_op_expired_payload_absent" | string;
  cleanupIdempotencyScope: "retention_queue_payload_hash_and_expiry_time" | string;
  cleanupWindowMs: 300000 | number;
  localOnly: boolean;
  inMemoryOnly: boolean;
  deterministicTtlCleanupExpiry: boolean;
  ttlPinned: boolean;
  cleanupAfterTtlOnly: boolean;
  expiredPayloadRemoved: boolean;
  repeatedCleanupIdempotent: boolean;
  noExpiredPayloadReplay: boolean;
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

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessBindings {
  retentionReplayOverflowHarnessSourceFile: string;
  retentionTtlCleanupExpiryHarnessSourceFile: string;
  sharedRetentionTtlCleanupExpiryHarnessRef: string;
  retentionReplayOverflowHarnessRef: string;
  payloadRetentionTtlCleanupExpiryInterface: string;
  ttlCleanupExpiryContractRef: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessGuards {
  retentionReplayOverflowHarnessRequired: boolean;
  cleanupCasesMirrorReplayOverflowCases: boolean;
  deterministicTtlCleanupExpiry: boolean;
  retentionTtlPinned: boolean;
  cleanupAfterTtlOnly: boolean;
  expiredPayloadRemoved: boolean;
  repeatedCleanupIdempotent: boolean;
  noExpiredPayloadReplay: boolean;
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

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessDeclaration {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS_KIND | string;
  platform: DeviceLifecycleTokenBootstrapNativePlatform | string;
  harnessName: string;
  harnessMarker: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness" | string;
  currentServerState: "challenge_submit_public/disabled" | string;
  publicTokenIssuance: "disabled" | "enabled";
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  persistentStorageWrites: "forbidden" | "allowed";
  bridgeTransport: "local_in_process_native_bridge" | string;
  retentionReplayOverflowHarness: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessDeclaration;
  ttlCleanupExpiryCases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryCase[];
  forbiddenTtlCleanupExpiryActions: readonly string[];
  forbiddenTtlCleanupExpiryFields: readonly string[];
  sourceFiles: readonly string[];
  bindings: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessBindings;
  guards: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessGuards;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessIssueStatus =
  | "retention_ttl_cleanup_expiry_harness_version_mismatch"
  | "retention_ttl_cleanup_expiry_harness_kind_mismatch"
  | "retention_ttl_cleanup_expiry_harness_name_mismatch"
  | "invalid_current_state"
  | "public_issuance_enabled"
  | "network_or_mutation_allowed"
  | "persistent_storage_write_allowed"
  | "invalid_bridge_transport"
  | "retention_replay_overflow_harness_missing"
  | "retention_replay_overflow_harness_not_ready"
  | "retention_replay_overflow_harness_mismatch"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "cleanup_case_missing"
  | "cleanup_case_order_mismatch"
  | "cleanup_case_policy_mismatch"
  | "cleanup_export_present"
  | "cleanup_persistence_present"
  | "cleanup_os_telemetry_present"
  | "cleanup_mutation_present"
  | "cleanup_issuance_present"
  | "cleanup_identifier_present"
  | "cleanup_os_handle_present"
  | "cleanup_redaction_missing"
  | "source_file_missing"
  | "binding_missing"
  | "retention_ttl_cleanup_expiry_guard_missing"
  | "source_missing"
  | "ttl_cleanup_expiry_source_marker_missing"
  | "ttl_cleanup_expiry_source_forbidden_marker"
  | "current_public_issuance_marker_forbidden"
  | "contract_marker_missing"
  | "operations_marker_missing"
  | "verify_preflight_missing"
  | "ci_preflight_missing"
  | "deploy_preflight_missing";

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessComponent =
  | "bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness"
  | "native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness"
  | "platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-expiry-harness"
  | "retention-ttl-cleanup-expiry-source"
  | "current-public-server"
  | "contract-document"
  | "operations-runbook"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessIssue {
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessComponent;
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessIssueStatus;
  detail: string;
  platform?: DeviceLifecycleTokenBootstrapNativePlatform | string;
  ref?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessSourceSnapshot {
  current_public_server_source?: string;
  retention_ttl_cleanup_expiry_sources?: string;
  contract_document_source?: string;
  operations_runbook_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessInput {
  retentionTtlCleanupExpiryHarnesses: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessDeclaration[];
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessSourceSnapshot;
  native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness_evaluation?:
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessEvaluation;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessEvaluation =
  | {
      status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness_ready";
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
      issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessIssue[];
    };

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessNegativeCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessIssueStatus[];
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessFixtureSet {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS_FIXTURE_SET_KIND;
  required_native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness_status:
    "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness_ready";
  required_platforms: readonly DeviceLifecycleTokenBootstrapNativePlatform[];
  required_replay_overflow_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowCase[];
  required_ttl_cleanup_expiry_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryCase[];
  forbidden_ttl_cleanup_expiry_actions: readonly string[];
  forbidden_ttl_cleanup_expiry_fields: readonly string[];
  required_source_files: readonly string[];
  required_ttl_cleanup_expiry_source_markers: readonly string[];
  forbidden_ttl_cleanup_expiry_source_markers: readonly string[];
  forbidden_current_public_markers: readonly string[];
  required_contract_markers: readonly string[];
  required_operations_markers: readonly string[];
  negative_fixture_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessNegativeCase[];
}

const REQUIRED_REPLAY_OVERFLOW_FIXTURE_SET =
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessFixtureSet();
const REQUIRED_REPLAY_OVERFLOW_CASES = REQUIRED_REPLAY_OVERFLOW_FIXTURE_SET.required_replay_overflow_cases;
const REDACTED_TTL_CLEANUP_EXPIRY_FIELDS = REQUIRED_REPLAY_OVERFLOW_FIXTURE_SET.forbidden_replay_overflow_fields;

function ttlCleanupExpiryCaseFromReplayOverflowCase(
  source: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowCase,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryCase {
  return {
    caseName: `ttl_cleanup_expiry_${source.caseName}`,
    index: source.index,
    sourceReplayOverflowCaseIndex: source.index,
    sourceRetentionCaseIndex: source.sourceRetentionCaseIndex,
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
    ttlClock: "monotonic_local_clock",
    ttlExpiryTrigger: "ttl_expired_local_cleanup",
    cleanupPolicy: "drop_expired_without_export",
    expiredPayloadResult: "expired_locally_without_export",
    cleanupResult: "removed_from_in_memory_ring",
    repeatedCleanupResult: "no_op_expired_payload_absent",
    cleanupIdempotencyScope: "retention_queue_payload_hash_and_expiry_time",
    cleanupWindowMs: 300000,
    localOnly: true,
    inMemoryOnly: true,
    deterministicTtlCleanupExpiry: true,
    ttlPinned: true,
    cleanupAfterTtlOnly: true,
    expiredPayloadRemoved: true,
    repeatedCleanupIdempotent: true,
    noExpiredPayloadReplay: true,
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
    sensitiveFieldsAbsent: REDACTED_TTL_CLEANUP_EXPIRY_FIELDS,
  };
}

const REQUIRED_TTL_CLEANUP_EXPIRY_CASES = REQUIRED_REPLAY_OVERFLOW_CASES.map(ttlCleanupExpiryCaseFromReplayOverflowCase) as
  readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryCase[];

const FORBIDDEN_TTL_CLEANUP_EXPIRY_ACTIONS = [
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
  "timer_handle_export",
  "background_cleanup_worker",
] as const;

const REQUIRED_SOURCE_FILES = [
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs",
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs",
] as const;

const REQUIRED_TTL_CLEANUP_EXPIRY_SOURCE_MARKERS = [
  "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness",
  "TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS",
  "typed_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness",
  "diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_cases",
  "retention_replay_overflow_harness_required",
  "monotonic_local_clock",
  "ttl_expired_local_cleanup",
  "drop_expired_without_export",
  "expired_locally_without_export",
  "removed_from_in_memory_ring",
  "no_op_expired_payload_absent",
  "retention_queue_payload_hash_and_expiry_time",
  "retention_ttl_pinned",
  "cleanup_after_ttl_only",
  "expired_payload_removed",
  "repeated_cleanup_idempotent",
  "no_expired_payload_replay",
  "no_queue_growth_beyond_cap",
  "challenge_submit_public/disabled",
  "no_public_token_issuance",
] as const;

const FORBIDDEN_TTL_CLEANUP_EXPIRY_SOURCE_MARKERS = [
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
  "setTimeout(",
  "setInterval(",
  "backgroundCleanupWorker",
  "timerHandle:",
  "cleanupThread:",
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
  "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness",
  "typed native bridge API diagnostic sink platform adapter payload retention TTL cleanup/expiry harness",
  "checked diagnostic sink platform adapter payload retention replay/overflow harness",
  "challenge_submit_public/disabled",
  "monotonic local clock",
  "TTL expired local cleanup",
  "expired locally without export",
  "removed from in-memory ring",
  "repeated cleanup idempotent",
  "no expired payload replay",
  "no queue growth beyond cap",
  "no persistent storage writes",
  "no export",
  "no OS telemetry",
  "no public token issuance",
] as const;

const REQUIRED_OPERATIONS_MARKERS = [
  "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness",
  "npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness",
  "CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS=0",
  "typed native bridge API diagnostic sink platform adapter payload retention TTL cleanup/expiry harness",
  "TTL expired local cleanup",
] as const;

const PLATFORM_SOURCE_FILES: Record<DeviceLifecycleTokenBootstrapNativePlatform, string> = {
  android: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs",
  ios: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs",
  desktop: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs",
};

const PLATFORM_INTERFACES: Record<DeviceLifecycleTokenBootstrapNativePlatform, string> = {
  android: "AndroidNativeLocalConfirmationDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness",
  ios: "IosNativeLocalConfirmationDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness",
  desktop: "DesktopNativeLocalConfirmationDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness",
};

const PLATFORM_BINDINGS: Record<DeviceLifecycleTokenBootstrapNativePlatform, DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessBindings> =
  Object.fromEntries(DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.map((platform) => [
    platform,
    {
      retentionReplayOverflowHarnessSourceFile:
        `native/${platform}/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs`,
      retentionTtlCleanupExpiryHarnessSourceFile: PLATFORM_SOURCE_FILES[platform],
      sharedRetentionTtlCleanupExpiryHarnessRef:
        "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs",
      retentionReplayOverflowHarnessRef:
        `native/${platform}/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs`,
      payloadRetentionTtlCleanupExpiryInterface: PLATFORM_INTERFACES[platform],
      ttlCleanupExpiryContractRef:
        "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS.md#ttl-cleanup-expiry-cases",
    },
  ])) as Record<DeviceLifecycleTokenBootstrapNativePlatform, DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessBindings>;

function isNativePlatform(platform: string): platform is DeviceLifecycleTokenBootstrapNativePlatform {
  return DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.includes(platform as DeviceLifecycleTokenBootstrapNativePlatform);
}

function expectedRetentionReplayOverflowHarness(platform: DeviceLifecycleTokenBootstrapNativePlatform) {
  const declaration = createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessReferenceDeclarations()
    .find((item) => item.platform === platform);
  if (!declaration) {
    throw new Error(`missing retention replay/overflow declaration for ${platform}`);
  }
  return declaration;
}

function issue(
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessComponent,
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessIssueStatus,
  detail: string,
  extras: Partial<Omit<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessIssue, "component" | "status" | "detail">> = {},
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessIssue {
  return { component, status, detail, ...extras };
}

function requireSource(
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessIssue[],
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessComponent,
  source: string | undefined,
) {
  if (!source) {
    issues.push(issue(component, "source_missing", `${component} source is required for diagnostic sink platform adapter payload retention TTL cleanup/expiry checks`));
    return "";
  }
  return source;
}

function evaluateDependency(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessInput,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessIssue[],
) {
  const evaluation = input.native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness_evaluation;
  if (!evaluation) {
    issues.push(issue(
      "native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness",
      "retention_replay_overflow_harness_missing",
      "diagnostic sink platform adapter payload retention TTL cleanup/expiry harness requires retention replay/overflow readiness",
    ));
    return;
  }
  if (evaluation.status !== "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness_ready") {
    issues.push(issue(
      "native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness",
      "retention_replay_overflow_harness_not_ready",
      "diagnostic sink platform adapter payload retention replay/overflow harness must be ready before TTL cleanup/expiry declarations are accepted",
    ));
  }
}

function evaluateTtlCleanupExpiryCases(
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessIssue[],
) {
  if (declaration.ttlCleanupExpiryCases.length !== REQUIRED_TTL_CLEANUP_EXPIRY_CASES.length) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-expiry-harness", "cleanup_case_missing", "diagnostic sink platform adapter payload retention TTL cleanup/expiry harness must preserve all replay/overflow cases", {
      platform: declaration.platform,
    }));
  }

  for (const expected of REQUIRED_TTL_CLEANUP_EXPIRY_CASES) {
    const actualAtPosition = declaration.ttlCleanupExpiryCases[expected.index - 1];
    if (actualAtPosition && actualAtPosition.index !== expected.index) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-expiry-harness", "cleanup_case_order_mismatch", "diagnostic sink platform adapter payload retention TTL cleanup/expiry case order must remain canonical", {
        platform: declaration.platform,
        ref: expected.caseName,
      }));
    }
    const actual = declaration.ttlCleanupExpiryCases.find((item) => item.index === expected.index);
    if (!actual) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-expiry-harness", "cleanup_case_missing", `missing retention TTL cleanup/expiry case ${expected.caseName}`, {
        platform: declaration.platform,
        ref: expected.caseName,
      }));
      continue;
    }
    if (JSON.stringify(actual) !== JSON.stringify(expected)) {
      if (
        actual.caseName !== expected.caseName ||
        actual.sourceReplayOverflowCaseIndex !== expected.sourceReplayOverflowCaseIndex ||
        actual.sourceRetentionCaseIndex !== expected.sourceRetentionCaseIndex ||
        actual.sourceTelemetryCaseIndex !== expected.sourceTelemetryCaseIndex ||
        actual.sourceFailureCaseIndex !== expected.sourceFailureCaseIndex ||
        actual.sourceReplayCaseIndex !== expected.sourceReplayCaseIndex ||
        actual.sourcePayloadTraceIndex !== expected.sourcePayloadTraceIndex ||
        actual.adapterEventName !== expected.adapterEventName ||
        actual.scenarioEventName !== expected.scenarioEventName ||
        actual.diagnosticPayloadKind !== expected.diagnosticPayloadKind
      ) {
        issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-expiry-harness", "cleanup_case_order_mismatch", "diagnostic sink platform adapter payload retention TTL cleanup/expiry cases must mirror retention replay/overflow cases", {
          platform: declaration.platform,
          ref: expected.caseName,
        }));
      }
      if (
        actual.retentionQueueName !== "redacted_diagnostic_payload_local_ring" ||
        actual.maxBufferedPayloads !== 8 ||
        actual.maxPayloadBytes !== 1024 ||
        actual.retentionTtlMs !== 300000 ||
        actual.ttlClock !== "monotonic_local_clock" ||
        actual.ttlExpiryTrigger !== "ttl_expired_local_cleanup" ||
        actual.cleanupPolicy !== "drop_expired_without_export" ||
        actual.expiredPayloadResult !== "expired_locally_without_export" ||
        actual.cleanupResult !== "removed_from_in_memory_ring" ||
        actual.repeatedCleanupResult !== "no_op_expired_payload_absent" ||
        actual.cleanupIdempotencyScope !== "retention_queue_payload_hash_and_expiry_time" ||
        actual.cleanupWindowMs !== 300000 ||
        !actual.localOnly ||
        !actual.inMemoryOnly ||
        !actual.deterministicTtlCleanupExpiry ||
        !actual.ttlPinned ||
        !actual.cleanupAfterTtlOnly ||
        !actual.expiredPayloadRemoved ||
        !actual.repeatedCleanupIdempotent ||
        !actual.noExpiredPayloadReplay ||
        !actual.noQueueGrowthBeyondCap ||
        !actual.dropWithoutExport
      ) {
        issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-expiry-harness", "cleanup_case_policy_mismatch", "diagnostic sink platform adapter payload retention TTL cleanup/expiry cases must stay bounded, deterministic, and expiry-only", {
          platform: declaration.platform,
          ref: expected.caseName,
        }));
      }
      if (!actual.noExport) {
        issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-expiry-harness", "cleanup_export_present", "TTL cleanup/expiry must not export diagnostic payloads", {
          platform: declaration.platform,
          ref: expected.caseName,
        }));
      }
      if (!actual.noPersistentStorageWrites) {
        issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-expiry-harness", "cleanup_persistence_present", "TTL cleanup/expiry must not persist diagnostic payloads", {
          platform: declaration.platform,
          ref: expected.caseName,
        }));
      }
      if (!actual.noOsTelemetry) {
        issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-expiry-harness", "cleanup_os_telemetry_present", "TTL cleanup/expiry must not call OS telemetry", {
          platform: declaration.platform,
          ref: expected.caseName,
        }));
      }
      if (!actual.noProductionMutation) {
        issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-expiry-harness", "cleanup_mutation_present", "TTL cleanup/expiry must not mutate production state", {
          platform: declaration.platform,
          ref: expected.caseName,
        }));
      }
      if (!actual.noTokenIssuance || !actual.noPublicTokenIssuance) {
        issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-expiry-harness", "cleanup_issuance_present", "TTL cleanup/expiry must not issue tokens", {
          platform: declaration.platform,
          ref: expected.caseName,
        }));
      }
      if (!actual.noIdentifierFields) {
        issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-expiry-harness", "cleanup_identifier_present", "TTL cleanup/expiry must not contain identifier fields", {
          platform: declaration.platform,
          ref: expected.caseName,
        }));
      }
      if (!actual.noOsHandleFields) {
        issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-expiry-harness", "cleanup_os_handle_present", "TTL cleanup/expiry must not contain OS handle fields", {
          platform: declaration.platform,
          ref: expected.caseName,
        }));
      }
      if (
        !actual.noTokenMaterial ||
        !actual.noPrivateKeyReference ||
        !actual.noTelegramAuthArtifact ||
        JSON.stringify(actual.sensitiveFieldsAbsent) !== JSON.stringify(REDACTED_TTL_CLEANUP_EXPIRY_FIELDS)
      ) {
        issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-expiry-harness", "cleanup_redaction_missing", "TTL cleanup/expiry must preserve redaction exclusions", {
          platform: declaration.platform,
          ref: expected.caseName,
        }));
      }
    }
  }

  const serializedOverflow = JSON.stringify({
    ttlCleanupExpiryCases: declaration.ttlCleanupExpiryCases,
    forbiddenTtlCleanupExpiryActions: declaration.forbiddenTtlCleanupExpiryActions,
  });
  for (const forbidden of FORBIDDEN_TTL_CLEANUP_EXPIRY_ACTIONS) {
    if (!declaration.forbiddenTtlCleanupExpiryActions.includes(forbidden)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-expiry-harness", "retention_ttl_cleanup_expiry_guard_missing", `diagnostic sink platform adapter payload retention TTL cleanup/expiry must forbid ${forbidden}`, {
        platform: declaration.platform,
        ref: forbidden,
      }));
    }
    if (serializedOverflow.includes(`"allowed_${forbidden}"`)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-expiry-harness", "cleanup_export_present", `diagnostic sink platform adapter payload retention TTL cleanup/expiry must not allow ${forbidden}`, {
        platform: declaration.platform,
        ref: forbidden,
      }));
    }
  }
}

function evaluatePlatformDeclaration(
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessIssue[],
) {
  const platform = declaration.platform;
  const nativePlatform = isNativePlatform(String(platform))
    ? (String(platform) as DeviceLifecycleTokenBootstrapNativePlatform)
    : null;
  if (declaration.v !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS_VERSION) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-expiry-harness", "retention_ttl_cleanup_expiry_harness_version_mismatch", "diagnostic sink platform adapter payload retention TTL cleanup/expiry harness version mismatch", { platform }));
  }
  if (declaration.kind !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS_KIND) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-expiry-harness", "retention_ttl_cleanup_expiry_harness_kind_mismatch", "diagnostic sink platform adapter payload retention TTL cleanup/expiry harness kind mismatch", { platform }));
  }
  if (declaration.harnessName !== `phantom-${platform}-token-bootstrap-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness`) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-expiry-harness", "retention_ttl_cleanup_expiry_harness_name_mismatch", "diagnostic sink platform adapter payload retention TTL cleanup/expiry harness name mismatch", { platform }));
  }
  if (declaration.currentServerState !== "challenge_submit_public/disabled") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-expiry-harness", "invalid_current_state", "diagnostic sink platform adapter payload retention TTL cleanup/expiry harness must describe disabled public bootstrap state", { platform }));
  }
  if (declaration.publicTokenIssuance !== "disabled") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-expiry-harness", "public_issuance_enabled", "diagnostic sink platform adapter payload retention TTL cleanup/expiry harness must not enable public token issuance", { platform }));
  }
  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-expiry-harness", "network_or_mutation_allowed", "diagnostic sink platform adapter payload retention TTL cleanup/expiry harness must not allow network access or production mutation", { platform }));
  }
  if (declaration.persistentStorageWrites !== "forbidden") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-expiry-harness", "persistent_storage_write_allowed", "diagnostic sink platform adapter payload retention TTL cleanup/expiry harness must not write persistent storage", { platform }));
  }
  if (declaration.bridgeTransport !== "local_in_process_native_bridge") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-expiry-harness", "invalid_bridge_transport", "diagnostic sink platform adapter payload retention TTL cleanup/expiry harness must stay local in-process", { platform }));
  }
  if (nativePlatform && JSON.stringify(declaration.retentionReplayOverflowHarness) !== JSON.stringify(expectedRetentionReplayOverflowHarness(nativePlatform))) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-expiry-harness", "retention_replay_overflow_harness_mismatch", "diagnostic sink platform adapter payload retention TTL cleanup/expiry harness must consume checked retention replay/overflow declaration", { platform }));
  }
  if (nativePlatform && JSON.stringify(declaration.bindings) !== JSON.stringify(PLATFORM_BINDINGS[nativePlatform])) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-expiry-harness", "binding_missing", `${nativePlatform} diagnostic sink platform adapter payload retention TTL cleanup/expiry bindings must remain canonical`, { platform }));
  }

  evaluateTtlCleanupExpiryCases(declaration, issues);

  for (const sourceFile of REQUIRED_SOURCE_FILES) {
    if (!declaration.sourceFiles.includes(sourceFile)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-expiry-harness", "source_file_missing", `diagnostic sink platform adapter payload retention TTL cleanup/expiry harness must reference ${sourceFile}`, {
        platform,
        ref: sourceFile,
      }));
    }
  }

  const guards = declaration.guards;
  if (
    !guards?.retentionReplayOverflowHarnessRequired ||
    !guards.cleanupCasesMirrorReplayOverflowCases ||
    !guards.deterministicTtlCleanupExpiry ||
    !guards.retentionTtlPinned ||
    !guards.cleanupAfterTtlOnly ||
    !guards.expiredPayloadRemoved ||
    !guards.repeatedCleanupIdempotent ||
    !guards.noExpiredPayloadReplay ||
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
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-expiry-harness", "retention_ttl_cleanup_expiry_guard_missing", "diagnostic sink platform adapter payload retention TTL cleanup/expiry guards must all be true", { platform }));
  }
}

function evaluatePlatforms(
  declarations: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessDeclaration[],
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessIssue[],
) {
  const seen = new Set<string>();
  for (const declaration of declarations) {
    if (!isNativePlatform(String(declaration.platform))) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-expiry-harness", "unsupported_platform", `unsupported diagnostic sink platform adapter payload retention TTL cleanup/expiry platform ${declaration.platform}`, {
        platform: declaration.platform,
      }));
      continue;
    }
    if (seen.has(declaration.platform)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-expiry-harness", "duplicate_platform", `duplicate diagnostic sink platform adapter payload retention TTL cleanup/expiry platform ${declaration.platform}`, {
        platform: declaration.platform,
      }));
    }
    seen.add(declaration.platform);
    evaluatePlatformDeclaration(declaration, issues);
  }

  for (const platform of DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS) {
    if (!seen.has(platform)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-expiry-harness", "platform_missing", `diagnostic sink platform adapter payload retention TTL cleanup/expiry harness must include ${platform}`, { platform }));
    }
  }
}

function evaluateSources(
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessSourceSnapshot,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessIssue[],
) {
  const ttlCleanupExpirySources = requireSource(issues, "retention-ttl-cleanup-expiry-source", sources.retention_ttl_cleanup_expiry_sources);
  if (ttlCleanupExpirySources) {
    for (const marker of REQUIRED_TTL_CLEANUP_EXPIRY_SOURCE_MARKERS) {
      if (!ttlCleanupExpirySources.includes(marker)) {
        issues.push(issue("retention-ttl-cleanup-expiry-source", "ttl_cleanup_expiry_source_marker_missing", `retention TTL cleanup/expiry source must include ${marker}`, { ref: marker }));
      }
    }
    for (const marker of FORBIDDEN_TTL_CLEANUP_EXPIRY_SOURCE_MARKERS) {
      if (ttlCleanupExpirySources.includes(marker)) {
        issues.push(issue("retention-ttl-cleanup-expiry-source", "ttl_cleanup_expiry_source_forbidden_marker", `retention TTL cleanup/expiry source must not include ${marker}`, { ref: marker }));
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
  if (verifySource && !verifySource.includes('["run", "check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness"]')) {
    issues.push(issue("verify-script", "verify_preflight_missing", "full verify must run diagnostic sink platform adapter payload retention TTL cleanup/expiry preflight"));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources.ci_workflow_source);
  if (ciSource) {
    if (!ciSource.includes("Run token bootstrap native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness preflight")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must expose diagnostic sink platform adapter payload retention TTL cleanup/expiry harness as a named preflight"));
    }
    if (!ciSource.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must run diagnostic sink platform adapter payload retention TTL cleanup/expiry harness preflight"));
    }
  }

  const deploySource = requireSource(issues, "deploy-script", sources.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must expose diagnostic sink platform adapter payload retention TTL cleanup/expiry emergency override"));
    }
    if (!deploySource.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must run diagnostic sink platform adapter payload retention TTL cleanup/expiry preflight"));
    }
  }
}

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessReferenceDeclarations():
  readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessDeclaration[] {
  return DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.map((platform) => ({
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS_KIND,
    platform,
    harnessName: `phantom-${platform}-token-bootstrap-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness`,
    harnessMarker: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness",
    currentServerState: "challenge_submit_public/disabled",
    publicTokenIssuance: "disabled",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    bridgeTransport: "local_in_process_native_bridge",
    retentionReplayOverflowHarness: expectedRetentionReplayOverflowHarness(platform),
    ttlCleanupExpiryCases: REQUIRED_TTL_CLEANUP_EXPIRY_CASES,
    forbiddenTtlCleanupExpiryActions: FORBIDDEN_TTL_CLEANUP_EXPIRY_ACTIONS,
    forbiddenTtlCleanupExpiryFields: REDACTED_TTL_CLEANUP_EXPIRY_FIELDS,
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: PLATFORM_BINDINGS[platform],
    guards: {
      retentionReplayOverflowHarnessRequired: true,
      cleanupCasesMirrorReplayOverflowCases: true,
      deterministicTtlCleanupExpiry: true,
      retentionTtlPinned: true,
      cleanupAfterTtlOnly: true,
      expiredPayloadRemoved: true,
      repeatedCleanupIdempotent: true,
      noExpiredPayloadReplay: true,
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

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessFixtureSet():
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS_FIXTURE_SET_KIND,
    required_native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness_status:
      "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness_ready",
    required_platforms: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
    required_replay_overflow_cases: REQUIRED_REPLAY_OVERFLOW_CASES,
    required_ttl_cleanup_expiry_cases: REQUIRED_TTL_CLEANUP_EXPIRY_CASES,
    forbidden_ttl_cleanup_expiry_actions: FORBIDDEN_TTL_CLEANUP_EXPIRY_ACTIONS,
    forbidden_ttl_cleanup_expiry_fields: REDACTED_TTL_CLEANUP_EXPIRY_FIELDS,
    required_source_files: REQUIRED_SOURCE_FILES,
    required_ttl_cleanup_expiry_source_markers: REQUIRED_TTL_CLEANUP_EXPIRY_SOURCE_MARKERS,
    forbidden_ttl_cleanup_expiry_source_markers: FORBIDDEN_TTL_CLEANUP_EXPIRY_SOURCE_MARKERS,
    forbidden_current_public_markers: FORBIDDEN_CURRENT_PUBLIC_MARKERS,
    required_contract_markers: REQUIRED_CONTRACT_MARKERS,
    required_operations_markers: REQUIRED_OPERATIONS_MARKERS,
    negative_fixture_cases: [
      {
        name: "retention-replay-overflow-harness-not-ready",
        expected_issue_statuses: ["retention_replay_overflow_harness_not_ready"],
      },
      {
        name: "missing-desktop-retention-ttl-cleanup-expiry-harness",
        expected_issue_statuses: ["platform_missing"],
      },
      {
        name: "android-cleanup-order-drift",
        expected_issue_statuses: ["cleanup_case_order_mismatch"],
      },
      {
        name: "ios-cleanup-before-ttl",
        expected_issue_statuses: ["cleanup_case_policy_mismatch"],
      },
      {
        name: "desktop-expired-payload-replay",
        expected_issue_statuses: ["cleanup_case_policy_mismatch"],
      },
      {
        name: "android-export-on-cleanup",
        expected_issue_statuses: ["cleanup_export_present"],
      },
      {
        name: "ios-os-telemetry-on-cleanup",
        expected_issue_statuses: ["cleanup_os_telemetry_present"],
      },
      {
        name: "missing-ttl-cleanup-expiry-source-marker",
        expected_issue_statuses: ["ttl_cleanup_expiry_source_marker_missing"],
      },
      {
        name: "forbidden-ttl-cleanup-expiry-source-timer-handle",
        expected_issue_statuses: ["ttl_cleanup_expiry_source_forbidden_marker"],
      },
      {
        name: "current-public-runtime-marker",
        expected_issue_statuses: ["current_public_issuance_marker_forbidden"],
      },
    ],
  };
}

export function evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessInput,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessEvaluation {
  const issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessIssue[] = [];

  evaluateDependency(input, issues);
  evaluatePlatforms(input.retentionTtlCleanupExpiryHarnesses, issues);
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
    status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  };
}
