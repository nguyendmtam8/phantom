import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessReferenceDeclarations,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackCase,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessEvaluation,
} from "./deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.js";
import {
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
  type DeviceLifecycleTokenBootstrapNativePlatform,
} from "./deviceLifecycleTokenBootstrapNativeClientContract.js";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_RETRY_HARNESS_VERSION = 1;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_RETRY_HARNESS_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness";
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_RETRY_HARNESS_FIXTURE_SET_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness-fixture-set";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryCase {
  caseName: string;
  index: number;
  sourceTtlCleanupFailureRollbackCaseIndex: number;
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
  cleanupFailureTrigger: "retry_after_ttl_cleanup_failure_rollback" | string;
  failureResult: "cleanup_rejected_and_rolled_back_locally" | string;
  rollbackTargetState: "challenge_submit_public/disabled" | string;
  rollbackPolicy: "drop_expired_without_export_and_preserve_ring_cap" | string;
  retryPolicy: "retry_only_after_reloading_ttl_expiry_case" | string;
  cleanupIdempotencyScope: "retention_queue_payload_hash_and_expiry_time" | string;
  localOnly: boolean;
  inMemoryOnly: boolean;
  deterministicTtlCleanupRecoveryRetry: boolean;
  ttlPinned: boolean;
  cleanupFailureRejected: boolean;
  rollbackRequired: boolean;
  rollbackIdempotent: boolean;
  expiredPayloadNotRestored: boolean;
  noExpiredPayloadReplay: boolean;
  noQueueGrowthBeyondCap: boolean;
  dropWithoutExport: boolean;
  noPersistentStorageWrites: boolean;
  noExportOnFailure: boolean;
  noOsTelemetryOnFailure: boolean;
  noNetworkRequests: boolean;
  noProductionMutation: boolean;
  noTokenIssuance: boolean;
  noPublicTokenIssuance: boolean;
  noIdentifierFieldsOnFailure: boolean;
  noOsHandleFieldsOnFailure: boolean;
  noTokenMaterial: boolean;
  noPrivateKeyReference: boolean;
  noTelegramAuthArtifact: boolean;
  sensitiveFieldsAbsent: readonly string[];
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessBindings {
  ttlCleanupFailureRollbackHarnessSourceFile: string;
  ttlCleanupRecoveryRetryHarnessSourceFile: string;
  sharedTtlCleanupRecoveryRetryHarnessRef: string;
  ttlCleanupFailureRollbackHarnessRef: string;
  payloadRetentionTtlCleanupRecoveryRetryInterface: string;
  rollbackContractRef: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessGuards {
  ttlCleanupFailureRollbackHarnessRequired: boolean;
  failureCasesMirrorTtlCleanupFailureRollbackCases: boolean;
  rollbackTargetsPinned: boolean;
  deterministicTtlCleanupRecoveryRetry: boolean;
  retentionTtlPinned: boolean;
  localInProcessOnly: boolean;
  inMemoryOnly: boolean;
  cleanupFailureRejected: boolean;
  rollbackRequired: boolean;
  rollbackIdempotent: boolean;
  expiredPayloadNotRestored: boolean;
  noExpiredPayloadReplay: boolean;
  noQueueGrowthBeyondCap: boolean;
  noPersistentStorageWrites: boolean;
  noExportOnFailure: boolean;
  noOsTelemetryOnFailure: boolean;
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

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessDeclaration {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_RETRY_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_RETRY_HARNESS_KIND | string;
  platform: DeviceLifecycleTokenBootstrapNativePlatform | string;
  harnessName: string;
  harnessMarker: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness" | string;
  currentServerState: "challenge_submit_public/disabled" | string;
  publicTokenIssuance: "disabled" | "enabled";
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  persistentStorageWrites: "forbidden" | "allowed";
  bridgeTransport: "local_in_process_native_bridge" | string;
  ttlCleanupFailureRollbackHarness: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessDeclaration;
  ttlCleanupRecoveryRetryCases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryCase[];
  forbiddenFailureRollbackActions: readonly string[];
  forbiddenFailureRollbackFields: readonly string[];
  sourceFiles: readonly string[];
  bindings: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessBindings;
  guards: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessGuards;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessIssueStatus =
  | "ttl_cleanup_recovery_retry_harness_version_mismatch"
  | "ttl_cleanup_recovery_retry_harness_kind_mismatch"
  | "ttl_cleanup_recovery_retry_harness_name_mismatch"
  | "invalid_current_state"
  | "public_issuance_enabled"
  | "network_or_mutation_allowed"
  | "persistent_storage_write_allowed"
  | "invalid_bridge_transport"
  | "ttl_cleanup_failure_rollback_harness_missing"
  | "ttl_cleanup_failure_rollback_harness_not_ready"
  | "ttl_cleanup_failure_rollback_harness_mismatch"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "failure_case_missing"
  | "failure_case_order_mismatch"
  | "rollback_target_mismatch"
  | "failure_policy_mismatch"
  | "failure_persistence_present"
  | "failure_export_present"
  | "failure_os_telemetry_present"
  | "failure_mutation_present"
  | "failure_issuance_present"
  | "failure_identifier_present"
  | "failure_os_handle_present"
  | "failure_redaction_missing"
  | "source_file_missing"
  | "binding_missing"
  | "failure_rollback_guard_missing"
  | "source_missing"
  | "failure_source_marker_missing"
  | "failure_source_forbidden_marker"
  | "current_public_issuance_marker_forbidden"
  | "contract_marker_missing"
  | "operations_marker_missing"
  | "verify_preflight_missing"
  | "ci_preflight_missing"
  | "deploy_preflight_missing";

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessComponent =
  | "bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness"
  | "native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness"
  | "platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-retry-harness"
  | "retention-ttl-cleanup-recovery-retry-source"
  | "current-public-server"
  | "contract-document"
  | "operations-runbook"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessIssue {
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessComponent;
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessIssueStatus;
  detail: string;
  platform?: DeviceLifecycleTokenBootstrapNativePlatform | string;
  ref?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessSourceSnapshot {
  current_public_server_source?: string;
  retention_ttl_cleanup_recovery_retry_sources?: string;
  contract_document_source?: string;
  operations_runbook_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessInput {
  retentionTtlCleanupRecoveryRetryHarnesses: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessDeclaration[];
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessSourceSnapshot;
  native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness_evaluation?:
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessEvaluation;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessEvaluation =
  | {
      status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness_ready";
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
      issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessIssue[];
    };

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessNegativeCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessIssueStatus[];
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessFixtureSet {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_RETRY_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_RETRY_HARNESS_FIXTURE_SET_KIND;
  required_native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness_status:
    "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness_ready";
  required_platforms: readonly DeviceLifecycleTokenBootstrapNativePlatform[];
  required_ttl_cleanup_failure_rollback_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackCase[];
  required_ttl_cleanup_recovery_retry_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryCase[];
  forbidden_failure_rollback_actions: readonly string[];
  forbidden_failure_rollback_fields: readonly string[];
  required_source_files: readonly string[];
  required_failure_source_markers: readonly string[];
  forbidden_failure_source_markers: readonly string[];
  forbidden_current_public_markers: readonly string[];
  required_contract_markers: readonly string[];
  required_operations_markers: readonly string[];
  negative_fixture_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessNegativeCase[];
}

const REQUIRED_TTL_CLEANUP_FAILURE_ROLLBACK_FIXTURE_SET =
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessFixtureSet();
const REQUIRED_TTL_CLEANUP_FAILURE_ROLLBACK_CASES = REQUIRED_TTL_CLEANUP_FAILURE_ROLLBACK_FIXTURE_SET.required_ttl_cleanup_failure_rollback_cases;
const REDACTED_FAILURE_ROLLBACK_FIELDS = REQUIRED_TTL_CLEANUP_FAILURE_ROLLBACK_FIXTURE_SET.forbidden_failure_rollback_fields;

function failureRollbackCaseFromTtlCleanupFailureRollbackCase(
  source: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackCase,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryCase {
  return {
    caseName: `ttl_cleanup_recovery_retry_${source.caseName}`,
    index: source.index,
    sourceTtlCleanupFailureRollbackCaseIndex: source.index,
    sourceReplayOverflowCaseIndex: source.sourceReplayOverflowCaseIndex,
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
    cleanupFailureTrigger: "retry_after_ttl_cleanup_failure_rollback",
    failureResult: "cleanup_rejected_and_rolled_back_locally",
    rollbackTargetState: "challenge_submit_public/disabled",
    rollbackPolicy: "drop_expired_without_export_and_preserve_ring_cap",
    retryPolicy: "retry_only_after_reloading_ttl_expiry_case",
    cleanupIdempotencyScope: "retention_queue_payload_hash_and_expiry_time",
    localOnly: true,
    inMemoryOnly: true,
    deterministicTtlCleanupRecoveryRetry: true,
    ttlPinned: true,
    cleanupFailureRejected: true,
    rollbackRequired: true,
    rollbackIdempotent: true,
    expiredPayloadNotRestored: true,
    noExpiredPayloadReplay: true,
    noQueueGrowthBeyondCap: true,
    dropWithoutExport: true,
    noPersistentStorageWrites: true,
    noExportOnFailure: true,
    noOsTelemetryOnFailure: true,
    noNetworkRequests: true,
    noProductionMutation: true,
    noTokenIssuance: true,
    noPublicTokenIssuance: true,
    noIdentifierFieldsOnFailure: true,
    noOsHandleFieldsOnFailure: true,
    noTokenMaterial: true,
    noPrivateKeyReference: true,
    noTelegramAuthArtifact: true,
    sensitiveFieldsAbsent: REDACTED_FAILURE_ROLLBACK_FIELDS,
  };
}

const REQUIRED_FAILURE_ROLLBACK_CASES = REQUIRED_TTL_CLEANUP_FAILURE_ROLLBACK_CASES.map(failureRollbackCaseFromTtlCleanupFailureRollbackCase) as
  readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryCase[];

const FORBIDDEN_FAILURE_ROLLBACK_ACTIONS = [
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
  "expired_payload_restore",
  "partial_cleanup_commit",
  "unbounded_queue_growth",
  "queue_growth_after_failure",
  "signal_amplification",
  "log_amplification",
  "timer_handle_export",
  "background_cleanup_worker",
] as const;

const REQUIRED_SOURCE_FILES = [
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.mjs",
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.mjs",
] as const;

const REQUIRED_FAILURE_SOURCE_MARKERS = [
  "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness",
  "TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_RETRY_HARNESS",
  "typed_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness",
  "diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_cases",
  "retention_ttl_cleanup_failure_rollback_harness_required",
  "retry_after_ttl_cleanup_failure_rollback",
  "cleanup_rejected_and_rolled_back_locally",
  "rollback_required",
  "rollback_idempotent",
  "expired_payload_not_restored",
  "no_expired_payload_replay",
  "no_queue_growth_beyond_cap",
  "no_persistent_storage_writes",
  "no_export_on_failure",
  "no_os_telemetry_on_failure",
  "no_mutation_on_failure",
  "no_issuance_on_failure",
  "challenge_submit_public/disabled",
  "no_public_token_issuance",
] as const;

const FORBIDDEN_FAILURE_SOURCE_MARKERS = [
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
  "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness",
  "typed native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/retry harness",
  "checked diagnostic sink platform adapter payload retention TTL cleanup failure/rollback harness",
  "challenge_submit_public/disabled",
  "retry after TTL cleanup failure/rollback",
  "cleanup rejected and rolled back locally",
  "rollback required",
  "rollback idempotent",
  "expired payload not restored",
  "no expired payload replay",
  "no queue growth beyond cap",
  "no persistent storage writes",
  "no export on failure",
  "no OS telemetry on failure",
  "no public token issuance",
] as const;

const REQUIRED_OPERATIONS_MARKERS = [
  "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness",
  "npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness",
  "CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_RETRY_HARNESS=0",
  "typed native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/retry harness",
  "retry after TTL cleanup failure/rollback",
] as const;

const PLATFORM_TTL_CLEANUP_FAILURE_ROLLBACK_SOURCE_FILES: Record<DeviceLifecycleTokenBootstrapNativePlatform, string> = {
  android: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.mjs",
  ios: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.mjs",
  desktop: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.mjs",
};

const PLATFORM_FAILURE_ROLLBACK_SOURCE_FILES: Record<DeviceLifecycleTokenBootstrapNativePlatform, string> = {
  android: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.mjs",
  ios: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.mjs",
  desktop: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.mjs",
};

const PLATFORM_FAILURE_ROLLBACK_INTERFACES: Record<DeviceLifecycleTokenBootstrapNativePlatform, string> = {
  android: "AndroidNativeLocalConfirmationDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness",
  ios: "IosNativeLocalConfirmationDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness",
  desktop: "DesktopNativeLocalConfirmationDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness",
};

const PLATFORM_BINDINGS: Record<DeviceLifecycleTokenBootstrapNativePlatform, DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessBindings> =
  Object.fromEntries(DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.map((platform) => [
    platform,
    {
      ttlCleanupFailureRollbackHarnessSourceFile: PLATFORM_TTL_CLEANUP_FAILURE_ROLLBACK_SOURCE_FILES[platform],
      ttlCleanupRecoveryRetryHarnessSourceFile: PLATFORM_FAILURE_ROLLBACK_SOURCE_FILES[platform],
      sharedTtlCleanupRecoveryRetryHarnessRef:
        "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.mjs",
      ttlCleanupFailureRollbackHarnessRef: PLATFORM_TTL_CLEANUP_FAILURE_ROLLBACK_SOURCE_FILES[platform],
      payloadRetentionTtlCleanupRecoveryRetryInterface: PLATFORM_FAILURE_ROLLBACK_INTERFACES[platform],
      rollbackContractRef:
        "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_RETRY_HARNESS.md#ttl-cleanup-recovery-retry-cases",
    },
  ])) as Record<DeviceLifecycleTokenBootstrapNativePlatform, DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessBindings>;

const REFERENCE_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESSES =
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessReferenceDeclarations();

function isNativePlatform(platform: string): platform is DeviceLifecycleTokenBootstrapNativePlatform {
  return DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.includes(platform as DeviceLifecycleTokenBootstrapNativePlatform);
}

function expectedTtlCleanupFailureRollbackHarness(platform: DeviceLifecycleTokenBootstrapNativePlatform):
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessDeclaration {
  const declaration = REFERENCE_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESSES.find((candidate) => candidate.platform === platform);
  if (!declaration) {
    throw new Error(`missing diagnostic sink platform adapter payload retention TTL cleanup failure/rollback harness for ${platform}`);
  }
  return declaration;
}

function issue(
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessComponent,
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessIssueStatus,
  detail: string,
  options: Pick<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessIssue, "platform" | "ref"> = {},
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessIssue {
  return {
    component,
    status,
    detail,
    ...options,
  };
}

function requireSource(
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessIssue[],
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessComponent,
  source: string | undefined,
): string | null {
  if (!source) {
    issues.push(issue(component, "source_missing", `${component} source must be available for TTL cleanup recovery/retry preflight`));
    return null;
  }
  return source;
}

function evaluateDependency(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessInput,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessIssue[],
) {
  const evaluation = input.native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness_evaluation;
  if (!evaluation) {
    issues.push(issue(
      "native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness",
      "ttl_cleanup_failure_rollback_harness_missing",
      "diagnostic sink platform adapter payload retention TTL cleanup recovery/retry harness requires TTL cleanup failure/rollback readiness",
    ));
    return;
  }
  if (evaluation.status !== "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness_ready") {
    issues.push(issue(
      "native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness",
      "ttl_cleanup_failure_rollback_harness_not_ready",
      "diagnostic sink platform adapter payload retention TTL cleanup failure/rollback harness must be ready before recovery/retry can be trusted",
    ));
  }
}

function evaluateFailureRollbackCases(
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessIssue[],
) {
  if (declaration.ttlCleanupRecoveryRetryCases.length !== REQUIRED_FAILURE_ROLLBACK_CASES.length) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-retry-harness", "failure_case_missing", "diagnostic sink platform adapter payload retention TTL cleanup recovery/retry cases are required", {
      platform: declaration.platform,
    }));
  }

  const expectedByIndex = new Map<number, DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryCase>(
    REQUIRED_FAILURE_ROLLBACK_CASES.map((caseItem) => [caseItem.index, caseItem]),
  );
  for (const expected of REQUIRED_FAILURE_ROLLBACK_CASES) {
    const actualAtPosition = declaration.ttlCleanupRecoveryRetryCases[expected.index - 1];
    if (actualAtPosition && actualAtPosition.index !== expected.index) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-retry-harness", "failure_case_order_mismatch", "TTL cleanup recovery/retry case order must remain canonical", {
        platform: declaration.platform,
        ref: expected.caseName,
      }));
    }
  }

  for (const caseItem of declaration.ttlCleanupRecoveryRetryCases) {
    const expected = expectedByIndex.get(caseItem.index);
    if (!expected) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-retry-harness", "failure_case_order_mismatch", "TTL cleanup recovery/retry case index is not canonical", {
        platform: declaration.platform,
        ref: `${caseItem.index}:${caseItem.caseName}`,
      }));
      continue;
    }

    if (caseItem.rollbackTargetState !== expected.rollbackTargetState) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-retry-harness", "rollback_target_mismatch", "TTL cleanup recovery/retry target must remain disabled public state", {
        platform: declaration.platform,
        ref: `${caseItem.index}:${caseItem.caseName}`,
      }));
    }
    if (
      caseItem.caseName !== expected.caseName ||
      caseItem.sourceTtlCleanupFailureRollbackCaseIndex !== expected.sourceTtlCleanupFailureRollbackCaseIndex ||
      caseItem.sourceReplayOverflowCaseIndex !== expected.sourceReplayOverflowCaseIndex ||
      caseItem.sourceRetentionCaseIndex !== expected.sourceRetentionCaseIndex ||
      caseItem.sourceTelemetryCaseIndex !== expected.sourceTelemetryCaseIndex ||
      caseItem.sourceFailureCaseIndex !== expected.sourceFailureCaseIndex ||
      caseItem.sourceReplayCaseIndex !== expected.sourceReplayCaseIndex ||
      caseItem.sourcePayloadTraceIndex !== expected.sourcePayloadTraceIndex ||
      caseItem.adapterEventName !== expected.adapterEventName ||
      caseItem.scenarioEventName !== expected.scenarioEventName ||
      caseItem.diagnosticPayloadKind !== expected.diagnosticPayloadKind
    ) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-retry-harness", "failure_case_order_mismatch", "TTL cleanup recovery/retry cases must mirror TTL cleanup failure/rollback cases", {
        platform: declaration.platform,
        ref: expected.caseName,
      }));
    }
    if (
      caseItem.retentionQueueName !== "redacted_diagnostic_payload_local_ring" ||
      caseItem.maxBufferedPayloads !== 8 ||
      caseItem.maxPayloadBytes !== 1024 ||
      caseItem.retentionTtlMs !== 300000 ||
      caseItem.ttlClock !== "monotonic_local_clock" ||
      caseItem.cleanupFailureTrigger !== "retry_after_ttl_cleanup_failure_rollback" ||
      caseItem.failureResult !== "cleanup_rejected_and_rolled_back_locally" ||
      caseItem.rollbackPolicy !== "drop_expired_without_export_and_preserve_ring_cap" ||
      caseItem.retryPolicy !== "retry_only_after_reloading_ttl_expiry_case" ||
      caseItem.cleanupIdempotencyScope !== "retention_queue_payload_hash_and_expiry_time" ||
      !caseItem.localOnly ||
      !caseItem.inMemoryOnly ||
      !caseItem.deterministicTtlCleanupRecoveryRetry ||
      !caseItem.ttlPinned ||
      !caseItem.cleanupFailureRejected ||
      !caseItem.rollbackRequired ||
      !caseItem.rollbackIdempotent ||
      !caseItem.expiredPayloadNotRestored ||
      !caseItem.noExpiredPayloadReplay ||
      !caseItem.noQueueGrowthBeyondCap ||
      !caseItem.dropWithoutExport
    ) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-retry-harness", "failure_policy_mismatch", "TTL cleanup recovery/retry policy must stay local, deterministic, rollback-only, and bounded", {
        platform: declaration.platform,
        ref: expected.caseName,
      }));
    }
    if (!caseItem.noPersistentStorageWrites) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-retry-harness", "failure_persistence_present", "TTL cleanup recovery/retry must not persist diagnostic payloads", {
        platform: declaration.platform,
        ref: expected.caseName,
      }));
    }
    if (!caseItem.noExportOnFailure) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-retry-harness", "failure_export_present", "TTL cleanup recovery/retry must not export diagnostic payloads", {
        platform: declaration.platform,
        ref: expected.caseName,
      }));
    }
    if (!caseItem.noOsTelemetryOnFailure) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-retry-harness", "failure_os_telemetry_present", "TTL cleanup recovery/retry must not call OS telemetry", {
        platform: declaration.platform,
        ref: expected.caseName,
      }));
    }
    if (!caseItem.noProductionMutation) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-retry-harness", "failure_mutation_present", "TTL cleanup recovery/retry must not mutate production state", {
        platform: declaration.platform,
        ref: expected.caseName,
      }));
    }
    if (!caseItem.noTokenIssuance || !caseItem.noPublicTokenIssuance) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-retry-harness", "failure_issuance_present", "TTL cleanup recovery/retry must not issue tokens", {
        platform: declaration.platform,
        ref: expected.caseName,
      }));
    }
    if (!caseItem.noIdentifierFieldsOnFailure) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-retry-harness", "failure_identifier_present", "TTL cleanup recovery/retry must not expose identifiers", {
        platform: declaration.platform,
        ref: expected.caseName,
      }));
    }
    if (!caseItem.noOsHandleFieldsOnFailure) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-retry-harness", "failure_os_handle_present", "TTL cleanup recovery/retry must not expose OS handles", {
        platform: declaration.platform,
        ref: expected.caseName,
      }));
    }
    if (
      !caseItem.noTokenMaterial ||
      !caseItem.noPrivateKeyReference ||
      !caseItem.noTelegramAuthArtifact ||
      JSON.stringify(caseItem.sensitiveFieldsAbsent) !== JSON.stringify(REDACTED_FAILURE_ROLLBACK_FIELDS)
    ) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-retry-harness", "failure_redaction_missing", "TTL cleanup recovery/retry must preserve redaction exclusions", {
        platform: declaration.platform,
        ref: expected.caseName,
      }));
    }
  }

  const serializedFailure = JSON.stringify({
    ttlCleanupRecoveryRetryCases: declaration.ttlCleanupRecoveryRetryCases,
    forbiddenFailureRollbackActions: declaration.forbiddenFailureRollbackActions,
  });
  for (const forbidden of FORBIDDEN_FAILURE_ROLLBACK_ACTIONS) {
    if (!declaration.forbiddenFailureRollbackActions.includes(forbidden)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-retry-harness", "failure_rollback_guard_missing", `TTL cleanup recovery/retry harness must forbid ${forbidden}`, {
        platform: declaration.platform,
        ref: forbidden,
      }));
    }
    if (serializedFailure.includes(`"allowed_${forbidden}"`)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-retry-harness", "failure_export_present", `TTL cleanup recovery/retry harness must not allow ${forbidden}`, {
        platform: declaration.platform,
        ref: forbidden,
      }));
    }
  }
}

