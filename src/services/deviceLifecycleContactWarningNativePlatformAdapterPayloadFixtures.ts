import {
  DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF,
  DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS,
  type DeviceLifecycleContactWarningNativeActionKey,
  type DeviceLifecycleContactWarningNativeActionPlatform,
} from "./deviceLifecycleContactWarningNativeActionHarness.js";
import {
  createDeviceLifecycleContactWarningNativePlatformAdapterFacadeFixtureSet,
  type DeviceLifecycleContactWarningNativePlatformAdapterOperation,
  type DeviceLifecycleContactWarningNativePlatformAdapterOperationContract,
} from "./deviceLifecycleContactWarningNativePlatformAdapterFacade.js";
import {
  DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_SCENARIO_HARNESS_KIND,
  createDeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessFixtureSet,
  createDeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessReferenceDeclarations,
  type DeviceLifecycleContactWarningNativePlatformAdapterScenarioFinalState,
  type DeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessDeclaration,
  type DeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessEvaluation,
  type DeviceLifecycleContactWarningNativePlatformAdapterScenarioTrace,
} from "./deviceLifecycleContactWarningNativePlatformAdapterScenarioHarness.js";
import {
  type DeviceLifecycleContactWarningNativeUiScenario,
} from "./deviceLifecycleContactWarningNativeUiStateContract.js";

export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_PAYLOAD_FIXTURES_VERSION = 1;
export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_PAYLOAD_FIXTURES_KIND =
  "device-lifecycle-contact-warning-native-platform-adapter-payload-fixtures";
export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_PAYLOAD_FIXTURES_FIXTURE_KIND =
  "device-lifecycle-contact-warning-native-platform-adapter-payload-fixtures-fixtures";

export interface DeviceLifecycleContactWarningNativePlatformAdapterPayloadSchemaExample {
  kind: string;
  requiredFields: readonly string[];
  forbiddenFields: readonly string[];
  canonical: Record<string, unknown>;
}

export interface DeviceLifecycleContactWarningNativePlatformAdapterOperationPayloadSchema {
  operation: DeviceLifecycleContactWarningNativePlatformAdapterOperation | string;
  sourceOperationKind: DeviceLifecycleContactWarningNativePlatformAdapterOperationContract["operationKind"] | string;
  localStorageScope: DeviceLifecycleContactWarningNativePlatformAdapterOperationContract["localStorageScope"] | string;
  writesLocalStorage: DeviceLifecycleContactWarningNativePlatformAdapterOperationContract["writesLocalStorage"] | string;
  requiresExplicitConfirmation: boolean;
  requiresLocalTrustRemovedOrMissing: boolean;
  request: DeviceLifecycleContactWarningNativePlatformAdapterPayloadSchemaExample;
  response: DeviceLifecycleContactWarningNativePlatformAdapterPayloadSchemaExample;
  localOnly: boolean;
  sensitiveFieldsAbsent: readonly string[];
}

export interface DeviceLifecycleContactWarningNativePlatformAdapterPayloadOperationRef {
  sourceOperationIndex: number;
  operation: DeviceLifecycleContactWarningNativePlatformAdapterOperation | string;
  requestKind: string;
  responseKind: string;
}

export interface DeviceLifecycleContactWarningNativePlatformAdapterScenarioPayloadTrace {
  scenario: DeviceLifecycleContactWarningNativeUiScenario | string;
  action: DeviceLifecycleContactWarningNativeActionKey | string;
  sourceScenarioTraceRef: string;
  operationPayloads: readonly DeviceLifecycleContactWarningNativePlatformAdapterPayloadOperationRef[];
  finalPayloadState: DeviceLifecycleContactWarningNativePlatformAdapterScenarioFinalState;
}

export interface DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureGuards {
  scenarioHarnessRequired: boolean;
  typedOperationPayloads: boolean;
  deterministicScenarioPayloadTrace: boolean;
  payloadTraceBoundToScenarioTrace: boolean;
  localInProcessOnly: boolean;
  noNetworkRequests: boolean;
  noProductionMutation: boolean;
  noTelegramInitData: boolean;
  noPrivateKeyMaterial: boolean;
  noRawIdentifiers: boolean;
  noPublicKeyMaterial: boolean;
  noSilentTrustUpdate: boolean;
  noServerLifecycleMutation: boolean;
  storageFailureStaysBlocked: boolean;
}

export interface DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureBindings {
  scenarioHarnessSourceFile: string;
  payloadFixtureSourceFile: string;
  sharedPayloadFixtureRef: string;
  platformScenarioHarnessRef: string;
  platformPayloadInterface: string;
  payloadSchemaRef: string;
}

