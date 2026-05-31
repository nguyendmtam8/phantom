export const TOKEN_BOOTSTRAP_NATIVE_UX_ARTIFACT = {
  artifact: "native_token_bootstrap_ux_artifact_set",
  platform: "desktop",
  currentServerState: "challenge_submit_public/disabled",
  secureStorage: "desktop OS credential vault",
  localAuth: [
    "Windows Hello",
    "macOS LocalAuthentication",
    "Linux explicit local confirmation",
  ],
  categories: [
    "local_confirmation_ux",
    "linked_device_decrypt_ux",
    "recovery_rollback_ux",
    "release_artifacts",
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
  },
  recoveryRollback: {
    rollbackTargetState: "challenge_submit_public/disabled",
    destructiveActionsRequireConfirmation: true,
    decryptFailureIsNonDestructive: true,
  },
  releaseArtifacts: {
    signedReleaseArtifactRequired: true,
    releaseTestArtifactsRequired: true,
    telemetryRedactionRequired: true,
    debugTokenExport: "forbidden",
  },
} as const;
