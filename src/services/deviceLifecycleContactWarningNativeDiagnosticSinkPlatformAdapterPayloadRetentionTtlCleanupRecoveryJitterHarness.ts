import {
  DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF,
  DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS,
  type DeviceLifecycleContactWarningNativeActionKey,
  type DeviceLifecycleContactWarningNativeActionPlatform,
} from "./deviceLifecycleContactWarningNativeActionHarness.js";
import {
  DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS_KIND,
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffFixtureSet,
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessReferenceDeclarations,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffCase,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffEvaluation,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessDeclaration,
} from "./deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.js";
import {
  type DeviceLifecycleContactWarningNativeUiScenario,
} from "./deviceLifecycleContactWarningNativeUiStateContract.js";

export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_JITTER_HARNESS_VERSION = 1;
export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_JITTER_HARNESS_KIND =
  "device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness";
export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_JITTER_HARNESS_FIXTURE_KIND =
  "device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness-fixtures";

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterCase {
  caseName: string;
  stepIndex: number;
  scenario: DeviceLifecycleContactWarningNativeUiScenario | string;
  action: DeviceLifecycleContactWarningNativeActionKey | string;
  sourceTtlCleanupRecoveryBackoffCaseName: string;
  sourceTtlCleanupFailureRollbackCaseName: string;
  sourceTtlCleanupExpiryCaseName: string;
  sourceReplayOverflowCaseName: string;
  sourceRetentionCaseName: string;
  sourceTelemetryCaseName: string;
  sourceFailureCaseName: string;
  sourceReplayCaseName: string;
  sourcePayloadTraceStepIndex: number;
  adapterEventName: string;
  scenarioEventName: string;
  diagnosticPayloadKind: string;
  retentionSlotKey: string;
  retentionQueueName: "contact_warning_redacted_diagnostic_payload_local_ring" | string;
  maxRetainedPayloads: 32 | number;
  retentionTtlMs: 300000 | number;
  ttlClock: "monotonic_local_clock" | string;
  cleanupFailureTrigger: "retry_after_ttl_cleanup_recovery_backoff" | string;
  cleanupBackoffTrigger: "bounded_backoff_after_ttl_cleanup_recovery_backoff" | string;
  cleanupJitterTrigger: "deterministic_jitter_after_ttl_cleanup_recovery_backoff" | string;
  failureResult: "cleanup_rejected_and_rolled_back_locally" | string;
  rollbackPolicy: "drop_expired_without_export_and_preserve_ring_cap" | string;
  retryPolicy: "retry_only_after_reloading_ttl_expiry_case" | string;
  backoffPolicy: "bounded_local_backoff_without_timer_spin" | string;
  maxRetryAttempts: 3 | number;
  backoffScheduleMs: readonly number[];
  maxBackoffMs: 5000 | number;
  backoffClock: "monotonic_local_clock" | string;
  backoffScope: "retention_slot_payload_hash_and_expiry_time" | string;
  jitterPolicy: "deterministic_local_jitter_without_fingerprintable_timing" | string;
  maxJitterMs: 125 | number;
  jitterScheduleMs: readonly number[];
  jitterClock: "monotonic_local_clock" | string;
  jitterScope: "retention_slot_payload_hash_and_expiry_time" | string;
  jitterSource: "redacted_retention_case_index_only" | string;
  cleanupIdempotencyScope: "retention_slot_payload_hash_and_expiry_time" | string;
  localOnly: boolean;
  boundedInMemory: boolean;
  volatileRetentionOnly: boolean;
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
  noPlatformOutputOnFailure: boolean;
  noPlatformOutputOnBackoff: boolean;
  noOsTelemetryOnFailure: boolean;
  noOsTelemetryOnBackoff: boolean;
  noNetworkOnFailure: boolean;
  noNetworkOnBackoff: boolean;
  noProductionMutationOnFailure: boolean;
  noProductionMutationOnBackoff: boolean;
  noServerLifecycleMutationOnFailure: boolean;
  noServerLifecycleMutationOnBackoff: boolean;
  noSilentTrustUpdateOnFailure: boolean;
  noSilentTrustUpdateOnBackoff: boolean;
  noIdentifierFieldsOnFailure: boolean;
  noIdentifierFieldsOnBackoff: boolean;
  noFailurePayloads: boolean;
  noBackoffPayloads: boolean;
  noJitterPayloads: boolean;
  noSecrets: boolean;
  noOsHandleFieldsOnFailure: boolean;
  noOsHandleFieldsOnBackoff: boolean;
  noTelegramAuthArtifact: boolean;
  sensitiveFieldsAbsent: readonly string[];
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessDeclaration {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_JITTER_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_JITTER_HARNESS_KIND | string;
  platform: DeviceLifecycleContactWarningNativeActionPlatform | string;
  harnessName: string;
  harnessMarker: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_jitter_harness" | string;
  dependsOnTtlCleanupRecoveryBackoffHarness:
    typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS_KIND | string;
  actionFixtureRef: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF | string;
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  persistentStorageWrites: "forbidden" | "allowed";
  bridgeTransport: "local_in_process_native_bridge" | string;
  ttlCleanupRecoveryBackoffHarness:
    DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessDeclaration;
  ttlCleanupRecoveryJitterCases:
    readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterCase[];
  forbiddenRecoveryBackoffActions: readonly string[];
  forbiddenRecoveryBackoffFields: readonly string[];
  sourceFiles: readonly string[];
  bindings: {
    ttlCleanupRecoveryBackoffHarnessSourceFile: string;
    ttlCleanupRecoveryJitterHarnessSourceFile: string;
    sharedTtlCleanupRecoveryJitterHarnessRef: string;
    ttlCleanupRecoveryBackoffHarnessRef: string;
    payloadRetentionTtlCleanupRecoveryJitterInterface: string;
    rollbackContractRef: string;
  };
  guards: Record<string, boolean>;
}

export type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterIssueStatus =
  | "ttl_cleanup_recovery_backoff_harness_missing"
  | "ttl_cleanup_recovery_backoff_harness_not_ready"
  | "ttl_cleanup_recovery_jitter_harness_shape_mismatch"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "network_or_mutation_allowed"
  | "persistent_storage_write_allowed"
  | "invalid_bridge_transport"
  | "ttl_cleanup_recovery_backoff_harness_mismatch"
  | "failure_case_missing"
  | "failure_case_order_mismatch"
  | "failure_policy_mismatch"
  | "failure_persistence_present"
  | "failure_export_present"
  | "failure_platform_output_present"
  | "failure_os_telemetry_present"
  | "failure_network_present"
  | "failure_mutation_present"
  | "failure_server_lifecycle_mutation_present"
  | "failure_silent_trust_update_present"
  | "failure_identifier_present"
  | "failure_os_handle_present"
  | "failure_payload_present"
  | "failure_secret_present"
  | "failure_telegram_auth_present"
  | "failure_redaction_missing"
  | "source_file_missing"
  | "binding_missing"
  | "recovery_backoff_guard_missing"
  | "source_missing"
  | "failure_source_marker_missing"
  | "failure_source_forbidden_marker"
  | "public_server_marker_forbidden"
  | "protocol_marker_missing"
  | "security_model_marker_missing"
  | "verify_preflight_missing"
  | "ci_preflight_missing"
  | "deploy_preflight_missing";

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterIssue {
  component: string;
  status: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterIssueStatus;
  detail: string;
  platform?: string;
  ref?: string;
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterSourceSnapshot {
  retention_ttl_cleanup_recovery_jitter_sources?: string;
  current_public_server_source?: string;
  protocol_document_source?: string;
  security_model_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterInput {
  retentionTtlCleanupRecoveryJitterHarnesses:
    readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessDeclaration[];
  sources?: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterSourceSnapshot;
  native_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness_evaluation?:
    DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffEvaluation;
}

export type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterEvaluation =
  | {
      status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_jitter_harness_ready";
      dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness_ready";
      issues: [];
    }
  | {
      status: "not_ready";
      dependency_status:
        "missing" | "not_ready" | "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness_ready";
      issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterIssue[];
    };

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterFixtureSet {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_JITTER_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_JITTER_HARNESS_FIXTURE_KIND;
  required_dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness_ready";
  required_platforms: readonly DeviceLifecycleContactWarningNativeActionPlatform[];
  required_ttl_cleanup_recovery_backoff_cases:
    readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffCase[];
  required_ttl_cleanup_recovery_jitter_cases:
    readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterCase[];
  forbidden_recovery_backoff_actions: readonly string[];
  forbidden_recovery_backoff_fields: readonly string[];
  required_source_files: readonly string[];
  required_failure_source_markers: readonly string[];
  forbidden_failure_source_markers: readonly string[];
  forbidden_public_server_markers: readonly string[];
  negative_fixture_cases: readonly {
    name: string;
    expected_issue_statuses:
      readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterIssueStatus[];
  }[];
}

const TTL_CLEANUP_RECOVERY_BACKOFF_FIXTURE_SET =
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffFixtureSet();
const REQUIRED_TTL_CLEANUP_RECOVERY_BACKOFF_CASES =
  TTL_CLEANUP_RECOVERY_BACKOFF_FIXTURE_SET.required_ttl_cleanup_recovery_backoff_cases;
const REDACTED_RECOVERY_BACKOFF_FIELDS = TTL_CLEANUP_RECOVERY_BACKOFF_FIXTURE_SET.forbidden_recovery_retry_fields;
const TTL_CLEANUP_RECOVERY_BACKOFF_DECLARATIONS =
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessReferenceDeclarations();

function recoveryBackoffCaseFromTtlCleanupRecoveryBackoffCase(
  source: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffCase,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterCase {
  return {
    caseName: `ttl_cleanup_recovery_jitter_${source.caseName}`,
    stepIndex: source.stepIndex,
    scenario: source.scenario,
    action: source.action,
    sourceTtlCleanupRecoveryBackoffCaseName: source.caseName,
    sourceTtlCleanupFailureRollbackCaseName: source.sourceTtlCleanupFailureRollbackCaseName,
    sourceTtlCleanupExpiryCaseName: source.sourceTtlCleanupExpiryCaseName,
    sourceReplayOverflowCaseName: source.sourceReplayOverflowCaseName,
    sourceRetentionCaseName: source.sourceRetentionCaseName,
    sourceTelemetryCaseName: source.sourceTelemetryCaseName,
    sourceFailureCaseName: source.sourceFailureCaseName,
    sourceReplayCaseName: source.sourceReplayCaseName,
    sourcePayloadTraceStepIndex: source.sourcePayloadTraceStepIndex,
    adapterEventName: source.adapterEventName,
    scenarioEventName: source.scenarioEventName,
    diagnosticPayloadKind: source.diagnosticPayloadKind,
    retentionSlotKey: source.retentionSlotKey,
    retentionQueueName: "contact_warning_redacted_diagnostic_payload_local_ring",
    maxRetainedPayloads: 32,
    retentionTtlMs: 300000,
    ttlClock: "monotonic_local_clock",
    cleanupFailureTrigger: "retry_after_ttl_cleanup_recovery_backoff",
    cleanupBackoffTrigger: "bounded_backoff_after_ttl_cleanup_recovery_backoff",
    cleanupJitterTrigger: "deterministic_jitter_after_ttl_cleanup_recovery_backoff",
    failureResult: "cleanup_rejected_and_rolled_back_locally",
    rollbackPolicy: "drop_expired_without_export_and_preserve_ring_cap",
    retryPolicy: "retry_only_after_reloading_ttl_expiry_case",
    backoffPolicy: "bounded_local_backoff_without_timer_spin",
    maxRetryAttempts: 3,
    backoffScheduleMs: [250, 1000, 5000],
    maxBackoffMs: 5000,
    backoffClock: "monotonic_local_clock",
    backoffScope: "retention_slot_payload_hash_and_expiry_time",
    jitterPolicy: "deterministic_local_jitter_without_fingerprintable_timing",
    maxJitterMs: 125,
    jitterScheduleMs: [0, 31, 83],
    jitterClock: "monotonic_local_clock",
    jitterScope: "retention_slot_payload_hash_and_expiry_time",
    jitterSource: "redacted_retention_case_index_only",
    cleanupIdempotencyScope: "retention_slot_payload_hash_and_expiry_time",
    localOnly: true,
    boundedInMemory: true,
    volatileRetentionOnly: true,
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
    noPlatformOutputOnFailure: true,
    noPlatformOutputOnBackoff: true,
    noOsTelemetryOnFailure: true,
    noOsTelemetryOnBackoff: true,
    noNetworkOnFailure: true,
    noNetworkOnBackoff: true,
    noProductionMutationOnFailure: true,
    noProductionMutationOnBackoff: true,
    noServerLifecycleMutationOnFailure: true,
    noServerLifecycleMutationOnBackoff: true,
    noSilentTrustUpdateOnFailure: true,
    noSilentTrustUpdateOnBackoff: true,
    noIdentifierFieldsOnFailure: true,
    noIdentifierFieldsOnBackoff: true,
    noFailurePayloads: true,
    noBackoffPayloads: true,
    noJitterPayloads: true,
    noSecrets: true,
    noOsHandleFieldsOnFailure: true,
    noOsHandleFieldsOnBackoff: true,
    noTelegramAuthArtifact: true,
    sensitiveFieldsAbsent: REDACTED_RECOVERY_BACKOFF_FIELDS,
  };
}

const REQUIRED_RECOVERY_JITTER_CASES = REQUIRED_TTL_CLEANUP_RECOVERY_BACKOFF_CASES.map(
  recoveryBackoffCaseFromTtlCleanupRecoveryBackoffCase,
) as readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterCase[];

const FORBIDDEN_RECOVERY_BACKOFF_ACTIONS = [
  "os_network_telemetry_call",
  "os_telemetry_call",
  "os_crash_reporting_call",
  "os_console_dump_call",
  "os_file_write_call",
  "os_clipboard_export_call",
  "os_debug_export_call",
  "background_upload_call",
  "network_request",
  "platform_output",
  "production_mutation",
  "persistent_storage_write",
  "database_write",
  "file_write",
  "mutation_request",
  "server_lifecycle_mutation",
  "silent_trust_update",
  "identifier_export",
  "os_handle_export",
  "payload_export",
  "diagnostic_export",
  "failure_payload_export",
  "backoff_payload_export",
  "jitter_payload_export",
  "secret_export",
  "raw_payload_export",
  "expired_payload_restore",
  "partial_cleanup_commit",
  "unbounded_queue_growth",
  "queue_growth_after_failure",
  "signal_amplification",
  "diagnostic_signal_amplification",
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
  "fingerprintable_timing_leak",
  "identifier_derived_jitter",
  "wall_clock_jitter",
  "random_jitter_source",
  "network_timing_signal",
  "device_fingerprint_timing",
] as const;

const REQUIRED_SOURCE_FILES = [
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness.mjs",
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness.mjs",
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs",
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs",
] as const;

const REQUIRED_FAILURE_SOURCE_MARKERS = [
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_jitter_harness",
  "CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_JITTER_HARNESS",
  "typed_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_jitter_harness",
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
  "no_platform_output_on_backoff",
  "no_os_telemetry_on_backoff",
  "no_server_lifecycle_mutation",
  "no_silent_trust_update",
] as const;

const FORBIDDEN_FAILURE_SOURCE_MARKERS = [
  "fetch(",
  "XMLHttpRequest",
  "WebSocket(",
  "axios.",
  "analytics.",
  "Sentry.",
  "Crashlytics.",
  "console.log(",
  "console.error(",
  "writeFileSync",
  "appendFileSync",
  "localStorage",
  "sessionStorage",
  "IndexedDB",
  "indexedDB",
  "SQLite",
  "RoomDatabase",
  "SharedPreferences",
  "UserDefaults",
  "Keychain",
  "CredentialManager",
  "telemetryClient",
  "osTelemetry",
  "timerHandle:",
  "setInterval(",
  "setTimeout(",
  "Math.random",
  "crypto.getRandomValues",
  "randomBytes",
  "Date.now",
  "performance.now",
  "deviceFingerprint",
  "identifierDerivedJitter",
  "wallClockJitter",
  "networkTimingSignal",
  "while (true)",
  "for (;;)",
  "busyLoop",
  "spinWait",
  "immediateRetryLoop",
  "retryWithoutBackoff",
  "unboundedBackoff",
  "serverLifecycleMutation",
  "silentTrustUpdate",
] as const;

const FORBIDDEN_PUBLIC_SERVER_MARKERS = [
  "contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness",
  "deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness",
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_jitter_harness",
] as const;

function isNativePlatform(value: string): value is DeviceLifecycleContactWarningNativeActionPlatform {
  return (DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS as readonly string[]).includes(value);
}

function expectedTtlCleanupRecoveryBackoffHarness(platform: DeviceLifecycleContactWarningNativeActionPlatform) {
  const declaration = TTL_CLEANUP_RECOVERY_BACKOFF_DECLARATIONS.find((item) => item.platform === platform);
  if (!declaration) {
    throw new Error(`missing contact-warning TTL cleanup recovery/backoff declaration for ${platform}`);
  }
  return declaration;
}

function expectedBindings(platform: DeviceLifecycleContactWarningNativeActionPlatform) {
  const interfacePrefix = platform === "ios" ? "Ios" : platform[0]!.toUpperCase() + platform.slice(1);
  const ttlCleanupRecoveryBackoffHarnessSourceFile =
    `native/${platform}/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs`;
  const ttlCleanupRecoveryJitterHarnessSourceFile =
    `native/${platform}/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness.mjs`;
  return {
    ttlCleanupRecoveryBackoffHarnessSourceFile,
    ttlCleanupRecoveryJitterHarnessSourceFile,
    sharedTtlCleanupRecoveryJitterHarnessRef:
      "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness.mjs",
    ttlCleanupRecoveryBackoffHarnessRef: ttlCleanupRecoveryBackoffHarnessSourceFile,
    payloadRetentionTtlCleanupRecoveryJitterInterface:
      `${interfacePrefix}ContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness`,
    rollbackContractRef: "docs/PROTOCOL.md#contact-lifecycle-warnings",
  };
}

function makeIssue(
  component: string,
  status: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterIssueStatus,
  detail: string,
  extra: Omit<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterIssue, "component" | "status" | "detail"> = {},
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterIssue {
  return { component, status, detail, ...extra };
}

function recoveryBackoffPolicyIssues(
  backoff: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterCase,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterIssueStatus[] {
  const statuses = new Set<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterIssueStatus>();
  if (
    backoff.retentionQueueName !== "contact_warning_redacted_diagnostic_payload_local_ring" ||
    backoff.maxRetainedPayloads !== 32 ||
    backoff.retentionTtlMs !== 300000 ||
    backoff.ttlClock !== "monotonic_local_clock" ||
    backoff.cleanupFailureTrigger !== "retry_after_ttl_cleanup_recovery_backoff" ||
    backoff.cleanupBackoffTrigger !== "bounded_backoff_after_ttl_cleanup_recovery_backoff" ||
    backoff.cleanupJitterTrigger !== "deterministic_jitter_after_ttl_cleanup_recovery_backoff" ||
    backoff.failureResult !== "cleanup_rejected_and_rolled_back_locally" ||
    backoff.rollbackPolicy !== "drop_expired_without_export_and_preserve_ring_cap" ||
    backoff.retryPolicy !== "retry_only_after_reloading_ttl_expiry_case" ||
    backoff.backoffPolicy !== "bounded_local_backoff_without_timer_spin" ||
    backoff.maxRetryAttempts !== 3 ||
    JSON.stringify(backoff.backoffScheduleMs) !== JSON.stringify([250, 1000, 5000]) ||
    backoff.maxBackoffMs !== 5000 ||
    backoff.backoffClock !== "monotonic_local_clock" ||
    backoff.backoffScope !== "retention_slot_payload_hash_and_expiry_time" ||
    backoff.jitterPolicy !== "deterministic_local_jitter_without_fingerprintable_timing" ||
    backoff.maxJitterMs !== 125 ||
    JSON.stringify(backoff.jitterScheduleMs) !== JSON.stringify([0, 31, 83]) ||
    backoff.jitterClock !== "monotonic_local_clock" ||
    backoff.jitterScope !== "retention_slot_payload_hash_and_expiry_time" ||
    backoff.jitterSource !== "redacted_retention_case_index_only" ||
    backoff.cleanupIdempotencyScope !== "retention_slot_payload_hash_and_expiry_time" ||
    backoff.localOnly !== true ||
    backoff.boundedInMemory !== true ||
    backoff.volatileRetentionOnly !== true ||
    backoff.deterministicTtlCleanupRecoveryJitter !== true ||
    backoff.retrySuppressedDuringBackoff !== true ||
    backoff.ttlPinned !== true ||
    backoff.cleanupFailureRejected !== true ||
    backoff.rollbackRequired !== true ||
    backoff.rollbackIdempotent !== true ||
    backoff.expiredPayloadNotRestored !== true ||
    backoff.noExpiredPayloadReplay !== true ||
    backoff.noQueueGrowthBeyondCap !== true ||
    backoff.noCpuSpin !== true ||
    backoff.noTimerSpin !== true ||
    backoff.noSignalAmplification !== true ||
    backoff.noRandomApi !== true ||
    backoff.noWallClockFingerprint !== true ||
    backoff.noDeviceFingerprintTiming !== true ||
    backoff.noNetworkTimingSignal !== true ||
    backoff.noIdentifierDerivedJitter !== true
  ) {
    statuses.add("failure_policy_mismatch");
  }
  if (backoff.noPersistentStorageWrites !== true) statuses.add("failure_persistence_present");
  if (backoff.noExportOnFailure !== true || backoff.noExportOnBackoff !== true || backoff.dropWithoutExport !== true) {
    statuses.add("failure_export_present");
  }
  if (backoff.noPlatformOutputOnFailure !== true || backoff.noPlatformOutputOnBackoff !== true) {
    statuses.add("failure_platform_output_present");
  }
  if (backoff.noOsTelemetryOnFailure !== true || backoff.noOsTelemetryOnBackoff !== true) {
    statuses.add("failure_os_telemetry_present");
  }
  if (backoff.noNetworkOnFailure !== true || backoff.noNetworkOnBackoff !== true) statuses.add("failure_network_present");
  if (backoff.noProductionMutationOnFailure !== true || backoff.noProductionMutationOnBackoff !== true) {
    statuses.add("failure_mutation_present");
  }
  if (backoff.noServerLifecycleMutationOnFailure !== true || backoff.noServerLifecycleMutationOnBackoff !== true) {
    statuses.add("failure_server_lifecycle_mutation_present");
  }
  if (backoff.noSilentTrustUpdateOnFailure !== true || backoff.noSilentTrustUpdateOnBackoff !== true) {
    statuses.add("failure_silent_trust_update_present");
  }
  if (backoff.noIdentifierFieldsOnFailure !== true || backoff.noIdentifierFieldsOnBackoff !== true) {
    statuses.add("failure_identifier_present");
  }
  if (backoff.noOsHandleFieldsOnFailure !== true || backoff.noOsHandleFieldsOnBackoff !== true) {
    statuses.add("failure_os_handle_present");
  }
  if (backoff.noFailurePayloads !== true || backoff.noBackoffPayloads !== true || backoff.noJitterPayloads !== true) {
    statuses.add("failure_payload_present");
  }
  if (backoff.noSecrets !== true) statuses.add("failure_secret_present");
  if (backoff.noTelegramAuthArtifact !== true) statuses.add("failure_telegram_auth_present");
  return [...statuses];
}

function evaluateDependency(
  input: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterInput,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterIssue[],
) {
  const dependency = input.native_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness_evaluation;
  if (!dependency) {
    issues.push(makeIssue("ttl-cleanup-recovery-backoff-harness", "ttl_cleanup_recovery_backoff_harness_missing", "TTL cleanup recovery/backoff readiness is required"));
    return "missing" as const;
  }
  if (dependency.status !== "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness_ready") {
    issues.push(makeIssue("ttl-cleanup-recovery-backoff-harness", "ttl_cleanup_recovery_backoff_harness_not_ready", "TTL cleanup recovery/backoff harness is not ready"));
    return "not_ready" as const;
  }
  return "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness_ready" as const;
}

function evaluateDeclaration(
  declaration: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessDeclaration,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterIssue[],
) {
  const platform = declaration.platform;
  const nativePlatform = isNativePlatform(String(platform)) ? (String(platform) as DeviceLifecycleContactWarningNativeActionPlatform) : null;
  if (
    declaration.v !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_JITTER_HARNESS_VERSION ||
    declaration.kind !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_JITTER_HARNESS_KIND ||
    declaration.harnessName !== `phantom-${platform}-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness` ||
    declaration.harnessMarker !== "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_jitter_harness" ||
    declaration.dependsOnTtlCleanupRecoveryBackoffHarness !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS_KIND ||
    declaration.actionFixtureRef !== DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF
  ) {
    issues.push(makeIssue("ttl-cleanup-recovery-jitter-harness", "ttl_cleanup_recovery_jitter_harness_shape_mismatch", "TTL cleanup recovery/jitter declaration shape drifted", { platform }));
  }
  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(makeIssue("ttl-cleanup-recovery-jitter-harness", "network_or_mutation_allowed", "network access or production mutation is allowed", { platform }));
  }
  if (declaration.persistentStorageWrites !== "forbidden") {
    issues.push(makeIssue("ttl-cleanup-recovery-jitter-harness", "persistent_storage_write_allowed", "persistent storage writes are allowed", { platform }));
  }
  if (declaration.bridgeTransport !== "local_in_process_native_bridge") {
    issues.push(makeIssue("ttl-cleanup-recovery-jitter-harness", "invalid_bridge_transport", "bridge transport must stay local in-process", { platform }));
  }
  if (nativePlatform) {
    if (JSON.stringify(declaration.ttlCleanupRecoveryBackoffHarness) !== JSON.stringify(expectedTtlCleanupRecoveryBackoffHarness(nativePlatform))) {
      issues.push(makeIssue("ttl-cleanup-recovery-jitter-harness", "ttl_cleanup_recovery_backoff_harness_mismatch", "TTL cleanup recovery/jitter must consume canonical TTL cleanup recovery/backoff declaration", { platform }));
    }
    if (JSON.stringify(declaration.bindings) !== JSON.stringify(expectedBindings(nativePlatform))) {
      issues.push(makeIssue("ttl-cleanup-recovery-jitter-harness", "binding_missing", "TTL cleanup recovery/jitter bindings drifted", { platform }));
    }
  }
  if (declaration.ttlCleanupRecoveryJitterCases.length !== REQUIRED_RECOVERY_JITTER_CASES.length) {
    issues.push(makeIssue("ttl-cleanup-recovery-jitter-harness", "failure_case_order_mismatch", "recovery/jitter case length drifted", { platform }));
  }
  for (let index = 0; index < declaration.ttlCleanupRecoveryJitterCases.length; index += 1) {
    const actual = declaration.ttlCleanupRecoveryJitterCases[index]!;
    const expected = REQUIRED_RECOVERY_JITTER_CASES[index];
    if (expected && actual.caseName !== expected.caseName) {
      issues.push(makeIssue("ttl-cleanup-recovery-jitter-harness", "failure_case_order_mismatch", "recovery/jitter case order drifted", { platform }));
    }
  }
  for (const required of REQUIRED_RECOVERY_JITTER_CASES) {
    const declared = declaration.ttlCleanupRecoveryJitterCases.find((backoff) => backoff.caseName === required.caseName);
    if (!declared) {
      issues.push(makeIssue("ttl-cleanup-recovery-jitter-harness", "failure_case_missing", "recovery/jitter case is missing", { platform, ref: required.caseName }));
      continue;
    }
    if (
      declared.sourceTtlCleanupRecoveryBackoffCaseName !== required.sourceTtlCleanupRecoveryBackoffCaseName ||
      declared.sourceTtlCleanupFailureRollbackCaseName !== required.sourceTtlCleanupFailureRollbackCaseName ||
      declared.sourceTtlCleanupExpiryCaseName !== required.sourceTtlCleanupExpiryCaseName ||
      declared.sourceReplayOverflowCaseName !== required.sourceReplayOverflowCaseName ||
      declared.sourceRetentionCaseName !== required.sourceRetentionCaseName ||
      declared.sourceTelemetryCaseName !== required.sourceTelemetryCaseName ||
      declared.sourceFailureCaseName !== required.sourceFailureCaseName ||
      declared.sourceReplayCaseName !== required.sourceReplayCaseName ||
      declared.sourcePayloadTraceStepIndex !== required.sourcePayloadTraceStepIndex ||
      declared.adapterEventName !== required.adapterEventName ||
      declared.scenarioEventName !== required.scenarioEventName ||
      declared.diagnosticPayloadKind !== required.diagnosticPayloadKind ||
      declared.retentionSlotKey !== required.retentionSlotKey
    ) {
      issues.push(makeIssue("ttl-cleanup-recovery-jitter-harness", "failure_case_order_mismatch", "recovery/jitter case no longer mirrors recovery/backoff", { platform, ref: required.caseName }));
    }
    for (const status of recoveryBackoffPolicyIssues(declared)) {
      issues.push(makeIssue("ttl-cleanup-recovery-jitter-harness", status, "recovery/jitter policy is unsafe", { platform, ref: declared.caseName }));
    }
    for (const field of REDACTED_RECOVERY_BACKOFF_FIELDS) {
      if (!declared.sensitiveFieldsAbsent.includes(field)) {
        issues.push(makeIssue("ttl-cleanup-recovery-jitter-harness", "failure_redaction_missing", "redacted field is missing", { platform, ref: field }));
      }
    }
  }
  for (const field of REDACTED_RECOVERY_BACKOFF_FIELDS) {
    if (!declaration.forbiddenRecoveryBackoffFields.includes(field)) {
      issues.push(makeIssue("ttl-cleanup-recovery-jitter-harness", "failure_redaction_missing", "forbidden field is missing", { platform, ref: field }));
    }
  }
  for (const action of FORBIDDEN_RECOVERY_BACKOFF_ACTIONS) {
    if (!declaration.forbiddenRecoveryBackoffActions.includes(action)) {
      issues.push(makeIssue("ttl-cleanup-recovery-jitter-harness", "recovery_backoff_guard_missing", "forbidden action is missing", { platform, ref: action }));
    }
  }
  for (const sourceFile of REQUIRED_SOURCE_FILES) {
    if (!declaration.sourceFiles.includes(sourceFile)) {
      issues.push(makeIssue("ttl-cleanup-recovery-jitter-harness", "source_file_missing", "source file ref is missing", { platform, ref: sourceFile }));
    }
  }
  for (const [guard, value] of Object.entries(declaration.guards)) {
    if (value !== true) {
      issues.push(makeIssue("ttl-cleanup-recovery-jitter-harness", "recovery_backoff_guard_missing", "guard is disabled", { platform, ref: guard }));
    }
  }
}

function evaluatePlatforms(
  declarations: readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessDeclaration[],
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterIssue[],
) {
  const seen = new Set<string>();
  for (const declaration of declarations) {
    if (!isNativePlatform(String(declaration.platform))) {
      issues.push(makeIssue("ttl-cleanup-recovery-jitter-harness", "unsupported_platform", "unsupported platform", { platform: String(declaration.platform) }));
      continue;
    }
    if (seen.has(declaration.platform)) {
      issues.push(makeIssue("ttl-cleanup-recovery-jitter-harness", "duplicate_platform", "duplicate platform", { platform: declaration.platform }));
    }
    seen.add(declaration.platform);
    evaluateDeclaration(declaration, issues);
  }
  for (const platform of DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS) {
    if (!seen.has(platform)) {
      issues.push(makeIssue("ttl-cleanup-recovery-jitter-harness", "platform_missing", "required platform is missing", { platform }));
    }
  }
}

function requireSource(
  source: string | undefined,
  component: string,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterIssue[],
) {
  if (!source) {
    issues.push(makeIssue(component, "source_missing", "source snapshot is missing"));
    return "";
  }
  return source;
}

function evaluateSources(
  sources: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterSourceSnapshot | undefined,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterIssue[],
) {
  const backoffSources = requireSource(sources?.retention_ttl_cleanup_recovery_jitter_sources, "recovery-jitter-source", issues);
  if (backoffSources) {
    for (const marker of REQUIRED_FAILURE_SOURCE_MARKERS) {
      if (!backoffSources.includes(marker)) {
        issues.push(makeIssue("recovery-jitter-source", "failure_source_marker_missing", "recovery/jitter source marker is missing", { ref: marker }));
      }
    }
    for (const marker of FORBIDDEN_FAILURE_SOURCE_MARKERS) {
      if (backoffSources.includes(marker)) {
        issues.push(makeIssue("recovery-jitter-source", "failure_source_forbidden_marker", "recovery/jitter source contains forbidden marker", { ref: marker }));
      }
    }
  }
  const serverSource = requireSource(sources?.current_public_server_source, "current-public-server", issues);
  for (const marker of FORBIDDEN_PUBLIC_SERVER_MARKERS) {
    if (serverSource.includes(marker)) {
      issues.push(makeIssue("current-public-server", "public_server_marker_forbidden", "recovery/jitter harness must remain unmounted", { ref: marker }));
    }
  }
  const protocolSource = requireSource(sources?.protocol_document_source, "protocol-document", issues);
  if (!protocolSource.includes("native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_jitter_harness") ||
    !protocolSource.includes("contact-warning diagnostic sink platform adapter payload retention TTL cleanup recovery/jitter")) {
    issues.push(makeIssue("protocol-document", "protocol_marker_missing", "protocol marker is missing"));
  }
  const securitySource = requireSource(sources?.security_model_source, "security-model", issues);
  if (!securitySource.includes("native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_jitter_harness") ||
    !securitySource.includes("TTL cleanup recovery/jitter")) {
    issues.push(makeIssue("security-model", "security_model_marker_missing", "security model marker is missing"));
  }
  const verifySource = requireSource(sources?.verify_script_source, "verify-script", issues);
  if (!verifySource.includes('["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness"]')) {
    issues.push(makeIssue("verify-script", "verify_preflight_missing", "verify preflight is missing"));
  }
  const ciSource = requireSource(sources?.ci_workflow_source, "ci-workflow", issues);
  if (!ciSource.includes("Run contact-warning native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness preflight") ||
    !ciSource.includes("npm run check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness")) {
    issues.push(makeIssue("ci-workflow", "ci_preflight_missing", "CI preflight is missing"));
  }
  const deploySource = requireSource(sources?.deploy_script_source, "deploy-script", issues);
  if (!deploySource.includes("CHECK_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_JITTER_HARNESS") ||
    !deploySource.includes("npm run check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness")) {
    issues.push(makeIssue("deploy-script", "deploy_preflight_missing", "deploy preflight is missing"));
  }
}

export function createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessReferenceDeclarations():
  readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessDeclaration[] {
  return DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS.map((platform) => ({
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_JITTER_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_JITTER_HARNESS_KIND,
    platform,
    harnessName: `phantom-${platform}-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness`,
    harnessMarker: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_jitter_harness",
    dependsOnTtlCleanupRecoveryBackoffHarness:
      DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS_KIND,
    actionFixtureRef: DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF,
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    bridgeTransport: "local_in_process_native_bridge",
    ttlCleanupRecoveryBackoffHarness: expectedTtlCleanupRecoveryBackoffHarness(platform),
    ttlCleanupRecoveryJitterCases: REQUIRED_RECOVERY_JITTER_CASES,
    forbiddenRecoveryBackoffActions: FORBIDDEN_RECOVERY_BACKOFF_ACTIONS,
    forbiddenRecoveryBackoffFields: REDACTED_RECOVERY_BACKOFF_FIELDS,
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: expectedBindings(platform),
    guards: {
      ttlCleanupRecoveryBackoffHarnessRequired: true,
      failureCasesMirrorTtlCleanupRecoveryBackoffCases: true,
      deterministicTtlCleanupRecoveryJitter: true,
      boundedLocalBackoff: true,
      deterministicLocalJitter: true,
      retrySuppressedDuringBackoff: true,
      retentionTtlPinned: true,
      localInProcessOnly: true,
      boundedInMemory: true,
      volatileRetentionOnly: true,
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
      noPlatformOutputOnFailure: true,
      noPlatformOutputOnBackoff: true,
      noOsTelemetryOnFailure: true,
      noOsTelemetryOnBackoff: true,
      noNetworkRequests: true,
      noProductionMutation: true,
      noServerLifecycleMutation: true,
      noSilentTrustUpdate: true,
      noIdentifiers: true,
      noOsTelemetryHandles: true,
      noFailurePayloads: true,
      noBackoffPayloads: true,
      noJitterPayloads: true,
      noSecrets: true,
      noTelegramAuthArtifacts: true,
      noBackgroundUpload: true,
    },
  }));
}

export function createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterFixtureSet():
  DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_JITTER_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_JITTER_HARNESS_FIXTURE_KIND,
    required_dependency_status:
      "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness_ready",
    required_platforms: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS,
    required_ttl_cleanup_recovery_backoff_cases: REQUIRED_TTL_CLEANUP_RECOVERY_BACKOFF_CASES,
    required_ttl_cleanup_recovery_jitter_cases: REQUIRED_RECOVERY_JITTER_CASES,
    forbidden_recovery_backoff_actions: FORBIDDEN_RECOVERY_BACKOFF_ACTIONS,
    forbidden_recovery_backoff_fields: REDACTED_RECOVERY_BACKOFF_FIELDS,
    required_source_files: REQUIRED_SOURCE_FILES,
    required_failure_source_markers: REQUIRED_FAILURE_SOURCE_MARKERS,
    forbidden_failure_source_markers: FORBIDDEN_FAILURE_SOURCE_MARKERS,
    forbidden_public_server_markers: FORBIDDEN_PUBLIC_SERVER_MARKERS,
    negative_fixture_cases: [
      { name: "ttl-cleanup-recovery-backoff-harness-not-ready", expected_issue_statuses: ["ttl_cleanup_recovery_backoff_harness_not_ready"] },
      { name: "missing-desktop-ttl-cleanup-recovery-jitter-harness", expected_issue_statuses: ["platform_missing"] },
      { name: "android-backoff-order-drift", expected_issue_statuses: ["failure_case_order_mismatch"] },
      { name: "ios-expired-payload-restored", expected_issue_statuses: ["failure_policy_mismatch"] },
      { name: "desktop-timer-spin-enabled", expected_issue_statuses: ["failure_policy_mismatch"] },
      { name: "android-backoff-schedule-drift", expected_issue_statuses: ["failure_policy_mismatch"] },
      { name: "android-jitter-schedule-drift", expected_issue_statuses: ["failure_policy_mismatch"] },
      { name: "ios-random-api-enabled", expected_issue_statuses: ["failure_policy_mismatch"] },
      { name: "desktop-wall-clock-fingerprint-enabled", expected_issue_statuses: ["failure_policy_mismatch"] },
      { name: "android-identifier-derived-jitter-enabled", expected_issue_statuses: ["failure_policy_mismatch"] },
      { name: "android-export-on-backoff", expected_issue_statuses: ["failure_export_present"] },
      { name: "ios-os-telemetry-on-backoff", expected_issue_statuses: ["failure_os_telemetry_present"] },
      { name: "desktop-persistence-on-backoff", expected_issue_statuses: ["failure_persistence_present"] },
      { name: "missing-backoff-source-marker", expected_issue_statuses: ["failure_source_marker_missing"] },
      { name: "forbidden-backoff-source-timer-handle", expected_issue_statuses: ["failure_source_forbidden_marker"] },
      { name: "public-server-marker-forbidden", expected_issue_statuses: ["public_server_marker_forbidden"] },
    ],
  };
}

export function evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness(
  input: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterInput,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterEvaluation {
  const issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterIssue[] = [];
  const dependencyStatus = evaluateDependency(input, issues);
  evaluatePlatforms(input.retentionTtlCleanupRecoveryJitterHarnesses, issues);
  evaluateSources(input.sources, issues);
  if (issues.length === 0) {
    return {
      status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_jitter_harness_ready",
      dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness_ready",
      issues: [],
    };
  }
  return {
    status: "not_ready",
    dependency_status: dependencyStatus,
    issues,
  };
}
