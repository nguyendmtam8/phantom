import {
  NATIVE_CALL_VERIFICATION_SURFACE,
} from "../../shared/app-shell/nativeCallVerificationSurface.mjs";

export const PHANTOM_IOS_CALL_VERIFICATION_SURFACE = Object.freeze({
  v: 1,
  kind: "phantom-ios-call-verification-surface",
  platform: "ios",
  nativeSourceRef: "native/ios/app-shell/PhantomCallVerificationSurface.swift",
  surface: NATIVE_CALL_VERIFICATION_SURFACE,
  callCoreRef: "src/shared/callVerificationProtocolCore.ts",
  fixtureRef: "tests/fixtures/protocol-vectors.v1.json",
  executionMode: "local_public_call_metadata_only",
  trustMutationPolicy: "call_trust_visible_comparison_only",
  relayOnlyPolicy: "user_visible_required",
  networkAccess: "forbidden",
  mediaCapture: "forbidden",
  signalingRelay: "forbidden",
  turnCredentialFetch: "forbidden",
  authRefresh: "forbidden",
  tokenIssuance: "disabled",
  privateMaterialAccess: "forbidden",
  productionMutation: "forbidden",
});

export function loadPhantomIosCallVerificationSurface() {
  return PHANTOM_IOS_CALL_VERIFICATION_SURFACE;
}
