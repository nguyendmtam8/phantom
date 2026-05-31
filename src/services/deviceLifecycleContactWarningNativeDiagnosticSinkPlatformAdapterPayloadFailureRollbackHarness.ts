import {
  DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF,
  DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS,
  type DeviceLifecycleContactWarningNativeActionKey,
  type DeviceLifecycleContactWarningNativeActionPlatform,
} from "./deviceLifecycleContactWarningNativeActionHarness.js";
import {
  DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS_KIND,
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyFixtureSet,
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessReferenceDeclarations,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyCase,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyEvaluation,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessDeclaration,
} from "./deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.js";
import {
  type DeviceLifecycleContactWarningNativeUiScenario,
} from "./deviceLifecycleContactWarningNativeUiStateContract.js";

export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FAILURE_ROLLBACK_HARNESS_VERSION = 1;
export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FAILURE_ROLLBACK_HARNESS_KIND =
  "device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness";
export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FAILURE_ROLLBACK_HARNESS_FIXTURE_KIND =
  "device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness-fixtures";

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackCase {
  caseName: string;
  stepIndex: number;
  scenario: DeviceLifecycleContactWarningNativeUiScenario | string;
  action: DeviceLifecycleContactWarningNativeActionKey | string;
  sourceReplayCaseName: string;
  sourcePayloadTraceStepIndex: number;
  adapterEventName: string;
  scenarioEventName: string;
  requestPayloadKind: string;
  responsePayloadKind: string;
  expectedIdempotencyKey: string;
  failureTrigger: "malformed_duplicate_payload_or_drop_handler_failure" | string;
  expectedLocalState: "duplicate_payload_rejected_and_drop_state_preserved" | string;
  rollbackTargetState: "redacted_payload_dropped_without_export" | string;
  retryPolicy: "reload_payload_fixture_then_retry_local_drop" | string;
  localOnly: boolean;
  dropWithoutExport: boolean;
  rollbackRequired: boolean;
  rollbackIdempotent: boolean;
  malformedPayloadRejected: boolean;
  failedDuplicateRollback: boolean;
  noExportOnFailure: boolean;
  noPlatformOutputOnFailure: boolean;
  noOsTelemetryOnFailure: boolean;
  noNetworkOnFailure: boolean;
  noProductionMutationOnFailure: boolean;
  noPersistentStorageWritesOnFailure: boolean;
  noServerLifecycleMutationOnFailure: boolean;
  noSilentTrustUpdateOnFailure: boolean;
  noIdentifierFieldsOnFailure: boolean;
  noFailurePayloadsOnFailure: boolean;
  noSecretsOnFailure: boolean;
  noOsHandleFieldsOnFailure: boolean;
  sensitiveFieldsAbsent: readonly string[];
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackBindings {
  replayHarnessSourceFile: string;
  failureRollbackHarnessSourceFile: string;
  sharedFailureRollbackHarnessRef: string;
  replayHarnessRef: string;
  payloadFailureInterface: string;
  rollbackContractRef: string;
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackGuards {
  replayIdempotencyHarnessRequired: boolean;
  failureCasesMirrorReplayCases: boolean;
  idempotencyKeysPinned: boolean;
  rollbackTargetsPinned: boolean;
  localInProcessOnly: boolean;
  dropWithoutExportOnly: boolean;
  malformedPayloadRejected: boolean;
  failedDuplicateRollback: boolean;
  rollbackRequired: boolean;
  rollbackIdempotent: boolean;
  noExportOnFailure: boolean;
  noPlatformOutputOnFailure: boolean;
  noOsTelemetryOnFailure: boolean;
  noNetworkRequests: boolean;
  noProductionMutation: boolean;
  noPersistentStorageWrites: boolean;
  noServerLifecycleMutation: boolean;
  noSilentTrustUpdate: boolean;
  noIdentifiers: boolean;
  noFailurePayloads: boolean;
  noSecrets: boolean;
  noOsTelemetryHandles: boolean;
  noBackgroundUpload: boolean;
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessDeclaration {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FAILURE_ROLLBACK_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FAILURE_ROLLBACK_HARNESS_KIND | string;
  platform: DeviceLifecycleContactWarningNativeActionPlatform | string;
  harnessName: string;
  harnessMarker: "native_contact_warning_diagnostic_sink_platform_adapter_payload_failure_rollback_harness" | string;
  dependsOnReplayIdempotencyHarness:
    typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS_KIND | string;
  actionFixtureRef: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF | string;
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  persistentStorageWrites: "forbidden" | "allowed";
  replayHarness: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessDeclaration;
  failureCases: readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackCase[];
  forbiddenFailureActions: readonly string[];
  sourceFiles: readonly string[];
  bindings: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackBindings;
  guards: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackGuards;
}

export type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackIssueStatus =
  | "native_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness_missing"
  | "native_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness_not_ready"
  | "failure_rollback_harness_version_mismatch"
  | "failure_rollback_harness_kind_mismatch"
  | "failure_rollback_harness_name_mismatch"
  | "dependency_mismatch"
  | "action_fixture_ref_mismatch"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "network_or_mutation_allowed"
  | "persistent_storage_write_allowed"
  | "payload_replay_harness_mismatch"
  | "failure_case_missing"
  | "failure_case_order_mismatch"
  | "failure_case_mismatch"
  | "idempotency_key_mismatch"
  | "rollback_target_mismatch"
  | "failure_policy_mismatch"
  | "failure_malformed_payload_accepted"
  | "failure_export_present"
  | "failure_platform_output_present"
  | "failure_os_telemetry_present"
  | "failure_network_present"
  | "failure_mutation_present"
  | "failure_server_lifecycle_mutation_present"
  | "failure_silent_trust_update_present"
  | "failure_identifier_present"
  | "failure_payload_present"
  | "failure_secret_present"
  | "failure_os_handle_present"
  | "forbidden_failure_action_missing"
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

export type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackComponent =
  | "native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness"
  | "native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness"
  | "failure-rollback-source"
  | "current-public-server"
  | "protocol-document"
  | "security-model"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackIssue {
  component: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackComponent;
  status: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackIssueStatus;
  detail: string;
  platform?: DeviceLifecycleContactWarningNativeActionPlatform | string;
  scenario?: DeviceLifecycleContactWarningNativeUiScenario | string;
  action?: DeviceLifecycleContactWarningNativeActionKey | string;
  ref?: string;
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackSourceSnapshot {
  failure_rollback_sources?: string;
  current_public_server_source?: string;
  protocol_document_source?: string;
  security_model_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackInput {
  failureRollbackHarnesses:
    readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessDeclaration[];
  sources?: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackSourceSnapshot;
  native_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness_evaluation?:
    DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyEvaluation;
}

export type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackEvaluation =
  | {
      status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_failure_rollback_harness_ready";
      dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness_ready";
      issues: [];
    }
  | {
      status: "not_ready";
      dependency_status:
        "missing" | "not_ready" | "native_contact_warning_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness_ready";
      issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackIssue[];
    };

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackNegativeCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackIssueStatus[];
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackFixtureSet {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FAILURE_ROLLBACK_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FAILURE_ROLLBACK_HARNESS_FIXTURE_KIND;
  required_dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness_ready";
  required_platforms: readonly DeviceLifecycleContactWarningNativeActionPlatform[];
  required_replay_cases: readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyCase[];
  required_failure_cases: readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackCase[];
  forbidden_failure_actions: readonly string[];
  denied_failure_fields: readonly string[];
  required_source_files: readonly string[];
  required_failure_source_markers: readonly string[];
  forbidden_failure_source_markers: readonly string[];
  forbidden_public_server_markers: readonly string[];
  required_protocol_markers: readonly string[];
  required_security_model_markers: readonly string[];
  negative_fixture_cases: readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackNegativeCase[];
}

const REPLAY_FIXTURE_SET =
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyFixtureSet();
const REQUIRED_REPLAY_CASES = REPLAY_FIXTURE_SET.required_replay_cases;

const DENIED_FAILURE_FIELDS = [
  ...REPLAY_FIXTURE_SET.denied_replay_fields,
  "failure_network_request",
  "failure_mutation_request",
  "failure_server_lifecycle_mutation",
  "failure_silent_trust_update",
  "failure_export_handle",
  "failure_os_telemetry_handle",
  "failure_payload",
  "raw_failure_payload",
] as const;

function failureCaseFromReplayCase(
  source: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyCase,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackCase {
  return {
    caseName: `malformed_or_failed_${source.caseName}`,
    stepIndex: source.stepIndex,
    scenario: source.scenario,
    action: source.action,
    sourceReplayCaseName: source.caseName,
    sourcePayloadTraceStepIndex: source.sourcePayloadTraceStepIndex,
    adapterEventName: source.adapterEventName,
    scenarioEventName: source.scenarioEventName,
    requestPayloadKind: source.requestPayloadKind,
    responsePayloadKind: source.responsePayloadKind,
    expectedIdempotencyKey: source.expectedIdempotencyKey,
    failureTrigger: "malformed_duplicate_payload_or_drop_handler_failure",
    expectedLocalState: "duplicate_payload_rejected_and_drop_state_preserved",
    rollbackTargetState: "redacted_payload_dropped_without_export",
    retryPolicy: "reload_payload_fixture_then_retry_local_drop",
    localOnly: true,
    dropWithoutExport: true,
    rollbackRequired: true,
    rollbackIdempotent: true,
    malformedPayloadRejected: true,
    failedDuplicateRollback: true,
    noExportOnFailure: true,
    noPlatformOutputOnFailure: true,
    noOsTelemetryOnFailure: true,
    noNetworkOnFailure: true,
    noProductionMutationOnFailure: true,
    noPersistentStorageWritesOnFailure: true,
    noServerLifecycleMutationOnFailure: true,
    noSilentTrustUpdateOnFailure: true,
    noIdentifierFieldsOnFailure: true,
    noFailurePayloadsOnFailure: true,
    noSecretsOnFailure: true,
    noOsHandleFieldsOnFailure: true,
    sensitiveFieldsAbsent: DENIED_FAILURE_FIELDS,
  };
}

const REQUIRED_FAILURE_CASES = REQUIRED_REPLAY_CASES.map(failureCaseFromReplayCase) as
  readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackCase[];

const FORBIDDEN_FAILURE_ACTIONS = [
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
  "failure_payload_export",
  "secret_export",
  "os_handle_export",
  "payload_export",
  "retry_export",
  "partial_payload_commit",
] as const;

const REQUIRED_SOURCE_FILES = [
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
] as const;

const REQUIRED_FAILURE_SOURCE_MARKERS = [
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_failure_rollback_harness",
  "CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FAILURE_ROLLBACK_HARNESS",
  "typed_contact_warning_diagnostic_sink_platform_adapter_payload_failure_rollback_harness",
  "diagnostic_sink_platform_adapter_payload_failure_cases",
  "payload_replay_idempotency_harness_required",
  "idempotency_key",
  "malformed_payload_rejected",
  "failed_duplicate_rollback",
  "rollback_required",
  "rollback_idempotent",
  "drop_without_export",
  "no_export_on_failure",
  "no_platform_output_on_failure",
  "no_os_telemetry_on_failure",
  "no_identifier_fields",
  "no_os_handle_fields",
  "no_mutation_on_failure",
  "no_server_lifecycle_mutation_on_failure",
  "no_silent_trust_update_on_failure",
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
  "accountId:",
  "deviceId:",
  "userId:",
  "sessionId:",
  "ipAddress:",
  "userAgent:",
  "identityPublicKey:",
  "devicePublicKey:",
  "signingPublicKey:",
  "privateKey:",
  "signingPrivateKey:",
  "telegramInitData:",
  "failurePayload:",
  "osTelemetryHandle:",
  "crashReportHandle:",
  "fileHandle:",
  "clipboardHandle:",
  "debugHandle:",
  "networkRequest:",
  "mutationRequest:",
  "serverMutation:",
  "silentTrustUpdate:",
] as const;

const FORBIDDEN_PUBLIC_SERVER_MARKERS = [
  "deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness",
  "contact-warning-native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness",
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_failure_rollback_harness",
] as const;

const REQUIRED_PROTOCOL_MARKERS = [
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_failure_rollback_harness",
  "typed native contact-warning diagnostic sink platform adapter payload failure/rollback harness",
  "checked diagnostic sink platform adapter payload replay/idempotency harness",
  "idempotency key",
  "malformed payload rejected",
  "failed duplicate rollback",
  "rollback required",
  "rollback idempotent",
  "drop-without-export",
  "no export on failure",
  "no platform output on failure",
  "no OS telemetry on failure",
  "no identifier fields",
  "no OS telemetry handles",
  "no mutation on failure",
  "no server lifecycle mutation on failure",
  "no silent trust update on failure",
] as const;

const REQUIRED_SECURITY_MODEL_MARKERS = [
  "Native contact-warning diagnostic sink platform adapter payload failure/rollback harnesses",
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_failure_rollback_harness",
  "checked diagnostic sink platform adapter payload replay/idempotency harness",
  "idempotency key",
  "malformed payload rejected",
  "failed duplicate rollback",
  "rollback required",
  "rollback idempotent",
  "drop-without-export",
  "no export on failure",
  "no OS telemetry on failure",
  "no server lifecycle mutation",
  "no silent trust update",
] as const;

const PLATFORM_REPLAY_HARNESS_SOURCE_FILES: Record<DeviceLifecycleContactWarningNativeActionPlatform, string> = {
  android: "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
  ios: "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
  desktop: "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
};

const PLATFORM_FAILURE_HARNESS_SOURCE_FILES: Record<DeviceLifecycleContactWarningNativeActionPlatform, string> = {
  android: "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
  ios: "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
  desktop: "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
};

const PLATFORM_FAILURE_INTERFACES: Record<DeviceLifecycleContactWarningNativeActionPlatform, string> = {
  android: "AndroidContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness",
  ios: "IosContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness",
  desktop: "DesktopContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness",
};

const PLATFORM_BINDINGS: Readonly<Record<
  DeviceLifecycleContactWarningNativeActionPlatform,
  DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackBindings
>> = {
  android: {
    replayHarnessSourceFile: PLATFORM_REPLAY_HARNESS_SOURCE_FILES.android,
    failureRollbackHarnessSourceFile: PLATFORM_FAILURE_HARNESS_SOURCE_FILES.android,
    sharedFailureRollbackHarnessRef:
      "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
    replayHarnessRef: PLATFORM_REPLAY_HARNESS_SOURCE_FILES.android,
    payloadFailureInterface: PLATFORM_FAILURE_INTERFACES.android,
    rollbackContractRef: "docs/PROTOCOL.md#contact-lifecycle-warnings",
  },
  ios: {
    replayHarnessSourceFile: PLATFORM_REPLAY_HARNESS_SOURCE_FILES.ios,
    failureRollbackHarnessSourceFile: PLATFORM_FAILURE_HARNESS_SOURCE_FILES.ios,
    sharedFailureRollbackHarnessRef:
      "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
    replayHarnessRef: PLATFORM_REPLAY_HARNESS_SOURCE_FILES.ios,
    payloadFailureInterface: PLATFORM_FAILURE_INTERFACES.ios,
    rollbackContractRef: "docs/PROTOCOL.md#contact-lifecycle-warnings",
  },
  desktop: {
    replayHarnessSourceFile: PLATFORM_REPLAY_HARNESS_SOURCE_FILES.desktop,
    failureRollbackHarnessSourceFile: PLATFORM_FAILURE_HARNESS_SOURCE_FILES.desktop,
    sharedFailureRollbackHarnessRef:
      "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
    replayHarnessRef: PLATFORM_REPLAY_HARNESS_SOURCE_FILES.desktop,
    payloadFailureInterface: PLATFORM_FAILURE_INTERFACES.desktop,
    rollbackContractRef: "docs/PROTOCOL.md#contact-lifecycle-warnings",
  },
};

const REFERENCE_REPLAY_HARNESSES =
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessReferenceDeclarations();

function issue(
  component: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackComponent,
  status: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackIssueStatus,
  detail: string,
  extras: Partial<Omit<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackIssue, "component" | "status" | "detail">> = {},
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackIssue {
  return { component, status, detail, ...extras };
}

function isNativePlatform(value: string): value is DeviceLifecycleContactWarningNativeActionPlatform {
  return DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS.includes(
    value as DeviceLifecycleContactWarningNativeActionPlatform,
  );
}

function expectedReplayHarness(
  platform: DeviceLifecycleContactWarningNativeActionPlatform,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessDeclaration {
  const declaration = REFERENCE_REPLAY_HARNESSES.find((candidate) => candidate.platform === platform);
  if (!declaration) {
    throw new Error(`missing contact-warning diagnostic sink platform adapter payload replay harness: ${platform}`);
  }
  return declaration;
}

function cloneFailureCase(
  failure: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackCase,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackCase {
  return {
    ...failure,
    sensitiveFieldsAbsent: [...failure.sensitiveFieldsAbsent],
  };
}

function platformDeclaration(
  platform: DeviceLifecycleContactWarningNativeActionPlatform,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessDeclaration {
  return {
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FAILURE_ROLLBACK_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FAILURE_ROLLBACK_HARNESS_KIND,
    platform,
    harnessName:
      `phantom-${platform}-contact-warning-native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness`,
    harnessMarker: "native_contact_warning_diagnostic_sink_platform_adapter_payload_failure_rollback_harness",
    dependsOnReplayIdempotencyHarness:
      DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS_KIND,
    actionFixtureRef: DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF,
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    replayHarness: expectedReplayHarness(platform),
    failureCases: REQUIRED_FAILURE_CASES.map(cloneFailureCase),
    forbiddenFailureActions: FORBIDDEN_FAILURE_ACTIONS,
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: PLATFORM_BINDINGS[platform],
    guards: {
      replayIdempotencyHarnessRequired: true,
      failureCasesMirrorReplayCases: true,
      idempotencyKeysPinned: true,
      rollbackTargetsPinned: true,
      localInProcessOnly: true,
      dropWithoutExportOnly: true,
      malformedPayloadRejected: true,
      failedDuplicateRollback: true,
      rollbackRequired: true,
      rollbackIdempotent: true,
      noExportOnFailure: true,
      noPlatformOutputOnFailure: true,
      noOsTelemetryOnFailure: true,
      noNetworkRequests: true,
      noProductionMutation: true,
      noPersistentStorageWrites: true,
      noServerLifecycleMutation: true,
      noSilentTrustUpdate: true,
      noIdentifiers: true,
      noFailurePayloads: true,
      noSecrets: true,
      noOsTelemetryHandles: true,
      noBackgroundUpload: true,
    },
  };
}

export function createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessReferenceDeclarations():
  DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessDeclaration[] {
  return DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS.map(platformDeclaration);
}

export function createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackFixtureSet():
  DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FAILURE_ROLLBACK_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FAILURE_ROLLBACK_HARNESS_FIXTURE_KIND,
    required_dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness_ready",
    required_platforms: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS,
    required_replay_cases: REQUIRED_REPLAY_CASES,
    required_failure_cases: REQUIRED_FAILURE_CASES.map(cloneFailureCase),
    forbidden_failure_actions: FORBIDDEN_FAILURE_ACTIONS,
    denied_failure_fields: DENIED_FAILURE_FIELDS,
    required_source_files: REQUIRED_SOURCE_FILES,
    required_failure_source_markers: REQUIRED_FAILURE_SOURCE_MARKERS,
    forbidden_failure_source_markers: FORBIDDEN_FAILURE_SOURCE_MARKERS,
    forbidden_public_server_markers: FORBIDDEN_PUBLIC_SERVER_MARKERS,
    required_protocol_markers: REQUIRED_PROTOCOL_MARKERS,
    required_security_model_markers: REQUIRED_SECURITY_MODEL_MARKERS,
    negative_fixture_cases: [
      {
        name: "payload-replay-harness-not-ready",
        expected_issue_statuses: ["native_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness_not_ready"],
      },
      {
        name: "missing-desktop-failure-rollback-harness",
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
        name: "desktop-export-on-failure",
        expected_issue_statuses: ["failure_export_present", "failure_policy_mismatch"],
      },
      {
        name: "android-os-telemetry-on-failure",
        expected_issue_statuses: ["failure_os_telemetry_present", "failure_policy_mismatch"],
      },
      {
        name: "ios-identifier-on-failure",
        expected_issue_statuses: ["failure_identifier_present", "failure_policy_mismatch"],
      },
      {
        name: "missing-failure-source-marker",
        expected_issue_statuses: ["failure_source_marker_missing"],
      },
      {
        name: "forbidden-failure-source-os-handle",
        expected_issue_statuses: ["failure_source_forbidden_marker"],
      },
      {
        name: "public-server-marker-forbidden",
        expected_issue_statuses: ["public_server_marker_forbidden"],
      },
    ],
  };
}

function evaluateDependency(
  input: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackInput,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackIssue[],
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackEvaluation["dependency_status"] {
  const dependency = input.native_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness_evaluation;
  if (!dependency) {
    issues.push(issue(
      "native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness",
      "native_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness_missing",
      "contact-warning diagnostic sink platform adapter payload failure/rollback requires replay/idempotency evaluation",
    ));
    return "missing";
  }
  if (dependency.status !== "native_contact_warning_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness_ready") {
    issues.push(issue(
      "native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness",
      "native_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness_not_ready",
      "contact-warning diagnostic sink platform adapter payload replay/idempotency must be ready before failure/rollback",
    ));
    return "not_ready";
  }
  return "native_contact_warning_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness_ready";
}

function failureCasePolicyIssues(
  failure: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackCase,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackIssueStatus[] {
  const statuses = new Set<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackIssueStatus>();
  if (
    failure.localOnly !== true ||
    failure.dropWithoutExport !== true ||
    failure.rollbackRequired !== true ||
    failure.rollbackIdempotent !== true ||
    failure.failedDuplicateRollback !== true
  ) {
    statuses.add("failure_policy_mismatch");
  }
  if (failure.malformedPayloadRejected !== true) {
    statuses.add("failure_malformed_payload_accepted");
  }
  if (failure.noExportOnFailure !== true) {
    statuses.add("failure_export_present");
  }
  if (failure.noPlatformOutputOnFailure !== true) {
    statuses.add("failure_platform_output_present");
  }
  if (failure.noOsTelemetryOnFailure !== true) {
    statuses.add("failure_os_telemetry_present");
  }
  if (failure.noNetworkOnFailure !== true) {
    statuses.add("failure_network_present");
  }
  if (failure.noProductionMutationOnFailure !== true || failure.noPersistentStorageWritesOnFailure !== true) {
    statuses.add("failure_mutation_present");
  }
  if (failure.noServerLifecycleMutationOnFailure !== true) {
    statuses.add("failure_server_lifecycle_mutation_present");
  }
  if (failure.noSilentTrustUpdateOnFailure !== true) {
    statuses.add("failure_silent_trust_update_present");
  }
  if (failure.noIdentifierFieldsOnFailure !== true) {
    statuses.add("failure_identifier_present");
  }
  if (failure.noFailurePayloadsOnFailure !== true) {
    statuses.add("failure_payload_present");
  }
  if (failure.noSecretsOnFailure !== true) {
    statuses.add("failure_secret_present");
  }
  if (failure.noOsHandleFieldsOnFailure !== true) {
    statuses.add("failure_os_handle_present");
  }
  if (statuses.size > 0) {
    statuses.add("failure_policy_mismatch");
  }
  return [...statuses];
}

function evaluateFailureCases(
  declaration: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessDeclaration,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackIssue[],
) {
  if (declaration.failureCases.length !== REQUIRED_FAILURE_CASES.length) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness", "failure_case_order_mismatch", "contact-warning diagnostic sink platform adapter payload failure case length drifted", {
      platform: declaration.platform,
    }));
  }

  for (let index = 0; index < declaration.failureCases.length; index += 1) {
    const actual = declaration.failureCases[index]!;
    const expectedAtSlot = REQUIRED_FAILURE_CASES[index];
    if (expectedAtSlot && actual.caseName !== expectedAtSlot.caseName) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness", "failure_case_order_mismatch", "contact-warning diagnostic sink platform adapter payload failure case order drifted", {
        platform: declaration.platform,
        scenario: actual.scenario,
        action: actual.action,
      }));
    }
  }

  for (const required of REQUIRED_FAILURE_CASES) {
    const declared = declaration.failureCases.find((failure) => failure.caseName === required.caseName);
    if (!declared) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness", "failure_case_missing", "contact-warning diagnostic sink platform adapter payload failure case is missing", {
        platform: declaration.platform,
        scenario: required.scenario,
        action: required.action,
      }));
      continue;
    }
    if (JSON.stringify(declared) !== JSON.stringify(required)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness", "failure_case_mismatch", "contact-warning diagnostic sink platform adapter payload failure case drifted", {
        platform: declaration.platform,
        scenario: required.scenario,
        action: required.action,
      }));
    }
    if (declared.expectedIdempotencyKey !== required.expectedIdempotencyKey) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness", "idempotency_key_mismatch", "contact-warning diagnostic sink platform adapter payload failure idempotency key drifted", {
        platform: declaration.platform,
        scenario: required.scenario,
      }));
    }
    if (declared.rollbackTargetState !== required.rollbackTargetState) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness", "rollback_target_mismatch", "contact-warning diagnostic sink platform adapter payload failure rollback target drifted", {
        platform: declaration.platform,
        scenario: required.scenario,
      }));
    }
    for (const status of failureCasePolicyIssues(declared)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness", status, "contact-warning diagnostic sink platform adapter payload failure policy is unsafe", {
        platform: declaration.platform,
        scenario: declared.scenario,
        action: declared.action,
      }));
    }
    for (const field of DENIED_FAILURE_FIELDS) {
      if (!declared.sensitiveFieldsAbsent.includes(field)) {
        issues.push(issue("native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness", "failure_identifier_present", "contact-warning diagnostic sink platform adapter payload failure case is missing denied field", {
          platform: declaration.platform,
          scenario: declared.scenario,
          ref: field,
        }));
      }
    }
  }
}

