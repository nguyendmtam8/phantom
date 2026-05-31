import {
  NATIVE_REGISTRATION_AUTH_CONTEXT_SURFACE,
} from "../../shared/app-shell/nativeRegistrationAuthContextSurface.mjs";
import {
  PHANTOM_ANDROID_REGISTRATION_INTENT_SURFACE,
} from "./phantomAndroidRegistrationIntentSurface.mjs";

export const PHANTOM_ANDROID_REGISTRATION_AUTH_CONTEXT_SURFACE = Object.freeze({
  v: 1,
  kind: "phantom-android-registration-auth-context-surface",
  platform: "android",
  nativeSourceRef: "native/android/app-shell/PhantomRegistrationAuthContextSurface.kt",
  surface: NATIVE_REGISTRATION_AUTH_CONTEXT_SURFACE,
  registrationIntentSurfaceManifest: PHANTOM_ANDROID_REGISTRATION_INTENT_SURFACE,
  protocolDocRef: "docs/PROTOCOL.md",
  securityModelRef: "docs/SECURITY_MODEL.md",
  lifecycleAuthDocRef: "docs/LIFECYCLE_API_AUTH_AND_RATE_LIMIT.md",
  tokenResolverRef: "src/services/deviceLifecycleAppTokenResolver.ts",
  appAccountServiceRef: "src/services/appAccountService.ts",
  identityCoreRef: "src/shared/identityProtocolCore.ts",
  fixtureRef: "tests/fixtures/protocol-vectors.v1.json",
  executionMode: "app_owned_auth_context_placeholder_only",
  bindingPolicy: "bind_to_public_registration_intent_hash",
  tokenPolicy: "hash_reference_only_no_plaintext_token",
  outputPolicy: "redacted_auth_context_metadata_only",
  runtimePolicy: "disabled_until_native_registration_enablement_gate",
  runtimeNetworkAccess: "forbidden",
  serverAuthMutation: "forbidden",
  serverRegistrationMutation: "forbidden",
  telegramAuthDependency: "forbidden",
  tokenIssuance: "disabled",
  plaintextTokenReturn: "forbidden",
  plaintextTokenStorage: "forbidden",
  privateMaterialAccess: "forbidden",
  privateKeyExport: "forbidden",
  rawIdentifierDiagnostics: "forbidden",
  persistentAuthLogs: "forbidden",
  productionMutation: "forbidden",
});

export function loadPhantomAndroidRegistrationAuthContextSurface() {
  return PHANTOM_ANDROID_REGISTRATION_AUTH_CONTEXT_SURFACE;
}
