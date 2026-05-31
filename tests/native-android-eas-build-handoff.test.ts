import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createNativeAndroidEasBuildHandoff,
  formatNativeAndroidEasBuildHandoff,
} from "../scripts/prepare-native-android-eas-build-handoff.js";
import { readNativeAndroidDevelopmentBuildReadinessInputs } from "../scripts/check-native-android-development-build-readiness.js";
import { readNativeAndroidEasUploadHygieneInputs } from "../scripts/check-native-android-eas-upload-hygiene.js";

function read(relativePath: string): string {
  return readFileSync(new URL(`../${relativePath}`, import.meta.url), "utf8");
}

const root = fileURLToPath(new URL("..", import.meta.url));
const readinessInputs = readNativeAndroidDevelopmentBuildReadinessInputs(root);
const hygieneInputs = readNativeAndroidEasUploadHygieneInputs(root);

test("native Android EAS build handoff accepts current local checks without executing external commands", () => {
  const handoff = createNativeAndroidEasBuildHandoff({ readinessInputs, hygieneInputs });

  assert.equal(handoff.status, "native_android_eas_build_handoff_ready");
  assert.deepEqual(handoff.issues, []);
  assert.equal(handoff.localOnly, true);
  assert.equal(handoff.externalCloudUploadApprovalRequired, true);
  assert.equal(handoff.explicitOperatorApprovalRequired, true);
  assert.equal(handoff.noExternalCommandExecution, true);
  assert.equal(handoff.noPackageScriptExecution, true);
  assert.equal(handoff.noAppSideCommandCopy, true);
  assert.equal(handoff.noProductionTarget, true);
  assert.equal(handoff.appRuntimeNetworkEnabled, false);
  assert.equal(handoff.appRuntimeNativeRegistrationEnabled, false);
  assert.equal(handoff.appRuntimeTokenIssuanceEnabled, false);
  assert.equal(handoff.appRuntimeMediaCaptureEnabled, false);
  assert.equal(
    handoff.externalApprovalCommands.some((step) => step.command === "npx eas-cli@latest build -p android --profile development --non-interactive --no-wait"),
    true,
  );
});

test("native Android EAS build handoff surfaces project binding when EAS project id is missing", () => {
  const handoff = createNativeAndroidEasBuildHandoff({ readinessInputs, hygieneInputs });
  const expectedProjectBinding = handoff.warnings.some((warning) => warning.includes("EAS projectId is not bound"));

  assert.equal(handoff.projectBindingRequired, expectedProjectBinding);
  if (expectedProjectBinding) {
    assert.equal(
      handoff.externalApprovalCommands.some((step) => step.command === "npx eas-cli@latest init"),
      true,
    );
  }
});

test("native Android EAS build handoff rejects failed readiness or upload hygiene", () => {
  const handoff = createNativeAndroidEasBuildHandoff({
    readiness: {
      status: "native_android_development_build_readiness_rejected",
      issues: ["Android package must stay space.aeternia.phantom."],
      warnings: [],
      checkedCommand: "eas build -p android --profile development",
      externalCloudUploadApprovalRequired: true,
    },
    hygiene: {
      status: "native_android_eas_upload_hygiene_rejected",
      issues: ["Sensitive mobile upload-context file is present: release.keystore."],
      checkedRoot: "apps/mobile",
      externalCloudUploadApprovalRequired: true,
    },
  });

  assert.equal(handoff.status, "native_android_eas_build_handoff_rejected");
  assert.equal(handoff.issues.some((issue) => issue.includes("readiness: Android package")), true);
  assert.equal(handoff.issues.some((issue) => issue.includes("upload hygiene: Sensitive mobile")), true);
  assert.equal(handoff.noExternalCommandExecution, true);
});

test("native Android EAS build handoff formatter keeps the approval boundary visible", () => {
  const handoff = createNativeAndroidEasBuildHandoff({ readinessInputs, hygieneInputs });
  const formatted = formatNativeAndroidEasBuildHandoff(handoff);

  assert.match(formatted, /Native Android EAS build handoff/);
  assert.match(formatted, /External approval required: true/);
  assert.match(formatted, /No external command execution in this script: true/);
  assert.match(formatted, /npm run verify/);
  assert.match(formatted, /npx eas-cli@latest whoami/);
  assert.match(formatted, /npx eas-cli@latest build -p android --profile development --non-interactive --no-wait/);
  assert.match(formatted, /explicitly approve uploading the mobile project to Expo\/EAS/);
});

test("native Android EAS build handoff check is wired and syntax-valid", () => {
  const packageJson = JSON.parse(read("package.json")) as { scripts: Record<string, string> };
  assert.equal(
    packageJson.scripts["check:native-android-eas-build-handoff"],
    "node scripts/prepare-native-android-eas-build-handoff.js --check",
  );
  assert.equal(
    packageJson.scripts["prepare:native-android-eas-build-handoff"],
    "node scripts/prepare-native-android-eas-build-handoff.js",
  );

  assert.match(read("scripts/verify.js"), /check:native-android-eas-build-handoff/);
  assert.match(read(".github/workflows/verify.yml"), /native Android EAS build handoff preflight/);
  assert.match(read("docs/NATIVE_MOBILE_EXPO_SCAFFOLD.md"), /Android EAS Build Handoff/);
  assert.match(read("docs/WORK_LOG_2026-05-29.md"), /native Android EAS build handoff/);

  const scriptPath = fileURLToPath(new URL("../scripts/prepare-native-android-eas-build-handoff.js", import.meta.url));
  const syntax = spawnSync(process.execPath, ["--check", scriptPath], { encoding: "utf8" });
  assert.equal(syntax.status, 0, syntax.stderr);
});
