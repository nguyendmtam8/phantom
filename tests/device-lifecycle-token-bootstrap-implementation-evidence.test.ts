import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleTokenBootstrapImplementationEvidenceFixtureSet,
  createDeviceLifecycleTokenBootstrapReferenceImplementationEvidenceRegistry,
  evaluateDeviceLifecycleTokenBootstrapImplementationEvidenceRegistry,
  type DeviceLifecycleTokenBootstrapImplementationEvidenceEvaluation,
  type DeviceLifecycleTokenBootstrapImplementationEvidenceFixtureSet,
  type DeviceLifecycleTokenBootstrapImplementationEvidenceRegistry,
} from "../src/services/deviceLifecycleTokenBootstrapImplementationEvidence.js";

const evidenceFixtureRaw = readFileSync(
  new URL("./fixtures/native-token-bootstrap-implementation-evidence.v1.json", import.meta.url),
  "utf8",
);
const evidenceFixtures = JSON.parse(evidenceFixtureRaw) as
  DeviceLifecycleTokenBootstrapImplementationEvidenceFixtureSet;
const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function referenceRegistry(): DeviceLifecycleTokenBootstrapImplementationEvidenceRegistry {
  return clone(createDeviceLifecycleTokenBootstrapReferenceImplementationEvidenceRegistry());
}

