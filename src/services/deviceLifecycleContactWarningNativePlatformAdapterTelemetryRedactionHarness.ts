import {
  DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF,
  DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS,
  type DeviceLifecycleContactWarningNativeActionKey,
  type DeviceLifecycleContactWarningNativeActionPlatform,
} from "./deviceLifecycleContactWarningNativeActionHarness.js";
import {
  DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FAILURE_ROLLBACK_HARNESS_KIND,
  createDeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackFixtureSet,
  createDeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarnessReferenceDeclarations,
  type DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackCase,
  type DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackEvaluation,
  type DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarnessDeclaration,
} from "./deviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarness.js";
import {
  type DeviceLifecycleContactWarningNativePlatformAdapterScenarioFinalState,
} from "./deviceLifecycleContactWarningNativePlatformAdapterScenarioHarness.js";
import {
  type DeviceLifecycleContactWarningNativeUiScenario,
} from "./deviceLifecycleContactWarningNativeUiStateContract.js";

export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_TELEMETRY_REDACTION_HARNESS_VERSION = 1;
export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_TELEMETRY_REDACTION_HARNESS_KIND =
  "device-lifecycle-contact-warning-native-platform-adapter-telemetry-redaction-harness";
export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_TELEMETRY_REDACTION_HARNESS_FIXTURE_KIND =
  "device-lifecycle-contact-warning-native-platform-adapter-telemetry-redaction-harness-fixtures";

export interface DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionCase {
  caseName: string;
  scenario: DeviceLifecycleContactWarningNativeUiScenario | string;
  action: DeviceLifecycleContactWarningNativeActionKey | string;
  sourceFailureCaseName: string;
  sourceReplayCaseName: string;
  sourceScenarioPayloadTraceRef: string;
  expectedIdempotencyKeyHashRef: string;
  telemetryEventName: string;
  diagnosticPayloadKind: "redacted_local_contact_warning_failure_diagnostic" | string;
  severity: "info" | "warn";
  safeFields: readonly string[];
  redactedFields: readonly string[];
  idempotencyKeyHandling: "redacted_local_hash_ref_only" | string;
  diagnosticEnvelopeHandling: "metadata_only_no_failure_payload_export" | string;
  rollbackStateHandling: string;
  firstFinalState: DeviceLifecycleContactWarningNativePlatformAdapterScenarioFinalState;
  failureFinalState: DeviceLifecycleContactWarningNativePlatformAdapterScenarioFinalState;
  localOnly: boolean;
  deterministicEvent: boolean;
  boundedPayload: boolean;
  redactionRequired: boolean;
  noExport: boolean;
  noOsTelemetry: boolean;
  noNetworkRequests: boolean;
  noPersistentStorageWrites: boolean;
  noProductionMutation: boolean;
  noServerLifecycleMutation: boolean;
  noIdentifierFields: boolean;
  noKeyMaterial: boolean;
  noPrivateKeyMaterial: boolean;
  noTelegramAuthArtifact: boolean;
  noFailurePayloadExport: boolean;
  noConsoleDump: boolean;
  noClipboardExport: boolean;
  noCrashPayloadExport: boolean;
  noSilentTrustUpdate: boolean;
  rollbackStatePreserved: boolean;
  blocksSendPreserved: boolean;
  resolvedDoesNotReopen: boolean;
  seenOnlyDoesNotResolve: boolean;
  storageFailureStaysBlocked: boolean;
  sensitiveFieldsAbsent: readonly string[];
}

export interface DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionBindings {
  failureRollbackHarnessSourceFile: string;
  telemetryRedactionHarnessSourceFile: string;
  sharedTelemetryRedactionHarnessRef: string;
  failureRollbackHarnessRef: string;
  telemetryRedactionInterface: string;
  telemetryContractRef: string;
}

export interface DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionGuards {
  failureRollbackHarnessRequired: boolean;
  telemetryCasesMirrorFailureCases: boolean;
  idempotencyKeysRedacted: boolean;
  deterministicEventsOnly: boolean;
  boundedPayloads: boolean;
  localInProcessOnly: boolean;
  redactionRequired: boolean;
  noExport: boolean;
  noOsTelemetry: boolean;
  noNetworkRequests: boolean;
  noPersistentStorageWrites: boolean;
  noProductionMutation: boolean;
  noServerLifecycleMutation: boolean;
  noIdentifiers: boolean;
  noKeyMaterial: boolean;
  noPrivateKeyMaterial: boolean;
  noTelegramAuthArtifacts: boolean;
  noFailurePayloadExport: boolean;
  noConsoleDump: boolean;
  noClipboardExport: boolean;
  noCrashPayloadExport: boolean;
  noSilentTrustUpdate: boolean;
  rollbackStatePreserved: boolean;
  noBackgroundUpload: boolean;
}