function evaluatePlatformDeclaration(
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessIssue[],
) {
  const platform = declaration.platform;
  const nativePlatform = isNativePlatform(String(platform))
    ? (String(platform) as DeviceLifecycleTokenBootstrapNativePlatform)
    : null;
  if (declaration.v !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_RETRY_HARNESS_VERSION) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-retry-harness", "ttl_cleanup_recovery_retry_harness_version_mismatch", "TTL cleanup recovery/retry harness version mismatch", { platform }));
  }
  if (declaration.kind !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_RETRY_HARNESS_KIND) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-retry-harness", "ttl_cleanup_recovery_retry_harness_kind_mismatch", "TTL cleanup recovery/retry harness kind mismatch", { platform }));
  }
  if (declaration.harnessName !== `phantom-${platform}-token-bootstrap-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness`) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-retry-harness", "ttl_cleanup_recovery_retry_harness_name_mismatch", "TTL cleanup recovery/retry harness name mismatch", { platform }));
  }
  if (declaration.currentServerState !== "challenge_submit_public/disabled") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-retry-harness", "invalid_current_state", "TTL cleanup recovery/retry harness must describe disabled public bootstrap state", { platform }));
  }
  if (declaration.publicTokenIssuance !== "disabled") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-retry-harness", "public_issuance_enabled", "TTL cleanup recovery/retry harness must not enable public token issuance", { platform }));
  }
  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-retry-harness", "network_or_mutation_allowed", "TTL cleanup recovery/retry harness must not allow network access or production mutation", { platform }));
  }
  if (declaration.persistentStorageWrites !== "forbidden") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-retry-harness", "persistent_storage_write_allowed", "TTL cleanup recovery/retry harness must not write persistent storage", { platform }));
  }
  if (declaration.bridgeTransport !== "local_in_process_native_bridge") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-retry-harness", "invalid_bridge_transport", "TTL cleanup recovery/retry harness must stay local in-process", { platform }));
  }
  if (nativePlatform && JSON.stringify(declaration.ttlCleanupFailureRollbackHarness) !== JSON.stringify(expectedTtlCleanupFailureRollbackHarness(nativePlatform))) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-retry-harness", "ttl_cleanup_failure_rollback_harness_mismatch", "TTL cleanup recovery/retry harness must consume checked TTL cleanup failure/rollback declaration", { platform }));
  }
  if (nativePlatform && JSON.stringify(declaration.bindings) !== JSON.stringify(PLATFORM_BINDINGS[nativePlatform])) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-retry-harness", "binding_missing", `${nativePlatform} TTL cleanup recovery/retry bindings must remain canonical`, { platform }));
  }

  evaluateFailureRollbackCases(declaration, issues);

  for (const sourceFile of REQUIRED_SOURCE_FILES) {
    if (!declaration.sourceFiles.includes(sourceFile)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-retry-harness", "source_file_missing", `TTL cleanup recovery/retry harness must reference ${sourceFile}`, {
        platform,
        ref: sourceFile,
      }));
    }
  }

  const guards = declaration.guards;
  if (
    !guards?.ttlCleanupFailureRollbackHarnessRequired ||
    !guards.failureCasesMirrorTtlCleanupFailureRollbackCases ||
    !guards.rollbackTargetsPinned ||
    !guards.deterministicTtlCleanupRecoveryRetry ||
    !guards.retentionTtlPinned ||
    !guards.localInProcessOnly ||
    !guards.inMemoryOnly ||
    !guards.cleanupFailureRejected ||
    !guards.rollbackRequired ||
    !guards.rollbackIdempotent ||
    !guards.expiredPayloadNotRestored ||
    !guards.noExpiredPayloadReplay ||
    !guards.noQueueGrowthBeyondCap ||
    !guards.noPersistentStorageWrites ||
    !guards.noExportOnFailure ||
    !guards.noOsTelemetryOnFailure ||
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
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-retry-harness", "failure_rollback_guard_missing", "TTL cleanup recovery/retry guards must all be true", { platform }));
  }
}

