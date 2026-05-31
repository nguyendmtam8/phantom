import {
  NATIVE_REGISTRATION_INTENT_SURFACE,
} from "../../shared/app-shell/nativeRegistrationIntentSurface.mjs";
import {
  PHANTOM_IOS_SECURE_STORAGE_BOUNDARY,
} from "./phantomIosSecureStorageBoundary.mjs";
import {
  PHANTOM_IOS_IDENTITY_ONBOARDING_SURFACE,
} from "./phantomIosIdentityOnboardingSurface.mjs";

export const PHANTOM_IOS_REGISTRATION_INTENT_SURFACE = Object.freeze({
  v: 1,
  kind: "phantom-ios-registration-intent-surface",
  platform: "ios",
  nativeSourceRef: "native/ios/app-shell/PhantomRegistrationIntentSurface.swift",
  surface: NATIVE_REGISTRATION_INTENT_SURFACE,
  secureStorageBoundary: PHANTOM_IOS_SECURE_STORAGE_BOUNDARY,
  identityOnboardingSurfaceManifest: PHANTOM_IOS_IDENTITY_ONBOARDING_SURFACE,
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

export function loadPhantomIosRegistrationIntentSurface() {
  return PHANTOM_IOS_REGISTRATION_INTENT_SURFACE;
}
