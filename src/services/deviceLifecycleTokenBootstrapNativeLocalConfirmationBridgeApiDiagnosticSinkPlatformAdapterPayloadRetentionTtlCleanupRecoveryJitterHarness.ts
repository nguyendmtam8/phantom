import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessReferenceDeclarations,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffCase,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessEvaluation,
} from "./deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.js";
import {
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
  type DeviceLifecycleTokenBootstrapNativePlatform,
} from "./deviceLifecycleTokenBootstrapNativeClientContract.js";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_JITTER_HARNESS_VERSION = 1;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_JITTER_HARNESS_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness";
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_JITTER_HARNESS_FIXTURE_SET_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness-fixture-set";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterCase {
  caseName: string;
  index: number;
  sourceTtlCleanupRecoveryBackoffCaseIndex: number;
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
  cleanupFailureTrigger: "retry_after_ttl_cleanup_recovery_backoff" | string;
  cleanupBackoffTrigger: "bounded_backoff_after_ttl_cleanup_recovery_backoff" | string;
  cleanupJitterTrigger: "deterministic_jitter_after_ttl_cleanup_recovery_backoff" | string;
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
  jitterPolicy: "deterministic_local_jitter_without_fingerprintable_timing" | string;
  maxJitterMs: 125 | number;
  jitterScheduleMs: readonly number[];
  jitterClock: "monotonic_local_clock" | string;
  jitterScope: "retention_queue_payload_hash_and_expiry_time" | string;
  jitterSource: "redacted_retention_case_index_only" | string;
  cleanupIdempotencyScope: "retention_queue_payload_hash_and_expiry_time" | string;
  localOnly: boolean;
  inMemoryOnly: boolean;
  deterministicTtlCleanupRecoveryJitter: boolean;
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
  noRandomApi: boolean;
  noWallClockFingerprint: boolean;
  noDeviceFingerprintTiming: boolean;
  noNetworkTimingSignal: boolean;
  noIdentifierDerivedJitter: boolean;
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

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessBindings {
  ttlCleanupRecoveryBackoffHarnessSourceFile: string;
  ttlCleanupRecoveryJitterHarnessSourceFile: string;
  sharedTtlCleanupRecoveryJitterHarnessRef: string;
  ttlCleanupRecoveryBackoffHarnessRef: string;
  payloadRetentionTtlCleanupRecoveryJitterInterface: string;
  rollbackContractRef: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessGuards {
  ttlCleanupRecoveryBackoffHarnessRequired: boolean;
  failureCasesMirrorTtlCleanupRecoveryBackoffCases: boolean;
  rollbackTargetsPinned: boolean;
  deterministicTtlCleanupRecoveryJitter: boolean;
  boundedLocalBackoff: boolean;
  deterministicLocalJitter: boolean;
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
  noRandomApi: boolean;
  noWallClockFingerprint: boolean;
  noDeviceFingerprintTiming: boolean;
  noNetworkTimingSignal: boolean;
  noIdentifierDerivedJitter: boolean;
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

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessDeclaration {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_JITTER_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_JITTER_HARNESS_KIND | string;
  platform: DeviceLifecycleTokenBootstrapNativePlatform | string;
  harnessName: string;
  harnessMarker: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_jitter_harness" | string;
  currentServerState: "challenge_submit_public/disabled" | string;
  publicTokenIssuance: "disabled" | "enabled";
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  persistentStorageWrites: "forbidden" | "allowed";
  bridgeTransport: "local_in_process_native_bridge" | string;
  ttlCleanupRecoveryBackoffHarness: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessDeclaration;
  ttlCleanupRecoveryJitterCases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterCase[];
  forbiddenRecoveryBackoffActions: readonly string[];
  forbiddenRecoveryBackoffFields: readonly string[];
  sourceFiles: readonly string[];
  bindings: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessBindings;
  guards: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessGuards;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessIssueStatus =
  | "ttl_cleanup_recovery_jitter_harness_version_mismatch"
  | "ttl_cleanup_recovery_jitter_harness_kind_mismatch"
  | "ttl_cleanup_recovery_jitter_harness_name_mismatch"
  | "invalid_current_state"
  | "public_issuance_enabled"
  | "network_or_mutation_allowed"
  | "persistent_storage_write_allowed"
  | "invalid_bridge_transport"
  | "ttl_cleanup_recovery_backoff_harness_missing"
  | "ttl_cleanup_recovery_backoff_harness_not_ready"
  | "ttl_cleanup_recovery_backoff_harness_mismatch"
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
  | "recovery_backoff_guard_missing"
  | "source_missing"
  | "failure_source_marker_missing"
  | "failure_source_forbidden_marker"
  | "current_public_issuance_marker_forbidden"
  | "contract_marker_missing"
  | "operations_marker_missing"
  | "verify_preflight_missing"
  | "ci_preflight_missing"
  | "deploy_preflight_missing";

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessComponent =
  | "bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness"
  | "native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness"
  | "platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness"
  | "retention-ttl-cleanup-recovery-jitter-source"
  | "current-public-server"
  | "contract-document"
  | "operations-runbook"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessIssue {
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessComponent;
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessIssueStatus;
  detail: string;
  platform?: DeviceLifecycleTokenBootstrapNativePlatform | string;
  ref?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessSourceSnapshot {
  current_public_server_source?: string;
  retention_ttl_cleanup_recovery_jitter_sources?: string;
  contract_document_source?: string;
  operations_runbook_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessInput {
  retentionTtlCleanupRecoveryJitterHarnesses: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessDeclaration[];
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessSourceSnapshot;
  native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness_evaluation?:
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessEvaluation;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessEvaluation =
  | {
      status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_jitter_harness_ready";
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
      issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessIssue[];
    };

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessNegativeCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessIssueStatus[];
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessFixtureSet {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_JITTER_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_JITTER_HARNESS_FIXTURE_SET_KIND;
  required_native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness_status:
    "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness_ready";
  required_platforms: readonly DeviceLifecycleTokenBootstrapNativePlatform[];
  required_ttl_cleanup_recovery_backoff_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffCase[];
  required_ttl_cleanup_recovery_jitter_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterCase[];
  forbidden_recovery_backoff_actions: readonly string[];
  forbidden_recovery_backoff_fields: readonly string[];
  required_source_files: readonly string[];
  required_failure_source_markers: readonly string[];
  forbidden_failure_source_markers: readonly string[];
  forbidden_current_public_markers: readonly string[];
  required_contract_markers: readonly string[];
  required_operations_markers: readonly string[];
  negative_fixture_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessNegativeCase[];
}

const REQUIRED_TTL_CLEANUP_RECOVERY_BACKOFF_FIXTURE_SET =
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessFixtureSet();
const REQUIRED_TTL_CLEANUP_RECOVERY_BACKOFF_CASES = REQUIRED_TTL_CLEANUP_RECOVERY_BACKOFF_FIXTURE_SET.required_ttl_cleanup_recovery_backoff_cases;
const REDACTED_RECOVERY_BACKOFF_FIELDS = REQUIRED_TTL_CLEANUP_RECOVERY_BACKOFF_FIXTURE_SET.forbidden_recovery_retry_fields;

function recoveryBackoffCaseFromTtlCleanupRecoveryBackoffCase(
  source: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffCase,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterCase {
  return {
    caseName: `ttl_cleanup_recovery_jitter_${source.caseName}`,
    index: source.index,
    sourceTtlCleanupRecoveryBackoffCaseIndex: source.index,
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
    cleanupFailureTrigger: "retry_after_ttl_cleanup_recovery_backoff",
    cleanupBackoffTrigger: "bounded_backoff_after_ttl_cleanup_recovery_backoff",
    cleanupJitterTrigger: "deterministic_jitter_after_ttl_cleanup_recovery_backoff",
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
    jitterPolicy: "deterministic_local_jitter_without_fingerprintable_timing",
    maxJitterMs: 125,
    jitterScheduleMs: [0, 31, 83],
    jitterClock: "monotonic_local_clock",
    jitterScope: "retention_queue_payload_hash_and_expiry_time",
    jitterSource: "redacted_retention_case_index_only",
    cleanupIdempotencyScope: "retention_queue_payload_hash_and_expiry_time",
    localOnly: true,
    inMemoryOnly: true,
    deterministicTtlCleanupRecoveryJitter: true,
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
    noRandomApi: true,
    noWallClockFingerprint: true,
    noDeviceFingerprintTiming: true,
    noNetworkTimingSignal: true,
    noIdentifierDerivedJitter: true,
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
    sensitiveFieldsAbsent: REDACTED_RECOVERY_BACKOFF_FIELDS,
  };
}

const REQUIRED_RECOVERY_BACKOFF_CASES = REQUIRED_TTL_CLEANUP_RECOVERY_BACKOFF_CASES.map(recoveryBackoffCaseFromTtlCleanupRecoveryBackoffCase) as
  readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterCase[];

const FORBIDDEN_RECOVERY_BACKOFF_ACTIONS = [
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
  "fingerprintable_timing_leak",
  "identifier_derived_jitter",
  "wall_clock_jitter",
  "random_jitter_source",
  "network_timing_signal",
] as const;

const REQUIRED_SOURCE_FILES = [
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness.mjs",
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs",
] as const;

const REQUIRED_FAILURE_SOURCE_MARKERS = [
  "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_jitter_harness",
  "TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_JITTER_HARNESS",
  "typed_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_jitter_harness",
  "diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_jitter_cases",
  "retention_ttl_cleanup_recovery_backoff_harness_required",
  "retry_after_ttl_cleanup_recovery_backoff",
  "bounded_backoff_after_ttl_cleanup_recovery_backoff",
  "deterministic_jitter_after_ttl_cleanup_recovery_backoff",
  "deterministic_local_jitter_without_fingerprintable_timing",
  "redacted_retention_case_index_only",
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
  "no_random_api",
  "no_wall_clock_fingerprint",
  "no_device_fingerprint_timing",
  "no_network_timing_signal",
  "no_identifier_derived_jitter",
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
  "Math.random",
  "crypto.getRandomValues",
  "randomBytes",
  "Date.now",
  "performance.now",
  "deviceFingerprint",
  "identifierDerivedJitter",
  "wallClockJitter",
  "networkTimingSignal",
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
  "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_jitter_harness",
  "typed native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/jitter harness",
  "checked diagnostic sink platform adapter payload retention TTL cleanup recovery/backoff harness",
  "challenge_submit_public/disabled",
  "retry after TTL cleanup recovery/backoff",
  "bounded backoff after TTL cleanup recovery/backoff",
  "deterministic jitter after TTL cleanup recovery/backoff",
  "deterministic local jitter without fingerprintable timing",
  "redacted retention case index only",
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
  "no random API",
  "no wall-clock fingerprint",
  "no device fingerprint timing",
  "no network timing signal",
  "no identifier-derived jitter",
  "no persistent storage writes",
  "no export on failure",
  "no export on backoff",
  "no OS telemetry on failure",
  "no OS telemetry on backoff",
  "no public token issuance",
] as const;

const REQUIRED_OPERATIONS_MARKERS = [
  "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_jitter_harness",
  "npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness",
  "CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_JITTER_HARNESS=0",
  "typed native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/jitter harness",
  "retry after TTL cleanup recovery/backoff",
  "bounded backoff after TTL cleanup recovery/backoff",
  "deterministic jitter after TTL cleanup recovery/backoff",
  "deterministic local jitter without fingerprintable timing",
  "bounded local backoff without timer spin",
] as const;

const PLATFORM_TTL_CLEANUP_RECOVERY_BACKOFF_SOURCE_FILES: Record<DeviceLifecycleTokenBootstrapNativePlatform, string> = {
  android: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs",
  ios: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs",
  desktop: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs",
};

const PLATFORM_RECOVERY_BACKOFF_SOURCE_FILES: Record<DeviceLifecycleTokenBootstrapNativePlatform, string> = {
  android: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness.mjs",
  ios: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness.mjs",
  desktop: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness.mjs",
};

const PLATFORM_RECOVERY_BACKOFF_INTERFACES: Record<DeviceLifecycleTokenBootstrapNativePlatform, string> = {
  android: "AndroidNativeLocalConfirmationDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness",
  ios: "IosNativeLocalConfirmationDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness",
  desktop: "DesktopNativeLocalConfirmationDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness",
};

const PLATFORM_BINDINGS: Record<DeviceLifecycleTokenBootstrapNativePlatform, DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessBindings> =
  Object.fromEntries(DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.map((platform) => [
    platform,
    {
      ttlCleanupRecoveryBackoffHarnessSourceFile: PLATFORM_TTL_CLEANUP_RECOVERY_BACKOFF_SOURCE_FILES[platform],
      ttlCleanupRecoveryJitterHarnessSourceFile: PLATFORM_RECOVERY_BACKOFF_SOURCE_FILES[platform],
      sharedTtlCleanupRecoveryJitterHarnessRef:
        "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness.mjs",
      ttlCleanupRecoveryBackoffHarnessRef: PLATFORM_TTL_CLEANUP_RECOVERY_BACKOFF_SOURCE_FILES[platform],
      payloadRetentionTtlCleanupRecoveryJitterInterface: PLATFORM_RECOVERY_BACKOFF_INTERFACES[platform],
      rollbackContractRef:
        "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_JITTER_HARNESS.md#ttl-cleanup-recovery-jitter-cases",
    },
  ])) as Record<DeviceLifecycleTokenBootstrapNativePlatform, DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessBindings>;

const REFERENCE_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESSES =
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessReferenceDeclarations();

function isNativePlatform(platform: string): platform is DeviceLifecycleTokenBootstrapNativePlatform {
  return DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.includes(platform as DeviceLifecycleTokenBootstrapNativePlatform);
}

function expectedTtlCleanupRecoveryBackoffHarness(platform: DeviceLifecycleTokenBootstrapNativePlatform):
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessDeclaration {
  const declaration = REFERENCE_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESSES.find((candidate) => candidate.platform === platform);
  if (!declaration) {
    throw new Error(`missing diagnostic sink platform adapter payload retention TTL cleanup recovery/backoff harness for ${platform}`);
  }
  return declaration;
}

function issue(
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessComponent,
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessIssueStatus,
  detail: string,
  options: Pick<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessIssue, "platform" | "ref"> = {},
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessIssue {
  return {
    component,
    status,
    detail,
    ...options,
  };
}

function requireSource(
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessIssue[],
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessComponent,
  source: string | undefined,
): string | null {
  if (!source) {
    issues.push(issue(component, "source_missing", `${component} source must be available for TTL cleanup recovery/jitter preflight`));
    return null;
  }
  return source;
}

function evaluateDependency(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessInput,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessIssue[],
) {
  const evaluation = input.native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness_evaluation;
  if (!evaluation) {
    issues.push(issue(
      "native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness",
      "ttl_cleanup_recovery_backoff_harness_missing",
      "diagnostic sink platform adapter payload retention TTL cleanup recovery/jitter harness requires TTL cleanup recovery/backoff readiness",
    ));
    return;
  }
  if (evaluation.status !== "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness_ready") {
    issues.push(issue(
      "native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness",
      "ttl_cleanup_recovery_backoff_harness_not_ready",
      "diagnostic sink platform adapter payload retention TTL cleanup recovery/backoff harness must be ready before recovery/jitter can be trusted",
    ));
  }
}

function evaluateRecoveryBackoffCases(
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessIssue[],
) {
  if (declaration.ttlCleanupRecoveryJitterCases.length !== REQUIRED_RECOVERY_BACKOFF_CASES.length) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness", "failure_case_missing", "diagnostic sink platform adapter payload retention TTL cleanup recovery/jitter cases are required", {
      platform: declaration.platform,
    }));
  }

  const expectedByIndex = new Map<number, DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterCase>(
    REQUIRED_RECOVERY_BACKOFF_CASES.map((caseItem) => [caseItem.index, caseItem]),
  );
  for (const expected of REQUIRED_RECOVERY_BACKOFF_CASES) {
    const actualAtPosition = declaration.ttlCleanupRecoveryJitterCases[expected.index - 1];
    if (actualAtPosition && actualAtPosition.index !== expected.index) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness", "failure_case_order_mismatch", "TTL cleanup recovery/jitter case order must remain canonical", {
        platform: declaration.platform,
        ref: expected.caseName,
      }));
    }
  }

  for (const caseItem of declaration.ttlCleanupRecoveryJitterCases) {
    const expected = expectedByIndex.get(caseItem.index);
    if (!expected) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness", "failure_case_order_mismatch", "TTL cleanup recovery/jitter case index is not canonical", {
        platform: declaration.platform,
        ref: `${caseItem.index}:${caseItem.caseName}`,
      }));
      continue;
    }

    if (caseItem.rollbackTargetState !== expected.rollbackTargetState) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness", "rollback_target_mismatch", "TTL cleanup recovery/jitter target must remain disabled public state", {
        platform: declaration.platform,
        ref: `${caseItem.index}:${caseItem.caseName}`,
      }));
    }
    if (
      caseItem.caseName !== expected.caseName ||
      caseItem.sourceTtlCleanupRecoveryBackoffCaseIndex !== expected.sourceTtlCleanupRecoveryBackoffCaseIndex ||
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
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness", "failure_case_order_mismatch", "TTL cleanup recovery/jitter cases must mirror TTL cleanup recovery/backoff cases", {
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
      caseItem.cleanupFailureTrigger !== "retry_after_ttl_cleanup_recovery_backoff" ||
      caseItem.cleanupBackoffTrigger !== "bounded_backoff_after_ttl_cleanup_recovery_backoff" ||
      caseItem.cleanupJitterTrigger !== "deterministic_jitter_after_ttl_cleanup_recovery_backoff" ||
      caseItem.failureResult !== "cleanup_rejected_and_rolled_back_locally" ||
      caseItem.rollbackPolicy !== "drop_expired_without_export_and_preserve_ring_cap" ||
      caseItem.retryPolicy !== "retry_only_after_reloading_ttl_expiry_case" ||
      caseItem.backoffPolicy !== "bounded_local_backoff_without_timer_spin" ||
      caseItem.maxRetryAttempts !== 3 ||
      JSON.stringify(caseItem.backoffScheduleMs) !== JSON.stringify([250, 1000, 5000]) ||
      caseItem.maxBackoffMs !== 5000 ||
      caseItem.backoffClock !== "monotonic_local_clock" ||
      caseItem.backoffScope !== "retention_queue_payload_hash_and_expiry_time" ||
      caseItem.jitterPolicy !== "deterministic_local_jitter_without_fingerprintable_timing" ||
      caseItem.maxJitterMs !== 125 ||
      JSON.stringify(caseItem.jitterScheduleMs) !== JSON.stringify([0, 31, 83]) ||
      caseItem.jitterClock !== "monotonic_local_clock" ||
      caseItem.jitterScope !== "retention_queue_payload_hash_and_expiry_time" ||
      caseItem.jitterSource !== "redacted_retention_case_index_only" ||
      caseItem.cleanupIdempotencyScope !== "retention_queue_payload_hash_and_expiry_time" ||
      !caseItem.localOnly ||
      !caseItem.inMemoryOnly ||
      !caseItem.deterministicTtlCleanupRecoveryJitter ||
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
      !caseItem.noRandomApi ||
      !caseItem.noWallClockFingerprint ||
      !caseItem.noDeviceFingerprintTiming ||
      !caseItem.noNetworkTimingSignal ||
      !caseItem.noIdentifierDerivedJitter ||
      !caseItem.dropWithoutExport
    ) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness", "failure_policy_mismatch", "TTL cleanup recovery/jitter policy must stay local, deterministic, rollback-only, and bounded", {
        platform: declaration.platform,
        ref: expected.caseName,
      }));
    }
    if (!caseItem.noPersistentStorageWrites) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness", "failure_persistence_present", "TTL cleanup recovery/jitter must not persist diagnostic payloads", {
        platform: declaration.platform,
        ref: expected.caseName,
      }));
    }
    if (!caseItem.noExportOnFailure || !caseItem.noExportOnBackoff) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness", "failure_export_present", "TTL cleanup recovery/jitter must not export diagnostic payloads", {
        platform: declaration.platform,
        ref: expected.caseName,
      }));
    }
    if (!caseItem.noOsTelemetryOnFailure || !caseItem.noOsTelemetryOnBackoff) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness", "failure_os_telemetry_present", "TTL cleanup recovery/jitter must not call OS telemetry", {
        platform: declaration.platform,
        ref: expected.caseName,
      }));
    }
    if (!caseItem.noProductionMutation) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness", "failure_mutation_present", "TTL cleanup recovery/jitter must not mutate production state", {
        platform: declaration.platform,
        ref: expected.caseName,
      }));
    }
    if (!caseItem.noTokenIssuance || !caseItem.noPublicTokenIssuance) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness", "failure_issuance_present", "TTL cleanup recovery/jitter must not issue tokens", {
        platform: declaration.platform,
        ref: expected.caseName,
      }));
    }
    if (!caseItem.noIdentifierFieldsOnFailure || !caseItem.noIdentifierFieldsOnBackoff) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness", "failure_identifier_present", "TTL cleanup recovery/jitter must not expose identifiers", {
        platform: declaration.platform,
        ref: expected.caseName,
      }));
    }
    if (!caseItem.noOsHandleFieldsOnFailure || !caseItem.noOsHandleFieldsOnBackoff) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness", "failure_os_handle_present", "TTL cleanup recovery/jitter must not expose OS handles", {
        platform: declaration.platform,
        ref: expected.caseName,
      }));
    }
    if (
      !caseItem.noTokenMaterial ||
      !caseItem.noPrivateKeyReference ||
      !caseItem.noTelegramAuthArtifact ||
      JSON.stringify(caseItem.sensitiveFieldsAbsent) !== JSON.stringify(REDACTED_RECOVERY_BACKOFF_FIELDS)
    ) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness", "failure_redaction_missing", "TTL cleanup recovery/jitter must preserve redaction exclusions", {
        platform: declaration.platform,
        ref: expected.caseName,
      }));
    }
  }

  const serializedFailure = JSON.stringify({
    ttlCleanupRecoveryJitterCases: declaration.ttlCleanupRecoveryJitterCases,
    forbiddenRecoveryBackoffActions: declaration.forbiddenRecoveryBackoffActions,
  });
  for (const forbidden of FORBIDDEN_RECOVERY_BACKOFF_ACTIONS) {
    if (!declaration.forbiddenRecoveryBackoffActions.includes(forbidden)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness", "recovery_backoff_guard_missing", `TTL cleanup recovery/jitter harness must forbid ${forbidden}`, {
        platform: declaration.platform,
        ref: forbidden,
      }));
    }
    if (serializedFailure.includes(`"allowed_${forbidden}"`)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness", "failure_export_present", `TTL cleanup recovery/jitter harness must not allow ${forbidden}`, {
        platform: declaration.platform,
        ref: forbidden,
      }));
    }
  }
}

