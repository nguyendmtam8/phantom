import {
  DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF,
  DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS,
  type DeviceLifecycleContactWarningNativeActionKey,
  type DeviceLifecycleContactWarningNativeActionPlatform,
} from "./deviceLifecycleContactWarningNativeActionHarness.js";
import {
  DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS_KIND,
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryFixtureSet,
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessReferenceDeclarations,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryCase,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryEvaluation,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessDeclaration,
} from "./deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.js";
import {
  type DeviceLifecycleContactWarningNativeUiScenario,
} from "./deviceLifecycleContactWarningNativeUiStateContract.js";

export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS_VERSION = 1;
export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS_KIND =
  "device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness";
export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS_FIXTURE_KIND =
  "device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness-fixtures";

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackCase {
  caseName: string;
  stepIndex: number;
  scenario: DeviceLifecycleContactWarningNativeUiScenario | string;
  action: DeviceLifecycleContactWarningNativeActionKey | string;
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
  cleanupFailureTrigger: "ttl_cleanup_expiry_failure_or_partial_cleanup_error" | string;
  failureResult: "cleanup_rejected_and_rolled_back_locally" | string;
  rollbackPolicy: "drop_expired_without_export_and_preserve_ring_cap" | string;
  retryPolicy: "retry_only_after_reloading_ttl_expiry_case" | string;
  cleanupIdempotencyScope: "retention_slot_payload_hash_and_expiry_time" | string;
  localOnly: boolean;
  boundedInMemory: boolean;
  volatileRetentionOnly: boolean;
  deterministicTtlCleanupFailureRollback: boolean;
  ttlPinned: boolean;
  cleanupFailureRejected: boolean;
  rollbackRequired: boolean;
  rollbackIdempotent: boolean;
  partialCleanupRolledBack: boolean;
  expiredPayloadNotRestored: boolean;
  noExpiredPayloadReplay: boolean;
  noQueueGrowthBeyondCap: boolean;
  dropWithoutExport: boolean;
  noPersistentStorageWrites: boolean;
  noExportOnFailure: boolean;
  noPlatformOutputOnFailure: boolean;
  noOsTelemetryOnFailure: boolean;
  noNetworkOnFailure: boolean;
  noProductionMutationOnFailure: boolean;
  noServerLifecycleMutationOnFailure: boolean;
  noSilentTrustUpdateOnFailure: boolean;
  noIdentifierFieldsOnFailure: boolean;
  noFailurePayloads: boolean;
  noSecrets: boolean;
  noOsHandleFieldsOnFailure: boolean;
  noTelegramAuthArtifact: boolean;
  sensitiveFieldsAbsent: readonly string[];
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessDeclaration {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS_KIND | string;
  platform: DeviceLifecycleContactWarningNativeActionPlatform | string;
  harnessName: string;
  harnessMarker: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness" | string;
  dependsOnTtlCleanupExpiryHarness:
    typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS_KIND | string;
  actionFixtureRef: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF | string;
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  persistentStorageWrites: "forbidden" | "allowed";
  bridgeTransport: "local_in_process_native_bridge" | string;
  ttlCleanupExpiryHarness:
    DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessDeclaration;
  ttlCleanupFailureRollbackCases:
    readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackCase[];
  forbiddenFailureRollbackActions: readonly string[];
  forbiddenFailureRollbackFields: readonly string[];
  sourceFiles: readonly string[];
  bindings: {
    ttlCleanupExpiryHarnessSourceFile: string;
    ttlCleanupFailureRollbackHarnessSourceFile: string;
    sharedTtlCleanupFailureRollbackHarnessRef: string;
    ttlCleanupExpiryHarnessRef: string;
    payloadRetentionTtlCleanupFailureRollbackInterface: string;
    rollbackContractRef: string;
  };
  guards: Record<string, boolean>;
}

export type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackIssueStatus =
  | "ttl_cleanup_expiry_harness_missing"
  | "ttl_cleanup_expiry_harness_not_ready"
  | "ttl_cleanup_failure_rollback_harness_shape_mismatch"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "network_or_mutation_allowed"
  | "persistent_storage_write_allowed"
  | "invalid_bridge_transport"
  | "ttl_cleanup_expiry_harness_mismatch"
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
  | "failure_rollback_guard_missing"
  | "source_missing"
  | "failure_source_marker_missing"
  | "failure_source_forbidden_marker"
  | "public_server_marker_forbidden"
  | "protocol_marker_missing"
  | "security_model_marker_missing"
  | "verify_preflight_missing"
  | "ci_preflight_missing"
  | "deploy_preflight_missing";

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackIssue {
  component: string;
  status: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackIssueStatus;
  detail: string;
  platform?: string;
  ref?: string;
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackSourceSnapshot {
  retention_ttl_cleanup_failure_rollback_sources?: string;
  current_public_server_source?: string;
  protocol_document_source?: string;
  security_model_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackInput {
  retentionTtlCleanupFailureRollbackHarnesses:
    readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessDeclaration[];
  sources?: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackSourceSnapshot;
  native_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness_evaluation?:
    DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryEvaluation;
}

export type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackEvaluation =
  | {
      status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness_ready";
      dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness_ready";
      issues: [];
    }
  | {
      status: "not_ready";
      dependency_status:
        "missing" | "not_ready" | "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness_ready";
      issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackIssue[];
    };

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackFixtureSet {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS_FIXTURE_KIND;
  required_dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness_ready";
  required_platforms: readonly DeviceLifecycleContactWarningNativeActionPlatform[];
  required_ttl_cleanup_expiry_cases:
    readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryCase[];
  required_ttl_cleanup_failure_rollback_cases:
    readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackCase[];
  forbidden_failure_rollback_actions: readonly string[];
  forbidden_failure_rollback_fields: readonly string[];
  required_source_files: readonly string[];
  required_failure_source_markers: readonly string[];
  forbidden_failure_source_markers: readonly string[];
  forbidden_public_server_markers: readonly string[];
  negative_fixture_cases: readonly {
    name: string;
    expected_issue_statuses:
      readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackIssueStatus[];
  }[];
}

const TTL_CLEANUP_EXPIRY_FIXTURE_SET =
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryFixtureSet();
const REQUIRED_TTL_CLEANUP_EXPIRY_CASES = TTL_CLEANUP_EXPIRY_FIXTURE_SET.required_ttl_cleanup_expiry_cases;
const REDACTED_FAILURE_ROLLBACK_FIELDS = TTL_CLEANUP_EXPIRY_FIXTURE_SET.forbidden_ttl_cleanup_expiry_fields;
const TTL_CLEANUP_EXPIRY_DECLARATIONS =
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessReferenceDeclarations();

function failureRollbackCaseFromTtlCleanupExpiryCase(
  source: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryCase,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackCase {
  return {
    caseName: `ttl_cleanup_failure_rollback_${source.caseName}`,
    stepIndex: source.stepIndex,
    scenario: source.scenario,
    action: source.action,
    sourceTtlCleanupExpiryCaseName: source.caseName,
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
    cleanupFailureTrigger: "ttl_cleanup_expiry_failure_or_partial_cleanup_error",
    failureResult: "cleanup_rejected_and_rolled_back_locally",
    rollbackPolicy: "drop_expired_without_export_and_preserve_ring_cap",
    retryPolicy: "retry_only_after_reloading_ttl_expiry_case",
    cleanupIdempotencyScope: "retention_slot_payload_hash_and_expiry_time",
    localOnly: true,
    boundedInMemory: true,
    volatileRetentionOnly: true,
    deterministicTtlCleanupFailureRollback: true,
    ttlPinned: true,
    cleanupFailureRejected: true,
    rollbackRequired: true,
    rollbackIdempotent: true,
    partialCleanupRolledBack: true,
    expiredPayloadNotRestored: true,
    noExpiredPayloadReplay: true,
    noQueueGrowthBeyondCap: true,
    dropWithoutExport: true,
    noPersistentStorageWrites: true,
    noExportOnFailure: true,
    noPlatformOutputOnFailure: true,
    noOsTelemetryOnFailure: true,
    noNetworkOnFailure: true,
    noProductionMutationOnFailure: true,
    noServerLifecycleMutationOnFailure: true,
    noSilentTrustUpdateOnFailure: true,
    noIdentifierFieldsOnFailure: true,
    noFailurePayloads: true,
    noSecrets: true,
    noOsHandleFieldsOnFailure: true,
    noTelegramAuthArtifact: true,
    sensitiveFieldsAbsent: REDACTED_FAILURE_ROLLBACK_FIELDS,
  };
}

const REQUIRED_FAILURE_ROLLBACK_CASES = REQUIRED_TTL_CLEANUP_EXPIRY_CASES.map(failureRollbackCaseFromTtlCleanupExpiryCase) as
  readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackCase[];

const FORBIDDEN_FAILURE_ROLLBACK_ACTIONS = [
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
  "secret_export",
  "raw_payload_export",
  "expired_payload_restore",
  "partial_cleanup_commit",
  "unbounded_queue_growth",
  "queue_growth_after_failure",
  "timer_handle_export",
  "background_cleanup_worker",
] as const;

const REQUIRED_SOURCE_FILES = [
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.mjs",
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.mjs",
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs",
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs",
] as const;

const REQUIRED_FAILURE_SOURCE_MARKERS = [
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness",
  "CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS",
  "typed_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness",
  "diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_cases",
  "retention_ttl_cleanup_expiry_harness_required",
  "ttl_cleanup_expiry_failure_or_partial_cleanup_error",
  "cleanup_rejected_and_rolled_back_locally",
  "rollback_required",
  "rollback_idempotent",
  "partial_cleanup_rolled_back",
  "expired_payload_not_restored",
  "no_expired_payload_replay",
  "no_queue_growth_beyond_cap",
  "no_persistent_storage_writes",
  "no_export_on_failure",
  "no_platform_output_on_failure",
  "no_os_telemetry_on_failure",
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
  "serverLifecycleMutation",
  "silentTrustUpdate",
] as const;

const FORBIDDEN_PUBLIC_SERVER_MARKERS = [
  "contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness",
  "deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness",
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness",
] as const;

function isNativePlatform(value: string): value is DeviceLifecycleContactWarningNativeActionPlatform {
  return (DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS as readonly string[]).includes(value);
}

function expectedTtlCleanupExpiryHarness(platform: DeviceLifecycleContactWarningNativeActionPlatform) {
  const declaration = TTL_CLEANUP_EXPIRY_DECLARATIONS.find((item) => item.platform === platform);
  if (!declaration) {
    throw new Error(`missing contact-warning TTL cleanup/expiry declaration for ${platform}`);
  }
  return declaration;
}

function expectedBindings(platform: DeviceLifecycleContactWarningNativeActionPlatform) {
  const interfacePrefix = platform === "ios" ? "Ios" : platform[0]!.toUpperCase() + platform.slice(1);
  const ttlCleanupExpiryHarnessSourceFile =
    `native/${platform}/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs`;
  const ttlCleanupFailureRollbackHarnessSourceFile =
    `native/${platform}/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.mjs`;
  return {
    ttlCleanupExpiryHarnessSourceFile,
    ttlCleanupFailureRollbackHarnessSourceFile,
    sharedTtlCleanupFailureRollbackHarnessRef:
      "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.mjs",
    ttlCleanupExpiryHarnessRef: ttlCleanupExpiryHarnessSourceFile,
    payloadRetentionTtlCleanupFailureRollbackInterface:
      `${interfacePrefix}ContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness`,
    rollbackContractRef: "docs/PROTOCOL.md#contact-lifecycle-warnings",
  };
}

function makeIssue(
  component: string,
  status: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackIssueStatus,
  detail: string,
  extra: Omit<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackIssue, "component" | "status" | "detail"> = {},
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackIssue {
  return { component, status, detail, ...extra };
}

function failurePolicyIssues(
  failure: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackCase,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackIssueStatus[] {
  const statuses = new Set<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackIssueStatus>();
  if (
    failure.retentionQueueName !== "contact_warning_redacted_diagnostic_payload_local_ring" ||
    failure.maxRetainedPayloads !== 32 ||
    failure.retentionTtlMs !== 300000 ||
    failure.ttlClock !== "monotonic_local_clock" ||
    failure.cleanupFailureTrigger !== "ttl_cleanup_expiry_failure_or_partial_cleanup_error" ||
    failure.failureResult !== "cleanup_rejected_and_rolled_back_locally" ||
    failure.rollbackPolicy !== "drop_expired_without_export_and_preserve_ring_cap" ||
    failure.retryPolicy !== "retry_only_after_reloading_ttl_expiry_case" ||
    failure.cleanupIdempotencyScope !== "retention_slot_payload_hash_and_expiry_time" ||
    failure.deterministicTtlCleanupFailureRollback !== true ||
    failure.ttlPinned !== true ||
    failure.cleanupFailureRejected !== true ||
    failure.rollbackRequired !== true ||
    failure.rollbackIdempotent !== true ||
    failure.partialCleanupRolledBack !== true ||
    failure.expiredPayloadNotRestored !== true ||
    failure.noExpiredPayloadReplay !== true ||
    failure.noQueueGrowthBeyondCap !== true
  ) {
    statuses.add("failure_policy_mismatch");
  }
  if (failure.noPersistentStorageWrites !== true) statuses.add("failure_persistence_present");
  if (failure.noExportOnFailure !== true || failure.dropWithoutExport !== true) statuses.add("failure_export_present");
  if (failure.noPlatformOutputOnFailure !== true) statuses.add("failure_platform_output_present");
  if (failure.noOsTelemetryOnFailure !== true) statuses.add("failure_os_telemetry_present");
  if (failure.noNetworkOnFailure !== true) statuses.add("failure_network_present");
  if (failure.noProductionMutationOnFailure !== true) statuses.add("failure_mutation_present");
  if (failure.noServerLifecycleMutationOnFailure !== true) statuses.add("failure_server_lifecycle_mutation_present");
  if (failure.noSilentTrustUpdateOnFailure !== true) statuses.add("failure_silent_trust_update_present");
  if (failure.noIdentifierFieldsOnFailure !== true) statuses.add("failure_identifier_present");
  if (failure.noOsHandleFieldsOnFailure !== true) statuses.add("failure_os_handle_present");
  if (failure.noFailurePayloads !== true) statuses.add("failure_payload_present");
  if (failure.noSecrets !== true) statuses.add("failure_secret_present");
  if (failure.noTelegramAuthArtifact !== true) statuses.add("failure_telegram_auth_present");
  return [...statuses];
}

function evaluateDependency(
  input: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackInput,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackIssue[],
) {
  const dependency = input.native_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness_evaluation;
  if (!dependency) {
    issues.push(makeIssue("ttl-cleanup-expiry-harness", "ttl_cleanup_expiry_harness_missing", "TTL cleanup/expiry readiness is required"));
    return "missing" as const;
  }
  if (dependency.status !== "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness_ready") {
    issues.push(makeIssue("ttl-cleanup-expiry-harness", "ttl_cleanup_expiry_harness_not_ready", "TTL cleanup/expiry harness is not ready"));
    return "not_ready" as const;
  }
  return "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness_ready" as const;
}

function evaluateDeclaration(
  declaration: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessDeclaration,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackIssue[],
) {
  const platform = declaration.platform;
  const nativePlatform = isNativePlatform(String(platform)) ? (String(platform) as DeviceLifecycleContactWarningNativeActionPlatform) : null;
  if (
    declaration.v !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS_VERSION ||
    declaration.kind !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS_KIND ||
    declaration.harnessName !== `phantom-${platform}-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness` ||
    declaration.dependsOnTtlCleanupExpiryHarness !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS_KIND ||
    declaration.actionFixtureRef !== DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF
  ) {
    issues.push(makeIssue("ttl-cleanup-failure-rollback-harness", "ttl_cleanup_failure_rollback_harness_shape_mismatch", "TTL cleanup failure/rollback declaration shape drifted", { platform }));
  }
  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(makeIssue("ttl-cleanup-failure-rollback-harness", "network_or_mutation_allowed", "network access or production mutation is allowed", { platform }));
  }
  if (declaration.persistentStorageWrites !== "forbidden") {
    issues.push(makeIssue("ttl-cleanup-failure-rollback-harness", "persistent_storage_write_allowed", "persistent storage writes are allowed", { platform }));
  }
  if (declaration.bridgeTransport !== "local_in_process_native_bridge") {
    issues.push(makeIssue("ttl-cleanup-failure-rollback-harness", "invalid_bridge_transport", "bridge transport must stay local in-process", { platform }));
  }
  if (nativePlatform) {
    if (JSON.stringify(declaration.ttlCleanupExpiryHarness) !== JSON.stringify(expectedTtlCleanupExpiryHarness(nativePlatform))) {
      issues.push(makeIssue("ttl-cleanup-failure-rollback-harness", "ttl_cleanup_expiry_harness_mismatch", "TTL cleanup failure/rollback must consume canonical TTL cleanup/expiry declaration", { platform }));
    }
    if (JSON.stringify(declaration.bindings) !== JSON.stringify(expectedBindings(nativePlatform))) {
      issues.push(makeIssue("ttl-cleanup-failure-rollback-harness", "binding_missing", "TTL cleanup failure/rollback bindings drifted", { platform }));
    }
  }
  if (declaration.ttlCleanupFailureRollbackCases.length !== REQUIRED_FAILURE_ROLLBACK_CASES.length) {
    issues.push(makeIssue("ttl-cleanup-failure-rollback-harness", "failure_case_order_mismatch", "failure case length drifted", { platform }));
  }
  for (let index = 0; index < declaration.ttlCleanupFailureRollbackCases.length; index += 1) {
    const actual = declaration.ttlCleanupFailureRollbackCases[index]!;
    const expected = REQUIRED_FAILURE_ROLLBACK_CASES[index];
    if (expected && actual.caseName !== expected.caseName) {
      issues.push(makeIssue("ttl-cleanup-failure-rollback-harness", "failure_case_order_mismatch", "failure case order drifted", { platform }));
    }
  }
  for (const required of REQUIRED_FAILURE_ROLLBACK_CASES) {
    const declared = declaration.ttlCleanupFailureRollbackCases.find((failure) => failure.caseName === required.caseName);
    if (!declared) {
      issues.push(makeIssue("ttl-cleanup-failure-rollback-harness", "failure_case_missing", "failure rollback case is missing", { platform, ref: required.caseName }));
      continue;
    }
    for (const status of failurePolicyIssues(declared)) {
      issues.push(makeIssue("ttl-cleanup-failure-rollback-harness", status, "failure rollback policy is unsafe", { platform, ref: declared.caseName }));
    }
    for (const field of REDACTED_FAILURE_ROLLBACK_FIELDS) {
      if (!declared.sensitiveFieldsAbsent.includes(field)) {
        issues.push(makeIssue("ttl-cleanup-failure-rollback-harness", "failure_redaction_missing", "redacted field is missing", { platform, ref: field }));
      }
    }
  }
  for (const field of REDACTED_FAILURE_ROLLBACK_FIELDS) {
    if (!declaration.forbiddenFailureRollbackFields.includes(field)) {
      issues.push(makeIssue("ttl-cleanup-failure-rollback-harness", "failure_redaction_missing", "forbidden field is missing", { platform, ref: field }));
    }
  }
  for (const action of FORBIDDEN_FAILURE_ROLLBACK_ACTIONS) {
    if (!declaration.forbiddenFailureRollbackActions.includes(action)) {
      issues.push(makeIssue("ttl-cleanup-failure-rollback-harness", "failure_rollback_guard_missing", "forbidden action is missing", { platform, ref: action }));
    }
  }
  for (const sourceFile of REQUIRED_SOURCE_FILES) {
    if (!declaration.sourceFiles.includes(sourceFile)) {
      issues.push(makeIssue("ttl-cleanup-failure-rollback-harness", "source_file_missing", "source file ref is missing", { platform, ref: sourceFile }));
    }
  }
  for (const [guard, value] of Object.entries(declaration.guards)) {
    if (value !== true) {
      issues.push(makeIssue("ttl-cleanup-failure-rollback-harness", "failure_rollback_guard_missing", "guard is disabled", { platform, ref: guard }));
    }
  }
}

function evaluatePlatforms(
  declarations: readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessDeclaration[],
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackIssue[],
) {
  const seen = new Set<string>();
  for (const declaration of declarations) {
    if (!isNativePlatform(String(declaration.platform))) {
      issues.push(makeIssue("ttl-cleanup-failure-rollback-harness", "unsupported_platform", "unsupported platform", { platform: String(declaration.platform) }));
      continue;
    }
    if (seen.has(declaration.platform)) {
      issues.push(makeIssue("ttl-cleanup-failure-rollback-harness", "duplicate_platform", "duplicate platform", { platform: declaration.platform }));
    }
    seen.add(declaration.platform);
    evaluateDeclaration(declaration, issues);
  }
  for (const platform of DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS) {
    if (!seen.has(platform)) {
      issues.push(makeIssue("ttl-cleanup-failure-rollback-harness", "platform_missing", "required platform is missing", { platform }));
    }
  }
}

function requireSource(
  source: string | undefined,
  component: string,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackIssue[],
) {
  if (!source) {
    issues.push(makeIssue(component, "source_missing", "source snapshot is missing"));
    return "";
  }
  return source;
}

function evaluateSources(
  sources: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackSourceSnapshot | undefined,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackIssue[],
) {
  const failureSources = requireSource(sources?.retention_ttl_cleanup_failure_rollback_sources, "failure-source", issues);
  if (failureSources) {
    for (const marker of REQUIRED_FAILURE_SOURCE_MARKERS) {
      if (!failureSources.includes(marker)) {
        issues.push(makeIssue("failure-source", "failure_source_marker_missing", "failure source marker is missing", { ref: marker }));
      }
    }
    for (const marker of FORBIDDEN_FAILURE_SOURCE_MARKERS) {
      if (failureSources.includes(marker)) {
        issues.push(makeIssue("failure-source", "failure_source_forbidden_marker", "failure source contains forbidden marker", { ref: marker }));
      }
    }
  }
  const serverSource = requireSource(sources?.current_public_server_source, "current-public-server", issues);
  for (const marker of FORBIDDEN_PUBLIC_SERVER_MARKERS) {
    if (serverSource.includes(marker)) {
      issues.push(makeIssue("current-public-server", "public_server_marker_forbidden", "failure rollback harness must remain unmounted", { ref: marker }));
    }
  }
  const protocolSource = requireSource(sources?.protocol_document_source, "protocol-document", issues);
  if (!protocolSource.includes("native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness") ||
    !protocolSource.includes("contact-warning diagnostic sink platform adapter payload retention TTL cleanup failure/rollback")) {
    issues.push(makeIssue("protocol-document", "protocol_marker_missing", "protocol marker is missing"));
  }
  const securitySource = requireSource(sources?.security_model_source, "security-model", issues);
  if (!securitySource.includes("native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness") ||
    !securitySource.includes("TTL cleanup failure/rollback")) {
    issues.push(makeIssue("security-model", "security_model_marker_missing", "security model marker is missing"));
  }
  const verifySource = requireSource(sources?.verify_script_source, "verify-script", issues);
  if (!verifySource.includes('["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness"]')) {
    issues.push(makeIssue("verify-script", "verify_preflight_missing", "verify preflight is missing"));
  }
  const ciSource = requireSource(sources?.ci_workflow_source, "ci-workflow", issues);
  if (!ciSource.includes("Run contact-warning native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness preflight") ||
    !ciSource.includes("npm run check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness")) {
    issues.push(makeIssue("ci-workflow", "ci_preflight_missing", "CI preflight is missing"));
  }
  const deploySource = requireSource(sources?.deploy_script_source, "deploy-script", issues);
  if (!deploySource.includes("CHECK_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS") ||
    !deploySource.includes("npm run check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness")) {
    issues.push(makeIssue("deploy-script", "deploy_preflight_missing", "deploy preflight is missing"));
  }
}

export function createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessReferenceDeclarations():
  readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessDeclaration[] {
  return DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS.map((platform) => ({
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS_KIND,
    platform,
    harnessName: `phantom-${platform}-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness`,
    harnessMarker: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness",
    dependsOnTtlCleanupExpiryHarness:
      DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS_KIND,
    actionFixtureRef: DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF,
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    bridgeTransport: "local_in_process_native_bridge",
    ttlCleanupExpiryHarness: expectedTtlCleanupExpiryHarness(platform),
    ttlCleanupFailureRollbackCases: REQUIRED_FAILURE_ROLLBACK_CASES,
    forbiddenFailureRollbackActions: FORBIDDEN_FAILURE_ROLLBACK_ACTIONS,
    forbiddenFailureRollbackFields: REDACTED_FAILURE_ROLLBACK_FIELDS,
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: expectedBindings(platform),
    guards: {
      ttlCleanupExpiryHarnessRequired: true,
      failureCasesMirrorTtlCleanupExpiryCases: true,
      deterministicTtlCleanupFailureRollback: true,
      retentionTtlPinned: true,
      localInProcessOnly: true,
      boundedInMemory: true,
      volatileRetentionOnly: true,
      cleanupFailureRejected: true,
      rollbackRequired: true,
      rollbackIdempotent: true,
      partialCleanupRolledBack: true,
      expiredPayloadNotRestored: true,
      noExpiredPayloadReplay: true,
      noQueueGrowthBeyondCap: true,
      noPersistentStorageWrites: true,
      noExportOnFailure: true,
      noPlatformOutputOnFailure: true,
      noOsTelemetryOnFailure: true,
      noNetworkRequests: true,
      noProductionMutation: true,
      noServerLifecycleMutation: true,
      noSilentTrustUpdate: true,
      noIdentifiers: true,
      noOsTelemetryHandles: true,
      noFailurePayloads: true,
      noSecrets: true,
      noTelegramAuthArtifacts: true,
      noBackgroundUpload: true,
    },
  }));
}

export function createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackFixtureSet():
  DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS_FIXTURE_KIND,
    required_dependency_status:
      "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness_ready",
    required_platforms: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS,
    required_ttl_cleanup_expiry_cases: REQUIRED_TTL_CLEANUP_EXPIRY_CASES,
    required_ttl_cleanup_failure_rollback_cases: REQUIRED_FAILURE_ROLLBACK_CASES,
    forbidden_failure_rollback_actions: FORBIDDEN_FAILURE_ROLLBACK_ACTIONS,
    forbidden_failure_rollback_fields: REDACTED_FAILURE_ROLLBACK_FIELDS,
    required_source_files: REQUIRED_SOURCE_FILES,
    required_failure_source_markers: REQUIRED_FAILURE_SOURCE_MARKERS,
    forbidden_failure_source_markers: FORBIDDEN_FAILURE_SOURCE_MARKERS,
    forbidden_public_server_markers: FORBIDDEN_PUBLIC_SERVER_MARKERS,
    negative_fixture_cases: [
      { name: "ttl-cleanup-expiry-harness-not-ready", expected_issue_statuses: ["ttl_cleanup_expiry_harness_not_ready"] },
      { name: "missing-desktop-ttl-cleanup-failure-rollback-harness", expected_issue_statuses: ["platform_missing"] },
      { name: "android-failure-order-drift", expected_issue_statuses: ["failure_case_order_mismatch"] },
      { name: "ios-partial-cleanup-not-rolled-back", expected_issue_statuses: ["failure_policy_mismatch"] },
      { name: "desktop-expired-payload-restored", expected_issue_statuses: ["failure_policy_mismatch"] },
      { name: "android-export-on-failure", expected_issue_statuses: ["failure_export_present"] },
      { name: "ios-os-telemetry-on-failure", expected_issue_statuses: ["failure_os_telemetry_present"] },
      { name: "desktop-persistence-on-failure", expected_issue_statuses: ["failure_persistence_present"] },
      { name: "missing-failure-source-marker", expected_issue_statuses: ["failure_source_marker_missing"] },
      { name: "forbidden-failure-source-timer-handle", expected_issue_statuses: ["failure_source_forbidden_marker"] },
      { name: "public-server-marker-forbidden", expected_issue_statuses: ["public_server_marker_forbidden"] },
    ],
  };
}

export function evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness(
  input: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackInput,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackEvaluation {
  const issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackIssue[] = [];
  const dependencyStatus = evaluateDependency(input, issues);
  evaluatePlatforms(input.retentionTtlCleanupFailureRollbackHarnesses, issues);
  evaluateSources(input.sources, issues);
  if (issues.length === 0) {
    return {
      status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness_ready",
      dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness_ready",
      issues: [],
    };
  }
  return {
    status: "not_ready",
    dependency_status: dependencyStatus,
    issues,
  };
}