function issueStatuses(evaluation: DeviceLifecycleTokenBootstrapImplementationEvidenceEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

function negativeRegistryCase(name: string): DeviceLifecycleTokenBootstrapImplementationEvidenceRegistry {
  const registry = referenceRegistry();

  if (name === "missing-ios-release-evidence") {
    delete registry.platforms[1]!.release;
    return registry;
  }

  if (name === "android-blank-references") {
    registry.platforms[0]!.secure_storage = {
      ...registry.platforms[0]!.secure_storage!,
      implementation_ref: "",
      test_command: "",
      passed_at: "not-a-date",
    };
    return registry;
  }

  if (name === "desktop-weak-evidence") {
    registry.platforms[2]!.secure_storage = {
      ...registry.platforms[2]!.secure_storage!,
      no_plaintext_at_rest: false,
      no_cloud_sync: false,
    };
    registry.platforms[2]!.local_auth = {
      ...registry.platforms[2]!.local_auth!,
      no_silent_signing: false,
    };
    registry.platforms[2]!.linked_device_decrypt = {
      ...registry.platforms[2]!.linked_device_decrypt!,
      plaintext_not_exposed_to_requester: false,
    };
    registry.platforms[2]!.release = {
      ...registry.platforms[2]!.release!,
      ci_green: false,
    };
    return registry;
  }

  if (name === "unsupported-platform") {
    registry.platforms[0]!.platform = "telegram-mini-app";
    return registry;
  }

  throw new Error(`unknown negative registry fixture case: ${name}`);
}

test("token-bootstrap implementation-evidence fixture is canonical", () => {
  assert.equal(
    evidenceFixtureRaw,
    `${JSON.stringify(createDeviceLifecycleTokenBootstrapImplementationEvidenceFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(evidenceFixtures, createDeviceLifecycleTokenBootstrapImplementationEvidenceFixtureSet());
});

test("token-bootstrap implementation-evidence accepts complete Android, iOS, and desktop evidence", () => {
  assert.deepEqual(
    evaluateDeviceLifecycleTokenBootstrapImplementationEvidenceRegistry(referenceRegistry(), {
      public_server_source: serverSource,
    }),
    {
      status: "ready",
      issues: [],
    },
  );
});

test("token-bootstrap implementation-evidence preserves negative fixture issue statuses", () => {
  for (const negative of evidenceFixtures.negative_fixture_cases) {
    assert.deepEqual(
      issueStatuses(evaluateDeviceLifecycleTokenBootstrapImplementationEvidenceRegistry(
        negativeRegistryCase(negative.name),
      )),
      negative.expected_issue_statuses,
      negative.name,
    );
  }
});

test("token-bootstrap implementation-evidence rejects missing and duplicate platform evidence", () => {
  const registry = referenceRegistry();
  registry.platforms = [
    registry.platforms[0]!,
    registry.platforms[0]!,
  ];

  assert.deepEqual(
    issueStatuses(evaluateDeviceLifecycleTokenBootstrapImplementationEvidenceRegistry(registry)),
    [
      "duplicate_platform",
      "platform_missing",
      "platform_missing",
    ],
  );
});

test("token-bootstrap implementation-evidence rejects registry version, kind, and name drift", () => {
  const registry = referenceRegistry();
  registry.v = 2 as never;
  registry.kind = "wrong-kind";
  registry.registry_name = "";

  assert.deepEqual(
    issueStatuses(evaluateDeviceLifecycleTokenBootstrapImplementationEvidenceRegistry(registry)),
    [
      "registry_version_mismatch",
      "registry_kind_mismatch",
      "registry_reference_missing",
    ],
  );
});

test("token-bootstrap implementation-evidence allows disabled preflight but detects runtime route mounting", () => {
  assert.deepEqual(evaluateDeviceLifecycleTokenBootstrapImplementationEvidenceRegistry(referenceRegistry(), {
    public_server_source: `
      import { createDeviceLifecycleTokenBootstrapAuthPreflightRuntimeRouter } from "./deviceLifecycleTokenBootstrapAuthPreflightRuntimeWiring.js";
      app.use(createDeviceLifecycleTokenBootstrapAuthPreflightRuntimeRouter());
    `,
  }), {
    status: "ready",
    issues: [],
  });

  const evaluation = evaluateDeviceLifecycleTokenBootstrapImplementationEvidenceRegistry(referenceRegistry(), {
    public_server_source: `
      import { createDeviceLifecycleTokenBootstrapRuntimeRouter } from "./deviceLifecycleTokenBootstrapRuntimeWiring.js";
      app.use("/api/me/device-lifecycle/token-bootstrap", createDeviceLifecycleTokenBootstrapRuntimeRouter(deps));
    `,
  });

  assert.deepEqual(issueStatuses(evaluation), [
    "public_token_bootstrap_route_mounted",
    "public_token_bootstrap_route_mounted",
  ]);
});

test("token-bootstrap implementation-evidence script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(
    packageJson.scripts["check:token-bootstrap-implementation-evidence"],
    "node scripts/check-token-bootstrap-implementation-evidence.js",
  );

  const scriptUrl = new URL("../scripts/check-token-bootstrap-implementation-evidence.js", import.meta.url);
  const checked = spawnSync(process.execPath, ["--check", fileURLToPath(scriptUrl)], {
    encoding: "utf8",
  });

  assert.equal(checked.status, 0, checked.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /dist\/services\/deviceLifecycleTokenBootstrapImplementationEvidence\.js/);
  assert.match(scriptSource, /native-token-bootstrap-implementation-evidence\.v1\.json/);
  assert.match(scriptSource, /platform_missing/);
  assert.match(scriptSource, /public_token_bootstrap_route_mounted/);
});

test("token-bootstrap implementation-evidence is visible in verify, CI, and deploy preflights", () => {
  const verifySource = readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8");
  const workflowSource = readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8");
  const deploySource = readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8");

  const buildIndex = verifySource.indexOf('["run", "build"]');
  const mountReadinessIndex = verifySource.indexOf('["run", "check:token-bootstrap-mount-readiness"]');
  const implementationEvidenceIndex = verifySource.indexOf(
    '["run", "check:token-bootstrap-implementation-evidence"]',
  );
  const miniAppIndex = verifySource.indexOf('"scripts/build-mini-app.js"');

  assert.notEqual(buildIndex, -1);
  assert.notEqual(mountReadinessIndex, -1);
  assert.notEqual(implementationEvidenceIndex, -1);
  assert.notEqual(miniAppIndex, -1);
  assert.equal(buildIndex < implementationEvidenceIndex, true);
  assert.equal(mountReadinessIndex < implementationEvidenceIndex, true);
  assert.equal(implementationEvidenceIndex < miniAppIndex, true);

  assert.match(workflowSource, /Run token bootstrap implementation-evidence preflight/);
  assert.match(workflowSource, /npm run check:token-bootstrap-implementation-evidence/);
  assert.match(deploySource, /CHECK_TOKEN_BOOTSTRAP_IMPLEMENTATION_EVIDENCE/);
  assert.match(deploySource, /Checking token-bootstrap implementation evidence/);
});

test("token-bootstrap implementation-evidence service remains private and unmounted", () => {
  assert.equal(serverSource.includes("deviceLifecycleTokenBootstrapImplementationEvidence"), false);
  assert.equal(serverSource.includes("createDeviceLifecycleTokenBootstrapImplementationEvidenceFixtureSet"), false);
  assert.equal(serverSource.includes("/api/me/device-lifecycle/token-bootstrap/implementation-evidence"), false);
});