export interface DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarnessDeclaration {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_TELEMETRY_REDACTION_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_TELEMETRY_REDACTION_HARNESS_KIND | string;
  platform: DeviceLifecycleContactWarningNativeActionPlatform | string;
  dependsOnFailureRollbackHarness:
    typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FAILURE_ROLLBACK_HARNESS_KIND | string;
  actionFixtureRef: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF | string;
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  persistentStorageWrites: "forbidden" | "allowed";
  telegramInitData: "forbidden" | "allowed";
  privateKeyMaterial: "forbidden" | "allowed";
  failureRollbackHarness: DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarnessDeclaration;
  telemetryCases: readonly DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionCase[];
  forbiddenTelemetryActions: readonly string[];
  forbiddenTelemetryFields: readonly string[];
  telemetrySemantics: readonly string[];
  platformTelemetryAdapters: readonly string[];
  bindings: DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionBindings;
  guards: DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionGuards;
}

export type DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionIssueStatus =
  | "native_platform_adapter_failure_rollback_harness_missing"
  | "native_platform_adapter_failure_rollback_harness_not_ready"
  | "telemetry_redaction_harness_version_mismatch"
  | "telemetry_redaction_harness_kind_mismatch"
  | "dependency_mismatch"
  | "action_fixture_ref_mismatch"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "network_or_mutation_allowed"
  | "persistent_storage_write_allowed"
  | "telegram_init_data_allowed"
  | "private_key_material_allowed"
  | "failure_rollback_harness_mismatch"
  | "telemetry_case_missing"
  | "telemetry_case_order_mismatch"
  | "telemetry_case_mismatch"
  | "telemetry_policy_mismatch"
  | "telemetry_redaction_missing"
  | "telemetry_sensitive_field_present"
  | "telemetry_export_present"
  | "telemetry_os_telemetry_present"
  | "telemetry_mutation_present"
  | "telemetry_identifier_present"
  | "forbidden_telemetry_action_missing"
  | "forbidden_telemetry_action_allowed"
  | "telemetry_semantic_missing"
  | "platform_telemetry_adapter_missing"
  | "binding_missing"
  | "telemetry_redaction_guard_missing";

export type DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionComponent =
  | "native-platform-adapter-failure-rollback-harness"
  | "platform-adapter-telemetry-redaction-harness";

export interface DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionIssue {
  component: DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionComponent;
  status: DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionIssueStatus;
  detail: string;
  platform?: DeviceLifecycleContactWarningNativeActionPlatform | string;
  scenario?: DeviceLifecycleContactWarningNativeUiScenario | string;
  action?: DeviceLifecycleContactWarningNativeActionKey | string;
  ref?: string;
}

export interface DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionInput {
  telemetryRedactionHarnesses: readonly DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarnessDeclaration[];
  native_platform_adapter_failure_rollback_harness_evaluation?:
    DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackEvaluation;
}

export type DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionEvaluation =
  | {
      status: "native_contact_warning_platform_adapter_telemetry_redaction_harness_ready";
      dependency_status: "native_contact_warning_platform_adapter_failure_rollback_harness_ready";
      issues: [];
    }
  | {
      status: "not_ready";
      dependency_status: "missing" | "not_ready" | "native_contact_warning_platform_adapter_failure_rollback_harness_ready";
      issues: DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionIssue[];
    };

export interface DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionNegativeCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionIssueStatus[];
}

export interface DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionFixtureSet {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_TELEMETRY_REDACTION_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_TELEMETRY_REDACTION_HARNESS_FIXTURE_KIND;
  required_dependency_status: "native_contact_warning_platform_adapter_failure_rollback_harness_ready";
  required_platforms: readonly DeviceLifecycleContactWarningNativeActionPlatform[];
  required_failure_cases: readonly DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackCase[];
  required_telemetry_cases: readonly DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionCase[];
  forbidden_telemetry_actions: readonly string[];
  denied_telemetry_fields: readonly string[];
  required_telemetry_semantics: readonly string[];
  required_platform_telemetry_adapters:
    Readonly<Record<DeviceLifecycleContactWarningNativeActionPlatform, readonly string[]>>;
  negative_fixture_cases: readonly DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionNegativeCase[];
}

