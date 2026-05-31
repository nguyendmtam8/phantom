export const CONTACT_WARNING_NATIVE_UI_STATES = [
  "inbox_warning_visible",
  "verification_surface_open",
  "confirmation_prompt_visible",
  "local_trust_removal_pending",
  "warning_resolved",
  "blocked_error_visible",
  "unchanged_notice_visible",
];

const verifyFlow = {
  action: "verify_new_device",
  startState: "inbox_warning_visible",
  terminalStatus: "verification_required",
  terminalState: "verification_surface_open",
  visibleStates: ["inbox_warning_visible", "verification_surface_open"],
  transitions: [
    { from: "inbox_warning_visible", to: "verification_surface_open", event: "open_verification" },
  ],
  forbiddenBypassTransitions: [
    { from: "inbox_warning_visible", to: "warning_resolved", event: "forbidden_tap_resolve" },
  ],
  requiresExplicitConfirmation: false,
  opensVerificationSurface: true,
  seenOnlyUntilVerified: true,
  resolvesOnTap: false,
  localTrustRemovalBeforeResolve: false,
  blocksOnTrustRemovalFailure: false,
  serverLifecycleMutation: "forbidden",
  silentTrustUpdate: "forbidden",
};

const reverifyFlow = {
  ...verifyFlow,
  action: "reverify_account",
};

const revokedFlow = {
  action: "stop_using_revoked_device",
  startState: "inbox_warning_visible",
  terminalStatus: "resolved",
  terminalState: "warning_resolved",
  visibleStates: [
    "inbox_warning_visible",
    "confirmation_prompt_visible",
    "local_trust_removal_pending",
    "warning_resolved",
    "blocked_error_visible",
  ],
  transitions: [
    { from: "inbox_warning_visible", to: "confirmation_prompt_visible", event: "request_confirmation" },
    { from: "confirmation_prompt_visible", to: "local_trust_removal_pending", event: "confirm_revoked_device" },
    { from: "local_trust_removal_pending", to: "warning_resolved", event: "local_trust_removed" },
    { from: "local_trust_removal_pending", to: "blocked_error_visible", event: "local_trust_removal_failed" },
  ],
  forbiddenBypassTransitions: [
    { from: "inbox_warning_visible", to: "warning_resolved", event: "forbidden_no_confirmation" },
    { from: "confirmation_prompt_visible", to: "warning_resolved", event: "forbidden_no_local_trust_removal" },
  ],
  requiresExplicitConfirmation: true,
  confirmationReason: "revoked_device",
  resolution: "removed_revoked_device",
  opensVerificationSurface: false,
  seenOnlyUntilVerified: false,
  resolvesOnTap: false,
  localTrustRemovalBeforeResolve: true,
  blocksOnTrustRemovalFailure: true,
  serverLifecycleMutation: "forbidden",
  silentTrustUpdate: "forbidden",
};

const lostFlow = {
  ...revokedFlow,
  action: "review_lost_device",
  confirmationReason: "lost_device",
  resolution: "reviewed_lost_device",
  transitions: [
    { from: "inbox_warning_visible", to: "confirmation_prompt_visible", event: "request_confirmation" },
    { from: "confirmation_prompt_visible", to: "local_trust_removal_pending", event: "confirm_lost_device" },
    { from: "local_trust_removal_pending", to: "warning_resolved", event: "local_trust_removed_or_missing" },
    { from: "local_trust_removal_pending", to: "blocked_error_visible", event: "local_trust_removal_failed" },
  ],
};

export const CONTACT_WARNING_NATIVE_UI_ACTIONS = {
  verify_new_device: verifyFlow,
  stop_using_revoked_device: revokedFlow,
  review_lost_device: lostFlow,
  reverify_account: reverifyFlow,
};

export const CONTACT_WARNING_NATIVE_UI_SCENARIO_TRACES = [
  {
    scenario: "verify_new_device_seen_only",
    action: "verify_new_device",
    expectedStatus: "verification_required",
    expectedTerminalState: "verification_surface_open",
  },
  {
    scenario: "reverify_account_seen_only",
    action: "reverify_account",
    expectedStatus: "verification_required",
    expectedTerminalState: "verification_surface_open",
  },
  {
    scenario: "revoked_device_requires_confirmation",
    action: "stop_using_revoked_device",
    expectedStatus: "confirmation_required",
    expectedTerminalState: "confirmation_prompt_visible",
  },
  {
    scenario: "revoked_device_confirmed_removes_trust",
    action: "stop_using_revoked_device",
    expectedStatus: "resolved",
    expectedTerminalState: "warning_resolved",
  },
  {
    scenario: "lost_device_confirmed_missing_trust_resolves",
    action: "review_lost_device",
    expectedStatus: "resolved",
    expectedTerminalState: "warning_resolved",
  },
  {
    scenario: "revoked_device_storage_failure_blocks",
    action: "stop_using_revoked_device",
    expectedStatus: "blocked",
    expectedTerminalState: "blocked_error_visible",
  },
];

export function createContactWarningNativeUiStateContract(platform, platformSurfaces) {
  return {
    v: 1,
    kind: "device-lifecycle-contact-warning-native-ui-state-contract",
    platform,
    dependsOnActionHarness: "device-lifecycle-contact-warning-native-action-harness",
    actionFixtureRef: "tests/fixtures/device-lifecycle-contact-warning-actions.v1.json",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    telegramInitData: "forbidden",
    privateKeyMaterial: "forbidden",
    states: CONTACT_WARNING_NATIVE_UI_STATES,
    actions: CONTACT_WARNING_NATIVE_UI_ACTIONS,
    scenarioTraces: CONTACT_WARNING_NATIVE_UI_SCENARIO_TRACES,
    platformSurfaces,
  };
}

export function contactWarningNativeUiStateContractMarkers() {
  return [
    "device-lifecycle-contact-warning-native-ui-state-contract",
    "device-lifecycle-contact-warning-native-action-harness",
    "tests/fixtures/device-lifecycle-contact-warning-actions.v1.json",
    "explicit confirmation before local trust removal",
    "verification actions are seen-only",
    "no network access",
    "no production mutation",
    "no Telegram init data",
    "no private key material",
  ];
}
