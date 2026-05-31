import {
  CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_OPERATION_CONTRACTS,
} from "./contactWarningNativePlatformAdapterFacade.mjs";
import {
  CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_SCENARIO_TRACES,
} from "./contactWarningNativePlatformAdapterScenarioHarness.mjs";

export const CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_PAYLOAD_DENIED_FIELDS = [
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
];

export const CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_PAYLOAD_SEMANTICS = [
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
];

function payloadExample(kind, requiredFields, canonical) {
  return {
    kind,
    requiredFields,
    forbiddenFields: CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_PAYLOAD_DENIED_FIELDS,
    canonical: {
      payload_kind: kind,
      ...canonical,
    },
  };
}

function operationOutcome(operation) {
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

function warningResolutionEffect(operation) {
  if (operation === "resolve_after_local_trust_removed_or_missing") return "resolved";
  if (operation === "show_blocked_storage_error") return "blocked";
  return "unchanged";
}

function sendBlockerEffect(operation) {
  if (operation === "refresh_send_blockers") return "recomputed";
  if (operation === "resolve_after_local_trust_removed_or_missing") return "unblocked_after_resolution";
  if (operation === "show_blocked_storage_error") return "blocked";
  return "unchanged_or_blocked";
}

function storageFailureState(operation) {
  if (operation === "remove_local_trust") return "may_fail_closed";
  if (operation === "show_blocked_storage_error") return "blocked_failure_visible";
  return "not_applicable";
}

function operationPayloadSchema(contract) {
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
    sensitiveFieldsAbsent: CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_PAYLOAD_DENIED_FIELDS,
  };
}

export const CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_OPERATION_PAYLOAD_SCHEMAS =
  CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_OPERATION_CONTRACTS.map(operationPayloadSchema);

function operationSchema(operation) {
  const schema = CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_OPERATION_PAYLOAD_SCHEMAS
    .find((candidate) => candidate.operation === operation);
  if (!schema) {
    throw new Error(`missing contact-warning operation payload schema: ${operation}`);
  }
  return schema;
}

function scenarioPayloadTrace(trace) {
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

export const CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_SCENARIO_PAYLOAD_TRACES =
  CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_SCENARIO_TRACES.map(scenarioPayloadTrace);

export function createContactWarningNativePlatformAdapterPayloadFixtures(
  platform,
  scenarioHarness,
  platformPayloadAdapters,
) {
  const scenarioHarnessSourceFile = `native/${platform}/contact-warning/contactWarningNativePlatformAdapterScenarioHarness.mjs`;
  const payloadFixtureSourceFile = `native/${platform}/contact-warning/contactWarningNativePlatformAdapterPayloadFixtures.mjs`;
  return {
    v: 1,
    kind: "device-lifecycle-contact-warning-native-platform-adapter-payload-fixtures",
    platform,
    dependsOnPlatformAdapterScenarioHarness: "device-lifecycle-contact-warning-native-platform-adapter-scenario-harness",
    actionFixtureRef: "tests/fixtures/device-lifecycle-contact-warning-actions.v1.json",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    telegramInitData: "forbidden",
    privateKeyMaterial: "forbidden",
    scenarioHarness,
    operationPayloadSchemas: CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_OPERATION_PAYLOAD_SCHEMAS,
    scenarioPayloadTraces: CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_SCENARIO_PAYLOAD_TRACES,
    deniedPayloadFields: CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_PAYLOAD_DENIED_FIELDS,
    payloadSemantics: CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_PAYLOAD_SEMANTICS,
    platformPayloadAdapters,
    bindings: {
      scenarioHarnessSourceFile,
      payloadFixtureSourceFile,
      sharedPayloadFixtureRef: "native/shared/contact-warning/contactWarningNativePlatformAdapterPayloadFixtures.mjs",
      platformScenarioHarnessRef: scenarioHarnessSourceFile,
      platformPayloadInterface: platform === "android"
        ? "AndroidContactWarningPlatformAdapterPayloadFixtures"
        : platform === "ios"
          ? "IosContactWarningPlatformAdapterPayloadFixtures"
          : "DesktopContactWarningPlatformAdapterPayloadFixtures",
      payloadSchemaRef: "docs/PROTOCOL.md#contact-lifecycle-warnings",
    },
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
