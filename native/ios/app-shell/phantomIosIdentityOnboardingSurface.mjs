import {
  NATIVE_IDENTITY_ONBOARDING_SURFACE,
} from "../../shared/app-shell/nativeIdentityOnboardingSurface.mjs";
import {
  PHANTOM_IOS_SECURE_STORAGE_BOUNDARY,
} from "./phantomIosSecureStorageBoundary.mjs";
import {
  PHANTOM_IOS_SAFETY_VERIFICATION_SURFACE,
} from "./phantomIosSafetyVerificationSurface.mjs";

export const PHANTOM_IOS_IDENTITY_ONBOARDING_SURFACE = Object.freeze({
  v: 1,
  kind: "phantom-ios-identity-onboarding-surface",
  platform: "ios",
  nativeSourceRef: "native/ios/app-shell/PhantomIdentityOnboardingSurface.swift",
  surface: NATIVE_IDENTITY_ONBOARDING_SURFACE,
  secureStorageBoundary: PHANTOM_IOS_SECURE_STORAGE_BOUNDARY,
  safetyVerificationSurfaceManifest: PHANTOM_IOS_SAFETY_VERIFICATION_SURFACE,
  protocolDocRef: "docs/PROTOCOL.md",
  securityModelRef: "docs/SECURITY_MODEL.md",
  identityCoreRef: "src/shared/identityProtocolCore.ts",
  deviceLifecycleCoreRef: "src/shared/deviceLifecycleProtocolCore.ts",
  fixtureRef: "tests/fixtures/protocol-vectors.v1.json",
  executionMode: "local_identity_onboarding_intent_only",
  outputPolicy: "public_identity_metadata_only",
  networkAccess: "forbidden",
  serverIdentityMutation: "forbidden",
  telegramAuthDependency: "forbidden",
  tokenIssuance: "disabled",
  serverGeneratedPrivateKeys: "forbidden",
  privateKeyExport: "forbidden",
  plaintextPrivateKeyStorage: "forbidden",
  silentIdentityKeyRotation: "forbidden",
  cloudBackupOfPrivateKeys: "forbidden",
  productionMutation: "forbidden",
});

export function loadPhantomIosIdentityOnboardingSurface() {
  return PHANTOM_IOS_IDENTITY_ONBOARDING_SURFACE;
}
