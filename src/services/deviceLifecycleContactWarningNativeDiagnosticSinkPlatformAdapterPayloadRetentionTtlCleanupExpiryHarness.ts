import {
  DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF,
  DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS,
  type DeviceLifecycleContactWarningNativeActionKey,
  type DeviceLifecycleContactWarningNativeActionPlatform,
} from "./deviceLifecycleContactWarningNativeActionHarness.js";
import {
  DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS_KIND,
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowFixtureSet,
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessReferenceDeclarations,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowCase,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowEvaluation,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessDeclaration,
} from "./deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.js";
import {
  type DeviceLifecycleContactWarningNativeUiScenario,
} from "./deviceLifecycleContactWarningNativeUiStateContract.js";

export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS_VERSION = 1;
export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS_KIND =
  "device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness";
export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS_FIXTURE_KIND =
  "device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness-fixtures";

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryCase {
  caseName: string;
  stepIndex: number;
  scenario: DeviceLifecycleContactWarningNativeUiScenario | string;
  action: DeviceLifecycleContactWarningNativeActionKey | string;
  sourceReplayOverflowCaseName: string;
  sourceRetentionCaseName: string;
  sourceTelemetryCaseName: string;
  sourceFailureCaseName: string;
  sourceReplayCaseName: string;
  sourcePayloadTraceStepIndex: number;
  adapterEventName: string;
  scenarioEventName: string;
  diagnosticPayloadKind: string;
  diagnosticEventName: string;
  retentionSlotKey: string;
  retentionQueueName: "contact_warning_redacted_diagnostic_payload_local_ring" | string;
  maxRetainedPayloads: 32 | number;
  retentionTtlMs: 300000 | number;
  ttlClock: "monotonic_local_clock" | string;
  ttlExpiryTrigger: "ttl_expired_local_cleanup" | string;
  cleanupPolicy: "drop_expired_without_export" | string;
  expiredPayloadResult: "expired_locally_without_export" | string;
  cleanupResult: "removed_from_in_memory_ring" | string;
  repeatedCleanupResult: "no_op_expired_payload_absent" | string;
  cleanupIdempotencyScope: "retention_slot_payload_hash_and_expiry_time" | string;
  cleanupWindowMs: 300000 | number;
  localOnly: boolean;
  boundedInMemory: boolean;
  volatileRetentionOnly: boolean;
  deterministicTtlCleanupExpiry: boolean;
  ttlPinned: boolean;
  cleanupAfterTtlOnly: boolean;
  expiredPayloadRemoved: boolean;
  repeatedCleanupIdempotent: boolean;
  noExpiredPayloadReplay: boolean;
  noQueueGrowthBeyondCap: boolean;
  dropWithoutExport: boolean;
  noPersistentStorageWrites: boolean;
  noExportOnCleanup: boolean;
  noPlatformOutputOnCleanup: boolean;
  noOsTelemetryOnCleanup: boolean;
  noNetworkOnCleanup: boolean;
  noProductionMutationOnCleanup: boolean;
  noServerLifecycleMutationOnCleanup: boolean;
  noSilentTrustUpdateOnCleanup: boolean;
  noIdentifierFields: boolean;
  noFailurePayloads: boolean;
  noSecrets: boolean;
  noOsHandleFields: boolean;
  noTelegramAuthArtifact: boolean;
  sensitiveFieldsAbsent: readonly string[];
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryBindings {
  retentionReplayOverflowHarnessSourceFile: string;
  retentionTtlCleanupExpiryHarnessSourceFile: string;
  sharedRetentionTtlCleanupExpiryHarnessRef: string;
  retentionReplayOverflowHarnessRef: string;
  payloadRetentionTtlCleanupExpiryInterface: string;
  ttlCleanupExpiryContractRef: string;
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryGuards {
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
  boundedInMemory: boolean;
  volatileRetentionOnly: boolean;
  noPersistentStorageWrites: boolean;
  noExport: boolean;
  noPlatformOutput: boolean;
  noOsTelemetry: boolean;
  noNetworkRequests: boolean;
  noProductionMutation: boolean;
  noServerLifecycleMutation: boolean;
  noSilentTrustUpdate: boolean;
  noIdentifiers: boolean;
  noOsTelemetryHandles: boolean;
  noFailurePayloads: boolean;
  noSecrets: boolean;
  noTelegramAuthArtifacts: boolean;
  noBackgroundUpload: boolean;
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessDeclaration {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS_KIND | string;
  platform: DeviceLifecycleContactWarningNativeActionPlatform | string;
  harnessName: string;
  harnessMarker: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness" | string;
  dependsOnRetentionReplayOverflowHarness:
    typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS_KIND | string;
  actionFixtureRef: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF | string;
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  persistentStorageWrites: "forbidden" | "allowed";
  bridgeTransport: "local_in_process_native_bridge" | string;
  retentionReplayOverflowHarness:
    DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessDeclaration;
  ttlCleanupExpiryCases:
    readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryCase[];
  forbiddenTtlCleanupExpiryActions: readonly string[];
  forbiddenTtlCleanupExpiryFields: readonly string[];
  sourceFiles: readonly string[];
  bindings: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryBindings;
  guards: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryGuards;
}

export type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryIssueStatus =
  | "retention_replay_overflow_harness_missing"
  | "retention_replay_overflow_harness_not_ready"
  | "retention_ttl_cleanup_expiry_harness_version_mismatch"
  | "retention_ttl_cleanup_expiry_harness_kind_mismatch"
  | "retention_ttl_cleanup_expiry_harness_name_mismatch"
  | "dependency_mismatch"
  | "action_fixture_ref_mismatch"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "network_or_mutation_allowed"
  | "persistent_storage_write_allowed"
  | "invalid_bridge_transport"
  | "retention_replay_overflow_harness_mismatch"
  | "ttl_cleanup_expiry_case_missing"
  | "ttl_cleanup_expiry_case_order_mismatch"
  | "ttl_cleanup_expiry_case_mismatch"
  | "ttl_cleanup_expiry_case_policy_mismatch"
  | "ttl_cleanup_expiry_persistence_present"
  | "ttl_cleanup_expiry_export_present"
  | "ttl_cleanup_expiry_platform_output_present"
  | "ttl_cleanup_expiry_os_telemetry_present"
  | "ttl_cleanup_expiry_network_present"
  | "ttl_cleanup_expiry_mutation_present"
  | "ttl_cleanup_expiry_server_lifecycle_mutation_present"
  | "ttl_cleanup_expiry_silent_trust_update_present"
  | "ttl_cleanup_expiry_identifier_present"
  | "ttl_cleanup_expiry_os_handle_present"
  | "ttl_cleanup_expiry_failure_payload_present"
  | "ttl_cleanup_expiry_secret_present"
  | "ttl_cleanup_expiry_telegram_auth_present"
  | "ttl_cleanup_expiry_redaction_missing"
  | "source_file_missing"
  | "binding_missing"
  | "retention_ttl_cleanup_expiry_guard_missing"
  | "source_missing"
  | "ttl_cleanup_expiry_source_marker_missing"
  | "ttl_cleanup_expiry_source_forbidden_marker"
  | "public_server_marker_forbidden"
  | "protocol_marker_missing"
  | "security_model_marker_missing"
  | "verify_preflight_missing"
  | "ci_preflight_missing"
  | "deploy_preflight_missing";

export type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryComponent =
  | "native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness"
  | "native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness"
  | "retention-ttl-cleanup-expiry-source"
  | "current-public-server"
  | "protocol-document"
  | "security-model"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryIssue {
  component: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryComponent;
  status: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryIssueStatus;
  detail: string;
  platform?: DeviceLifecycleContactWarningNativeActionPlatform | string;
  scenario?: DeviceLifecycleContactWarningNativeUiScenario | string;
  action?: DeviceLifecycleContactWarningNativeActionKey | string;
  ref?: string;
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpirySourceSnapshot {
  retention_ttl_cleanup_expiry_sources?: string;
  current_public_server_source?: string;
  protocol_document_source?: string;
  security_model_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryInput {
  retentionTtlCleanupExpiryHarnesses:
    readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessDeclaration[];
  sources?: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpirySourceSnapshot;
  native_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness_evaluation?:
    DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowEvaluation;
}

export type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryEvaluation =
  | {
      status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness_ready";
      dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness_ready";
      issues: [];
    }
  | {
      status: "not_ready";
      dependency_status:
        "missing" | "not_ready" | "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness_ready";
      issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryIssue[];
    };

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryNegativeCase {
  name: string;
  expected_issue_statuses:
    readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryIssueStatus[];
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryFixtureSet {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS_FIXTURE_KIND;
  required_dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness_ready";
  required_platforms: readonly DeviceLifecycleContactWarningNativeActionPlatform[];
  required_replay_overflow_cases:
    readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowCase[];
  required_ttl_cleanup_expiry_cases:
    readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryCase[];
  forbidden_ttl_cleanup_expiry_actions: readonly string[];
  forbidden_ttl_cleanup_expiry_fields: readonly string[];
  required_source_files: readonly string[];
  required_ttl_cleanup_expiry_source_markers: readonly string[];
  forbidden_ttl_cleanup_expiry_source_markers: readonly string[];
  forbidden_public_server_markers: readonly string[];
  required_protocol_markers: readonly string[];
  required_security_model_markers: readonly string[];
  negative_fixture_cases:
    readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryNegativeCase[];
}

const REPLAY_OVERFLOW_FIXTURE_SET =
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowFixtureSet();
const REQUIRED_REPLAY_OVERFLOW_CASES = REPLAY_OVERFLOW_FIXTURE_SET.required_replay_overflow_cases;
const REDACTED_TTL_CLEANUP_EXPIRY_FIELDS = REPLAY_OVERFLOW_FIXTURE_SET.forbidden_replay_overflow_fields;
const REPLAY_OVERFLOW_DECLARATIONS =
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessReferenceDeclarations();

function ttlCleanupExpiryCaseFromReplayOverflowCase(
  source: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowCase,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryCase {
  return {
    caseName: `ttl_cleanup_expiry_${source.caseName}`,
    stepIndex: source.stepIndex,
    scenario: source.scenario,
    action: source.action,
    sourceReplayOverflowCaseName: source.caseName,
    sourceRetentionCaseName: source.sourceRetentionCaseName,
    sourceTelemetryCaseName: source.sourceTelemetryCaseName,
    sourceFailureCaseName: source.sourceFailureCaseName,
    sourceReplayCaseName: source.sourceReplayCaseName,
    sourcePayloadTraceStepIndex: source.sourcePayloadTraceStepIndex,
    adapterEventName: source.adapterEventName,
    scenarioEventName: source.scenarioEventName,
    diagnosticPayloadKind: source.diagnosticPayloadKind,
    diagnosticEventName: `${source.diagnosticEventName}.ttl_cleanup_expiry`,
    retentionSlotKey: source.retentionSlotKey,
    retentionQueueName: "contact_warning_redacted_diagnostic_payload_local_ring",
    maxRetainedPayloads: 32,
    retentionTtlMs: 300000,
    ttlClock: "monotonic_local_clock",
    ttlExpiryTrigger: "ttl_expired_local_cleanup",
    cleanupPolicy: "drop_expired_without_export",
    expiredPayloadResult: "expired_locally_without_export",
    cleanupResult: "removed_from_in_memory_ring",
    repeatedCleanupResult: "no_op_expired_payload_absent",
    cleanupIdempotencyScope: "retention_slot_payload_hash_and_expiry_time",
    cleanupWindowMs: 300000,
    localOnly: true,
    boundedInMemory: true,
    volatileRetentionOnly: true,
    deterministicTtlCleanupExpiry: true,
    ttlPinned: true,
    cleanupAfterTtlOnly: true,
    expiredPayloadRemoved: true,
    repeatedCleanupIdempotent: true,
    noExpiredPayloadReplay: true,
    noQueueGrowthBeyondCap: true,
    dropWithoutExport: true,
    noPersistentStorageWrites: true,
    noExportOnCleanup: true,
    noPlatformOutputOnCleanup: true,
    noOsTelemetryOnCleanup: true,
    noNetworkOnCleanup: true,
    noProductionMutationOnCleanup: true,
    noServerLifecycleMutationOnCleanup: true,
    noSilentTrustUpdateOnCleanup: true,
    noIdentifierFields: true,
    noFailurePayloads: true,
    noSecrets: true,
    noOsHandleFields: true,
    noTelegramAuthArtifact: true,
    sensitiveFieldsAbsent: REDACTED_TTL_CLEANUP_EXPIRY_FIELDS,
  };
}

const REQUIRED_TTL_CLEANUP_EXPIRY_CASES = REQUIRED_REPLAY_OVERFLOW_CASES.map(ttlCleanupExpiryCaseFromReplayOverflowCase) as
  readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryCase[];

const FORBIDDEN_TTL_CLEANUP_EXPIRY_ACTIONS = [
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
  "unbounded_queue_growth",
  "signal_amplification",
  "log_amplification",
  "timer_handle_export",
  "background_cleanup_worker",
] as const;

const REQUIRED_SOURCE_FILES = [
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs",
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs",
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs",
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs",
] as const;

const REQUIRED_TTL_CLEANUP_EXPIRY_SOURCE_MARKERS = [
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness",
  "CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS",
  "typed_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness",
  "diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_cases",
  "retention_replay_overflow_harness_required",
  "monotonic_local_clock",
  "ttl_expired_local_cleanup",
  "drop_expired_without_export",
  "expired_locally_without_export",
  "removed_from_in_memory_ring",
  "no_op_expired_payload_absent",
  "retention_slot_payload_hash_and_expiry_time",
  "retention_ttl_pinned",
  "cleanup_after_ttl_only",
  "expired_payload_removed",
  "repeated_cleanup_idempotent",
  "no_expired_payload_replay",
  "no_queue_growth_beyond_cap",
  "no_export_on_cleanup",
  "no_platform_output_on_cleanup",
  "no_os_telemetry_on_cleanup",
  "no_server_lifecycle_mutation",
  "no_silent_trust_update",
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
  "contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness",
  "deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness",
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness",
] as const;

const REQUIRED_PROTOCOL_MARKERS = [
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness",
  "contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry",
] as const;

const REQUIRED_SECURITY_MODEL_MARKERS = [
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness",
  "TTL cleanup/expiry",
] as const;

const PLATFORM_BINDINGS: Record<
  DeviceLifecycleContactWarningNativeActionPlatform,
  DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryBindings
> = Object.fromEntries(DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS.map((platform) => {
  const retentionReplayOverflowHarnessSourceFile =
    `native/${platform}/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs`;
  const retentionTtlCleanupExpiryHarnessSourceFile =
    `native/${platform}/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs`;
  const interfacePrefix = platform === "ios" ? "Ios" : platform[0]!.toUpperCase() + platform.slice(1);
  return [platform, {
    retentionReplayOverflowHarnessSourceFile,
    retentionTtlCleanupExpiryHarnessSourceFile,
    sharedRetentionTtlCleanupExpiryHarnessRef:
      "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs",
    retentionReplayOverflowHarnessRef: retentionReplayOverflowHarnessSourceFile,
    payloadRetentionTtlCleanupExpiryInterface:
      `${interfacePrefix}ContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness`,
    ttlCleanupExpiryContractRef: "docs/PROTOCOL.md#contact-lifecycle-warnings",
  }];
})) as Record<
  DeviceLifecycleContactWarningNativeActionPlatform,
  DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryBindings
>;

function isNativePlatform(value: string): value is DeviceLifecycleContactWarningNativeActionPlatform {
  return (DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS as readonly string[]).includes(value);
}

function expectedReplayOverflowHarness(
  platform: DeviceLifecycleContactWarningNativeActionPlatform,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessDeclaration {
  const declaration = REPLAY_OVERFLOW_DECLARATIONS.find((item) => item.platform === platform);
  if (!declaration) {
    throw new Error(`missing contact-warning replay/overflow declaration for ${platform}`);
  }
  return declaration;
}

function issue(
  component: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryComponent,
  status: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryIssueStatus,
  detail: string,
  extra: Omit<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryIssue, "component" | "status" | "detail"> = {},
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryIssue {
  return { component, status, detail, ...extra };
}

function evaluateDependency(
  input: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryInput,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryIssue[],
) {
  const dependency = input.native_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness_evaluation;
  if (!dependency) {
    issues.push(issue(
      "native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness",
      "retention_replay_overflow_harness_missing",
      "contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry requires replay/overflow readiness",
    ));
    return "missing" as const;
  }
  if (dependency.status !== "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness_ready") {
    issues.push(issue(
      "native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness",
      "retention_replay_overflow_harness_not_ready",
      "contact-warning diagnostic sink platform adapter payload retention replay/overflow is not ready",
    ));
    return "not_ready" as const;
  }
  return "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness_ready" as const;
}

function cleanupCasePolicyIssues(
  cleanup: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryCase,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryIssueStatus[] {
  const statuses = new Set<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryIssueStatus>();
  if (
    cleanup.retentionQueueName !== "contact_warning_redacted_diagnostic_payload_local_ring" ||
    cleanup.maxRetainedPayloads !== 32 ||
    cleanup.retentionTtlMs !== 300000 ||
    cleanup.ttlClock !== "monotonic_local_clock" ||
    cleanup.ttlExpiryTrigger !== "ttl_expired_local_cleanup" ||
    cleanup.cleanupPolicy !== "drop_expired_without_export" ||
    cleanup.expiredPayloadResult !== "expired_locally_without_export" ||
    cleanup.cleanupResult !== "removed_from_in_memory_ring" ||
    cleanup.repeatedCleanupResult !== "no_op_expired_payload_absent" ||
    cleanup.cleanupIdempotencyScope !== "retention_slot_payload_hash_and_expiry_time" ||
    cleanup.cleanupWindowMs !== 300000 ||
    cleanup.deterministicTtlCleanupExpiry !== true ||
    cleanup.ttlPinned !== true ||
    cleanup.cleanupAfterTtlOnly !== true ||
    cleanup.expiredPayloadRemoved !== true ||
    cleanup.repeatedCleanupIdempotent !== true ||
    cleanup.noExpiredPayloadReplay !== true ||
    cleanup.noQueueGrowthBeyondCap !== true
  ) {
    statuses.add("ttl_cleanup_expiry_case_policy_mismatch");
  }
  if (cleanup.noPersistentStorageWrites !== true) {
    statuses.add("ttl_cleanup_expiry_persistence_present");
  }
  if (cleanup.noExportOnCleanup !== true || cleanup.dropWithoutExport !== true) {
    statuses.add("ttl_cleanup_expiry_export_present");
  }
  if (cleanup.noPlatformOutputOnCleanup !== true) {
    statuses.add("ttl_cleanup_expiry_platform_output_present");
  }
  if (cleanup.noOsTelemetryOnCleanup !== true) {
    statuses.add("ttl_cleanup_expiry_os_telemetry_present");
  }
  if (cleanup.noNetworkOnCleanup !== true) {
    statuses.add("ttl_cleanup_expiry_network_present");
  }
  if (cleanup.noProductionMutationOnCleanup !== true) {
    statuses.add("ttl_cleanup_expiry_mutation_present");
  }
  if (cleanup.noServerLifecycleMutationOnCleanup !== true) {
    statuses.add("ttl_cleanup_expiry_server_lifecycle_mutation_present");
  }
  if (cleanup.noSilentTrustUpdateOnCleanup !== true) {
    statuses.add("ttl_cleanup_expiry_silent_trust_update_present");
  }
  if (cleanup.noIdentifierFields !== true) {
    statuses.add("ttl_cleanup_expiry_identifier_present");
  }
  if (cleanup.noOsHandleFields !== true) {
    statuses.add("ttl_cleanup_expiry_os_handle_present");
  }
  if (cleanup.noFailurePayloads !== true) {
    statuses.add("ttl_cleanup_expiry_failure_payload_present");
  }
  if (cleanup.noSecrets !== true) {
    statuses.add("ttl_cleanup_expiry_secret_present");
  }
  if (cleanup.noTelegramAuthArtifact !== true) {
    statuses.add("ttl_cleanup_expiry_telegram_auth_present");
  }
  return [...statuses];
}

function evaluateCleanupCases(
  declaration: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessDeclaration,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryIssue[],
) {
  if (declaration.ttlCleanupExpiryCases.length !== REQUIRED_TTL_CLEANUP_EXPIRY_CASES.length) {
    issues.push(issue(
      "native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness",
      "ttl_cleanup_expiry_case_order_mismatch",
      "contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry case length drifted",
      { platform: declaration.platform },
    ));
  }
  for (let index = 0; index < declaration.ttlCleanupExpiryCases.length; index += 1) {
    const actual = declaration.ttlCleanupExpiryCases[index]!;
    const expectedAtSlot = REQUIRED_TTL_CLEANUP_EXPIRY_CASES[index];
    if (expectedAtSlot && actual.caseName !== expectedAtSlot.caseName) {
      issues.push(issue(
        "native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness",
        "ttl_cleanup_expiry_case_order_mismatch",
        "contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry case order drifted",
        { platform: declaration.platform, scenario: actual.scenario, action: actual.action },
      ));
    }
  }
  for (const required of REQUIRED_TTL_CLEANUP_EXPIRY_CASES) {
    const declared = declaration.ttlCleanupExpiryCases.find((cleanup) => cleanup.caseName === required.caseName);
    if (!declared) {
      issues.push(issue(
        "native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness",
        "ttl_cleanup_expiry_case_missing",
        "contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry case is missing",
        { platform: declaration.platform, scenario: required.scenario, action: required.action },
      ));
      continue;
    }
    if (JSON.stringify(declared) !== JSON.stringify(required)) {
      issues.push(issue(
        "native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness",
        "ttl_cleanup_expiry_case_mismatch",
        "contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry case drifted",
        { platform: declaration.platform, scenario: required.scenario, action: required.action },
      ));
    }
    for (const status of cleanupCasePolicyIssues(declared)) {
      issues.push(issue(
        "native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness",
        status,
        "contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry policy is unsafe",
        { platform: declaration.platform, scenario: declared.scenario, action: declared.action },
      ));
    }
    for (const field of REDACTED_TTL_CLEANUP_EXPIRY_FIELDS) {
      if (!declared.sensitiveFieldsAbsent.includes(field)) {
        issues.push(issue(
          "native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness",
          "ttl_cleanup_expiry_redaction_missing",
          "contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry redacted field is missing",
          { platform: declaration.platform, scenario: declared.scenario, ref: field },
        ));
      }
    }
  }
  for (const field of REDACTED_TTL_CLEANUP_EXPIRY_FIELDS) {
    if (!declaration.forbiddenTtlCleanupExpiryFields.includes(field)) {
      issues.push(issue(
        "native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness",
        "ttl_cleanup_expiry_redaction_missing",
        "contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry forbidden field is missing",
        { platform: declaration.platform, ref: field },
      ));
    }
  }
  for (const action of FORBIDDEN_TTL_CLEANUP_EXPIRY_ACTIONS) {
    if (!declaration.forbiddenTtlCleanupExpiryActions.includes(action)) {
      issues.push(issue(
        "native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness",
        "retention_ttl_cleanup_expiry_guard_missing",
        "contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry forbidden action is missing",
        { platform: declaration.platform, ref: action },
      ));
    }
  }
}

function evaluatePlatformDeclaration(
  declaration: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessDeclaration,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryIssue[],
) {
  const platform = declaration.platform;
  const nativePlatform = isNativePlatform(String(platform))
    ? (String(platform) as DeviceLifecycleContactWarningNativeActionPlatform)
    : null;

  if (declaration.v !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS_VERSION) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness", "retention_ttl_cleanup_expiry_harness_version_mismatch", "contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry harness version mismatch", { platform }));
  }
  if (declaration.kind !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS_KIND) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness", "retention_ttl_cleanup_expiry_harness_kind_mismatch", "contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry harness kind mismatch", { platform }));
  }
  if (declaration.harnessName !== `phantom-${platform}-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness`) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness", "retention_ttl_cleanup_expiry_harness_name_mismatch", "contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry harness name mismatch", { platform }));
  }
  if (declaration.dependsOnRetentionReplayOverflowHarness !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS_KIND) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness", "dependency_mismatch", "contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry must depend on replay/overflow", { platform }));
  }
  if (declaration.actionFixtureRef !== DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness", "action_fixture_ref_mismatch", "contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry must reference action fixture", { platform }));
  }
  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness", "network_or_mutation_allowed", "contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry must forbid network access and production mutation", { platform }));
  }
  if (declaration.persistentStorageWrites !== "forbidden") {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness", "persistent_storage_write_allowed", "contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry must forbid persistent storage writes", { platform }));
  }
  if (declaration.bridgeTransport !== "local_in_process_native_bridge") {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness", "invalid_bridge_transport", "contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry must stay local in-process", { platform }));
  }
  if (nativePlatform) {
    if (JSON.stringify(declaration.retentionReplayOverflowHarness) !== JSON.stringify(expectedReplayOverflowHarness(nativePlatform))) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness", "retention_replay_overflow_harness_mismatch", "contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry must consume canonical replay/overflow harness", { platform }));
    }
    if (JSON.stringify(declaration.bindings) !== JSON.stringify(PLATFORM_BINDINGS[nativePlatform])) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness", "binding_missing", "contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry bindings drifted", { platform }));
    }
  }
  evaluateCleanupCases(declaration, issues);
  for (const sourceFile of REQUIRED_SOURCE_FILES) {
    if (!declaration.sourceFiles.includes(sourceFile)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness", "source_file_missing", `contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry must reference ${sourceFile}`, {
        platform,
        ref: sourceFile,
      }));
    }
  }
  for (const [guard, value] of Object.entries(declaration.guards)) {
    if (value !== true) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness", "retention_ttl_cleanup_expiry_guard_missing", "contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry guard is disabled", {
        platform,
        ref: guard,
      }));
    }
  }
}

