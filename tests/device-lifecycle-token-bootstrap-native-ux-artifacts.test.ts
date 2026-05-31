import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleTokenBootstrapNativeUxArtifactFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeUxArtifactSet,
  evaluateDeviceLifecycleTokenBootstrapNativeUxArtifactSet,
  type DeviceLifecycleTokenBootstrapNativeUxArtifactFixtureSet,
  type DeviceLifecycleTokenBootstrapNativeUxArtifactSet,
  type DeviceLifecycleTokenBootstrapNativeUxArtifactSetEvaluation,
  type DeviceLifecycleTokenBootstrapNativeUxArtifactSetSourceSnapshot,
} from "../src/services/deviceLifecycleTokenBootstrapNativeUxArtifactSet.js";

const artifactFixtureRaw = readFileSync(
  new URL("./fixtures/native-token-bootstrap-native-ux-artifacts.v1.json", import.meta.url),
  "utf8",
);
const artifactFixtures = JSON.parse(artifactFixtureRaw) as DeviceLifecycleTokenBootstrapNativeUxArtifactFixtureSet;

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

function artifactSources(artifactSet: DeviceLifecycleTokenBootstrapNativeUxArtifactSet): Record<string, string> {
  const sources: Record<string, string> = {};
  for (const artifact of artifactSet.platform_artifacts) {
    sources[artifact.design_ref] = readFileSync(new URL(`../${artifact.design_ref}`, import.meta.url), "utf8");
    sources[artifact.implementation_ref] = readFileSync(
      new URL(`../${artifact.implementation_ref}`, import.meta.url),
      "utf8",
    );
    sources[artifact.test_ref] = readFileSync(new URL(`../${artifact.test_ref}`, import.meta.url), "utf8");
  }
  return sources;
}

function sourceSnapshot(
  artifactSet = createDeviceLifecycleTokenBootstrapNativeUxArtifactSet(),
): DeviceLifecycleTokenBootstrapNativeUxArtifactSetSourceSnapshot {
  return {
    current_public_server_source: currentPublicSource(),
    contract_document_source: readFileSync(
      new URL("../docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_UX_ARTIFACTS.md", import.meta.url),
      "utf8",
    ),
    operations_runbook_source: readFileSync(new URL("../docs/OPERATIONS_RUNBOOK.md", import.meta.url), "utf8"),
    verify_script_source: readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8"),
    ci_workflow_source: readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8"),
    deploy_script_source: readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8"),
    artifact_sources: artifactSources(artifactSet),
  };
}

function readyNativeUxEvidencePlanEvaluation() {
  return {
    status: "native_ux_evidence_plan_ready" as const,
    current_public_mount_state: "challenge_submit_public" as const,
    current_issuance_mode: "disabled" as const,
    target_future_issuance_mode: "enabled" as const,
    issues: [],
  };
}

function readyEvaluationInput() {
  const artifactSet = createDeviceLifecycleTokenBootstrapNativeUxArtifactSet();
  return {
    artifact_set: artifactSet,
    sources: sourceSnapshot(artifactSet),
    native_ux_evidence_plan_evaluation: readyNativeUxEvidencePlanEvaluation(),
  };
}