export interface DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureDeclaration {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_PAYLOAD_FIXTURES_VERSION;
  kind: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_PAYLOAD_FIXTURES_KIND | string;
  platform: DeviceLifecycleContactWarningNativeActionPlatform | string;
  dependsOnPlatformAdapterScenarioHarness:
    typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_SCENARIO_HARNESS_KIND | string;
  actionFixtureRef: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF | string;
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  telegramInitData: "forbidden" | "allowed";
  privateKeyMaterial: "forbidden" | "allowed";
  scenarioHarness: DeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessDeclaration;
  operationPayloadSchemas: readonly DeviceLifecycleContactWarningNativePlatformAdapterOperationPayloadSchema[];
  scenarioPayloadTraces: readonly DeviceLifecycleContactWarningNativePlatformAdapterScenarioPayloadTrace[];
  deniedPayloadFields: readonly string[];
  payloadSemantics: readonly string[];
  platformPayloadAdapters: readonly string[];
  bindings: DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureBindings;
  guards: DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureGuards;
}

export type DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureIssueStatus =
  | "native_platform_adapter_scenario_harness_missing"
  | "native_platform_adapter_scenario_harness_not_ready"
  | "payload_fixtures_version_mismatch"
  | "payload_fixtures_kind_mismatch"
  | "dependency_mismatch"
  | "action_fixture_ref_mismatch"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "network_or_mutation_allowed"
  | "telegram_init_data_allowed"
  | "private_key_material_allowed"
  | "scenario_harness_mismatch"
  | "operation_payload_schema_missing"
  | "operation_payload_schema_mismatch"
  | "payload_required_field_missing"
  | "forbidden_payload_field_present"
  | "denied_payload_field_missing"
  | "scenario_payload_trace_missing"
  | "scenario_payload_trace_mismatch"
  | "payload_guard_missing"
  | "payload_semantic_missing"
  | "platform_payload_adapter_missing"
  | "binding_missing";

export type DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureComponent =
  | "native-platform-adapter-scenario-harness"
  | "platform-adapter-payload-fixtures";

export interface DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureIssue {
  component: DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureComponent;
  status: DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureIssueStatus;
  detail: string;
  platform?: DeviceLifecycleContactWarningNativeActionPlatform | string;
  scenario?: DeviceLifecycleContactWarningNativeUiScenario | string;
  operation?: DeviceLifecycleContactWarningNativePlatformAdapterOperation | string;
  ref?: string;
}

export interface DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureInput {
  payloadFixtures: readonly DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureDeclaration[];
  native_platform_adapter_scenario_harness_evaluation?:
    DeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessEvaluation;
}

export type DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureEvaluation =
  | {
      status: "native_contact_warning_platform_adapter_payload_fixtures_ready";
      dependency_status: "native_contact_warning_platform_adapter_scenario_harness_ready";
      issues: [];
    }
  | {
      status: "not_ready";
      dependency_status: "missing" | "not_ready" | "native_contact_warning_platform_adapter_scenario_harness_ready";
      issues: DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureIssue[];
    };

export interface DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureNegativeCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureIssueStatus[];
}

export interface DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureSet {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_PAYLOAD_FIXTURES_VERSION;
  kind: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_PAYLOAD_FIXTURES_FIXTURE_KIND;
  required_dependency_status: "native_contact_warning_platform_adapter_scenario_harness_ready";
  required_platforms: readonly DeviceLifecycleContactWarningNativeActionPlatform[];
  required_operation_payload_schemas: readonly DeviceLifecycleContactWarningNativePlatformAdapterOperationPayloadSchema[];
  required_scenario_payload_traces: readonly DeviceLifecycleContactWarningNativePlatformAdapterScenarioPayloadTrace[];
  denied_payload_fields: readonly string[];
  required_payload_semantics: readonly string[];
  required_platform_payload_adapters:
    Readonly<Record<DeviceLifecycleContactWarningNativeActionPlatform, readonly string[]>>;
  negative_fixture_cases: readonly DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureNegativeCase[];
}

const PLATFORM_ADAPTER_FACADE_FIXTURE_SET =
  createDeviceLifecycleContactWarningNativePlatformAdapterFacadeFixtureSet();
const PLATFORM_ADAPTER_SCENARIO_HARNESS_FIXTURE_SET =
  createDeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessFixtureSet();

