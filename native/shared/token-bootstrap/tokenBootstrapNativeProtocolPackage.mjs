import {
  TOKEN_BOOTSTRAP_NATIVE_UX_HARNESS as ANDROID_TOKEN_BOOTSTRAP_NATIVE_UX_HARNESS,
} from "../../android/token-bootstrap/tokenBootstrapUxHarness.mjs";
import {
  TOKEN_BOOTSTRAP_NATIVE_UX_HARNESS as IOS_TOKEN_BOOTSTRAP_NATIVE_UX_HARNESS,
} from "../../ios/token-bootstrap/tokenBootstrapUxHarness.mjs";
import {
  TOKEN_BOOTSTRAP_NATIVE_UX_HARNESS as DESKTOP_TOKEN_BOOTSTRAP_NATIVE_UX_HARNESS,
} from "../../desktop/token-bootstrap/tokenBootstrapUxHarness.mjs";

export const TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_PACKAGE = {
  v: 1,
  kind: "device-lifecycle-token-bootstrap-native-protocol-package",
  packageName: "@phantom/native-token-bootstrap-protocol",
  currentServerState: "challenge_submit_public/disabled",
  publicTokenIssuance: "disabled",
  networkAccess: "forbidden",
  productionMutation: "forbidden",
  persistentStorageWrites: "forbidden",
  requiredDependencyStatuses: {
    crossPlatformGate: "ready",
    nativeUxHarness: "native_ux_harness_ready",
  },
  sections: [
    "signed_lifecycle_events",
    "token_bootstrap_contract",
    "token_delivery_aad",
    "secure_storage_contract",
    "local_auth_context",
    "native_ux_harness",
    "runtime_mount_state",
  ],
  protocolVectorRefs: [
    "tests/fixtures/protocol-vectors.v1.json",
    "tests/fixtures/native-token-bootstrap-client-contract.v1.json",
    "tests/fixtures/native-token-bootstrap-cross-platform-gate.v1.json",
    "tests/fixtures/native-token-bootstrap-native-ux-harness.v1.json",
    "tests/fixtures/native-token-bootstrap-production-issuance-smoke-plan.v1.json",
  ],
  sourceModuleRefs: [
    "src/services/deviceLifecycleTokenBootstrapNativeClientContract.ts",
    "src/services/deviceLifecycleTokenBootstrapCrossPlatformGate.ts",
    "src/services/deviceLifecycleTokenBootstrapNativeUxHarness.ts",
    "src/services/deviceLifecycleTokenBootstrapApiContract.ts",
    "src/services/deviceLifecycleTokenDeliveryEnvelope.ts",
    "mini-app/src/deviceLifecycle.ts",
  ],
  platformHarnesses: [
    ANDROID_TOKEN_BOOTSTRAP_NATIVE_UX_HARNESS,
    IOS_TOKEN_BOOTSTRAP_NATIVE_UX_HARNESS,
    DESKTOP_TOKEN_BOOTSTRAP_NATIVE_UX_HARNESS,
  ],
  runtimeGuards: {
    noPublicTokenIssuance: true,
    challengeSubmitPublicDisabled: true,
    noProductionSecrets: true,
    noNetworkAccess: true,
    noProductionMutation: true,
  },
};

export function loadTokenBootstrapNativeProtocolPackage() {
  return TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_PACKAGE;
}