function evaluatePlatforms(
  declarations: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessDeclaration[],
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessIssue[],
) {
  const seen = new Set<string>();
  for (const declaration of declarations) {
    if (!isNativePlatform(String(declaration.platform))) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-retry-harness", "unsupported_platform", `unsupported TTL cleanup recovery/retry platform ${declaration.platform}`, { platform: declaration.platform }));
      continue;
    }
    if (seen.has(declaration.platform)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-retry-harness", "duplicate_platform", `duplicate TTL cleanup recovery/retry platform ${declaration.platform}`, { platform: declaration.platform }));
    }
    seen.add(declaration.platform);
    evaluatePlatformDeclaration(declaration, issues);
  }

  for (const platform of DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS) {
    if (!seen.has(platform)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-retry-harness", "platform_missing", `TTL cleanup recovery/retry harness must include ${platform}`, { platform }));
    }
  }
}

function evaluateSources(
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessSourceSnapshot,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessIssue[],
) {
  const failureRollbackSources = requireSource(issues, "retention-ttl-cleanup-recovery-retry-source", sources.retention_ttl_cleanup_recovery_retry_sources);
  if (failureRollbackSources) {
    for (const marker of REQUIRED_FAILURE_SOURCE_MARKERS) {
      if (!failureRollbackSources.includes(marker)) {
        issues.push(issue("retention-ttl-cleanup-recovery-retry-source", "failure_source_marker_missing", `TTL cleanup recovery/retry source must include ${marker}`, { ref: marker }));
      }
    }
    for (const marker of FORBIDDEN_FAILURE_SOURCE_MARKERS) {
      if (failureRollbackSources.includes(marker)) {
        issues.push(issue("retention-ttl-cleanup-recovery-retry-source", "failure_source_forbidden_marker", `TTL cleanup recovery/retry source must not include ${marker}`, { ref: marker }));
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
  if (verifySource && !verifySource.includes('["run", "check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness"]')) {
    issues.push(issue("verify-script", "verify_preflight_missing", "full verify must run TTL cleanup recovery/retry preflight"));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources.ci_workflow_source);
  if (ciSource) {
    if (!ciSource.includes("Run token bootstrap native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness preflight")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must expose TTL cleanup recovery/retry harness as a named preflight"));
    }
    if (!ciSource.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must run TTL cleanup recovery/retry harness preflight"));
    }
  }

  const deploySource = requireSource(issues, "deploy-script", sources.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_RETRY_HARNESS")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must expose TTL cleanup recovery/retry emergency override"));
    }
    if (!deploySource.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must run TTL cleanup recovery/retry preflight"));
    }
  }
}

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessReferenceDeclarations():
  readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessDeclaration[] {
  return DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.map((platform) => ({
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_RETRY_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_RETRY_HARNESS_KIND,
    platform,
    harnessName: `phantom-${platform}-token-bootstrap-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness`,
    harnessMarker: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness",
    currentServerState: "challenge_submit_public/disabled",
    publicTokenIssuance: "disabled",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    bridgeTransport: "local_in_process_native_bridge",
    ttlCleanupFailureRollbackHarness: expectedTtlCleanupFailureRollbackHarness(platform),
    ttlCleanupRecoveryRetryCases: REQUIRED_FAILURE_ROLLBACK_CASES,
    forbiddenFailureRollbackActions: FORBIDDEN_FAILURE_ROLLBACK_ACTIONS,
    forbiddenFailureRollbackFields: REDACTED_FAILURE_ROLLBACK_FIELDS,
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: PLATFORM_BINDINGS[platform],
    guards: {
      ttlCleanupFailureRollbackHarnessRequired: true,
      failureCasesMirrorTtlCleanupFailureRollbackCases: true,
      rollbackTargetsPinned: true,
      deterministicTtlCleanupRecoveryRetry: true,
      retentionTtlPinned: true,
      localInProcessOnly: true,
      inMemoryOnly: true,
      cleanupFailureRejected: true,
      rollbackRequired: true,
      rollbackIdempotent: true,
      expiredPayloadNotRestored: true,
      noExpiredPayloadReplay: true,
      noQueueGrowthBeyondCap: true,
      noPersistentStorageWrites: true,
      noExportOnFailure: true,
      noOsTelemetryOnFailure: true,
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

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessFixtureSet():
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_RETRY_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_RETRY_HARNESS_FIXTURE_SET_KIND,
    required_native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness_status:
      "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness_ready",
    required_platforms: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
    required_ttl_cleanup_failure_rollback_cases: REQUIRED_TTL_CLEANUP_FAILURE_ROLLBACK_CASES,
    required_ttl_cleanup_recovery_retry_cases: REQUIRED_FAILURE_ROLLBACK_CASES,
    forbidden_failure_rollback_actions: FORBIDDEN_FAILURE_ROLLBACK_ACTIONS,
    forbidden_failure_rollback_fields: REDACTED_FAILURE_ROLLBACK_FIELDS,
    required_source_files: REQUIRED_SOURCE_FILES,
    required_failure_source_markers: REQUIRED_FAILURE_SOURCE_MARKERS,
    forbidden_failure_source_markers: FORBIDDEN_FAILURE_SOURCE_MARKERS,
    forbidden_current_public_markers: FORBIDDEN_CURRENT_PUBLIC_MARKERS,
    required_contract_markers: REQUIRED_CONTRACT_MARKERS,
    required_operations_markers: REQUIRED_OPERATIONS_MARKERS,
    negative_fixture_cases: [
      {
        name: "ttl-cleanup-failure-rollback-harness-not-ready",
        expected_issue_statuses: ["ttl_cleanup_failure_rollback_harness_not_ready"],
      },
      {
        name: "missing-desktop-ttl-cleanup-recovery-retry-harness",
        expected_issue_statuses: ["platform_missing"],
      },
      {
        name: "android-failure-order-drift",
        expected_issue_statuses: ["failure_case_order_mismatch"],
      },
      {
        name: "ios-rollback-target-drift",
        expected_issue_statuses: ["rollback_target_mismatch"],
      },
      {
        name: "desktop-expired-payload-restored",
        expected_issue_statuses: ["failure_policy_mismatch"],
      },
      {
        name: "android-export-on-failure",
        expected_issue_statuses: ["failure_export_present"],
      },
      {
        name: "ios-os-telemetry-on-failure",
        expected_issue_statuses: ["failure_os_telemetry_present"],
      },
      {
        name: "desktop-persistence-on-failure",
        expected_issue_statuses: ["failure_persistence_present"],
      },
      {
        name: "missing-failure-source-marker",
        expected_issue_statuses: ["failure_source_marker_missing"],
      },
      {
        name: "forbidden-failure-source-timer-handle",
        expected_issue_statuses: ["failure_source_forbidden_marker"],
      },
      {
        name: "current-public-runtime-marker",
        expected_issue_statuses: ["current_public_issuance_marker_forbidden"],
      },
    ],
  };
}

export function evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessInput,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessEvaluation {
  const issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessIssue[] = [];

  evaluateDependency(input, issues);
  evaluatePlatforms(input.retentionTtlCleanupRecoveryRetryHarnesses, issues);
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
    status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  };
}



