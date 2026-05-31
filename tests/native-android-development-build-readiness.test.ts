import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  evaluateNativeAndroidDevelopmentBuildReadiness,
  readNativeAndroidDevelopmentBuildReadinessInputs,
} from "../scripts/check-native-android-development-build-readiness.js";

function read(relativePath: string): string {
  return readFileSync(new URL(`../${relativePath}`, import.meta.url), "utf8");
}

const inputs = readNativeAndroidDevelopmentBuildReadinessInputs(fileURLToPath(new URL("..", import.meta.url)));

test("native Android development build readiness accepts current local config", () => {
  const readiness = evaluateNativeAndroidDevelopmentBuildReadiness(inputs);

  assert.equal(readiness.status, "native_android_development_build_readiness_ready");
  assert.deepEqual(readiness.issues, []);
  assert.equal(readiness.checkedCommand, "eas build -p android --profile development");
  assert.equal(readiness.externalCloudUploadApprovalRequired, true);
});

test("native Android development build readiness rejects unsafe drift", () => {
  const packageJson = JSON.parse(inputs.packageJson);
  const packageLockJson = JSON.parse(inputs.packageLockJson);
  const easJson = JSON.parse(inputs.easJson);
  const appJson = JSON.parse(inputs.appJson);

  packageJson.scripts.buildAndroid = "eas build -p android --profile development";
  packageJson.dependencies["expo-dev-client"] = "latest";
  packageLockJson.packages[""].dependencies["expo-dev-client"] = "latest";
  easJson.build.development.android.buildType = "aab";
  appJson.expo.android.package = "space.aeternia.phantom.dev";

  const readiness = evaluateNativeAndroidDevelopmentBuildReadiness({
    ...inputs,
    packageJson: JSON.stringify(packageJson),
    packageLockJson: JSON.stringify(packageLockJson),
    easJson: JSON.stringify(easJson),
    appJson: JSON.stringify(appJson),
    metroConfig: "module.exports = {};",
  });

  assert.equal(readiness.status, "native_android_development_build_readiness_rejected");
  assert.equal(readiness.issues.some((issue) => issue.includes("expo-dev-client")), true);
  assert.equal(readiness.issues.some((issue) => issue.includes("eas build")), true);
  assert.equal(readiness.issues.some((issue) => issue.includes("buildType apk")), true);
  assert.equal(readiness.issues.some((issue) => issue.includes("Android package")), true);
  assert.equal(readiness.issues.some((issue) => issue.includes("metro.config.js")), true);
});

test("native Android development build readiness check is wired and syntax-valid", () => {
  const packageJson = JSON.parse(read("package.json")) as { scripts: Record<string, string> };
  assert.equal(
    packageJson.scripts["check:native-android-development-build-readiness"],
    "node scripts/check-native-android-development-build-readiness.js",
  );

  assert.match(read("scripts/verify.js"), /check:native-android-development-build-readiness/);
  assert.match(read("docs/NATIVE_MOBILE_EXPO_SCAFFOLD.md"), /native Android development build readiness/i);

  const scriptPath = fileURLToPath(new URL("../scripts/check-native-android-development-build-readiness.js", import.meta.url));
  const syntax = spawnSync(process.execPath, ["--check", scriptPath], { encoding: "utf8" });
  assert.equal(syntax.status, 0, syntax.stderr);
});
