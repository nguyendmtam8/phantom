import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import type { DeviceLifecycleAndroidLocalAuthSigningFixtureSet } from "../src/services/deviceLifecycleAndroidLocalAuthSigningContract.js";
import type { DeviceLifecycleAndroidSecureStorageFixtureSet } from "../src/services/deviceLifecycleAndroidSecureStorageContract.js";
import type { DeviceLifecycleDesktopSecureStorageLocalAuthFixtureSet } from "../src/services/deviceLifecycleDesktopSecureStorageLocalAuthContract.js";
import type { DeviceLifecycleIosSecureStorageLocalAuthFixtureSet } from "../src/services/deviceLifecycleIosSecureStorageLocalAuthContract.js";
import {
  createDeviceLifecycleTokenBootstrapCrossPlatformGateFixtureSet,
  evaluateDeviceLifecycleTokenBootstrapCrossPlatformGate,
  type DeviceLifecycleTokenBootstrapCrossPlatformGateEvaluation,
  type DeviceLifecycleTokenBootstrapCrossPlatformGateFixtureSet,
  type DeviceLifecycleTokenBootstrapCrossPlatformGateInput,
} from "../src/services/deviceLifecycleTokenBootstrapCrossPlatformGate.js";
import type { DeviceLifecycleTokenBootstrapNativeClientContractFixtureSet } from "../src/services/deviceLifecycleTokenBootstrapNativeClientContract.js";

const gateFixtureRaw = readFileSync(
  new URL("./fixtures/native-token-bootstrap-cross-platform-gate.v1.json", import.meta.url),
  "utf8",
);
const gateFixtures = JSON.parse(gateFixtureRaw) as DeviceLifecycleTokenBootstrapCrossPlatformGateFixtureSet;

const nativeFixtures = JSON.parse(readFileSync(
  new URL("./fixtures/native-token-bootstrap-client-contract.v1.json", import.meta.url),
  "utf8",
)) as DeviceLifecycleTokenBootstrapNativeClientContractFixtureSet;
const androidSecureStorageFixtures = JSON.parse(readFileSync(
  new URL("./fixtures/android-secure-storage-adapter.v1.json", import.meta.url),
  "utf8",
)) as DeviceLifecycleAndroidSecureStorageFixtureSet;
const androidLocalAuthFixtures = JSON.parse(readFileSync(
  new URL("./fixtures/android-local-auth-signing-adapter.v1.json", import.meta.url),
  "utf8",
)) as DeviceLifecycleAndroidLocalAuthSigningFixtureSet;
const iosFixtures = JSON.parse(readFileSync(
  new URL("./fixtures/ios-secure-storage-local-auth-adapter.v1.json", import.meta.url),
  "utf8",
)) as DeviceLifecycleIosSecureStorageLocalAuthFixtureSet;
const desktopFixtures = JSON.parse(readFileSync(
  new URL("./fixtures/desktop-secure-storage-local-auth-adapter.v1.json", import.meta.url),
  "utf8",
)) as DeviceLifecycleDesktopSecureStorageLocalAuthFixtureSet;
const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");

