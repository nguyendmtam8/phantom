import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import {
  createDeviceLifecycleDesktopSecureStorageLocalAuthFixtureSet,
  createDeviceLifecycleDesktopSecureStorageLocalAuthReferenceAdapter,
  DEVICE_LIFECYCLE_DESKTOP_OSES,
  evaluateDeviceLifecycleDesktopSecureStorageLocalAuthAdapter,
  type DeviceLifecycleDesktopSecureStorageLocalAuthAdapterDeclaration,
  type DeviceLifecycleDesktopSecureStorageLocalAuthFixtureSet,
} from "../src/services/deviceLifecycleDesktopSecureStorageLocalAuthContract.js";

const fixtureRaw = readFileSync(
  new URL("./fixtures/desktop-secure-storage-local-auth-adapter.v1.json", import.meta.url),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as DeviceLifecycleDesktopSecureStorageLocalAuthFixtureSet;

function cloneAdapter(
  adapter: DeviceLifecycleDesktopSecureStorageLocalAuthAdapterDeclaration,
): DeviceLifecycleDesktopSecureStorageLocalAuthAdapterDeclaration {
  return JSON.parse(JSON.stringify(adapter)) as DeviceLifecycleDesktopSecureStorageLocalAuthAdapterDeclaration;
}

function issueStatuses(adapter: DeviceLifecycleDesktopSecureStorageLocalAuthAdapterDeclaration): string[] {
  const evaluation = evaluateDeviceLifecycleDesktopSecureStorageLocalAuthAdapter(adapter);
  return evaluation.issues.map((issue) => issue.status);
}

test("desktop secure-storage/local-auth fixtures are canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleDesktopSecureStorageLocalAuthFixtureSet(), null, 2)}\n`,
  );
});

test("desktop secure-storage/local-auth reference adapter is ready", () => {
  const adapter = createDeviceLifecycleDesktopSecureStorageLocalAuthReferenceAdapter();

  assert.deepEqual(evaluateDeviceLifecycleDesktopSecureStorageLocalAuthAdapter(adapter), {
    status: "ready",
    issues: [],
  });
  assert.deepEqual(adapter.storage_policy.supported_oses, DEVICE_LIFECYCLE_DESKTOP_OSES);
  assert.equal(adapter.secrets.windows?.lifecycle_auth_token?.backend, "windows-credential-manager");
  assert.equal(adapter.secrets.windows?.signing_private_key?.backend, "windows-dpapi-cng-nonexportable-key");
  assert.equal(adapter.secrets.macos?.lifecycle_auth_token?.backend, "macos-keychain");
  assert.equal(adapter.secrets.macos?.device_private_key?.backend, "macos-secure-enclave-when-available");
  assert.equal(adapter.secrets.linux?.lifecycle_auth_token?.backend, "linux-secret-service-libsecret");
  assert.equal(adapter.operations.token_bootstrap_signing?.windows?.prompt, "WindowsHelloOrCredentialUI");
  assert.equal(adapter.operations.token_bootstrap_signing?.macos?.prompt, "LocalAuthentication");
  assert.equal(adapter.operations.token_bootstrap_signing?.linux?.produces_user_confirmation_kind, "explicit-confirm");
});

test("desktop secure-storage/local-auth ready fixture evaluates cleanly", () => {
  assert.deepEqual(fixtures.ready_adapter, createDeviceLifecycleDesktopSecureStorageLocalAuthReferenceAdapter());
  assert.deepEqual(evaluateDeviceLifecycleDesktopSecureStorageLocalAuthAdapter(fixtures.ready_adapter), {
    status: "ready",
    issues: [],
  });
});

test("desktop secure-storage/local-auth negative fixtures preserve expected typed issue statuses", () => {
  assert.equal(fixtures.negative_adapters.length, 5);

  for (const negative of fixtures.negative_adapters) {
    assert.deepEqual(issueStatuses(negative.adapter), negative.expected_issue_statuses, negative.name);
  }
});

