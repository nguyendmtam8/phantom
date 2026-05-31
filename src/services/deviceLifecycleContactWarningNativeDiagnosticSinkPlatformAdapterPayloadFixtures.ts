import {
  DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF,
  DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS,
  type DeviceLifecycleContactWarningNativeActionKey,
  type DeviceLifecycleContactWarningNativeActionPlatform,
} from "./deviceLifecycleContactWarningNativeActionHarness.js";
import {
  DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS_KIND,
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessFixtureSet,
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessReferenceDeclarations,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessDeclaration,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessEvaluation,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioTraceStep,
} from "./deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.js";
import {
  type DeviceLifecycleContactWarningNativeUiScenario,
} from "./deviceLifecycleContactWarningNativeUiStateContract.js";

export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES_VERSION = 1;
export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES_KIND =
  "device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-fixtures";
export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES_FIXTURE_KIND =
  "device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-fixtures-fixtures";

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadSchemaExample {
  kind: string;
  requiredFields: readonly string[];
  forbiddenFields: readonly string[];
  canonical: Record<string, unknown>;
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTraceStep {
  stepIndex: number;
  caseName: string;
  scenario: DeviceLifecycleContactWarningNativeUiScenario | string;
  action: DeviceLifecycleContactWarningNativeActionKey | string;
  sourceScenarioStepIndex: number;
  sourceScenarioCaseName: string;
  sourcePlatformAdapterCaseName: string;
  adapterEventName: string;
  scenarioEventName: string;
  request: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadSchemaExample;
  response: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadSchemaExample;
  localOnly: boolean;
  dropWithoutExport: boolean;
  platformOutput: "none" | "platform_api";
  sensitiveFieldsAbsent: readonly string[];
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureBindings {
  scenarioHarnessSourceFile: string;
  payloadFixtureSourceFile: string;
  sharedPayloadFixtureRef: string;
  platformScenarioHarnessRef: string;
  platformPayloadInterface: string;
  payloadSchemaRef: string;
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureGuards {
  scenarioHarnessRequired: boolean;
  typedAdapterPayloads: boolean;
  deterministicPayloadTrace: boolean;
  payloadTraceBoundToScenarioTrace: boolean;
  payloadKindsStable: boolean;
  localInProcessOnly: boolean;
  acceptsOnlyRedactedDiagnosticSinkEvents: boolean;
  dropWithoutExportOnly: boolean;
  noPlatformOutput: boolean;
  noNetworkRequests: boolean;
  noProductionMutation: boolean;
  noPersistentStorageWrites: boolean;
  noServerLifecycleMutation: boolean;
  noSilentTrustUpdate: boolean;
  noSecrets: boolean;
  noIdentifiers: boolean;
  noFailurePayloads: boolean;
  noOsTelemetryHandles: boolean;
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureDeclaration {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES_VERSION;
  kind: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES_KIND | string;
  platform: DeviceLifecycleContactWarningNativeActionPlatform | string;
  fixtureName: string;
  fixtureMarker: "native_contact_warning_diagnostic_sink_platform_adapter_payload_fixtures" | string;
  dependsOnScenarioHarness:
    typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS_KIND | string;
  actionFixtureRef: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF | string;
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  persistentStorageWrites: "forbidden" | "allowed";
  scenarioHarness: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessDeclaration;
  payloadTrace: readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTraceStep[];
  deniedPayloadFields: readonly string[];
  sourceFiles: readonly string[];
  bindings: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureBindings;
  guards: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureGuards;
}

export type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureIssueStatus =
  | "native_diagnostic_sink_platform_adapter_scenario_harness_missing"
  | "native_diagnostic_sink_platform_adapter_scenario_harness_not_ready"
  | "payload_fixtures_version_mismatch"
  | "payload_fixtures_kind_mismatch"
  | "payload_fixtures_name_mismatch"
  | "dependency_mismatch"
  | "action_fixture_ref_mismatch"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "network_or_mutation_allowed"
  | "persistent_storage_write_allowed"
  | "scenario_harness_mismatch"
  | "payload_trace_missing"
  | "payload_trace_order_mismatch"
  | "payload_trace_mismatch"
  | "payload_trace_policy_mismatch"
  | "adapter_payload_kind_mismatch"
  | "adapter_payload_required_field_missing"
  | "forbidden_payload_field_present"
  | "denied_payload_field_missing"
  | "source_file_missing"
  | "binding_missing"
  | "payload_guard_missing"
  | "source_missing"
  | "payload_source_marker_missing"
  | "payload_source_forbidden_marker"
  | "public_server_marker_forbidden"
  | "protocol_marker_missing"
  | "security_model_marker_missing"
  | "verify_preflight_missing"
  | "ci_preflight_missing"
  | "deploy_preflight_missing";

export type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureComponent =
  | "native-diagnostic-sink-platform-adapter-scenario-harness"
  | "native-diagnostic-sink-platform-adapter-payload-fixtures"
  | "payload-fixture-source"
  | "current-public-server"
  | "protocol-document"
  | "security-model"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureIssue {
  component: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureComponent;
  status: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureIssueStatus;
  detail: string;
  platform?: DeviceLifecycleContactWarningNativeActionPlatform | string;
  scenario?: DeviceLifecycleContactWarningNativeUiScenario | string;
  action?: DeviceLifecycleContactWarningNativeActionKey | string;
  ref?: string;
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureSourceSnapshot {
  payload_fixture_sources?: string;
  current_public_server_source?: string;
  protocol_document_source?: string;
  security_model_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureInput {
  payloadFixtures: readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureDeclaration[];
  sources?: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureSourceSnapshot;
  native_diagnostic_sink_platform_adapter_scenario_harness_evaluation?:
    DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessEvaluation;
}

export type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureEvaluation =
  | {
      status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_fixtures_ready";
      dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_scenario_harness_ready";
      issues: [];
    }
  | {
      status: "not_ready";
      dependency_status:
        "missing" | "not_ready" | "native_contact_warning_diagnostic_sink_platform_adapter_scenario_harness_ready";
      issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureIssue[];
    };

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureNegativeCase {
  name: string;
  expected_issue_statuses:
    readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureIssueStatus[];
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureSet {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES_VERSION;
  kind: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES_FIXTURE_KIND;
  required_dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_scenario_harness_ready";
  required_platforms: readonly DeviceLifecycleContactWarningNativeActionPlatform[];
  required_payload_trace:
    readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTraceStep[];
  denied_payload_fields: readonly string[];
  required_source_files: readonly string[];
  required_payload_source_markers: readonly string[];
  forbidden_payload_source_markers: readonly string[];
  forbidden_public_server_markers: readonly string[];
  required_protocol_markers: readonly string[];
  required_security_model_markers: readonly string[];
  negative_fixture_cases:
    readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureNegativeCase[];
}

const SCENARIO_HARNESS_FIXTURE_SET =
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessFixtureSet();
const REQUIRED_SCENARIO_TRACE = SCENARIO_HARNESS_FIXTURE_SET.required_scenario_trace;

const ABSENT_PAYLOAD_FIELDS = [
  "telegram_init_data",
  "telegram_user_id",
  "bot_token",
  "authorization",
  "cookie",
  "account_id",
  "user_id",
  "device_id",
  "session_id",
  "ip_address",
  "user_agent",
  "identity_public_key",
  "device_public_key",
  "signing_public_key",
  "identity_private_key",
  "device_private_key",
  "signing_private_key",
  "private_key_material",
  "lifecycle_auth_token",
  "plaintext_lifecycle_token",
  "token_hash",
  "failure_payload",
  "raw_failure_payload",
  "device_metadata",
  "os_handle",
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

function payloadExample(
  kind: string,
  requiredFields: readonly string[],
  canonical: Record<string, unknown>,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadSchemaExample {
  return {
    kind,
    requiredFields,
    forbiddenFields: ABSENT_PAYLOAD_FIELDS,
    canonical: {
      payload_kind: kind,
      ...canonical,
    },
  };
}

function payloadTraceStep(
  source: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioTraceStep,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTraceStep {
  return {
    stepIndex: source.stepIndex,
    caseName: `${source.caseName}_payload`,
    scenario: source.scenario,
    action: source.action,
    sourceScenarioStepIndex: source.stepIndex,
    sourceScenarioCaseName: source.caseName,
    sourcePlatformAdapterCaseName: source.sourcePlatformAdapterCaseName,
    adapterEventName: source.adapterEventName,
    scenarioEventName: source.scenarioEventName,
    request: payloadExample(
      "contact_warning_diagnostic_sink_platform_adapter_redacted_request",
      [
        "payload_kind",
        "trace_index",
        "adapter_event_name",
        "scenario_event_name",
        "adapter_call",
        "redacted_event",
        "allowed_fields",
        "forbidden_fields",
        "local_only",
      ],
      {
        trace_index: source.stepIndex,
        adapter_event_name: source.adapterEventName,
        scenario_event_name: source.scenarioEventName,
        adapter_call: source.adapterCall,
        redacted_event: {
          event: source.sinkEventName,
          platform: "native",
          phase: "contact_warning_diagnostic_sink_platform_adapter",
          callback: source.adapterCall,
          case_name: source.caseName,
          status: "redacted",
          severity: "debug",
          retry_policy: "none",
          rollback_target: "drop_without_export",
          redaction_version: 1,
          correlation_scope: "local",
        },
        allowed_fields: source.allowedFields,
        forbidden_fields: source.forbiddenFields,
        local_only: true,
      },
    ),
    response: payloadExample(
      "contact_warning_diagnostic_sink_platform_adapter_drop_response",
      [
        "payload_kind",
        "trace_index",
        "outcome",
        "dropped_without_export",
        "platform_output",
        "denied_outputs",
      ],
      {
        trace_index: source.stepIndex,
        outcome: "dropped_without_export",
        dropped_without_export: true,
        platform_output: "none",
        os_telemetry_side_effects: "forbidden",
        network_telemetry: "forbidden",
        denied_outputs: [
          "os_network_telemetry_call",
          "os_telemetry_call",
          "os_crash_reporting_call",
          "os_console_dump_call",
          "os_file_write_call",
          "os_clipboard_export_call",
          "os_debug_export_call",
          "background_upload_call",
          "server_lifecycle_mutation_call",
          "silent_trust_update_call",
        ],
      },
    ),
    localOnly: true,
    dropWithoutExport: true,
    platformOutput: "none",
    sensitiveFieldsAbsent: ABSENT_PAYLOAD_FIELDS,
  };
}

const REQUIRED_PAYLOAD_TRACE = REQUIRED_SCENARIO_TRACE.map(payloadTraceStep) as
  readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTraceStep[];

const REQUIRED_SOURCE_FILES = [
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
] as const;

const REQUIRED_PAYLOAD_SOURCE_MARKERS = [
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_fixtures",
  "CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES",
  "typed_contact_warning_diagnostic_sink_platform_adapter_payload_fixtures",
  "diagnostic_sink_platform_adapter_payload_trace",
  "platform_adapter_scenario_harness_required",
  "redacted_adapter_payload",
  "sensitive_fields_absent",
  "no_identifier_fields",
  "no_os_handle_fields",
  "drop_without_export",
  "no_platform_output",
  "no_server_lifecycle_mutation",
  "no_silent_trust_update",
] as const;

const FORBIDDEN_PAYLOAD_SOURCE_MARKERS = [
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
] as const;

const FORBIDDEN_PUBLIC_SERVER_MARKERS = [
  "deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures",
  "contact-warning-native-diagnostic-sink-platform-adapter-payload-fixtures",
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_fixtures",
] as const;

const REQUIRED_PROTOCOL_MARKERS = [
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_fixtures",
  "typed native contact-warning diagnostic sink platform adapter payload fixtures",
  "checked diagnostic sink platform adapter scenario harness",
  "redacted adapter payload",
  "sensitive fields absent",
  "no identifier fields",
  "no OS telemetry handles",
  "drop-without-export",
  "no platform output",
  "no server lifecycle mutation",
] as const;

const REQUIRED_SECURITY_MODEL_MARKERS = [
  "Native contact-warning diagnostic sink platform adapter payload fixtures",
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_fixtures",
  "typed adapter payloads",
  "checked diagnostic sink platform adapter scenario harness",
  "redacted adapter payload",
  "sensitive fields absent",
  "drop-without-export",
  "no server lifecycle mutation",
] as const;

const PLATFORM_PAYLOAD_FIXTURE_SOURCE_FILES: Record<DeviceLifecycleContactWarningNativeActionPlatform, string> = {
  android: "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
  ios: "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
  desktop: "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
};

const PLATFORM_SCENARIO_HARNESS_SOURCE_FILES: Record<DeviceLifecycleContactWarningNativeActionPlatform, string> = {
  android: "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
  ios: "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
  desktop: "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
};

const PLATFORM_PAYLOAD_INTERFACES: Record<DeviceLifecycleContactWarningNativeActionPlatform, string> = {
  android: "AndroidContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures",
  ios: "IosContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures",
  desktop: "DesktopContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures",
};

const PLATFORM_BINDINGS: Readonly<Record<
  DeviceLifecycleContactWarningNativeActionPlatform,
  DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureBindings
>> = {
  android: {
    scenarioHarnessSourceFile: PLATFORM_SCENARIO_HARNESS_SOURCE_FILES.android,
    payloadFixtureSourceFile: PLATFORM_PAYLOAD_FIXTURE_SOURCE_FILES.android,
    sharedPayloadFixtureRef:
      "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
    platformScenarioHarnessRef: PLATFORM_SCENARIO_HARNESS_SOURCE_FILES.android,
    platformPayloadInterface: PLATFORM_PAYLOAD_INTERFACES.android,
    payloadSchemaRef: "docs/PROTOCOL.md#contact-lifecycle-warnings",
  },
  ios: {
    scenarioHarnessSourceFile: PLATFORM_SCENARIO_HARNESS_SOURCE_FILES.ios,
    payloadFixtureSourceFile: PLATFORM_PAYLOAD_FIXTURE_SOURCE_FILES.ios,
    sharedPayloadFixtureRef:
      "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
    platformScenarioHarnessRef: PLATFORM_SCENARIO_HARNESS_SOURCE_FILES.ios,
    platformPayloadInterface: PLATFORM_PAYLOAD_INTERFACES.ios,
    payloadSchemaRef: "docs/PROTOCOL.md#contact-lifecycle-warnings",
  },
  desktop: {
    scenarioHarnessSourceFile: PLATFORM_SCENARIO_HARNESS_SOURCE_FILES.desktop,
    payloadFixtureSourceFile: PLATFORM_PAYLOAD_FIXTURE_SOURCE_FILES.desktop,
    sharedPayloadFixtureRef:
      "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
    platformScenarioHarnessRef: PLATFORM_SCENARIO_HARNESS_SOURCE_FILES.desktop,
    platformPayloadInterface: PLATFORM_PAYLOAD_INTERFACES.desktop,
    payloadSchemaRef: "docs/PROTOCOL.md#contact-lifecycle-warnings",
  },
};

function issue(
  component: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureComponent,
  status: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureIssueStatus,
  detail: string,
  extras: Partial<Omit<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureIssue, "component" | "status" | "detail">> = {},
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureIssue {
  return { component, status, detail, ...extras };
}

function isNativePlatform(value: string): value is DeviceLifecycleContactWarningNativeActionPlatform {
  return DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS.includes(
    value as DeviceLifecycleContactWarningNativeActionPlatform,
  );
}

function hasOwnRecursive(value: unknown, field: string): boolean {
  if (!value || typeof value !== "object") {
    return false;
  }
  if (Object.prototype.hasOwnProperty.call(value, field)) {
    return true;
  }
  if (Array.isArray(value)) {
    return value.some((item) => hasOwnRecursive(item, field));
  }
  return Object.values(value).some((item) => hasOwnRecursive(item, field));
}

function scenarioHarness(
  platform: DeviceLifecycleContactWarningNativeActionPlatform,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessDeclaration {
  const declaration = createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessReferenceDeclarations()
    .find((candidate) => candidate.platform === platform);
  if (!declaration) {
    throw new Error(`missing contact-warning diagnostic sink platform adapter scenario declaration: ${platform}`);
  }
  return declaration;
}

function clonePayloadTraceStep(
  step: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTraceStep,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTraceStep {
  return {
    ...step,
    request: {
      ...step.request,
      requiredFields: [...step.request.requiredFields],
      forbiddenFields: [...step.request.forbiddenFields],
      canonical: { ...step.request.canonical },
    },
    response: {
      ...step.response,
      requiredFields: [...step.response.requiredFields],
      forbiddenFields: [...step.response.forbiddenFields],
      canonical: { ...step.response.canonical },
    },
    sensitiveFieldsAbsent: [...step.sensitiveFieldsAbsent],
  };
}

function platformDeclaration(
  platform: DeviceLifecycleContactWarningNativeActionPlatform,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureDeclaration {
  return {
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES_VERSION,
    kind: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES_KIND,
    platform,
    fixtureName: `phantom-${platform}-contact-warning-native-diagnostic-sink-platform-adapter-payload-fixtures`,
    fixtureMarker: "native_contact_warning_diagnostic_sink_platform_adapter_payload_fixtures",
    dependsOnScenarioHarness:
      DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS_KIND,
    actionFixtureRef: DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF,
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    scenarioHarness: scenarioHarness(platform),
    payloadTrace: REQUIRED_PAYLOAD_TRACE.map(clonePayloadTraceStep),
    deniedPayloadFields: ABSENT_PAYLOAD_FIELDS,
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: PLATFORM_BINDINGS[platform],
    guards: {
      scenarioHarnessRequired: true,
      typedAdapterPayloads: true,
      deterministicPayloadTrace: true,
      payloadTraceBoundToScenarioTrace: true,
      payloadKindsStable: true,
      localInProcessOnly: true,
      acceptsOnlyRedactedDiagnosticSinkEvents: true,
      dropWithoutExportOnly: true,
      noPlatformOutput: true,
      noNetworkRequests: true,
      noProductionMutation: true,
      noPersistentStorageWrites: true,
      noServerLifecycleMutation: true,
      noSilentTrustUpdate: true,
      noSecrets: true,
      noIdentifiers: true,
      noFailurePayloads: true,
      noOsTelemetryHandles: true,
    },
  };
}

export function createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureReferenceDeclarations():
  DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureDeclaration[] {
  return DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS.map(platformDeclaration);
}

export function createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureSet():
  DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES_VERSION,
    kind: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES_FIXTURE_KIND,
    required_dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_scenario_harness_ready",
    required_platforms: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS,
    required_payload_trace: REQUIRED_PAYLOAD_TRACE.map(clonePayloadTraceStep),
    denied_payload_fields: ABSENT_PAYLOAD_FIELDS,
    required_source_files: REQUIRED_SOURCE_FILES,
    required_payload_source_markers: REQUIRED_PAYLOAD_SOURCE_MARKERS,
    forbidden_payload_source_markers: FORBIDDEN_PAYLOAD_SOURCE_MARKERS,
    forbidden_public_server_markers: FORBIDDEN_PUBLIC_SERVER_MARKERS,
    required_protocol_markers: REQUIRED_PROTOCOL_MARKERS,
    required_security_model_markers: REQUIRED_SECURITY_MODEL_MARKERS,
    negative_fixture_cases: [
      {
        name: "scenario-harness-not-ready",
        expected_issue_statuses: ["native_diagnostic_sink_platform_adapter_scenario_harness_not_ready"],
      },
      {
        name: "missing-desktop-payload-fixtures",
        expected_issue_statuses: ["platform_missing"],
      },
      {
        name: "android-payload-order-drift",
        expected_issue_statuses: ["payload_trace_order_mismatch"],
      },
      {
        name: "ios-adapter-payload-kind-drift",
        expected_issue_statuses: ["adapter_payload_kind_mismatch", "payload_trace_mismatch"],
      },
      {
        name: "desktop-identifier-leak",
        expected_issue_statuses: ["forbidden_payload_field_present"],
      },
      {
        name: "android-os-handle-leak",
        expected_issue_statuses: ["forbidden_payload_field_present"],
      },
      {
        name: "missing-denied-payload-field",
        expected_issue_statuses: ["denied_payload_field_missing"],
      },
      {
        name: "missing-payload-source-marker",
        expected_issue_statuses: ["payload_source_marker_missing"],
      },
      {
        name: "forbidden-payload-source-os-handle",
        expected_issue_statuses: ["payload_source_forbidden_marker"],
      },
      {
        name: "public-server-marker-forbidden",
        expected_issue_statuses: ["public_server_marker_forbidden"],
      },
    ],
  };
}

function evaluateDependency(
  input: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureInput,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureIssue[],
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureEvaluation["dependency_status"] {
  const dependency = input.native_diagnostic_sink_platform_adapter_scenario_harness_evaluation;
  if (!dependency) {
    issues.push(issue(
      "native-diagnostic-sink-platform-adapter-scenario-harness",
      "native_diagnostic_sink_platform_adapter_scenario_harness_missing",
      "contact-warning diagnostic sink platform adapter payload fixtures require scenario harness evaluation",
    ));
    return "missing";
  }
  if (dependency.status !== "native_contact_warning_diagnostic_sink_platform_adapter_scenario_harness_ready") {
    issues.push(issue(
      "native-diagnostic-sink-platform-adapter-scenario-harness",
      "native_diagnostic_sink_platform_adapter_scenario_harness_not_ready",
      "contact-warning diagnostic sink platform adapter scenario harness must be ready before payload fixtures",
    ));
    return "not_ready";
  }
  return "native_contact_warning_diagnostic_sink_platform_adapter_scenario_harness_ready";
}

function evaluatePayloadTrace(
  declaration: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureDeclaration,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureIssue[],
) {
  if (!declaration.payloadTrace || declaration.payloadTrace.length === 0) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-fixtures", "payload_trace_missing", "contact-warning diagnostic sink platform adapter payload trace is missing", {
      platform: declaration.platform,
    }));
    return;
  }

  if (declaration.payloadTrace.length !== REQUIRED_PAYLOAD_TRACE.length) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-fixtures", "payload_trace_order_mismatch", "contact-warning diagnostic sink platform adapter payload trace length drifted", {
      platform: declaration.platform,
    }));
  }

  const expectedByIndex = new Map<number, DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTraceStep>(
    REQUIRED_PAYLOAD_TRACE.map((step) => [step.stepIndex, step]),
  );

  for (let index = 0; index < declaration.payloadTrace.length; index += 1) {
    const actual = declaration.payloadTrace[index]!;
    const expectedAtSlot = REQUIRED_PAYLOAD_TRACE[index];
    if (expectedAtSlot && actual.caseName !== expectedAtSlot.caseName) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-fixtures", "payload_trace_order_mismatch", "contact-warning diagnostic sink platform adapter payload trace order drifted", {
        platform: declaration.platform,
        scenario: actual.scenario,
        action: actual.action,
      }));
    }

    const expected = expectedByIndex.get(actual.stepIndex);
    if (!expected) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-fixtures", "payload_trace_order_mismatch", "contact-warning diagnostic sink platform adapter payload trace index is not canonical", {
        platform: declaration.platform,
        ref: String(actual.stepIndex),
      }));
      continue;
    }

    if (JSON.stringify(actual) !== JSON.stringify(expected)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-fixtures", "payload_trace_mismatch", "contact-warning diagnostic sink platform adapter payload trace drifted", {
        platform: declaration.platform,
        scenario: actual.scenario,
        action: actual.action,
      }));
    }

    if (actual.localOnly !== true || actual.dropWithoutExport !== true || actual.platformOutput !== "none") {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-fixtures", "payload_trace_policy_mismatch", "contact-warning diagnostic sink platform adapter payload must stay local and drop without platform output", {
        platform: declaration.platform,
        ref: `${actual.stepIndex}:${actual.caseName}`,
      }));
    }

    if (actual.request.kind !== expected.request.kind || actual.response.kind !== expected.response.kind) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-fixtures", "adapter_payload_kind_mismatch", "contact-warning diagnostic sink platform adapter payload kind drifted", {
        platform: declaration.platform,
        ref: `${actual.stepIndex}:${actual.caseName}`,
      }));
    }

    for (const field of actual.request.requiredFields) {
      if (!hasOwnRecursive(actual.request.canonical, field)) {
        issues.push(issue("native-diagnostic-sink-platform-adapter-payload-fixtures", "adapter_payload_required_field_missing", "contact-warning diagnostic sink platform adapter request payload is missing a required field", {
          platform: declaration.platform,
          ref: `${actual.stepIndex}:request:${field}`,
        }));
      }
    }
    for (const field of actual.response.requiredFields) {
      if (!hasOwnRecursive(actual.response.canonical, field)) {
        issues.push(issue("native-diagnostic-sink-platform-adapter-payload-fixtures", "adapter_payload_required_field_missing", "contact-warning diagnostic sink platform adapter response payload is missing a required field", {
          platform: declaration.platform,
          ref: `${actual.stepIndex}:response:${field}`,
        }));
      }
    }

    for (const field of ABSENT_PAYLOAD_FIELDS) {
      if (
        !actual.sensitiveFieldsAbsent.includes(field) ||
        actual.request.forbiddenFields.includes(field) !== true ||
        actual.response.forbiddenFields.includes(field) !== true ||
        hasOwnRecursive(actual.request.canonical, field) ||
        hasOwnRecursive(actual.response.canonical, field)
      ) {
        issues.push(issue("native-diagnostic-sink-platform-adapter-payload-fixtures", "forbidden_payload_field_present", `contact-warning diagnostic sink platform adapter payload must not expose ${field}`, {
          platform: declaration.platform,
          ref: `${actual.stepIndex}:${field}`,
        }));
      }
    }
  }
}

