export const CONTACT_WARNING_NATIVE_SCENARIO_REDUCER_EVENTS = [
  "warning_received",
  "open_verification",
  "request_confirmation",
  "confirm_revoked_device",
  "confirm_lost_device",
  "local_trust_removed",
  "local_trust_missing",
  "local_trust_removal_failed",
  "dismiss_unchanged",
];

export const CONTACT_WARNING_NATIVE_SCENARIO_REDUCER_SEMANTICS = [
  "pure local reducer",
  "verification actions remain seen-only until verified trust exists",
  "destructive warning actions require explicit confirmation",
  "local trust is removed or proven missing before destructive warning resolution",
  "storage failures block resolution",
  "no server lifecycle mutation",
  "no silent trust update",
];

function reducerState(action, state = {}) {
  return {
    uiState: "unchanged_notice_visible",
    action,
    status: "unchanged",
    localTrust: "present",
    warningResolved: false,
    seenOnly: false,
    serverLifecycleMutation: "forbidden",
    silentTrustUpdate: "forbidden",
    ...state,
  };
}

export const CONTACT_WARNING_NATIVE_SCENARIO_TRACES = [
  {
    scenario: "verify_new_device_seen_only",
    action: "verify_new_device",
    events: ["warning_received", "open_verification"],
    expectedFinalState: reducerState("verify_new_device", {
      uiState: "verification_surface_open",
      status: "verification_required",
      seenOnly: true,
    }),
  },
  {
    scenario: "reverify_account_seen_only",
    action: "reverify_account",
    events: ["warning_received", "open_verification"],
    expectedFinalState: reducerState("reverify_account", {
      uiState: "verification_surface_open",
      status: "verification_required",
      seenOnly: true,
    }),
  },
  {
    scenario: "revoked_device_requires_confirmation",
    action: "stop_using_revoked_device",
    events: ["warning_received", "request_confirmation"],
    expectedFinalState: reducerState("stop_using_revoked_device", {
      uiState: "confirmation_prompt_visible",
      status: "confirmation_required",
    }),
  },
  {
    scenario: "revoked_device_confirmed_removes_trust",
    action: "stop_using_revoked_device",
    events: ["warning_received", "request_confirmation", "confirm_revoked_device", "local_trust_removed"],
    expectedFinalState: reducerState("stop_using_revoked_device", {
      uiState: "warning_resolved",
      status: "resolved",
      localTrust: "removed",
      warningResolved: true,
    }),
  },
  {
    scenario: "lost_device_confirmed_missing_trust_resolves",
    action: "review_lost_device",
    events: ["warning_received", "request_confirmation", "confirm_lost_device", "local_trust_missing"],
    expectedFinalState: reducerState("review_lost_device", {
      uiState: "warning_resolved",
      status: "resolved",
      localTrust: "missing",
      warningResolved: true,
    }),
  },
  {
    scenario: "revoked_device_storage_failure_blocks",
    action: "stop_using_revoked_device",
    events: ["warning_received", "request_confirmation", "confirm_revoked_device", "local_trust_removal_failed"],
    expectedFinalState: reducerState("stop_using_revoked_device", {
      uiState: "blocked_error_visible",
      status: "blocked",
    }),
  },
];

export const CONTACT_WARNING_NATIVE_FORBIDDEN_BYPASS_TRACES = [
  {
    name: "verification_tap_resolve_forbidden",
    action: "verify_new_device",
    events: ["warning_received", "forbidden_tap_resolve"],
    expectedRejectedEvent: "forbidden_tap_resolve",
  },
  {
    name: "revoked_no_confirmation_forbidden",
    action: "stop_using_revoked_device",
    events: ["warning_received", "forbidden_no_confirmation"],
    expectedRejectedEvent: "forbidden_no_confirmation",
  },
  {
    name: "revoked_no_local_trust_removal_forbidden",
    action: "stop_using_revoked_device",
    events: ["warning_received", "request_confirmation", "forbidden_no_local_trust_removal"],
    expectedRejectedEvent: "forbidden_no_local_trust_removal",
  },
  {
    name: "lost_no_confirmation_forbidden",
    action: "review_lost_device",
    events: ["warning_received", "forbidden_no_confirmation"],
    expectedRejectedEvent: "forbidden_no_confirmation",
  },
];

function actionIsVerification(action) {
  return action === "verify_new_device" || action === "reverify_account";
}

function actionIsDestructive(action) {
  return action === "stop_using_revoked_device" || action === "review_lost_device";
}

function reject(state, event, reason) {
  return { event, from: state.uiState, reason };
}

