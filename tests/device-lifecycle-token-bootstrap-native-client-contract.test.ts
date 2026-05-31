import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import {
  createDeviceLifecycleTokenBootstrapNativeClientContractFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeClientReferenceContract,
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_REQUIRED_DELIVERY_CONTEXT_FIELDS,
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_REQUIRED_LOCAL_CONFIRMATION_SIGNED_FIELDS,
  evaluateDeviceLifecycleTokenBootstrapNativeClientContract,
  type DeviceLifecycleTokenBootstrapNativeClientContractFixtureSet,
  type DeviceLifecycleTokenBootstrapNativeClientContractDeclaration,
} from "../src/services/deviceLifecycleTokenBootstrapNativeClientContract.js";
import { DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_MAX_CONFIRMATION_AGE_MS } from "../src/services/deviceLifecycleTokenBootstrapPolicy.js";
import { DEVICE_LIFECYCLE_TOKEN_DELIVERY_ENCRYPTION } from "../src/services/deviceLifecycleTokenDeliveryEnvelope.js";

const fixtureRaw = readFileSync(
  new URL("./fixtures/native-token-bootstrap-client-contract.v1.json", import.meta.url),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as DeviceLifecycleTokenBootstrapNativeClientContractFixtureSet;

function cloneContract(
  contract: DeviceLifecycleTokenBootstrapNativeClientContractDeclaration,
): DeviceLifecycleTokenBootstrapNativeClientContractDeclaration {
  return JSON.parse(JSON.stringify(contract)) as DeviceLifecycleTokenBootstrapNativeClientContractDeclaration;
}

function issueStatuses(contract: DeviceLifecycleTokenBootstrapNativeClientContractDeclaration): string[] {
  const evaluation = evaluateDeviceLifecycleTokenBootstrapNativeClientContract(contract);
  return evaluation.issues.map((issue) => issue.status);
}

test("native token bootstrap contract fixtures are canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleTokenBootstrapNativeClientContractFixtureSet(), null, 2)}\n`,
  );
});

test("native token bootstrap reference contract is ready for Android, iOS, and desktop", () => {
  for (const platform of DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS) {
    const contract = createDeviceLifecycleTokenBootstrapNativeClientReferenceContract(platform);
    const evaluation = evaluateDeviceLifecycleTokenBootstrapNativeClientContract(contract);

    assert.deepEqual(evaluation, { status: "ready", issues: [] });
    assert.equal(contract.local_confirmation.max_confirmation_age_ms, DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_MAX_CONFIRMATION_AGE_MS);
    assert.deepEqual(
      contract.local_confirmation.signed_payload_fields,
      DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_REQUIRED_LOCAL_CONFIRMATION_SIGNED_FIELDS,
    );
    assert.equal(contract.linked_device_delivery.encryption, DEVICE_LIFECYCLE_TOKEN_DELIVERY_ENCRYPTION);
    assert.deepEqual(
      contract.linked_device_delivery.validates_delivery_context_fields,
      DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_REQUIRED_DELIVERY_CONTEXT_FIELDS,
    );
  }
});

test("native token bootstrap ready fixtures evaluate cleanly on every platform", () => {
  for (const platform of DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS) {
    const contract = fixtures.ready_contracts[platform];

    assert.deepEqual(contract, createDeviceLifecycleTokenBootstrapNativeClientReferenceContract(platform));
    assert.deepEqual(evaluateDeviceLifecycleTokenBootstrapNativeClientContract(contract), {
      status: "ready",
      issues: [],
    });
  }
});

test("native token bootstrap negative fixtures preserve expected typed issue statuses", () => {
  assert.equal(fixtures.negative_contracts.length, 3);

  for (const negative of fixtures.negative_contracts) {
    assert.deepEqual(issueStatuses(negative.contract), negative.expected_issue_statuses, negative.name);
  }
});

test("native token bootstrap contract rejects unsupported bridge platforms and weak storage", () => {
  const contract = cloneContract(createDeviceLifecycleTokenBootstrapNativeClientReferenceContract("android"));
  contract.platform = "telegram-mini-app";
  contract.secure_storage.lifecycle_auth_token = undefined;
  contract.secure_storage.signing_private_key = {
    secret: "signing_private_key",
    backend: "desktop-os-credential-vault",
    plaintext_at_rest: true,
    exportable: true,
    cloud_sync: true,
    system_backup: true,
    scoped_to_device_unlock: false,
  };

  assert.deepEqual(issueStatuses(contract), [
    "unsupported_platform",
    "storage_missing",
    "secret_plaintext_at_rest",
    "secret_exportable",
    "secret_cloud_sync_enabled",
    "secret_system_backup_enabled",
    "storage_not_device_unlock_bound",
    "local_confirmation_unsupported_kind",
  ]);
});

test("native token bootstrap contract requires challenge-bound local confirmation before signing", () => {
  const contract = cloneContract(createDeviceLifecycleTokenBootstrapNativeClientReferenceContract("ios"));
  contract.local_confirmation = {
    ...contract.local_confirmation,
    supported_kinds: ["explicit-confirm"],
    max_confirmation_age_ms: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_MAX_CONFIRMATION_AGE_MS + 1,
    challenge_bound: false,
    confirmation_nonce_signed: false,
    confirmed_at_signed: false,
    signs_after_confirmation: false,
    requires_local_user_presence: false,
    uses_platform_local_auth_when_available: false,
    rejects_remote_or_background_confirmation: false,
    signed_payload_fields: [
      "payload.action",
      "payload.account_id",
    ],
  };

  assert.deepEqual(issueStatuses(contract), [
    "local_confirmation_unsupported_kind",
    "local_confirmation_too_old",
    "local_confirmation_not_challenge_bound",
    "local_confirmation_unsigned_fields",
    "local_confirmation_not_local_user_present",
    "local_confirmation_signing_order_invalid",
    "remote_confirmation_allowed",
  ]);
});

test("native token bootstrap contract rejects plaintext linked-device delivery", () => {
  const contract = cloneContract(createDeviceLifecycleTokenBootstrapNativeClientReferenceContract("desktop"));
  contract.linked_device_delivery = {
    ...contract.linked_device_delivery,
    requester_plaintext_token: "allowed",
    target_plaintext_token: "before_decrypt",
    validates_delivery_context_fields: [
      "action",
      "account_id",
    ],
    target_decrypts_before_token_storage: false,
    target_stores_token_in_secure_storage: false,
  };

  assert.deepEqual(issueStatuses(contract), [
    "linked_delivery_plaintext_allowed",
    "linked_delivery_context_unbound",
    "linked_delivery_target_decrypt_order_invalid",
    "linked_delivery_target_storage_missing",
  ]);
});

test("native token bootstrap client contract remains private and unmounted", () => {
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");

  assert.equal(serverSource.includes("deviceLifecycleTokenBootstrapNativeClientContract"), false);
  assert.equal(serverSource.includes("createDeviceLifecycleTokenBootstrapNativeClientReferenceContract"), false);
  assert.equal(serverSource.includes("/api/me/device-lifecycle/token-bootstrap/native-client-contract"), false);
});