function issueStatuses(evaluation: DeviceLifecycleTokenBootstrapNativeUxArtifactSetEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

function negativeArtifactCase(name: string): DeviceLifecycleTokenBootstrapNativeUxArtifactSetEvaluation {
  const input = readyEvaluationInput();

  if (name === "missing-desktop-test-artifact-source") {
    input.sources.artifact_sources = {
      ...input.sources.artifact_sources,
      "native/desktop/token-bootstrap/__tests__/tokenBootstrapUxArtifacts.test.ts": "",
    };
    return evaluateDeviceLifecycleTokenBootstrapNativeUxArtifactSet(input);
  }

  if (name === "android-design-missing-marker") {
    input.sources.artifact_sources = {
      ...input.sources.artifact_sources,
      "native/android/token-bootstrap/UX_ARTIFACTS.md": input.sources
        .artifact_sources["native/android/token-bootstrap/UX_ARTIFACTS.md"]!.replaceAll("no silent signing", ""),
    };
    return evaluateDeviceLifecycleTokenBootstrapNativeUxArtifactSet(input);
  }

  if (name === "ios-bad-artifact-path") {
    input.artifact_set = clone(input.artifact_set);
    input.artifact_set.platform_artifacts = input.artifact_set.platform_artifacts.map((artifact) => artifact.platform === "ios"
      ? {
          ...artifact,
          design_ref: "native/ios/token-bootstrap/ux/UX_ARTIFACTS.md",
        }
      : artifact);
    return evaluateDeviceLifecycleTokenBootstrapNativeUxArtifactSet(input);
  }

  if (name === "missing-native-ux-evidence-plan") {
    input.native_ux_evidence_plan_evaluation = undefined;
    return evaluateDeviceLifecycleTokenBootstrapNativeUxArtifactSet(input);
  }

  if (name === "current-public-runtime-marker") {
    input.sources.current_public_server_source = `${input.sources.current_public_server_source}
      createDeviceLifecycleTokenBootstrapRuntimeRouter({});
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeUxArtifactSet(input);
  }

  throw new Error(`unknown negative native UX artifact fixture case: ${name}`);
}

test("token-bootstrap native UX artifact fixture is canonical", () => {
  assert.equal(
    artifactFixtureRaw,
    `${JSON.stringify(createDeviceLifecycleTokenBootstrapNativeUxArtifactFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(artifactFixtures, createDeviceLifecycleTokenBootstrapNativeUxArtifactFixtureSet());
});

test("token-bootstrap native UX artifact set accepts current Android, iOS, and desktop artifacts", () => {
  assert.deepEqual(evaluateDeviceLifecycleTokenBootstrapNativeUxArtifactSet(readyEvaluationInput()), {
    status: "native_ux_artifacts_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  });
});

test("token-bootstrap native UX artifact set preserves negative fixture issue statuses", () => {
  for (const negative of artifactFixtures.negative_fixture_cases) {
    const statuses = issueStatuses(negativeArtifactCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("token-bootstrap native UX artifact set rejects invalid shape and duplicate platform refs", () => {
  const input = readyEvaluationInput();
  input.artifact_set = clone(input.artifact_set);
  input.artifact_set.v = 2 as never;
  input.artifact_set.kind = "wrong-kind";
  input.artifact_set.artifact_set_name = "";
  input.artifact_set.current_issuance_mode = "enabled" as never;
  input.artifact_set.platform_artifacts = [
    input.artifact_set.platform_artifacts[0]!,
    input.artifact_set.platform_artifacts[0]!,
  ];

  const statuses = issueStatuses(evaluateDeviceLifecycleTokenBootstrapNativeUxArtifactSet(input));
  assert.equal(statuses.includes("artifact_set_version_mismatch"), true);
  assert.equal(statuses.includes("artifact_set_kind_mismatch"), true);
  assert.equal(statuses.includes("artifact_set_reference_missing"), true);
  assert.equal(statuses.includes("invalid_target_state"), true);
  assert.equal(statuses.includes("duplicate_platform"), true);
  assert.equal(statuses.filter((status) => status === "platform_missing").length, 2);
});

test("token-bootstrap native UX artifact set rejects missing required categories", () => {
  const input = readyEvaluationInput();
  input.artifact_set = clone(input.artifact_set);
  input.artifact_set.platform_artifacts = input.artifact_set.platform_artifacts.map((artifact) => artifact.platform === "android"
    ? {
        ...artifact,
        categories: [
          "local_confirmation_ux",
          "linked_device_decrypt_ux",
          "release_artifacts",
        ],
      }
    : artifact);

  assert.equal(
    issueStatuses(evaluateDeviceLifecycleTokenBootstrapNativeUxArtifactSet(input)).includes("category_missing"),
    true,
  );
});

test("token-bootstrap native UX artifacts script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(
    packageJson.scripts["check:token-bootstrap-native-ux-artifacts"],
    "node scripts/check-token-bootstrap-native-ux-artifacts.js",
  );

  const scriptUrl = new URL("../scripts/check-token-bootstrap-native-ux-artifacts.js", import.meta.url);
  const checked = spawnSync(process.execPath, ["--check", fileURLToPath(scriptUrl)], {
    encoding: "utf8",
  });
  assert.equal(checked.status, 0, checked.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /dist\/services\/deviceLifecycleTokenBootstrapNativeUxArtifactSet\.js/);
  assert.match(scriptSource, /native-token-bootstrap-native-ux-artifacts\.v1\.json/);
  assert.match(scriptSource, /native_ux_artifacts_ready/);
  assert.match(scriptSource, /artifact_marker_missing/);
});

test("token-bootstrap native UX artifacts are visible in verify, CI, and deploy preflights", () => {
  const sources = sourceSnapshot();
  const nativeUxPlanIndex = sources.verify_script_source!.indexOf(
    '["run", "check:token-bootstrap-native-ux-evidence-plan"]',
  );
  const nativeUxArtifactsIndex = sources.verify_script_source!.indexOf(
    '["run", "check:token-bootstrap-native-ux-artifacts"]',
  );
  const miniAppIndex = sources.verify_script_source!.indexOf('"scripts/build-mini-app.js"');

  assert.notEqual(nativeUxPlanIndex, -1);
  assert.notEqual(nativeUxArtifactsIndex, -1);
  assert.notEqual(miniAppIndex, -1);
  assert.equal(nativeUxPlanIndex < nativeUxArtifactsIndex, true);
  assert.equal(nativeUxArtifactsIndex < miniAppIndex, true);

  assert.match(sources.ci_workflow_source!, /Run token bootstrap native-ux-artifacts preflight/);
  assert.match(sources.ci_workflow_source!, /npm run check:token-bootstrap-native-ux-artifacts/);
  assert.match(sources.deploy_script_source!, /CHECK_TOKEN_BOOTSTRAP_NATIVE_UX_ARTIFACTS/);
  assert.match(sources.deploy_script_source!, /Checking token-bootstrap native UX artifacts/);
});

test("token-bootstrap native UX artifact set remains private and does not enable issuance", () => {
  const serverSource = currentPublicSource();
  assert.equal(serverSource.includes("deviceLifecycleTokenBootstrapNativeUxArtifactSet"), false);
  assert.equal(serverSource.includes("createDeviceLifecycleTokenBootstrapNativeUxArtifactSet"), false);
  assert.equal(serverSource.includes("/api/me/device-lifecycle/token-bootstrap/native-ux-artifacts"), false);
  assert.equal(serverSource.includes("createDeviceLifecycleTokenBootstrapRuntimeRouter"), false);
});
