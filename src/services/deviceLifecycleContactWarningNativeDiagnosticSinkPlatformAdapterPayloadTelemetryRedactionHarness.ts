import {
  DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF,
  DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS,
  type DeviceLifecycleContactWarningNativeActionKey,
  type DeviceLifecycleContactWarningNativeActionPlatform,
} from "./deviceLifecycleContactWarningNativeActionHarness.js";
import {
  DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FAILURE_ROLLBACK_HARNESS_KIND,
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackFixtureSet,
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessReferenceDeclarations,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackCase,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackEvaluation,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessDeclaration,
} from "./deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.js";
import {
  type DeviceLifecycleContactWarningNativeUiScenario,
} from "./deviceLifecycleContactWarningNativeUiStateContract.js";

export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS_VERSION = 1;
export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS_KIND =
  "device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness";
export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS_FIXTURE_KIND =
  "device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness-fixtures";

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionCase {
  caseName: string;
  stepIndex: number;
  scenario: DeviceLifecycleContactWarningNativeUiScenario | string;
  action: DeviceLifecycleContactWarningNativeActionKey | string;
  sourceFailureCaseName: string;
  sourceReplayCaseName: string;
  sourcePayloadTraceStepIndex: number;
  adapterEventName: string;
  scenarioEventName: string;
  requestPayloadKind: string;
  responsePayloadKind: string;
  diagnosticPayloadKind: "contact_warning_redacted_local_diagnostic_payload" | string;
  diagnosticEventName: string;
  severity: "info" | "warn";
  safeFields: readonly string[];
  redactedFields: readonly string[];
  idempotencyKeyHandling: "redacted_local_hash_ref_only" | string;
  payloadHashHandling: "local_stable_hash_only" | string;
  diagnosticEnvelopeHandling: "metadata_only_no_payload_export" | string;
  rollbackTargetState: "redacted_payload_dropped_without_export" | string;
  localOnly: boolean;
  deterministicEvent: boolean;
  boundedPayload: boolean;
  redactionRequired: boolean;
  noExport: boolean;
  noPlatformOutput: boolean;
  noOsTelemetry: boolean;
  noNetworkRequests: boolean;
  noPersistentStorageWrites: boolean;
  noProductionMutation: boolean;
  noServerLifecycleMutation: boolean;
  noSilentTrustUpdate: boolean;
  noIdentifierFields: boolean;
  noOsHandleFields: boolean;
  noFailurePayloads: boolean;
  noSecrets: boolean;
  noTelegramAuthArtifact: boolean;
  sensitiveFieldsAbsent: readonly string[];
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionBindings {
  failureRollbackHarnessSourceFile: string;
  telemetryRedactionHarnessSourceFile: string;
  sharedTelemetryRedactionHarnessRef: string;
  failureRollbackHarnessRef: string;
  payloadTelemetryInterface: string;
  telemetryContractRef: string;
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionGuards {
  failureRollbackHarnessRequired: boolean;
  telemetryCasesMirrorFailureCases: boolean;
  idempotencyKeysRedacted: boolean;
  payloadHashesLocalOnly: boolean;
  deterministicEventsOnly: boolean;
  boundedPayloads: boolean;
  localInProcessOnly: boolean;
  redactionRequired: boolean;
  noExport: boolean;
  noPlatformOutput: boolean;
  noOsTelemetry: boolean;
  noNetworkRequests: boolean;
  noProductionMutation: boolean;
  noPersistentStorageWrites: boolean;
  noServerLifecycleMutation: boolean;
  noSilentTrustUpdate: boolean;
  noIdentifiers: boolean;
  noOsTelemetryHandles: boolean;
  noFailurePayloads: boolean;
  noSecrets: boolean;
  noTelegramAuthArtifacts: boolean;
  noBackgroundUpload: boolean;
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessDeclaration {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS_KIND | string;
  platform: DeviceLifecycleContactWarningNativeActionPlatform | string;
  harnessName: string;
  harnessMarker: "native_contact_warning_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness" | string;
  dependsOnFailureRollbackHarness:
    typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FAILURE_ROLLBACK_HARNESS_KIND | string;
  actionFixtureRef: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF | string;
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  persistentStorageWrites: "forbidden" | "allowed";
  bridgeTransport: "local_in_process_native_bridge" | string;
  failureRollbackHarness: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessDeclaration;
  telemetryCases: readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionCase[];
  forbiddenTelemetryActions: readonly string[];
  forbiddenTelemetryFields: readonly string[];
  sourceFiles: readonly string[];
  bindings: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionBindings;
  guards: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionGuards;
}

export type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionIssueStatus =
  | "native_diagnostic_sink_platform_adapter_payload_failure_rollback_harness_missing"
  | "native_diagnostic_sink_platform_adapter_payload_failure_rollback_harness_not_ready"
  | "telemetry_redaction_harness_version_mismatch"
  | "telemetry_redaction_harness_kind_mismatch"
  | "telemetry_redaction_harness_name_mismatch"
  | "dependency_mismatch"
  | "action_fixture_ref_mismatch"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "network_or_mutation_allowed"
  | "persistent_storage_write_allowed"
  | "invalid_bridge_transport"
  | "payload_failure_rollback_harness_mismatch"
  | "telemetry_case_missing"
  | "telemetry_case_order_mismatch"
  | "telemetry_case_mismatch"
  | "telemetry_case_policy_mismatch"
  | "telemetry_redaction_missing"
  | "telemetry_sensitive_field_present"
  | "telemetry_export_present"
  | "telemetry_platform_output_present"
  | "telemetry_os_telemetry_present"
  | "telemetry_network_present"
  | "telemetry_mutation_present"
  | "telemetry_server_lifecycle_mutation_present"
  | "telemetry_silent_trust_update_present"
  | "telemetry_identifier_present"
  | "telemetry_os_handle_present"
  | "telemetry_failure_payload_present"
  | "telemetry_secret_present"
  | "telemetry_telegram_auth_present"
  | "source_file_missing"
  | "binding_missing"
  | "telemetry_redaction_guard_missing"
  | "source_missing"
  | "telemetry_source_marker_missing"
  | "telemetry_source_forbidden_marker"
  | "public_server_marker_forbidden"
  | "protocol_marker_missing"
  | "security_model_marker_missing"
  | "verify_preflight_missing"
  | "ci_preflight_missing"
  | "deploy_preflight_missing";

export type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionComponent =
  | "native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness"
  | "native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness"
  | "telemetry-redaction-source"
  | "current-public-server"
  | "protocol-document"
  | "security-model"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionIssue {
  component: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionComponent;
  status: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionIssueStatus;
  detail: string;
  platform?: DeviceLifecycleContactWarningNativeActionPlatform | string;
  scenario?: DeviceLifecycleContactWarningNativeUiScenario | string;
  action?: DeviceLifecycleContactWarningNativeActionKey | string;
  ref?: string;
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionSourceSnapshot {
  telemetry_redaction_sources?: string;
  current_public_server_source?: string;
  protocol_document_source?: string;
  security_model_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionInput {
  telemetryRedactionHarnesses:
    readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessDeclaration[];
  sources?: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionSourceSnapshot;
  native_diagnostic_sink_platform_adapter_payload_failure_rollback_harness_evaluation?:
    DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackEvaluation;
}

export type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionEvaluation =
  | {
      status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness_ready";
      dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_failure_rollback_harness_ready";
      issues: [];
    }
  | {
      status: "not_ready";
      dependency_status:
        "missing" | "not_ready" | "native_contact_warning_diagnostic_sink_platform_adapter_payload_failure_rollback_harness_ready";
      issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionIssue[];
    };

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionNegativeCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionIssueStatus[];
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionFixtureSet {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS_FIXTURE_KIND;
  required_dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_failure_rollback_harness_ready";
  required_platforms: readonly DeviceLifecycleContactWarningNativeActionPlatform[];
  required_failure_cases: readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackCase[];
  required_telemetry_cases: readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionCase[];
  forbidden_telemetry_actions: readonly string[];
  forbidden_telemetry_fields: readonly string[];
  required_source_files: readonly string[];
  required_telemetry_source_markers: readonly string[];
  forbidden_telemetry_source_markers: readonly string[];
  forbidden_public_server_markers: readonly string[];
  required_protocol_markers: readonly string[];
  required_security_model_markers: readonly string[];
  negative_fixture_cases: readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionNegativeCase[];
}

const FAILURE_FIXTURE_SET =
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackFixtureSet();
const REQUIRED_FAILURE_CASES = FAILURE_FIXTURE_SET.required_failure_cases;

const SAFE_TELEMETRY_FIELDS = [
  "event",
  "platform",
  "case_name",
  "scenario",
  "action",
  "adapter_event",
  "scenario_event",
  "request_kind",
  "response_kind",
  "status",
  "severity",
  "retry_policy",
  "rollback_target",
  "redaction_version",
  "idempotency_key_scope",
  "payload_hash_scope",
  "correlation_scope",
] as const;

const REDACTED_TELEMETRY_FIELDS = [
  ...FAILURE_FIXTURE_SET.denied_failure_fields,
  "account_id",
  "user_id",
  "device_id",
  "peer_device_id",
  "contact_user_id",
  "session_id",
  "ip_address",
  "user_agent",
  "identity_public_key",
  "device_public_key",
  "signing_public_key",
  "private_key",
  "signing_private_key",
  "telegram_init_data",
  "telegram_user_id",
  "bot_token",
  "idempotency_key",
  "payload_hash",
  "request_payload",
  "response_payload",
  "diagnostic_payload",
  "failure_payload",
  "raw_failure_payload",
  "os_telemetry_handle",
  "crash_report_handle",
  "console_handle",
  "file_handle",
  "clipboard_handle",
  "debug_handle",
  "network_request",
  "mutation_request",
  "server_lifecycle_mutation",
  "silent_trust_update",
] as const;

function telemetryCaseFromFailureCase(
  source: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackCase,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionCase {
  return {
    caseName: `redacted_diagnostic_${source.caseName}`,
    stepIndex: source.stepIndex,
    scenario: source.scenario,
    action: source.action,
    sourceFailureCaseName: source.caseName,
    sourceReplayCaseName: source.sourceReplayCaseName,
    sourcePayloadTraceStepIndex: source.sourcePayloadTraceStepIndex,
    adapterEventName: source.adapterEventName,
    scenarioEventName: source.scenarioEventName,
    requestPayloadKind: source.requestPayloadKind,
    responsePayloadKind: source.responsePayloadKind,
    diagnosticPayloadKind: "contact_warning_redacted_local_diagnostic_payload",
    diagnosticEventName: `contact_warning.diagnostic_sink_adapter_payload.${source.adapterEventName}.redacted_failure`,
    severity: "info",
    safeFields: SAFE_TELEMETRY_FIELDS,
    redactedFields: REDACTED_TELEMETRY_FIELDS,
    idempotencyKeyHandling: "redacted_local_hash_ref_only",
    payloadHashHandling: "local_stable_hash_only",
    diagnosticEnvelopeHandling: "metadata_only_no_payload_export",
    rollbackTargetState: "redacted_payload_dropped_without_export",
    localOnly: true,
    deterministicEvent: true,
    boundedPayload: true,
    redactionRequired: true,
    noExport: true,
    noPlatformOutput: true,
    noOsTelemetry: true,
    noNetworkRequests: true,
    noPersistentStorageWrites: true,
    noProductionMutation: true,
    noServerLifecycleMutation: true,
    noSilentTrustUpdate: true,
    noIdentifierFields: true,
    noOsHandleFields: true,
    noFailurePayloads: true,
    noSecrets: true,
    noTelegramAuthArtifact: true,
    sensitiveFieldsAbsent: REDACTED_TELEMETRY_FIELDS,
  };
}

const REQUIRED_TELEMETRY_CASES = REQUIRED_FAILURE_CASES.map(telemetryCaseFromFailureCase) as
  readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionCase[];

const FORBIDDEN_TELEMETRY_ACTIONS = [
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
  "mutation_request",
  "server_lifecycle_mutation",
  "silent_trust_update",
  "identifier_export",
  "os_handle_export",
  "payload_export",
  "diagnostic_export",
  "failure_payload_export",
  "secret_export",
  "raw_idempotency_key_export",
  "raw_payload_export",
] as const;

const REQUIRED_SOURCE_FILES = [
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
] as const;

const REQUIRED_TELEMETRY_SOURCE_MARKERS = [
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness",
  "CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS",
  "typed_contact_warning_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness",
  "diagnostic_sink_platform_adapter_payload_telemetry_redaction_cases",
  "payload_failure_rollback_harness_required",
  "contact_warning_redacted_local_diagnostic_payload",
  "redacted_local_hash_ref_only",
  "local_stable_hash_only",
  "metadata_only_no_payload_export",
  "deterministic_diagnostic_event",
  "bounded_diagnostic_payload",
  "redaction_required",
  "no_export",
  "no_platform_output",
  "no_os_telemetry",
  "no_identifier_fields",
  "no_os_handle_fields",
  "no_failure_payloads",
  "no_secret_fields",
  "no_telegram_auth_artifact",
  "no_server_lifecycle_mutation",
  "no_silent_trust_update",
] as const;

const FORBIDDEN_TELEMETRY_SOURCE_MARKERS = [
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
  "idempotencyKey:",
  "payloadHash:",
  "requestPayload:",
  "responsePayload:",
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
  "deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness",
  "contact-warning-native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness",
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness",
] as const;

const REQUIRED_PROTOCOL_MARKERS = [
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness",
  "typed native contact-warning diagnostic sink platform adapter payload telemetry/redaction harness",
  "checked diagnostic sink platform adapter payload failure/rollback harness",
  "redacted local diagnostic payload",
  "redacted local hash ref",
  "local stable payload hash",
  "metadata-only diagnostic envelope",
  "deterministic diagnostic event",
  "bounded diagnostic payload",
  "redaction required",
  "no export",
  "no platform output",
  "no OS telemetry",
  "no identifier fields",
  "no OS telemetry handles",
  "no failure payloads",
  "no server lifecycle mutation",
  "no silent trust update",
] as const;

const REQUIRED_SECURITY_MODEL_MARKERS = [
  "Native contact-warning diagnostic sink platform adapter payload telemetry/redaction harnesses",
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness",
  "checked diagnostic sink platform adapter payload failure/rollback harness",
  "redacted local diagnostic payload",
  "redacted local hash ref",
  "metadata-only diagnostic envelope",
  "deterministic diagnostic event",
  "bounded diagnostic payload",
  "no export",
  "no platform output",
  "no OS telemetry",
  "no server lifecycle mutation",
  "no silent trust update",
] as const;

const PLATFORM_FAILURE_HARNESS_SOURCE_FILES: Record<DeviceLifecycleContactWarningNativeActionPlatform, string> = {
  android: "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
  ios: "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
  desktop: "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
};

const PLATFORM_TELEMETRY_HARNESS_SOURCE_FILES: Record<DeviceLifecycleContactWarningNativeActionPlatform, string> = {
  android: "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
  ios: "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
  desktop: "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
};

const PLATFORM_TELEMETRY_INTERFACES: Record<DeviceLifecycleContactWarningNativeActionPlatform, string> = {
  android: "AndroidContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness",
  ios: "IosContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness",
  desktop: "DesktopContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness",
};

const PLATFORM_BINDINGS: Readonly<Record<
  DeviceLifecycleContactWarningNativeActionPlatform,
  DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionBindings
>> = {
  android: {
    failureRollbackHarnessSourceFile: PLATFORM_FAILURE_HARNESS_SOURCE_FILES.android,
    telemetryRedactionHarnessSourceFile: PLATFORM_TELEMETRY_HARNESS_SOURCE_FILES.android,
    sharedTelemetryRedactionHarnessRef:
      "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
    failureRollbackHarnessRef: PLATFORM_FAILURE_HARNESS_SOURCE_FILES.android,
    payloadTelemetryInterface: PLATFORM_TELEMETRY_INTERFACES.android,
    telemetryContractRef: "docs/PROTOCOL.md#contact-lifecycle-warnings",
  },
  ios: {
    failureRollbackHarnessSourceFile: PLATFORM_FAILURE_HARNESS_SOURCE_FILES.ios,
    telemetryRedactionHarnessSourceFile: PLATFORM_TELEMETRY_HARNESS_SOURCE_FILES.ios,
    sharedTelemetryRedactionHarnessRef:
      "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
    failureRollbackHarnessRef: PLATFORM_FAILURE_HARNESS_SOURCE_FILES.ios,
    payloadTelemetryInterface: PLATFORM_TELEMETRY_INTERFACES.ios,
    telemetryContractRef: "docs/PROTOCOL.md#contact-lifecycle-warnings",
  },
  desktop: {
    failureRollbackHarnessSourceFile: PLATFORM_FAILURE_HARNESS_SOURCE_FILES.desktop,
    telemetryRedactionHarnessSourceFile: PLATFORM_TELEMETRY_HARNESS_SOURCE_FILES.desktop,
    sharedTelemetryRedactionHarnessRef:
      "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
    failureRollbackHarnessRef: PLATFORM_FAILURE_HARNESS_SOURCE_FILES.desktop,
    payloadTelemetryInterface: PLATFORM_TELEMETRY_INTERFACES.desktop,
    telemetryContractRef: "docs/PROTOCOL.md#contact-lifecycle-warnings",
  },
};

const REFERENCE_FAILURE_HARNESSES =
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessReferenceDeclarations();

function issue(
  component: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionComponent,
  status: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionIssueStatus,
  detail: string,
  extras: Partial<Omit<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionIssue, "component" | "status" | "detail">> = {},
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionIssue {
  return { component, status, detail, ...extras };
}

function isNativePlatform(value: string): value is DeviceLifecycleContactWarningNativeActionPlatform {
  return DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS.includes(
    value as DeviceLifecycleContactWarningNativeActionPlatform,
  );
}

function expectedFailureHarness(
  platform: DeviceLifecycleContactWarningNativeActionPlatform,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessDeclaration {
  const declaration = REFERENCE_FAILURE_HARNESSES.find((candidate) => candidate.platform === platform);
  if (!declaration) {
    throw new Error(`missing contact-warning diagnostic sink platform adapter payload failure harness: ${platform}`);
  }
  return declaration;
}

function cloneTelemetryCase(
  telemetry: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionCase,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionCase {
  return {
    ...telemetry,
    safeFields: [...telemetry.safeFields],
    redactedFields: [...telemetry.redactedFields],
    sensitiveFieldsAbsent: [...telemetry.sensitiveFieldsAbsent],
  };
}

function platformDeclaration(
  platform: DeviceLifecycleContactWarningNativeActionPlatform,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessDeclaration {
  return {
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS_KIND,
    platform,
    harnessName:
      `phantom-${platform}-contact-warning-native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness`,
    harnessMarker: "native_contact_warning_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness",
    dependsOnFailureRollbackHarness:
      DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FAILURE_ROLLBACK_HARNESS_KIND,
    actionFixtureRef: DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF,
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    bridgeTransport: "local_in_process_native_bridge",
    failureRollbackHarness: expectedFailureHarness(platform),
    telemetryCases: REQUIRED_TELEMETRY_CASES.map(cloneTelemetryCase),
    forbiddenTelemetryActions: FORBIDDEN_TELEMETRY_ACTIONS,
    forbiddenTelemetryFields: REDACTED_TELEMETRY_FIELDS,
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: PLATFORM_BINDINGS[platform],
    guards: {
      failureRollbackHarnessRequired: true,
      telemetryCasesMirrorFailureCases: true,
      idempotencyKeysRedacted: true,
      payloadHashesLocalOnly: true,
      deterministicEventsOnly: true,
      boundedPayloads: true,
      localInProcessOnly: true,
      redactionRequired: true,
      noExport: true,
      noPlatformOutput: true,
      noOsTelemetry: true,
      noNetworkRequests: true,
      noProductionMutation: true,
      noPersistentStorageWrites: true,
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

export function createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessReferenceDeclarations():
  DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessDeclaration[] {
  return DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS.map(platformDeclaration);
}

export function createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionFixtureSet():
  DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS_FIXTURE_KIND,
    required_dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_failure_rollback_harness_ready",
    required_platforms: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS,
    required_failure_cases: REQUIRED_FAILURE_CASES,
    required_telemetry_cases: REQUIRED_TELEMETRY_CASES.map(cloneTelemetryCase),
    forbidden_telemetry_actions: FORBIDDEN_TELEMETRY_ACTIONS,
    forbidden_telemetry_fields: REDACTED_TELEMETRY_FIELDS,
    required_source_files: REQUIRED_SOURCE_FILES,
    required_telemetry_source_markers: REQUIRED_TELEMETRY_SOURCE_MARKERS,
    forbidden_telemetry_source_markers: FORBIDDEN_TELEMETRY_SOURCE_MARKERS,
    forbidden_public_server_markers: FORBIDDEN_PUBLIC_SERVER_MARKERS,
    required_protocol_markers: REQUIRED_PROTOCOL_MARKERS,
    required_security_model_markers: REQUIRED_SECURITY_MODEL_MARKERS,
    negative_fixture_cases: [
      {
        name: "payload-failure-rollback-harness-not-ready",
        expected_issue_statuses: ["native_diagnostic_sink_platform_adapter_payload_failure_rollback_harness_not_ready"],
      },
      {
        name: "missing-desktop-telemetry-redaction-harness",
        expected_issue_statuses: ["platform_missing"],
      },
      {
        name: "android-telemetry-order-drift",
        expected_issue_statuses: ["telemetry_case_order_mismatch"],
      },
      {
        name: "ios-sensitive-field-allowed",
        expected_issue_statuses: ["telemetry_sensitive_field_present"],
      },
      {
        name: "desktop-export-on-telemetry",
        expected_issue_statuses: ["telemetry_export_present", "telemetry_case_policy_mismatch"],
      },
      {
        name: "android-os-telemetry-on-telemetry",
        expected_issue_statuses: ["telemetry_os_telemetry_present", "telemetry_case_policy_mismatch"],
      },
      {
        name: "ios-failure-payload-redaction-missing",
        expected_issue_statuses: ["telemetry_redaction_missing"],
      },
      {
        name: "missing-telemetry-source-marker",
        expected_issue_statuses: ["telemetry_source_marker_missing"],
      },
      {
        name: "forbidden-telemetry-source-os-handle",
        expected_issue_statuses: ["telemetry_source_forbidden_marker"],
      },
      {
        name: "public-server-marker-forbidden",
        expected_issue_statuses: ["public_server_marker_forbidden"],
      },
    ],
  };
}

function evaluateDependency(
  input: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionInput,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionIssue[],
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionEvaluation["dependency_status"] {
  const dependency = input.native_diagnostic_sink_platform_adapter_payload_failure_rollback_harness_evaluation;
  if (!dependency) {
    issues.push(issue(
      "native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness",
      "native_diagnostic_sink_platform_adapter_payload_failure_rollback_harness_missing",
      "contact-warning diagnostic sink platform adapter payload telemetry/redaction requires failure/rollback evaluation",
    ));
    return "missing";
  }
  if (dependency.status !== "native_contact_warning_diagnostic_sink_platform_adapter_payload_failure_rollback_harness_ready") {
    issues.push(issue(
      "native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness",
      "native_diagnostic_sink_platform_adapter_payload_failure_rollback_harness_not_ready",
      "contact-warning diagnostic sink platform adapter payload failure/rollback must be ready before telemetry/redaction",
    ));
    return "not_ready";
  }
  return "native_contact_warning_diagnostic_sink_platform_adapter_payload_failure_rollback_harness_ready";
}

function telemetryCasePolicyIssues(
  telemetry: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionCase,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionIssueStatus[] {
  const statuses = new Set<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionIssueStatus>();
  if (
    telemetry.localOnly !== true ||
    telemetry.deterministicEvent !== true ||
    telemetry.boundedPayload !== true ||
    telemetry.idempotencyKeyHandling !== "redacted_local_hash_ref_only" ||
    telemetry.payloadHashHandling !== "local_stable_hash_only" ||
    telemetry.diagnosticEnvelopeHandling !== "metadata_only_no_payload_export"
  ) {
    statuses.add("telemetry_case_policy_mismatch");
  }
  if (telemetry.redactionRequired !== true) {
    statuses.add("telemetry_redaction_missing");
  }
  if (telemetry.noExport !== true) {
    statuses.add("telemetry_export_present");
  }
  if (telemetry.noPlatformOutput !== true) {
    statuses.add("telemetry_platform_output_present");
  }
  if (telemetry.noOsTelemetry !== true) {
    statuses.add("telemetry_os_telemetry_present");
  }
  if (telemetry.noNetworkRequests !== true) {
    statuses.add("telemetry_network_present");
  }
  if (telemetry.noProductionMutation !== true || telemetry.noPersistentStorageWrites !== true) {
    statuses.add("telemetry_mutation_present");
  }
  if (telemetry.noServerLifecycleMutation !== true) {
    statuses.add("telemetry_server_lifecycle_mutation_present");
  }
  if (telemetry.noSilentTrustUpdate !== true) {
    statuses.add("telemetry_silent_trust_update_present");
  }
  if (telemetry.noIdentifierFields !== true) {
    statuses.add("telemetry_identifier_present");
  }
  if (telemetry.noOsHandleFields !== true) {
    statuses.add("telemetry_os_handle_present");
  }
  if (telemetry.noFailurePayloads !== true) {
    statuses.add("telemetry_failure_payload_present");
  }
  if (telemetry.noSecrets !== true) {
    statuses.add("telemetry_secret_present");
  }
  if (telemetry.noTelegramAuthArtifact !== true) {
    statuses.add("telemetry_telegram_auth_present");
  }
  if (statuses.size > 0) {
    statuses.add("telemetry_case_policy_mismatch");
  }
  return [...statuses];
}

function evaluateTelemetryCases(
  declaration: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessDeclaration,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionIssue[],
) {
  if (declaration.telemetryCases.length !== REQUIRED_TELEMETRY_CASES.length) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness", "telemetry_case_order_mismatch", "contact-warning diagnostic sink platform adapter payload telemetry case length drifted", {
      platform: declaration.platform,
    }));
  }

  for (let index = 0; index < declaration.telemetryCases.length; index += 1) {
    const actual = declaration.telemetryCases[index]!;
    const expectedAtSlot = REQUIRED_TELEMETRY_CASES[index];
    if (expectedAtSlot && actual.caseName !== expectedAtSlot.caseName) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness", "telemetry_case_order_mismatch", "contact-warning diagnostic sink platform adapter payload telemetry case order drifted", {
        platform: declaration.platform,
        scenario: actual.scenario,
        action: actual.action,
      }));
    }
  }

  for (const required of REQUIRED_TELEMETRY_CASES) {
    const declared = declaration.telemetryCases.find((telemetry) => telemetry.caseName === required.caseName);
    if (!declared) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness", "telemetry_case_missing", "contact-warning diagnostic sink platform adapter payload telemetry case is missing", {
        platform: declaration.platform,
        scenario: required.scenario,
        action: required.action,
      }));
      continue;
    }
    if (JSON.stringify(declared) !== JSON.stringify(required)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness", "telemetry_case_mismatch", "contact-warning diagnostic sink platform adapter payload telemetry case drifted", {
        platform: declaration.platform,
        scenario: required.scenario,
        action: required.action,
      }));
    }
    for (const status of telemetryCasePolicyIssues(declared)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness", status, "contact-warning diagnostic sink platform adapter payload telemetry policy is unsafe", {
        platform: declaration.platform,
        scenario: declared.scenario,
        action: declared.action,
      }));
    }
    for (const field of REDACTED_TELEMETRY_FIELDS) {
      if (!declared.redactedFields.includes(field) || !declared.sensitiveFieldsAbsent.includes(field)) {
        issues.push(issue("native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness", "telemetry_redaction_missing", "contact-warning diagnostic sink platform adapter payload telemetry redaction field is missing", {
          platform: declaration.platform,
          scenario: declared.scenario,
          ref: field,
        }));
      }
      if (declared.safeFields.includes(field)) {
        issues.push(issue("native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness", "telemetry_sensitive_field_present", "contact-warning diagnostic sink platform adapter payload telemetry safe fields contain sensitive material", {
          platform: declaration.platform,
          scenario: declared.scenario,
          ref: field,
        }));
      }
    }
  }

  for (const field of REDACTED_TELEMETRY_FIELDS) {
    if (!declaration.forbiddenTelemetryFields.includes(field)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness", "telemetry_redaction_missing", "contact-warning diagnostic sink platform adapter payload telemetry forbidden field is missing", {
        platform: declaration.platform,
        ref: field,
      }));
    }
  }

  for (const action of FORBIDDEN_TELEMETRY_ACTIONS) {
    if (!declaration.forbiddenTelemetryActions.includes(action)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness", "telemetry_redaction_guard_missing", "contact-warning diagnostic sink platform adapter payload telemetry forbidden action is missing", {
        platform: declaration.platform,
        ref: action,
      }));
    }
  }
}

