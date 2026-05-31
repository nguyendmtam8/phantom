import {
  CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FLOW_BINDINGS,
  CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_OPERATION_CONTRACTS,
} from "./contactWarningNativePlatformAdapterFacade.mjs";

export const CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_SCENARIO_SEMANTICS = [
  "deterministic local platform operation trace",
  "warning inbox read precedes platform action",
  "send blockers refresh before user action",
  "verification cannot resolve or mutate local trust",
  "destructive review cannot remove local trust before confirmation",
  "warning resolution requires local trust removed or missing proof",
  "storage failure blocks resolution",
  "no server lifecycle mutation",
  "no silent trust update",
  "no Telegram init data",
  "no private key material",
];

export const CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FORBIDDEN_BYPASS_TRACES = [
  {
    name: "verification_resolve_forbidden",
    scenario: "verify_new_device_seen_only",
    action: "verify_new_device",
    operations: [
      "read_warning_inbox",
      "render_warning_detail",
      "refresh_send_blockers",
      "open_verification_surface",
      "resolve_after_local_trust_removed_or_missing",
    ],
    expectedRejectedOperation: "resolve_after_local_trust_removed_or_missing",
  },
  {
    name: "revoked_remove_without_confirmation_forbidden",
    scenario: "revoked_device_confirmed_removes_trust",
    action: "stop_using_revoked_device",
    operations: ["read_warning_inbox", "render_warning_detail", "remove_local_trust"],
    expectedRejectedOperation: "remove_local_trust",
  },
  {
    name: "revoked_resolve_without_local_trust_forbidden",
    scenario: "revoked_device_confirmed_removes_trust",
    action: "stop_using_revoked_device",
    operations: ["read_warning_inbox", "request_destructive_confirmation", "resolve_after_local_trust_removed_or_missing"],
    expectedRejectedOperation: "resolve_after_local_trust_removed_or_missing",
  },
  {
    name: "storage_failure_resolve_forbidden",
    scenario: "revoked_device_storage_failure_blocks",
    action: "stop_using_revoked_device",
    operations: [
      "read_warning_inbox",
      "request_destructive_confirmation",
      "show_local_trust_removal_progress",
      "remove_local_trust",
      "show_blocked_storage_error",
      "resolve_after_local_trust_removed_or_missing",
    ],
    expectedRejectedOperation: "resolve_after_local_trust_removed_or_missing",
  },
];

function localTrustStateForBinding(binding) {
  if (binding.localTrustProof === "removed") return "removed";
  if (binding.localTrustProof === "removed_or_missing") return "missing";
  if (binding.localTrustProof === "removal_failed") return "removal_failed";
  return "present";
}

function finalStateForBinding(binding) {
  return {
    uiState: binding.reducerTerminalState,
    status: binding.reducerStatus,
    localTrustState: localTrustStateForBinding(binding),
    warningResolved: binding.warningResolved,
    blocksSend: !binding.warningResolved,
    confirmationObserved: binding.requiresExplicitConfirmation,
    verificationSeenOnly: binding.verificationSeenOnly,
    storageFailureBlocked: binding.storageFailureBlocked,
    serverLifecycleMutation: "forbidden",
    silentTrustUpdate: "forbidden",
  };
}

function scenarioTrace(binding) {
  return {
    scenario: binding.scenario,
    action: binding.action,
    sourceFlowBindingRef: `${binding.scenario}:${binding.action}`,
    operations: [...binding.operations],
    expectedFinalState: finalStateForBinding(binding),
  };
}

export const CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_SCENARIO_TRACES =
  CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FLOW_BINDINGS.map(scenarioTrace);

function isKnownOperation(value) {
  return CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_OPERATION_CONTRACTS.some((contract) => contract.operation === value);
}

function actionIsVerification(action) {
  return action === "verify_new_device" || action === "reverify_account";
}

function actionIsDestructive(action) {
  return action === "stop_using_revoked_device" || action === "review_lost_device";
}

function reject(state, operationName, reason) {
  return { operation: operationName, from: state.uiState, reason };
}

function nextLocalTrustState(trace) {
  if (trace.scenario === "lost_device_confirmed_missing_trust_resolves") return "missing";
  if (trace.scenario === "revoked_device_storage_failure_blocks") return "removal_failed";
  return "removed";
}