function applyReducerEvent(state, event) {
  if (!CONTACT_WARNING_NATIVE_SCENARIO_REDUCER_EVENTS.includes(event)) {
    return { state, rejected: reject(state, event, "unknown_event") };
  }

  if (event === "warning_received") {
    return {
      state: {
        ...state,
        uiState: "inbox_warning_visible",
        status: "unchanged",
        warningResolved: false,
        seenOnly: false,
      },
    };
  }

  if (event === "open_verification") {
    if (state.uiState !== "inbox_warning_visible") {
      return { state, rejected: reject(state, event, "invalid_transition") };
    }
    if (!actionIsVerification(state.action)) {
      return { state, rejected: reject(state, event, "action_mismatch") };
    }
    return {
      state: {
        ...state,
        uiState: "verification_surface_open",
        status: "verification_required",
        seenOnly: true,
        warningResolved: false,
      },
    };
  }

  if (event === "request_confirmation") {
    if (state.uiState !== "inbox_warning_visible") {
      return { state, rejected: reject(state, event, "invalid_transition") };
    }
    if (!actionIsDestructive(state.action)) {
      return { state, rejected: reject(state, event, "action_mismatch") };
    }
    return {
      state: {
        ...state,
        uiState: "confirmation_prompt_visible",
        status: "confirmation_required",
        warningResolved: false,
      },
    };
  }

  if (event === "confirm_revoked_device") {
    if (state.uiState !== "confirmation_prompt_visible") {
      return { state, rejected: reject(state, event, "invalid_transition") };
    }
    if (state.action !== "stop_using_revoked_device") {
      return { state, rejected: reject(state, event, "action_mismatch") };
    }
    return { state: { ...state, uiState: "local_trust_removal_pending", status: "confirmation_required" } };
  }

  if (event === "confirm_lost_device") {
    if (state.uiState !== "confirmation_prompt_visible") {
      return { state, rejected: reject(state, event, "invalid_transition") };
    }
    if (state.action !== "review_lost_device") {
      return { state, rejected: reject(state, event, "action_mismatch") };
    }
    return { state: { ...state, uiState: "local_trust_removal_pending", status: "confirmation_required" } };
  }

  if (event === "local_trust_removed") {
    if (state.uiState !== "local_trust_removal_pending") {
      return { state, rejected: reject(state, event, "invalid_transition") };
    }
    if (!actionIsDestructive(state.action)) {
      return { state, rejected: reject(state, event, "action_mismatch") };
    }
    return {
      state: {
        ...state,
        uiState: "warning_resolved",
        status: "resolved",
        localTrust: "removed",
        warningResolved: true,
      },
    };
  }

  if (event === "local_trust_missing") {
    if (state.uiState !== "local_trust_removal_pending") {
      return { state, rejected: reject(state, event, "invalid_transition") };
    }
    if (state.action !== "review_lost_device") {
      return { state, rejected: reject(state, event, "action_mismatch") };
    }
    return {
      state: {
        ...state,
        uiState: "warning_resolved",
        status: "resolved",
        localTrust: "missing",
        warningResolved: true,
      },
    };
  }

  if (event === "local_trust_removal_failed") {
    if (state.uiState !== "local_trust_removal_pending") {
      return { state, rejected: reject(state, event, "invalid_transition") };
    }
    if (!actionIsDestructive(state.action)) {
      return { state, rejected: reject(state, event, "action_mismatch") };
    }
    return {
      state: {
        ...state,
        uiState: "blocked_error_visible",
        status: "blocked",
        localTrust: "present",
        warningResolved: false,
      },
    };
  }

  if (event === "dismiss_unchanged") {
    if (state.uiState !== "inbox_warning_visible") {
      return { state, rejected: reject(state, event, "invalid_transition") };
    }
    return {
      state: {
        ...state,
        uiState: "unchanged_notice_visible",
        status: "unchanged",
        warningResolved: false,
        seenOnly: false,
      },
    };
  }

  return { state, rejected: reject(state, event, "unknown_event") };
}

export function runContactWarningNativeScenarioTrace(trace) {
  let state = reducerState(trace.action);
  const acceptedEvents = [];
  const rejectedEvents = [];

  for (const event of trace.events) {
    const result = applyReducerEvent(state, event);
    state = result.state;
    if (result.rejected) {
      rejectedEvents.push(result.rejected);
    } else {
      acceptedEvents.push(event);
    }
  }

  return {
    scenario: trace.scenario,
    action: trace.action,
    events: trace.events.map(String),
    finalState: { ...state },
    acceptedEvents,
    rejectedEvents,
  };
}

export function createContactWarningNativeScenarioReducer(platform, platformSignals) {
  return {
    v: 1,
    kind: "device-lifecycle-contact-warning-native-scenario-reducer",
    platform,
    dependsOnUiStateContract: "device-lifecycle-contact-warning-native-ui-state-contract",
    actionFixtureRef: "tests/fixtures/device-lifecycle-contact-warning-actions.v1.json",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    telegramInitData: "forbidden",
    privateKeyMaterial: "forbidden",
    scenarioTraces: CONTACT_WARNING_NATIVE_SCENARIO_TRACES,
    scenarioResults: CONTACT_WARNING_NATIVE_SCENARIO_TRACES.map(runContactWarningNativeScenarioTrace),
    forbiddenBypassTraces: CONTACT_WARNING_NATIVE_FORBIDDEN_BYPASS_TRACES,
    reducerSemantics: CONTACT_WARNING_NATIVE_SCENARIO_REDUCER_SEMANTICS,
    platformSignals,
  };
}

export function contactWarningNativeScenarioReducerMarkers() {
  return [
    "device-lifecycle-contact-warning-native-scenario-reducer",
    "device-lifecycle-contact-warning-native-ui-state-contract",
    "tests/fixtures/device-lifecycle-contact-warning-actions.v1.json",
    "pure local reducer",
    "explicit confirmation before local trust removal",
    "storage failures block resolution",
    "no network access",
    "no production mutation",
    "no Telegram init data",
    "no private key material",
  ];
}
