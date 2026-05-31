import {
  DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF,
  DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS,
  type DeviceLifecycleContactWarningNativeActionKey,
  type DeviceLifecycleContactWarningNativeActionPlatform,
} from "./deviceLifecycleContactWarningNativeActionHarness.js";
import {
  DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES_KIND,
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureReferenceDeclarations,
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureSet,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureDeclaration,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureEvaluation,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTraceStep,
} from "./deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.js";
import {
  type DeviceLifecycleContactWarningNativeUiScenario,
} from "./deviceLifecycleContactWarningNativeUiStateContract.js";

export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS_VERSION = 1;
export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS_KIND =
  "device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness";
export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS_FIXTURE_KIND =
  "device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness-fixtures";

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyCase {
  caseName: string;
  stepIndex: number;
  scenario: DeviceLifecycleContactWarningNativeUiScenario | string;
  action: DeviceLifecycleContactWarningNativeActionKey | string;
  sourcePayloadTraceStepIndex: number;
  sourcePayloadCaseName: string;
  adapterEventName: string;
  scenarioEventName: string;
  requestPayloadKind: string;
  responsePayloadKind: string;
  firstResult: string;
  replayResult: string;
  expectedIdempotencyKey: string;
  replayPolicy: "same_payload_hash_drop_without_export" | string;
  idempotent: boolean;
  localOnly: boolean;
  dropWithoutExport: boolean;
  replaySafe: boolean;
  noExportOnReplay: boolean;
  noPlatformOutputOnReplay: boolean;
  noOsTelemetryOnReplay: boolean;
  noNetworkOnReplay: boolean;
  noProductionMutationOnReplay: boolean;
  noPersistentStorageWritesOnReplay: boolean;
  noServerLifecycleMutationOnReplay: boolean;
  noSilentTrustUpdateOnReplay: boolean;
  noIdentifierFieldsOnReplay: boolean;
  noFailurePayloadsOnReplay: boolean;
  noSecretsOnReplay: boolean;
  noOsHandleFieldsOnReplay: boolean;
  sensitiveFieldsAbsent: readonly string[];
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyBindings {
  payloadFixtureSourceFile: string;
  replayHarnessSourceFile: string;
  sharedReplayHarnessRef: string;
  payloadFixtureRef: string;
  payloadReplayInterface: string;
  idempotencyContractRef: string;
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyGuards {
  payloadFixturesRequired: boolean;
  replayCasesMirrorPayloadTrace: boolean;
  idempotencyKeysPinned: boolean;
  localInProcessOnly: boolean;
  dropWithoutExportOnly: boolean;
  noExportOnReplay: boolean;
  noPlatformOutputOnReplay: boolean;
  noOsTelemetryOnReplay: boolean;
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

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessDeclaration {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS_KIND | string;
  platform: DeviceLifecycleContactWarningNativeActionPlatform | string;
  harnessName: string;
  harnessMarker: "native_contact_warning_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness" | string;
  dependsOnPayloadFixtures:
    typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES_KIND | string;
  actionFixtureRef: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF | string;
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  persistentStorageWrites: "forbidden" | "allowed";
  payloadFixtures: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureDeclaration;
  replayCases: readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyCase[];
  forbiddenReplayActions: readonly string[];
  sourceFiles: readonly string[];
  bindings: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyBindings;
  guards: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyGuards;
}

export type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyIssueStatus =
  | "native_diagnostic_sink_platform_adapter_payload_fixtures_missing"
  | "native_diagnostic_sink_platform_adapter_payload_fixtures_not_ready"
  | "replay_harness_version_mismatch"
  | "replay_harness_kind_mismatch"
  | "replay_harness_name_mismatch"
  | "dependency_mismatch"
  | "action_fixture_ref_mismatch"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "network_or_mutation_allowed"
  | "persistent_storage_write_allowed"
  | "payload_fixtures_mismatch"
  | "replay_case_missing"
  | "replay_case_order_mismatch"
  | "replay_case_mismatch"
  | "replay_case_policy_mismatch"
  | "idempotency_key_mismatch"
  | "replay_export_present"
  | "replay_platform_output_present"
  | "replay_os_telemetry_present"
  | "replay_network_present"
  | "replay_mutation_present"
  | "replay_server_lifecycle_mutation_present"
  | "replay_silent_trust_update_present"
  | "replay_identifier_present"
  | "replay_failure_payload_present"
  | "replay_secret_present"
  | "replay_os_handle_present"
  | "forbidden_replay_action_missing"
  | "source_file_missing"
  | "binding_missing"
  | "replay_guard_missing"
  | "source_missing"
  | "replay_source_marker_missing"
  | "replay_source_forbidden_marker"
  | "public_server_marker_forbidden"
  | "protocol_marker_missing"
  | "security_model_marker_missing"
  | "verify_preflight_missing"
  | "ci_preflight_missing"
  | "deploy_preflight_missing";

export type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyComponent =
  | "native-diagnostic-sink-platform-adapter-payload-fixtures"
  | "native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness"
  | "replay-harness-source"
  | "current-public-server"
  | "protocol-document"
  | "security-model"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyIssue {
  component: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyComponent;
  status: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyIssueStatus;
  detail: string;
  platform?: DeviceLifecycleContactWarningNativeActionPlatform | string;
  scenario?: DeviceLifecycleContactWarningNativeUiScenario | string;
  action?: DeviceLifecycleContactWarningNativeActionKey | string;
  ref?: string;
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencySourceSnapshot {
  replay_harness_sources?: string;
  current_public_server_source?: string;
  protocol_document_source?: string;
  security_model_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyInput {
  replayHarnesses:
    readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessDeclaration[];
  sources?: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencySourceSnapshot;
  native_diagnostic_sink_platform_adapter_payload_fixtures_evaluation?:
    DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureEvaluation;
}

export type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyEvaluation =
  | {
      status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness_ready";
      dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_fixtures_ready";
      issues: [];
    }
  | {
      status: "not_ready";
      dependency_status:
        "missing" | "not_ready" | "native_contact_warning_diagnostic_sink_platform_adapter_payload_fixtures_ready";
      issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyIssue[];
    };

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyNegativeCase {
  name: string;
  expected_issue_statuses:
    readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyIssueStatus[];
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyFixtureSet {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS_FIXTURE_KIND;
  required_dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_fixtures_ready";
  required_platforms: readonly DeviceLifecycleContactWarningNativeActionPlatform[];
  required_payload_trace: readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTraceStep[];
  required_replay_cases:
    readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyCase[];
  forbidden_replay_actions: readonly string[];
  denied_replay_fields: readonly string[];
  required_source_files: readonly string[];
  required_replay_source_markers: readonly string[];
  forbidden_replay_source_markers: readonly string[];
  forbidden_public_server_markers: readonly string[];
  required_protocol_markers: readonly string[];
  required_security_model_markers: readonly string[];
  negative_fixture_cases:
    readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyNegativeCase[];
}

const PAYLOAD_FIXTURE_SET =
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureSet();
const REQUIRED_PAYLOAD_TRACE = PAYLOAD_FIXTURE_SET.required_payload_trace;

const DENIED_REPLAY_FIELDS = [
  ...PAYLOAD_FIXTURE_SET.denied_payload_fields,
  "replay_network_request",
  "replay_mutation_request",
  "replay_server_lifecycle_mutation",
  "replay_silent_trust_update",
  "replay_export_handle",
  "replay_os_telemetry_handle",
] as const;

const FORBIDDEN_REPLAY_ACTIONS = [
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
] as const;

function replayCaseFromPayloadTrace(
  step: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTraceStep,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyCase {
  return {
    caseName: `duplicate_${step.caseName}`,
    stepIndex: step.stepIndex,
    scenario: step.scenario,
    action: step.action,
    sourcePayloadTraceStepIndex: step.stepIndex,
    sourcePayloadCaseName: step.caseName,
    adapterEventName: step.adapterEventName,
    scenarioEventName: step.scenarioEventName,
    requestPayloadKind: step.request.kind,
    responsePayloadKind: step.response.kind,
    firstResult: "redacted_payload_dropped_without_export",
    replayResult: "same_redacted_drop_result_returned",
    expectedIdempotencyKey:
      `cw-diagnostic-sink-platform-adapter-payload-idem:${step.stepIndex}:${step.adapterEventName}:${step.request.kind}`,
    replayPolicy: "same_payload_hash_drop_without_export",
    idempotent: true,
    localOnly: true,
    dropWithoutExport: true,
    replaySafe: true,
    noExportOnReplay: true,
    noPlatformOutputOnReplay: true,
    noOsTelemetryOnReplay: true,
    noNetworkOnReplay: true,
    noProductionMutationOnReplay: true,
    noPersistentStorageWritesOnReplay: true,
    noServerLifecycleMutationOnReplay: true,
    noSilentTrustUpdateOnReplay: true,
    noIdentifierFieldsOnReplay: true,
    noFailurePayloadsOnReplay: true,
    noSecretsOnReplay: true,
    noOsHandleFieldsOnReplay: true,
    sensitiveFieldsAbsent: DENIED_REPLAY_FIELDS,
  };
}

const REQUIRED_REPLAY_CASES = REQUIRED_PAYLOAD_TRACE.map(replayCaseFromPayloadTrace) as
  readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyCase[];

const REQUIRED_SOURCE_FILES = [
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
] as const;

const REQUIRED_REPLAY_SOURCE_MARKERS = [
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness",
  "CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS",
  "typed_contact_warning_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness",
  "diagnostic_sink_platform_adapter_payload_replay_cases",
  "payload_fixtures_required",
  "idempotency_key",
  "replay_safe",
  "drop_without_export",
  "no_export_on_replay",
  "no_platform_output_on_replay",
  "no_os_telemetry_on_replay",
  "no_identifier_fields",
  "no_os_handle_fields",
  "no_mutation_on_replay",
  "no_server_lifecycle_mutation",
  "no_silent_trust_update",
] as const;

const FORBIDDEN_REPLAY_SOURCE_MARKERS = [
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
  "deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness",
  "contact-warning-native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness",
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness",
] as const;

const REQUIRED_PROTOCOL_MARKERS = [
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness",
  "typed native contact-warning diagnostic sink platform adapter payload replay/idempotency harness",
  "checked diagnostic sink platform adapter payload fixtures",
  "idempotency key",
  "replay safe",
  "drop-without-export",
  "no export on replay",
  "no platform output on replay",
  "no OS telemetry on replay",
  "no identifier fields",
  "no OS telemetry handles",
  "no mutation on replay",
  "no server lifecycle mutation",
] as const;

const REQUIRED_SECURITY_MODEL_MARKERS = [
  "Native contact-warning diagnostic sink platform adapter payload replay/idempotency harnesses",
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness",
  "checked diagnostic sink platform adapter payload fixtures",
  "idempotency key",
  "replay safe",
  "drop-without-export",
  "no export on replay",
  "no OS telemetry on replay",
  "no server lifecycle mutation",
] as const;

const PLATFORM_PAYLOAD_FIXTURE_SOURCE_FILES: Record<DeviceLifecycleContactWarningNativeActionPlatform, string> = {
  android: "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
  ios: "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
  desktop: "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
};

const PLATFORM_REPLAY_HARNESS_SOURCE_FILES: Record<DeviceLifecycleContactWarningNativeActionPlatform, string> = {
  android: "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
  ios: "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
  desktop: "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
};

const PLATFORM_REPLAY_INTERFACES: Record<DeviceLifecycleContactWarningNativeActionPlatform, string> = {
  android: "AndroidContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness",
  ios: "IosContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness",
  desktop: "DesktopContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness",
};

const PLATFORM_BINDINGS: Readonly<Record<
  DeviceLifecycleContactWarningNativeActionPlatform,
  DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyBindings
>> = {
  android: {
    payloadFixtureSourceFile: PLATFORM_PAYLOAD_FIXTURE_SOURCE_FILES.android,
    replayHarnessSourceFile: PLATFORM_REPLAY_HARNESS_SOURCE_FILES.android,
    sharedReplayHarnessRef:
      "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
    payloadFixtureRef: PLATFORM_PAYLOAD_FIXTURE_SOURCE_FILES.android,
    payloadReplayInterface: PLATFORM_REPLAY_INTERFACES.android,
    idempotencyContractRef: "docs/PROTOCOL.md#contact-lifecycle-warnings",
  },
  ios: {
    payloadFixtureSourceFile: PLATFORM_PAYLOAD_FIXTURE_SOURCE_FILES.ios,
    replayHarnessSourceFile: PLATFORM_REPLAY_HARNESS_SOURCE_FILES.ios,
    sharedReplayHarnessRef:
      "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
    payloadFixtureRef: PLATFORM_PAYLOAD_FIXTURE_SOURCE_FILES.ios,
    payloadReplayInterface: PLATFORM_REPLAY_INTERFACES.ios,
    idempotencyContractRef: "docs/PROTOCOL.md#contact-lifecycle-warnings",
  },
  desktop: {
    payloadFixtureSourceFile: PLATFORM_PAYLOAD_FIXTURE_SOURCE_FILES.desktop,
    replayHarnessSourceFile: PLATFORM_REPLAY_HARNESS_SOURCE_FILES.desktop,
    sharedReplayHarnessRef:
      "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
    payloadFixtureRef: PLATFORM_PAYLOAD_FIXTURE_SOURCE_FILES.desktop,
    payloadReplayInterface: PLATFORM_REPLAY_INTERFACES.desktop,
    idempotencyContractRef: "docs/PROTOCOL.md#contact-lifecycle-warnings",
  },
};

function issue(
  component: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyComponent,
  status: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyIssueStatus,
  detail: string,
  extras: Partial<Omit<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyIssue, "component" | "status" | "detail">> = {},
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyIssue {
  return { component, status, detail, ...extras };
}

function isNativePlatform(value: string): value is DeviceLifecycleContactWarningNativeActionPlatform {
  return DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS.includes(
    value as DeviceLifecycleContactWarningNativeActionPlatform,
  );
}

function payloadFixtures(
  platform: DeviceLifecycleContactWarningNativeActionPlatform,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureDeclaration {
  const declaration = createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureReferenceDeclarations()
    .find((candidate) => candidate.platform === platform);
  if (!declaration) {
    throw new Error(`missing contact-warning diagnostic sink platform adapter payload fixture declaration: ${platform}`);
  }
  return declaration;
}

function cloneReplayCase(
  replay: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyCase,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyCase {
  return {
    ...replay,
    sensitiveFieldsAbsent: [...replay.sensitiveFieldsAbsent],
  };
}

function platformDeclaration(
  platform: DeviceLifecycleContactWarningNativeActionPlatform,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessDeclaration {
  return {
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS_KIND,
    platform,
    harnessName: `phantom-${platform}-contact-warning-native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness`,
    harnessMarker: "native_contact_warning_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness",
    dependsOnPayloadFixtures:
      DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES_KIND,
    actionFixtureRef: DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF,
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    payloadFixtures: payloadFixtures(platform),
    replayCases: REQUIRED_REPLAY_CASES.map(cloneReplayCase),
    forbiddenReplayActions: FORBIDDEN_REPLAY_ACTIONS,
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: PLATFORM_BINDINGS[platform],
    guards: {
      payloadFixturesRequired: true,
      replayCasesMirrorPayloadTrace: true,
      idempotencyKeysPinned: true,
      localInProcessOnly: true,
      dropWithoutExportOnly: true,
      noExportOnReplay: true,
      noPlatformOutputOnReplay: true,
      noOsTelemetryOnReplay: true,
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

export function createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessReferenceDeclarations():
  DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessDeclaration[] {
  return DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS.map(platformDeclaration);
}

export function createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyFixtureSet():
  DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS_FIXTURE_KIND,
    required_dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_fixtures_ready",
    required_platforms: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS,
    required_payload_trace: REQUIRED_PAYLOAD_TRACE,
    required_replay_cases: REQUIRED_REPLAY_CASES.map(cloneReplayCase),
    forbidden_replay_actions: FORBIDDEN_REPLAY_ACTIONS,
    denied_replay_fields: DENIED_REPLAY_FIELDS,
    required_source_files: REQUIRED_SOURCE_FILES,
    required_replay_source_markers: REQUIRED_REPLAY_SOURCE_MARKERS,
    forbidden_replay_source_markers: FORBIDDEN_REPLAY_SOURCE_MARKERS,
    forbidden_public_server_markers: FORBIDDEN_PUBLIC_SERVER_MARKERS,
    required_protocol_markers: REQUIRED_PROTOCOL_MARKERS,
    required_security_model_markers: REQUIRED_SECURITY_MODEL_MARKERS,
    negative_fixture_cases: [
      {
        name: "payload-fixtures-not-ready",
        expected_issue_statuses: ["native_diagnostic_sink_platform_adapter_payload_fixtures_not_ready"],
      },
      {
        name: "missing-desktop-replay-harness",
        expected_issue_statuses: ["platform_missing"],
      },
      {
        name: "android-replay-order-drift",
        expected_issue_statuses: ["replay_case_order_mismatch"],
      },
      {
        name: "ios-idempotency-key-drift",
        expected_issue_statuses: ["idempotency_key_mismatch"],
      },
      {
        name: "desktop-export-on-replay",
        expected_issue_statuses: ["replay_export_present", "replay_case_policy_mismatch"],
      },
      {
        name: "android-os-telemetry-on-replay",
        expected_issue_statuses: ["replay_os_telemetry_present", "replay_case_policy_mismatch"],
      },
      {
        name: "ios-identifier-on-replay",
        expected_issue_statuses: ["replay_identifier_present", "replay_case_policy_mismatch"],
      },
      {
        name: "missing-replay-source-marker",
        expected_issue_statuses: ["replay_source_marker_missing"],
      },
      {
        name: "forbidden-replay-source-os-handle",
        expected_issue_statuses: ["replay_source_forbidden_marker"],
      },
      {
        name: "public-server-marker-forbidden",
        expected_issue_statuses: ["public_server_marker_forbidden"],
      },
    ],
  };
}

function evaluateDependency(
  input: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyInput,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyIssue[],
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyEvaluation["dependency_status"] {
  const dependency = input.native_diagnostic_sink_platform_adapter_payload_fixtures_evaluation;
  if (!dependency) {
    issues.push(issue(
      "native-diagnostic-sink-platform-adapter-payload-fixtures",
      "native_diagnostic_sink_platform_adapter_payload_fixtures_missing",
      "contact-warning diagnostic sink platform adapter payload replay requires payload fixture evaluation",
    ));
    return "missing";
  }
  if (dependency.status !== "native_contact_warning_diagnostic_sink_platform_adapter_payload_fixtures_ready") {
    issues.push(issue(
      "native-diagnostic-sink-platform-adapter-payload-fixtures",
      "native_diagnostic_sink_platform_adapter_payload_fixtures_not_ready",
      "contact-warning diagnostic sink platform adapter payload fixtures must be ready before replay harness",
    ));
    return "not_ready";
  }
  return "native_contact_warning_diagnostic_sink_platform_adapter_payload_fixtures_ready";
}

function replayCasePolicyIssues(
  replay: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyCase,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyIssueStatus[] {
  const statuses = new Set<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyIssueStatus>();
  if (!replay.idempotent || !replay.replaySafe || !replay.localOnly || !replay.dropWithoutExport) {
    statuses.add("replay_case_policy_mismatch");
  }
  if (!replay.noExportOnReplay) {
    statuses.add("replay_export_present");
  }
  if (!replay.noPlatformOutputOnReplay) {
    statuses.add("replay_platform_output_present");
  }
  if (!replay.noOsTelemetryOnReplay) {
    statuses.add("replay_os_telemetry_present");
  }
  if (!replay.noNetworkOnReplay) {
    statuses.add("replay_network_present");
  }
  if (!replay.noProductionMutationOnReplay || !replay.noPersistentStorageWritesOnReplay) {
    statuses.add("replay_mutation_present");
  }
  if (!replay.noServerLifecycleMutationOnReplay) {
    statuses.add("replay_server_lifecycle_mutation_present");
  }
  if (!replay.noSilentTrustUpdateOnReplay) {
    statuses.add("replay_silent_trust_update_present");
  }
  if (!replay.noIdentifierFieldsOnReplay) {
    statuses.add("replay_identifier_present");
  }
  if (!replay.noFailurePayloadsOnReplay) {
    statuses.add("replay_failure_payload_present");
  }
  if (!replay.noSecretsOnReplay) {
    statuses.add("replay_secret_present");
  }
  if (!replay.noOsHandleFieldsOnReplay) {
    statuses.add("replay_os_handle_present");
  }
  if (statuses.size > 0) {
    statuses.add("replay_case_policy_mismatch");
  }
  return [...statuses];
}

function evaluateReplayCases(
  declaration: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessDeclaration,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyIssue[],
) {
  if (declaration.replayCases.length !== REQUIRED_REPLAY_CASES.length) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness", "replay_case_order_mismatch", "contact-warning diagnostic sink platform adapter payload replay case length drifted", {
      platform: declaration.platform,
    }));
  }

  for (let index = 0; index < declaration.replayCases.length; index += 1) {
    const actual = declaration.replayCases[index]!;
    const expectedAtSlot = REQUIRED_REPLAY_CASES[index];
    if (expectedAtSlot && actual.caseName !== expectedAtSlot.caseName) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness", "replay_case_order_mismatch", "contact-warning diagnostic sink platform adapter payload replay case order drifted", {
        platform: declaration.platform,
        scenario: actual.scenario,
        action: actual.action,
      }));
    }
  }

  for (const required of REQUIRED_REPLAY_CASES) {
    const declared = declaration.replayCases.find((replay) => replay.caseName === required.caseName);
    if (!declared) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness", "replay_case_missing", "contact-warning diagnostic sink platform adapter payload replay case is missing", {
        platform: declaration.platform,
        scenario: required.scenario,
        action: required.action,
      }));
      continue;
    }
    if (JSON.stringify(declared) !== JSON.stringify(required)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness", "replay_case_mismatch", "contact-warning diagnostic sink platform adapter payload replay case drifted", {
        platform: declaration.platform,
        scenario: required.scenario,
        action: required.action,
      }));
    }
    if (declared.expectedIdempotencyKey !== required.expectedIdempotencyKey) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness", "idempotency_key_mismatch", "contact-warning diagnostic sink platform adapter payload replay idempotency key drifted", {
        platform: declaration.platform,
        scenario: required.scenario,
      }));
    }
    for (const status of replayCasePolicyIssues(declared)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness", status, "contact-warning diagnostic sink platform adapter payload replay policy is unsafe", {
        platform: declaration.platform,
        scenario: declared.scenario,
        action: declared.action,
      }));
    }
    for (const field of DENIED_REPLAY_FIELDS) {
      if (!declared.sensitiveFieldsAbsent.includes(field)) {
        issues.push(issue("native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness", "replay_identifier_present", "contact-warning diagnostic sink platform adapter payload replay case is missing denied field", {
          platform: declaration.platform,
          scenario: declared.scenario,
          ref: field,
        }));
      }
    }
  }
}