const DENIED_PAYLOAD_FIELDS = [
  "telegram_init_data",
  "telegram_user_id",
  "bot_token",
  "authorization",
  "cookie",
  "identity_private_key",
  "device_private_key",
  "signing_private_key",
  "private_key_material",
  "lifecycle_auth_token",
  "plaintext_lifecycle_token",
  "token_hash",
  "account_id",
  "user_id",
  "device_id",
  "session_id",
  "ip_address",
  "user_agent",
  "identity_public_key",
  "device_public_key",
  "signing_public_key",
  "network_request",
  "server_lifecycle_mutation",
  "mutation_request",
  "silent_trust_update",
  "clipboard_export",
  "file_handle",
  "debug_handle",
] as const;

const REQUIRED_PAYLOAD_SEMANTICS = [
  "typed contact-warning platform adapter payload fixtures",
  "payload fixtures require the checked platform adapter scenario harness",
  "operation payloads are local-only",
  "payload trace is bound to deterministic scenario trace",
  "verification payloads are seen-only",
  "destructive payloads require explicit confirmation",
  "warning resolution payload requires removed or missing local trust proof",
  "storage failure payload stays blocked",
  "no raw account or device identifiers",
  "no public or private key material",
  "no Telegram init data",
  "no network request",
  "no server lifecycle mutation",
  "no silent trust update",
] as const;

const REQUIRED_PLATFORM_PAYLOAD_ADAPTERS: Readonly<Record<
  DeviceLifecycleContactWarningNativeActionPlatform,
  readonly string[]
>> = {
  android: [
    "AndroidContactWarningPlatformAdapterPayloadFixtures",
    "AndroidContactWarningOperationPayloadSchemas",
    "AndroidContactWarningScenarioPayloadTrace",
  ],
  ios: [
    "IosContactWarningPlatformAdapterPayloadFixtures",
    "IosContactWarningOperationPayloadSchemas",
    "IosContactWarningScenarioPayloadTrace",
  ],
  desktop: [
    "DesktopContactWarningPlatformAdapterPayloadFixtures",
    "DesktopContactWarningOperationPayloadSchemas",
    "DesktopContactWarningScenarioPayloadTrace",
  ],
};

const PLATFORM_PAYLOAD_FIXTURE_SOURCE_FILES: Record<DeviceLifecycleContactWarningNativeActionPlatform, string> = {
  android: "native/android/contact-warning/contactWarningNativePlatformAdapterPayloadFixtures.mjs",
  ios: "native/ios/contact-warning/contactWarningNativePlatformAdapterPayloadFixtures.mjs",
  desktop: "native/desktop/contact-warning/contactWarningNativePlatformAdapterPayloadFixtures.mjs",
};

const PLATFORM_SCENARIO_HARNESS_SOURCE_FILES: Record<DeviceLifecycleContactWarningNativeActionPlatform, string> = {
  android: "native/android/contact-warning/contactWarningNativePlatformAdapterScenarioHarness.mjs",
  ios: "native/ios/contact-warning/contactWarningNativePlatformAdapterScenarioHarness.mjs",
  desktop: "native/desktop/contact-warning/contactWarningNativePlatformAdapterScenarioHarness.mjs",
};

const PLATFORM_PAYLOAD_INTERFACES: Record<DeviceLifecycleContactWarningNativeActionPlatform, string> = {
  android: "AndroidContactWarningPlatformAdapterPayloadFixtures",
  ios: "IosContactWarningPlatformAdapterPayloadFixtures",
  desktop: "DesktopContactWarningPlatformAdapterPayloadFixtures",
};

function payloadExample(
  kind: string,
  requiredFields: readonly string[],
  canonical: Record<string, unknown>,
): DeviceLifecycleContactWarningNativePlatformAdapterPayloadSchemaExample {
  return {
    kind,
    requiredFields,
    forbiddenFields: DENIED_PAYLOAD_FIELDS,
    canonical: {
      payload_kind: kind,
      ...canonical,
    },
  };
}

function operationOutcome(
  operation: DeviceLifecycleContactWarningNativePlatformAdapterOperation,
): string {
  if (operation === "read_warning_inbox") return "warning_inbox_read";
  if (operation === "render_warning_detail") return "warning_detail_rendered";
  if (operation === "refresh_send_blockers") return "send_blockers_refreshed";
  if (operation === "open_verification_surface") return "verification_surface_opened_seen_only";
  if (operation === "request_destructive_confirmation") return "confirmation_requested";
  if (operation === "show_local_trust_removal_progress") return "local_trust_removal_progress_visible";
  if (operation === "remove_local_trust") return "local_trust_removed_or_missing_pending_resolution";
  if (operation === "resolve_after_local_trust_removed_or_missing") return "warning_resolved_after_local_trust_proof";
  if (operation === "show_blocked_storage_error") return "blocked_storage_failure_visible";
  return "resolved_notice_rendered";
}