const FAILURE_FIXTURE_SET = createDeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackFixtureSet();
const REQUIRED_FAILURE_CASES = FAILURE_FIXTURE_SET.required_failure_cases;

const SAFE_TELEMETRY_FIELDS = [
  "event_name",
  "platform",
  "case_name",
  "scenario",
  "action",
  "ui_state",
  "status",
  "severity",
  "retry_policy",
  "rollback_state",
  "redaction_version",
  "idempotency_key_hash_scope",
] as const;

const REDACTED_TELEMETRY_FIELDS = [
  ...FAILURE_FIXTURE_SET.denied_failure_fields,
  "raw_idempotency_key",
  "raw_warning_id",
  "raw_account_id",
  "raw_device_id",
  "raw_user_id",
  "raw_session_id",
  "public_key",
  "private_key",
  "signing_private_key",
  "identity_private_key",
  "telegram_init_data",
  "telegram_user_id",
  "bot_token",
  "ip_address",
  "user_agent",
  "failure_payload",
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

const FORBIDDEN_TELEMETRY_ACTIONS = [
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
  "server_lifecycle_mutation",
  "silent_trust_update",
  "identifier_export",
  "key_material_export",
  "telegram_auth_export",
  "failure_payload_export",
  "raw_idempotency_key_export",
] as const;

const REQUIRED_TELEMETRY_SEMANTICS = [
  "contact-warning platform adapter telemetry is local-only",
  "failure/rollback harness is required before telemetry/redaction harness",
  "telemetry cases mirror failure/rollback cases",
  "idempotency keys are redacted to local hash references",
  "diagnostic payloads are metadata-only",
  "rollback state is preserved in diagnostics without reopening warnings",
  "no OS telemetry export",
  "no network request on telemetry",
  "no server lifecycle mutation on telemetry",
  "no persistent telemetry write",
  "no Telegram init data on telemetry",
  "no private key material on telemetry",
  "no raw identifiers on telemetry",
  "no failure payload export",
] as const;

const REQUIRED_PLATFORM_TELEMETRY_ADAPTERS: Readonly<Record<
  DeviceLifecycleContactWarningNativeActionPlatform,
  readonly string[]
>> = {
  android: [
    "AndroidContactWarningPlatformAdapterTelemetryRedactionHarness",
    "AndroidContactWarningRedactedTelemetryEventBuilder",
    "AndroidContactWarningLocalDiagnosticSink",
  ],
  ios: [
    "IosContactWarningPlatformAdapterTelemetryRedactionHarness",
    "IosContactWarningRedactedTelemetryEventBuilder",
    "IosContactWarningLocalDiagnosticSink",
  ],
  desktop: [
    "DesktopContactWarningPlatformAdapterTelemetryRedactionHarness",
    "DesktopContactWarningRedactedTelemetryEventBuilder",
    "DesktopContactWarningLocalDiagnosticSink",
  ],
};

const PLATFORM_TELEMETRY_SOURCE_FILES: Record<DeviceLifecycleContactWarningNativeActionPlatform, string> = {
  android: "native/android/contact-warning/contactWarningNativePlatformAdapterTelemetryRedactionHarness.mjs",
  ios: "native/ios/contact-warning/contactWarningNativePlatformAdapterTelemetryRedactionHarness.mjs",
  desktop: "native/desktop/contact-warning/contactWarningNativePlatformAdapterTelemetryRedactionHarness.mjs",
};

const PLATFORM_FAILURE_ROLLBACK_SOURCE_FILES: Record<DeviceLifecycleContactWarningNativeActionPlatform, string> = {
  android: "native/android/contact-warning/contactWarningNativePlatformAdapterFailureRollbackHarness.mjs",
  ios: "native/ios/contact-warning/contactWarningNativePlatformAdapterFailureRollbackHarness.mjs",
  desktop: "native/desktop/contact-warning/contactWarningNativePlatformAdapterFailureRollbackHarness.mjs",
};

const PLATFORM_TELEMETRY_INTERFACES: Record<DeviceLifecycleContactWarningNativeActionPlatform, string> = {
  android: "AndroidContactWarningPlatformAdapterTelemetryRedactionHarness",
  ios: "IosContactWarningPlatformAdapterTelemetryRedactionHarness",
  desktop: "DesktopContactWarningPlatformAdapterTelemetryRedactionHarness",
};

function telemetryCaseFromFailure(
  failure: DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackCase,
): DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionCase {
  return {
    caseName: `redacted_${failure.caseName}`,
    scenario: failure.scenario,
    action: failure.action,
    sourceFailureCaseName: failure.caseName,
    sourceReplayCaseName: failure.sourceReplayCaseName,
    sourceScenarioPayloadTraceRef: failure.sourceScenarioPayloadTraceRef,
    expectedIdempotencyKeyHashRef: `local_hash_ref:${failure.expectedIdempotencyKey}`,
    telemetryEventName: `contact_warning.platform_adapter.${failure.action}.redacted_failure`,
    diagnosticPayloadKind: "redacted_local_contact_warning_failure_diagnostic",
    severity: failure.storageFailureStaysBlocked ? "warn" : "info",
    safeFields: SAFE_TELEMETRY_FIELDS,
    redactedFields: REDACTED_TELEMETRY_FIELDS,
    idempotencyKeyHandling: "redacted_local_hash_ref_only",
    diagnosticEnvelopeHandling: "metadata_only_no_failure_payload_export",
    rollbackStateHandling: failure.expectedRollbackState,
    firstFinalState: { ...failure.firstFinalState },
    failureFinalState: { ...failure.failureFinalState },
    localOnly: true,
    deterministicEvent: true,
    boundedPayload: true,
    redactionRequired: true,
    noExport: true,
    noOsTelemetry: true,
    noNetworkRequests: true,
    noPersistentStorageWrites: true,
    noProductionMutation: true,
    noServerLifecycleMutation: true,
    noIdentifierFields: true,
    noKeyMaterial: true,
    noPrivateKeyMaterial: true,
    noTelegramAuthArtifact: true,
    noFailurePayloadExport: true,
    noConsoleDump: true,
    noClipboardExport: true,
    noCrashPayloadExport: true,
    noSilentTrustUpdate: true,
    rollbackStatePreserved: true,
    blocksSendPreserved: failure.blocksSendPreserved,
    resolvedDoesNotReopen: failure.resolvedDoesNotReopen,
    seenOnlyDoesNotResolve: failure.seenOnlyDoesNotResolve,
    storageFailureStaysBlocked: failure.storageFailureStaysBlocked,
    sensitiveFieldsAbsent: REDACTED_TELEMETRY_FIELDS,
  };
}

const REQUIRED_TELEMETRY_CASES: readonly DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionCase[] =
  REQUIRED_FAILURE_CASES.map(telemetryCaseFromFailure);

function cloneTelemetryCase(
  telemetry: DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionCase,
): DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionCase {
  return {
    ...telemetry,
    safeFields: [...telemetry.safeFields],
    redactedFields: [...telemetry.redactedFields],
    firstFinalState: { ...telemetry.firstFinalState },
    failureFinalState: { ...telemetry.failureFinalState },
    sensitiveFieldsAbsent: [...telemetry.sensitiveFieldsAbsent],
  };
}

function failureRollbackHarness(
  platform: DeviceLifecycleContactWarningNativeActionPlatform,
): DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarnessDeclaration {
  const declaration = createDeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarnessReferenceDeclarations()
    .find((candidate) => candidate.platform === platform);
  if (!declaration) {
    throw new Error(`missing contact-warning platform adapter failure/rollback declaration: ${platform}`);
  }
  return declaration;
}

function telemetryBindings(
  platform: DeviceLifecycleContactWarningNativeActionPlatform,
): DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionBindings {
  return {
    failureRollbackHarnessSourceFile: PLATFORM_FAILURE_ROLLBACK_SOURCE_FILES[platform],
    telemetryRedactionHarnessSourceFile: PLATFORM_TELEMETRY_SOURCE_FILES[platform],
    sharedTelemetryRedactionHarnessRef:
      "native/shared/contact-warning/contactWarningNativePlatformAdapterTelemetryRedactionHarness.mjs",
    failureRollbackHarnessRef: PLATFORM_FAILURE_ROLLBACK_SOURCE_FILES[platform],
    telemetryRedactionInterface: PLATFORM_TELEMETRY_INTERFACES[platform],
    telemetryContractRef: "docs/PROTOCOL.md#contact-lifecycle-warnings",
  };
}

function platformDeclaration(
  platform: DeviceLifecycleContactWarningNativeActionPlatform,
): DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarnessDeclaration {
  return {
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_TELEMETRY_REDACTION_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_TELEMETRY_REDACTION_HARNESS_KIND,
    platform,
    dependsOnFailureRollbackHarness:
      "device-lifecycle-contact-warning-native-platform-adapter-failure-rollback-harness",
    actionFixtureRef: DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF,
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    telegramInitData: "forbidden",
    privateKeyMaterial: "forbidden",
    failureRollbackHarness: failureRollbackHarness(platform),
    telemetryCases: REQUIRED_TELEMETRY_CASES.map(cloneTelemetryCase),
    forbiddenTelemetryActions: FORBIDDEN_TELEMETRY_ACTIONS,
    forbiddenTelemetryFields: REDACTED_TELEMETRY_FIELDS,
    telemetrySemantics: REQUIRED_TELEMETRY_SEMANTICS,
    platformTelemetryAdapters: REQUIRED_PLATFORM_TELEMETRY_ADAPTERS[platform],
    bindings: telemetryBindings(platform),
    guards: {
      failureRollbackHarnessRequired: true,
      telemetryCasesMirrorFailureCases: true,
      idempotencyKeysRedacted: true,
      deterministicEventsOnly: true,
      boundedPayloads: true,
      localInProcessOnly: true,
      redactionRequired: true,
      noExport: true,
      noOsTelemetry: true,
      noNetworkRequests: true,
      noPersistentStorageWrites: true,
      noProductionMutation: true,
      noServerLifecycleMutation: true,
      noIdentifiers: true,
      noKeyMaterial: true,
      noPrivateKeyMaterial: true,
      noTelegramAuthArtifacts: true,
      noFailurePayloadExport: true,
      noConsoleDump: true,
      noClipboardExport: true,
      noCrashPayloadExport: true,
      noSilentTrustUpdate: true,
      rollbackStatePreserved: true,
      noBackgroundUpload: true,
    },
  };
}

export function createDeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarnessReferenceDeclarations():
  DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarnessDeclaration[] {
  return DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS.map(platformDeclaration);
}

export function createDeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionFixtureSet():
  DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_TELEMETRY_REDACTION_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_TELEMETRY_REDACTION_HARNESS_FIXTURE_KIND,
    required_dependency_status: "native_contact_warning_platform_adapter_failure_rollback_harness_ready",
    required_platforms: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS,
    required_failure_cases: REQUIRED_FAILURE_CASES,
    required_telemetry_cases: REQUIRED_TELEMETRY_CASES.map(cloneTelemetryCase),
    forbidden_telemetry_actions: FORBIDDEN_TELEMETRY_ACTIONS,
    denied_telemetry_fields: REDACTED_TELEMETRY_FIELDS,
    required_telemetry_semantics: REQUIRED_TELEMETRY_SEMANTICS,
    required_platform_telemetry_adapters: REQUIRED_PLATFORM_TELEMETRY_ADAPTERS,
    negative_fixture_cases: [
      {
        name: "missing-platform-adapter-failure-rollback",
        expected_issue_statuses: ["native_platform_adapter_failure_rollback_harness_missing"],
      },
      {
        name: "platform-adapter-failure-rollback-not-ready",
        expected_issue_statuses: ["native_platform_adapter_failure_rollback_harness_not_ready"],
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
        expected_issue_statuses: ["telemetry_export_present", "telemetry_policy_mismatch"],
      },
      {
        name: "android-os-telemetry-on-telemetry",
        expected_issue_statuses: ["telemetry_os_telemetry_present", "telemetry_policy_mismatch"],
      },
      {
        name: "ios-private-key-redaction-missing",
        expected_issue_statuses: ["telemetry_redaction_missing", "telemetry_policy_mismatch"],
      },
      {
        name: "failure-rollback-harness-drift",
        expected_issue_statuses: ["failure_rollback_harness_mismatch"],
      },
      {
        name: "guard-disabled",
        expected_issue_statuses: ["telemetry_redaction_guard_missing"],
      },
    ],
  };
}

