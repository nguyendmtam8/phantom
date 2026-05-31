import {
  DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF,
  DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS,
  type DeviceLifecycleContactWarningNativeActionKey,
  type DeviceLifecycleContactWarningNativeActionPlatform,
} from "./deviceLifecycleContactWarningNativeActionHarness.js";
import {
  DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS_KIND,
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionFixtureSet,
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessReferenceDeclarations,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionCase,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionEvaluation,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessDeclaration,
} from "./deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.js";
import {
  type DeviceLifecycleContactWarningNativeUiScenario,
} from "./deviceLifecycleContactWarningNativeUiStateContract.js";

export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS_VERSION = 1;
export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS_KIND =
  "device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness";
export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS_FIXTURE_KIND =
  "device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness-fixtures";

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureCase {
  caseName: string;
  stepIndex: number;
  scenario: DeviceLifecycleContactWarningNativeUiScenario | string;
  action: DeviceLifecycleContactWarningNativeActionKey | string;
  sourceTelemetryCaseName: string;
  sourceFailureCaseName: string;
  sourceReplayCaseName: string;
  sourcePayloadTraceStepIndex: number;
  adapterEventName: string;
  scenarioEventName: string;
  diagnosticPayloadKind: string;
  diagnosticEventName: string;
  retentionSlotKey: string;
  retentionScope: "volatile_in_memory_process_only" | string;
  retentionQueueName: "contact_warning_redacted_diagnostic_payload_local_ring" | string;
  maxRetainedPayloads: 32 | number;
  overflowPolicy: "drop_oldest_redacted_payload" | string;
  overflowResult: "dropped_locally_with_backpressure_signal" | string;
  backpressureSignal: "deterministic_backpressure_signal" | string;
  dropReason: "contact_warning_diagnostic_payload_buffer_full" | string;
  localOnly: boolean;
  boundedInMemory: boolean;
  volatileRetentionOnly: boolean;
  retentionCapEnforced: boolean;
  dropOldestOnOverflow: boolean;
  deterministicBackpressure: boolean;
  noQueueGrowthBeyondCap: boolean;
  noPersistentStorageWrites: boolean;
  noExportOnRetention: boolean;
  noPlatformOutputOnRetention: boolean;
  noOsTelemetryOnRetention: boolean;
  noNetworkOnRetention: boolean;
  noProductionMutationOnRetention: boolean;
  noServerLifecycleMutationOnRetention: boolean;
  noSilentTrustUpdateOnRetention: boolean;
  noIdentifierFieldsOnRetention: boolean;
  noFailurePayloadsOnRetention: boolean;
  noSecretsOnRetention: boolean;
  noOsHandleFieldsOnRetention: boolean;
  noTelegramAuthArtifact: boolean;
  sensitiveFieldsAbsent: readonly string[];
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureBindings {
  telemetryRedactionHarnessSourceFile: string;
  retentionBackpressureHarnessSourceFile: string;
  sharedRetentionBackpressureHarnessRef: string;
  telemetryRedactionHarnessRef: string;
  payloadRetentionInterface: string;
  retentionContractRef: string;
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureGuards {
  telemetryRedactionHarnessRequired: boolean;
  retentionCasesMirrorTelemetryCases: boolean;
  boundedInMemoryRetention: boolean;
  volatileRetentionOnly: boolean;
  retentionCapEnforced: boolean;
  dropOldestOnOverflow: boolean;
  deterministicBackpressureSignal: boolean;
  noQueueGrowthBeyondCap: boolean;
  localInProcessOnly: boolean;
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

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessDeclaration {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS_KIND | string;
  platform: DeviceLifecycleContactWarningNativeActionPlatform | string;
  harnessName: string;
  harnessMarker: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness" | string;
  dependsOnTelemetryRedactionHarness:
    typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS_KIND | string;
  actionFixtureRef: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF | string;
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  persistentStorageWrites: "forbidden" | "allowed";
  bridgeTransport: "local_in_process_native_bridge" | string;
  telemetryRedactionHarness: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessDeclaration;
  retentionCases: readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureCase[];
  forbiddenRetentionActions: readonly string[];
  forbiddenRetentionFields: readonly string[];
  sourceFiles: readonly string[];
  bindings: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureBindings;
  guards: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureGuards;
}

export type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureIssueStatus =
  | "native_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness_missing"
  | "native_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness_not_ready"
  | "retention_backpressure_harness_version_mismatch"
  | "retention_backpressure_harness_kind_mismatch"
  | "retention_backpressure_harness_name_mismatch"
  | "dependency_mismatch"
  | "action_fixture_ref_mismatch"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "network_or_mutation_allowed"
  | "persistent_storage_write_allowed"
  | "invalid_bridge_transport"
  | "payload_telemetry_redaction_harness_mismatch"
  | "retention_case_missing"
  | "retention_case_order_mismatch"
  | "retention_case_mismatch"
  | "retention_case_policy_mismatch"
  | "retention_redaction_missing"
  | "retention_persistence_present"
  | "retention_export_present"
  | "retention_platform_output_present"
  | "retention_os_telemetry_present"
  | "retention_network_present"
  | "retention_mutation_present"
  | "retention_server_lifecycle_mutation_present"
  | "retention_silent_trust_update_present"
  | "retention_identifier_present"
  | "retention_os_handle_present"
  | "retention_failure_payload_present"
  | "retention_secret_present"
  | "retention_telegram_auth_present"
  | "source_file_missing"
  | "binding_missing"
  | "retention_backpressure_guard_missing"
  | "source_missing"
  | "retention_source_marker_missing"
  | "retention_source_forbidden_marker"
  | "public_server_marker_forbidden"
  | "protocol_marker_missing"
  | "security_model_marker_missing"
  | "verify_preflight_missing"
  | "ci_preflight_missing"
  | "deploy_preflight_missing";

export type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureComponent =
  | "native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness"
  | "native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness"
  | "retention-backpressure-source"
  | "current-public-server"
  | "protocol-document"
  | "security-model"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureIssue {
  component: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureComponent;
  status: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureIssueStatus;
  detail: string;
  platform?: DeviceLifecycleContactWarningNativeActionPlatform | string;
  scenario?: DeviceLifecycleContactWarningNativeUiScenario | string;
  action?: DeviceLifecycleContactWarningNativeActionKey | string;
  ref?: string;
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureSourceSnapshot {
  retention_backpressure_sources?: string;
  current_public_server_source?: string;
  protocol_document_source?: string;
  security_model_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureInput {
  retentionBackpressureHarnesses:
    readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessDeclaration[];
  sources?: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureSourceSnapshot;
  native_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness_evaluation?:
    DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionEvaluation;
}

export type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureEvaluation =
  | {
      status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness_ready";
      dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness_ready";
      issues: [];
    }
  | {
      status: "not_ready";
      dependency_status:
        "missing" | "not_ready" | "native_contact_warning_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness_ready";
      issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureIssue[];
    };

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureNegativeCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureIssueStatus[];
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureFixtureSet {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS_FIXTURE_KIND;
  required_dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness_ready";
  required_platforms: readonly DeviceLifecycleContactWarningNativeActionPlatform[];
  required_telemetry_cases: readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionCase[];
  required_retention_cases: readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureCase[];
  forbidden_retention_actions: readonly string[];
  forbidden_retention_fields: readonly string[];
  required_source_files: readonly string[];
  required_retention_source_markers: readonly string[];
  forbidden_retention_source_markers: readonly string[];
  forbidden_public_server_markers: readonly string[];
  required_protocol_markers: readonly string[];
  required_security_model_markers: readonly string[];
  negative_fixture_cases: readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureNegativeCase[];
}

const TELEMETRY_FIXTURE_SET =
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionFixtureSet();
const REQUIRED_TELEMETRY_CASES = TELEMETRY_FIXTURE_SET.required_telemetry_cases;
const REDACTED_RETENTION_FIELDS = TELEMETRY_FIXTURE_SET.forbidden_telemetry_fields;

function retentionCaseFromTelemetryCase(
  source: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionCase,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureCase {
  return {
    caseName: `bounded_retention_${source.caseName}`,
    stepIndex: source.stepIndex,
    scenario: source.scenario,
    action: source.action,
    sourceTelemetryCaseName: source.caseName,
    sourceFailureCaseName: source.sourceFailureCaseName,
    sourceReplayCaseName: source.sourceReplayCaseName,
    sourcePayloadTraceStepIndex: source.sourcePayloadTraceStepIndex,
    adapterEventName: source.adapterEventName,
    scenarioEventName: source.scenarioEventName,
    diagnosticPayloadKind: source.diagnosticPayloadKind,
    diagnosticEventName: `${source.diagnosticEventName}.retention_backpressure`,
    retentionSlotKey: `contact-warning-diagnostic-sink-platform-adapter:${source.stepIndex}:${source.adapterEventName}`,
    retentionScope: "volatile_in_memory_process_only",
    retentionQueueName: "contact_warning_redacted_diagnostic_payload_local_ring",
    maxRetainedPayloads: 32,
    overflowPolicy: "drop_oldest_redacted_payload",
    overflowResult: "dropped_locally_with_backpressure_signal",
    backpressureSignal: "deterministic_backpressure_signal",
    dropReason: "contact_warning_diagnostic_payload_buffer_full",
    localOnly: true,
    boundedInMemory: true,
    volatileRetentionOnly: true,
    retentionCapEnforced: true,
    dropOldestOnOverflow: true,
    deterministicBackpressure: true,
    noQueueGrowthBeyondCap: true,
    noPersistentStorageWrites: true,
    noExportOnRetention: true,
    noPlatformOutputOnRetention: true,
    noOsTelemetryOnRetention: true,
    noNetworkOnRetention: true,
    noProductionMutationOnRetention: true,
    noServerLifecycleMutationOnRetention: true,
    noSilentTrustUpdateOnRetention: true,
    noIdentifierFieldsOnRetention: true,
    noFailurePayloadsOnRetention: true,
    noSecretsOnRetention: true,
    noOsHandleFieldsOnRetention: true,
    noTelegramAuthArtifact: true,
    sensitiveFieldsAbsent: REDACTED_RETENTION_FIELDS,
  };
}

const REQUIRED_RETENTION_CASES = REQUIRED_TELEMETRY_CASES.map(retentionCaseFromTelemetryCase) as
  readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureCase[];

const FORBIDDEN_RETENTION_ACTIONS = [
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
] as const;

const REQUIRED_SOURCE_FILES = [
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
] as const;

const REQUIRED_RETENTION_SOURCE_MARKERS = [
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness",
  "CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS",
  "typed_contact_warning_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness",
  "diagnostic_sink_platform_adapter_payload_retention_backpressure_cases",
  "payload_telemetry_redaction_harness_required",
  "bounded_in_memory_retention",
  "volatile_retention_only",
  "retention_cap_enforced",
  "drop_oldest_on_overflow",
  "dropped_locally_with_backpressure_signal",
  "deterministic_backpressure_signal",
  "no_queue_growth_beyond_cap",
  "no_persistent_storage_writes",
  "no_export_on_retention",
  "no_platform_output_on_retention",
  "no_os_telemetry_on_retention",
  "no_identifier_fields",
  "no_os_handle_fields",
  "no_failure_payloads",
  "no_secret_fields",
  "no_server_lifecycle_mutation",
  "no_silent_trust_update",
] as const;

const FORBIDDEN_RETENTION_SOURCE_MARKERS = [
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
  "deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness",
  "contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness",
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness",
] as const;

const REQUIRED_PROTOCOL_MARKERS = [
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness",
  "typed native contact-warning diagnostic sink platform adapter payload retention/backpressure harness",
  "checked diagnostic sink platform adapter payload telemetry/redaction harness",
  "bounded in-memory retention",
  "volatile retention only",
  "retention cap enforced",
  "drop oldest on overflow",
  "dropped locally with backpressure signal",
  "deterministic backpressure signal",
  "no queue growth beyond cap",
  "no persistent storage writes",
  "no export on retention",
  "no platform output on retention",
  "no OS telemetry on retention",
  "no server lifecycle mutation on retention",
  "no silent trust update on retention",
] as const;

const REQUIRED_SECURITY_MODEL_MARKERS = [
  "Native contact-warning diagnostic sink platform adapter payload retention/backpressure harnesses",
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness",
  "checked diagnostic sink platform adapter payload telemetry/redaction harness",
  "bounded in-memory retention",
  "volatile retention only",
  "retention cap enforced",
  "drop oldest on overflow",
  "dropped locally with backpressure signal",
  "deterministic backpressure signal",
  "no persistent storage writes",
  "no export on retention",
  "no platform output on retention",
  "no OS telemetry on retention",
  "no server lifecycle mutation on retention",
  "no silent trust update on retention",
] as const;

const PLATFORM_TELEMETRY_HARNESS_SOURCE_FILES: Record<DeviceLifecycleContactWarningNativeActionPlatform, string> = {
  android: "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
  ios: "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
  desktop: "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
};

const PLATFORM_RETENTION_HARNESS_SOURCE_FILES: Record<DeviceLifecycleContactWarningNativeActionPlatform, string> = {
  android: "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
  ios: "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
  desktop: "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
};

const PLATFORM_RETENTION_INTERFACES: Record<DeviceLifecycleContactWarningNativeActionPlatform, string> = {
  android: "AndroidContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness",
  ios: "IosContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness",
  desktop: "DesktopContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness",
};

const PLATFORM_BINDINGS: Readonly<Record<
  DeviceLifecycleContactWarningNativeActionPlatform,
  DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureBindings
>> = {
  android: {
    telemetryRedactionHarnessSourceFile: PLATFORM_TELEMETRY_HARNESS_SOURCE_FILES.android,
    retentionBackpressureHarnessSourceFile: PLATFORM_RETENTION_HARNESS_SOURCE_FILES.android,
    sharedRetentionBackpressureHarnessRef:
      "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
    telemetryRedactionHarnessRef: PLATFORM_TELEMETRY_HARNESS_SOURCE_FILES.android,
    payloadRetentionInterface: PLATFORM_RETENTION_INTERFACES.android,
    retentionContractRef: "docs/PROTOCOL.md#contact-lifecycle-warnings",
  },
  ios: {
    telemetryRedactionHarnessSourceFile: PLATFORM_TELEMETRY_HARNESS_SOURCE_FILES.ios,
    retentionBackpressureHarnessSourceFile: PLATFORM_RETENTION_HARNESS_SOURCE_FILES.ios,
    sharedRetentionBackpressureHarnessRef:
      "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
    telemetryRedactionHarnessRef: PLATFORM_TELEMETRY_HARNESS_SOURCE_FILES.ios,
    payloadRetentionInterface: PLATFORM_RETENTION_INTERFACES.ios,
    retentionContractRef: "docs/PROTOCOL.md#contact-lifecycle-warnings",
  },
  desktop: {
    telemetryRedactionHarnessSourceFile: PLATFORM_TELEMETRY_HARNESS_SOURCE_FILES.desktop,
    retentionBackpressureHarnessSourceFile: PLATFORM_RETENTION_HARNESS_SOURCE_FILES.desktop,
    sharedRetentionBackpressureHarnessRef:
      "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
    telemetryRedactionHarnessRef: PLATFORM_TELEMETRY_HARNESS_SOURCE_FILES.desktop,
    payloadRetentionInterface: PLATFORM_RETENTION_INTERFACES.desktop,
    retentionContractRef: "docs/PROTOCOL.md#contact-lifecycle-warnings",
  },
};

const REFERENCE_TELEMETRY_HARNESSES =
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessReferenceDeclarations();

function issue(
  component: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureComponent,
  status: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureIssueStatus,
  detail: string,
  extras: Partial<Omit<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureIssue, "component" | "status" | "detail">> = {},
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureIssue {
  return { component, status, detail, ...extras };
}

function isNativePlatform(value: string): value is DeviceLifecycleContactWarningNativeActionPlatform {
  return DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS.includes(
    value as DeviceLifecycleContactWarningNativeActionPlatform,
  );
}

function expectedTelemetryHarness(
  platform: DeviceLifecycleContactWarningNativeActionPlatform,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessDeclaration {
  const declaration = REFERENCE_TELEMETRY_HARNESSES.find((candidate) => candidate.platform === platform);
  if (!declaration) {
    throw new Error(`missing contact-warning diagnostic sink platform adapter payload telemetry harness: ${platform}`);
  }
  return declaration;
}

function cloneRetentionCase(
  retention: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureCase,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureCase {
  return {
    ...retention,
    sensitiveFieldsAbsent: [...retention.sensitiveFieldsAbsent],
  };
}

function platformDeclaration(
  platform: DeviceLifecycleContactWarningNativeActionPlatform,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessDeclaration {
  return {
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS_KIND,
    platform,
    harnessName:
      `phantom-${platform}-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness`,
    harnessMarker: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness",
    dependsOnTelemetryRedactionHarness:
      DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS_KIND,
    actionFixtureRef: DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF,
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    bridgeTransport: "local_in_process_native_bridge",
    telemetryRedactionHarness: expectedTelemetryHarness(platform),
    retentionCases: REQUIRED_RETENTION_CASES.map(cloneRetentionCase),
    forbiddenRetentionActions: FORBIDDEN_RETENTION_ACTIONS,
    forbiddenRetentionFields: REDACTED_RETENTION_FIELDS,
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: PLATFORM_BINDINGS[platform],
    guards: {
      telemetryRedactionHarnessRequired: true,
      retentionCasesMirrorTelemetryCases: true,
      boundedInMemoryRetention: true,
      volatileRetentionOnly: true,
      retentionCapEnforced: true,
      dropOldestOnOverflow: true,
      deterministicBackpressureSignal: true,
      noQueueGrowthBeyondCap: true,
      localInProcessOnly: true,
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

export function createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessReferenceDeclarations():
  DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessDeclaration[] {
  return DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS.map(platformDeclaration);
}

export function createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureFixtureSet():
  DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS_FIXTURE_KIND,
    required_dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness_ready",
    required_platforms: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS,
    required_telemetry_cases: REQUIRED_TELEMETRY_CASES,
    required_retention_cases: REQUIRED_RETENTION_CASES.map(cloneRetentionCase),
    forbidden_retention_actions: FORBIDDEN_RETENTION_ACTIONS,
    forbidden_retention_fields: REDACTED_RETENTION_FIELDS,
    required_source_files: REQUIRED_SOURCE_FILES,
    required_retention_source_markers: REQUIRED_RETENTION_SOURCE_MARKERS,
    forbidden_retention_source_markers: FORBIDDEN_RETENTION_SOURCE_MARKERS,
    forbidden_public_server_markers: FORBIDDEN_PUBLIC_SERVER_MARKERS,
    required_protocol_markers: REQUIRED_PROTOCOL_MARKERS,
    required_security_model_markers: REQUIRED_SECURITY_MODEL_MARKERS,
    negative_fixture_cases: [
      {
        name: "payload-telemetry-redaction-harness-not-ready",
        expected_issue_statuses: ["native_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness_not_ready"],
      },
      {
        name: "missing-desktop-retention-backpressure-harness",
        expected_issue_statuses: ["platform_missing"],
      },
      {
        name: "android-retention-order-drift",
        expected_issue_statuses: ["retention_case_order_mismatch"],
      },
      {
        name: "ios-cap-missing",
        expected_issue_statuses: ["retention_case_policy_mismatch"],
      },
      {
        name: "desktop-persistent-write",
        expected_issue_statuses: ["retention_persistence_present", "retention_case_policy_mismatch"],
      },
      {
        name: "android-export-on-retention",
        expected_issue_statuses: ["retention_export_present", "retention_case_policy_mismatch"],
      },
      {
        name: "ios-os-telemetry-on-retention",
        expected_issue_statuses: ["retention_os_telemetry_present", "retention_case_policy_mismatch"],
      },
      {
        name: "missing-retention-source-marker",
        expected_issue_statuses: ["retention_source_marker_missing"],
      },
      {
        name: "forbidden-retention-source-persistent-storage",
        expected_issue_statuses: ["retention_source_forbidden_marker"],
      },
      {
        name: "public-server-marker-forbidden",
        expected_issue_statuses: ["public_server_marker_forbidden"],
      },
    ],
  };
}

function evaluateDependency(
  input: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureInput,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureIssue[],
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureEvaluation["dependency_status"] {
  const dependency = input.native_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness_evaluation;
  if (!dependency) {
    issues.push(issue(
      "native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness",
      "native_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness_missing",
      "contact-warning diagnostic sink platform adapter payload retention/backpressure requires telemetry/redaction evaluation",
    ));
    return "missing";
  }
  if (dependency.status !== "native_contact_warning_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness_ready") {
    issues.push(issue(
      "native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness",
      "native_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness_not_ready",
      "contact-warning diagnostic sink platform adapter payload telemetry/redaction must be ready before retention/backpressure",
    ));
    return "not_ready";
  }
  return "native_contact_warning_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness_ready";
}

function retentionCasePolicyIssues(
  retention: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureCase,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureIssueStatus[] {
  const statuses = new Set<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureIssueStatus>();
  if (
    retention.localOnly !== true ||
    retention.boundedInMemory !== true ||
    retention.volatileRetentionOnly !== true ||
    retention.retentionCapEnforced !== true ||
    retention.dropOldestOnOverflow !== true ||
    retention.deterministicBackpressure !== true ||
    retention.noQueueGrowthBeyondCap !== true ||
    retention.retentionScope !== "volatile_in_memory_process_only" ||
    retention.retentionQueueName !== "contact_warning_redacted_diagnostic_payload_local_ring" ||
    retention.maxRetainedPayloads !== 32 ||
    retention.overflowPolicy !== "drop_oldest_redacted_payload" ||
    retention.overflowResult !== "dropped_locally_with_backpressure_signal" ||
    retention.backpressureSignal !== "deterministic_backpressure_signal"
  ) {
    statuses.add("retention_case_policy_mismatch");
  }
  if (retention.noPersistentStorageWrites !== true) {
    statuses.add("retention_persistence_present");
  }
  if (retention.noExportOnRetention !== true) {
    statuses.add("retention_export_present");
  }
  if (retention.noPlatformOutputOnRetention !== true) {
    statuses.add("retention_platform_output_present");
  }
  if (retention.noOsTelemetryOnRetention !== true) {
    statuses.add("retention_os_telemetry_present");
  }
  if (retention.noNetworkOnRetention !== true) {
    statuses.add("retention_network_present");
  }
  if (retention.noProductionMutationOnRetention !== true) {
    statuses.add("retention_mutation_present");
  }
  if (retention.noServerLifecycleMutationOnRetention !== true) {
    statuses.add("retention_server_lifecycle_mutation_present");
  }
  if (retention.noSilentTrustUpdateOnRetention !== true) {
    statuses.add("retention_silent_trust_update_present");
  }
  if (retention.noIdentifierFieldsOnRetention !== true) {
    statuses.add("retention_identifier_present");
  }
  if (retention.noOsHandleFieldsOnRetention !== true) {
    statuses.add("retention_os_handle_present");
  }
  if (retention.noFailurePayloadsOnRetention !== true) {
    statuses.add("retention_failure_payload_present");
  }
  if (retention.noSecretsOnRetention !== true) {
    statuses.add("retention_secret_present");
  }
  if (retention.noTelegramAuthArtifact !== true) {
    statuses.add("retention_telegram_auth_present");
  }
  if (statuses.size > 0) {
    statuses.add("retention_case_policy_mismatch");
  }
  return [...statuses];
}

function evaluateRetentionCases(
  declaration: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessDeclaration,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureIssue[],
) {
  if (declaration.retentionCases.length !== REQUIRED_RETENTION_CASES.length) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness", "retention_case_order_mismatch", "contact-warning diagnostic sink platform adapter payload retention case length drifted", {
      platform: declaration.platform,
    }));
  }

  for (let index = 0; index < declaration.retentionCases.length; index += 1) {
    const actual = declaration.retentionCases[index]!;
    const expectedAtSlot = REQUIRED_RETENTION_CASES[index];
    if (expectedAtSlot && actual.caseName !== expectedAtSlot.caseName) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness", "retention_case_order_mismatch", "contact-warning diagnostic sink platform adapter payload retention case order drifted", {
        platform: declaration.platform,
        scenario: actual.scenario,
        action: actual.action,
      }));
    }
  }

  for (const required of REQUIRED_RETENTION_CASES) {
    const declared = declaration.retentionCases.find((retention) => retention.caseName === required.caseName);
    if (!declared) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness", "retention_case_missing", "contact-warning diagnostic sink platform adapter payload retention case is missing", {
        platform: declaration.platform,
        scenario: required.scenario,
        action: required.action,
      }));
      continue;
    }
    if (JSON.stringify(declared) !== JSON.stringify(required)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness", "retention_case_mismatch", "contact-warning diagnostic sink platform adapter payload retention case drifted", {
        platform: declaration.platform,
        scenario: required.scenario,
        action: required.action,
      }));
    }
    for (const status of retentionCasePolicyIssues(declared)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness", status, "contact-warning diagnostic sink platform adapter payload retention policy is unsafe", {
        platform: declaration.platform,
        scenario: declared.scenario,
        action: declared.action,
      }));
    }
    for (const field of REDACTED_RETENTION_FIELDS) {
      if (!declared.sensitiveFieldsAbsent.includes(field)) {
        issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness", "retention_redaction_missing", "contact-warning diagnostic sink platform adapter payload retention redacted field is missing", {
          platform: declaration.platform,
          scenario: declared.scenario,
          ref: field,
        }));
      }
    }
  }

  for (const field of REDACTED_RETENTION_FIELDS) {
    if (!declaration.forbiddenRetentionFields.includes(field)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness", "retention_redaction_missing", "contact-warning diagnostic sink platform adapter payload retention forbidden field is missing", {
        platform: declaration.platform,
        ref: field,
      }));
    }
  }

  for (const action of FORBIDDEN_RETENTION_ACTIONS) {
    if (!declaration.forbiddenRetentionActions.includes(action)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness", "retention_backpressure_guard_missing", "contact-warning diagnostic sink platform adapter payload retention forbidden action is missing", {
        platform: declaration.platform,
        ref: action,
      }));
    }
  }
}

