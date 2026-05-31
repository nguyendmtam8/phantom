import { strict as assert } from "node:assert";
import { test } from "node:test";

import {
  deviceLifecycleContactWarningFromStateDecision,
  evaluateDeviceLifecycleContactWarning,
} from "../src/services/deviceLifecycleContactWarningPolicy.ts";
import type { DeviceLifecycleStateDecision } from "../src/services/deviceLifecycleStateMachine.ts";

const activationDecision: DeviceLifecycleStateDecision = {
  status: "activate_device",
  target_device_id: "dev_new",
  activation: {
    account_id: "acct_alice",
    device_id: "dev_new",
    identity_public_key: "identity_key",
    device_public_key: "device_key",
    signing_public_key: "signing_key",
    approved_by_device_id: "dev_phone",
  },
  keyRotation: {
    required: true,
    reason: "device_linked",
    account_id: "acct_alice",
    device_id: "dev_new",
  },
};

test("contact warning policy treats linked devices as visible new-device verification work", () => {
  const warning = deviceLifecycleContactWarningFromStateDecision(activationDecision);

  assert.equal(warning?.status, "visible_warning");
  if (warning?.status !== "visible_warning") return;
  assert.equal(warning.warning, "new_device_linked");
  assert.equal(warning.severity, "notice");
  assert.equal(warning.trust_action, "require_new_device_verification");
  assert.equal(warning.send_action, "block_new_device_until_verified");
  assert.equal(warning.requires_contact_notice, true);
  assert.equal(warning.requires_contact_reverification, false);
  assert.equal(warning.requires_key_rotation_fanout, true);
  assert.equal(warning.accepted_lifecycle_mutation, true);
  assert.equal(warning.may_silently_update_trust, false);
});

test("contact warning policy removes trust for revoked devices and escalates lost devices", () => {
  const revoked = evaluateDeviceLifecycleContactWarning({
    kind: "device_revoked",
    account_id: "acct_alice",
    device_id: "dev_old",
    revoke_reason: "user_removed",
  });
  assert.equal(revoked.status, "visible_warning");
  if (revoked.status === "visible_warning") {
    assert.equal(revoked.warning, "device_revoked");
    assert.equal(revoked.severity, "warning");
    assert.equal(revoked.trust_action, "remove_device_trust");
    assert.equal(revoked.send_action, "block_revoked_device");
    assert.equal(revoked.requires_key_rotation_fanout, true);
  }

  const lost = evaluateDeviceLifecycleContactWarning({
    kind: "device_revoked",
    account_id: "acct_alice",
    device_id: "dev_old",
    revoke_reason: "lost",
  });
  assert.equal(lost.status, "visible_warning");
  if (lost.status === "visible_warning") {
    assert.equal(lost.warning, "device_lost");
    assert.equal(lost.severity, "critical");
    assert.equal(lost.trust_action, "remove_device_trust");
    assert.equal(lost.send_action, "block_revoked_device");
    assert.equal(lost.requires_contact_reverification, false);
  }
});

test("contact warning policy forces account re-verification for accepted reset events", () => {
  const warning = evaluateDeviceLifecycleContactWarning({
    kind: "account_reset",
    account_id: "acct_alice",
  });

  assert.equal(warning.status, "visible_warning");
  if (warning.status !== "visible_warning") return;
  assert.equal(warning.warning, "account_reset");
  assert.equal(warning.severity, "critical");
  assert.equal(warning.trust_action, "force_account_reverification");
  assert.equal(warning.send_action, "block_account_until_reverified");
  assert.equal(warning.requires_contact_reverification, true);
  assert.equal(warning.requires_key_rotation_fanout, true);
  assert.equal(warning.accepted_lifecycle_mutation, true);
  assert.equal(warning.may_silently_update_trust, false);
});

test("contact warning policy maps account identity drift to reset-required without mutation", () => {
  const decision: DeviceLifecycleStateDecision = {
    status: "account_identity_key_mismatch",
    target_device_id: "dev_new",
    keyRotation: { required: false },
  };

  const warning = deviceLifecycleContactWarningFromStateDecision(decision, {
    account_id: "acct_alice",
  });

  assert.equal(warning?.status, "visible_warning");
  if (warning?.status !== "visible_warning") return;
  assert.equal(warning.warning, "account_reset_required");
  assert.equal(warning.severity, "critical");
  assert.equal(warning.trust_action, "force_account_reverification");
  assert.equal(warning.send_action, "block_account_until_reverified");
  assert.equal(warning.requires_contact_reverification, true);
  assert.equal(warning.requires_key_rotation_fanout, false);
  assert.equal(warning.accepted_lifecycle_mutation, false);
});

test("contact warning policy is silent for replay or non-contact lifecycle decisions", () => {
  const replay: DeviceLifecycleStateDecision = {
    status: "replay",
    target_device_id: "dev_new",
    keyRotation: { required: false },
  };

  assert.equal(deviceLifecycleContactWarningFromStateDecision(replay), null);
});

test("contact warning policy rejects unsafe account and device ids", () => {
  assert.deepEqual(
    evaluateDeviceLifecycleContactWarning({
      kind: "device_linked",
      account_id: "../acct",
      device_id: "dev_new",
    }),
    { status: "invalid" },
  );
  assert.deepEqual(
    evaluateDeviceLifecycleContactWarning({
      kind: "account_reset_required",
      account_id: "acct_alice",
      device_id: "dev/new",
    }),
    { status: "invalid" },
  );
});