function issue(
  component: DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionComponent,
  status: DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionIssueStatus,
  detail: string,
  extras: Partial<Omit<DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionIssue, "component" | "status" | "detail">> = {},
): DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionIssue {
  return { component, status, detail, ...extras };
}

function isNativePlatform(value: string): value is DeviceLifecycleContactWarningNativeActionPlatform {
  return DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS.includes(
    value as DeviceLifecycleContactWarningNativeActionPlatform,
  );
}

function evaluateDependency(
  input: DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionInput,
  issues: DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionIssue[],
): DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionEvaluation["dependency_status"] {
  const dependency = input.native_platform_adapter_failure_rollback_harness_evaluation;
  if (!dependency) {
    issues.push(issue(
      "native-platform-adapter-failure-rollback-harness",
      "native_platform_adapter_failure_rollback_harness_missing",
      "contact-warning platform adapter telemetry/redaction harness requires failure/rollback evaluation",
    ));
    return "missing";
  }
  if (dependency.status !== "native_contact_warning_platform_adapter_failure_rollback_harness_ready") {
    issues.push(issue(
      "native-platform-adapter-failure-rollback-harness",
      "native_platform_adapter_failure_rollback_harness_not_ready",
      "contact-warning platform adapter failure/rollback must be ready before telemetry/redaction harness is accepted",
    ));
    return "not_ready";
  }
  return "native_contact_warning_platform_adapter_failure_rollback_harness_ready";
}

