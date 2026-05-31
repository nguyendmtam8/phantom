import {
  DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF,
  DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS,
  type DeviceLifecycleContactWarningNativeActionKey,
  type DeviceLifecycleContactWarningNativeActionPlatform,
} from "./deviceLifecycleContactWarningNativeActionHarness.js";
import {
  DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS_KIND,
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureFixtureSet,
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessReferenceDeclarations,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureCase,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureEvaluation,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessDeclaration,
} from "./deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.js";
import {
  type DeviceLifecycleContactWarningNativeUiScenario,
} from "./deviceLifecycleContactWarningNativeUiStateContract.js";

export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS_VERSION = 1;
export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS_KIND =
  "device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness";
export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS_FIXTURE_KIND =
  "device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness-fixtures";

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowCase {
  caseName: string;
  stepIndex: number;
  scenario: DeviceLifecycleContactWarningNativeUiScenario | string;
  action: DeviceLifecycleContactWarningNativeActionKey | string;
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
  overflowReplayCount: 3 | number;
  bufferFullReplayWindowMs: 300000 | number;
  overflowPolicy: "drop_oldest_redacted_payload" | string;
  firstOverflowResult: "dropped_locally_with_backpressure_signal" | string;
  replayedOverflowResult: "dropped_locally_with_backpressure_signal" | string;
  backpressureSignal: "deterministic_backpressure_signal" | string;
  dropReason: "contact_warning_diagnostic_payload_buffer_full" | string;
  amplificationPolicy: "coalesce_repeated_overflow_signal" | string;
  replayIdempotencyScope: "retention_slot_and_redacted_payload_hash" | string;
  localOnly: boolean;
  boundedInMemory: boolean;
  volatileRetentionOnly: boolean;
  replaySafe: boolean;
  overflowReplaySafe: boolean;
  deterministicReplayOverflow: boolean;
  sameBackpressureResult: boolean;
  noSignalAmplification: boolean;
  noQueueGrowthBeyondCap: boolean;
  dropWithoutExport: boolean;
  noPersistentStorageWrites: boolean;
  noExportOnOverflowReplay: boolean;
  noPlatformOutputOnOverflowReplay: boolean;
  noOsTelemetryOnOverflowReplay: boolean;
  noNetworkOnOverflowReplay: boolean;
  noProductionMutationOnOverflowReplay: boolean;
  noServerLifecycleMutationOnOverflowReplay: boolean;
  noSilentTrustUpdateOnOverflowReplay: boolean;
  noIdentifierFields: boolean;
  noFailurePayloads: boolean;
  noSecrets: boolean;
  noOsHandleFields: boolean;
  noTelegramAuthArtifact: boolean;
  sensitiveFieldsAbsent: readonly string[];
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowBindings {
  retentionBackpressureHarnessSourceFile: string;
  retentionReplayOverflowHarnessSourceFile: string;
  sharedRetentionReplayOverflowHarnessRef: string;
  retentionBackpressureHarnessRef: string;
  payloadRetentionReplayOverflowInterface: string;
  replayOverflowContractRef: string;
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowGuards {
  retentionBackpressureHarnessRequired: boolean;
  overflowCasesMirrorRetentionCases: boolean;
  repeatedOverflowDeterministic: boolean;
  sameBackpressureResult: boolean;
  noSignalAmplification: boolean;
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

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessDeclaration {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS_KIND | string;
  platform: DeviceLifecycleContactWarningNativeActionPlatform | string;
  harnessName: string;
  harnessMarker: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness" | string;
  dependsOnRetentionBackpressureHarness:
    typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS_KIND | string;
  actionFixtureRef: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF | string;
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  persistentStorageWrites: "forbidden" | "allowed";
  bridgeTransport: "local_in_process_native_bridge" | string;
  retentionBackpressureHarness: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessDeclaration;
  replayOverflowCases: readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowCase[];
  forbiddenReplayOverflowActions: readonly string[];
  forbiddenReplayOverflowFields: readonly string[];
  sourceFiles: readonly string[];
  bindings: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowBindings;
  guards: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowGuards;
}

export type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowIssueStatus =
  | "native_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness_missing"
  | "native_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness_not_ready"
  | "retention_replay_overflow_harness_version_mismatch"
  | "retention_replay_overflow_harness_kind_mismatch"
  | "retention_replay_overflow_harness_name_mismatch"
  | "dependency_mismatch"
  | "action_fixture_ref_mismatch"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "network_or_mutation_allowed"
  | "persistent_storage_write_allowed"
  | "invalid_bridge_transport"
  | "retention_backpressure_harness_mismatch"
  | "overflow_case_missing"
  | "overflow_case_order_mismatch"
  | "overflow_case_mismatch"
  | "overflow_case_policy_mismatch"
  | "overflow_amplification_present"
  | "overflow_persistence_present"
  | "overflow_export_present"
  | "overflow_platform_output_present"
  | "overflow_os_telemetry_present"
  | "overflow_network_present"
  | "overflow_mutation_present"
  | "overflow_server_lifecycle_mutation_present"
  | "overflow_silent_trust_update_present"
  | "overflow_identifier_present"
  | "overflow_os_handle_present"
  | "overflow_failure_payload_present"
  | "overflow_secret_present"
  | "overflow_telegram_auth_present"
  | "overflow_redaction_missing"
  | "source_file_missing"
  | "binding_missing"
  | "retention_replay_overflow_guard_missing"
  | "source_missing"
  | "replay_overflow_source_marker_missing"
  | "replay_overflow_source_forbidden_marker"
  | "public_server_marker_forbidden"
  | "protocol_marker_missing"
  | "security_model_marker_missing"
  | "verify_preflight_missing"
  | "ci_preflight_missing"
  | "deploy_preflight_missing";

export type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowComponent =
  | "native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness"
  | "native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness"
  | "retention-replay-overflow-source"
  | "current-public-server"
  | "protocol-document"
  | "security-model"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowIssue {
  component: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowComponent;
  status: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowIssueStatus;
  detail: string;
  platform?: DeviceLifecycleContactWarningNativeActionPlatform | string;
  scenario?: DeviceLifecycleContactWarningNativeUiScenario | string;
  action?: DeviceLifecycleContactWarningNativeActionKey | string;
  ref?: string;
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowSourceSnapshot {
  retention_replay_overflow_sources?: string;
  current_public_server_source?: string;
  protocol_document_source?: string;
  security_model_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowInput {
  retentionReplayOverflowHarnesses:
    readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessDeclaration[];
  sources?: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowSourceSnapshot;
  native_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness_evaluation?:
    DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureEvaluation;
}

export type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowEvaluation =
  | {
      status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness_ready";
      dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness_ready";
      issues: [];
    }
  | {
      status: "not_ready";
      dependency_status:
        "missing" | "not_ready" | "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness_ready";
      issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowIssue[];
    };

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowNegativeCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowIssueStatus[];
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowFixtureSet {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS_FIXTURE_KIND;
  required_dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness_ready";
  required_platforms: readonly DeviceLifecycleContactWarningNativeActionPlatform[];
  required_retention_cases: readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureCase[];
  required_replay_overflow_cases: readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowCase[];
  forbidden_replay_overflow_actions: readonly string[];
  forbidden_replay_overflow_fields: readonly string[];
  required_source_files: readonly string[];
  required_replay_overflow_source_markers: readonly string[];
  forbidden_replay_overflow_source_markers: readonly string[];
  forbidden_public_server_markers: readonly string[];
  required_protocol_markers: readonly string[];
  required_security_model_markers: readonly string[];
  negative_fixture_cases: readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowNegativeCase[];
}

const RETENTION_FIXTURE_SET =
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureFixtureSet();
const REQUIRED_RETENTION_CASES = RETENTION_FIXTURE_SET.required_retention_cases;
const REDACTED_REPLAY_OVERFLOW_FIELDS = RETENTION_FIXTURE_SET.forbidden_retention_fields;

function replayOverflowCaseFromRetentionCase(
  source: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureCase,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowCase {
  return {
    caseName: `replay_overflow_${source.caseName}`,
    stepIndex: source.stepIndex,
    scenario: source.scenario,
    action: source.action,
    sourceRetentionCaseName: source.caseName,
    sourceTelemetryCaseName: source.sourceTelemetryCaseName,
    sourceFailureCaseName: source.sourceFailureCaseName,
    sourceReplayCaseName: source.sourceReplayCaseName,
    sourcePayloadTraceStepIndex: source.sourcePayloadTraceStepIndex,
    adapterEventName: source.adapterEventName,
    scenarioEventName: source.scenarioEventName,
    diagnosticPayloadKind: source.diagnosticPayloadKind,
    diagnosticEventName: `${source.diagnosticEventName}.replay_overflow`,
    retentionSlotKey: source.retentionSlotKey,
    retentionQueueName: "contact_warning_redacted_diagnostic_payload_local_ring",
    maxRetainedPayloads: 32,
    overflowReplayCount: 3,
    bufferFullReplayWindowMs: 300000,
    overflowPolicy: "drop_oldest_redacted_payload",
    firstOverflowResult: "dropped_locally_with_backpressure_signal",
    replayedOverflowResult: "dropped_locally_with_backpressure_signal",
    backpressureSignal: "deterministic_backpressure_signal",
    dropReason: "contact_warning_diagnostic_payload_buffer_full",
    amplificationPolicy: "coalesce_repeated_overflow_signal",
    replayIdempotencyScope: "retention_slot_and_redacted_payload_hash",
    localOnly: true,
    boundedInMemory: true,
    volatileRetentionOnly: true,
    replaySafe: true,
    overflowReplaySafe: true,
    deterministicReplayOverflow: true,
    sameBackpressureResult: true,
    noSignalAmplification: true,
    noQueueGrowthBeyondCap: true,
    dropWithoutExport: true,
    noPersistentStorageWrites: true,
    noExportOnOverflowReplay: true,
    noPlatformOutputOnOverflowReplay: true,
    noOsTelemetryOnOverflowReplay: true,
    noNetworkOnOverflowReplay: true,
    noProductionMutationOnOverflowReplay: true,
    noServerLifecycleMutationOnOverflowReplay: true,
    noSilentTrustUpdateOnOverflowReplay: true,
    noIdentifierFields: true,
    noFailurePayloads: true,
    noSecrets: true,
    noOsHandleFields: true,
    noTelegramAuthArtifact: true,
    sensitiveFieldsAbsent: REDACTED_REPLAY_OVERFLOW_FIELDS,
  };
}

const REQUIRED_REPLAY_OVERFLOW_CASES = REQUIRED_RETENTION_CASES.map(replayOverflowCaseFromRetentionCase) as
  readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowCase[];

const FORBIDDEN_REPLAY_OVERFLOW_ACTIONS = [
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
] as const;

const REQUIRED_SOURCE_FILES = [
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs",
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs",
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
] as const;

const REQUIRED_REPLAY_OVERFLOW_SOURCE_MARKERS = [
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness",
  "CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS",
  "typed_contact_warning_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness",
  "diagnostic_sink_platform_adapter_payload_retention_replay_overflow_cases",
  "retention_backpressure_harness_required",
  "overflow_replay_count",
  "buffer_full_replay_window_ms",
  "coalesce_repeated_overflow_signal",
  "repeated_overflow_deterministic",
  "same_backpressure_result",
  "no_signal_amplification",
  "no_queue_growth_beyond_cap",
  "drop_oldest_redacted_payload",
  "deterministic_backpressure_signal",
  "no_export_on_overflow_replay",
  "no_platform_output_on_overflow_replay",
  "no_os_telemetry_on_overflow_replay",
  "no_server_lifecycle_mutation",
  "no_silent_trust_update",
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
  "replayLogFile:",
  "overflowLogFile:",
  "retentionFilePath:",
  "unboundedQueue:",
  "accountId:",
  "userId:",
  "deviceId:",
  "peerDeviceId:",
  "contactUserId:",
  "sessionId:",
  "ipAddress:",
  "userAgent:",
  "identityPublicKey:",
  "devicePublicKey:",
  "signingPublicKey:",
  "privateKey:",
  "signingPrivateKey:",
  "telegramInitData:",
  "telegramUserId:",
  "botToken:",
  "rawPayload:",
  "diagnosticPayload:",
  "failurePayload:",
  "rawFailurePayload:",
  "osTelemetryHandle:",
  "crashReportHandle:",
  "consoleHandle:",
  "fileHandle:",
  "clipboardHandle:",
  "debugHandle:",
  "networkRequest:",
  "mutationRequest:",
  "serverMutation:",
  "silentTrustUpdate:",
] as const;

const FORBIDDEN_PUBLIC_SERVER_MARKERS = [
  "deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness",
  "contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness",
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness",
] as const;

const REQUIRED_PROTOCOL_MARKERS = [
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness",
  "typed native contact-warning diagnostic sink platform adapter payload retention replay/overflow harness",
  "checked diagnostic sink platform adapter payload retention/backpressure harness",
  "repeated overflow deterministic",
  "same backpressure result",
  "coalesce repeated overflow signal",
  "no signal amplification",
  "no queue growth beyond cap",
  "no export on overflow replay",
  "no platform output on overflow replay",
  "no OS telemetry on overflow replay",
  "no server lifecycle mutation on overflow replay",
  "no silent trust update on overflow replay",
] as const;

const REQUIRED_SECURITY_MODEL_MARKERS = [
  "Native contact-warning diagnostic sink platform adapter payload retention replay/overflow harnesses",
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness",
  "checked diagnostic sink platform adapter payload retention/backpressure harness",
  "repeated overflow deterministic",
  "same backpressure result",
  "coalesce repeated overflow signal",
  "no signal amplification",
  "no queue growth beyond cap",
  "no export on overflow replay",
  "no platform output on overflow replay",
  "no OS telemetry on overflow replay",
  "no server lifecycle mutation on overflow replay",
  "no silent trust update on overflow replay",
] as const;

const PLATFORM_RETENTION_HARNESS_SOURCE_FILES: Record<DeviceLifecycleContactWarningNativeActionPlatform, string> = {
  android: "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
  ios: "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
  desktop: "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
};

const PLATFORM_REPLAY_OVERFLOW_HARNESS_SOURCE_FILES: Record<DeviceLifecycleContactWarningNativeActionPlatform, string> = {
  android: "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs",
  ios: "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs",
  desktop: "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs",
};

const PLATFORM_REPLAY_OVERFLOW_INTERFACES: Record<DeviceLifecycleContactWarningNativeActionPlatform, string> = {
  android: "AndroidContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness",
  ios: "IosContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness",
  desktop: "DesktopContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness",
};

const PLATFORM_BINDINGS: Readonly<Record<
  DeviceLifecycleContactWarningNativeActionPlatform,
  DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowBindings
>> = {
  android: {
    retentionBackpressureHarnessSourceFile: PLATFORM_RETENTION_HARNESS_SOURCE_FILES.android,
    retentionReplayOverflowHarnessSourceFile: PLATFORM_REPLAY_OVERFLOW_HARNESS_SOURCE_FILES.android,
    sharedRetentionReplayOverflowHarnessRef:
      "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs",
    retentionBackpressureHarnessRef: PLATFORM_RETENTION_HARNESS_SOURCE_FILES.android,
    payloadRetentionReplayOverflowInterface: PLATFORM_REPLAY_OVERFLOW_INTERFACES.android,
    replayOverflowContractRef: "docs/PROTOCOL.md#contact-lifecycle-warnings",
  },
  ios: {
    retentionBackpressureHarnessSourceFile: PLATFORM_RETENTION_HARNESS_SOURCE_FILES.ios,
    retentionReplayOverflowHarnessSourceFile: PLATFORM_REPLAY_OVERFLOW_HARNESS_SOURCE_FILES.ios,
    sharedRetentionReplayOverflowHarnessRef:
      "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs",
    retentionBackpressureHarnessRef: PLATFORM_RETENTION_HARNESS_SOURCE_FILES.ios,
    payloadRetentionReplayOverflowInterface: PLATFORM_REPLAY_OVERFLOW_INTERFACES.ios,
    replayOverflowContractRef: "docs/PROTOCOL.md#contact-lifecycle-warnings",
  },
  desktop: {
    retentionBackpressureHarnessSourceFile: PLATFORM_RETENTION_HARNESS_SOURCE_FILES.desktop,
    retentionReplayOverflowHarnessSourceFile: PLATFORM_REPLAY_OVERFLOW_HARNESS_SOURCE_FILES.desktop,
    sharedRetentionReplayOverflowHarnessRef:
      "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs",
    retentionBackpressureHarnessRef: PLATFORM_RETENTION_HARNESS_SOURCE_FILES.desktop,
    payloadRetentionReplayOverflowInterface: PLATFORM_REPLAY_OVERFLOW_INTERFACES.desktop,
    replayOverflowContractRef: "docs/PROTOCOL.md#contact-lifecycle-warnings",
  },
};

const REFERENCE_RETENTION_HARNESSES =
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessReferenceDeclarations();

function issue(
  component: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowComponent,
  status: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowIssueStatus,
  detail: string,
  extras: Partial<Omit<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowIssue, "component" | "status" | "detail">> = {},
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowIssue {
  return { component, status, detail, ...extras };
}

function isNativePlatform(value: string): value is DeviceLifecycleContactWarningNativeActionPlatform {
  return DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS.includes(
    value as DeviceLifecycleContactWarningNativeActionPlatform,
  );
}

function expectedRetentionHarness(
  platform: DeviceLifecycleContactWarningNativeActionPlatform,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessDeclaration {
  const declaration = REFERENCE_RETENTION_HARNESSES.find((candidate) => candidate.platform === platform);
  if (!declaration) {
    throw new Error(`missing contact-warning diagnostic sink platform adapter payload retention harness: ${platform}`);
  }
  return declaration;
}

function cloneReplayOverflowCase(
  replayOverflow: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowCase,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowCase {
  return {
    ...replayOverflow,
    sensitiveFieldsAbsent: [...replayOverflow.sensitiveFieldsAbsent],
  };
}

function platformDeclaration(
  platform: DeviceLifecycleContactWarningNativeActionPlatform,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessDeclaration {
  return {
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS_KIND,
    platform,
    harnessName:
      `phantom-${platform}-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness`,
    harnessMarker: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness",
    dependsOnRetentionBackpressureHarness:
      DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS_KIND,
    actionFixtureRef: DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF,
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    bridgeTransport: "local_in_process_native_bridge",
    retentionBackpressureHarness: expectedRetentionHarness(platform),
    replayOverflowCases: REQUIRED_REPLAY_OVERFLOW_CASES.map(cloneReplayOverflowCase),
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
  };
}

export function createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessReferenceDeclarations():
  DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessDeclaration[] {
  return DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS.map(platformDeclaration);
}

export function createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowFixtureSet():
  DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS_FIXTURE_KIND,
    required_dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness_ready",
    required_platforms: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS,
    required_retention_cases: REQUIRED_RETENTION_CASES,
    required_replay_overflow_cases: REQUIRED_REPLAY_OVERFLOW_CASES.map(cloneReplayOverflowCase),
    forbidden_replay_overflow_actions: FORBIDDEN_REPLAY_OVERFLOW_ACTIONS,
    forbidden_replay_overflow_fields: REDACTED_REPLAY_OVERFLOW_FIELDS,
    required_source_files: REQUIRED_SOURCE_FILES,
    required_replay_overflow_source_markers: REQUIRED_REPLAY_OVERFLOW_SOURCE_MARKERS,
    forbidden_replay_overflow_source_markers: FORBIDDEN_REPLAY_OVERFLOW_SOURCE_MARKERS,
    forbidden_public_server_markers: FORBIDDEN_PUBLIC_SERVER_MARKERS,
    required_protocol_markers: REQUIRED_PROTOCOL_MARKERS,
    required_security_model_markers: REQUIRED_SECURITY_MODEL_MARKERS,
    negative_fixture_cases: [
      {
        name: "retention-backpressure-harness-not-ready",
        expected_issue_statuses: ["native_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness_not_ready"],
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
        expected_issue_statuses: ["overflow_amplification_present", "overflow_case_policy_mismatch"],
      },
      {
        name: "desktop-queue-growth-beyond-cap",
        expected_issue_statuses: ["overflow_case_policy_mismatch"],
      },
      {
        name: "android-export-on-overflow-replay",
        expected_issue_statuses: ["overflow_export_present", "overflow_case_policy_mismatch"],
      },
      {
        name: "ios-os-telemetry-on-overflow-replay",
        expected_issue_statuses: ["overflow_os_telemetry_present", "overflow_case_policy_mismatch"],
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
        name: "public-server-marker-forbidden",
        expected_issue_statuses: ["public_server_marker_forbidden"],
      },
    ],
  };
}

function evaluateDependency(
  input: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowInput,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowIssue[],
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowEvaluation["dependency_status"] {
  const dependency = input.native_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness_evaluation;
  if (!dependency) {
    issues.push(issue(
      "native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness",
      "native_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness_missing",
      "contact-warning diagnostic sink platform adapter payload retention replay/overflow requires retention/backpressure evaluation",
    ));
    return "missing";
  }
  if (dependency.status !== "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness_ready") {
    issues.push(issue(
      "native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness",
      "native_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness_not_ready",
      "contact-warning diagnostic sink platform adapter payload retention/backpressure must be ready before replay/overflow",
    ));
    return "not_ready";
  }
  return "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness_ready";
}

function replayOverflowCasePolicyIssues(
  replayOverflow: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowCase,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowIssueStatus[] {
  const statuses = new Set<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowIssueStatus>();
  if (
    replayOverflow.localOnly !== true ||
    replayOverflow.boundedInMemory !== true ||
    replayOverflow.volatileRetentionOnly !== true ||
    replayOverflow.replaySafe !== true ||
    replayOverflow.overflowReplaySafe !== true ||
    replayOverflow.deterministicReplayOverflow !== true ||
    replayOverflow.sameBackpressureResult !== true ||
    replayOverflow.noQueueGrowthBeyondCap !== true ||
    replayOverflow.retentionQueueName !== "contact_warning_redacted_diagnostic_payload_local_ring" ||
    replayOverflow.maxRetainedPayloads !== 32 ||
    replayOverflow.overflowReplayCount !== 3 ||
    replayOverflow.bufferFullReplayWindowMs !== 300000 ||
    replayOverflow.overflowPolicy !== "drop_oldest_redacted_payload" ||
    replayOverflow.firstOverflowResult !== "dropped_locally_with_backpressure_signal" ||
    replayOverflow.replayedOverflowResult !== "dropped_locally_with_backpressure_signal" ||
    replayOverflow.backpressureSignal !== "deterministic_backpressure_signal" ||
    replayOverflow.amplificationPolicy !== "coalesce_repeated_overflow_signal" ||
    replayOverflow.replayIdempotencyScope !== "retention_slot_and_redacted_payload_hash"
  ) {
    statuses.add("overflow_case_policy_mismatch");
  }
  if (replayOverflow.noSignalAmplification !== true) {
    statuses.add("overflow_amplification_present");
  }
  if (replayOverflow.noPersistentStorageWrites !== true) {
    statuses.add("overflow_persistence_present");
  }
  if (replayOverflow.noExportOnOverflowReplay !== true || replayOverflow.dropWithoutExport !== true) {
    statuses.add("overflow_export_present");
  }
  if (replayOverflow.noPlatformOutputOnOverflowReplay !== true) {
    statuses.add("overflow_platform_output_present");
  }
  if (replayOverflow.noOsTelemetryOnOverflowReplay !== true) {
    statuses.add("overflow_os_telemetry_present");
  }
  if (replayOverflow.noNetworkOnOverflowReplay !== true) {
    statuses.add("overflow_network_present");
  }
  if (replayOverflow.noProductionMutationOnOverflowReplay !== true) {
    statuses.add("overflow_mutation_present");
  }
  if (replayOverflow.noServerLifecycleMutationOnOverflowReplay !== true) {
    statuses.add("overflow_server_lifecycle_mutation_present");
  }
  if (replayOverflow.noSilentTrustUpdateOnOverflowReplay !== true) {
    statuses.add("overflow_silent_trust_update_present");
  }
  if (replayOverflow.noIdentifierFields !== true) {
    statuses.add("overflow_identifier_present");
  }
  if (replayOverflow.noOsHandleFields !== true) {
    statuses.add("overflow_os_handle_present");
  }
  if (replayOverflow.noFailurePayloads !== true) {
    statuses.add("overflow_failure_payload_present");
  }
  if (replayOverflow.noSecrets !== true) {
    statuses.add("overflow_secret_present");
  }
  if (replayOverflow.noTelegramAuthArtifact !== true) {
    statuses.add("overflow_telegram_auth_present");
  }
  if (statuses.size > 0) {
    statuses.add("overflow_case_policy_mismatch");
  }
  return [...statuses];
}

function evaluateReplayOverflowCases(
  declaration: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessDeclaration,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowIssue[],
) {
  if (declaration.replayOverflowCases.length !== REQUIRED_REPLAY_OVERFLOW_CASES.length) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness", "overflow_case_order_mismatch", "contact-warning diagnostic sink platform adapter payload retention replay/overflow case length drifted", {
      platform: declaration.platform,
    }));
  }

  for (let index = 0; index < declaration.replayOverflowCases.length; index += 1) {
    const actual = declaration.replayOverflowCases[index]!;
    const expectedAtSlot = REQUIRED_REPLAY_OVERFLOW_CASES[index];
    if (expectedAtSlot && actual.caseName !== expectedAtSlot.caseName) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness", "overflow_case_order_mismatch", "contact-warning diagnostic sink platform adapter payload retention replay/overflow case order drifted", {
        platform: declaration.platform,
        scenario: actual.scenario,
        action: actual.action,
      }));
    }
  }

  for (const required of REQUIRED_REPLAY_OVERFLOW_CASES) {
    const declared = declaration.replayOverflowCases.find((replayOverflow) => replayOverflow.caseName === required.caseName);
    if (!declared) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness", "overflow_case_missing", "contact-warning diagnostic sink platform adapter payload retention replay/overflow case is missing", {
        platform: declaration.platform,
        scenario: required.scenario,
        action: required.action,
      }));
      continue;
    }
    if (JSON.stringify(declared) !== JSON.stringify(required)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness", "overflow_case_mismatch", "contact-warning diagnostic sink platform adapter payload retention replay/overflow case drifted", {
        platform: declaration.platform,
        scenario: required.scenario,
        action: required.action,
      }));
    }
    for (const status of replayOverflowCasePolicyIssues(declared)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness", status, "contact-warning diagnostic sink platform adapter payload retention replay/overflow policy is unsafe", {
        platform: declaration.platform,
        scenario: declared.scenario,
        action: declared.action,
      }));
    }
    for (const field of REDACTED_REPLAY_OVERFLOW_FIELDS) {
      if (!declared.sensitiveFieldsAbsent.includes(field)) {
        issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness", "overflow_redaction_missing", "contact-warning diagnostic sink platform adapter payload retention replay/overflow redacted field is missing", {
          platform: declaration.platform,
          scenario: declared.scenario,
          ref: field,
        }));
      }
    }
  }

  for (const field of REDACTED_REPLAY_OVERFLOW_FIELDS) {
    if (!declaration.forbiddenReplayOverflowFields.includes(field)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness", "overflow_redaction_missing", "contact-warning diagnostic sink platform adapter payload retention replay/overflow forbidden field is missing", {
        platform: declaration.platform,
        ref: field,
      }));
    }
  }

  for (const action of FORBIDDEN_REPLAY_OVERFLOW_ACTIONS) {
    if (!declaration.forbiddenReplayOverflowActions.includes(action)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness", "retention_replay_overflow_guard_missing", "contact-warning diagnostic sink platform adapter payload retention replay/overflow forbidden action is missing", {
        platform: declaration.platform,
        ref: action,
      }));
    }
  }
}

