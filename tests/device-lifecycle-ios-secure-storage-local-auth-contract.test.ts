import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import {
  createDeviceLifecycleIosSecureStorageLocalAuthFixtureSet,
  createDeviceLifecycleIosSecureStorageLocalAuthReferenceAdapter,
  DEVICE_LIFECYCLE_IOS_MIN_MAJOR_VERSION,
  evaluateDeviceLifecycleIosSecureStorageLocalAuthAdapter,
  type DeviceLifecycleIosSecureStorageLocalAuthAdapterDeclaration,
  type DeviceLifecycleIosSecureStorageLocalAuthFixtureSet,
} from "../src/services/deviceLifecycleIosSecureStorageLocalAuthContract.js";

const fixtureRaw = readFileSync(
  new URL("./fixtures/ios-secure-storage-local-auth-adapter.v1.json", import.meta.url),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as DeviceLifecycleIosSecureStorageLocalAuthFixtureSet;

function cloneAdapter(
  adapter: DeviceLifecycleIosSecureStorageLocalAuthAdapterDeclaration,
): DeviceLifecycleIosSecureStorageLocalAuthAdapterDeclaration {
  return JSON.parse(JSON.stringify(adapter)) as DeviceLifecycleIosSecureStorageLocalAuthAdapterDeclaration;
}

function issueStatuses(adapter: DeviceLifecycleIosSecureStorageLocalAuthAdapterDeclaration): string[] {
  const evaluation = evaluateDeviceLifecycleIosSecureStorageLocalAuthAdapter(adapter);
  return evaluation.issues.map((issue) => issue.status);
}

test("iOS secure-storage/local-auth fixtures are canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleIosSecureStorageLocalAuthFixtureSet(), null, 2)}\n`,
  );
});

test("iOS secure-storage/local-auth reference adapter is ready", () => {
  const adapter = createDeviceLifecycleIosSecureStorageLocalAuthReferenceAdapter();

  assert.deepEqual(evaluateDeviceLifecycleIosSecureStorageLocalAuthAdapter(adapter), {
    status: "ready",
    issues: [],
  });
  assert.equal(adapter.platform, "ios");
  assert.equal(adapter.keychain.provider, "AppleKeychain");
  assert.equal(adapter.keychain.min_ios_major_version, DEVICE_LIFECYCLE_IOS_MIN_MAJOR_VERSION);
  assert.equal(adapter.keychain.use_secure_enclave_when_available, true);
  assert.equal(adapter.secrets.lifecycle_auth_token?.storage_mode, "keychain-generic-password");
  assert.equal(adapter.secrets.signing_private_key?.storage_mode, "secure-enclave-private-key-when-available");
  assert.equal(adapter.secrets.device_private_key?.storage_mode, "secure-enclave-private-key-when-available");
  assert.equal(adapter.operations.token_bootstrap_signing?.uses_secret, "signing_private_key");
  assert.equal(adapter.operations.token_bootstrap_signing?.allowable_reuse_duration_sec, 0);
  assert.equal(adapter.operations.linked_device_token_decrypt?.uses_secret, "device_private_key");
});

test("iOS secure-storage/local-auth ready fixture evaluates cleanly", () => {
  assert.deepEqual(fixtures.ready_adapter, createDeviceLifecycleIosSecureStorageLocalAuthReferenceAdapter());
  assert.deepEqual(evaluateDeviceLifecycleIosSecureStorageLocalAuthAdapter(fixtures.ready_adapter), {
    status: "ready",
    issues: [],
  });
});

test("iOS secure-storage/local-auth negative fixtures preserve expected typed issue statuses", () => {
  assert.equal(fixtures.negative_adapters.length, 4);

  for (const negative of fixtures.negative_adapters) {
    assert.deepEqual(issueStatuses(negative.adapter), negative.expected_issue_statuses, negative.name);
  }
});

test("iOS secure-storage/local-auth rejects iCloud-synced token storage", () => {
  const adapter = cloneAdapter(createDeviceLifecycleIosSecureStorageLocalAuthReferenceAdapter());
  adapter.backup = {
    icloud_keychain_sync_allowed: true,
    icloud_backup_allowed: true,
    device_migration_allowed: true,
  };
  adapter.secrets.lifecycle_auth_token = {
    secret: "lifecycle_auth_token",
    keychain_label: "token",
    storage_mode: "plaintext-user-defaults",
    accessibility: "kSecAttrAccessibleAfterFirstUnlock",
    access_control: "none",
    synchronizable: true,
    this_device_only: false,
    plaintext_at_rest: true,
    exportable: false,
    included_in_backup: true,
    logs_plaintext: true,
    requires_device_unlock: false,
    local_auth_required: false,
    biometric_set_bound: false,
  };

  assert.deepEqual(issueStatuses(adapter), [
    "backup_or_sync_enabled",
    "secret_label_invalid",
    "secret_storage_mode_mismatch",
    "secret_accessibility_mismatch",
    "secret_access_control_mismatch",
    "secret_sync_enabled",
    "secret_not_this_device_only",
    "secret_plaintext_at_rest",
    "secret_backup_enabled",
    "secret_logs_plaintext",
    "secret_not_device_unlock_bound",
    "secret_local_auth_missing",
  ]);
});