function telemetryCasePolicyIssues(
  telemetry: DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionCase,
): DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionIssueStatus[] {
  const statuses = new Set<DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionIssueStatus>();
  if (!telemetry.localOnly || !telemetry.deterministicEvent || !telemetry.boundedPayload) {
    statuses.add("telemetry_policy_mismatch");
  }
  if (!telemetry.redactionRequired || telemetry.idempotencyKeyHandling !== "redacted_local_hash_ref_only") {
    statuses.add("telemetry_redaction_missing");
  }
  if (telemetry.diagnosticEnvelopeHandling !== "metadata_only_no_failure_payload_export") {
    statuses.add("telemetry_redaction_missing");
  }
  if (!telemetry.noExport || !telemetry.noFailurePayloadExport || !telemetry.noConsoleDump || !telemetry.noClipboardExport || !telemetry.noCrashPayloadExport) {
    statuses.add("telemetry_export_present");
    statuses.add("telemetry_policy_mismatch");
  }
  if (!telemetry.noOsTelemetry) {
    statuses.add("telemetry_os_telemetry_present");
    statuses.add("telemetry_policy_mismatch");
  }
  if (!telemetry.noNetworkRequests || !telemetry.noProductionMutation || !telemetry.noServerLifecycleMutation || !telemetry.noPersistentStorageWrites || !telemetry.noSilentTrustUpdate) {
    statuses.add("telemetry_mutation_present");
    statuses.add("telemetry_policy_mismatch");
  }
  if (!telemetry.noIdentifierFields) {
    statuses.add("telemetry_identifier_present");
    statuses.add("telemetry_policy_mismatch");
  }
  if (!telemetry.noKeyMaterial || !telemetry.noPrivateKeyMaterial || !telemetry.noTelegramAuthArtifact) {
    statuses.add("telemetry_redaction_missing");
    statuses.add("telemetry_policy_mismatch");
  }
  if (!telemetry.rollbackStatePreserved || !telemetry.blocksSendPreserved || !telemetry.resolvedDoesNotReopen || !telemetry.seenOnlyDoesNotResolve || !telemetry.storageFailureStaysBlocked) {
    statuses.add("telemetry_policy_mismatch");
  }
  if (telemetry.firstFinalState.verificationSeenOnly && telemetry.failureFinalState.warningResolved) {
    statuses.add("telemetry_policy_mismatch");
  }
  if (telemetry.firstFinalState.storageFailureBlocked && telemetry.failureFinalState.warningResolved) {
    statuses.add("telemetry_policy_mismatch");
  }
  if (telemetry.firstFinalState.warningResolved && telemetry.failureFinalState.warningResolved !== true) {
    statuses.add("telemetry_policy_mismatch");
  }
  for (const field of REDACTED_TELEMETRY_FIELDS) {
    if (telemetry.safeFields.includes(field)) {
      statuses.add("telemetry_sensitive_field_present");
    }
  }
  return [...statuses];
}