function evaluatePlatformDeclaration(
  declaration: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessDeclaration,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowIssue[],
) {
  const platform = declaration.platform;
  const nativePlatform = isNativePlatform(String(platform))
    ? (String(platform) as DeviceLifecycleContactWarningNativeActionPlatform)
    : null;

  if (declaration.v !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS_VERSION) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness", "retention_replay_overflow_harness_version_mismatch", "contact-warning diagnostic sink platform adapter payload retention replay/overflow harness version mismatch", { platform }));
  }
  if (declaration.kind !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS_KIND) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness", "retention_replay_overflow_harness_kind_mismatch", "contact-warning diagnostic sink platform adapter payload retention replay/overflow harness kind mismatch", { platform }));
  }
  if (declaration.harnessName !== `phantom-${platform}-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness`) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness", "retention_replay_overflow_harness_name_mismatch", "contact-warning diagnostic sink platform adapter payload retention replay/overflow harness name mismatch", { platform }));
  }
  if (declaration.dependsOnRetentionBackpressureHarness !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS_KIND) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness", "dependency_mismatch", "contact-warning diagnostic sink platform adapter payload retention replay/overflow must depend on payload retention/backpressure", { platform }));
  }
  if (declaration.actionFixtureRef !== DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness", "action_fixture_ref_mismatch", "contact-warning diagnostic sink platform adapter payload retention replay/overflow must reference action fixture", { platform }));
  }
  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness", "network_or_mutation_allowed", "contact-warning diagnostic sink platform adapter payload retention replay/overflow must forbid network access and production mutation", { platform }));
  }
  if (declaration.persistentStorageWrites !== "forbidden") {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness", "persistent_storage_write_allowed", "contact-warning diagnostic sink platform adapter payload retention replay/overflow must forbid persistent storage writes", { platform }));
  }
  if (declaration.bridgeTransport !== "local_in_process_native_bridge") {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness", "invalid_bridge_transport", "contact-warning diagnostic sink platform adapter payload retention replay/overflow must stay local in-process", { platform }));
  }

  if (nativePlatform) {
    if (JSON.stringify(declaration.retentionBackpressureHarness) !== JSON.stringify(expectedRetentionHarness(nativePlatform))) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness", "retention_backpressure_harness_mismatch", "contact-warning diagnostic sink platform adapter payload retention replay/overflow must consume canonical retention/backpressure harness", { platform }));
    }
    if (JSON.stringify(declaration.bindings) !== JSON.stringify(PLATFORM_BINDINGS[nativePlatform])) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness", "binding_missing", "contact-warning diagnostic sink platform adapter payload retention replay/overflow bindings drifted", { platform }));
    }
  }

  evaluateReplayOverflowCases(declaration, issues);

  for (const sourceFile of REQUIRED_SOURCE_FILES) {
    if (!declaration.sourceFiles.includes(sourceFile)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness", "source_file_missing", `contact-warning diagnostic sink platform adapter payload retention replay/overflow must reference ${sourceFile}`, {
        platform,
        ref: sourceFile,
      }));
    }
  }

  for (const [guard, value] of Object.entries(declaration.guards)) {
    if (value !== true) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness", "retention_replay_overflow_guard_missing", "contact-warning diagnostic sink platform adapter payload retention replay/overflow guard is disabled", {
        platform,
        ref: guard,
      }));
    }
  }
}