function evaluatePlatformDeclaration(
  declaration: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureDeclaration,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureIssue[],
) {
  const platform = declaration.platform;
  const nativePlatform = isNativePlatform(String(platform))
    ? (String(platform) as DeviceLifecycleContactWarningNativeActionPlatform)
    : null;

  if (declaration.v !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES_VERSION) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-fixtures", "payload_fixtures_version_mismatch", "contact-warning diagnostic sink platform adapter payload fixture version mismatch", { platform }));
  }
  if (declaration.kind !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES_KIND) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-fixtures", "payload_fixtures_kind_mismatch", "contact-warning diagnostic sink platform adapter payload fixture kind mismatch", { platform }));
  }
  if (declaration.fixtureName !== `phantom-${platform}-contact-warning-native-diagnostic-sink-platform-adapter-payload-fixtures`) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-fixtures", "payload_fixtures_name_mismatch", "contact-warning diagnostic sink platform adapter payload fixture name mismatch", { platform }));
  }
  if (declaration.dependsOnScenarioHarness !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS_KIND) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-fixtures", "dependency_mismatch", "contact-warning diagnostic sink platform adapter payload fixtures must depend on scenario harness", { platform }));
  }
  if (declaration.actionFixtureRef !== DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF) {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-fixtures", "action_fixture_ref_mismatch", "contact-warning diagnostic sink platform adapter payload fixtures must reference action fixture", { platform }));
  }
  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-fixtures", "network_or_mutation_allowed", "contact-warning diagnostic sink platform adapter payload fixtures must forbid network access and production mutation", { platform }));
  }
  if (declaration.persistentStorageWrites !== "forbidden") {
    issues.push(issue("native-diagnostic-sink-platform-adapter-payload-fixtures", "persistent_storage_write_allowed", "contact-warning diagnostic sink platform adapter payload fixtures must forbid persistent storage writes", { platform }));
  }

  if (nativePlatform) {
    if (JSON.stringify(declaration.scenarioHarness) !== JSON.stringify(scenarioHarness(nativePlatform))) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-fixtures", "scenario_harness_mismatch", "contact-warning diagnostic sink platform adapter payload fixtures must consume canonical scenario harness", { platform }));
    }
    if (JSON.stringify(declaration.bindings) !== JSON.stringify(PLATFORM_BINDINGS[nativePlatform])) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-fixtures", "binding_missing", "contact-warning diagnostic sink platform adapter payload fixture bindings drifted", { platform }));
    }
  }

  evaluatePayloadTrace(declaration, issues);

  for (const field of ABSENT_PAYLOAD_FIELDS) {
    if (!declaration.deniedPayloadFields.includes(field)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-fixtures", "denied_payload_field_missing", `contact-warning diagnostic sink platform adapter payload fixtures must deny ${field}`, {
        platform,
        ref: field,
      }));
    }
  }

  for (const sourceFile of REQUIRED_SOURCE_FILES) {
    if (!declaration.sourceFiles.includes(sourceFile)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-fixtures", "source_file_missing", `contact-warning diagnostic sink platform adapter payload fixtures must reference ${sourceFile}`, {
        platform,
        ref: sourceFile,
      }));
    }
  }

  for (const [guard, value] of Object.entries(declaration.guards)) {
    if (value !== true) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-fixtures", "payload_guard_missing", "contact-warning diagnostic sink platform adapter payload fixture guard is disabled", {
        platform,
        ref: guard,
      }));
    }
  }
}

