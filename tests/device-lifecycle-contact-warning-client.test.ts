import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import {
  deviceLifecycleContactWarningUiModel,
  evaluateDeviceLifecycleApiContactWarningConsumption,
  normalizeDeviceLifecycleContactWarning,
  type DeviceLifecycleContactWarning,
} from "../mini-app/src/deviceLifecycleContactWarning.ts";

const vectors = JSON.parse(
  readFileSync(new URL("./fixtures/protocol-vectors.v1.json", import.meta.url), "utf8"),
);
const contactWarningVectors = vectors.deviceLifecycleContactWarning;
const eventHash = "a".repeat(64);

function linkedWarning(overrides: Partial<DeviceLifecycleContactWarning> = {}): DeviceLifecycleContactWarning {
  return {
    status: "visible_warning",
    warning: "new_device_linked",
    severity: "notice",
    account_id: "acct_alice",
    device_id: "dev_new",
    trust_action: "require_new_device_verification",
    send_action: "block_new_device_until_verified",
    requires_contact_notice: true,
    requires_contact_reverification: false,
    requires_key_rotation_fanout: true,
    accepted_lifecycle_mutation: true,
    may_silently_update_trust: false,
    ...overrides,
  };
}

function revokedWarning(overrides: Partial<DeviceLifecycleContactWarning> = {}): DeviceLifecycleContactWarning {
  return {
    status: "visible_warning",
    warning: "device_revoked",
    severity: "warning",
    account_id: "acct_alice",
    device_id: "dev_old",
    revoke_reason: "user_removed",
    trust_action: "remove_device_trust",
    send_action: "block_revoked_device",
    requires_contact_notice: true,
    requires_contact_reverification: false,
    requires_key_rotation_fanout: true,
    accepted_lifecycle_mutation: true,
    may_silently_update_trust: false,
    ...overrides,
  };
}

test("client contact-warning contract accepts canonical protocol vectors", () => {
  const activation = evaluateDeviceLifecycleApiContactWarningConsumption(
    contactWarningVectors.activationSuccessResponse,
  );
  assert.deepEqual(activation, {
    status: "must_surface",
    api_status: "device_activated",
    warning: contactWarningVectors.activationWarning,
    ui: contactWarningVectors.activationUiModel,
  });

  const revocation = evaluateDeviceLifecycleApiContactWarningConsumption(
    contactWarningVectors.revocationSuccessResponse,
  );
  assert.deepEqual(revocation, {
    status: "must_surface",
    api_status: "device_revoked",
    warning: contactWarningVectors.revocationWarning,
    ui: contactWarningVectors.revocationUiModel,
  });

  assert.deepEqual(
    evaluateDeviceLifecycleApiContactWarningConsumption(contactWarningVectors.replaySuccessResponse),
    { status: "no_warning_required", api_status: "replay" },
  );
  assert.deepEqual(
    evaluateDeviceLifecycleApiContactWarningConsumption(contactWarningVectors.activationMissingWarningResponse),
    { status: "blocked", reason: "missing_contact_warning" },
  );
  assert.deepEqual(
    evaluateDeviceLifecycleApiContactWarningConsumption(contactWarningVectors.activationMismatchedWarningResponse),
    { status: "blocked", reason: "contact_warning_status_mismatch" },
  );

  assert.deepEqual(
    deviceLifecycleContactWarningUiModel(contactWarningVectors.lostDeviceWarning),
    contactWarningVectors.lostDeviceUiModel,
  );
  assert.deepEqual(
    deviceLifecycleContactWarningUiModel(contactWarningVectors.accountResetRequiredWarning),
    contactWarningVectors.accountResetRequiredUiModel,
  );
});

test("client contact-warning contract requires applied activation warnings to be surfaced", () => {
  const result = evaluateDeviceLifecycleApiContactWarningConsumption({
    ok: true,
    status: "device_activated",
    event_hash: eventHash,
    target_device_id: "dev_new",
    key_rotation: {
      required: true,
      reason: "device_linked",
      account_id: "acct_alice",
      device_id: "dev_new",
    },
    contact_warning: linkedWarning(),
  });

  assert.equal(result.status, "must_surface");
  if (result.status !== "must_surface") return;
  assert.equal(result.warning.warning, "new_device_linked");
  assert.equal(result.ui.action, "verify_new_device");
  assert.equal(result.ui.blocks_new_device, true);
  assert.equal(result.ui.blocks_account, false);
  assert.equal(result.ui.may_silently_update_trust, false);
});

test("client contact-warning contract requires revoked and lost device warnings to remove device trust", () => {
  const revoked = evaluateDeviceLifecycleApiContactWarningConsumption({
    ok: true,
    status: "device_revoked",
    event_hash: eventHash,
    target_device_id: "dev_old",
    key_rotation: {
      required: true,
      reason: "device_revoked",
      account_id: "acct_alice",
      device_id: "dev_old",
    },
    contact_warning: revokedWarning(),
  });

  assert.equal(revoked.status, "must_surface");
  if (revoked.status === "must_surface") {
    assert.equal(revoked.warning.warning, "device_revoked");
    assert.equal(revoked.ui.action, "stop_using_revoked_device");
    assert.equal(revoked.ui.blocks_revoked_device, true);
  }

  const lost = evaluateDeviceLifecycleApiContactWarningConsumption({
    ok: true,
    status: "device_revoked",
    event_hash: eventHash,
    target_device_id: "dev_old",
    key_rotation: {
      required: true,
      reason: "device_revoked",
      account_id: "acct_alice",
      device_id: "dev_old",
    },
    contact_warning: revokedWarning({
      warning: "device_lost",
      severity: "critical",
      revoke_reason: "lost",
    }),
  });

  assert.equal(lost.status, "must_surface");
  if (lost.status === "must_surface") {
    assert.equal(lost.warning.warning, "device_lost");
    assert.equal(lost.ui.action, "review_lost_device");
    assert.equal(lost.ui.severity, "critical");
  }
});

