const artifact = "native_token_bootstrap_ux_artifact_set";
const platform = "desktop";
const secureStorage = "desktop OS credential vault";
const windowsLocalAuth = "Windows Hello";
const macosLocalAuth = "macOS LocalAuthentication";
const linuxLocalAuth = "Linux explicit local confirmation";

export const tokenBootstrapNativeUxArtifactAssertions = {
  artifact,
  platform,
  secureStorage,
  windowsLocalAuth,
  macosLocalAuth,
  linuxLocalAuth,
  assertNoSilentSigning: true,
  assertNoBackgroundApproval: true,
  assertRequesterNeverSeesPlaintextToken: true,
  assertRollbackToDisabledState: "challenge_submit_public/disabled",
  assertNoDebugTokenExport: true,
  assertReleaseArtifactEvidence: true,
};
