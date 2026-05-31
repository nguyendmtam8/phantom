import {
  DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF,
  DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS,
  type DeviceLifecycleContactWarningNativeActionKey,
  type DeviceLifecycleContactWarningNativeActionPlatform,
} from "./deviceLifecycleContactWarningNativeActionHarness.js";
import {
  DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_RETRY_HARNESS_KIND,
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryFixtureSet,
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessReferenceDeclarations,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryCase,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryEvaluation,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessDeclaration,
} from "./deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.js";
import {
  type DeviceLifecycleContactWarningNativeUiScenario,
} from "./deviceLifecycleContactWarningNativeUiStateContract.js";

export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS_VERSION = 1;
export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS_KIND =
  "device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness";
export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS_FIXTURE_KIND =
  "device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness-fixtures";

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffCase {
  caseName: string;
  stepIndex: number;
  scenario: DeviceLifecycleContactWarningNativeUiScenario | string;
  action: DeviceLifecycleContactWarningNativeActionKey | string;
  sourceTtlCleanupRecoveryRetryCaseName: string;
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
  cleanupFailureTrigger: "retry_after_ttl_cleanup_recovery_retry" | string;
  cleanupBackoffTrigger: "bounded_backoff_after_ttl_cleanup_recovery_retry" | string;
  failureResult: "cleanup_rejected_and_rolled_back_locally" | string;
  rollbackPolicy: "drop_expired_without_export_and_preserve_ring_cap" | string;
  retryPolicy: "retry_only_after_reloading_ttl_expiry_case" | string;
  backoffPolicy: "bounded_local_backoff_without_timer_spin" | string;
  maxRetryAttempts: 3 | number;
  backoffScheduleMs: readonly number[];
  maxBackoffMs: 5000 | number;
  backoffClock: "monotonic_local_clock" | string;
  backoffScope: "retention_slot_payload_hash_and_expiry_time" | string;
  cleanupIdempotencyScope: "retention_slot_payload_hash_and_expiry_time" | string;
  localOnly: boolean;
  boundedInMemory: boolean;
  volatileRetentionOnly: boolean;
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
  noSecrets: boolean;
  noOsHandleFieldsOnFailure: boolean;
  noOsHandleFieldsOnBackoff: boolean;
  noTelegramAuthArtifact: boolean;
  sensitiveFieldsAbsent: readonly string[];
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessDeclaration {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS_KIND | string;
  platform: DeviceLifecycleContactWarningNativeActionPlatform | string;
  harnessName: string;
  harnessMarker: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness" | string;
  dependsOnTtlCleanupRecoveryRetryHarness:
    typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_RETRY_HARNESS_KIND | string;
  actionFixtureRef: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF | string;
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  persistentStorageWrites: "forbidden" | "allowed";
  bridgeTransport: "local_in_process_native_bridge" | string;
  ttlCleanupRecoveryRetryHarness:
    DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessDeclaration;
  ttlCleanupRecoveryBackoffCases:
    readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffCase[];
  forbiddenRecoveryRetryActions: readonly string[];
  forbiddenRecoveryRetryFields: readonly string[];
  sourceFiles: readonly string[];
  bindings: {
    ttlCleanupRecoveryRetryHarnessSourceFile: string;
    ttlCleanupRecoveryBackoffHarnessSourceFile: string;
    sharedTtlCleanupRecoveryBackoffHarnessRef: string;
    ttlCleanupRecoveryRetryHarnessRef: string;
    payloadRetentionTtlCleanupRecoveryBackoffInterface: string;
    rollbackContractRef: string;
  };
  guards: Record<string, boolean>;
}

export type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffIssueStatus =
  | "ttl_cleanup_recovery_retry_harness_missing"
  | "ttl_cleanup_recovery_retry_harness_not_ready"
  | "ttl_cleanup_recovery_backoff_harness_shape_mismatch"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "network_or_mutation_allowed"
  | "persistent_storage_write_allowed"
  | "invalid_bridge_transport"
  | "ttl_cleanup_recovery_retry_harness_mismatch"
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
  | "recovery_retry_guard_missing"
  | "source_missing"
  | "failure_source_marker_missing"
  | "failure_source_forbidden_marker"
  | "public_server_marker_forbidden"
  | "protocol_marker_missing"
  | "security_model_marker_missing"
  | "verify_preflight_missing"
  | "ci_preflight_missing"
  | "deploy_preflight_missing";

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffIssue {
  component: string;
  status: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffIssueStatus;
  detail: string;
  platform?: string;
  ref?: string;
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffSourceSnapshot {
  retention_ttl_cleanup_recovery_backoff_sources?: string;
  current_public_server_source?: string;
  protocol_document_source?: string;
  security_model_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffInput {
  retentionTtlCleanupRecoveryBackoffHarnesses:
    readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessDeclaration[];
  sources?: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffSourceSnapshot;
  native_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness_evaluation?:
    DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryEvaluation;
}

export type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffEvaluation =
  | {
      status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness_ready";
      dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness_ready";
      issues: [];
    }
  | {
      status: "not_ready";
      dependency_status:
        "missing" | "not_ready" | "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness_ready";
      issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffIssue[];
    };

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffFixtureSet {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS_FIXTURE_KIND;
  required_dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness_ready";
  required_platforms: readonly DeviceLifecycleContactWarningNativeActionPlatform[];
  required_ttl_cleanup_recovery_retry_cases:
    readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryCase[];
  required_ttl_cleanup_recovery_backoff_cases:
    readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffCase[];
  forbidden_recovery_retry_actions: readonly string[];
  forbidden_recovery_retry_fields: readonly string[];
  required_source_files: readonly string[];
  required_failure_source_markers: readonly string[];
  forbidden_failure_source_markers: readonly string[];
  forbidden_public_server_markers: readonly string[];
  negative_fixture_cases: readonly {
    name: string;
    expected_issue_statuses:
      readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffIssueStatus[];
  }[];
}

const TTL_CLEANUP_RECOVERY_RETRY_FIXTURE_SET =
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryFixtureSet();
const REQUIRED_TTL_CLEANUP_RECOVERY_RETRY_CASES =
  TTL_CLEANUP_RECOVERY_RETRY_FIXTURE_SET.required_ttl_cleanup_recovery_retry_cases;
const REDACTED_RECOVERY_RETRY_FIELDS = TTL_CLEANUP_RECOVERY_RETRY_FIXTURE_SET.forbidden_failure_rollback_fields;
const TTL_CLEANUP_RECOVERY_RETRY_DECLARATIONS =
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessReferenceDeclarations();

function recoveryBackoffCaseFromTtlCleanupRecoveryRetryCase(
  source: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryCase,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffCase {
  return {
    caseName: `ttl_cleanup_recovery_backoff_${source.caseName}`,
    stepIndex: source.stepIndex,
    scenario: source.scenario,
    action: source.action,
    sourceTtlCleanupRecoveryRetryCaseName: source.caseName,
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
    cleanupFailureTrigger: "retry_after_ttl_cleanup_recovery_retry",
    cleanupBackoffTrigger: "bounded_backoff_after_ttl_cleanup_recovery_retry",
    failureResult: "cleanup_rejected_and_rolled_back_locally",
    rollbackPolicy: "drop_expired_without_export_and_preserve_ring_cap",
    retryPolicy: "retry_only_after_reloading_ttl_expiry_case",
    backoffPolicy: "bounded_local_backoff_without_timer_spin",
    maxRetryAttempts: 3,
    backoffScheduleMs: [250, 1000, 5000],
    maxBackoffMs: 5000,
    backoffClock: "monotonic_local_clock",
    backoffScope: "retention_slot_payload_hash_and_expiry_time",
    cleanupIdempotencyScope: "retention_slot_payload_hash_and_expiry_time",
    localOnly: true,
    boundedInMemory: true,
    volatileRetentionOnly: true,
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
    noSecrets: true,
    noOsHandleFieldsOnFailure: true,
    noOsHandleFieldsOnBackoff: true,
    noTelegramAuthArtifact: true,
    sensitiveFieldsAbsent: REDACTED_RECOVERY_RETRY_FIELDS,
  };
}

const REQUIRED_RECOVERY_BACKOFF_CASES = REQUIRED_TTL_CLEANUP_RECOVERY_RETRY_CASES.map(
  recoveryBackoffCaseFromTtlCleanupRecoveryRetryCase,
) as readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffCase[];

const FORBIDDEN_RECOVERY_RETRY_ACTIONS = [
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
] as const;

const REQUIRED_SOURCE_FILES = [
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs",
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs",
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.mjs",
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.mjs",
] as const;

const REQUIRED_FAILURE_SOURCE_MARKERS = [
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness",
  "CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS",
  "typed_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness",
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
  "contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness",
  "deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness",
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness",
] as const;

function isNativePlatform(value: string): value is DeviceLifecycleContactWarningNativeActionPlatform {
  return (DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS as readonly string[]).includes(value);
}

function expectedTtlCleanupRecoveryRetryHarness(platform: DeviceLifecycleContactWarningNativeActionPlatform) {
  const declaration = TTL_CLEANUP_RECOVERY_RETRY_DECLARATIONS.find((item) => item.platform === platform);
  if (!declaration) {
    throw new Error(`missing contact-warning TTL cleanup recovery/retry declaration for ${platform}`);
  }
  return declaration;
}

function expectedBindings(platform: DeviceLifecycleContactWarningNativeActionPlatform) {
  const interfacePrefix = platform === "ios" ? "Ios" : platform[0]!.toUpperCase() + platform.slice(1);
  const ttlCleanupRecoveryRetryHarnessSourceFile =
    `native/${platform}/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.mjs`;
  const ttlCleanupRecoveryBackoffHarnessSourceFile =
    `native/${platform}/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs`;
  return {
    ttlCleanupRecoveryRetryHarnessSourceFile,
    ttlCleanupRecoveryBackoffHarnessSourceFile,
    sharedTtlCleanupRecoveryBackoffHarnessRef:
      "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs",
    ttlCleanupRecoveryRetryHarnessRef: ttlCleanupRecoveryRetryHarnessSourceFile,
    payloadRetentionTtlCleanupRecoveryBackoffInterface:
      `${interfacePrefix}ContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness`,
    rollbackContractRef: "docs/PROTOCOL.md#contact-lifecycle-warnings",
  };
}

function makeIssue(
  component: string,
  status: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffIssueStatus,
  detail: string,
  extra: Omit<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffIssue, "component" | "status" | "detail"> = {},
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffIssue {
  return { component, status, detail, ...extra };
}

function recoveryBackoffPolicyIssues(
  backoff: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffCase,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffIssueStatus[] {
  const statuses = new Set<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffIssueStatus>();
  if (
    backoff.retentionQueueName !== "contact_warning_redacted_diagnostic_payload_local_ring" ||
    backoff.maxRetainedPayloads !== 32 ||
    backoff.retentionTtlMs !== 300000 ||
    backoff.ttlClock !== "monotonic_local_clock" ||
    backoff.cleanupFailureTrigger !== "retry_after_ttl_cleanup_recovery_retry" ||
    backoff.cleanupBackoffTrigger !== "bounded_backoff_after_ttl_cleanup_recovery_retry" ||
    backoff.failureResult !== "cleanup_rejected_and_rolled_back_locally" ||
    backoff.rollbackPolicy !== "drop_expired_without_export_and_preserve_ring_cap" ||
    backoff.retryPolicy !== "retry_only_after_reloading_ttl_expiry_case" ||
    backoff.backoffPolicy !== "bounded_local_backoff_without_timer_spin" ||
    backoff.maxRetryAttempts !== 3 ||
    JSON.stringify(backoff.backoffScheduleMs) !== JSON.stringify([250, 1000, 5000]) ||
    backoff.maxBackoffMs !== 5000 ||
    backoff.backoffClock !== "monotonic_local_clock" ||
    backoff.backoffScope !== "retention_slot_payload_hash_and_expiry_time" ||
    backoff.cleanupIdempotencyScope !== "retention_slot_payload_hash_and_expiry_time" ||
    backoff.localOnly !== true ||
    backoff.boundedInMemory !== true ||
    backoff.volatileRetentionOnly !== true ||
    backoff.deterministicTtlCleanupRecoveryBackoff !== true ||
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
    backoff.noSignalAmplification !== true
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
  if (backoff.noFailurePayloads !== true || backoff.noBackoffPayloads !== true) statuses.add("failure_payload_present");
  if (backoff.noSecrets !== true) statuses.add("failure_secret_present");
  if (backoff.noTelegramAuthArtifact !== true) statuses.add("failure_telegram_auth_present");
  return [...statuses];
}

function evaluateDependency(
  input: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffInput,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffIssue[],
) {
  const dependency = input.native_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness_evaluation;
  if (!dependency) {
    issues.push(makeIssue("ttl-cleanup-recovery-retry-harness", "ttl_cleanup_recovery_retry_harness_missing", "TTL cleanup recovery/retry readiness is required"));
    return "missing" as const;
  }
  if (dependency.status !== "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness_ready") {
    issues.push(makeIssue("ttl-cleanup-recovery-retry-harness", "ttl_cleanup_recovery_retry_harness_not_ready", "TTL cleanup recovery/retry harness is not ready"));
    return "not_ready" as const;
  }
  return "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness_ready" as const;
}

function evaluateDeclaration(
  declaration: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessDeclaration,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffIssue[],
) {
  const platform = declaration.platform;
  const nativePlatform = isNativePlatform(String(platform)) ? (String(platform) as DeviceLifecycleContactWarningNativeActionPlatform) : null;
  if (
    declaration.v !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS_VERSION ||
    declaration.kind !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS_KIND ||
    declaration.harnessName !== `phantom-${platform}-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness` ||
    declaration.harnessMarker !== "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness" ||
    declaration.dependsOnTtlCleanupRecoveryRetryHarness !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_RETRY_HARNESS_KIND ||
    declaration.actionFixtureRef !== DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF
  ) {
    issues.push(makeIssue("ttl-cleanup-recovery-backoff-harness", "ttl_cleanup_recovery_backoff_harness_shape_mismatch", "TTL cleanup recovery/backoff declaration shape drifted", { platform }));
  }
  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(makeIssue("ttl-cleanup-recovery-backoff-harness", "network_or_mutation_allowed", "network access or production mutation is allowed", { platform }));
  }
  if (declaration.persistentStorageWrites !== "forbidden") {
    issues.push(makeIssue("ttl-cleanup-recovery-backoff-harness", "persistent_storage_write_allowed", "persistent storage writes are allowed", { platform }));
  }
  if (declaration.bridgeTransport !== "local_in_process_native_bridge") {
    issues.push(makeIssue("ttl-cleanup-recovery-backoff-harness", "invalid_bridge_transport", "bridge transport must stay local in-process", { platform }));
  }
  if (nativePlatform) {
    if (JSON.stringify(declaration.ttlCleanupRecoveryRetryHarness) !== JSON.stringify(expectedTtlCleanupRecoveryRetryHarness(nativePlatform))) {
      issues.push(makeIssue("ttl-cleanup-recovery-backoff-harness", "ttl_cleanup_recovery_retry_harness_mismatch", "TTL cleanup recovery/backoff must consume canonical TTL cleanup recovery/retry declaration", { platform }));
    }
    if (JSON.stringify(declaration.bindings) !== JSON.stringify(expectedBindings(nativePlatform))) {
      issues.push(makeIssue("ttl-cleanup-recovery-backoff-harness", "binding_missing", "TTL cleanup recovery/backoff bindings drifted", { platform }));
    }
  }
  if (declaration.ttlCleanupRecoveryBackoffCases.length !== REQUIRED_RECOVERY_BACKOFF_CASES.length) {
    issues.push(makeIssue("ttl-cleanup-recovery-backoff-harness", "failure_case_order_mismatch", "recovery/backoff case length drifted", { platform }));
  }
  for (let index = 0; index < declaration.ttlCleanupRecoveryBackoffCases.length; index += 1) {
    const actual = declaration.ttlCleanupRecoveryBackoffCases[index]!;
    const expected = REQUIRED_RECOVERY_BACKOFF_CASES[index];
    if (expected && actual.caseName !== expected.caseName) {
      issues.push(makeIssue("ttl-cleanup-recovery-backoff-harness", "failure_case_order_mismatch", "recovery/backoff case order drifted", { platform }));
    }
  }
  for (const required of REQUIRED_RECOVERY_BACKOFF_CASES) {
    const declared = declaration.ttlCleanupRecoveryBackoffCases.find((backoff) => backoff.caseName === required.caseName);
    if (!declared) {
      issues.push(makeIssue("ttl-cleanup-recovery-backoff-harness", "failure_case_missing", "recovery/backoff case is missing", { platform, ref: required.caseName }));
      continue;
    }
    if (
      declared.sourceTtlCleanupRecoveryRetryCaseName !== required.sourceTtlCleanupRecoveryRetryCaseName ||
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
      issues.push(makeIssue("ttl-cleanup-recovery-backoff-harness", "failure_case_order_mismatch", "recovery/backoff case no longer mirrors recovery/retry", { platform, ref: required.caseName }));
    }
    for (const status of recoveryBackoffPolicyIssues(declared)) {
      issues.push(makeIssue("ttl-cleanup-recovery-backoff-harness", status, "recovery/backoff policy is unsafe", { platform, ref: declared.caseName }));
    }
    for (const field of REDACTED_RECOVERY_RETRY_FIELDS) {
      if (!declared.sensitiveFieldsAbsent.includes(field)) {
        issues.push(makeIssue("ttl-cleanup-recovery-backoff-harness", "failure_redaction_missing", "redacted field is missing", { platform, ref: field }));
      }
    }
  }
  for (const field of REDACTED_RECOVERY_RETRY_FIELDS) {
    if (!declaration.forbiddenRecoveryRetryFields.includes(field)) {
      issues.push(makeIssue("ttl-cleanup-recovery-backoff-harness", "failure_redaction_missing", "forbidden field is missing", { platform, ref: field }));
    }
  }
  for (const action of FORBIDDEN_RECOVERY_RETRY_ACTIONS) {
    if (!declaration.forbiddenRecoveryRetryActions.includes(action)) {
      issues.push(makeIssue("ttl-cleanup-recovery-backoff-harness", "recovery_retry_guard_missing", "forbidden action is missing", { platform, ref: action }));
    }
  }
  for (const sourceFile of REQUIRED_SOURCE_FILES) {
    if (!declaration.sourceFiles.includes(sourceFile)) {
      issues.push(makeIssue("ttl-cleanup-recovery-backoff-harness", "source_file_missing", "source file ref is missing", { platform, ref: sourceFile }));
    }
  }
  for (const [guard, value] of Object.entries(declaration.guards)) {
    if (value !== true) {
      issues.push(makeIssue("ttl-cleanup-recovery-backoff-harness", "recovery_retry_guard_missing", "guard is disabled", { platform, ref: guard }));
    }
  }
}

function evaluatePlatforms(
  declarations: readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessDeclaration[],
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffIssue[],
) {
  const seen = new Set<string>();
  for (const declaration of declarations) {
    if (!isNativePlatform(String(declaration.platform))) {
      issues.push(makeIssue("ttl-cleanup-recovery-backoff-harness", "unsupported_platform", "unsupported platform", { platform: String(declaration.platform) }));
      continue;
    }
    if (seen.has(declaration.platform)) {
      issues.push(makeIssue("ttl-cleanup-recovery-backoff-harness", "duplicate_platform", "duplicate platform", { platform: declaration.platform }));
    }
    seen.add(declaration.platform);
    evaluateDeclaration(declaration, issues);
  }
  for (const platform of DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS) {
    if (!seen.has(platform)) {
      issues.push(makeIssue("ttl-cleanup-recovery-backoff-harness", "platform_missing", "required platform is missing", { platform }));
    }
  }
}

function requireSource(
  source: string | undefined,
  component: string,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffIssue[],
) {
  if (!source) {
    issues.push(makeIssue(component, "source_missing", "source snapshot is missing"));
    return "";
  }
  return source;
}

function evaluateSources(
  sources: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffSourceSnapshot | undefined,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffIssue[],
) {
  const backoffSources = requireSource(sources?.retention_ttl_cleanup_recovery_backoff_sources, "recovery-backoff-source", issues);
  if (backoffSources) {
    for (const marker of REQUIRED_FAILURE_SOURCE_MARKERS) {
      if (!backoffSources.includes(marker)) {
        issues.push(makeIssue("recovery-backoff-source", "failure_source_marker_missing", "recovery/backoff source marker is missing", { ref: marker }));
      }
    }
    for (const marker of FORBIDDEN_FAILURE_SOURCE_MARKERS) {
      if (backoffSources.includes(marker)) {
        issues.push(makeIssue("recovery-backoff-source", "failure_source_forbidden_marker", "recovery/backoff source contains forbidden marker", { ref: marker }));
      }
    }
  }
  const serverSource = requireSource(sources?.current_public_server_source, "current-public-server", issues);
  for (const marker of FORBIDDEN_PUBLIC_SERVER_MARKERS) {
    if (serverSource.includes(marker)) {
      issues.push(makeIssue("current-public-server", "public_server_marker_forbidden", "recovery/backoff harness must remain unmounted", { ref: marker }));
    }
  }
  const protocolSource = requireSource(sources?.protocol_document_source, "protocol-document", issues);
  if (!protocolSource.includes("native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness") ||
    !protocolSource.includes("contact-warning diagnostic sink platform adapter payload retention TTL cleanup recovery/backoff")) {
    issues.push(makeIssue("protocol-document", "protocol_marker_missing", "protocol marker is missing"));
  }
  const securitySource = requireSource(sources?.security_model_source, "security-model", issues);
  if (!securitySource.includes("native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness") ||
    !securitySource.includes("TTL cleanup recovery/backoff")) {
    issues.push(makeIssue("security-model", "security_model_marker_missing", "security model marker is missing"));
  }
  const verifySource = requireSource(sources?.verify_script_source, "verify-script", issues);
  if (!verifySource.includes('["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness"]')) {
    issues.push(makeIssue("verify-script", "verify_preflight_missing", "verify preflight is missing"));
  }
  const ciSource = requireSource(sources?.ci_workflow_source, "ci-workflow", issues);
  if (!ciSource.includes("Run contact-warning native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness preflight") ||
    !ciSource.includes("npm run check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness")) {
    issues.push(makeIssue("ci-workflow", "ci_preflight_missing", "CI preflight is missing"));
  }
  const deploySource = requireSource(sources?.deploy_script_source, "deploy-script", issues);
  if (!deploySource.includes("CHECK_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS") ||
    !deploySource.includes("npm run check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness")) {
    issues.push(makeIssue("deploy-script", "deploy_preflight_missing", "deploy preflight is missing"));
  }
}

export function createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessReferenceDeclarations():
  readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessDeclaration[] {
  return DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS.map((platform) => ({
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS_KIND,
    platform,
    harnessName: `phantom-${platform}-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness`,
    harnessMarker: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness",
    dependsOnTtlCleanupRecoveryRetryHarness:
      DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_RETRY_HARNESS_KIND,
    actionFixtureRef: DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF,
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    bridgeTransport: "local_in_process_native_bridge",
    ttlCleanupRecoveryRetryHarness: expectedTtlCleanupRecoveryRetryHarness(platform),
    ttlCleanupRecoveryBackoffCases: REQUIRED_RECOVERY_BACKOFF_CASES,
    forbiddenRecoveryRetryActions: FORBIDDEN_RECOVERY_RETRY_ACTIONS,
    forbiddenRecoveryRetryFields: REDACTED_RECOVERY_RETRY_FIELDS,
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: expectedBindings(platform),
    guards: {
      ttlCleanupRecoveryRetryHarnessRequired: true,
      failureCasesMirrorTtlCleanupRecoveryRetryCases: true,
      deterministicTtlCleanupRecoveryBackoff: true,
      boundedLocalBackoff: true,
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
      noSecrets: true,
      noTelegramAuthArtifacts: true,
      noBackgroundUpload: true,
    },
  }));
}

export function createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffFixtureSet():
  DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS_FIXTURE_KIND,
    required_dependency_status:
      "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness_ready",
    required_platforms: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS,
    required_ttl_cleanup_recovery_retry_cases: REQUIRED_TTL_CLEANUP_RECOVERY_RETRY_CASES,
    required_ttl_cleanup_recovery_backoff_cases: REQUIRED_RECOVERY_BACKOFF_CASES,
    forbidden_recovery_retry_actions: FORBIDDEN_RECOVERY_RETRY_ACTIONS,
    forbidden_recovery_retry_fields: REDACTED_RECOVERY_RETRY_FIELDS,
    required_source_files: REQUIRED_SOURCE_FILES,
    required_failure_source_markers: REQUIRED_FAILURE_SOURCE_MARKERS,
    forbidden_failure_source_markers: FORBIDDEN_FAILURE_SOURCE_MARKERS,
    forbidden_public_server_markers: FORBIDDEN_PUBLIC_SERVER_MARKERS,
    negative_fixture_cases: [
      { name: "ttl-cleanup-recovery-retry-harness-not-ready", expected_issue_statuses: ["ttl_cleanup_recovery_retry_harness_not_ready"] },
      { name: "missing-desktop-ttl-cleanup-recovery-backoff-harness", expected_issue_statuses: ["platform_missing"] },
      { name: "android-backoff-order-drift", expected_issue_statuses: ["failure_case_order_mismatch"] },
      { name: "ios-expired-payload-restored", expected_issue_statuses: ["failure_policy_mismatch"] },
      { name: "desktop-timer-spin-enabled", expected_issue_statuses: ["failure_policy_mismatch"] },
      { name: "android-backoff-schedule-drift", expected_issue_statuses: ["failure_policy_mismatch"] },
      { name: "android-export-on-backoff", expected_issue_statuses: ["failure_export_present"] },
      { name: "ios-os-telemetry-on-backoff", expected_issue_statuses: ["failure_os_telemetry_present"] },
      { name: "desktop-persistence-on-backoff", expected_issue_statuses: ["failure_persistence_present"] },
      { name: "missing-backoff-source-marker", expected_issue_statuses: ["failure_source_marker_missing"] },
      { name: "forbidden-backoff-source-timer-handle", expected_issue_statuses: ["failure_source_forbidden_marker"] },
      { name: "public-server-marker-forbidden", expected_issue_statuses: ["public_server_marker_forbidden"] },
    ],
  };
}

export function evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness(
  input: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffInput,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffEvaluation {
  const issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffIssue[] = [];
  const dependencyStatus = evaluateDependency(input, issues);
  evaluatePlatforms(input.retentionTtlCleanupRecoveryBackoffHarnesses, issues);
  evaluateSources(input.sources, issues);
  if (issues.length === 0) {
    return {
      status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness_ready",
      dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness_ready",
      issues: [],
    };
  }
  return {
    status: "not_ready",
    dependency_status: dependencyStatus,
    issues,
  };
}
