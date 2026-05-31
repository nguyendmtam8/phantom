import {
  NATIVE_LOCAL_DEVICE_IDENTITY_BOUNDARY,
} from "../../shared/app-shell/nativeLocalDeviceIdentityBoundary.mjs";

export const PHANTOM_ANDROID_SECURE_STORAGE_BOUNDARY = Object.freeze({
  v: 1,
  kind: "phantom-android-secure-storage-boundary",
  platform: "android",
  phase: "native_phase_a_protocol_compatible_app_shells",
  storageContractRef: "docs/ANDROID_SECURE_STORAGE_CONTRACT.md",
  fixtureRef: "tests/fixtures/android-secure-storage-adapter.v1.json",
  nativeSourceRef: "native/android/app-shell/PhantomSecureStorageBoundary.kt",
  localDeviceIdentityBoundary: NATIVE_LOCAL_DEVICE_IDENTITY_BOUNDARY,
  keystoreProvider: "AndroidKeyStore",
  lifecycleAuthTokenStorage: "keystore-encrypted-secret",
  privateKeyStorage: "keystore-generated-private-key",
  privateKeysNonExportable: true,
  localUserAuthRequired: true,
  cloudBackup: "forbidden",
  adbBackup: "forbidden",
  plaintextAtRest: "forbidden",
  publicTokenIssuance: "disabled",
  productionRelease: "forbidden",
});

export function loadPhantomAndroidSecureStorageBoundary() {
  return PHANTOM_ANDROID_SECURE_STORAGE_BOUNDARY;
}