test("desktop secure-storage/local-auth rejects plaintext Windows token storage", () => {
  const adapter = cloneAdapter(createDeviceLifecycleDesktopSecureStorageLocalAuthReferenceAdapter());
  adapter.backup = {
    cloud_sync_allowed: true,
    roaming_profile_sync_allowed: true,
    filesystem_backup_allowed: true,
  };
  adapter.secrets.windows!.lifecycle_auth_token = {
    ...adapter.secrets.windows!.lifecycle_auth_token!,
    label: "token",
    backend: "plaintext-local-file",
    plaintext_at_rest: true,
    cloud_sync: true,
    system_backup: true,
    logs_plaintext: true,
    current_user_scoped: false,
    requires_unlocked_user_session: false,
    local_confirmation_required_before_use: false,
  };

  assert.deepEqual(issueStatuses(adapter), [
    "backup_or_sync_enabled",
    "secret_label_invalid",
    "secret_backend_mismatch",
    "secret_plaintext_at_rest",
    "secret_sync_enabled",
    "secret_backup_enabled",
    "secret_logs_plaintext",
    "secret_not_current_user_scoped",
    "secret_not_session_unlock_bound",
    "secret_local_confirmation_missing",
  ]);
});

test("desktop secure-storage/local-auth rejects silent Windows token-bootstrap signing", () => {
  const adapter = cloneAdapter(createDeviceLifecycleDesktopSecureStorageLocalAuthReferenceAdapter());
  adapter.operations.token_bootstrap_signing!.windows = {
    ...adapter.operations.token_bootstrap_signing!.windows!,
    prompt: "None",
    user_presence_required: false,
    per_use_authentication: false,
    auth_reuse_window_sec: 300,
    requires_unlocked_user_session: false,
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
    "local_confirmation_prompt_missing",
    "user_presence_missing",
    "per_use_auth_missing",
    "auth_reuse_allowed",
    "session_unlock_missing",
    "background_use_allowed",
    "remote_approval_allowed",
    "previous_auth_reused",
    "challenge_binding_missing",
    "confirmation_context_missing",
    "signing_before_prompt_allowed",
    "confirmation_kind_mismatch",
  ]);
});

test("desktop secure-storage/local-auth rejects Linux linked-device decrypt before context validation", () => {
  const adapter = cloneAdapter(createDeviceLifecycleDesktopSecureStorageLocalAuthReferenceAdapter());
  adapter.operations.linked_device_token_decrypt!.linux = {
    ...adapter.operations.linked_device_token_decrypt!.linux!,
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

test("desktop secure-storage/local-auth rejects unsupported platform and missing OS policy", () => {
  const adapter = cloneAdapter(createDeviceLifecycleDesktopSecureStorageLocalAuthReferenceAdapter());
  adapter.platform = "web";
  adapter.native_contract.platform = "telegram-mini-app";
  adapter.storage_policy = {
    ...adapter.storage_policy,
    supported_oses: ["windows"],
    windows_credential_manager_required: false,
    linux_secret_service_libsecret_required: false,
    plaintext_file_fallback_forbidden: false,
    current_user_scope_required: false,
    auto_unlock_without_user_session_forbidden: false,
  };

  assert.deepEqual(issueStatuses(adapter), [
    "unsupported_platform",
    "native_contract_not_ready",
    "os_support_missing",
    "os_support_missing",
    "credential_provider_missing",
    "plaintext_file_fallback_allowed",
    "current_user_scope_missing",
    "auto_unlock_without_user_session_allowed",
  ]);
});

test("desktop secure-storage/local-auth adapter remains private and unmounted", () => {
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");

  assert.equal(serverSource.includes("deviceLifecycleDesktopSecureStorageLocalAuthContract"), false);
  assert.equal(serverSource.includes("createDeviceLifecycleDesktopSecureStorageLocalAuthReferenceAdapter"), false);
  assert.equal(serverSource.includes("/api/me/device-lifecycle/desktop-secure-storage-local-auth"), false);
});