function warningResolutionEffect(
  operation: DeviceLifecycleContactWarningNativePlatformAdapterOperation,
): string {
  if (operation === "resolve_after_local_trust_removed_or_missing") return "resolved";
  if (operation === "show_blocked_storage_error") return "blocked";
  return "unchanged";
}

function sendBlockerEffect(
  operation: DeviceLifecycleContactWarningNativePlatformAdapterOperation,
): string {
  if (operation === "refresh_send_blockers") return "recomputed";
  if (operation === "resolve_after_local_trust_removed_or_missing") return "unblocked_after_resolution";
  if (operation === "show_blocked_storage_error") return "blocked";
  return "unchanged_or_blocked";
}

function storageFailureState(
  operation: DeviceLifecycleContactWarningNativePlatformAdapterOperation,
): string {
  if (operation === "remove_local_trust") return "may_fail_closed";
  if (operation === "show_blocked_storage_error") return "blocked_failure_visible";
  return "not_applicable";
}

function operationPayloadSchema(
  contract: DeviceLifecycleContactWarningNativePlatformAdapterOperationContract,
): DeviceLifecycleContactWarningNativePlatformAdapterOperationPayloadSchema {
  const requestKind = `contact_warning_${contract.operation}_request`;
  const responseKind = `contact_warning_${contract.operation}_response`;
  return {
    operation: contract.operation,
    sourceOperationKind: contract.operationKind,
    localStorageScope: contract.localStorageScope,
    writesLocalStorage: contract.writesLocalStorage,
    requiresExplicitConfirmation: contract.requiresExplicitConfirmation,
    requiresLocalTrustRemovedOrMissing: contract.requiresLocalTrustRemovedOrMissing,
    request: payloadExample(
      requestKind,
      [
        "payload_kind",
        "operation",
        "operation_kind",
        "local_storage_scope",
        "writes_local_storage",
        "requires_explicit_confirmation",
        "requires_local_trust_removed_or_missing",
        "local_only",
        "warning_ref",
        "adapter_scope",
      ],
      {
        operation: contract.operation,
        operation_kind: contract.operationKind,
        local_storage_scope: contract.localStorageScope,
        writes_local_storage: contract.writesLocalStorage,
        requires_explicit_confirmation: contract.requiresExplicitConfirmation,
        requires_local_trust_removed_or_missing: contract.requiresLocalTrustRemovedOrMissing,
        local_only: true,
        warning_ref: "local_contact_warning_ref",
        local_trust_record_ref: contract.localStorageScope === "identity_trust"
          ? "local_identity_trust_record_ref"
          : "not_required",
        adapter_scope: "local_contact_warning_surface",
      },
    ),
    response: payloadExample(
      responseKind,
      [
        "payload_kind",
        "operation",
        "outcome",
        "local_only",
        "writes_local_storage",
        "warning_resolution",
        "send_blocker_effect",
        "storage_failure_state",
      ],
      {
        operation: contract.operation,
        outcome: operationOutcome(contract.operation),
        local_only: true,
        writes_local_storage: contract.writesLocalStorage,
        warning_resolution: warningResolutionEffect(contract.operation),
        send_blocker_effect: sendBlockerEffect(contract.operation),
        storage_failure_state: storageFailureState(contract.operation),
        adapter_scope: "local_contact_warning_surface",
      },
    ),
    localOnly: true,
    sensitiveFieldsAbsent: DENIED_PAYLOAD_FIELDS,
  };
}

const REQUIRED_OPERATION_PAYLOAD_SCHEMAS: readonly DeviceLifecycleContactWarningNativePlatformAdapterOperationPayloadSchema[] =
  PLATFORM_ADAPTER_FACADE_FIXTURE_SET.required_operation_contracts.map(operationPayloadSchema);

function operationSchema(
  operation: DeviceLifecycleContactWarningNativePlatformAdapterOperation | string,
): DeviceLifecycleContactWarningNativePlatformAdapterOperationPayloadSchema {
  const schema = REQUIRED_OPERATION_PAYLOAD_SCHEMAS.find((candidate) => candidate.operation === operation);
  if (!schema) {
    throw new Error(`missing contact-warning operation payload schema: ${operation}`);
  }
  return schema;
}