function evaluatePlatformDeclarations(
  declarations: readonly DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureDeclaration[],
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureIssue[],
) {
  const seen = new Set<string>();
  for (const declaration of declarations) {
    if (!isNativePlatform(String(declaration.platform))) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-fixtures", "unsupported_platform", "contact-warning diagnostic sink platform adapter payload fixtures use an unsupported platform", {
        platform: declaration.platform,
      }));
      continue;
    }
    if (seen.has(declaration.platform)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-fixtures", "duplicate_platform", "contact-warning diagnostic sink platform adapter payload fixture platform is duplicated", {
        platform: declaration.platform,
      }));
    }
    seen.add(declaration.platform);
    evaluatePlatformDeclaration(declaration, issues);
  }

  for (const platform of DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS) {
    if (!seen.has(platform)) {
      issues.push(issue("native-diagnostic-sink-platform-adapter-payload-fixtures", "platform_missing", "contact-warning diagnostic sink platform adapter payload fixtures are missing a required platform", {
        platform,
      }));
    }
  }
}

function requireSource(
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureIssue[],
  component: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureComponent,
  source: string | undefined,
): string | null {
  if (!source) {
    issues.push(issue(component, "source_missing", "contact-warning diagnostic sink platform adapter payload source snapshot is missing"));
    return null;
  }
  return source;
}

