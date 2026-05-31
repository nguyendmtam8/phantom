export const TOKEN_BOOTSTRAP_NATIVE_UX_HARNESS = {
  v: 1,
  kind: "device-lifecycle-token-bootstrap-native-ux-harness",
  artifact: "native_token_bootstrap_ux_artifact_set",
  platform: "desktop",
  currentServerState: "challenge_submit_public/disabled",
  publicTokenIssuance: "disabled",
  networkAccess: "forbidden",
  productionMutation: "forbidden",
  categories: [
    "local_confirmation_ux",
    "linked_device_decrypt_ux",
    "recovery_rollback_ux",
    "release_artifacts",
  ],
  platformSignals: [
    "desktop OS credential vault",
    "Windows Hello",
    "macOS LocalAuthentication",
    "Linux explicit local confirmation",
  ],
  localConfirmation: {
    requiresLocalUserPresence: true,
    signOnlyAfterLocalConfirmation: true,
    noSilentSigning: true,
    noBackgroundApproval: true,
    challengeContextVisible: true,
    replayWarningVisible: true,
  },
  linkedDeviceDecrypt: {
    requesterPlaintextToken: "forbidden",
    storeOnlyAfterAadValidation: true,
    localAuthBeforeDecrypt: true,
    targetDeviceOnly: true,
    decryptFailureIsNonDestructive: true,
  },
  recoveryRollback: {
    rollbackTargetState: "challenge_submit_public/disabled",
    destructiveActionsRequireConfirmation: true,
    expiredChallengeRecoveryVisible: true,
    revokedDeviceRecoveryVisible: true,
    lostDeviceWarningVisible: true,
  },
  releaseArtifacts: {
    signedReleaseArtifactRequired: true,
    releaseTestArtifactsRequired: true,
    telemetryRedactionRequired: true,
    debugTokenExport: "forbidden",
    negativeTestsRequired: true,
  },
};

export function runTokenBootstrapNativeUxHarness() {
  return TOKEN_BOOTSTRAP_NATIVE_UX_HARNESS;
}
