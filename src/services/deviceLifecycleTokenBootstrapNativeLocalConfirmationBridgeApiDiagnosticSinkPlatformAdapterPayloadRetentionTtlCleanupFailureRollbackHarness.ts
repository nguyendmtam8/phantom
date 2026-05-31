import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessReferenceDeclarations,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryCase,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessEvaluation,
} from "./deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.js";
import {
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
  type DeviceLifecycleTokenBootstrapNativePlatform,
} from "./deviceLifecycleTokenBootstrapNativeClientContract.js";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS_VERSION = 1;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness";
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS_FIXTURE_SET_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness-fixture-set";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackCase {
  caseName: string;
  index: number;
  sourceTtlCleanupExpiryCaseIndex: number;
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
  cleanupFailureTrigger: "ttl_cleanup_expiry_failure_or_partial_cleanup_error" | string;
  failureResult: "cleanup_rejected_and_rolled_back_locally" | string;
  rollbackTargetState: "challenge_submit_public/disabled" | string;
  rollbackPolicy: "drop_expired_without_export_and_preserve_ring_cap" | string;
  retryPolicy: "retry_only_after_reloading_ttl_expiry_case" | string;
  cleanupIdempotencyScope: "retention_queue_payload_hash_and_expiry_time" | string;
  localOnly: boolean;
  inMemoryOnly: boolean;
  deterministicTtlCleanupFailureRollback: boolean;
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

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessBindings {
  ttlCleanupExpiryHarnessSourceFile: string;
  ttlCleanupFailureRollbackHarnessSourceFile: string;
  sharedTtlCleanupFailureRollbackHarnessRef: string;
  ttlCleanupExpiryHarnessRef: string;
  payloadRetentionTtlCleanupFailureRollbackInterface: string;
  rollbackContractRef: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessGuards {
  ttlCleanupExpiryHarnessRequired: boolean;
  failureCasesMirrorTtlCleanupExpiryCases: boolean;
  rollbackTargetsPinned: boolean;
  deterministicTtlCleanupFailureRollback: boolean;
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

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessDeclaration {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS_KIND | string;
  platform: DeviceLifecycleTokenBootstrapNativePlatform | string;
  harnessName: string;
  harnessMarker: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness" | string;
  currentServerState: "challenge_submit_public/disabled" | string;
  publicTokenIssuance: "disabled" | "enabled";
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  persistentStorageWrites: "forbidden" | "allowed";
  bridgeTransport: "local_in_process_native_bridge" | string;
  ttlCleanupExpiryHarness: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessDeclaration;
  ttlCleanupFailureRollbackCases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackCase[];
  forbiddenFailureRollbackActions: readonly string[];
  forbiddenFailureRollbackFields: readonly string[];
  sourceFiles: readonly string[];
  bindings: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessBindings;
  guards: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessGuards;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessIssueStatus =
  | "ttl_cleanup_failure_rollback_harness_version_mismatch"
  | "ttl_cleanup_failure_rollback_harness_kind_mismatch"
  | "ttl_cleanup_failure_rollback_harness_name_mismatch"
  | "invalid_current_state"
  | "public_issuance_enabled"
  | "network_or_mutation_allowed"
  | "persistent_storage_write_allowed"
  | "invalid_bridge_transport"
  | "ttl_cleanup_expiry_harness_missing"
  | "ttl_cleanup_expiry_harness_not_ready"
  | "ttl_cleanup_expiry_harness_mismatch"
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

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessComponent =
  | "bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness"
  | "native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness"
  | "platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-failure-rollback-harness"
  | "retention-ttl-cleanup-failure-rollback-source"
  | "current-public-server"
  | "contract-document"
  | "operations-runbook"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessIssue {
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessComponent;
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessIssueStatus;
  detail: string;
  platform?: DeviceLifecycleTokenBootstrapNativePlatform | string;
  ref?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessSourceSnapshot {
  current_public_server_source?: string;
  retention_ttl_cleanup_failure_rollback_sources?: string;
  contract_document_source?: string;
  operations_runbook_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessInput {
  retentionTtlCleanupFailureRollbackHarnesses: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessDeclaration[];
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessSourceSnapshot;
  native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness_evaluation?:
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessEvaluation;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessEvaluation =
  | {
      status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness_ready";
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
      issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessIssue[];
    };

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessNegativeCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessIssueStatus[];
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessFixtureSet {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS_FIXTURE_SET_KIND;
  required_native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness_status:
    "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness_ready";
  required_platforms: readonly DeviceLifecycleTokenBootstrapNativePlatform[];
  required_ttl_cleanup_expiry_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryCase[];
  required_ttl_cleanup_failure_rollback_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackCase[];
  forbidden_failure_rollback_actions: readonly string[];
  forbidden_failure_rollback_fields: readonly string[];
  required_source_files: readonly string[];
  required_failure_source_markers: readonly string[];
  forbidden_failure_source_markers: readonly string[];
  forbidden_current_public_markers: readonly string[];
  required_contract_markers: readonly string[];
  required_operations_markers: readonly string[];
  negative_fixture_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessNegativeCase[];
}

const REQUIRED_TTL_CLEANUP_EXPIRY_FIXTURE_SET =
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessFixtureSet();
const REQUIRED_TTL_CLEANUP_EXPIRY_CASES = REQUIRED_TTL_CLEANUP_EXPIRY_FIXTURE_SET.required_ttl_cleanup_expiry_cases;
const REDACTED_FAILURE_ROLLBACK_FIELDS = REQUIRED_TTL_CLEANUP_EXPIRY_FIXTURE_SET.forbidden_ttl_cleanup_expiry_fields;

function failureRollbackCaseFromTtlCleanupExpiryCase(
  source: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryCase,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackCase {
  return {
    caseName: `ttl_cleanup_failure_rollback_${source.caseName}`,
    index: source.index,
    sourceTtlCleanupExpiryCaseIndex: source.index,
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
    cleanupFailureTrigger: "ttl_cleanup_expiry_failure_or_partial_cleanup_error",
    failureResult: "cleanup_rejected_and_rolled_back_locally",
    rollbackTargetState: "challenge_submit_public/disabled",
    rollbackPolicy: "drop_expired_without_export_and_preserve_ring_cap",
    retryPolicy: "retry_only_after_reloading_ttl_expiry_case",
    cleanupIdempotencyScope: "retention_queue_payload_hash_and_expiry_time",
    localOnly: true,
    inMemoryOnly: true,
    deterministicTtlCleanupFailureRollback: true,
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

const REQUIRED_FAILURE_ROLLBACK_CASES = REQUIRED_TTL_CLEANUP_EXPIRY_CASES.map(failureRollbackCaseFromTtlCleanupExpiryCase) as
  readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackCase[];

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
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.mjs",
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs",
] as const;

const REQUIRED_FAILURE_SOURCE_MARKERS = [
  "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness",
  "TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS",
  "typed_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness",
  "diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_cases",
  "retention_ttl_cleanup_expiry_harness_required",
  "ttl_cleanup_expiry_failure_or_partial_cleanup_error",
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
  "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness",
  "typed native bridge API diagnostic sink platform adapter payload retention TTL cleanup failure/rollback harness",
  "checked diagnostic sink platform adapter payload retention TTL cleanup/expiry harness",
  "challenge_submit_public/disabled",
  "TTL cleanup expiry failure or partial cleanup error",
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
  "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness",
  "npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness",
  "CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS=0",
  "typed native bridge API diagnostic sink platform adapter payload retention TTL cleanup failure/rollback harness",
  "TTL cleanup expiry failure or partial cleanup error",
] as const;

const PLATFORM_TTL_CLEANUP_EXPIRY_SOURCE_FILES: Record<DeviceLifecycleTokenBootstrapNativePlatform, string> = {
  android: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs",
  ios: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs",
  desktop: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs",
};

const PLATFORM_FAILURE_ROLLBACK_SOURCE_FILES: Record<DeviceLifecycleTokenBootstrapNativePlatform, string> = {
  android: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.mjs",
  ios: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.mjs",
  desktop: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.mjs",
};

const PLATFORM_FAILURE_ROLLBACK_INTERFACES: Record<DeviceLifecycleTokenBootstrapNativePlatform, string> = {
  android: "AndroidNativeLocalConfirmationDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness",
  ios: "IosNativeLocalConfirmationDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness",
  desktop: "DesktopNativeLocalConfirmationDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness",
};

const PLATFORM_BINDINGS: Record<DeviceLifecycleTokenBootstrapNativePlatform, DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessBindings> =
  Object.fromEntries(DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.map((platform) => [
    platform,
    {
      ttlCleanupExpiryHarnessSourceFile: PLATFORM_TTL_CLEANUP_EXPIRY_SOURCE_FILES[platform],
      ttlCleanupFailureRollbackHarnessSourceFile: PLATFORM_FAILURE_ROLLBACK_SOURCE_FILES[platform],
      sharedTtlCleanupFailureRollbackHarnessRef:
        "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.mjs",
      ttlCleanupExpiryHarnessRef: PLATFORM_TTL_CLEANUP_EXPIRY_SOURCE_FILES[platform],
      payloadRetentionTtlCleanupFailureRollbackInterface: PLATFORM_FAILURE_ROLLBACK_INTERFACES[platform],
      rollbackContractRef:
        "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS.md#ttl-cleanup-failure-rollback-cases",
    },
  ])) as Record<DeviceLifecycleTokenBootstrapNativePlatform, DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessBindings>;

const REFERENCE_TTL_CLEANUP_EXPIRY_HARNESSES =
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessReferenceDeclarations();

function isNativePlatform(platform: string): platform is DeviceLifecycleTokenBootstrapNativePlatform {
  return DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.includes(platform as DeviceLifecycleTokenBootstrapNativePlatform);
}

function expectedTtlCleanupExpiryHarness(platform: DeviceLifecycleTokenBootstrapNativePlatform):
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessDeclaration {
  const declaration = REFERENCE_TTL_CLEANUP_EXPIRY_HARNESSES.find((candidate) => candidate.platform === platform);
  if (!declaration) {
    throw new Error(`missing diagnostic sink platform adapter payload retention TTL cleanup/expiry harness for ${platform}`);
  }
  return declaration;
}

function issue(
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessComponent,
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessIssueStatus,
  detail: string,
  options: Pick<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessIssue, "platform" | "ref"> = {},
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessIssue {
  return {
    component,
    status,
    detail,
    ...options,
  };
}

function requireSource(
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessIssue[],
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessComponent,
  source: string | undefined,
): string | null {
  if (!source) {
    issues.push(issue(component, "source_missing", `${component} source must be available for TTL cleanup failure/rollback preflight`));
    return null;
  }
  return source;
}

function evaluateDependency(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessInput,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessIssue[],
) {
  const evaluation = input.native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness_evaluation;
  if (!evaluation) {
    issues.push(issue(
      "native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness",
      "ttl_cleanup_expiry_harness_missing",
      "diagnostic sink platform adapter payload retention TTL cleanup failure/rollback harness requires TTL cleanup/expiry readiness",
    ));
    return;
  }
  if (evaluation.status !== "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness_ready") {
    issues.push(issue(
      "native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness",
      "ttl_cleanup_expiry_harness_not_ready",
      "diagnostic sink platform adapter payload retention TTL cleanup/expiry harness must be ready before failure/rollback can be trusted",
    ));
  }
}

function evaluateFailureRollbackCases(
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessIssue[],
) {
  if (declaration.ttlCleanupFailureRollbackCases.length !== REQUIRED_FAILURE_ROLLBACK_CASES.length) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-failure-rollback-harness", "failure_case_missing", "diagnostic sink platform adapter payload retention TTL cleanup failure/rollback cases are required", {
      platform: declaration.platform,
    }));
  }

  const expectedByIndex = new Map<number, DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackCase>(
    REQUIRED_FAILURE_ROLLBACK_CASES.map((caseItem) => [caseItem.index, caseItem]),
  );
  for (const expected of REQUIRED_FAILURE_ROLLBACK_CASES) {
    const actualAtPosition = declaration.ttlCleanupFailureRollbackCases[expected.index - 1];
    if (actualAtPosition && actualAtPosition.index !== expected.index) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-failure-rollback-harness", "failure_case_order_mismatch", "TTL cleanup failure/rollback case order must remain canonical", {
        platform: declaration.platform,
        ref: expected.caseName,
      }));
    }
  }

  for (const caseItem of declaration.ttlCleanupFailureRollbackCases) {
    const expected = expectedByIndex.get(caseItem.index);
    if (!expected) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-failure-rollback-harness", "failure_case_order_mismatch", "TTL cleanup failure/rollback case index is not canonical", {
        platform: declaration.platform,
        ref: `${caseItem.index}:${caseItem.caseName}`,
      }));
      continue;
    }

    if (caseItem.rollbackTargetState !== expected.rollbackTargetState) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-failure-rollback-harness", "rollback_target_mismatch", "TTL cleanup failure/rollback target must remain disabled public state", {
        platform: declaration.platform,
        ref: `${caseItem.index}:${caseItem.caseName}`,
      }));
    }
    if (
      caseItem.caseName !== expected.caseName ||
      caseItem.sourceTtlCleanupExpiryCaseIndex !== expected.sourceTtlCleanupExpiryCaseIndex ||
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
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-failure-rollback-harness", "failure_case_order_mismatch", "TTL cleanup failure/rollback cases must mirror TTL cleanup/expiry cases", {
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
      caseItem.cleanupFailureTrigger !== "ttl_cleanup_expiry_failure_or_partial_cleanup_error" ||
      caseItem.failureResult !== "cleanup_rejected_and_rolled_back_locally" ||
      caseItem.rollbackPolicy !== "drop_expired_without_export_and_preserve_ring_cap" ||
      caseItem.retryPolicy !== "retry_only_after_reloading_ttl_expiry_case" ||
      caseItem.cleanupIdempotencyScope !== "retention_queue_payload_hash_and_expiry_time" ||
      !caseItem.localOnly ||
      !caseItem.inMemoryOnly ||
      !caseItem.deterministicTtlCleanupFailureRollback ||
      !caseItem.ttlPinned ||
      !caseItem.cleanupFailureRejected ||
      !caseItem.rollbackRequired ||
      !caseItem.rollbackIdempotent ||
      !caseItem.expiredPayloadNotRestored ||
      !caseItem.noExpiredPayloadReplay ||
      !caseItem.noQueueGrowthBeyondCap ||
      !caseItem.dropWithoutExport
    ) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-failure-rollback-harness", "failure_policy_mismatch", "TTL cleanup failure/rollback policy must stay local, deterministic, rollback-only, and bounded", {
        platform: declaration.platform,
        ref: expected.caseName,
      }));
    }
    if (!caseItem.noPersistentStorageWrites) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-failure-rollback-harness", "failure_persistence_present", "TTL cleanup failure/rollback must not persist diagnostic payloads", {
        platform: declaration.platform,
        ref: expected.caseName,
      }));
    }
    if (!caseItem.noExportOnFailure) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-failure-rollback-harness", "failure_export_present", "TTL cleanup failure/rollback must not export diagnostic payloads", {
        platform: declaration.platform,
        ref: expected.caseName,
      }));
    }
    if (!caseItem.noOsTelemetryOnFailure) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-failure-rollback-harness", "failure_os_telemetry_present", "TTL cleanup failure/rollback must not call OS telemetry", {
        platform: declaration.platform,
        ref: expected.caseName,
      }));
    }
    if (!caseItem.noProductionMutation) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-failure-rollback-harness", "failure_mutation_present", "TTL cleanup failure/rollback must not mutate production state", {
        platform: declaration.platform,
        ref: expected.caseName,
      }));
    }
    if (!caseItem.noTokenIssuance || !caseItem.noPublicTokenIssuance) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-failure-rollback-harness", "failure_issuance_present", "TTL cleanup failure/rollback must not issue tokens", {
        platform: declaration.platform,
        ref: expected.caseName,
      }));
    }
    if (!caseItem.noIdentifierFieldsOnFailure) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-failure-rollback-harness", "failure_identifier_present", "TTL cleanup failure/rollback must not expose identifiers", {
        platform: declaration.platform,
        ref: expected.caseName,
      }));
    }
    if (!caseItem.noOsHandleFieldsOnFailure) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-failure-rollback-harness", "failure_os_handle_present", "TTL cleanup failure/rollback must not expose OS handles", {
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
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-failure-rollback-harness", "failure_redaction_missing", "TTL cleanup failure/rollback must preserve redaction exclusions", {
        platform: declaration.platform,
        ref: expected.caseName,
      }));
    }
  }

  const serializedFailure = JSON.stringify({
    ttlCleanupFailureRollbackCases: declaration.ttlCleanupFailureRollbackCases,
    forbiddenFailureRollbackActions: declaration.forbiddenFailureRollbackActions,
  });
  for (const forbidden of FORBIDDEN_FAILURE_ROLLBACK_ACTIONS) {
    if (!declaration.forbiddenFailureRollbackActions.includes(forbidden)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-failure-rollback-harness", "failure_rollback_guard_missing", `TTL cleanup failure/rollback harness must forbid ${forbidden}`, {
        platform: declaration.platform,
        ref: forbidden,
      }));
    }
    if (serializedFailure.includes(`"allowed_${forbidden}"`)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-failure-rollback-harness", "failure_export_present", `TTL cleanup failure/rollback harness must not allow ${forbidden}`, {
        platform: declaration.platform,
        ref: forbidden,
      }));
    }
  }
}

