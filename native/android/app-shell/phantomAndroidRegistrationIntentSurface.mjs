import {
  NATIVE_REGISTRATION_INTENT_SURFACE,
} from "../../shared/app-shell/nativeRegistrationIntentSurface.mjs";
import {
  PHANTOM_ANDROID_SECURE_STORAGE_BOUNDARY,
} from "./phantomAndroidSecureStorageBoundary.mjs";
import {
  PHANTOM_ANDROID_IDENTITY_ONBOARDING_SURFACE,
} from "./phantomAndroidIdentityOnboardingSurface.mjs";

export const PHANTOM_ANDROID_REGISTRATION_INTENT_SURFACE = Object.freeze({
  v: 1,
  kind: "phantom-android-registration-intent-surface",
  platform: "android",
  nativeSourceRef: "native/android/app-shell/PhantomRegistrationIntentSurface.kt",
  surface: NATIVE_REGISTRATION_INTENT_SURFACE,
  secureStorageBoundary: PHANTOM_ANDROID_SECURE_STORAGE_BOUNDARY,
  identityOnboardingSurfaceManifest: PHANTOM_ANDROID_IDENTITY_ONBOARDING_SURFACE,
  protocolDocRef: "docs/PROTOCOL.md",
  securityModelRef: "docs/SECURITY_MODEL.md",
  identityCoreRef: "src/shared/identityProtocolCore.ts",
  deviceLifecycleCoreRef: "src/shared/deviceLifecycleProtocolCore.ts",
  fixtureRef: "tests/fixtures/protocol-vectors.v1.json",
  executionMode: "local_registration_intent_package_only",
  outputPolicy: "public_registration_metadata_only",
  networkAccess: "forbidden",
  serverRegistrationMutation: "forbidden",
  telegramAuthDependency: "forbidden",
  tokenIssuance: "disabled",
  serverGeneratedPrivateKeys: "forbidden",
  privateKeyExport: "forbidden",
  plaintextPrivateKeyStorage: "forbidden",
  silentAccountIdentityRotation: "forbidden",
  silentDeviceIdentityRotation: "forbidden",
  cloudBackupOfPrivateKeys: "forbidden",
  productionMutation: "forbidden",
});

export function loadPhantomAndroidRegistrationIntentSurface() {
  return PHANTOM_ANDROID_REGISTRATION_INTENT_SURFACE;
}