function evaluatePlatformDeclarations(
  declarations: readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessDeclaration[],
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowIssue[],
) {
  const seen = new Set<string>();
  for (const declaration of declarations) {
    if (!isNativePlatform(String(declaration.platform))) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness", "unsupported_platform", "contact-warning diagnostic sink platform adapter payload retention replay/overflow uses an unsupported platform", {
        platform: declaration.platform,
      }));
      continue;
    }
    if (seen.has(declaration.platform)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness", "duplicate_platform", "contact-warning diagnostic sink platform adapter payload retention replay/overflow platform is duplicated", {
        platform: declaration.platform,
      }));
    }
    seen.add(declaration.platform);
    evaluatePlatformDeclaration(declaration, issues);
  }

  for (const platform of DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS) {
    if (!seen.has(platform)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness", "platform_missing", "contact-warning diagnostic sink platform adapter payload retention replay/overflow is missing a required platform", {
        platform,
      }));
    }
  }
}

function requireSource(
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowIssue[],
  component: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowComponent,
  source: string | undefined,
): string | null {
  if (!source) {
    issues.push(issue(component, "source_missing", "contact-warning diagnostic sink platform adapter payload retention replay/overflow source snapshot is missing"));
    return null;
  }
  return source;
}

function evaluateSources(
  sources: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowSourceSnapshot | undefined,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowIssue[],
) {
  const replayOverflowSources = requireSource(issues, "retention-replay-overflow-source", sources?.retention_replay_overflow_sources);
  if (replayOverflowSources) {
    for (const marker of REQUIRED_REPLAY_OVERFLOW_SOURCE_MARKERS) {
      if (!replayOverflowSources.includes(marker)) {
        issues.push(issue("retention-replay-overflow-source", "replay_overflow_source_marker_missing", "contact-warning diagnostic sink platform adapter payload retention replay/overflow source marker is missing", { ref: marker }));
      }
    }
    for (const marker of FORBIDDEN_REPLAY_OVERFLOW_SOURCE_MARKERS) {
      if (replayOverflowSources.includes(marker)) {
        issues.push(issue("retention-replay-overflow-source", "replay_overflow_source_forbidden_marker", "contact-warning diagnostic sink platform adapter payload retention replay/overflow source contains forbidden marker", { ref: marker }));
      }
    }
  }

  const serverSource = requireSource(issues, "current-public-server", sources?.current_public_server_source);
  if (serverSource) {
    for (const marker of FORBIDDEN_PUBLIC_SERVER_MARKERS) {
      if (serverSource.includes(marker)) {
        issues.push(issue("current-public-server", "public_server_marker_forbidden", "contact-warning diagnostic sink platform adapter payload retention replay/overflow must remain unmounted", { ref: marker }));
      }
    }
  }

  const protocolSource = requireSource(issues, "protocol-document", sources?.protocol_document_source);
  if (protocolSource) {
    for (const marker of REQUIRED_PROTOCOL_MARKERS) {
      if (!protocolSource.includes(marker)) {
        issues.push(issue("protocol-document", "protocol_marker_missing", "contact-warning diagnostic sink platform adapter payload retention replay/overflow protocol marker is missing", { ref: marker }));
      }
    }
  }

  const securitySource = requireSource(issues, "security-model", sources?.security_model_source);
  if (securitySource) {
    for (const marker of REQUIRED_SECURITY_MODEL_MARKERS) {
      if (!securitySource.includes(marker)) {
        issues.push(issue("security-model", "security_model_marker_missing", "contact-warning diagnostic sink platform adapter payload retention replay/overflow security marker is missing", { ref: marker }));
      }
    }
  }

  const verifySource = requireSource(issues, "verify-script", sources?.verify_script_source);
  if (verifySource && !verifySource.includes('["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness"]')) {
    issues.push(issue("verify-script", "verify_preflight_missing", "full verify must run contact-warning diagnostic sink platform adapter payload retention replay/overflow preflight"));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources?.ci_workflow_source);
  if (ciSource) {
    if (!ciSource.includes("Run contact-warning native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness preflight")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must expose contact-warning diagnostic sink platform adapter payload retention replay/overflow as a named preflight"));
    }
    if (!ciSource.includes("npm run check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must run contact-warning diagnostic sink platform adapter payload retention replay/overflow preflight"));
    }
  }

  const deploySource = requireSource(issues, "deploy-script", sources?.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must expose contact-warning diagnostic sink platform adapter payload retention replay/overflow override"));
    }
    if (!deploySource.includes("npm run check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must run contact-warning diagnostic sink platform adapter payload retention replay/overflow preflight"));
    }
  }
}

export function evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness(
  input: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowInput,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowEvaluation {
  const issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowIssue[] = [];
  const dependencyStatus = evaluateDependency(input, issues);

  evaluatePlatformDeclarations(input.retentionReplayOverflowHarnesses, issues);
  evaluateSources(input.sources, issues);

  if (issues.length === 0) {
    return {
      status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness_ready",
      dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness_ready",
      issues: [],
    };
  }

  return {
    status: "not_ready",
    dependency_status: dependencyStatus,
    issues,
  };
}