function evaluateTelemetryCases(
  declaration: DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarnessDeclaration,
  issues: DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionIssue[],
) {
  for (let index = 0; index < REQUIRED_TELEMETRY_CASES.length; index += 1) {
    const required = REQUIRED_TELEMETRY_CASES[index]!;
    const sameSlot = declaration.telemetryCases[index];
    if (sameSlot && sameSlot.caseName !== required.caseName) {
      issues.push(issue("platform-adapter-telemetry-redaction-harness", "telemetry_case_order_mismatch", "contact-warning telemetry/redaction case order drifted", {
        platform: declaration.platform,
        scenario: required.scenario,
      }));
    }
    const declared = declaration.telemetryCases.find((telemetry) => telemetry.caseName === required.caseName);
    if (!declared) {
      issues.push(issue("platform-adapter-telemetry-redaction-harness", "telemetry_case_missing", "contact-warning telemetry/redaction case is missing", {
        platform: declaration.platform,
        scenario: required.scenario,
      }));
      continue;
    }
    if (JSON.stringify(declared) !== JSON.stringify(required)) {
      issues.push(issue("platform-adapter-telemetry-redaction-harness", "telemetry_case_mismatch", "contact-warning telemetry/redaction case drifted", {
        platform: declaration.platform,
        scenario: required.scenario,
      }));
    }
    for (const status of telemetryCasePolicyIssues(declared)) {
      issues.push(issue("platform-adapter-telemetry-redaction-harness", status, "contact-warning telemetry/redaction policy is unsafe", {
        platform: declaration.platform,
        scenario: declared.scenario,
      }));
    }
    for (const field of REDACTED_TELEMETRY_FIELDS) {
      if (!declared.redactedFields.includes(field) || !declared.sensitiveFieldsAbsent.includes(field)) {
        issues.push(issue("platform-adapter-telemetry-redaction-harness", "telemetry_redaction_missing", "contact-warning telemetry/redaction is missing a denied field", {
          platform: declaration.platform,
          scenario: declared.scenario,
          ref: field,
        }));
      }
      if (declared.safeFields.includes(field)) {
        issues.push(issue("platform-adapter-telemetry-redaction-harness", "telemetry_sensitive_field_present", "contact-warning telemetry safe fields include sensitive data", {
          platform: declaration.platform,
          scenario: declared.scenario,
          ref: field,
        }));
      }
    }
  }
}

