import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  evaluateNativeAndroidEasUploadHygiene,
  parseEasIgnorePatterns,
  readNativeAndroidEasUploadHygieneInputs,
} from "../scripts/check-native-android-eas-upload-hygiene.js";

function read(relativePath: string): string {
  return readFileSync(new URL(`../${relativePath}`, import.meta.url), "utf8");
}

const inputs = readNativeAndroidEasUploadHygieneInputs(fileURLToPath(new URL("..", import.meta.url)));

test("native Android EAS upload hygiene accepts current mobile context", () => {
  const hygiene = evaluateNativeAndroidEasUploadHygiene(inputs);

  assert.equal(hygiene.status, "native_android_eas_upload_hygiene_ready");
  assert.deepEqual(hygiene.issues, []);
  assert.equal(hygiene.checkedRoot, "apps/mobile");
  assert.equal(hygiene.externalCloudUploadApprovalRequired, true);
});

test("native Android EAS upload hygiene pins required ignore patterns", () => {
  const patterns = parseEasIgnorePatterns(inputs.easIgnore);

  for (const pattern of [
    "node_modules/",
    ".expo/",
    ".tmp/",
    ".env",
    ".env.*",
    "*.pem",
    "*.jks",
    "*.keystore",
    "GoogleService-Info.plist",
    "*.apk",
    "*.aab",
    "*.ipa",
    "android/",
    "ios/",
  ]) {
    assert.equal(patterns.includes(pattern), true, pattern);
  }
});

test("native Android EAS upload hygiene rejects missing ignores and sensitive files", () => {
  const hygiene = evaluateNativeAndroidEasUploadHygiene({
    easIgnore: inputs.easIgnore.replace(".env\n", ""),
    files: [
      ...inputs.files,
      ".env",
      "release.keystore",
      "build.apk",
    ],
  });

  assert.equal(hygiene.status, "native_android_eas_upload_hygiene_rejected");
  assert.equal(hygiene.issues.some((issue) => issue.includes(".easignore must include .env")), true);
  assert.equal(hygiene.issues.some((issue) => issue.includes("Sensitive mobile upload-context file is present: .env")), true);
  assert.equal(hygiene.issues.some((issue) => issue.includes("release.keystore")), true);
  assert.equal(hygiene.issues.some((issue) => issue.includes("build.apk")), true);
});

test("native Android EAS upload hygiene allows google-services.json (public Android FCM config)", () => {
  const hygiene = evaluateNativeAndroidEasUploadHygiene({
    easIgnore: inputs.easIgnore,
    files: [...inputs.files, "google-services.json"],
  });
  assert.equal(hygiene.status, "native_android_eas_upload_hygiene_ready");
  assert.equal(hygiene.issues.some((issue) => issue.includes("google-services.json")), false);
});

test("native Android EAS upload hygiene check is wired and syntax-valid", () => {
  const packageJson = JSON.parse(read("package.json")) as { scripts: Record<string, string> };
  assert.equal(
    packageJson.scripts["check:native-android-eas-upload-hygiene"],
    "node scripts/check-native-android-eas-upload-hygiene.js",
  );

  assert.match(read("scripts/verify.js"), /check:native-android-eas-upload-hygiene/);
  assert.match(read("docs/NATIVE_MOBILE_EXPO_SCAFFOLD.md"), /EAS upload hygiene/);

  const scriptPath = fileURLToPath(new URL("../scripts/check-native-android-eas-upload-hygiene.js", import.meta.url));
  const syntax = spawnSync(process.execPath, ["--check", scriptPath], { encoding: "utf8" });
  assert.equal(syntax.status, 0, syntax.stderr);
});
