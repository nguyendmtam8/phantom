import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleTokenBootstrapNativeProtocolAdaptersFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeProtocolReferenceAdapters,
  evaluateDeviceLifecycleTokenBootstrapNativeProtocolAdapters,
  type DeviceLifecycleTokenBootstrapNativeProtocolAdapterDeclaration,
  type DeviceLifecycleTokenBootstrapNativeProtocolAdaptersEvaluation,
  type DeviceLifecycleTokenBootstrapNativeProtocolAdaptersFixtureSet,
  type DeviceLifecycleTokenBootstrapNativeProtocolAdaptersSourceSnapshot,
} from "../src/services/deviceLifecycleTokenBootstrapNativeProtocolAdapters.js";

const fixtureRaw = readFileSync(
  new URL("./fixtures/native-token-bootstrap-native-protocol-adapters.v1.json", import.meta.url),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as DeviceLifecycleTokenBootstrapNativeProtocolAdaptersFixtureSet;

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function currentPublicSource(): string {
  return [
    readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8"),
    readFileSync(new URL("../src/api/deviceLifecycleTokenBootstrapAuthPreflightRuntimeWiring.ts", import.meta.url), "utf8"),
    readFileSync(new URL("../src/api/deviceLifecycleTokenBootstrapAuthPreflightRoutes.ts", import.meta.url), "utf8"),
    readFileSync(new URL("../src/services/deviceLifecycleTokenBootstrapApiContract.ts", import.meta.url), "utf8"),
  ].join("\n");
}

function sourceSnapshot(): DeviceLifecycleTokenBootstrapNativeProtocolAdaptersSourceSnapshot {
  return {
    current_public_server_source: currentPublicSource(),
    contract_document_source: readFileSync(
      new URL("../docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_ADAPTERS.md", import.meta.url),
      "utf8",
    ),
    operations_runbook_source: readFileSync(new URL("../docs/OPERATIONS_RUNBOOK.md", import.meta.url), "utf8"),
    verify_script_source: readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8"),
    ci_workflow_source: readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8"),
    deploy_script_source: readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8"),
  };
}

function readyNativeProtocolPackageEvaluation() {
  return {
    status: "native_protocol_package_ready" as const,
    current_public_mount_state: "challenge_submit_public" as const,
    current_issuance_mode: "disabled" as const,
    target_future_issuance_mode: "enabled" as const,
    issues: [],
  };
}

async function platformAdapters(): Promise<DeviceLifecycleTokenBootstrapNativeProtocolAdapterDeclaration[]> {
  const modules = await Promise.all([
    import("../native/android/token-bootstrap/tokenBootstrapProtocolAdapter.mjs"),
    import("../native/ios/token-bootstrap/tokenBootstrapProtocolAdapter.mjs"),
    import("../native/desktop/token-bootstrap/tokenBootstrapProtocolAdapter.mjs"),
  ]);

  return modules.map((module) => {
    assert.equal(typeof module.loadTokenBootstrapNativeProtocolAdapter, "function");
    assert.equal(module.loadTokenBootstrapNativeProtocolAdapter(), module.TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_ADAPTER);
    return module.TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_ADAPTER as DeviceLifecycleTokenBootstrapNativeProtocolAdapterDeclaration;
  });
}

async function readyEvaluationInput() {
  return {
    adapters: await platformAdapters(),
    sources: sourceSnapshot(),
    native_protocol_package_evaluation: readyNativeProtocolPackageEvaluation(),
  };
}

function issueStatuses(evaluation: DeviceLifecycleTokenBootstrapNativeProtocolAdaptersEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeCase(name: string): Promise<DeviceLifecycleTokenBootstrapNativeProtocolAdaptersEvaluation> {
  const input = await readyEvaluationInput();

  if (name === "missing-desktop-adapter") {
    input.adapters = input.adapters.filter((adapter) => adapter.platform !== "desktop");
    return evaluateDeviceLifecycleTokenBootstrapNativeProtocolAdapters(input);
  }

  if (name === "android-shared-package-drift") {
    input.adapters = input.adapters.map((adapter) => adapter.platform === "android"
      ? {
          ...adapter,
          sharedProtocolPackage: {
            ...adapter.sharedProtocolPackage,
            packageName: "@phantom/drifted",
          },
        }
      : adapter);
    return evaluateDeviceLifecycleTokenBootstrapNativeProtocolAdapters(input);
  }

  if (name === "ios-public-issuance-enabled") {
    input.adapters = input.adapters.map((adapter) => adapter.platform === "ios"
      ? {
          ...adapter,
          publicTokenIssuance: "enabled",
        }
      : adapter);
    return evaluateDeviceLifecycleTokenBootstrapNativeProtocolAdapters(input);
  }

  if (name === "desktop-persistent-storage-write") {
    input.adapters = input.adapters.map((adapter) => adapter.platform === "desktop"
      ? {
          ...adapter,
          persistentStorageWrites: "allowed",
        }
      : adapter);
    return evaluateDeviceLifecycleTokenBootstrapNativeProtocolAdapters(input);
  }

  if (name === "native-protocol-package-not-ready") {
    input.native_protocol_package_evaluation = {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "protocol-package", status: "public_issuance_enabled", detail: "test" }],
    };
    return evaluateDeviceLifecycleTokenBootstrapNativeProtocolAdapters(input);
  }

  if (name === "current-public-runtime-marker") {
    input.sources.current_public_server_source = `${input.sources.current_public_server_source}
      createDeviceLifecycleTokenBootstrapRuntimeRouter({});
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeProtocolAdapters(input);
  }

  throw new Error(`unknown negative native protocol adapters fixture case: ${name}`);
}

test("token-bootstrap native protocol adapters fixture is canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleTokenBootstrapNativeProtocolAdaptersFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(fixtures, createDeviceLifecycleTokenBootstrapNativeProtocolAdaptersFixtureSet());
});

test("token-bootstrap native protocol adapters accept platform-local declarations", async () => {
  assert.deepEqual(evaluateDeviceLifecycleTokenBootstrapNativeProtocolAdapters(await readyEvaluationInput()), {
    status: "native_protocol_adapters_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  });
});

test("token-bootstrap native protocol adapter declarations match server references", async () => {
  assert.deepEqual(await platformAdapters(), createDeviceLifecycleTokenBootstrapNativeProtocolReferenceAdapters());
});

test("token-bootstrap native protocol adapters preserve negative fixture issue statuses", async () => {
  for (const negative of fixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("token-bootstrap native protocol adapters reject shape drift, missing surfaces, and weak guards", async () => {
  const input = await readyEvaluationInput();
  input.adapters = clone(input.adapters);
  input.adapters[0]!.v = 2 as never;
  input.adapters[0]!.kind = "wrong-kind";
  input.adapters[0]!.currentServerState = "challenge_submit_public/enabled";
  input.adapters[0]!.networkAccess = "allowed";
  input.adapters[0]!.productionMutation = "allowed";
  input.adapters[0]!.surfaces = input.adapters[0]!.surfaces.filter((surface) => surface !== "local_confirmation_gate");
  input.adapters[0]!.bindings = {
    ...input.adapters[0]!.bindings,
    localAuthContractRef: "docs/WRONG.md",
  };
  input.adapters[0]!.runtimeGuards = {
    ...input.adapters[0]!.runtimeGuards,
    noTelegramBridgeAuth: false,
  };

  assert.deepEqual(issueStatuses(evaluateDeviceLifecycleTokenBootstrapNativeProtocolAdapters(input)), [
    "adapter_version_mismatch",
    "adapter_kind_mismatch",
    "invalid_current_state",
    "network_or_mutation_allowed",
    "surface_missing",
    "binding_missing",
    "runtime_guard_missing",
  ]);
});

test("token-bootstrap native protocol adapters reject dependency and platform drift", async () => {
  const input = await readyEvaluationInput();
  input.native_protocol_package_evaluation = undefined;
  input.adapters = clone(input.adapters);
  input.adapters = [
    ...input.adapters,
    { ...input.adapters[0]!, platform: "android" },
    { ...input.adapters[0]!, platform: "bridge" },
  ];
  input.adapters[1]!.platformHarness = input.adapters[0]!.platformHarness;

  const statuses = issueStatuses(evaluateDeviceLifecycleTokenBootstrapNativeProtocolAdapters(input));
  assert.equal(statuses.includes("native_protocol_package_missing"), true);
  assert.equal(statuses.includes("duplicate_platform"), true);
  assert.equal(statuses.includes("unsupported_platform"), true);
  assert.equal(statuses.includes("platform_harness_mismatch"), true);
});

test("token-bootstrap native protocol adapters script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")) as {
    scripts: Record<string, string>;
  };
  assert.equal(
    packageJson.scripts["check:token-bootstrap-native-protocol-adapters"],
    "node scripts/check-token-bootstrap-native-protocol-adapters.js",
  );

  const scriptUrl = new URL("../scripts/check-token-bootstrap-native-protocol-adapters.js", import.meta.url);
  const scriptPath = fileURLToPath(scriptUrl);
  const syntax = spawnSync(process.execPath, ["--check", scriptPath], { encoding: "utf8" });
  assert.equal(syntax.status, 0, syntax.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /native-token-bootstrap-native-protocol-adapters\.v1\.json/);
  assert.match(scriptSource, /native\/android\/token-bootstrap\/tokenBootstrapProtocolAdapter\.mjs/);
  assert.match(scriptSource, /dist\/services\/deviceLifecycleTokenBootstrapNativeProtocolAdapters\.js/);
});

test("token-bootstrap native protocol adapters are visible in verify, CI, and deploy preflights", () => {
  const sources = sourceSnapshot();
  assert.match(
    sources.verify_script_source!,
    /\["run", "check:token-bootstrap-native-protocol-adapters"\]/,
  );
  assert.match(sources.ci_workflow_source!, /Run token bootstrap native-protocol-adapters preflight/);
  assert.match(sources.ci_workflow_source!, /npm run check:token-bootstrap-native-protocol-adapters/);
  assert.match(sources.deploy_script_source!, /CHECK_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_ADAPTERS/);
  assert.match(sources.deploy_script_source!, /npm run check:token-bootstrap-native-protocol-adapters/);
});

test("token-bootstrap native protocol adapters remain private and do not enable issuance", () => {
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");
  assert.equal(serverSource.includes("/api/me/device-lifecycle/token-bootstrap/native-protocol-adapters"), false);
  assert.equal(serverSource.includes("deviceLifecycleTokenBootstrapNativeProtocolAdapters"), false);

  for (const adapter of createDeviceLifecycleTokenBootstrapNativeProtocolReferenceAdapters()) {
    assert.equal(adapter.currentServerState, "challenge_submit_public/disabled");
    assert.equal(adapter.publicTokenIssuance, "disabled");
    assert.equal(adapter.networkAccess, "forbidden");
    assert.equal(adapter.productionMutation, "forbidden");
    assert.equal(adapter.persistentStorageWrites, "forbidden");
    assert.equal(adapter.runtimeGuards.noTelegramBridgeAuth, true);
  }
});