function evaluateSources(
  sources: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureSourceSnapshot | undefined,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureIssue[],
) {
  const payloadSources = requireSource(issues, "payload-fixture-source", sources?.payload_fixture_sources);
  if (payloadSources) {
    for (const marker of REQUIRED_PAYLOAD_SOURCE_MARKERS) {
      if (!payloadSources.includes(marker)) {
        issues.push(issue("payload-fixture-source", "payload_source_marker_missing", "contact-warning diagnostic sink platform adapter payload source marker is missing", { ref: marker }));
      }
    }
    for (const marker of FORBIDDEN_PAYLOAD_SOURCE_MARKERS) {
      if (payloadSources.includes(marker)) {
        issues.push(issue("payload-fixture-source", "payload_source_forbidden_marker", "contact-warning diagnostic sink platform adapter payload source contains forbidden marker", { ref: marker }));
      }
    }
  }

  const serverSource = requireSource(issues, "current-public-server", sources?.current_public_server_source);
  if (serverSource) {
    for (const marker of FORBIDDEN_PUBLIC_SERVER_MARKERS) {
      if (serverSource.includes(marker)) {
        issues.push(issue("current-public-server", "public_server_marker_forbidden", "contact-warning diagnostic sink platform adapter payload fixtures must remain unmounted", { ref: marker }));
      }
    }
  }

  const protocolSource = requireSource(issues, "protocol-document", sources?.protocol_document_source);
  if (protocolSource) {
    for (const marker of REQUIRED_PROTOCOL_MARKERS) {
      if (!protocolSource.includes(marker)) {
        issues.push(issue("protocol-document", "protocol_marker_missing", "contact-warning diagnostic sink platform adapter payload protocol marker is missing", { ref: marker }));
      }
    }
  }

  const securitySource = requireSource(issues, "security-model", sources?.security_model_source);
  if (securitySource) {
    for (const marker of REQUIRED_SECURITY_MODEL_MARKERS) {
      if (!securitySource.includes(marker)) {
        issues.push(issue("security-model", "security_model_marker_missing", "contact-warning diagnostic sink platform adapter payload security marker is missing", { ref: marker }));
      }
    }
  }

  const verifySource = requireSource(issues, "verify-script", sources?.verify_script_source);
  if (verifySource && !verifySource.includes('["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-payload-fixtures"]')) {
    issues.push(issue("verify-script", "verify_preflight_missing", "full verify must run contact-warning diagnostic sink platform adapter payload fixtures preflight"));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources?.ci_workflow_source);
  if (ciSource) {
    if (!ciSource.includes("Run contact-warning native-diagnostic-sink-platform-adapter-payload-fixtures preflight")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must expose contact-warning diagnostic sink platform adapter payload fixtures as a named preflight"));
    }
    if (!ciSource.includes("npm run check:contact-warning-native-diagnostic-sink-platform-adapter-payload-fixtures")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must run contact-warning diagnostic sink platform adapter payload fixtures preflight"));
    }
  }

  const deploySource = requireSource(issues, "deploy-script", sources?.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must expose contact-warning diagnostic sink platform adapter payload fixtures override"));
    }
    if (!deploySource.includes("npm run check:contact-warning-native-diagnostic-sink-platform-adapter-payload-fixtures")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must run contact-warning diagnostic sink platform adapter payload fixtures preflight"));
    }
  }
}

export function evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures(
  input: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureInput,
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureEvaluation {
  const issues: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureIssue[] = [];
  const dependencyStatus = evaluateDependency(input, issues);

  evaluatePlatformDeclarations(input.payloadFixtures, issues);
  evaluateSources(input.sources, issues);

  if (issues.length === 0) {
    return {
      status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_fixtures_ready",
      dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_scenario_harness_ready",
      issues: [],
    };
  }

  return {
    status: "not_ready",
    dependency_status: dependencyStatus,
    issues,
  };
}
