import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessReferenceDeclarations,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryCase,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessEvaluation,
} from "./deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.js";
import {
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
  type DeviceLifecycleTokenBootstrapNativePlatform,
} from "./deviceLifecycleTokenBootstrapNativeClientContract.js";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS_VERSION = 1;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness";
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS_FIXTURE_SET_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness-fixture-set";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffCase {
  caseName: string;
  index: number;
  sourceTtlCleanupRecoveryRetryCaseIndex: number;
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
  cleanupFailureTrigger: "retry_after_ttl_cleanup_recovery_retry" | string;
  cleanupBackoffTrigger: "bounded_backoff_after_ttl_cleanup_recovery_retry" | string;
  failureResult: "cleanup_rejected_and_rolled_back_locally" | string;
  rollbackTargetState: "challenge_submit_public/disabled" | string;
  rollbackPolicy: "drop_expired_without_export_and_preserve_ring_cap" | string;
  retryPolicy: "retry_only_after_reloading_ttl_expiry_case" | string;
  backoffPolicy: "bounded_local_backoff_without_timer_spin" | string;
  maxRetryAttempts: 3 | number;
  backoffScheduleMs: readonly number[];
  maxBackoffMs: 5000 | number;
  backoffClock: "monotonic_local_clock" | string;
  backoffScope: "retention_queue_payload_hash_and_expiry_time" | string;
  cleanupIdempotencyScope: "retention_queue_payload_hash_and_expiry_time" | string;
  localOnly: boolean;
  inMemoryOnly: boolean;
  deterministicTtlCleanupRecoveryBackoff: boolean;
  retrySuppressedDuringBackoff: boolean;
  ttlPinned: boolean;
  cleanupFailureRejected: boolean;
  rollbackRequired: boolean;
  rollbackIdempotent: boolean;
  expiredPayloadNotRestored: boolean;
  noExpiredPayloadReplay: boolean;
  noQueueGrowthBeyondCap: boolean;
  noCpuSpin: boolean;
  noTimerSpin: boolean;
  noSignalAmplification: boolean;
  dropWithoutExport: boolean;
  noPersistentStorageWrites: boolean;
  noExportOnFailure: boolean;
  noExportOnBackoff: boolean;
  noOsTelemetryOnFailure: boolean;
  noOsTelemetryOnBackoff: boolean;
  noNetworkRequests: boolean;
  noProductionMutation: boolean;
  noTokenIssuance: boolean;
  noPublicTokenIssuance: boolean;
  noIdentifierFieldsOnFailure: boolean;
  noIdentifierFieldsOnBackoff: boolean;
  noOsHandleFieldsOnFailure: boolean;
  noOsHandleFieldsOnBackoff: boolean;
  noTokenMaterial: boolean;
  noPrivateKeyReference: boolean;
  noTelegramAuthArtifact: boolean;
  sensitiveFieldsAbsent: readonly string[];
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessBindings {
  ttlCleanupRecoveryRetryHarnessSourceFile: string;
  ttlCleanupRecoveryBackoffHarnessSourceFile: string;
  sharedTtlCleanupRecoveryBackoffHarnessRef: string;
  ttlCleanupRecoveryRetryHarnessRef: string;
  payloadRetentionTtlCleanupRecoveryBackoffInterface: string;
  rollbackContractRef: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessGuards {
  ttlCleanupRecoveryRetryHarnessRequired: boolean;
  failureCasesMirrorTtlCleanupRecoveryRetryCases: boolean;
  rollbackTargetsPinned: boolean;
  deterministicTtlCleanupRecoveryBackoff: boolean;
  boundedLocalBackoff: boolean;
  retrySuppressedDuringBackoff: boolean;
  retentionTtlPinned: boolean;
  localInProcessOnly: boolean;
  inMemoryOnly: boolean;
  cleanupFailureRejected: boolean;
  rollbackRequired: boolean;
  rollbackIdempotent: boolean;
  expiredPayloadNotRestored: boolean;
  noExpiredPayloadReplay: boolean;
  noQueueGrowthBeyondCap: boolean;
  noCpuSpin: boolean;
  noTimerSpin: boolean;
  noSignalAmplification: boolean;
  noPersistentStorageWrites: boolean;
  noExportOnFailure: boolean;
  noExportOnBackoff: boolean;
  noOsTelemetryOnFailure: boolean;
  noOsTelemetryOnBackoff: boolean;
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

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessDeclaration {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS_KIND | string;
  platform: DeviceLifecycleTokenBootstrapNativePlatform | string;
  harnessName: string;
  harnessMarker: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness" | string;
  currentServerState: "challenge_submit_public/disabled" | string;
  publicTokenIssuance: "disabled" | "enabled";
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  persistentStorageWrites: "forbidden" | "allowed";
  bridgeTransport: "local_in_process_native_bridge" | string;
  ttlCleanupRecoveryRetryHarness: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessDeclaration;
  ttlCleanupRecoveryBackoffCases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffCase[];
  forbiddenRecoveryRetryActions: readonly string[];
  forbiddenRecoveryRetryFields: readonly string[];
  sourceFiles: readonly string[];
  bindings: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessBindings;
  guards: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessGuards;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessIssueStatus =
  | "ttl_cleanup_recovery_backoff_harness_version_mismatch"
  | "ttl_cleanup_recovery_backoff_harness_kind_mismatch"
  | "ttl_cleanup_recovery_backoff_harness_name_mismatch"
  | "invalid_current_state"
  | "public_issuance_enabled"
  | "network_or_mutation_allowed"
  | "persistent_storage_write_allowed"
  | "invalid_bridge_transport"
  | "ttl_cleanup_recovery_retry_harness_missing"
  | "ttl_cleanup_recovery_retry_harness_not_ready"
  | "ttl_cleanup_recovery_retry_harness_mismatch"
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
  | "recovery_retry_guard_missing"
  | "source_missing"
  | "failure_source_marker_missing"
  | "failure_source_forbidden_marker"
  | "current_public_issuance_marker_forbidden"
  | "contract_marker_missing"
  | "operations_marker_missing"
  | "verify_preflight_missing"
  | "ci_preflight_missing"
  | "deploy_preflight_missing";

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessComponent =
  | "bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness"
  | "native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness"
  | "platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness"
  | "retention-ttl-cleanup-recovery-backoff-source"
  | "current-public-server"
  | "contract-document"
  | "operations-runbook"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessIssue {
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessComponent;
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessIssueStatus;
  detail: string;
  platform?: DeviceLifecycleTokenBootstrapNativePlatform | string;
  ref?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessSourceSnapshot {
  current_public_server_source?: string;
  retention_ttl_cleanup_recovery_backoff_sources?: string;
  contract_document_source?: string;
  operations_runbook_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessInput {
  retentionTtlCleanupRecoveryBackoffHarnesses: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessDeclaration[];
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessSourceSnapshot;
  native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness_evaluation?:
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessEvaluation;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessEvaluation =
  | {
      status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness_ready";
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
      issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessIssue[];
    };

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessNegativeCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessIssueStatus[];
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessFixtureSet {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS_FIXTURE_SET_KIND;
  required_native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness_status:
    "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness_ready";
  required_platforms: readonly DeviceLifecycleTokenBootstrapNativePlatform[];
  required_ttl_cleanup_recovery_retry_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryCase[];
  required_ttl_cleanup_recovery_backoff_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffCase[];
  forbidden_recovery_retry_actions: readonly string[];
  forbidden_recovery_retry_fields: readonly string[];
  required_source_files: readonly string[];
  required_failure_source_markers: readonly string[];
  forbidden_failure_source_markers: readonly string[];
  forbidden_current_public_markers: readonly string[];
  required_contract_markers: readonly string[];
  required_operations_markers: readonly string[];
  negative_fixture_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessNegativeCase[];
}

const REQUIRED_TTL_CLEANUP_RECOVERY_RETRY_FIXTURE_SET =
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessFixtureSet();
const REQUIRED_TTL_CLEANUP_RECOVERY_RETRY_CASES = REQUIRED_TTL_CLEANUP_RECOVERY_RETRY_FIXTURE_SET.required_ttl_cleanup_recovery_retry_cases;
const REDACTED_RECOVERY_RETRY_FIELDS = REQUIRED_TTL_CLEANUP_RECOVERY_RETRY_FIXTURE_SET.forbidden_failure_rollback_fields;

function recoveryRetryCaseFromTtlCleanupRecoveryRetryCase(
  source: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryCase,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffCase {
  return {
    caseName: `ttl_cleanup_recovery_backoff_${source.caseName}`,
    index: source.index,
    sourceTtlCleanupRecoveryRetryCaseIndex: source.index,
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
    cleanupFailureTrigger: "retry_after_ttl_cleanup_recovery_retry",
    cleanupBackoffTrigger: "bounded_backoff_after_ttl_cleanup_recovery_retry",
    failureResult: "cleanup_rejected_and_rolled_back_locally",
    rollbackTargetState: "challenge_submit_public/disabled",
    rollbackPolicy: "drop_expired_without_export_and_preserve_ring_cap",
    retryPolicy: "retry_only_after_reloading_ttl_expiry_case",
    backoffPolicy: "bounded_local_backoff_without_timer_spin",
    maxRetryAttempts: 3,
    backoffScheduleMs: [250, 1000, 5000],
    maxBackoffMs: 5000,
    backoffClock: "monotonic_local_clock",
    backoffScope: "retention_queue_payload_hash_and_expiry_time",
    cleanupIdempotencyScope: "retention_queue_payload_hash_and_expiry_time",
    localOnly: true,
    inMemoryOnly: true,
    deterministicTtlCleanupRecoveryBackoff: true,
    retrySuppressedDuringBackoff: true,
    ttlPinned: true,
    cleanupFailureRejected: true,
    rollbackRequired: true,
    rollbackIdempotent: true,
    expiredPayloadNotRestored: true,
    noExpiredPayloadReplay: true,
    noQueueGrowthBeyondCap: true,
    noCpuSpin: true,
    noTimerSpin: true,
    noSignalAmplification: true,
    dropWithoutExport: true,
    noPersistentStorageWrites: true,
    noExportOnFailure: true,
    noExportOnBackoff: true,
    noOsTelemetryOnFailure: true,
    noOsTelemetryOnBackoff: true,
    noNetworkRequests: true,
    noProductionMutation: true,
    noTokenIssuance: true,
    noPublicTokenIssuance: true,
    noIdentifierFieldsOnFailure: true,
    noIdentifierFieldsOnBackoff: true,
    noOsHandleFieldsOnFailure: true,
    noOsHandleFieldsOnBackoff: true,
    noTokenMaterial: true,
    noPrivateKeyReference: true,
    noTelegramAuthArtifact: true,
    sensitiveFieldsAbsent: REDACTED_RECOVERY_RETRY_FIELDS,
  };
}

const REQUIRED_RECOVERY_RETRY_CASES = REQUIRED_TTL_CLEANUP_RECOVERY_RETRY_CASES.map(recoveryRetryCaseFromTtlCleanupRecoveryRetryCase) as
  readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffCase[];

const FORBIDDEN_RECOVERY_RETRY_ACTIONS = [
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
  "cpu_spin",
  "timer_spin",
  "busy_loop",
  "immediate_retry_loop",
  "retry_without_backoff",
  "unbounded_backoff",
  "backoff_queue_growth",
  "diagnostic_signal_amplification",
] as const;

const REQUIRED_SOURCE_FILES = [
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs",
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.mjs",
] as const;

const REQUIRED_FAILURE_SOURCE_MARKERS = [
  "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness",
  "TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS",
  "typed_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness",
  "diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_cases",
  "retention_ttl_cleanup_recovery_retry_harness_required",
  "retry_after_ttl_cleanup_recovery_retry",
  "bounded_backoff_after_ttl_cleanup_recovery_retry",
  "bounded_local_backoff_without_timer_spin",
  "retry_suppressed_during_backoff",
  "cleanup_rejected_and_rolled_back_locally",
  "rollback_required",
  "rollback_idempotent",
  "expired_payload_not_restored",
  "no_expired_payload_replay",
  "no_queue_growth_beyond_cap",
  "no_cpu_spin",
  "no_timer_spin",
  "no_signal_amplification",
  "no_persistent_storage_writes",
  "no_export_on_failure",
  "no_export_on_backoff",
  "no_os_telemetry_on_failure",
  "no_os_telemetry_on_backoff",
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
  "while (true)",
  "for (;;)",
  "busyLoop",
  "spinWait",
  "immediateRetryLoop",
  "retryWithoutBackoff",
  "unboundedBackoff",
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
  "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness",
  "typed native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/backoff harness",
  "checked diagnostic sink platform adapter payload retention TTL cleanup recovery/retry harness",
  "challenge_submit_public/disabled",
  "retry after TTL cleanup recovery/retry",
  "bounded backoff after TTL cleanup recovery/retry",
  "bounded local backoff without timer spin",
  "cleanup rejected and rolled back locally",
  "rollback required",
  "rollback idempotent",
  "expired payload not restored",
  "no expired payload replay",
  "no queue growth beyond cap",
  "no CPU spin",
  "no timer spin",
  "no signal amplification",
  "no persistent storage writes",
  "no export on failure",
  "no export on backoff",
  "no OS telemetry on failure",
  "no OS telemetry on backoff",
  "no public token issuance",
] as const;

const REQUIRED_OPERATIONS_MARKERS = [
  "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness",
  "npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness",
  "CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS=0",
  "typed native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/backoff harness",
  "retry after TTL cleanup recovery/retry",
  "bounded backoff after TTL cleanup recovery/retry",
  "bounded local backoff without timer spin",
] as const;

const PLATFORM_TTL_CLEANUP_RECOVERY_RETRY_SOURCE_FILES: Record<DeviceLifecycleTokenBootstrapNativePlatform, string> = {
  android: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.mjs",
  ios: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.mjs",
  desktop: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.mjs",
};

const PLATFORM_RECOVERY_RETRY_SOURCE_FILES: Record<DeviceLifecycleTokenBootstrapNativePlatform, string> = {
  android: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs",
  ios: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs",
  desktop: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs",
};

const PLATFORM_RECOVERY_RETRY_INTERFACES: Record<DeviceLifecycleTokenBootstrapNativePlatform, string> = {
  android: "AndroidNativeLocalConfirmationDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness",
  ios: "IosNativeLocalConfirmationDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness",
  desktop: "DesktopNativeLocalConfirmationDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness",
};

const PLATFORM_BINDINGS: Record<DeviceLifecycleTokenBootstrapNativePlatform, DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessBindings> =
  Object.fromEntries(DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.map((platform) => [
    platform,
    {
      ttlCleanupRecoveryRetryHarnessSourceFile: PLATFORM_TTL_CLEANUP_RECOVERY_RETRY_SOURCE_FILES[platform],
      ttlCleanupRecoveryBackoffHarnessSourceFile: PLATFORM_RECOVERY_RETRY_SOURCE_FILES[platform],
      sharedTtlCleanupRecoveryBackoffHarnessRef:
        "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs",
      ttlCleanupRecoveryRetryHarnessRef: PLATFORM_TTL_CLEANUP_RECOVERY_RETRY_SOURCE_FILES[platform],
      payloadRetentionTtlCleanupRecoveryBackoffInterface: PLATFORM_RECOVERY_RETRY_INTERFACES[platform],
      rollbackContractRef:
        "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS.md#ttl-cleanup-recovery-backoff-cases",
    },
  ])) as Record<DeviceLifecycleTokenBootstrapNativePlatform, DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessBindings>;

const REFERENCE_TTL_CLEANUP_RECOVERY_RETRY_HARNESSES =
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessReferenceDeclarations();

function isNativePlatform(platform: string): platform is DeviceLifecycleTokenBootstrapNativePlatform {
  return DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.includes(platform as DeviceLifecycleTokenBootstrapNativePlatform);
}

function expectedTtlCleanupRecoveryRetryHarness(platform: DeviceLifecycleTokenBootstrapNativePlatform):
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessDeclaration {
  const declaration = REFERENCE_TTL_CLEANUP_RECOVERY_RETRY_HARNESSES.find((candidate) => candidate.platform === platform);
  if (!declaration) {
    throw new Error(`missing diagnostic sink platform adapter payload retention TTL cleanup recovery/retry harness for ${platform}`);
  }
  return declaration;
}

function issue(
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessComponent,
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessIssueStatus,
  detail: string,
  options: Pick<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessIssue, "platform" | "ref"> = {},
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessIssue {
  return {
    component,
    status,
    detail,
    ...options,
  };
}

function requireSource(
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessIssue[],
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessComponent,
  source: string | undefined,
): string | null {
  if (!source) {
    issues.push(issue(component, "source_missing", `${component} source must be available for TTL cleanup recovery/backoff preflight`));
    return null;
  }
  return source;
}

function evaluateDependency(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessInput,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessIssue[],
) {
  const evaluation = input.native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness_evaluation;
  if (!evaluation) {
    issues.push(issue(
      "native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness",
      "ttl_cleanup_recovery_retry_harness_missing",
      "diagnostic sink platform adapter payload retention TTL cleanup recovery/backoff harness requires TTL cleanup recovery/retry readiness",
    ));
    return;
  }
  if (evaluation.status !== "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness_ready") {
    issues.push(issue(
      "native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness",
      "ttl_cleanup_recovery_retry_harness_not_ready",
      "diagnostic sink platform adapter payload retention TTL cleanup recovery/retry harness must be ready before recovery/backoff can be trusted",
    ));
  }
}

function evaluateRecoveryRetryCases(
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessIssue[],
) {
  if (declaration.ttlCleanupRecoveryBackoffCases.length !== REQUIRED_RECOVERY_RETRY_CASES.length) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness", "failure_case_missing", "diagnostic sink platform adapter payload retention TTL cleanup recovery/backoff cases are required", {
      platform: declaration.platform,
    }));
  }

  const expectedByIndex = new Map<number, DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffCase>(
    REQUIRED_RECOVERY_RETRY_CASES.map((caseItem) => [caseItem.index, caseItem]),
  );
  for (const expected of REQUIRED_RECOVERY_RETRY_CASES) {
    const actualAtPosition = declaration.ttlCleanupRecoveryBackoffCases[expected.index - 1];
    if (actualAtPosition && actualAtPosition.index !== expected.index) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness", "failure_case_order_mismatch", "TTL cleanup recovery/backoff case order must remain canonical", {
        platform: declaration.platform,
        ref: expected.caseName,
      }));
    }
  }

  for (const caseItem of declaration.ttlCleanupRecoveryBackoffCases) {
    const expected = expectedByIndex.get(caseItem.index);
    if (!expected) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness", "failure_case_order_mismatch", "TTL cleanup recovery/backoff case index is not canonical", {
        platform: declaration.platform,
        ref: `${caseItem.index}:${caseItem.caseName}`,
      }));
      continue;
    }

    if (caseItem.rollbackTargetState !== expected.rollbackTargetState) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness", "rollback_target_mismatch", "TTL cleanup recovery/backoff target must remain disabled public state", {
        platform: declaration.platform,
        ref: `${caseItem.index}:${caseItem.caseName}`,
      }));
    }
    if (
      caseItem.caseName !== expected.caseName ||
      caseItem.sourceTtlCleanupRecoveryRetryCaseIndex !== expected.sourceTtlCleanupRecoveryRetryCaseIndex ||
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
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness", "failure_case_order_mismatch", "TTL cleanup recovery/backoff cases must mirror TTL cleanup recovery/retry cases", {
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
      caseItem.cleanupFailureTrigger !== "retry_after_ttl_cleanup_recovery_retry" ||
      caseItem.cleanupBackoffTrigger !== "bounded_backoff_after_ttl_cleanup_recovery_retry" ||
      caseItem.failureResult !== "cleanup_rejected_and_rolled_back_locally" ||
      caseItem.rollbackPolicy !== "drop_expired_without_export_and_preserve_ring_cap" ||
      caseItem.retryPolicy !== "retry_only_after_reloading_ttl_expiry_case" ||
      caseItem.backoffPolicy !== "bounded_local_backoff_without_timer_spin" ||
      caseItem.maxRetryAttempts !== 3 ||
      JSON.stringify(caseItem.backoffScheduleMs) !== JSON.stringify([250, 1000, 5000]) ||
      caseItem.maxBackoffMs !== 5000 ||
      caseItem.backoffClock !== "monotonic_local_clock" ||
      caseItem.backoffScope !== "retention_queue_payload_hash_and_expiry_time" ||
      caseItem.cleanupIdempotencyScope !== "retention_queue_payload_hash_and_expiry_time" ||
      !caseItem.localOnly ||
      !caseItem.inMemoryOnly ||
      !caseItem.deterministicTtlCleanupRecoveryBackoff ||
      !caseItem.retrySuppressedDuringBackoff ||
      !caseItem.ttlPinned ||
      !caseItem.cleanupFailureRejected ||
      !caseItem.rollbackRequired ||
      !caseItem.rollbackIdempotent ||
      !caseItem.expiredPayloadNotRestored ||
      !caseItem.noExpiredPayloadReplay ||
      !caseItem.noQueueGrowthBeyondCap ||
      !caseItem.noCpuSpin ||
      !caseItem.noTimerSpin ||
      !caseItem.noSignalAmplification ||
      !caseItem.dropWithoutExport
    ) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness", "failure_policy_mismatch", "TTL cleanup recovery/backoff policy must stay local, deterministic, rollback-only, and bounded", {
        platform: declaration.platform,
        ref: expected.caseName,
      }));
    }
    if (!caseItem.noPersistentStorageWrites) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness", "failure_persistence_present", "TTL cleanup recovery/backoff must not persist diagnostic payloads", {
        platform: declaration.platform,
        ref: expected.caseName,
      }));
    }
    if (!caseItem.noExportOnFailure || !caseItem.noExportOnBackoff) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness", "failure_export_present", "TTL cleanup recovery/backoff must not export diagnostic payloads", {
        platform: declaration.platform,
        ref: expected.caseName,
      }));
    }
    if (!caseItem.noOsTelemetryOnFailure || !caseItem.noOsTelemetryOnBackoff) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness", "failure_os_telemetry_present", "TTL cleanup recovery/backoff must not call OS telemetry", {
        platform: declaration.platform,
        ref: expected.caseName,
      }));
    }
    if (!caseItem.noProductionMutation) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness", "failure_mutation_present", "TTL cleanup recovery/backoff must not mutate production state", {
        platform: declaration.platform,
        ref: expected.caseName,
      }));
    }
    if (!caseItem.noTokenIssuance || !caseItem.noPublicTokenIssuance) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness", "failure_issuance_present", "TTL cleanup recovery/backoff must not issue tokens", {
        platform: declaration.platform,
        ref: expected.caseName,
      }));
    }
    if (!caseItem.noIdentifierFieldsOnFailure || !caseItem.noIdentifierFieldsOnBackoff) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness", "failure_identifier_present", "TTL cleanup recovery/backoff must not expose identifiers", {
        platform: declaration.platform,
        ref: expected.caseName,
      }));
    }
    if (!caseItem.noOsHandleFieldsOnFailure || !caseItem.noOsHandleFieldsOnBackoff) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness", "failure_os_handle_present", "TTL cleanup recovery/backoff must not expose OS handles", {
        platform: declaration.platform,
        ref: expected.caseName,
      }));
    }
    if (
      !caseItem.noTokenMaterial ||
      !caseItem.noPrivateKeyReference ||
      !caseItem.noTelegramAuthArtifact ||
      JSON.stringify(caseItem.sensitiveFieldsAbsent) !== JSON.stringify(REDACTED_RECOVERY_RETRY_FIELDS)
    ) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness", "failure_redaction_missing", "TTL cleanup recovery/backoff must preserve redaction exclusions", {
        platform: declaration.platform,
        ref: expected.caseName,
      }));
    }
  }

  const serializedFailure = JSON.stringify({
    ttlCleanupRecoveryBackoffCases: declaration.ttlCleanupRecoveryBackoffCases,
    forbiddenRecoveryRetryActions: declaration.forbiddenRecoveryRetryActions,
  });
  for (const forbidden of FORBIDDEN_RECOVERY_RETRY_ACTIONS) {
    if (!declaration.forbiddenRecoveryRetryActions.includes(forbidden)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness", "recovery_retry_guard_missing", `TTL cleanup recovery/backoff harness must forbid ${forbidden}`, {
        platform: declaration.platform,
        ref: forbidden,
      }));
    }
    if (serializedFailure.includes(`"allowed_${forbidden}"`)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness", "failure_export_present", `TTL cleanup recovery/backoff harness must not allow ${forbidden}`, {
        platform: declaration.platform,
        ref: forbidden,
      }));
    }
  }
}