function evaluatePlatformDeclaration(
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessIssue[],
) {
  const platform = declaration.platform;
  const nativePlatform = isNativePlatform(String(platform))
    ? (String(platform) as DeviceLifecycleTokenBootstrapNativePlatform)
    : null;
  if (declaration.v !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_JITTER_HARNESS_VERSION) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness", "ttl_cleanup_recovery_jitter_harness_version_mismatch", "TTL cleanup recovery/jitter harness version mismatch", { platform }));
  }
  if (declaration.kind !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_JITTER_HARNESS_KIND) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness", "ttl_cleanup_recovery_jitter_harness_kind_mismatch", "TTL cleanup recovery/jitter harness kind mismatch", { platform }));
  }
  if (declaration.harnessName !== `phantom-${platform}-token-bootstrap-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness`) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness", "ttl_cleanup_recovery_jitter_harness_name_mismatch", "TTL cleanup recovery/jitter harness name mismatch", { platform }));
  }
  if (declaration.currentServerState !== "challenge_submit_public/disabled") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness", "invalid_current_state", "TTL cleanup recovery/jitter harness must describe disabled public bootstrap state", { platform }));
  }
  if (declaration.publicTokenIssuance !== "disabled") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness", "public_issuance_enabled", "TTL cleanup recovery/jitter harness must not enable public token issuance", { platform }));
  }
  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness", "network_or_mutation_allowed", "TTL cleanup recovery/jitter harness must not allow network access or production mutation", { platform }));
  }
  if (declaration.persistentStorageWrites !== "forbidden") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness", "persistent_storage_write_allowed", "TTL cleanup recovery/jitter harness must not write persistent storage", { platform }));
  }
  if (declaration.bridgeTransport !== "local_in_process_native_bridge") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness", "invalid_bridge_transport", "TTL cleanup recovery/jitter harness must stay local in-process", { platform }));
  }
  if (nativePlatform && JSON.stringify(declaration.ttlCleanupRecoveryBackoffHarness) !== JSON.stringify(expectedTtlCleanupRecoveryBackoffHarness(nativePlatform))) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness", "ttl_cleanup_recovery_backoff_harness_mismatch", "TTL cleanup recovery/jitter harness must consume checked TTL cleanup recovery/backoff declaration", { platform }));
  }
  if (nativePlatform && JSON.stringify(declaration.bindings) !== JSON.stringify(PLATFORM_BINDINGS[nativePlatform])) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness", "binding_missing", `${nativePlatform} TTL cleanup recovery/jitter bindings must remain canonical`, { platform }));
  }

  evaluateRecoveryBackoffCases(declaration, issues);

  for (const sourceFile of REQUIRED_SOURCE_FILES) {
    if (!declaration.sourceFiles.includes(sourceFile)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness", "source_file_missing", `TTL cleanup recovery/jitter harness must reference ${sourceFile}`, {
        platform,
        ref: sourceFile,
      }));
    }
  }

  const guards = declaration.guards;
  if (
    !guards?.ttlCleanupRecoveryBackoffHarnessRequired ||
    !guards.failureCasesMirrorTtlCleanupRecoveryBackoffCases ||
    !guards.rollbackTargetsPinned ||
    !guards.deterministicTtlCleanupRecoveryJitter ||
    !guards.boundedLocalBackoff ||
    !guards.deterministicLocalJitter ||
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
    !guards.noRandomApi ||
    !guards.noWallClockFingerprint ||
    !guards.noDeviceFingerprintTiming ||
    !guards.noNetworkTimingSignal ||
    !guards.noIdentifierDerivedJitter ||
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
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness", "recovery_backoff_guard_missing", "TTL cleanup recovery/jitter guards must all be true", { platform }));
  }
}

