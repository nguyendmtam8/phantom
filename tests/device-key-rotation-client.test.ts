import { strict as assert } from "node:assert";
import { test } from "node:test";

import {
  DEVICE_KEY_ROTATION_REQUIRED_TYPE,
  DEVICE_KEY_ROTATION_REQUIRED_VERSION,
  deviceKeyRotationRequiredDedupKey,
  normalizeDeviceKeyRotationRequiredMessage,
} from "../mini-app/src/deviceKeyRotationFanout.js";

const validEvent = {
  type: DEVICE_KEY_ROTATION_REQUIRED_TYPE,
  v: DEVICE_KEY_ROTATION_REQUIRED_VERSION,
  session_id: "sess_alpha",
  event_hash: "a".repeat(64),
  account_id: "acct_alice",
  device_id: "dev_phone",
  reason: "device_linked",
  issued_at: "2026-05-22T01:00:00.000Z",
};

test("Mini App key-rotation fanout parser accepts canonical events", () => {
  assert.deepEqual(normalizeDeviceKeyRotationRequiredMessage(validEvent), validEvent);
});

test("Mini App key-rotation fanout parser rejects malformed or metadata-heavy events", () => {
  assert.equal(normalizeDeviceKeyRotationRequiredMessage(null), null);
  assert.equal(normalizeDeviceKeyRotationRequiredMessage({ ...validEvent, type: "sender_key" }), null);
  assert.equal(normalizeDeviceKeyRotationRequiredMessage({ ...validEvent, v: 2 }), null);
  assert.equal(normalizeDeviceKeyRotationRequiredMessage({ ...validEvent, session_id: "../bad" }), null);
  assert.equal(normalizeDeviceKeyRotationRequiredMessage({ ...validEvent, event_hash: "A".repeat(64) }), null);
  assert.equal(normalizeDeviceKeyRotationRequiredMessage({ ...validEvent, account_id: "" }), null);
  assert.equal(normalizeDeviceKeyRotationRequiredMessage({ ...validEvent, device_id: "x".repeat(129) }), null);
  assert.equal(normalizeDeviceKeyRotationRequiredMessage({ ...validEvent, reason: "lost_device" }), null);
  assert.equal(normalizeDeviceKeyRotationRequiredMessage({ ...validEvent, issued_at: "2026-05-22 01:00:00" }), null);
  assert.equal(normalizeDeviceKeyRotationRequiredMessage({ ...validEvent, user_id: 101 }), null);
});

test("Mini App key-rotation fanout dedup key is stable and scoped", () => {
  const event = normalizeDeviceKeyRotationRequiredMessage(validEvent);
  assert.notEqual(event, null);
  assert.equal(
    deviceKeyRotationRequiredDedupKey(event!),
    `sess_alpha:${"a".repeat(64)}:acct_alice:dev_phone:device_linked`,
  );

  const revoked = normalizeDeviceKeyRotationRequiredMessage({
    ...validEvent,
    reason: "device_revoked",
  });
  assert.notEqual(revoked, null);
  assert.notEqual(
    deviceKeyRotationRequiredDedupKey(event!),
    deviceKeyRotationRequiredDedupKey(revoked!),
  );
});