function scenarioPayloadTrace(
  trace: DeviceLifecycleContactWarningNativePlatformAdapterScenarioTrace,
): DeviceLifecycleContactWarningNativePlatformAdapterScenarioPayloadTrace {
  return {
    scenario: trace.scenario,
    action: trace.action,
    sourceScenarioTraceRef: trace.sourceFlowBindingRef,
    operationPayloads: trace.operations.map((operation, index) => {
      const schema = operationSchema(operation);
      return {
        sourceOperationIndex: index,
        operation,
        requestKind: schema.request.kind,
        responseKind: schema.response.kind,
      };
    }),
    finalPayloadState: { ...trace.expectedFinalState },
  };
}

const REQUIRED_SCENARIO_PAYLOAD_TRACES: readonly DeviceLifecycleContactWarningNativePlatformAdapterScenarioPayloadTrace[] =
  PLATFORM_ADAPTER_SCENARIO_HARNESS_FIXTURE_SET.required_scenario_traces.map(scenarioPayloadTrace);

function platformBindings(
  platform: DeviceLifecycleContactWarningNativeActionPlatform,
): DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureBindings {
  return {
    scenarioHarnessSourceFile: PLATFORM_SCENARIO_HARNESS_SOURCE_FILES[platform],
    payloadFixtureSourceFile: PLATFORM_PAYLOAD_FIXTURE_SOURCE_FILES[platform],
    sharedPayloadFixtureRef: "native/shared/contact-warning/contactWarningNativePlatformAdapterPayloadFixtures.mjs",
    platformScenarioHarnessRef: PLATFORM_SCENARIO_HARNESS_SOURCE_FILES[platform],
    platformPayloadInterface: PLATFORM_PAYLOAD_INTERFACES[platform],
    payloadSchemaRef: "docs/PROTOCOL.md#contact-lifecycle-warnings",
  };
}

function cloneSchema(
  schema: DeviceLifecycleContactWarningNativePlatformAdapterOperationPayloadSchema,
): DeviceLifecycleContactWarningNativePlatformAdapterOperationPayloadSchema {
  return {
    ...schema,
    request: {
      ...schema.request,
      requiredFields: [...schema.request.requiredFields],
      forbiddenFields: [...schema.request.forbiddenFields],
      canonical: { ...schema.request.canonical },
    },
    response: {
      ...schema.response,
      requiredFields: [...schema.response.requiredFields],
      forbiddenFields: [...schema.response.forbiddenFields],
      canonical: { ...schema.response.canonical },
    },
    sensitiveFieldsAbsent: [...schema.sensitiveFieldsAbsent],
  };
}

function cloneScenarioPayloadTrace(
  trace: DeviceLifecycleContactWarningNativePlatformAdapterScenarioPayloadTrace,
): DeviceLifecycleContactWarningNativePlatformAdapterScenarioPayloadTrace {
  return {
    ...trace,
    operationPayloads: trace.operationPayloads.map((operation) => ({ ...operation })),
    finalPayloadState: { ...trace.finalPayloadState },
  };
}

function scenarioHarness(
  platform: DeviceLifecycleContactWarningNativeActionPlatform,
): DeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessDeclaration {
  const declaration = createDeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessReferenceDeclarations()
    .find((candidate) => candidate.platform === platform);
  if (!declaration) {
    throw new Error(`missing contact-warning platform adapter scenario harness reference declaration: ${platform}`);
  }
  return declaration;
}

function platformDeclaration(
  platform: DeviceLifecycleContactWarningNativeActionPlatform,
): DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureDeclaration {
  return {
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_PAYLOAD_FIXTURES_VERSION,
    kind: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_PAYLOAD_FIXTURES_KIND,
    platform,
    dependsOnPlatformAdapterScenarioHarness:
      DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_SCENARIO_HARNESS_KIND,
    actionFixtureRef: DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF,
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    telegramInitData: "forbidden",
    privateKeyMaterial: "forbidden",
    scenarioHarness: scenarioHarness(platform),
    operationPayloadSchemas: REQUIRED_OPERATION_PAYLOAD_SCHEMAS.map(cloneSchema),
    scenarioPayloadTraces: REQUIRED_SCENARIO_PAYLOAD_TRACES.map(cloneScenarioPayloadTrace),
    deniedPayloadFields: DENIED_PAYLOAD_FIELDS,
    payloadSemantics: REQUIRED_PAYLOAD_SEMANTICS,
    platformPayloadAdapters: REQUIRED_PLATFORM_PAYLOAD_ADAPTERS[platform],
    bindings: platformBindings(platform),
    guards: {
      scenarioHarnessRequired: true,
      typedOperationPayloads: true,
      deterministicScenarioPayloadTrace: true,
      payloadTraceBoundToScenarioTrace: true,
      localInProcessOnly: true,
      noNetworkRequests: true,
      noProductionMutation: true,
      noTelegramInitData: true,
      noPrivateKeyMaterial: true,
      noRawIdentifiers: true,
      noPublicKeyMaterial: true,
      noSilentTrustUpdate: true,
      noServerLifecycleMutation: true,
      storageFailureStaysBlocked: true,
    },
  };
}