function evaluatePlatformDeclarations(
  declarations: readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessDeclaration[],
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryIssue[],
) {
  const seen = new Set<string>();
  for (const declaration of declarations) {
    if (!isNativePlatform(String(declaration.platform))) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness", "unsupported_platform", "contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry uses an unsupported platform", {
        platform: declaration.platform,
      }));
      continue;
    }
    if (seen.has(declaration.platform)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness", "duplicate_platform", "contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry platform is duplicated", {
        platform: declaration.platform,
      }));
    }
    seen.add(declaration.platform);
    evaluatePlatformDeclaration(declaration, issues);
  }
  for (const platform of DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS) {
    if (!seen.has(platform)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness", "platform_missing", "contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry is missing a required platform", {
        platform,
      }));
    }
  }
}

function requireSource(
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryIssue[],
  component: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryComponent,
  source: string | undefined,
): string | null {
  if (!source) {
    issues.push(issue(component, "source_missing", "contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry source snapshot is missing"));
    return null;
  }
  return source;
}

function evaluateSources(
  sources: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpirySourceSnapshot | undefined,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryIssue[],
) {
  const ttlCleanupExpirySources = requireSource(issues, "retention-ttl-cleanup-expiry-source", sources?.retention_ttl_cleanup_expiry_sources);
  if (ttlCleanupExpirySources) {
    for (const marker of REQUIRED_TTL_CLEANUP_EXPIRY_SOURCE_MARKERS) {
      if (!ttlCleanupExpirySources.includes(marker)) {
        issues.push(issue("retention-ttl-cleanup-expiry-source", "ttl_cleanup_expiry_source_marker_missing", "contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry source marker is missing", { ref: marker }));
      }
    }
    for (const marker of FORBIDDEN_TTL_CLEANUP_EXPIRY_SOURCE_MARKERS) {
      if (ttlCleanupExpirySources.includes(marker)) {
        issues.push(issue("retention-ttl-cleanup-expiry-source", "ttl_cleanup_expiry_source_forbidden_marker", "contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry source contains forbidden marker", { ref: marker }));
      }
    }
  }

  const serverSource = requireSource(issues, "current-public-server", sources?.current_public_server_source);
  if (serverSource) {
    for (const marker of FORBIDDEN_PUBLIC_SERVER_MARKERS) {
      if (serverSource.includes(marker)) {
        issues.push(issue("current-public-server", "public_server_marker_forbidden", "contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry must remain unmounted", { ref: marker }));
      }
    }
  }

  const protocolSource = requireSource(issues, "protocol-document", sources?.protocol_document_source);
  if (protocolSource) {
    for (const marker of REQUIRED_PROTOCOL_MARKERS) {
      if (!protocolSource.includes(marker)) {
        issues.push(issue("protocol-document", "protocol_marker_missing", "contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry protocol marker is missing", { ref: marker }));
      }
    }
  }

  const securitySource = requireSource(issues, "security-model", sources?.security_model_source);
  if (securitySource) {
    for (const marker of REQUIRED_SECURITY_MODEL_MARKERS) {
      if (!securitySource.includes(marker)) {
        issues.push(issue("security-model", "security_model_marker_missing", "contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry security marker is missing", { ref: marker }));
      }
    }
  }

  const verifySource = requireSource(issues, "verify-script", sources?.verify_script_source);
  if (verifySource && !verifySource.includes('["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness"]')) {
    issues.push(issue("verify-script", "verify_preflight_missing", "full verify must run contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry preflight"));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources?.ci_workflow_source);
  if (ciSource) {
    if (!ciSource.includes("Run contact-warning native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness preflight")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must expose contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry as a named preflight"));
    }
    if (!ciSource.includes("npm run check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must run contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry preflight"));
    }
  }

  const deploySource = requireSource(issues, "deploy-script", sources?.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must expose contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry override"));
    }
    if (!deploySource.includes("npm run check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must run contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry preflight"));
    }
  }
}

