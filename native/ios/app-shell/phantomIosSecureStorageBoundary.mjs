import {
  NATIVE_LOCAL_DEVICE_IDENTITY_BOUNDARY,
} from "../../shared/app-shell/nativeLocalDeviceIdentityBoundary.mjs";

export const PHANTOM_IOS_SECURE_STORAGE_BOUNDARY = Object.freeze({
  v: 1,
  kind: "phantom-ios-secure-storage-boundary",
  platform: "ios",
  phase: "native_phase_a_protocol_compatible_app_shells",
  storageContractRef: "docs/IOS_SECURE_STORAGE_LOCAL_AUTH_CONTRACT.md",
  fixtureRef: "tests/fixtures/ios-secure-storage-local-auth-adapter.v1.json",
  nativeSourceRef: "native/ios/app-shell/PhantomSecureStorageBoundary.swift",
  localDeviceIdentityBoundary: NATIVE_LOCAL_DEVICE_IDENTITY_BOUNDARY,
  keychainProvider: "AppleKeychain",
  lifecycleAuthTokenStorage: "keychain-generic-password",
  privateKeyStorage: "secure-enclave-private-key-when-available",
  privateKeysNonExportable: true,
  localUserAuthRequired: true,
  iCloudSync: "forbidden",
  iCloudBackup: "forbidden",
  plaintextAtRest: "forbidden",
  publicTokenIssuance: "disabled",
  productionRelease: "forbidden",
});

export function loadPhantomIosSecureStorageBoundary() {
  return PHANTOM_IOS_SECURE_STORAGE_BOUNDARY;
}