function evaluatePlatformDeclaration(
  declaration: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessDeclaration,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureIssue[],
) {
  const platform = declaration.platform;
  const nativePlatform = isNativePlatform(String(platform))
    ? (String(platform) as DeviceLifecycleContactWarningNativeActionPlatform)
    : null;

  if (declaration.v !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS_VERSION) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness", "retention_backpressure_harness_version_mismatch", "contact-warning diagnostic sink platform adapter payload retention/backpressure harness version mismatch", { platform }));
  }
  if (declaration.kind !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS_KIND) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness", "retention_backpressure_harness_kind_mismatch", "contact-warning diagnostic sink platform adapter payload retention/backpressure harness kind mismatch", { platform }));
  }
  if (declaration.harnessName !== `phantom-${platform}-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness`) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness", "retention_backpressure_harness_name_mismatch", "contact-warning diagnostic sink platform adapter payload retention/backpressure harness name mismatch", { platform }));
  }
  if (declaration.dependsOnTelemetryRedactionHarness !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS_KIND) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness", "dependency_mismatch", "contact-warning diagnostic sink platform adapter payload retention/backpressure must depend on payload telemetry/redaction", { platform }));
  }
  if (declaration.actionFixtureRef !== DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness", "action_fixture_ref_mismatch", "contact-warning diagnostic sink platform adapter payload retention/backpressure must reference action fixture", { platform }));
  }
  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness", "network_or_mutation_allowed", "contact-warning diagnostic sink platform adapter payload retention/backpressure must forbid network access and production mutation", { platform }));
  }
  if (declaration.persistentStorageWrites !== "forbidden") {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness", "persistent_storage_write_allowed", "contact-warning diagnostic sink platform adapter payload retention/backpressure must forbid persistent storage writes", { platform }));
  }
  if (declaration.bridgeTransport !== "local_in_process_native_bridge") {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness", "invalid_bridge_transport", "contact-warning diagnostic sink platform adapter payload retention/backpressure must stay local in-process", { platform }));
  }

  if (nativePlatform) {
    if (JSON.stringify(declaration.telemetryRedactionHarness) !== JSON.stringify(expectedTelemetryHarness(nativePlatform))) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness", "payload_telemetry_redaction_harness_mismatch", "contact-warning diagnostic sink platform adapter payload retention/backpressure must consume canonical telemetry/redaction harness", { platform }));
    }
    if (JSON.stringify(declaration.bindings) !== JSON.stringify(PLATFORM_BINDINGS[nativePlatform])) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness", "binding_missing", "contact-warning diagnostic sink platform adapter payload retention/backpressure bindings drifted", { platform }));
    }
  }

  evaluateRetentionCases(declaration, issues);

  for (const sourceFile of REQUIRED_SOURCE_FILES) {
    if (!declaration.sourceFiles.includes(sourceFile)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness", "source_file_missing", `contact-warning diagnostic sink platform adapter payload retention/backpressure must reference ${sourceFile}`, {
        platform,
        ref: sourceFile,
      }));
    }
  }

  for (const [guard, value] of Object.entries(declaration.guards)) {
    if (value !== true) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness", "retention_backpressure_guard_missing", "contact-warning diagnostic sink platform adapter payload retention/backpressure guard is disabled", {
        platform,
        ref: guard,
      }));
    }
  }
}

