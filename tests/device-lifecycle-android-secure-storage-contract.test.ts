import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import {
  createDeviceLifecycleAndroidSecureStorageFixtureSet,
  createDeviceLifecycleAndroidSecureStorageReferenceAdapter,
  DEVICE_LIFECYCLE_ANDROID_MAX_AUTH_VALIDITY_WINDOW_SEC,
  DEVICE_LIFECYCLE_ANDROID_MIN_API_LEVEL,
  evaluateDeviceLifecycleAndroidSecureStorageAdapter,
  type DeviceLifecycleAndroidSecureStorageAdapterDeclaration,
  type DeviceLifecycleAndroidSecureStorageFixtureSet,
} from "../src/services/deviceLifecycleAndroidSecureStorageContract.js";

const fixtureRaw = readFileSync(
  new URL("./fixtures/android-secure-storage-adapter.v1.json", import.meta.url),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as DeviceLifecycleAndroidSecureStorageFixtureSet;

function cloneAdapter(
  adapter: DeviceLifecycleAndroidSecureStorageAdapterDeclaration,
): DeviceLifecycleAndroidSecureStorageAdapterDeclaration {
  return JSON.parse(JSON.stringify(adapter)) as DeviceLifecycleAndroidSecureStorageAdapterDeclaration;
}

function issueStatuses(adapter: DeviceLifecycleAndroidSecureStorageAdapterDeclaration): string[] {
  const evaluation = evaluateDeviceLifecycleAndroidSecureStorageAdapter(adapter);
  return evaluation.issues.map((issue) => issue.status);
}

test("Android secure-storage adapter fixtures are canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleAndroidSecureStorageFixtureSet(), null, 2)}\n`,
  );
});

test("Android secure-storage reference adapter is ready", () => {
  const adapter = createDeviceLifecycleAndroidSecureStorageReferenceAdapter();

  assert.deepEqual(evaluateDeviceLifecycleAndroidSecureStorageAdapter(adapter), {
    status: "ready",
    issues: [],
  });
  assert.equal(adapter.keystore.provider, "AndroidKeyStore");
  assert.equal(adapter.keystore.min_api_level, DEVICE_LIFECYCLE_ANDROID_MIN_API_LEVEL);
  assert.equal(adapter.secrets.lifecycle_auth_token?.storage_mode, "keystore-encrypted-secret");
  assert.equal(adapter.secrets.signing_private_key?.storage_mode, "keystore-generated-private-key");
  assert.equal(adapter.secrets.device_private_key?.storage_mode, "keystore-generated-private-key");
});

test("Android secure-storage ready fixture evaluates cleanly", () => {
  assert.deepEqual(fixtures.ready_adapter, createDeviceLifecycleAndroidSecureStorageReferenceAdapter());
  assert.deepEqual(evaluateDeviceLifecycleAndroidSecureStorageAdapter(fixtures.ready_adapter), {
    status: "ready",
    issues: [],
  });
});

test("Android secure-storage negative fixtures preserve expected typed issue statuses", () => {
  assert.equal(fixtures.negative_adapters.length, 3);

  for (const negative of fixtures.negative_adapters) {
    assert.deepEqual(issueStatuses(negative.adapter), negative.expected_issue_statuses, negative.name);
  }
});

test("Android secure-storage adapter rejects weak token storage", () => {
  const adapter = cloneAdapter(createDeviceLifecycleAndroidSecureStorageReferenceAdapter());
  adapter.secrets.lifecycle_auth_token = {
    secret: "lifecycle_auth_token",
    android_keystore_alias: "token",
    storage_mode: "plaintext-shared-preferences",
    plaintext_at_rest: true,
    exportable: false,
    cloud_backup: true,
    adb_backup: false,
    logs_plaintext: true,
    requires_device_unlock: false,
    user_auth_required: false,
    auth_validity_window_sec: DEVICE_LIFECYCLE_ANDROID_MAX_AUTH_VALIDITY_WINDOW_SEC + 1,
    invalidated_by_biometric_enrollment: false,
  };

  assert.deepEqual(issueStatuses(adapter), [
    "secret_alias_invalid",
    "secret_storage_mode_mismatch",
    "secret_plaintext_at_rest",
    "secret_backup_enabled",
    "secret_logs_plaintext",
    "secret_not_device_unlock_bound",
    "secret_user_auth_missing",
    "secret_auth_window_too_long",
    "secret_not_invalidated_by_biometric_enrollment",
  ]);
});

test("Android secure-storage adapter rejects exportable private keys and weak Keystore policy", () => {
  const adapter = cloneAdapter(createDeviceLifecycleAndroidSecureStorageReferenceAdapter());
  adapter.keystore = {
    ...adapter.keystore,
    min_api_level: DEVICE_LIFECYCLE_ANDROID_MIN_API_LEVEL - 1,
    use_hardware_backed_when_available: false,
    use_strongbox_when_available: false,
    private_keys_generated_in_keystore: false,
    private_keys_non_exportable: false,
  };
  adapter.secrets.signing_private_key = {
    ...adapter.secrets.signing_private_key!,
    storage_mode: "keystore-encrypted-secret",
    exportable: true,
  };
  adapter.secrets.device_private_key = {
    ...adapter.secrets.device_private_key!,
    storage_mode: "keystore-encrypted-secret",
    exportable: true,
  };

  assert.deepEqual(issueStatuses(adapter), [
    "min_api_level_too_low",
    "hardware_backing_not_preferred",
    "strongbox_not_preferred",
    "private_keys_not_keystore_generated",
    "private_keys_exportable",
    "secret_storage_mode_mismatch",
    "secret_exportable",
    "secret_storage_mode_mismatch",
    "secret_exportable",
  ]);
});

test("Android secure-storage adapter remains private and unmounted", () => {
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");

  assert.equal(serverSource.includes("deviceLifecycleAndroidSecureStorageContract"), false);
  assert.equal(serverSource.includes("createDeviceLifecycleAndroidSecureStorageReferenceAdapter"), false);
  assert.equal(serverSource.includes("/api/me/device-lifecycle/android-secure-storage"), false);
});
