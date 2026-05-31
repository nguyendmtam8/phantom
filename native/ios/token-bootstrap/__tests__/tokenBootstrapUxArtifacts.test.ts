const artifact = "native_token_bootstrap_ux_artifact_set";
const platform = "ios";
const secureStorage = "iOS Keychain";
const localAuth = "LAContext";
const privateKeyPreference = "Secure Enclave when available";

export const tokenBootstrapNativeUxArtifactAssertions = {
  artifact,
  platform,
  secureStorage,
  localAuth,
  privateKeyPreference,
  assertNoSilentSigning: true,
  assertNoBackgroundApproval: true,
  assertRequesterNeverSeesPlaintextToken: true,
  assertRollbackToDisabledState: "challenge_submit_public/disabled",
  assertNoDebugTokenExport: true,
  assertReleaseArtifactEvidence: true,
};