function evaluatePlatformDeclarations(
  declarations: readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessDeclaration[],
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureIssue[],
) {
  const seen = new Set<string>();
  for (const declaration of declarations) {
    if (!isNativePlatform(String(declaration.platform))) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness", "unsupported_platform", "contact-warning diagnostic sink platform adapter payload retention/backpressure uses an unsupported platform", {
        platform: declaration.platform,
      }));
      continue;
    }
    if (seen.has(declaration.platform)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness", "duplicate_platform", "contact-warning diagnostic sink platform adapter payload retention/backpressure platform is duplicated", {
        platform: declaration.platform,
      }));
    }
    seen.add(declaration.platform);
    evaluatePlatformDeclaration(declaration, issues);
  }

  for (const platform of DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS) {
    if (!seen.has(platform)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness", "platform_missing", "contact-warning diagnostic sink platform adapter payload retention/backpressure is missing a required platform", {
        platform,
      }));
    }
  }
}

function requireSource(
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureIssue[],
  component: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureComponent,
  source: string | undefined,
): string | null {
  if (!source) {
    issues.push(issue(component, "source_missing", "contact-warning diagnostic sink platform adapter payload retention/backpressure source snapshot is missing"));
    return null;
  }
  return source;
}

function evaluateSources(
  sources: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureSourceSnapshot | undefined,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureIssue[],
) {
  const retentionSources = requireSource(issues, "retention-backpressure-source", sources?.retention_backpressure_sources);
  if (retentionSources) {
    for (const marker of REQUIRED_RETENTION_SOURCE_MARKERS) {
      if (!retentionSources.includes(marker)) {
        issues.push(issue("retention-backpressure-source", "retention_source_marker_missing", "contact-warning diagnostic sink platform adapter payload retention/backpressure source marker is missing", { ref: marker }));
      }
    }
    for (const marker of FORBIDDEN_RETENTION_SOURCE_MARKERS) {
      if (retentionSources.includes(marker)) {
        issues.push(issue("retention-backpressure-source", "retention_source_forbidden_marker", "contact-warning diagnostic sink platform adapter payload retention/backpressure source contains forbidden marker", { ref: marker }));
      }
    }
  }

  const serverSource = requireSource(issues, "current-public-server", sources?.current_public_server_source);
  if (serverSource) {
    for (const marker of FORBIDDEN_PUBLIC_SERVER_MARKERS) {
      if (serverSource.includes(marker)) {
        issues.push(issue("current-public-server", "public_server_marker_forbidden", "contact-warning diagnostic sink platform adapter payload retention/backpressure must remain unmounted", { ref: marker }));
      }
    }
  }

  const protocolSource = requireSource(issues, "protocol-document", sources?.protocol_document_source);
  if (protocolSource) {
    for (const marker of REQUIRED_PROTOCOL_MARKERS) {
      if (!protocolSource.includes(marker)) {
        issues.push(issue("protocol-document", "protocol_marker_missing", "contact-warning diagnostic sink platform adapter payload retention/backpressure protocol marker is missing", { ref: marker }));
      }
    }
  }

  const securitySource = requireSource(issues, "security-model", sources?.security_model_source);
  if (securitySource) {
    for (const marker of REQUIRED_SECURITY_MODEL_MARKERS) {
      if (!securitySource.includes(marker)) {
        issues.push(issue("security-model", "security_model_marker_missing", "contact-warning diagnostic sink platform adapter payload retention/backpressure security marker is missing", { ref: marker }));
      }
    }
  }

  const verifySource = requireSource(issues, "verify-script", sources?.verify_script_source);
  if (verifySource && !verifySource.includes('["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness"]')) {
    issues.push(issue("verify-script", "verify_preflight_missing", "full verify must run contact-warning diagnostic sink platform adapter payload retention/backpressure preflight"));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources?.ci_workflow_source);
  if (ciSource) {
    if (!ciSource.includes("Run contact-warning native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness preflight")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must expose contact-warning diagnostic sink platform adapter payload retention/backpressure as a named preflight"));
    }
    if (!ciSource.includes("npm run check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must run contact-warning diagnostic sink platform adapter payload retention/backpressure preflight"));
    }
  }

  const deploySource = requireSource(issues, "deploy-script", sources?.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must expose contact-warning diagnostic sink platform adapter payload retention/backpressure override"));
    }
    if (!deploySource.includes("npm run check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must run contact-warning diagnostic sink platform adapter payload retention/backpressure preflight"));
    }
  }
}

export function evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness(
  input: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureInput,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureEvaluation {
  const issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureIssue[] = [];
  const dependencyStatus = evaluateDependency(input, issues);

  evaluatePlatformDeclarations(input.retentionBackpressureHarnesses, issues);
  evaluateSources(input.sources, issues);

  if (issues.length === 0) {
    return {
      status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness_ready",
      dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness_ready",
      issues: [],
    };
  }

  return {
    status: "not_ready",
    dependency_status: dependencyStatus,
    issues,
  };
}