function evaluatePlatformDeclaration(
  declaration: DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarnessDeclaration,
  issues: DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionIssue[],
) {
  if (declaration.v !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_TELEMETRY_REDACTION_HARNESS_VERSION) {
    issues.push(issue("platform-adapter-telemetry-redaction-harness", "telemetry_redaction_harness_version_mismatch", "contact-warning telemetry/redaction harness version mismatch", { platform: declaration.platform }));
  }
  if (declaration.kind !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_TELEMETRY_REDACTION_HARNESS_KIND) {
    issues.push(issue("platform-adapter-telemetry-redaction-harness", "telemetry_redaction_harness_kind_mismatch", "contact-warning telemetry/redaction harness kind mismatch", { platform: declaration.platform }));
  }
  if (declaration.dependsOnFailureRollbackHarness !== "device-lifecycle-contact-warning-native-platform-adapter-failure-rollback-harness") {
    issues.push(issue("platform-adapter-telemetry-redaction-harness", "dependency_mismatch", "contact-warning telemetry/redaction harness must depend on failure/rollback harness", { platform: declaration.platform }));
  }
  if (declaration.actionFixtureRef !== DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF) {
    issues.push(issue("platform-adapter-telemetry-redaction-harness", "action_fixture_ref_mismatch", "contact-warning telemetry/redaction harness must reference the action fixture", { platform: declaration.platform }));
  }
  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(issue("platform-adapter-telemetry-redaction-harness", "network_or_mutation_allowed", "contact-warning telemetry/redaction harness must forbid network access and production mutation", { platform: declaration.platform }));
  }
  if (declaration.persistentStorageWrites !== "forbidden") {
    issues.push(issue("platform-adapter-telemetry-redaction-harness", "persistent_storage_write_allowed", "contact-warning telemetry/redaction harness must forbid persistent storage writes", { platform: declaration.platform }));
  }
  if (declaration.telegramInitData !== "forbidden") {
    issues.push(issue("platform-adapter-telemetry-redaction-harness", "telegram_init_data_allowed", "contact-warning telemetry/redaction harness must not carry Telegram init data", { platform: declaration.platform }));
  }
  if (declaration.privateKeyMaterial !== "forbidden") {
    issues.push(issue("platform-adapter-telemetry-redaction-harness", "private_key_material_allowed", "contact-warning telemetry/redaction harness must not carry private key material", { platform: declaration.platform }));
  }

  if (isNativePlatform(String(declaration.platform))) {
    const platform = String(declaration.platform) as DeviceLifecycleContactWarningNativeActionPlatform;
    if (JSON.stringify(declaration.failureRollbackHarness) !== JSON.stringify(failureRollbackHarness(platform))) {
      issues.push(issue("platform-adapter-telemetry-redaction-harness", "failure_rollback_harness_mismatch", "contact-warning telemetry/redaction failure/rollback harness drifted", { platform }));
    }
    for (const adapter of REQUIRED_PLATFORM_TELEMETRY_ADAPTERS[platform]) {
      if (!declaration.platformTelemetryAdapters.includes(adapter)) {
        issues.push(issue("platform-adapter-telemetry-redaction-harness", "platform_telemetry_adapter_missing", "contact-warning platform telemetry adapter marker is missing", {
          platform,
          ref: adapter,
        }));
      }
    }
    for (const [key, value] of Object.entries(telemetryBindings(platform))) {
      if (declaration.bindings[key as keyof DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionBindings] !== value) {
        issues.push(issue("platform-adapter-telemetry-redaction-harness", "binding_missing", "contact-warning platform telemetry/redaction binding drifted", {
          platform,
          ref: key,
        }));
      }
    }
  }

  evaluateTelemetryCases(declaration, issues);

  for (const action of FORBIDDEN_TELEMETRY_ACTIONS) {
    if (!declaration.forbiddenTelemetryActions.includes(action)) {
      issues.push(issue("platform-adapter-telemetry-redaction-harness", "forbidden_telemetry_action_missing", "contact-warning forbidden telemetry action is missing", {
        platform: declaration.platform,
        ref: action,
      }));
    }
  }

  for (const action of declaration.forbiddenTelemetryActions) {
    if (!(FORBIDDEN_TELEMETRY_ACTIONS as readonly string[]).includes(action)) {
      issues.push(issue("platform-adapter-telemetry-redaction-harness", "forbidden_telemetry_action_allowed", "contact-warning telemetry/redaction harness contains an unknown forbidden action marker", {
        platform: declaration.platform,
        ref: action,
      }));
    }
  }

  for (const field of REDACTED_TELEMETRY_FIELDS) {
    if (!declaration.forbiddenTelemetryFields.includes(field)) {
      issues.push(issue("platform-adapter-telemetry-redaction-harness", "telemetry_redaction_missing", "contact-warning telemetry/redaction forbidden field is missing", {
        platform: declaration.platform,
        ref: field,
      }));
    }
  }

  for (const semantic of REQUIRED_TELEMETRY_SEMANTICS) {
    if (!declaration.telemetrySemantics.includes(semantic)) {
      issues.push(issue("platform-adapter-telemetry-redaction-harness", "telemetry_semantic_missing", "contact-warning telemetry/redaction semantic is missing", {
        platform: declaration.platform,
        ref: semantic,
      }));
    }
  }

  for (const [guard, value] of Object.entries(declaration.guards)) {
    if (value !== true) {
      issues.push(issue("platform-adapter-telemetry-redaction-harness", "telemetry_redaction_guard_missing", "contact-warning telemetry/redaction guard is disabled", {
        platform: declaration.platform,
        ref: guard,
      }));
    }
  }
}

