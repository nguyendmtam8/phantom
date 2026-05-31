import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleTokenBootstrapNativeProtocolPackageDeclaration,
  createDeviceLifecycleTokenBootstrapNativeProtocolPackageFixtureSet,
  evaluateDeviceLifecycleTokenBootstrapNativeProtocolPackage,
  type DeviceLifecycleTokenBootstrapNativeProtocolPackageDeclaration,
  type DeviceLifecycleTokenBootstrapNativeProtocolPackageEvaluation,
  type DeviceLifecycleTokenBootstrapNativeProtocolPackageFixtureSet,
  type DeviceLifecycleTokenBootstrapNativeProtocolPackageSourceSnapshot,
} from "../src/services/deviceLifecycleTokenBootstrapNativeProtocolPackage.js";

const fixtureRaw = readFileSync(
  new URL("./fixtures/native-token-bootstrap-native-protocol-package.v1.json", import.meta.url),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as DeviceLifecycleTokenBootstrapNativeProtocolPackageFixtureSet;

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

function sourceSnapshot(): DeviceLifecycleTokenBootstrapNativeProtocolPackageSourceSnapshot {
  return {
    current_public_server_source: currentPublicSource(),
    contract_document_source: readFileSync(
      new URL("../docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_PACKAGE.md", import.meta.url),
      "utf8",
    ),
    operations_runbook_source: readFileSync(new URL("../docs/OPERATIONS_RUNBOOK.md", import.meta.url), "utf8"),
    verify_script_source: readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8"),
    ci_workflow_source: readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8"),
    deploy_script_source: readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8"),
  };
}

function readyCrossPlatformGateEvaluation() {
  return { status: "ready" as const, issues: [] };
}

function readyNativeUxHarnessEvaluation() {
  return {
    status: "native_ux_harness_ready" as const,
    current_public_mount_state: "challenge_submit_public" as const,
    current_issuance_mode: "disabled" as const,
    target_future_issuance_mode: "enabled" as const,
    issues: [],
  };
}

async function packageDeclaration(): Promise<DeviceLifecycleTokenBootstrapNativeProtocolPackageDeclaration> {
  const module = await import("../native/shared/token-bootstrap/tokenBootstrapNativeProtocolPackage.mjs");
  assert.equal(typeof module.loadTokenBootstrapNativeProtocolPackage, "function");
  assert.equal(module.loadTokenBootstrapNativeProtocolPackage(), module.TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_PACKAGE);
  return module.TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_PACKAGE as DeviceLifecycleTokenBootstrapNativeProtocolPackageDeclaration;
}

async function readyEvaluationInput() {
  return {
    declaration: await packageDeclaration(),
    sources: sourceSnapshot(),
    cross_platform_gate_evaluation: readyCrossPlatformGateEvaluation(),
    native_ux_harness_evaluation: readyNativeUxHarnessEvaluation(),
  };
}

function issueStatuses(evaluation: DeviceLifecycleTokenBootstrapNativeProtocolPackageEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeCase(name: string): Promise<DeviceLifecycleTokenBootstrapNativeProtocolPackageEvaluation> {
  const input = await readyEvaluationInput();

  if (name === "missing-ios-platform") {
    input.declaration = {
      ...input.declaration,
      platformHarnesses: input.declaration.platformHarnesses.filter((harness) => harness.platform !== "ios"),
    };
    return evaluateDeviceLifecycleTokenBootstrapNativeProtocolPackage(input);
  }

  if (name === "public-issuance-enabled") {
    input.declaration = {
      ...input.declaration,
      publicTokenIssuance: "enabled",
    };
    return evaluateDeviceLifecycleTokenBootstrapNativeProtocolPackage(input);
  }

  if (name === "missing-protocol-vector") {
    input.declaration = {
      ...input.declaration,
      protocolVectorRefs: input.declaration.protocolVectorRefs.filter((ref) => ref !== "tests/fixtures/protocol-vectors.v1.json"),
    };
    return evaluateDeviceLifecycleTokenBootstrapNativeProtocolPackage(input);
  }

  if (name === "dependency-harness-not-ready") {
    input.native_ux_harness_evaluation = {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "harness", status: "platform_missing", detail: "test" }],
    };
    return evaluateDeviceLifecycleTokenBootstrapNativeProtocolPackage(input);
  }

  if (name === "current-public-runtime-marker") {
    input.sources.current_public_server_source = `${input.sources.current_public_server_source}
      createDeviceLifecycleTokenBootstrapRuntimeRouter({});
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeProtocolPackage(input);
  }

  throw new Error(`unknown negative native protocol package fixture case: ${name}`);
}

test("token-bootstrap native protocol package fixture is canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleTokenBootstrapNativeProtocolPackageFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(fixtures, createDeviceLifecycleTokenBootstrapNativeProtocolPackageFixtureSet());
});

test("token-bootstrap native protocol package accepts the importable shared declaration", async () => {
  assert.deepEqual(evaluateDeviceLifecycleTokenBootstrapNativeProtocolPackage(await readyEvaluationInput()), {
    status: "native_protocol_package_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  });
});

test("token-bootstrap native protocol package declaration matches server reference", async () => {
  assert.deepEqual(await packageDeclaration(), createDeviceLifecycleTokenBootstrapNativeProtocolPackageDeclaration());
});

test("token-bootstrap native protocol package preserves negative fixture issue statuses", async () => {
  for (const negative of fixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("token-bootstrap native protocol package rejects shape drift and missing refs", async () => {
  const input = await readyEvaluationInput();
  input.declaration = clone(input.declaration);
  input.declaration.v = 2 as never;
  input.declaration.kind = "wrong-kind";
  input.declaration.packageName = "@phantom/wrong" as never;
  input.declaration.currentServerState = "challenge_submit_public/enabled";
  input.declaration.sections = input.declaration.sections.filter((section) => section !== "runtime_mount_state");
  input.declaration.sourceModuleRefs = input.declaration.sourceModuleRefs.filter((ref) => ref !== "mini-app/src/deviceLifecycle.ts");
  input.declaration.runtimeGuards = {
    ...input.declaration.runtimeGuards,
    noProductionSecrets: false,
  };

  assert.deepEqual(issueStatuses(evaluateDeviceLifecycleTokenBootstrapNativeProtocolPackage(input)), [
    "package_version_mismatch",
    "package_kind_mismatch",
    "package_name_mismatch",
    "invalid_current_state",
    "section_missing",
    "source_module_missing",
    "runtime_guard_missing",
  ]);
});

test("token-bootstrap native protocol package rejects dependency and platform drift", async () => {
  const input = await readyEvaluationInput();
  input.cross_platform_gate_evaluation = {
    status: "not_ready",
    issues: [{ component: "public-mount", status: "public_token_bootstrap_route_mounted", detail: "test" }],
  };
  input.declaration = clone(input.declaration);
  input.declaration.requiredDependencyStatuses.crossPlatformGate = "not_ready";
  input.declaration.requiredDependencyStatuses.nativeUxHarness = "not_ready";
  input.declaration.platformHarnesses = [
    ...input.declaration.platformHarnesses,
    { ...input.declaration.platformHarnesses[0]!, platform: "android" },
    { ...input.declaration.platformHarnesses[0]!, platform: "bridge" },
  ];
  input.declaration.platformHarnesses[0]!.publicTokenIssuance = "enabled";

  const statuses = issueStatuses(evaluateDeviceLifecycleTokenBootstrapNativeProtocolPackage(input));
  assert.equal(statuses.includes("cross_platform_gate_not_ready"), true);
  assert.equal(statuses.includes("native_ux_harness_not_ready"), true);
  assert.equal(statuses.includes("duplicate_platform"), true);
  assert.equal(statuses.includes("unsupported_platform"), true);
  assert.equal(statuses.includes("platform_harness_mismatch"), true);
});

test("token-bootstrap native protocol package script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")) as {
    scripts: Record<string, string>;
  };
  assert.equal(
    packageJson.scripts["check:token-bootstrap-native-protocol-package"],
    "node scripts/check-token-bootstrap-native-protocol-package.js",
  );

  const scriptUrl = new URL("../scripts/check-token-bootstrap-native-protocol-package.js", import.meta.url);
  const scriptPath = fileURLToPath(scriptUrl);
  const syntax = spawnSync(process.execPath, ["--check", scriptPath], { encoding: "utf8" });
  assert.equal(syntax.status, 0, syntax.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /native-token-bootstrap-native-protocol-package\.v1\.json/);
  assert.match(scriptSource, /native\/shared\/token-bootstrap\/tokenBootstrapNativeProtocolPackage\.mjs/);
  assert.match(scriptSource, /dist\/services\/deviceLifecycleTokenBootstrapNativeProtocolPackage\.js/);
});

test("token-bootstrap native protocol package is visible in verify, CI, and deploy preflights", () => {
  const sources = sourceSnapshot();
  assert.match(
    sources.verify_script_source!,
    /\["run", "check:token-bootstrap-native-protocol-package"\]/,
  );
  assert.match(sources.ci_workflow_source!, /Run token bootstrap native-protocol-package preflight/);
  assert.match(sources.ci_workflow_source!, /npm run check:token-bootstrap-native-protocol-package/);
  assert.match(sources.deploy_script_source!, /CHECK_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_PACKAGE/);
  assert.match(sources.deploy_script_source!, /npm run check:token-bootstrap-native-protocol-package/);
});

test("token-bootstrap native protocol package remains private and does not enable issuance", () => {
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");
  assert.equal(serverSource.includes("/api/me/device-lifecycle/token-bootstrap/native-protocol-package"), false);
  assert.equal(serverSource.includes("deviceLifecycleTokenBootstrapNativeProtocolPackage"), false);

  const declaration = createDeviceLifecycleTokenBootstrapNativeProtocolPackageDeclaration();
  assert.equal(declaration.currentServerState, "challenge_submit_public/disabled");
  assert.equal(declaration.publicTokenIssuance, "disabled");
  assert.equal(declaration.networkAccess, "forbidden");
  assert.equal(declaration.productionMutation, "forbidden");
  assert.equal(declaration.persistentStorageWrites, "forbidden");
});