function evaluatePlatformDeclaration(
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessIssue[],
) {
  const platform = declaration.platform;
  const nativePlatform = isNativePlatform(String(platform))
    ? (String(platform) as DeviceLifecycleTokenBootstrapNativePlatform)
    : null;
  if (declaration.v !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS_VERSION) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-failure-rollback-harness", "ttl_cleanup_failure_rollback_harness_version_mismatch", "TTL cleanup failure/rollback harness version mismatch", { platform }));
  }
  if (declaration.kind !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS_KIND) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-failure-rollback-harness", "ttl_cleanup_failure_rollback_harness_kind_mismatch", "TTL cleanup failure/rollback harness kind mismatch", { platform }));
  }
  if (declaration.harnessName !== `phantom-${platform}-token-bootstrap-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness`) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-failure-rollback-harness", "ttl_cleanup_failure_rollback_harness_name_mismatch", "TTL cleanup failure/rollback harness name mismatch", { platform }));
  }
  if (declaration.currentServerState !== "challenge_submit_public/disabled") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-failure-rollback-harness", "invalid_current_state", "TTL cleanup failure/rollback harness must describe disabled public bootstrap state", { platform }));
  }
  if (declaration.publicTokenIssuance !== "disabled") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-failure-rollback-harness", "public_issuance_enabled", "TTL cleanup failure/rollback harness must not enable public token issuance", { platform }));
  }
  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-failure-rollback-harness", "network_or_mutation_allowed", "TTL cleanup failure/rollback harness must not allow network access or production mutation", { platform }));
  }
  if (declaration.persistentStorageWrites !== "forbidden") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-failure-rollback-harness", "persistent_storage_write_allowed", "TTL cleanup failure/rollback harness must not write persistent storage", { platform }));
  }
  if (declaration.bridgeTransport !== "local_in_process_native_bridge") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-failure-rollback-harness", "invalid_bridge_transport", "TTL cleanup failure/rollback harness must stay local in-process", { platform }));
  }
  if (nativePlatform && JSON.stringify(declaration.ttlCleanupExpiryHarness) !== JSON.stringify(expectedTtlCleanupExpiryHarness(nativePlatform))) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-failure-rollback-harness", "ttl_cleanup_expiry_harness_mismatch", "TTL cleanup failure/rollback harness must consume checked TTL cleanup/expiry declaration", { platform }));
  }
  if (nativePlatform && JSON.stringify(declaration.bindings) !== JSON.stringify(PLATFORM_BINDINGS[nativePlatform])) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-failure-rollback-harness", "binding_missing", `${nativePlatform} TTL cleanup failure/rollback bindings must remain canonical`, { platform }));
  }

  evaluateFailureRollbackCases(declaration, issues);

  for (const sourceFile of REQUIRED_SOURCE_FILES) {
    if (!declaration.sourceFiles.includes(sourceFile)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-failure-rollback-harness", "source_file_missing", `TTL cleanup failure/rollback harness must reference ${sourceFile}`, {
        platform,
        ref: sourceFile,
      }));
    }
  }

  const guards = declaration.guards;
  if (
    !guards?.ttlCleanupExpiryHarnessRequired ||
    !guards.failureCasesMirrorTtlCleanupExpiryCases ||
    !guards.rollbackTargetsPinned ||
    !guards.deterministicTtlCleanupFailureRollback ||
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
    issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-failure-rollback-harness", "failure_rollback_guard_missing", "TTL cleanup failure/rollback guards must all be true", { platform }));
  }
}

