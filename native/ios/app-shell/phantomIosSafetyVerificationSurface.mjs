import {
  NATIVE_SAFETY_VERIFICATION_SURFACE,
} from "../../shared/app-shell/nativeSafetyVerificationSurface.mjs";

export const PHANTOM_IOS_SAFETY_VERIFICATION_SURFACE = Object.freeze({
  v: 1,
  kind: "phantom-ios-safety-verification-surface",
  platform: "ios",
  nativeSourceRef: "native/ios/app-shell/PhantomSafetyVerificationSurface.swift",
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

export function loadPhantomIosSafetyVerificationSurface() {
  return PHANTOM_IOS_SAFETY_VERIFICATION_SURFACE;
}
