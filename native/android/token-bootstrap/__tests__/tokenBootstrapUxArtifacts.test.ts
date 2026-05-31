const artifact = "native_token_bootstrap_ux_artifact_set";
const platform = "android";
const secureStorage = "Android Keystore";
const localAuth = "BiometricPrompt";
const confirmationKind = "native-local-auth";

export const tokenBootstrapNativeUxArtifactAssertions = {
  artifact,
  platform,
  secureStorage,
  localAuth,
  confirmationKind,
  assertNoSilentSigning: true,
  assertNoBackgroundApproval: true,
  assertRequesterNeverSeesPlaintextToken: true,
  assertRollbackToDisabledState: "challenge_submit_public/disabled",
  assertNoDebugTokenExport: true,
  assertReleaseArtifactEvidence: true,
};