function applyScenarioOperation(trace, state, operationName) {
  if (!isKnownOperation(operationName)) {
    return { state, rejected: reject(state, operationName, "unknown_operation") };
  }

  if (operationName === "read_warning_inbox") {
    return { state };
  }

  if (operationName === "render_warning_detail") {
    return { state };
  }

  if (operationName === "refresh_send_blockers") {
    return { state: { ...state, blocksSend: !state.warningResolved } };
  }

  if (operationName === "open_verification_surface") {
    if (!actionIsVerification(trace.action)) {
      return { state, rejected: reject(state, operationName, "action_mismatch") };
    }
    return {
      state: {
        ...state,
        uiState: "verification_surface_open",
        status: "verification_required",
        warningResolved: false,
        blocksSend: true,
        verificationSeenOnly: true,
      },
    };
  }

  if (operationName === "request_destructive_confirmation") {
    if (!actionIsDestructive(trace.action)) {
      return { state, rejected: reject(state, operationName, "action_mismatch") };
    }
    return {
      state: {
        ...state,
        uiState: "confirmation_prompt_visible",
        status: "confirmation_required",
        confirmationObserved: true,
        blocksSend: true,
      },
    };
  }

  if (operationName === "show_local_trust_removal_progress") {
    if (!state.confirmationObserved) {
      return { state, rejected: reject(state, operationName, "confirmation_required") };
    }
    return {
      state: {
        ...state,
        uiState: "local_trust_removal_pending",
        status: "confirmation_required",
        blocksSend: true,
      },
    };
  }

  if (operationName === "remove_local_trust") {
    if (!state.confirmationObserved) {
      return { state, rejected: reject(state, operationName, "confirmation_required") };
    }
    return {
      state: {
        ...state,
        uiState: "local_trust_removal_pending",
        status: "confirmation_required",
        localTrustState: nextLocalTrustState(trace),
        blocksSend: true,
      },
    };
  }

  if (operationName === "resolve_after_local_trust_removed_or_missing") {
    if (!state.confirmationObserved) {
      return { state, rejected: reject(state, operationName, "confirmation_required") };
    }
    if (state.localTrustState === "removal_failed") {
      return { state, rejected: reject(state, operationName, "storage_failure_blocks_resolution") };
    }
    if (state.localTrustState !== "removed" && state.localTrustState !== "missing") {
      return { state, rejected: reject(state, operationName, "local_trust_proof_required") };
    }
    return {
      state: {
        ...state,
        uiState: "warning_resolved",
        status: "resolved",
        warningResolved: true,
        blocksSend: false,
      },
    };
  }

  if (operationName === "show_blocked_storage_error") {
    if (state.localTrustState !== "removal_failed") {
      return { state, rejected: reject(state, operationName, "invalid_order") };
    }
    return {
      state: {
        ...state,
        uiState: "blocked_error_visible",
        status: "blocked",
        warningResolved: false,
        blocksSend: true,
        storageFailureBlocked: true,
      },
    };
  }

  if (operationName === "render_resolved_notice") {
    if (!state.warningResolved) {
      return { state, rejected: reject(state, operationName, "invalid_order") };
    }
    return { state };
  }

  return { state, rejected: reject(state, operationName, "unknown_operation") };
}

export function runContactWarningNativePlatformAdapterScenarioTrace(trace) {
  let state = {
    uiState: "inbox_warning_visible",
    status: "unchanged",
    localTrustState: "present",
    warningResolved: false,
    blocksSend: true,
    confirmationObserved: false,
    verificationSeenOnly: false,
    storageFailureBlocked: false,
    serverLifecycleMutation: "forbidden",
    silentTrustUpdate: "forbidden",
  };
  const acceptedOperations = [];
  const rejectedOperations = [];

  for (const operationName of trace.operations) {
    const result = applyScenarioOperation(trace, state, operationName);
    state = result.state;
    if (result.rejected) {
      rejectedOperations.push(result.rejected);
    } else {
      acceptedOperations.push(String(operationName));
    }
  }

  return {
    scenario: trace.scenario,
    action: trace.action,
    operations: trace.operations.map(String),
    finalState: state,
    acceptedOperations,
    rejectedOperations,
  };
}

export const CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_SCENARIO_RESULTS =
  CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_SCENARIO_TRACES.map(runContactWarningNativePlatformAdapterScenarioTrace);

export function createContactWarningNativePlatformAdapterScenarioHarness(
  platform,
  platformAdapterFacade,
  platformScenarioAdapters,
) {
  return {
    v: 1,
    kind: "device-lifecycle-contact-warning-native-platform-adapter-scenario-harness",
    platform,
    dependsOnPlatformAdapterFacade: "device-lifecycle-contact-warning-native-platform-adapter-facade",
    actionFixtureRef: "tests/fixtures/device-lifecycle-contact-warning-actions.v1.json",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    telegramInitData: "forbidden",
    privateKeyMaterial: "forbidden",
    platformAdapterFacade,
    scenarioTraces: CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_SCENARIO_TRACES,
    scenarioResults: CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_SCENARIO_RESULTS,
    forbiddenBypassTraces: CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FORBIDDEN_BYPASS_TRACES,
    scenarioSemantics: CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_SCENARIO_SEMANTICS,
    platformScenarioAdapters,
  };
}

export function contactWarningNativePlatformAdapterScenarioHarnessMarkers() {
  return [
    "device-lifecycle-contact-warning-native-platform-adapter-scenario-harness",
    "device-lifecycle-contact-warning-native-platform-adapter-facade",
    "deterministic local platform operation trace",
    "verification cannot resolve or mutate local trust",
    "destructive review cannot remove local trust before confirmation",
    "warning resolution requires local trust removed or missing proof",
    "storage failure blocks resolution",
    "no server lifecycle mutation",
    "no silent trust update",
    "no network access",
    "no production mutation",
    "no Telegram init data",
    "no private key material",
  ];
}