function evaluatePlatforms(
  declarations: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessDeclaration[],
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessIssue[],
) {
  const seen = new Set<string>();
  for (const declaration of declarations) {
    if (!isNativePlatform(String(declaration.platform))) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-failure-rollback-harness", "unsupported_platform", `unsupported TTL cleanup failure/rollback platform ${declaration.platform}`, { platform: declaration.platform }));
      continue;
    }
    if (seen.has(declaration.platform)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-failure-rollback-harness", "duplicate_platform", `duplicate TTL cleanup failure/rollback platform ${declaration.platform}`, { platform: declaration.platform }));
    }
    seen.add(declaration.platform);
    evaluatePlatformDeclaration(declaration, issues);
  }

  for (const platform of DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS) {
    if (!seen.has(platform)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-retention-ttl-cleanup-failure-rollback-harness", "platform_missing", `TTL cleanup failure/rollback harness must include ${platform}`, { platform }));
    }
  }
}

function evaluateSources(
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessSourceSnapshot,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessIssue[],
) {
  const failureRollbackSources = requireSource(issues, "retention-ttl-cleanup-failure-rollback-source", sources.retention_ttl_cleanup_failure_rollback_sources);
  if (failureRollbackSources) {
    for (const marker of REQUIRED_FAILURE_SOURCE_MARKERS) {
      if (!failureRollbackSources.includes(marker)) {
        issues.push(issue("retention-ttl-cleanup-failure-rollback-source", "failure_source_marker_missing", `TTL cleanup failure/rollback source must include ${marker}`, { ref: marker }));
      }
    }
    for (const marker of FORBIDDEN_FAILURE_SOURCE_MARKERS) {
      if (failureRollbackSources.includes(marker)) {
        issues.push(issue("retention-ttl-cleanup-failure-rollback-source", "failure_source_forbidden_marker", `TTL cleanup failure/rollback source must not include ${marker}`, { ref: marker }));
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
  if (verifySource && !verifySource.includes('["run", "check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness"]')) {
    issues.push(issue("verify-script", "verify_preflight_missing", "full verify must run TTL cleanup failure/rollback preflight"));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources.ci_workflow_source);
  if (ciSource) {
    if (!ciSource.includes("Run token bootstrap native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness preflight")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must expose TTL cleanup failure/rollback harness as a named preflight"));
    }
    if (!ciSource.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must run TTL cleanup failure/rollback harness preflight"));
    }
  }

  const deploySource = requireSource(issues, "deploy-script", sources.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must expose TTL cleanup failure/rollback emergency override"));
    }
    if (!deploySource.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must run TTL cleanup failure/rollback preflight"));
    }
  }
}

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessReferenceDeclarations():
  readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessDeclaration[] {
  return DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.map((platform) => ({
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS_KIND,
    platform,
    harnessName: `phantom-${platform}-token-bootstrap-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness`,
    harnessMarker: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness",
    currentServerState: "challenge_submit_public/disabled",
    publicTokenIssuance: "disabled",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    bridgeTransport: "local_in_process_native_bridge",
    ttlCleanupExpiryHarness: expectedTtlCleanupExpiryHarness(platform),
    ttlCleanupFailureRollbackCases: REQUIRED_FAILURE_ROLLBACK_CASES,
    forbiddenFailureRollbackActions: FORBIDDEN_FAILURE_ROLLBACK_ACTIONS,
    forbiddenFailureRollbackFields: REDACTED_FAILURE_ROLLBACK_FIELDS,
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: PLATFORM_BINDINGS[platform],
    guards: {
      ttlCleanupExpiryHarnessRequired: true,
      failureCasesMirrorTtlCleanupExpiryCases: true,
      rollbackTargetsPinned: true,
      deterministicTtlCleanupFailureRollback: true,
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

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessFixtureSet():
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS_FIXTURE_SET_KIND,
    required_native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness_status:
      "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness_ready",
    required_platforms: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
    required_ttl_cleanup_expiry_cases: REQUIRED_TTL_CLEANUP_EXPIRY_CASES,
    required_ttl_cleanup_failure_rollback_cases: REQUIRED_FAILURE_ROLLBACK_CASES,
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
        name: "ttl-cleanup-expiry-harness-not-ready",
        expected_issue_statuses: ["ttl_cleanup_expiry_harness_not_ready"],
      },
      {
        name: "missing-desktop-ttl-cleanup-failure-rollback-harness",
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

export function evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessInput,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessEvaluation {
  const issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessIssue[] = [];

  evaluateDependency(input, issues);
  evaluatePlatforms(input.retentionTtlCleanupFailureRollbackHarnesses, issues);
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
    status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  };
}
