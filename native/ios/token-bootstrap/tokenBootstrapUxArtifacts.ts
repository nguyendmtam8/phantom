export const TOKEN_BOOTSTRAP_NATIVE_UX_ARTIFACT = {
  artifact: "native_token_bootstrap_ux_artifact_set",
  platform: "ios",
  currentServerState: "challenge_submit_public/disabled",
  secureStorage: "iOS Keychain",
  localAuth: "LAContext",
  privateKeyPreference: "Secure Enclave when available",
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
