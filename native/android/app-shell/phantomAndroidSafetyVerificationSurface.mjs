import {
  NATIVE_SAFETY_VERIFICATION_SURFACE,
} from "../../shared/app-shell/nativeSafetyVerificationSurface.mjs";

export const PHANTOM_ANDROID_SAFETY_VERIFICATION_SURFACE = Object.freeze({
  v: 1,
  kind: "phantom-android-safety-verification-surface",
  platform: "android",
  nativeSourceRef: "native/android/app-shell/PhantomSafetyVerificationSurface.kt",
  surface: NATIVE_SAFETY_VERIFICATION_SURFACE,
  identityCoreRef: "src/shared/identityProtocolCore.ts",
  fixtureRef: "tests/fixtures/protocol-vectors.v1.json",
  executionMode: "local_public_metadata_only",
  trustMutationPolicy: "local_explicit_user_action_only",
  networkAccess: "forbidden",
  serverTrustMutation: "forbidden",
  telegramAuthDependency: "forbidden",
  privateMaterialAccess: "forbidden",
  plaintextMessages: "forbidden",
  plaintextAttachments: "forbidden",
  productionMutation: "forbidden",
});

export function loadPhantomAndroidSafetyVerificationSurface() {
  return PHANTOM_ANDROID_SAFETY_VERIFICATION_SURFACE;
}