function evaluatePlatformDeclaration(
  declaration: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessDeclaration,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionIssue[],
) {
  const platform = declaration.platform;
  const nativePlatform = isNativePlatform(String(platform))
    ? (String(platform) as DeviceLifecycleContactWarningNativeActionPlatform)
    : null;

  if (declaration.v !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS_VERSION) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness", "telemetry_redaction_harness_version_mismatch", "contact-warning diagnostic sink platform adapter payload telemetry/redaction harness version mismatch", { platform }));
  }
  if (declaration.kind !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS_KIND) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness", "telemetry_redaction_harness_kind_mismatch", "contact-warning diagnostic sink platform adapter payload telemetry/redaction harness kind mismatch", { platform }));
  }
  if (declaration.harnessName !== `phantom-${platform}-contact-warning-native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness`) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness", "telemetry_redaction_harness_name_mismatch", "contact-warning diagnostic sink platform adapter payload telemetry/redaction harness name mismatch", { platform }));
  }
  if (declaration.dependsOnFailureRollbackHarness !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FAILURE_ROLLBACK_HARNESS_KIND) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness", "dependency_mismatch", "contact-warning diagnostic sink platform adapter payload telemetry/redaction must depend on payload failure/rollback", { platform }));
  }
  if (declaration.actionFixtureRef !== DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness", "action_fixture_ref_mismatch", "contact-warning diagnostic sink platform adapter payload telemetry/redaction must reference action fixture", { platform }));
  }
  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness", "network_or_mutation_allowed", "contact-warning diagnostic sink platform adapter payload telemetry/redaction must forbid network access and production mutation", { platform }));
  }
  if (declaration.persistentStorageWrites !== "forbidden") {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness", "persistent_storage_write_allowed", "contact-warning diagnostic sink platform adapter payload telemetry/redaction must forbid persistent storage writes", { platform }));
  }
  if (declaration.bridgeTransport !== "local_in_process_native_bridge") {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness", "invalid_bridge_transport", "contact-warning diagnostic sink platform adapter payload telemetry/redaction must stay local in-process", { platform }));
  }

  if (nativePlatform) {
    if (JSON.stringify(declaration.failureRollbackHarness) !== JSON.stringify(expectedFailureHarness(nativePlatform))) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness", "payload_failure_rollback_harness_mismatch", "contact-warning diagnostic sink platform adapter payload telemetry/redaction must consume canonical failure/rollback harness", { platform }));
    }
    if (JSON.stringify(declaration.bindings) !== JSON.stringify(PLATFORM_BINDINGS[nativePlatform])) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness", "binding_missing", "contact-warning diagnostic sink platform adapter payload telemetry/redaction bindings drifted", { platform }));
    }
  }

  evaluateTelemetryCases(declaration, issues);

  for (const sourceFile of REQUIRED_SOURCE_FILES) {
    if (!declaration.sourceFiles.includes(sourceFile)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness", "source_file_missing", `contact-warning diagnostic sink platform adapter payload telemetry/redaction must reference ${sourceFile}`, {
        platform,
        ref: sourceFile,
      }));
    }
  }

  for (const [guard, value] of Object.entries(declaration.guards)) {
    if (value !== true) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness", "telemetry_redaction_guard_missing", "contact-warning diagnostic sink platform adapter payload telemetry/redaction guard is disabled", {
        platform,
        ref: guard,
      }));
    }
  }
}