export function evaluateDeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarness(
  input: DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionInput,
): DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionEvaluation {
  const issues: DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionIssue[] = [];
  const dependencyStatus = evaluateDependency(input, issues);
  const seenPlatforms = new Set<string>();

  for (const declaration of input.telemetryRedactionHarnesses) {
    const platform = String(declaration.platform);
    if (!isNativePlatform(platform)) {
      issues.push(issue("platform-adapter-telemetry-redaction-harness", "unsupported_platform", "contact-warning telemetry/redaction harness uses an unsupported platform", { platform }));
    } else if (seenPlatforms.has(platform)) {
      issues.push(issue("platform-adapter-telemetry-redaction-harness", "duplicate_platform", "contact-warning telemetry/redaction harness platform is duplicated", { platform }));
    } else {
      seenPlatforms.add(platform);
    }
    evaluatePlatformDeclaration(declaration, issues);
  }

  for (const platform of DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS) {
    if (!seenPlatforms.has(platform)) {
      issues.push(issue("platform-adapter-telemetry-redaction-harness", "platform_missing", "contact-warning telemetry/redaction harness is missing a required platform", { platform }));
    }
  }

  if (issues.length === 0) {
    return {
      status: "native_contact_warning_platform_adapter_telemetry_redaction_harness_ready",
      dependency_status: "native_contact_warning_platform_adapter_failure_rollback_harness_ready",
      issues: [],
    };
  }
  return {
    status: "not_ready",
    dependency_status: dependencyStatus,
    issues,
  };
}
