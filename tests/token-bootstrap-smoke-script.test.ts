import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { test } from "node:test";

test("token bootstrap smoke script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(
    packageJson.scripts["smoke:token-bootstrap-endpoint"],
    "node scripts/smoke-token-bootstrap-endpoint.js",
  );

  const scriptUrl = new URL("../scripts/smoke-token-bootstrap-endpoint.js", import.meta.url);
  const scriptPath = fileURLToPath(scriptUrl);
  const checked = spawnSync(process.execPath, ["--check", scriptPath], {
    encoding: "utf8",
  });
  assert.equal(checked.status, 0, checked.stderr);

  const source = readFileSync(scriptUrl, "utf8");
  assert.match(source, /PHANTOM_EXPECT_TOKEN_BOOTSTRAP_MOUNTED/);
  assert.match(source, /assertServerBundleHasNoTokenBootstrapMount/);
  assert.match(source, /assertServerBundleHasNoTokenBootstrapRuntime/);
  assert.match(source, /inferServerBundleTokenBootstrapSmokeMode/);
  assert.match(source, /DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CHALLENGE_API_PATH/);
  assert.match(source, /DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_SUBMIT_API_PATH/);
});

test("token bootstrap smoke remains aligned with mounted disabled server state", () => {
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");
  assert.equal(serverSource.includes("deviceLifecycleTokenBootstrapRuntimeWiring"), false);
  assert.equal(serverSource.includes("createDeviceLifecycleTokenBootstrapRuntimeRouter"), false);
  assert.match(serverSource, /deviceLifecycleTokenBootstrapAuthPreflightRuntimeWiring/);
  assert.match(serverSource, /createDeviceLifecycleTokenBootstrapAuthPreflightRuntimeRouter/);
  assert.match(serverSource, /bootstrap_not_enabled/);
});
