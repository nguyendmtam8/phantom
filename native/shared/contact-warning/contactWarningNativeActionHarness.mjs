export const CONTACT_WARNING_NATIVE_ACTION_REQUIRED_STATUSES = [
  "verification_required",
  "confirmation_required",
  "resolved",
  "unchanged",
  "blocked",
];

export const CONTACT_WARNING_NATIVE_ACTION_SCENARIO_TRACES = [
  "verify_new_device_seen_only",
  "reverify_account_seen_only",
  "revoked_device_requires_confirmation",
  "revoked_device_confirmed_removes_trust",
  "lost_device_confirmed_missing_trust_resolves",
  "revoked_device_storage_failure_blocks",
];

export const CONTACT_WARNING_NATIVE_ACTIONS = {
  verify_new_device: {
    planKind: "open_verification",
    requiresConfirmation: false,
    seenOnly: true,
    resolvesWarning: false,
    localTrustRemovalBeforeResolution: false,
    serverLifecycleMutation: "forbidden",
    silentTrustUpdate: "forbidden",
  },
  stop_using_revoked_device: {
    planKind: "remove_local_trust",
    requiresConfirmation: true,
    seenOnly: false,
    resolvesWarning: true,
    localTrustRemovalBeforeResolution: true,
    serverLifecycleMutation: "forbidden",
    silentTrustUpdate: "forbidden",
    confirmation: "revoked_device",
    resolution: "removed_revoked_device",
  },
  review_lost_device: {
    planKind: "remove_local_trust",
    requiresConfirmation: true,
    seenOnly: false,
    resolvesWarning: true,
    localTrustRemovalBeforeResolution: true,
    serverLifecycleMutation: "forbidden",
    silentTrustUpdate: "forbidden",
    confirmation: "lost_device",
    resolution: "reviewed_lost_device",
  },
  reverify_account: {
    planKind: "open_verification",
    requiresConfirmation: false,
    seenOnly: true,
    resolvesWarning: false,
    localTrustRemovalBeforeResolution: false,
    serverLifecycleMutation: "forbidden",
    silentTrustUpdate: "forbidden",
  },
};

export function createContactWarningNativeActionHarness(platform, platformSignals) {
  return {
    v: 1,
    kind: "device-lifecycle-contact-warning-native-action-harness",
    platform,
    fixtureRef: "tests/fixtures/device-lifecycle-contact-warning-actions.v1.json",
    contract: "device_lifecycle_contact_warning_actions",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    telegramInitData: "forbidden",
    privateKeyMaterial: "forbidden",
    requiredActionStatuses: CONTACT_WARNING_NATIVE_ACTION_REQUIRED_STATUSES,
    scenarioTraces: CONTACT_WARNING_NATIVE_ACTION_SCENARIO_TRACES,
    actions: CONTACT_WARNING_NATIVE_ACTIONS,
    platformSignals,
  };
}

export function contactWarningNativeActionHarnessMarkers() {
  return [
    "device-lifecycle-contact-warning-native-action-harness",
    "device_lifecycle_contact_warning_actions",
    "tests/fixtures/device-lifecycle-contact-warning-actions.v1.json",
    "no network access",
    "no production mutation",
    "no Telegram init data",
    "no private key material",
  ];
}