function evaluatePlatformDeclaration(
  declaration: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessDeclaration,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyIssue[],
) {
  const platform = declaration.platform;
  const nativePlatform = isNativePlatform(String(platform))
    ? (String(platform) as DeviceLifecycleContactWarningNativeActionPlatform)
    : null;

  if (declaration.v !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS_VERSION) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness", "replay_harness_version_mismatch", "contact-warning diagnostic sink platform adapter payload replay harness version mismatch", { platform }));
  }
  if (declaration.kind !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS_KIND) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness", "replay_harness_kind_mismatch", "contact-warning diagnostic sink platform adapter payload replay harness kind mismatch", { platform }));
  }
  if (declaration.harnessName !== `phantom-${platform}-contact-warning-native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness`) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness", "replay_harness_name_mismatch", "contact-warning diagnostic sink platform adapter payload replay harness name mismatch", { platform }));
  }
  if (declaration.dependsOnPayloadFixtures !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES_KIND) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness", "dependency_mismatch", "contact-warning diagnostic sink platform adapter payload replay must depend on payload fixtures", { platform }));
  }
  if (declaration.actionFixtureRef !== DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness", "action_fixture_ref_mismatch", "contact-warning diagnostic sink platform adapter payload replay must reference action fixture", { platform }));
  }
  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness", "network_or_mutation_allowed", "contact-warning diagnostic sink platform adapter payload replay must forbid network access and production mutation", { platform }));
  }
  if (declaration.persistentStorageWrites !== "forbidden") {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness", "persistent_storage_write_allowed", "contact-warning diagnostic sink platform adapter payload replay must forbid persistent storage writes", { platform }));
  }

  if (nativePlatform) {
    if (JSON.stringify(declaration.payloadFixtures) !== JSON.stringify(payloadFixtures(nativePlatform))) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness", "payload_fixtures_mismatch", "contact-warning diagnostic sink platform adapter payload replay must consume canonical payload fixtures", { platform }));
    }
    if (JSON.stringify(declaration.bindings) !== JSON.stringify(PLATFORM_BINDINGS[nativePlatform])) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness", "binding_missing", "contact-warning diagnostic sink platform adapter payload replay bindings drifted", { platform }));
    }
  }

  evaluateReplayCases(declaration, issues);

  for (const action of FORBIDDEN_REPLAY_ACTIONS) {
    if (!declaration.forbiddenReplayActions.includes(action)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness", "forbidden_replay_action_missing", "contact-warning diagnostic sink platform adapter payload replay forbidden action is missing", {
        platform,
        ref: action,
      }));
    }
  }

  for (const sourceFile of REQUIRED_SOURCE_FILES) {
    if (!declaration.sourceFiles.includes(sourceFile)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness", "source_file_missing", `contact-warning diagnostic sink platform adapter payload replay must reference ${sourceFile}`, {
        platform,
        ref: sourceFile,
      }));
    }
  }

  for (const [guard, value] of Object.entries(declaration.guards)) {
    if (value !== true) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness", "replay_guard_missing", "contact-warning diagnostic sink platform adapter payload replay guard is disabled", {
        platform,
        ref: guard,
      }));
    }
  }
}

