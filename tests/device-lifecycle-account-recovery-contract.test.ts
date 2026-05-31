import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import {
  DEVICE_LIFECYCLE_ACCOUNT_RECOVERY_RESET_KIND,
  DEVICE_LIFECYCLE_ACCOUNT_RECOVERY_ROUTE_PATH,
  DEVICE_LIFECYCLE_ACCOUNT_RECOVERY_REQUIRED_GATES,
  evaluateDeviceLifecycleAccountRecoveryContract,
  isDeviceLifecycleAccountRecoveryPayloadKind,
} from "../src/services/deviceLifecycleAccountRecoveryContract.js";
import {
  parseDeviceLifecycleSignatureEnvelope,
} from "../src/services/deviceLifecycleEventValidation.js";

const vectors = JSON.parse(
  readFileSync(new URL("./fixtures/protocol-vectors.v1.json", import.meta.url), "utf8"),
);

test("account recovery/reset contract is disabled and unmounted by default", () => {
  const result = evaluateDeviceLifecycleAccountRecoveryContract();

  assert.equal(result.status, "disabled_unmounted");
  assert.equal(result.resetKind, "account-recovery-reset");
  assert.equal(result.routePath, DEVICE_LIFECYCLE_ACCOUNT_RECOVERY_ROUTE_PATH);
  assert.equal(result.disabledReason, "account_recovery_not_enabled");
  assert.equal(result.runtimeMutationAllowed, false);
  assert.deepEqual(result.missingGates, [...DEVICE_LIFECYCLE_ACCOUNT_RECOVERY_REQUIRED_GATES]);
  assert.equal(result.issues.includes("missing_non_server_held_recovery_credential"), true);
  assert.equal(result.forbiddenBridges.includes("telegram_init_data"), true);
  assert.equal(result.forbiddenBridges.includes("device_link_approval"), true);
  assert.equal(result.forbiddenBridges.includes("server_only_reset"), true);
});

test("account recovery/reset contract blocks unsafe exposure paths", () => {
  const result = evaluateDeviceLifecycleAccountRecoveryContract({
    publicRouteMounted: true,
    runtimeMutationEnabled: true,
    telegramBridgeAuthAllowed: true,
    deviceLinkApprovalAllowed: true,
    serverOnlyResetAllowed: true,
    satisfiedGates: DEVICE_LIFECYCLE_ACCOUNT_RECOVERY_REQUIRED_GATES,
  });

  assert.equal(result.status, "blocked");
  assert.deepEqual(result.missingGates, []);
  assert.equal(result.issues.includes("public_route_mounted"), true);
  assert.equal(result.issues.includes("runtime_mutation_enabled"), true);
  assert.equal(result.issues.includes("telegram_bridge_auth_allowed"), true);
  assert.equal(result.issues.includes("device_link_approval_allowed"), true);
  assert.equal(result.issues.includes("server_only_reset_allowed"), true);
});

test("account recovery/reset contract can become ready for review without enabling mutation", () => {
  const result = evaluateDeviceLifecycleAccountRecoveryContract({
    satisfiedGates: DEVICE_LIFECYCLE_ACCOUNT_RECOVERY_REQUIRED_GATES,
  });

  assert.equal(result.status, "ready_for_review");
  assert.equal(result.runtimeMutationAllowed, false);
  assert.deepEqual(result.issues, []);
});

test("current lifecycle parser rejects account recovery/reset as a lifecycle event kind", async () => {
  const envelope = JSON.parse(vectors.identityDevice.deviceLinkApprovalEnvelopeJson);
  envelope.payload = {
    v: 1,
    kind: DEVICE_LIFECYCLE_ACCOUNT_RECOVERY_RESET_KIND,
    account_id: vectors.identityDevice.alice.accountId,
    old_identity_public_key: vectors.identityDevice.alice.identityPublicKey,
    new_identity_public_key: vectors.identityDevice.bob.identityPublicKey,
    requested_at: "2026-05-24T00:00:00.000Z",
    nonce: "recovery_nonce_001",
  };

  assert.equal(isDeviceLifecycleAccountRecoveryPayloadKind(envelope.payload.kind), true);
  assert.equal(await parseDeviceLifecycleSignatureEnvelope(JSON.stringify(envelope)), null);
});

test("account recovery/reset route is not mounted from the public server", () => {
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");

  assert.equal(serverSource.includes(DEVICE_LIFECYCLE_ACCOUNT_RECOVERY_ROUTE_PATH), false);
  assert.equal(serverSource.includes("deviceLifecycleAccountRecovery"), false);
});