test("client contact-warning contract keeps replay idempotent without warning metadata", () => {
  assert.deepEqual(
    evaluateDeviceLifecycleApiContactWarningConsumption({
      ok: true,
      status: "replay",
      event_hash: eventHash,
      target_device_id: "dev_new",
      key_rotation: { required: false },
    }),
    { status: "no_warning_required", api_status: "replay" },
  );

  assert.deepEqual(
    evaluateDeviceLifecycleApiContactWarningConsumption({
      ok: true,
      status: "replay",
      event_hash: eventHash,
      target_device_id: "dev_new",
      key_rotation: { required: false },
      contact_warning: linkedWarning(),
    }),
    { status: "blocked", reason: "unexpected_contact_warning" },
  );
});

test("client contact-warning contract blocks applied success without matching warning", () => {
  assert.deepEqual(
    evaluateDeviceLifecycleApiContactWarningConsumption({
      ok: true,
      status: "device_activated",
      event_hash: eventHash,
      target_device_id: "dev_new",
      key_rotation: { required: true },
    }),
    { status: "blocked", reason: "missing_contact_warning" },
  );

  assert.deepEqual(
    evaluateDeviceLifecycleApiContactWarningConsumption({
      ok: true,
      status: "device_activated",
      event_hash: eventHash,
      target_device_id: "dev_new",
      key_rotation: { required: true },
      contact_warning: revokedWarning(),
    }),
    { status: "blocked", reason: "contact_warning_status_mismatch" },
  );

  assert.deepEqual(
    evaluateDeviceLifecycleApiContactWarningConsumption({
      ok: true,
      status: "device_activated",
      event_hash: eventHash,
      target_device_id: "dev_new",
      key_rotation: { required: true },
      contact_warning: linkedWarning({ device_id: "dev_other" }),
    }),
    { status: "blocked", reason: "contact_warning_status_mismatch" },
  );
});

test("client contact-warning parser rejects malformed, overbroad, or silent-trust warnings", () => {
  assert.equal(normalizeDeviceLifecycleContactWarning(null), null);
  assert.equal(normalizeDeviceLifecycleContactWarning({ ...linkedWarning(), extra: true }), null);
  assert.equal(
    normalizeDeviceLifecycleContactWarning({
      ...linkedWarning(),
      may_silently_update_trust: true,
    }),
    null,
  );
  assert.equal(
    normalizeDeviceLifecycleContactWarning({
      ...linkedWarning(),
      requires_contact_notice: false,
    }),
    null,
  );
  assert.equal(
    normalizeDeviceLifecycleContactWarning({
      ...linkedWarning(),
      account_id: "../acct",
    }),
    null,
  );
  assert.equal(
    normalizeDeviceLifecycleContactWarning({
      ...linkedWarning(),
      severity: "critical",
    }),
    null,
  );
});

test("client contact-warning parser supports reset and reset-required UI contracts", () => {
  const reset = normalizeDeviceLifecycleContactWarning({
    status: "visible_warning",
    warning: "account_reset",
    severity: "critical",
    account_id: "acct_alice",
    trust_action: "force_account_reverification",
    send_action: "block_account_until_reverified",
    requires_contact_notice: true,
    requires_contact_reverification: true,
    requires_key_rotation_fanout: true,
    accepted_lifecycle_mutation: true,
    may_silently_update_trust: false,
  });
  assert.notEqual(reset, null);
  assert.deepEqual(reset ? deviceLifecycleContactWarningUiModel(reset) : null, {
    surface: "banner",
    severity: "critical",
    action: "reverify_account",
    trust_action: "force_account_reverification",
    send_action: "block_account_until_reverified",
    blocks_new_device: false,
    blocks_revoked_device: false,
    blocks_account: true,
    requires_contact_reverification: true,
    requires_key_rotation_fanout: true,
    may_silently_update_trust: false,
  });

  const resetRequired = normalizeDeviceLifecycleContactWarning({
    status: "visible_warning",
    warning: "account_reset_required",
    severity: "critical",
    account_id: "acct_alice",
    device_id: "dev_new",
    trust_action: "force_account_reverification",
    send_action: "block_account_until_reverified",
    requires_contact_notice: true,
    requires_contact_reverification: true,
    requires_key_rotation_fanout: false,
    accepted_lifecycle_mutation: false,
    may_silently_update_trust: false,
  });
  assert.notEqual(resetRequired, null);
  assert.equal(resetRequired?.accepted_lifecycle_mutation, false);
  assert.equal(resetRequired ? deviceLifecycleContactWarningUiModel(resetRequired).blocks_account : false, true);
});