function evaluatePlatformDeclaration(
  declaration: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessDeclaration,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackIssue[],
) {
  const platform = declaration.platform;
  const nativePlatform = isNativePlatform(String(platform))
    ? (String(platform) as DeviceLifecycleContactWarningNativeActionPlatform)
    : null;

  if (declaration.v !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FAILURE_ROLLBACK_HARNESS_VERSION) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness", "failure_rollback_harness_version_mismatch", "contact-warning diagnostic sink platform adapter payload failure/rollback harness version mismatch", { platform }));
  }
  if (declaration.kind !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FAILURE_ROLLBACK_HARNESS_KIND) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness", "failure_rollback_harness_kind_mismatch", "contact-warning diagnostic sink platform adapter payload failure/rollback harness kind mismatch", { platform }));
  }
  if (declaration.harnessName !== `phantom-${platform}-contact-warning-native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness`) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness", "failure_rollback_harness_name_mismatch", "contact-warning diagnostic sink platform adapter payload failure/rollback harness name mismatch", { platform }));
  }
  if (declaration.dependsOnReplayIdempotencyHarness !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS_KIND) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness", "dependency_mismatch", "contact-warning diagnostic sink platform adapter payload failure/rollback must depend on payload replay/idempotency", { platform }));
  }
  if (declaration.actionFixtureRef !== DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness", "action_fixture_ref_mismatch", "contact-warning diagnostic sink platform adapter payload failure/rollback must reference action fixture", { platform }));
  }
  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness", "network_or_mutation_allowed", "contact-warning diagnostic sink platform adapter payload failure/rollback must forbid network access and production mutation", { platform }));
  }
  if (declaration.persistentStorageWrites !== "forbidden") {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness", "persistent_storage_write_allowed", "contact-warning diagnostic sink platform adapter payload failure/rollback must forbid persistent storage writes", { platform }));
  }

  if (nativePlatform) {
    if (JSON.stringify(declaration.replayHarness) !== JSON.stringify(expectedReplayHarness(nativePlatform))) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness", "payload_replay_harness_mismatch", "contact-warning diagnostic sink platform adapter payload failure/rollback must consume canonical replay harness", { platform }));
    }
    if (JSON.stringify(declaration.bindings) !== JSON.stringify(PLATFORM_BINDINGS[nativePlatform])) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness", "binding_missing", "contact-warning diagnostic sink platform adapter payload failure/rollback bindings drifted", { platform }));
    }
  }

  evaluateFailureCases(declaration, issues);

  for (const action of FORBIDDEN_FAILURE_ACTIONS) {
    if (!declaration.forbiddenFailureActions.includes(action)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness", "forbidden_failure_action_missing", "contact-warning diagnostic sink platform adapter payload failure/rollback forbidden action is missing", {
        platform,
        ref: action,
      }));
    }
  }

  for (const sourceFile of REQUIRED_SOURCE_FILES) {
    if (!declaration.sourceFiles.includes(sourceFile)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness", "source_file_missing", `contact-warning diagnostic sink platform adapter payload failure/rollback must reference ${sourceFile}`, {
        platform,
        ref: sourceFile,
      }));
    }
  }

  for (const [guard, value] of Object.entries(declaration.guards)) {
    if (value !== true) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness", "failure_rollback_guard_missing", "contact-warning diagnostic sink platform adapter payload failure/rollback guard is disabled", {
        platform,
        ref: guard,
      }));
    }
  }
}