export function createDeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureReferenceDeclarations():
  DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureDeclaration[] {
  return DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS.map(platformDeclaration);
}

export function createDeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureSet():
  DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_PAYLOAD_FIXTURES_VERSION,
    kind: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_PAYLOAD_FIXTURES_FIXTURE_KIND,
    required_dependency_status: "native_contact_warning_platform_adapter_scenario_harness_ready",
    required_platforms: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS,
    required_operation_payload_schemas: REQUIRED_OPERATION_PAYLOAD_SCHEMAS.map(cloneSchema),
    required_scenario_payload_traces: REQUIRED_SCENARIO_PAYLOAD_TRACES.map(cloneScenarioPayloadTrace),
    denied_payload_fields: DENIED_PAYLOAD_FIELDS,
    required_payload_semantics: REQUIRED_PAYLOAD_SEMANTICS,
    required_platform_payload_adapters: REQUIRED_PLATFORM_PAYLOAD_ADAPTERS,
    negative_fixture_cases: [
      {
        name: "missing-platform-adapter-scenario-harness",
        expected_issue_statuses: ["native_platform_adapter_scenario_harness_missing"],
      },
      {
        name: "platform-adapter-scenario-harness-not-ready",
        expected_issue_statuses: ["native_platform_adapter_scenario_harness_not_ready"],
      },
      {
        name: "missing-desktop-payload-fixtures",
        expected_issue_statuses: ["platform_missing"],
      },
      {
        name: "android-scenario-harness-drift",
        expected_issue_statuses: ["scenario_harness_mismatch"],
      },
      {
        name: "missing-operation-payload-schema",
        expected_issue_statuses: ["operation_payload_schema_missing", "scenario_payload_trace_mismatch"],
      },
      {
        name: "forbidden-identifier-field",
        expected_issue_statuses: ["forbidden_payload_field_present"],
      },
      {
        name: "missing-denied-payload-field",
        expected_issue_statuses: ["denied_payload_field_missing", "forbidden_payload_field_present"],
      },
      {
        name: "guard-disabled",
        expected_issue_statuses: ["payload_guard_missing"],
      },
    ],
  };
}

