import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

import {
  broadcastDeviceLifecycleKeyRotationEvent,
  clearDeviceLifecycleFanoutBroadcastForTests,
  setDeviceLifecycleFanoutBroadcast,
} from "../src/api/deviceLifecycleFanoutBridge.js";

const lifecycleEvent = {
  type: "device_key_rotation_required",
  v: 1,
  session_id: "sess_mount_smoke",
  event_hash: "a".repeat(64),
  account_id: "acct_alice",
  device_id: "dev_alice_phone",
  reason: "device_linked",
  issued_at: "2026-05-22T00:00:00.000Z",
} as const;

function serverSource(): string {
  return readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");
}

test("device lifecycle fanout bridge fails closed until WebSocket broadcast is registered", async () => {
  clearDeviceLifecycleFanoutBroadcastForTests();

  await assert.rejects(
    async () => {
      await broadcastDeviceLifecycleKeyRotationEvent("sess_mount_smoke", lifecycleEvent);
    },
    /device_lifecycle_fanout_not_configured/,
  );
});

test("device lifecycle fanout bridge delegates to the registered WebSocket broadcaster", async () => {
  clearDeviceLifecycleFanoutBroadcastForTests();
  const calls: Array<{ sessionId: string; event: unknown }> = [];
  setDeviceLifecycleFanoutBroadcast((sessionId, event) => {
    calls.push({ sessionId, event });
  });

  await broadcastDeviceLifecycleKeyRotationEvent("sess_mount_smoke", lifecycleEvent);

  assert.deepEqual(calls, [{ sessionId: "sess_mount_smoke", event: lifecycleEvent }]);
  clearDeviceLifecycleFanoutBroadcastForTests();
});

test("server mounts the app-owned lifecycle route before the generic API 404 fallback", () => {
  const source = serverSource();
  const mountIndex = source.indexOf("app.use(createDeviceLifecycleRuntimeEventRouter");
  const fallbackIndex = source.indexOf('app.all("/api/{*path}"');

  assert.notEqual(mountIndex, -1);
  assert.notEqual(fallbackIndex, -1);
  assert.ok(mountIndex < fallbackIndex);
  assert.match(source, /broadcast:\s*broadcastDeviceLifecycleKeyRotationEvent/);
});

test("server mounts token-bootstrap disabled public auth-preflight before the generic API 404 fallback", () => {
  const source = serverSource();
  const mountIndex = source.indexOf("app.use(createDeviceLifecycleTokenBootstrapAuthPreflightRuntimeRouter");
  const fallbackIndex = source.indexOf('app.all("/api/{*path}"');

  assert.notEqual(mountIndex, -1);
  assert.notEqual(fallbackIndex, -1);
  assert.ok(mountIndex < fallbackIndex);
  assert.match(source, /challenge_submit_public\/disabled/);
  assert.match(source, /bootstrap_not_enabled/);
});

test("server uses the fanout bridge instead of importing websocket fanout directly", () => {
  const source = serverSource();

  assert.match(source, /deviceLifecycleFanoutBridge/);
  assert.equal(/import\s+.*broadcastDeviceLifecycleKeyRotationFanout.*wsServer/s.test(source), false);
  assert.equal(source.includes("deviceLifecycleAppTokenService"), false);
  assert.equal(source.includes("deviceLifecycleTokenBootstrapRuntimeWiring"), false);
  assert.equal(source.includes("createDeviceLifecycleTokenBootstrapRuntimeRouter"), false);
});
