import {
  TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_PACKAGE,
} from "../../shared/token-bootstrap/tokenBootstrapNativeProtocolPackage.mjs";
import {
  TOKEN_BOOTSTRAP_NATIVE_UX_HARNESS,
} from "./tokenBootstrapUxHarness.mjs";

export const TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_ADAPTER = {
  v: 1,
  kind: "device-lifecycle-token-bootstrap-native-protocol-adapter",
  platform: "android",
  adapterName: "phantom-android-token-bootstrap-protocol-adapter",
  currentServerState: "challenge_submit_public/disabled",
  publicTokenIssuance: "disabled",
  networkAccess: "forbidden",
  productionMutation: "forbidden",
  persistentStorageWrites: "forbidden",
  sharedProtocolPackage: TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_PACKAGE,
  platformHarness: TOKEN_BOOTSTRAP_NATIVE_UX_HARNESS,
  surfaces: [
    "protocol_package_import",
    "bootstrap_intent_builder",
    "challenge_display_view_model",
    "local_confirmation_gate",
    "linked_device_delivery_decoder",
    "recovery_rollback_view_model",
  ],
  bindings: {
    protocolPackageImport: "native/shared/token-bootstrap/tokenBootstrapNativeProtocolPackage.mjs",
    secureStorageContractRef: "docs/ANDROID_SECURE_STORAGE_CONTRACT.md",
    localAuthContractRef: "docs/ANDROID_LOCAL_AUTH_SIGNING_CONTRACT.md",
    uxHarnessRef: "native/android/token-bootstrap/tokenBootstrapUxHarness.mjs",
  },
  runtimeGuards: {
    appOwnedAuthRequired: true,
    noTelegramBridgeAuth: true,
    localConfirmationBeforeSigning: true,
    linkedDeviceDeliveryEncryptedOnly: true,
    noPlaintextRequesterToken: true,
    rollbackToDisabledState: true,
  },
};

export function loadTokenBootstrapNativeProtocolAdapter() {
  return TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_ADAPTER;
}
