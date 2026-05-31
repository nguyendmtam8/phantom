import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import {
  createDeviceLifecycleAndroidLocalAuthSigningFixtureSet,
  createDeviceLifecycleAndroidLocalAuthSigningReferenceAdapter,
  evaluateDeviceLifecycleAndroidLocalAuthSigningAdapter,
  type DeviceLifecycleAndroidLocalAuthSigningAdapterDeclaration,
  type DeviceLifecycleAndroidLocalAuthSigningFixtureSet,
} from "../src/services/deviceLifecycleAndroidLocalAuthSigningContract.js";

const fixtureRaw = readFileSync(
  new URL("./fixtures/android-local-auth-signing-adapter.v1.json", import.meta.url),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as DeviceLifecycleAndroidLocalAuthSigningFixtureSet;

function cloneAdapter(
  adapter: DeviceLifecycleAndroidLocalAuthSigningAdapterDeclaration,
): DeviceLifecycleAndroidLocalAuthSigningAdapterDeclaration {
  return JSON.parse(JSON.stringify(adapter)) as DeviceLifecycleAndroidLocalAuthSigningAdapterDeclaration;
}

function issueStatuses(adapter: DeviceLifecycleAndroidLocalAuthSigningAdapterDeclaration): string[] {
  const evaluation = evaluateDeviceLifecycleAndroidLocalAuthSigningAdapter(adapter);
  return evaluation.issues.map((issue) => issue.status);
}

test("Android local-auth signing fixtures are canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleAndroidLocalAuthSigningFixtureSet(), null, 2)}\n`,
  );
});

test("Android local-auth signing reference adapter is ready", () => {
  const adapter = createDeviceLifecycleAndroidLocalAuthSigningReferenceAdapter();

  assert.deepEqual(evaluateDeviceLifecycleAndroidLocalAuthSigningAdapter(adapter), {
    status: "ready",
    issues: [],
  });
  assert.equal(adapter.platform, "android");
  assert.equal(adapter.operations.token_bootstrap_signing?.uses_secret, "signing_private_key");
  assert.equal(adapter.operations.token_bootstrap_signing?.auth_validity_window_sec, 0);
  assert.equal(adapter.operations.token_bootstrap_signing?.signs_only_after_prompt_success, true);
  assert.equal(adapter.operations.linked_device_token_decrypt?.uses_secret, "device_private_key");
  assert.equal(adapter.operations.linked_device_token_decrypt?.decrypts_only_after_prompt_success, true);
  assert.equal(adapter.operations.linked_device_token_decrypt?.stores_token_after_decrypt_in_secure_storage, true);
});

test("Android local-auth signing ready fixture evaluates cleanly", () => {
  assert.deepEqual(fixtures.ready_adapter, createDeviceLifecycleAndroidLocalAuthSigningReferenceAdapter());
  assert.deepEqual(evaluateDeviceLifecycleAndroidLocalAuthSigningAdapter(fixtures.ready_adapter), {
    status: "ready",
    issues: [],
  });
});

test("Android local-auth signing negative fixtures preserve expected typed issue statuses", () => {
  assert.equal(fixtures.negative_adapters.length, 3);

  for (const negative of fixtures.negative_adapters) {
    assert.deepEqual(issueStatuses(negative.adapter), negative.expected_issue_statuses, negative.name);
  }
});

test("Android local-auth signing rejects silent token-bootstrap signing", () => {
  const adapter = cloneAdapter(createDeviceLifecycleAndroidLocalAuthSigningReferenceAdapter());
  adapter.operations.token_bootstrap_signing = {
    ...adapter.operations.token_bootstrap_signing!,
    user_presence_required: false,
    per_use_authentication: false,
    auth_validity_window_sec: 60,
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
    "auth_window_reused",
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

test("Android local-auth signing rejects linked-device decrypt before local context validation", () => {
  const adapter = cloneAdapter(createDeviceLifecycleAndroidLocalAuthSigningReferenceAdapter());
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

test("Android local-auth signing rejects missing operation and weak secure storage", () => {
  const adapter = cloneAdapter(createDeviceLifecycleAndroidLocalAuthSigningReferenceAdapter());
  delete adapter.operations.linked_device_token_decrypt;
  adapter.secure_storage_adapter.keystore.private_keys_non_exportable = false;
  adapter.secure_storage_adapter.secrets.device_private_key = {
    ...adapter.secure_storage_adapter.secrets.device_private_key!,
    exportable: true,
  };

  assert.deepEqual(issueStatuses(adapter), [
    "secure_storage_not_ready",
    "operation_missing",
  ]);
});

test("Android local-auth signing adapter remains private and unmounted", () => {
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");

  assert.equal(serverSource.includes("deviceLifecycleAndroidLocalAuthSigningContract"), false);
  assert.equal(serverSource.includes("createDeviceLifecycleAndroidLocalAuthSigningReferenceAdapter"), false);
  assert.equal(serverSource.includes("/api/me/device-lifecycle/android-local-auth-signing"), false);
});
