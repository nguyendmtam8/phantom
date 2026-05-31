import { strict as assert } from "node:assert";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

test("native bootstrap gate script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(
    packageJson.scripts["check:native-bootstrap-gate"],
    "node scripts/check-native-bootstrap-gate.js",
  );

  const scriptUrl = new URL("../scripts/check-native-bootstrap-gate.js", import.meta.url);
  const checked = spawnSync(process.execPath, ["--check", fileURLToPath(scriptUrl)], {
    encoding: "utf8",
  });

  assert.equal(checked.status, 0, checked.stderr);
});

test("verify runs native bootstrap gate after backend build", () => {
  const verifySource = readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8");
  const buildIndex = verifySource.indexOf('["run", "build"]');
  const gateIndex = verifySource.indexOf('["run", "check:native-bootstrap-gate"]');
  const miniAppIndex = verifySource.indexOf('"scripts/build-mini-app.js"');
  const deployArtifactIndex = verifySource.indexOf('["run", "check:deploy-artifacts"]');

  assert.notEqual(buildIndex, -1);
  assert.notEqual(gateIndex, -1);
  assert.notEqual(miniAppIndex, -1);
  assert.notEqual(deployArtifactIndex, -1);
  assert.equal(buildIndex < gateIndex, true);
  assert.equal(gateIndex < miniAppIndex, true);
  assert.equal(gateIndex < deployArtifactIndex, true);
});

test("native bootstrap gate script checks compiled gate, canonical fixture, and public server sources", () => {
  const scriptSource = readFileSync(new URL("../scripts/check-native-bootstrap-gate.js", import.meta.url), "utf8");

  assert.equal(scriptSource.includes("dist/services/deviceLifecycleTokenBootstrapCrossPlatformGate.js"), true);
  assert.equal(scriptSource.includes("tests/fixtures/native-token-bootstrap-cross-platform-gate.v1.json"), true);
  assert.equal(scriptSource.includes("createDeviceLifecycleTokenBootstrapCrossPlatformGateFixtureSet"), true);
  assert.equal(scriptSource.includes("evaluateDeviceLifecycleTokenBootstrapCrossPlatformGate"), true);
  assert.equal(scriptSource.includes("src/api/server.ts"), true);
  assert.equal(scriptSource.includes("dist/api/server.js"), true);
});

test("CI exposes native bootstrap gate as a named preflight step", () => {
  const workflowSource = readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8");
  const buildIndex = workflowSource.indexOf("Build backend for native bootstrap gate");
  const gateIndex = workflowSource.indexOf("Run native bootstrap gate preflight");
  const verifyIndex = workflowSource.indexOf("Run verification");

  assert.notEqual(buildIndex, -1);
  assert.notEqual(gateIndex, -1);
  assert.notEqual(verifyIndex, -1);
  assert.equal(workflowSource.includes("run: npm run check:native-bootstrap-gate"), true);
  assert.equal(buildIndex < gateIndex, true);
  assert.equal(gateIndex < verifyIndex, true);
});

test("deploy script exposes native bootstrap gate outside the verify wrapper", () => {
  const deploySource = readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8");
  const buildIndex = deploySource.indexOf('echo "Building backend locally..."');
  const gateIndex = deploySource.indexOf('echo "Checking native bootstrap gate..."');
  const staticIndex = deploySource.indexOf('echo "Preparing static files..."');

  assert.notEqual(buildIndex, -1);
  assert.notEqual(gateIndex, -1);
  assert.notEqual(staticIndex, -1);
  assert.equal(deploySource.includes('CHECK_NATIVE_BOOTSTRAP_GATE:-1'), true);
  assert.equal(deploySource.includes("npm run check:native-bootstrap-gate"), true);
  assert.equal(buildIndex < gateIndex, true);
  assert.equal(gateIndex < staticIndex, true);
});