test("iOS secure-storage/local-auth rejects exportable private keys and weak Keychain policy", () => {
  const adapter = cloneAdapter(createDeviceLifecycleIosSecureStorageLocalAuthReferenceAdapter());
  adapter.keychain = {
    ...adapter.keychain,
    min_ios_major_version: DEVICE_LIFECYCLE_IOS_MIN_MAJOR_VERSION - 1,
    access_group_scoped_to_app: false,
    use_secure_enclave_when_available: false,
    private_keys_generated_on_device: false,
    private_keys_non_exportable: false,
    fallback_keychain_keys_non_exportable: false,
  };
  adapter.secrets.signing_private_key = {
    ...adapter.secrets.signing_private_key!,
    storage_mode: "keychain-generic-password",
    access_control: "userPresence",
    exportable: true,
    biometric_set_bound: false,
  };
  adapter.secrets.device_private_key = {
    ...adapter.secrets.device_private_key!,
    storage_mode: "keychain-generic-password",
    access_control: "userPresence",
    exportable: true,
    biometric_set_bound: false,
  };

  assert.deepEqual(issueStatuses(adapter), [
    "min_ios_version_too_low",
    "keychain_scope_missing",
    "secure_enclave_not_preferred",
    "private_keys_not_device_generated",
    "private_keys_exportable",
    "secret_storage_mode_mismatch",
    "secret_access_control_mismatch",
    "secret_exportable",
    "secret_biometric_binding_missing",
    "secret_storage_mode_mismatch",
    "secret_access_control_mismatch",
    "secret_exportable",
    "secret_biometric_binding_missing",
  ]);
});

test("iOS secure-storage/local-auth rejects silent token-bootstrap signing", () => {
  const adapter = cloneAdapter(createDeviceLifecycleIosSecureStorageLocalAuthReferenceAdapter());
  adapter.operations.token_bootstrap_signing = {
    ...adapter.operations.token_bootstrap_signing!,
    user_presence_required: false,
    per_use_authentication: false,
    allowable_reuse_duration_sec: 300,
    requires_unlocked_device: false,
    background_use_allowed: true,
    remote_approval_allowed: true,
    reuses_previous_auth: true,
    binds_to_server_challenge: false,
    shows_action_account_requester_target: false,
    nonce_in_prompt_or_confirmation: false,
    signs_only_after_prompt_success: false,
    produces_user_confirmation_kind: "explicit-confirm",
  };

  assert.deepEqual(issueStatuses(adapter), [
    "user_presence_missing",
    "per_use_auth_missing",
    "auth_reuse_allowed",
    "device_unlock_missing",
    "background_use_allowed",
    "remote_approval_allowed",
    "previous_auth_reused",
    "challenge_binding_missing",
    "confirmation_context_missing",
    "signing_before_prompt_allowed",
    "confirmation_kind_mismatch",
  ]);
});

test("iOS secure-storage/local-auth rejects linked-device decrypt before local context validation", () => {
  const adapter = cloneAdapter(createDeviceLifecycleIosSecureStorageLocalAuthReferenceAdapter());
  adapter.operations.linked_device_token_decrypt = {
    ...adapter.operations.linked_device_token_decrypt!,
    uses_secret: "signing_private_key",
    binds_to_server_challenge: false,
    shows_action_account_requester_target: false,
    nonce_in_prompt_or_confirmation: false,
    decrypts_only_after_prompt_success: false,
    validates_delivery_context_before_storage: false,
    stores_token_after_decrypt_in_secure_storage: false,
  };

  assert.deepEqual(issueStatuses(adapter), [
    "wrong_operation_key",
    "challenge_binding_missing",
    "confirmation_context_missing",
    "decrypt_before_prompt_allowed",
    "delivery_context_not_validated",
    "token_storage_after_decrypt_missing",
  ]);
});

test("iOS secure-storage/local-auth adapter remains private and unmounted", () => {
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");

  assert.equal(serverSource.includes("deviceLifecycleIosSecureStorageLocalAuthContract"), false);
  assert.equal(serverSource.includes("createDeviceLifecycleIosSecureStorageLocalAuthReferenceAdapter"), false);
  assert.equal(serverSource.includes("/api/me/device-lifecycle/ios-secure-storage-local-auth"), false);
});