function evaluatePlatformDeclarations(
  declarations: readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessDeclaration[],
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyIssue[],
) {
  const seen = new Set<string>();
  for (const declaration of declarations) {
    if (!isNativePlatform(String(declaration.platform))) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness", "unsupported_platform", "contact-warning diagnostic sink platform adapter payload replay uses an unsupported platform", {
        platform: declaration.platform,
      }));
      continue;
    }
    if (seen.has(declaration.platform)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness", "duplicate_platform", "contact-warning diagnostic sink platform adapter payload replay platform is duplicated", {
        platform: declaration.platform,
      }));
    }
    seen.add(declaration.platform);
    evaluatePlatformDeclaration(declaration, issues);
  }

  for (const platform of DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS) {
    if (!seen.has(platform)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness", "platform_missing", "contact-warning diagnostic sink platform adapter payload replay is missing a required platform", {
        platform,
      }));
    }
  }
}

function requireSource(
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyIssue[],
  component: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyComponent,
  source: string | undefined,
): string | null {
  if (!source) {
    issues.push(issue(component, "source_missing", "contact-warning diagnostic sink platform adapter payload replay source snapshot is missing"));
    return null;
  }
  return source;
}

function evaluateSources(
  sources: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencySourceSnapshot | undefined,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyIssue[],
) {
  const replaySources = requireSource(issues, "replay-harness-source", sources?.replay_harness_sources);
  if (replaySources) {
    for (const marker of REQUIRED_REPLAY_SOURCE_MARKERS) {
      if (!replaySources.includes(marker)) {
        issues.push(issue("replay-harness-source", "replay_source_marker_missing", "contact-warning diagnostic sink platform adapter payload replay source marker is missing", { ref: marker }));
      }
    }
    for (const marker of FORBIDDEN_REPLAY_SOURCE_MARKERS) {
      if (replaySources.includes(marker)) {
        issues.push(issue("replay-harness-source", "replay_source_forbidden_marker", "contact-warning diagnostic sink platform adapter payload replay source contains forbidden marker", { ref: marker }));
      }
    }
  }

  const serverSource = requireSource(issues, "current-public-server", sources?.current_public_server_source);
  if (serverSource) {
    for (const marker of FORBIDDEN_PUBLIC_SERVER_MARKERS) {
      if (serverSource.includes(marker)) {
        issues.push(issue("current-public-server", "public_server_marker_forbidden", "contact-warning diagnostic sink platform adapter payload replay must remain unmounted", { ref: marker }));
      }
    }
  }

  const protocolSource = requireSource(issues, "protocol-document", sources?.protocol_document_source);
  if (protocolSource) {
    for (const marker of REQUIRED_PROTOCOL_MARKERS) {
      if (!protocolSource.includes(marker)) {
        issues.push(issue("protocol-document", "protocol_marker_missing", "contact-warning diagnostic sink platform adapter payload replay protocol marker is missing", { ref: marker }));
      }
    }
  }

  const securitySource = requireSource(issues, "security-model", sources?.security_model_source);
  if (securitySource) {
    for (const marker of REQUIRED_SECURITY_MODEL_MARKERS) {
      if (!securitySource.includes(marker)) {
        issues.push(issue("security-model", "security_model_marker_missing", "contact-warning diagnostic sink platform adapter payload replay security marker is missing", { ref: marker }));
      }
    }
  }

  const verifySource = requireSource(issues, "verify-script", sources?.verify_script_source);
  if (verifySource && !verifySource.includes('["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness"]')) {
    issues.push(issue("verify-script", "verify_preflight_missing", "full verify must run contact-warning diagnostic sink platform adapter payload replay/idempotency preflight"));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources?.ci_workflow_source);
  if (ciSource) {
    if (!ciSource.includes("Run contact-warning native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness preflight")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must expose contact-warning diagnostic sink platform adapter payload replay/idempotency as a named preflight"));
    }
    if (!ciSource.includes("npm run check:contact-warning-native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must run contact-warning diagnostic sink platform adapter payload replay/idempotency preflight"));
    }
  }

  const deploySource = requireSource(issues, "deploy-script", sources?.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must expose contact-warning diagnostic sink platform adapter payload replay/idempotency override"));
    }
    if (!deploySource.includes("npm run check:contact-warning-native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must run contact-warning diagnostic sink platform adapter payload replay/idempotency preflight"));
    }
  }
}

export function evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness(
  input: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyInput,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyEvaluation {
  const issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyIssue[] = [];
  const dependencyStatus = evaluateDependency(input, issues);

  evaluatePlatformDeclarations(input.replayHarnesses, issues);
  evaluateSources(input.sources, issues);

  if (issues.length === 0) {
    return {
      status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness_ready",
      dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_fixtures_ready",
      issues: [],
    };
  }

  return {
    status: "not_ready",
    dependency_status: dependencyStatus,
    issues,
  };
}