function issue(
  component: DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureComponent,
  status: DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureIssueStatus,
  detail: string,
  extras: Partial<Omit<DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureIssue, "component" | "status" | "detail">> = {},
): DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureIssue {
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

function evaluateDependency(
  input: DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureInput,
  issues: DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureIssue[],
): DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureEvaluation["dependency_status"] {
  const dependency = input.native_platform_adapter_scenario_harness_evaluation;
  if (!dependency) {
    issues.push(issue(
      "native-platform-adapter-scenario-harness",
      "native_platform_adapter_scenario_harness_missing",
      "contact-warning platform adapter payload fixtures require scenario harness evaluation",
    ));
    return "missing";
  }
  if (dependency.status !== "native_contact_warning_platform_adapter_scenario_harness_ready") {
    issues.push(issue(
      "native-platform-adapter-scenario-harness",
      "native_platform_adapter_scenario_harness_not_ready",
      "contact-warning platform adapter scenario harness must be ready before payload fixtures are accepted",
    ));
    return "not_ready";
  }
  return "native_contact_warning_platform_adapter_scenario_harness_ready";
}

function schemaShape(
  schemas: readonly DeviceLifecycleContactWarningNativePlatformAdapterOperationPayloadSchema[],
) {
  return schemas.map((schema) => ({
    operation: schema.operation,
    requestKind: schema.request.kind,
    responseKind: schema.response.kind,
    localOnly: schema.localOnly,
  }));
}

function evaluateOperationPayloadSchemas(
  declaration: DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureDeclaration,
  issues: DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureIssue[],
) {
  for (const required of REQUIRED_OPERATION_PAYLOAD_SCHEMAS) {
    const declared = declaration.operationPayloadSchemas.find((schema) => schema.operation === required.operation);
    if (!declared) {
      issues.push(issue("platform-adapter-payload-fixtures", "operation_payload_schema_missing", "contact-warning operation payload schema is missing", {
        platform: declaration.platform,
        operation: required.operation,
      }));
      continue;
    }
    if (JSON.stringify(declared) !== JSON.stringify(required)) {
      issues.push(issue("platform-adapter-payload-fixtures", "operation_payload_schema_mismatch", "contact-warning operation payload schema drifted", {
        platform: declaration.platform,
        operation: required.operation,
      }));
    }
    for (const field of declared.request.requiredFields) {
      if (!hasOwnRecursive(declared.request.canonical, field)) {
        issues.push(issue("platform-adapter-payload-fixtures", "payload_required_field_missing", "contact-warning operation request payload is missing a required field", {
          platform: declaration.platform,
          operation: declared.operation,
          ref: `request:${field}`,
        }));
      }
    }
    for (const field of declared.response.requiredFields) {
      if (!hasOwnRecursive(declared.response.canonical, field)) {
        issues.push(issue("platform-adapter-payload-fixtures", "payload_required_field_missing", "contact-warning operation response payload is missing a required field", {
          platform: declaration.platform,
          operation: declared.operation,
          ref: `response:${field}`,
        }));
      }
    }
    for (const field of DENIED_PAYLOAD_FIELDS) {
      if (
        !declared.sensitiveFieldsAbsent.includes(field) ||
        !declared.request.forbiddenFields.includes(field) ||
        !declared.response.forbiddenFields.includes(field) ||
        hasOwnRecursive(declared.request.canonical, field) ||
        hasOwnRecursive(declared.response.canonical, field)
      ) {
        issues.push(issue("platform-adapter-payload-fixtures", "forbidden_payload_field_present", `contact-warning operation payload must not expose ${field}`, {
          platform: declaration.platform,
          operation: declared.operation,
          ref: field,
        }));
      }
    }
  }

  if (JSON.stringify(schemaShape(declaration.operationPayloadSchemas)) !== JSON.stringify(schemaShape(REQUIRED_OPERATION_PAYLOAD_SCHEMAS))) {
    issues.push(issue("platform-adapter-payload-fixtures", "operation_payload_schema_mismatch", "contact-warning operation payload schema order must stay canonical", {
      platform: declaration.platform,
    }));
  }
}

function evaluateScenarioPayloadTraces(
  declaration: DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureDeclaration,
  issues: DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureIssue[],
) {
  if (!declaration.scenarioPayloadTraces || declaration.scenarioPayloadTraces.length === 0) {
    issues.push(issue("platform-adapter-payload-fixtures", "scenario_payload_trace_missing", "contact-warning scenario payload trace is missing", {
      platform: declaration.platform,
    }));
    return;
  }
  if (JSON.stringify(declaration.scenarioPayloadTraces) !== JSON.stringify(REQUIRED_SCENARIO_PAYLOAD_TRACES)) {
    issues.push(issue("platform-adapter-payload-fixtures", "scenario_payload_trace_mismatch", "contact-warning scenario payload trace drifted", {
      platform: declaration.platform,
    }));
  }
}

function evaluatePlatformDeclaration(
  declaration: DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureDeclaration,
  issues: DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureIssue[],
) {
  if (declaration.v !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_PAYLOAD_FIXTURES_VERSION) {
    issues.push(issue("platform-adapter-payload-fixtures", "payload_fixtures_version_mismatch", "contact-warning platform adapter payload fixture version mismatch", { platform: declaration.platform }));
  }
  if (declaration.kind !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_PAYLOAD_FIXTURES_KIND) {
    issues.push(issue("platform-adapter-payload-fixtures", "payload_fixtures_kind_mismatch", "contact-warning platform adapter payload fixture kind mismatch", { platform: declaration.platform }));
  }
  if (declaration.dependsOnPlatformAdapterScenarioHarness !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_SCENARIO_HARNESS_KIND) {
    issues.push(issue("platform-adapter-payload-fixtures", "dependency_mismatch", "contact-warning platform adapter payload fixtures must depend on scenario harness", { platform: declaration.platform }));
  }
  if (declaration.actionFixtureRef !== DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF) {
    issues.push(issue("platform-adapter-payload-fixtures", "action_fixture_ref_mismatch", "contact-warning platform adapter payload fixtures must reference the action fixture", { platform: declaration.platform }));
  }
  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(issue("platform-adapter-payload-fixtures", "network_or_mutation_allowed", "contact-warning platform adapter payload fixtures must forbid network access and production mutation", { platform: declaration.platform }));
  }
  if (declaration.telegramInitData !== "forbidden") {
    issues.push(issue("platform-adapter-payload-fixtures", "telegram_init_data_allowed", "contact-warning platform adapter payload fixtures must not carry Telegram init data", { platform: declaration.platform }));
  }
  if (declaration.privateKeyMaterial !== "forbidden") {
    issues.push(issue("platform-adapter-payload-fixtures", "private_key_material_allowed", "contact-warning platform adapter payload fixtures must not carry private key material", { platform: declaration.platform }));
  }

  if (isNativePlatform(String(declaration.platform))) {
    const platform = String(declaration.platform) as DeviceLifecycleContactWarningNativeActionPlatform;
    if (JSON.stringify(declaration.scenarioHarness) !== JSON.stringify(scenarioHarness(platform))) {
      issues.push(issue("platform-adapter-payload-fixtures", "scenario_harness_mismatch", "contact-warning platform adapter payload fixture scenario harness drifted", { platform }));
    }
    for (const adapter of REQUIRED_PLATFORM_PAYLOAD_ADAPTERS[platform]) {
      if (!declaration.platformPayloadAdapters.includes(adapter)) {
        issues.push(issue("platform-adapter-payload-fixtures", "platform_payload_adapter_missing", "contact-warning platform payload adapter marker is missing", {
          platform,
          ref: adapter,
        }));
      }
    }
    for (const binding of Object.entries(platformBindings(platform))) {
      const [key, value] = binding;
      if (declaration.bindings[key as keyof DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureBindings] !== value) {
        issues.push(issue("platform-adapter-payload-fixtures", "binding_missing", "contact-warning platform payload fixture binding drifted", {
          platform,
          ref: key,
        }));
      }
    }
  }

  evaluateOperationPayloadSchemas(declaration, issues);
  evaluateScenarioPayloadTraces(declaration, issues);

  for (const field of DENIED_PAYLOAD_FIELDS) {
    if (!declaration.deniedPayloadFields.includes(field)) {
      issues.push(issue("platform-adapter-payload-fixtures", "denied_payload_field_missing", "contact-warning denied payload field is missing", {
        platform: declaration.platform,
        ref: field,
      }));
    }
  }

  for (const semantic of REQUIRED_PAYLOAD_SEMANTICS) {
    if (!declaration.payloadSemantics.includes(semantic)) {
      issues.push(issue("platform-adapter-payload-fixtures", "payload_semantic_missing", "contact-warning platform adapter payload semantic is missing", {
        platform: declaration.platform,
        ref: semantic,
      }));
    }
  }

  for (const [guard, value] of Object.entries(declaration.guards)) {
    if (value !== true) {
      issues.push(issue("platform-adapter-payload-fixtures", "payload_guard_missing", "contact-warning platform adapter payload guard is disabled", {
        platform: declaration.platform,
        ref: guard,
      }));
    }
  }
}