function evaluatePlatforms(
  declarations: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessDeclaration[],
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessIssue[],
) {
  const seen = new Set<string>();
  for (const declaration of declarations) {
    if (!isNativePlatform(String(declaration.platform))) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness", "unsupported_platform", `unsupported TTL cleanup recovery/jitter platform ${declaration.platform}`, { platform: declaration.platform }));
      continue;
    }
    if (seen.has(declaration.platform)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness", "duplicate_platform", `duplicate TTL cleanup recovery/jitter platform ${declaration.platform}`, { platform: declaration.platform }));
    }
    seen.add(declaration.platform);
    evaluatePlatformDeclaration(declaration, issues);
  }

  for (const platform of DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS) {
    if (!seen.has(platform)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness", "platform_missing", `TTL cleanup recovery/jitter harness must include ${platform}`, { platform }));
    }
  }
}

function evaluateSources(
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessSourceSnapshot,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessIssue[],
) {
  const recoveryBackoffSources = requireSource(issues, "retention-ttl-cleanup-recovery-jitter-source", sources.retention_ttl_cleanup_recovery_jitter_sources);
  if (recoveryBackoffSources) {
    for (const marker of REQUIRED_FAILURE_SOURCE_MARKERS) {
      if (!recoveryBackoffSources.includes(marker)) {
        issues.push(issue("retention-ttl-cleanup-recovery-jitter-source", "failure_source_marker_missing", `TTL cleanup recovery/jitter source must include ${marker}`, { ref: marker }));
      }
    }
    for (const marker of FORBIDDEN_FAILURE_SOURCE_MARKERS) {
      if (recoveryBackoffSources.includes(marker)) {
        issues.push(issue("retention-ttl-cleanup-recovery-jitter-source", "failure_source_forbidden_marker", `TTL cleanup recovery/jitter source must not include ${marker}`, { ref: marker }));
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
  if (verifySource && !verifySource.includes('["run", "check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness"]')) {
    issues.push(issue("verify-script", "verify_preflight_missing", "full verify must run TTL cleanup recovery/jitter preflight"));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources.ci_workflow_source);
  if (ciSource) {
    if (!ciSource.includes("Run token bootstrap native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness preflight")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must expose TTL cleanup recovery/jitter harness as a named preflight"));
    }
    if (!ciSource.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must run TTL cleanup recovery/jitter harness preflight"));
    }
  }

  const deploySource = requireSource(issues, "deploy-script", sources.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_JITTER_HARNESS")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must expose TTL cleanup recovery/jitter emergency override"));
    }
    if (!deploySource.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must run TTL cleanup recovery/jitter preflight"));
    }
  }
}

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessReferenceDeclarations():
  readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessDeclaration[] {
  return DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.map((platform) => ({
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_JITTER_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_JITTER_HARNESS_KIND,
    platform,
    harnessName: `phantom-${platform}-token-bootstrap-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness`,
    harnessMarker: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_jitter_harness",
    currentServerState: "challenge_submit_public/disabled",
    publicTokenIssuance: "disabled",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    bridgeTransport: "local_in_process_native_bridge",
    ttlCleanupRecoveryBackoffHarness: expectedTtlCleanupRecoveryBackoffHarness(platform),
    ttlCleanupRecoveryJitterCases: REQUIRED_RECOVERY_BACKOFF_CASES,
    forbiddenRecoveryBackoffActions: FORBIDDEN_RECOVERY_BACKOFF_ACTIONS,
    forbiddenRecoveryBackoffFields: REDACTED_RECOVERY_BACKOFF_FIELDS,
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: PLATFORM_BINDINGS[platform],
    guards: {
      ttlCleanupRecoveryBackoffHarnessRequired: true,
      failureCasesMirrorTtlCleanupRecoveryBackoffCases: true,
      rollbackTargetsPinned: true,
      deterministicTtlCleanupRecoveryJitter: true,
      boundedLocalBackoff: true,
      deterministicLocalJitter: true,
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
      noRandomApi: true,
      noWallClockFingerprint: true,
      noDeviceFingerprintTiming: true,
      noNetworkTimingSignal: true,
      noIdentifierDerivedJitter: true,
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

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessFixtureSet():
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_JITTER_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_JITTER_HARNESS_FIXTURE_SET_KIND,
    required_native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness_status:
      "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness_ready",
    required_platforms: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
    required_ttl_cleanup_recovery_backoff_cases: REQUIRED_TTL_CLEANUP_RECOVERY_BACKOFF_CASES,
    required_ttl_cleanup_recovery_jitter_cases: REQUIRED_RECOVERY_BACKOFF_CASES,
    forbidden_recovery_backoff_actions: FORBIDDEN_RECOVERY_BACKOFF_ACTIONS,
    forbidden_recovery_backoff_fields: REDACTED_RECOVERY_BACKOFF_FIELDS,
    required_source_files: REQUIRED_SOURCE_FILES,
    required_failure_source_markers: REQUIRED_FAILURE_SOURCE_MARKERS,
    forbidden_failure_source_markers: FORBIDDEN_FAILURE_SOURCE_MARKERS,
    forbidden_current_public_markers: FORBIDDEN_CURRENT_PUBLIC_MARKERS,
    required_contract_markers: REQUIRED_CONTRACT_MARKERS,
    required_operations_markers: REQUIRED_OPERATIONS_MARKERS,
    negative_fixture_cases: [
      {
        name: "ttl-cleanup-recovery-backoff-harness-not-ready",
        expected_issue_statuses: ["ttl_cleanup_recovery_backoff_harness_not_ready"],
      },
      {
        name: "missing-desktop-ttl-cleanup-recovery-jitter-harness",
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
        name: "android-jitter-schedule-drift",
        expected_issue_statuses: ["failure_policy_mismatch"],
      },
      {
        name: "ios-random-api-enabled",
        expected_issue_statuses: ["failure_policy_mismatch"],
      },
      {
        name: "desktop-wall-clock-fingerprint-enabled",
        expected_issue_statuses: ["failure_policy_mismatch"],
      },
      {
        name: "android-identifier-derived-jitter-enabled",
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

export function evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessInput,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessEvaluation {
  const issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessIssue[] = [];

  evaluateDependency(input, issues);
  evaluatePlatforms(input.retentionTtlCleanupRecoveryJitterHarnesses, issues);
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
    status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_jitter_harness_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  };
}



