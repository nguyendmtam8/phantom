import {
  NATIVE_IDENTITY_ONBOARDING_SURFACE,
} from "../../shared/app-shell/nativeIdentityOnboardingSurface.mjs";
import {
  PHANTOM_ANDROID_SECURE_STORAGE_BOUNDARY,
} from "./phantomAndroidSecureStorageBoundary.mjs";
import {
  PHANTOM_ANDROID_SAFETY_VERIFICATION_SURFACE,
} from "./phantomAndroidSafetyVerificationSurface.mjs";

export const PHANTOM_ANDROID_IDENTITY_ONBOARDING_SURFACE = Object.freeze({
  v: 1,
  kind: "phantom-android-identity-onboarding-surface",
  platform: "android",
  nativeSourceRef: "native/android/app-shell/PhantomIdentityOnboardingSurface.kt",
  surface: NATIVE_IDENTITY_ONBOARDING_SURFACE,
  secureStorageBoundary: PHANTOM_ANDROID_SECURE_STORAGE_BOUNDARY,
  safetyVerificationSurfaceManifest: PHANTOM_ANDROID_SAFETY_VERIFICATION_SURFACE,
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

export function loadPhantomAndroidIdentityOnboardingSurface() {
  return PHANTOM_ANDROID_IDENTITY_ONBOARDING_SURFACE;
}