export function createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessReferenceDeclarations():
  readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessDeclaration[] {
  return DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS.map((platform) => ({
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS_KIND,
    platform,
    harnessName: `phantom-${platform}-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness`,
    harnessMarker: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness",
    dependsOnRetentionReplayOverflowHarness:
      DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS_KIND,
    actionFixtureRef: DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF,
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    bridgeTransport: "local_in_process_native_bridge",
    retentionReplayOverflowHarness: expectedReplayOverflowHarness(platform),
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
      boundedInMemory: true,
      volatileRetentionOnly: true,
      noPersistentStorageWrites: true,
      noExport: true,
      noPlatformOutput: true,
      noOsTelemetry: true,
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

export function createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryFixtureSet():
  DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS_FIXTURE_KIND,
    required_dependency_status:
      "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness_ready",
    required_platforms: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS,
    required_replay_overflow_cases: REQUIRED_REPLAY_OVERFLOW_CASES,
    required_ttl_cleanup_expiry_cases: REQUIRED_TTL_CLEANUP_EXPIRY_CASES,
    forbidden_ttl_cleanup_expiry_actions: FORBIDDEN_TTL_CLEANUP_EXPIRY_ACTIONS,
    forbidden_ttl_cleanup_expiry_fields: REDACTED_TTL_CLEANUP_EXPIRY_FIELDS,
    required_source_files: REQUIRED_SOURCE_FILES,
    required_ttl_cleanup_expiry_source_markers: REQUIRED_TTL_CLEANUP_EXPIRY_SOURCE_MARKERS,
    forbidden_ttl_cleanup_expiry_source_markers: FORBIDDEN_TTL_CLEANUP_EXPIRY_SOURCE_MARKERS,
    forbidden_public_server_markers: FORBIDDEN_PUBLIC_SERVER_MARKERS,
    required_protocol_markers: REQUIRED_PROTOCOL_MARKERS,
    required_security_model_markers: REQUIRED_SECURITY_MODEL_MARKERS,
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
        expected_issue_statuses: ["ttl_cleanup_expiry_case_order_mismatch"],
      },
      {
        name: "ios-cleanup-before-ttl",
        expected_issue_statuses: ["ttl_cleanup_expiry_case_policy_mismatch"],
      },
      {
        name: "desktop-expired-payload-replay",
        expected_issue_statuses: ["ttl_cleanup_expiry_case_policy_mismatch"],
      },
      {
        name: "android-export-on-cleanup",
        expected_issue_statuses: ["ttl_cleanup_expiry_export_present"],
      },
      {
        name: "ios-os-telemetry-on-cleanup",
        expected_issue_statuses: ["ttl_cleanup_expiry_os_telemetry_present"],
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
        name: "public-server-marker-forbidden",
        expected_issue_statuses: ["public_server_marker_forbidden"],
      },
    ],
  };
}

export function evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness(
  input: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryInput,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryEvaluation {
  const issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryIssue[] = [];
  const dependencyStatus = evaluateDependency(input, issues);

  evaluatePlatformDeclarations(input.retentionTtlCleanupExpiryHarnesses, issues);
  evaluateSources(input.sources, issues);

  if (issues.length === 0) {
    return {
      status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness_ready",
      dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness_ready",
      issues: [],
    };
  }

  return {
    status: "not_ready",
    dependency_status: dependencyStatus,
    issues,
  };
}