function evaluatePlatformDeclaration(
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessIssue[],
) {
  const platform = declaration.platform;
  const nativePlatform = isNativePlatform(String(platform))
    ? (String(platform) as DeviceLifecycleTokenBootstrapNativePlatform)
    : null;
  if (declaration.v !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS_VERSION) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness", "ttl_cleanup_recovery_backoff_harness_version_mismatch", "TTL cleanup recovery/backoff harness version mismatch", { platform }));
  }
  if (declaration.kind !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS_KIND) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness", "ttl_cleanup_recovery_backoff_harness_kind_mismatch", "TTL cleanup recovery/backoff harness kind mismatch", { platform }));
  }
  if (declaration.harnessName !== `phantom-${platform}-token-bootstrap-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness`) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness", "ttl_cleanup_recovery_backoff_harness_name_mismatch", "TTL cleanup recovery/backoff harness name mismatch", { platform }));
  }
  if (declaration.currentServerState !== "challenge_submit_public/disabled") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness", "invalid_current_state", "TTL cleanup recovery/backoff harness must describe disabled public bootstrap state", { platform }));
  }
  if (declaration.publicTokenIssuance !== "disabled") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness", "public_issuance_enabled", "TTL cleanup recovery/backoff harness must not enable public token issuance", { platform }));
  }
  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness", "network_or_mutation_allowed", "TTL cleanup recovery/backoff harness must not allow network access or production mutation", { platform }));
  }
  if (declaration.persistentStorageWrites !== "forbidden") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness", "persistent_storage_write_allowed", "TTL cleanup recovery/backoff harness must not write persistent storage", { platform }));
  }
  if (declaration.bridgeTransport !== "local_in_process_native_bridge") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness", "invalid_bridge_transport", "TTL cleanup recovery/backoff harness must stay local in-process", { platform }));
  }
  if (nativePlatform && JSON.stringify(declaration.ttlCleanupRecoveryRetryHarness) !== JSON.stringify(expectedTtlCleanupRecoveryRetryHarness(nativePlatform))) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness", "ttl_cleanup_recovery_retry_harness_mismatch", "TTL cleanup recovery/backoff harness must consume checked TTL cleanup recovery/retry declaration", { platform }));
  }
  if (nativePlatform && JSON.stringify(declaration.bindings) !== JSON.stringify(PLATFORM_BINDINGS[nativePlatform])) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness", "binding_missing", `${nativePlatform} TTL cleanup recovery/backoff bindings must remain canonical`, { platform }));
  }

  evaluateRecoveryRetryCases(declaration, issues);

  for (const sourceFile of REQUIRED_SOURCE_FILES) {
    if (!declaration.sourceFiles.includes(sourceFile)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness", "source_file_missing", `TTL cleanup recovery/backoff harness must reference ${sourceFile}`, {
        platform,
        ref: sourceFile,
      }));
    }
  }

  const guards = declaration.guards;
  if (
    !guards?.ttlCleanupRecoveryRetryHarnessRequired ||
    !guards.failureCasesMirrorTtlCleanupRecoveryRetryCases ||
    !guards.rollbackTargetsPinned ||
    !guards.deterministicTtlCleanupRecoveryBackoff ||
    !guards.boundedLocalBackoff ||
    !guards.retrySuppressedDuringBackoff ||
    !guards.retentionTtlPinned ||
    !guards.localInProcessOnly ||
    !guards.inMemoryOnly ||
    !guards.cleanupFailureRejected ||
    !guards.rollbackRequired ||
    !guards.rollbackIdempotent ||
    !guards.expiredPayloadNotRestored ||
    !guards.noExpiredPayloadReplay ||
    !guards.noQueueGrowthBeyondCap ||
    !guards.noCpuSpin ||
    !guards.noTimerSpin ||
    !guards.noSignalAmplification ||
    !guards.noPersistentStorageWrites ||
    !guards.noExportOnFailure ||
    !guards.noExportOnBackoff ||
    !guards.noOsTelemetryOnFailure ||
    !guards.noOsTelemetryOnBackoff ||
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
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness", "recovery_retry_guard_missing", "TTL cleanup recovery/backoff guards must all be true", { platform }));
  }
}

