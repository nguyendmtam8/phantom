import {
  NATIVE_REGISTRATION_TRANSPORT_ADAPTER,
} from "../../shared/app-shell/nativeRegistrationTransportAdapter.mjs";
import {
  PHANTOM_IOS_REGISTRATION_INTENT_SURFACE,
} from "./phantomIosRegistrationIntentSurface.mjs";
import {
  PHANTOM_IOS_REGISTRATION_AUTH_CONTEXT_SURFACE,
} from "./phantomIosRegistrationAuthContextSurface.mjs";

export const PHANTOM_IOS_REGISTRATION_TRANSPORT_ADAPTER = Object.freeze({
  v: 1,
  kind: "phantom-ios-registration-transport-adapter",
  platform: "ios",
  nativeSourceRef: "native/ios/app-shell/PhantomRegistrationTransportAdapter.swift",
  adapter: NATIVE_REGISTRATION_TRANSPORT_ADAPTER,
  registrationIntentSurfaceManifest: PHANTOM_IOS_REGISTRATION_INTENT_SURFACE,
  registrationAuthContextSurfaceManifest: PHANTOM_IOS_REGISTRATION_AUTH_CONTEXT_SURFACE,
  protocolDocRef: "docs/PROTOCOL.md",
  securityModelRef: "docs/SECURITY_MODEL.md",
  operationsRunbookRef: "docs/OPERATIONS_RUNBOOK.md",
  identityCoreRef: "src/shared/identityProtocolCore.ts",
  deviceLifecycleCoreRef: "src/shared/deviceLifecycleProtocolCore.ts",
  fixtureRef: "tests/fixtures/protocol-vectors.v1.json",
  executionMode: "disabled_until_native_registration_enablement_gate",
  authPolicy: "app_owned_auth_required_before_enablement",
  retryPolicy: "bounded_retry_metadata_only",
  outputPolicy: "redacted_registration_transport_metadata_only",
  runtimeNetworkAccess: "forbidden",
  serverRegistrationMutation: "forbidden",
  telegramAuthDependency: "forbidden",
  tokenIssuance: "disabled",
  plaintextTokenReturn: "forbidden",
  privateMaterialAccess: "forbidden",
  privateKeyExport: "forbidden",
  rawIdentifierDiagnostics: "forbidden",
  persistentTransportLogs: "forbidden",
  unboundedRetry: "forbidden",
  productionMutation: "forbidden",
});

export function loadPhantomIosRegistrationTransportAdapter() {
  return PHANTOM_IOS_REGISTRATION_TRANSPORT_ADAPTER;
}