function validGateInput(): DeviceLifecycleTokenBootstrapCrossPlatformGateInput {
  return clone({
    native_client_contract: nativeFixtures,
    android_secure_storage: androidSecureStorageFixtures,
    android_local_auth_signing: androidLocalAuthFixtures,
    ios_secure_storage_local_auth: iosFixtures,
    desktop_secure_storage_local_auth: desktopFixtures,
    public_server_source: serverSource,
  });
}

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function issueStatuses(evaluation: DeviceLifecycleTokenBootstrapCrossPlatformGateEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

test("native token-bootstrap cross-platform gate fixture is canonical", () => {
  assert.equal(
    gateFixtureRaw,
    `${JSON.stringify(createDeviceLifecycleTokenBootstrapCrossPlatformGateFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(gateFixtures, createDeviceLifecycleTokenBootstrapCrossPlatformGateFixtureSet());
});

test("native token-bootstrap cross-platform gate accepts the full current fixture set", () => {
  assert.deepEqual(evaluateDeviceLifecycleTokenBootstrapCrossPlatformGate(validGateInput()), {
    status: "ready",
    issues: [],
  });
});

test("native token-bootstrap cross-platform gate requires every platform fixture", () => {
  const input = validGateInput();
  delete input.ios_secure_storage_local_auth;
  input.android_secure_storage!.negative_adapters = [];
  input.desktop_secure_storage_local_auth!.kind = "wrong-kind" as never;

  assert.deepEqual(issueStatuses(evaluateDeviceLifecycleTokenBootstrapCrossPlatformGate(input)), [
    "negative_fixture_missing",
    "fixture_set_missing",
    "fixture_kind_mismatch",
  ]);
});

test("native token-bootstrap cross-platform gate preserves negative fixture issue statuses", () => {
  const input = validGateInput();
  input.native_client_contract!.negative_contracts[0]!.expected_issue_statuses = [];
  input.android_local_auth_signing!.negative_adapters[0]!.expected_issue_statuses = [
    "operation_missing",
  ];

  assert.deepEqual(issueStatuses(evaluateDeviceLifecycleTokenBootstrapCrossPlatformGate(input)), [
    "negative_fixture_status_mismatch",
    "negative_fixture_status_mismatch",
  ]);
});

test("native token-bootstrap cross-platform gate catches platform contract drift", () => {
  const input = validGateInput();
  input.ios_secure_storage_local_auth!.ready_adapter.native_contract =
    input.native_client_contract!.ready_contracts.desktop;
  input.desktop_secure_storage_local_auth!.ready_adapter.native_contract =
    input.native_client_contract!.ready_contracts.android;

  assert.deepEqual(issueStatuses(evaluateDeviceLifecycleTokenBootstrapCrossPlatformGate(input)), [
    "platform_contract_mismatch",
    "platform_contract_mismatch",
  ]);
});

test("native token-bootstrap cross-platform gate catches detached Android local-auth storage dependency", () => {
  const input = validGateInput();
  input.android_local_auth_signing!.ready_adapter.secure_storage_adapter.secrets.lifecycle_auth_token!.android_keystore_alias =
    "phantom.changed.lifecycle.token";

  assert.deepEqual(issueStatuses(evaluateDeviceLifecycleTokenBootstrapCrossPlatformGate(input)), [
    "platform_storage_dependency_mismatch",
  ]);
});

test("native token-bootstrap cross-platform gate allows reviewed disabled public preflight mounting", () => {
  const input = validGateInput();
  input.public_server_source = `
    import { createDeviceLifecycleTokenBootstrapAuthPreflightRuntimeRouter } from "./deviceLifecycleTokenBootstrapAuthPreflightRuntimeWiring.js";
    app.use(createDeviceLifecycleTokenBootstrapAuthPreflightRuntimeRouter());
  `;

  assert.deepEqual(evaluateDeviceLifecycleTokenBootstrapCrossPlatformGate(input), {
    status: "ready",
    issues: [],
  });
});

test("native token-bootstrap cross-platform gate detects runtime token-bootstrap route mounting", () => {
  const input = validGateInput();
  input.public_server_source = `
    import { createDeviceLifecycleTokenBootstrapRouter } from "./deviceLifecycleTokenBootstrapRoutes.js";
    app.use("/api/me/device-lifecycle/token-bootstrap", createDeviceLifecycleTokenBootstrapRouter(deps));
  `;

  assert.deepEqual(issueStatuses(evaluateDeviceLifecycleTokenBootstrapCrossPlatformGate(input)), [
    "public_token_bootstrap_route_mounted",
    "public_token_bootstrap_route_mounted",
  ]);
});

test("native token-bootstrap cross-platform gate service remains private and unmounted", () => {
  assert.equal(serverSource.includes("deviceLifecycleTokenBootstrapCrossPlatformGate"), false);
  assert.equal(serverSource.includes("createDeviceLifecycleTokenBootstrapCrossPlatformGateFixtureSet"), false);
  assert.equal(serverSource.includes("/api/me/device-lifecycle/token-bootstrap/cross-platform-gate"), false);
});