function evaluatePlatforms(
  declarations: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessDeclaration[],
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessIssue[],
) {
  const seen = new Set<string>();
  for (const declaration of declarations) {
    if (!isNativePlatform(String(declaration.platform))) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness", "unsupported_platform", `unsupported TTL cleanup recovery/backoff platform ${declaration.platform}`, { platform: declaration.platform }));
      continue;
    }
    if (seen.has(declaration.platform)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness", "duplicate_platform", `duplicate TTL cleanup recovery/backoff platform ${declaration.platform}`, { platform: declaration.platform }));
    }
    seen.add(declaration.platform);
    evaluatePlatformDeclaration(declaration, issues);
  }

  for (const platform of DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS) {
    if (!seen.has(platform)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness", "platform_missing", `TTL cleanup recovery/backoff harness must include ${platform}`, { platform }));
    }
  }
}

function evaluateSources(
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessSourceSnapshot,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessIssue[],
) {
  const recoveryRetrySources = requireSource(issues, "retention-ttl-cleanup-recovery-backoff-source", sources.retention_ttl_cleanup_recovery_backoff_sources);
  if (recoveryRetrySources) {
    for (const marker of REQUIRED_FAILURE_SOURCE_MARKERS) {
      if (!recoveryRetrySources.includes(marker)) {
        issues.push(issue("retention-ttl-cleanup-recovery-backoff-source", "failure_source_marker_missing", `TTL cleanup recovery/backoff source must include ${marker}`, { ref: marker }));
      }
    }
    for (const marker of FORBIDDEN_FAILURE_SOURCE_MARKERS) {
      if (recoveryRetrySources.includes(marker)) {
        issues.push(issue("retention-ttl-cleanup-recovery-backoff-source", "failure_source_forbidden_marker", `TTL cleanup recovery/backoff source must not include ${marker}`, { ref: marker }));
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
  if (verifySource && !verifySource.includes('["run", "check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness"]')) {
    issues.push(issue("verify-script", "verify_preflight_missing", "full verify must run TTL cleanup recovery/backoff preflight"));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources.ci_workflow_source);
  if (ciSource) {
    if (!ciSource.includes("Run token bootstrap native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness preflight")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must expose TTL cleanup recovery/backoff harness as a named preflight"));
    }
    if (!ciSource.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must run TTL cleanup recovery/backoff harness preflight"));
    }
  }

  const deploySource = requireSource(issues, "deploy-script", sources.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must expose TTL cleanup recovery/backoff emergency override"));
    }
    if (!deploySource.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must run TTL cleanup recovery/backoff preflight"));
    }
  }
}

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessReferenceDeclarations():
  readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessDeclaration[] {
  return DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.map((platform) => ({
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS_KIND,
    platform,
    harnessName: `phantom-${platform}-token-bootstrap-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness`,
    harnessMarker: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness",
    currentServerState: "challenge_submit_public/disabled",
    publicTokenIssuance: "disabled",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    bridgeTransport: "local_in_process_native_bridge",
    ttlCleanupRecoveryRetryHarness: expectedTtlCleanupRecoveryRetryHarness(platform),
    ttlCleanupRecoveryBackoffCases: REQUIRED_RECOVERY_RETRY_CASES,
    forbiddenRecoveryRetryActions: FORBIDDEN_RECOVERY_RETRY_ACTIONS,
    forbiddenRecoveryRetryFields: REDACTED_RECOVERY_RETRY_FIELDS,
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: PLATFORM_BINDINGS[platform],
    guards: {
      ttlCleanupRecoveryRetryHarnessRequired: true,
      failureCasesMirrorTtlCleanupRecoveryRetryCases: true,
      rollbackTargetsPinned: true,
      deterministicTtlCleanupRecoveryBackoff: true,
      boundedLocalBackoff: true,
      retrySuppressedDuringBackoff: true,
      retentionTtlPinned: true,
      localInProcessOnly: true,
      inMemoryOnly: true,
      cleanupFailureRejected: true,
      rollbackRequired: true,
      rollbackIdempotent: true,
      expiredPayloadNotRestored: true,
      noExpiredPayloadReplay: true,
      noQueueGrowthBeyondCap: true,
      noCpuSpin: true,
      noTimerSpin: true,
      noSignalAmplification: true,
      noPersistentStorageWrites: true,
      noExportOnFailure: true,
      noExportOnBackoff: true,
      noOsTelemetryOnFailure: true,
      noOsTelemetryOnBackoff: true,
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

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessFixtureSet():
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS_FIXTURE_SET_KIND,
    required_native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness_status:
      "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness_ready",
    required_platforms: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
    required_ttl_cleanup_recovery_retry_cases: REQUIRED_TTL_CLEANUP_RECOVERY_RETRY_CASES,
    required_ttl_cleanup_recovery_backoff_cases: REQUIRED_RECOVERY_RETRY_CASES,
    forbidden_recovery_retry_actions: FORBIDDEN_RECOVERY_RETRY_ACTIONS,
    forbidden_recovery_retry_fields: REDACTED_RECOVERY_RETRY_FIELDS,
    required_source_files: REQUIRED_SOURCE_FILES,
    required_failure_source_markers: REQUIRED_FAILURE_SOURCE_MARKERS,
    forbidden_failure_source_markers: FORBIDDEN_FAILURE_SOURCE_MARKERS,
    forbidden_current_public_markers: FORBIDDEN_CURRENT_PUBLIC_MARKERS,
    required_contract_markers: REQUIRED_CONTRACT_MARKERS,
    required_operations_markers: REQUIRED_OPERATIONS_MARKERS,
    negative_fixture_cases: [
      {
        name: "ttl-cleanup-recovery-retry-harness-not-ready",
        expected_issue_statuses: ["ttl_cleanup_recovery_retry_harness_not_ready"],
      },
      {
        name: "missing-desktop-ttl-cleanup-recovery-backoff-harness",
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
        name: "android-backoff-schedule-drift",
        expected_issue_statuses: ["failure_policy_mismatch"],
      },
      {
        name: "ios-timer-spin-enabled",
        expected_issue_statuses: ["failure_policy_mismatch"],
      },
      {
        name: "desktop-signal-amplification-enabled",
        expected_issue_statuses: ["failure_policy_mismatch"],
      },
      {
        name: "android-export-on-failure",
        expected_issue_statuses: ["failure_export_present"],
      },
      {
        name: "android-export-on-backoff",
        expected_issue_statuses: ["failure_export_present"],
      },
      {
        name: "ios-os-telemetry-on-failure",
        expected_issue_statuses: ["failure_os_telemetry_present"],
      },
      {
        name: "ios-os-telemetry-on-backoff",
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

export function evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessInput,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessEvaluation {
  const issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessIssue[] = [];

  evaluateDependency(input, issues);
  evaluatePlatforms(input.retentionTtlCleanupRecoveryBackoffHarnesses, issues);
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
    status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  };
}