export function evaluateDeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtures(
  input: DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureInput,
): DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureEvaluation {
  const issues: DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureIssue[] = [];
  const dependencyStatus = evaluateDependency(input, issues);
  const seenPlatforms = new Set<string>();

  for (const declaration of input.payloadFixtures) {
    const platform = String(declaration.platform);
    if (!isNativePlatform(platform)) {
      issues.push(issue("platform-adapter-payload-fixtures", "unsupported_platform", "contact-warning platform adapter payload fixtures use an unsupported platform", { platform }));
    } else if (seenPlatforms.has(platform)) {
      issues.push(issue("platform-adapter-payload-fixtures", "duplicate_platform", "contact-warning platform adapter payload fixture platform is duplicated", { platform }));
    } else {
      seenPlatforms.add(platform);
    }
    evaluatePlatformDeclaration(declaration, issues);
  }

  for (const platform of DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS) {
    if (!seenPlatforms.has(platform)) {
      issues.push(issue("platform-adapter-payload-fixtures", "platform_missing", "contact-warning platform adapter payload fixtures are missing a required platform", { platform }));
    }
  }

  if (issues.length === 0) {
    return {
      status: "native_contact_warning_platform_adapter_payload_fixtures_ready",
      dependency_status: "native_contact_warning_platform_adapter_scenario_harness_ready",
      issues: [],
    };
  }
  return {
    status: "not_ready",
    dependency_status: dependencyStatus,
    issues,
  };
}