function evaluatePlatformDeclarations(
  declarations: readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessDeclaration[],
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionIssue[],
) {
  const seen = new Set<string>();
  for (const declaration of declarations) {
    if (!isNativePlatform(String(declaration.platform))) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness", "unsupported_platform", "contact-warning diagnostic sink platform adapter payload telemetry/redaction uses an unsupported platform", {
        platform: declaration.platform,
      }));
      continue;
    }
    if (seen.has(declaration.platform)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness", "duplicate_platform", "contact-warning diagnostic sink platform adapter payload telemetry/redaction platform is duplicated", {
        platform: declaration.platform,
      }));
    }
    seen.add(declaration.platform);
    evaluatePlatformDeclaration(declaration, issues);
  }

  for (const platform of DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS) {
    if (!seen.has(platform)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness", "platform_missing", "contact-warning diagnostic sink platform adapter payload telemetry/redaction is missing a required platform", {
        platform,
      }));
    }
  }
}

function requireSource(
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionIssue[],
  component: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionComponent,
  source: string | undefined,
): string | null {
  if (!source) {
    issues.push(issue(component, "source_missing", "contact-warning diagnostic sink platform adapter payload telemetry/redaction source snapshot is missing"));
    return null;
  }
  return source;
}

function evaluateSources(
  sources: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionSourceSnapshot | undefined,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionIssue[],
) {
  const telemetrySources = requireSource(issues, "telemetry-redaction-source", sources?.telemetry_redaction_sources);
  if (telemetrySources) {
    for (const marker of REQUIRED_TELEMETRY_SOURCE_MARKERS) {
      if (!telemetrySources.includes(marker)) {
        issues.push(issue("telemetry-redaction-source", "telemetry_source_marker_missing", "contact-warning diagnostic sink platform adapter payload telemetry/redaction source marker is missing", { ref: marker }));
      }
    }
    for (const marker of FORBIDDEN_TELEMETRY_SOURCE_MARKERS) {
      if (telemetrySources.includes(marker)) {
        issues.push(issue("telemetry-redaction-source", "telemetry_source_forbidden_marker", "contact-warning diagnostic sink platform adapter payload telemetry/redaction source contains forbidden marker", { ref: marker }));
      }
    }
  }

  const serverSource = requireSource(issues, "current-public-server", sources?.current_public_server_source);
  if (serverSource) {
    for (const marker of FORBIDDEN_PUBLIC_SERVER_MARKERS) {
      if (serverSource.includes(marker)) {
        issues.push(issue("current-public-server", "public_server_marker_forbidden", "contact-warning diagnostic sink platform adapter payload telemetry/redaction must remain unmounted", { ref: marker }));
      }
    }
  }

  const protocolSource = requireSource(issues, "protocol-document", sources?.protocol_document_source);
  if (protocolSource) {
    for (const marker of REQUIRED_PROTOCOL_MARKERS) {
      if (!protocolSource.includes(marker)) {
        issues.push(issue("protocol-document", "protocol_marker_missing", "contact-warning diagnostic sink platform adapter payload telemetry/redaction protocol marker is missing", { ref: marker }));
      }
    }
  }

  const securitySource = requireSource(issues, "security-model", sources?.security_model_source);
  if (securitySource) {
    for (const marker of REQUIRED_SECURITY_MODEL_MARKERS) {
      if (!securitySource.includes(marker)) {
        issues.push(issue("security-model", "security_model_marker_missing", "contact-warning diagnostic sink platform adapter payload telemetry/redaction security marker is missing", { ref: marker }));
      }
    }
  }

  const verifySource = requireSource(issues, "verify-script", sources?.verify_script_source);
  if (verifySource && !verifySource.includes('["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness"]')) {
    issues.push(issue("verify-script", "verify_preflight_missing", "full verify must run contact-warning diagnostic sink platform adapter payload telemetry/redaction preflight"));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources?.ci_workflow_source);
  if (ciSource) {
    if (!ciSource.includes("Run contact-warning native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness preflight")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must expose contact-warning diagnostic sink platform adapter payload telemetry/redaction as a named preflight"));
    }
    if (!ciSource.includes("npm run check:contact-warning-native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must run contact-warning diagnostic sink platform adapter payload telemetry/redaction preflight"));
    }
  }

  const deploySource = requireSource(issues, "deploy-script", sources?.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must expose contact-warning diagnostic sink platform adapter payload telemetry/redaction override"));
    }
    if (!deploySource.includes("npm run check:contact-warning-native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must run contact-warning diagnostic sink platform adapter payload telemetry/redaction preflight"));
    }
  }
}

export function evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness(
  input: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionInput,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionEvaluation {
  const issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionIssue[] = [];
  const dependencyStatus = evaluateDependency(input, issues);

  evaluatePlatformDeclarations(input.telemetryRedactionHarnesses, issues);
  evaluateSources(input.sources, issues);

  if (issues.length === 0) {
    return {
      status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness_ready",
      dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_failure_rollback_harness_ready",
      issues: [],
    };
  }

  return {
    status: "not_ready",
    dependency_status: dependencyStatus,
    issues,
  };
}