function evaluatePlatformDeclarations(
  declarations: readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessDeclaration[],
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackIssue[],
) {
  const seen = new Set<string>();
  for (const declaration of declarations) {
    if (!isNativePlatform(String(declaration.platform))) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness", "unsupported_platform", "contact-warning diagnostic sink platform adapter payload failure/rollback uses an unsupported platform", {
        platform: declaration.platform,
      }));
      continue;
    }
    if (seen.has(declaration.platform)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness", "duplicate_platform", "contact-warning diagnostic sink platform adapter payload failure/rollback platform is duplicated", {
        platform: declaration.platform,
      }));
    }
    seen.add(declaration.platform);
    evaluatePlatformDeclaration(declaration, issues);
  }

  for (const platform of DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS) {
    if (!seen.has(platform)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness", "platform_missing", "contact-warning diagnostic sink platform adapter payload failure/rollback is missing a required platform", {
        platform,
      }));
    }
  }
}

function requireSource(
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackIssue[],
  component: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackComponent,
  source: string | undefined,
): string | null {
  if (!source) {
    issues.push(issue(component, "source_missing", "contact-warning diagnostic sink platform adapter payload failure/rollback source snapshot is missing"));
    return null;
  }
  return source;
}

function evaluateSources(
  sources: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackSourceSnapshot | undefined,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackIssue[],
) {
  const failureSources = requireSource(issues, "failure-rollback-source", sources?.failure_rollback_sources);
  if (failureSources) {
    for (const marker of REQUIRED_FAILURE_SOURCE_MARKERS) {
      if (!failureSources.includes(marker)) {
        issues.push(issue("failure-rollback-source", "failure_source_marker_missing", "contact-warning diagnostic sink platform adapter payload failure/rollback source marker is missing", { ref: marker }));
      }
    }
    for (const marker of FORBIDDEN_FAILURE_SOURCE_MARKERS) {
      if (failureSources.includes(marker)) {
        issues.push(issue("failure-rollback-source", "failure_source_forbidden_marker", "contact-warning diagnostic sink platform adapter payload failure/rollback source contains forbidden marker", { ref: marker }));
      }
    }
  }

  const serverSource = requireSource(issues, "current-public-server", sources?.current_public_server_source);
  if (serverSource) {
    for (const marker of FORBIDDEN_PUBLIC_SERVER_MARKERS) {
      if (serverSource.includes(marker)) {
        issues.push(issue("current-public-server", "public_server_marker_forbidden", "contact-warning diagnostic sink platform adapter payload failure/rollback must remain unmounted", { ref: marker }));
      }
    }
  }

  const protocolSource = requireSource(issues, "protocol-document", sources?.protocol_document_source);
  if (protocolSource) {
    for (const marker of REQUIRED_PROTOCOL_MARKERS) {
      if (!protocolSource.includes(marker)) {
        issues.push(issue("protocol-document", "protocol_marker_missing", "contact-warning diagnostic sink platform adapter payload failure/rollback protocol marker is missing", { ref: marker }));
      }
    }
  }

  const securitySource = requireSource(issues, "security-model", sources?.security_model_source);
  if (securitySource) {
    for (const marker of REQUIRED_SECURITY_MODEL_MARKERS) {
      if (!securitySource.includes(marker)) {
        issues.push(issue("security-model", "security_model_marker_missing", "contact-warning diagnostic sink platform adapter payload failure/rollback security marker is missing", { ref: marker }));
      }
    }
  }

  const verifySource = requireSource(issues, "verify-script", sources?.verify_script_source);
  if (verifySource && !verifySource.includes('["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness"]')) {
    issues.push(issue("verify-script", "verify_preflight_missing", "full verify must run contact-warning diagnostic sink platform adapter payload failure/rollback preflight"));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources?.ci_workflow_source);
  if (ciSource) {
    if (!ciSource.includes("Run contact-warning native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness preflight")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must expose contact-warning diagnostic sink platform adapter payload failure/rollback as a named preflight"));
    }
    if (!ciSource.includes("npm run check:contact-warning-native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must run contact-warning diagnostic sink platform adapter payload failure/rollback preflight"));
    }
  }

  const deploySource = requireSource(issues, "deploy-script", sources?.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FAILURE_ROLLBACK_HARNESS")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must expose contact-warning diagnostic sink platform adapter payload failure/rollback override"));
    }
    if (!deploySource.includes("npm run check:contact-warning-native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must run contact-warning diagnostic sink platform adapter payload failure/rollback preflight"));
    }
  }
}

export function evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness(
  input: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackInput,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackEvaluation {
  const issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackIssue[] = [];
  const dependencyStatus = evaluateDependency(input, issues);

  evaluatePlatformDeclarations(input.failureRollbackHarnesses, issues);
  evaluateSources(input.sources, issues);

  if (issues.length === 0) {
    return {
      status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_failure_rollback_harness_ready",
      dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness_ready",
      issues: [],
    };
  }

  return {
    status: "not_ready",
    dependency_status: dependencyStatus,
    issues,
  };
}
