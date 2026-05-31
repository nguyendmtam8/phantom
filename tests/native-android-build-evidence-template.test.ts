import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createNativeAndroidBuildEvidenceTemplate,
  evaluateNativeAndroidBuildEvidenceTemplate,
  formatNativeAndroidBuildEvidenceTemplate,
} from "../scripts/check-native-android-build-evidence-template.js";

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function read(relativePath: string): string {
  return readFileSync(new URL(`../${relativePath}`, import.meta.url), "utf8");
}

const root = fileURLToPath(new URL("..", import.meta.url));

test("native Android build evidence template accepts metadata refs only", () => {
  const template = createNativeAndroidBuildEvidenceTemplate();
  const evaluation = evaluateNativeAndroidBuildEvidenceTemplate(template);

  assert.equal(evaluation.status, "native_android_build_evidence_template_ready");
  assert.deepEqual(evaluation.issues, []);
  assert.equal(template.localOnly, true);
  assert.equal(template.metadataOnly, true);
  assert.equal(template.postBuildReviewOnly, true);
  assert.equal(template.platform, "android");
  assert.equal(template.targetArtifact, "development-apk");
  assert.equal(template.buildType, "apk");
  assert.equal(template.profile, "development");
  assert.equal(template.channel, "development");
  assert.equal(template.applicationId, "space.aeternia.phantom");
  assert.equal(template.artifactImportEnabled, false);
  assert.equal(template.artifactPathPersisted, false);
  assert.equal(template.artifactDownloadUrlAllowed, false);
  assert.equal(template.buildLogImportEnabled, false);
  assert.equal(template.buildLogUploadEnabled, false);
  assert.equal(template.deviceInstallEnabled, false);
  assert.equal(template.devClientLaunchEnabled, false);
  assert.equal(template.nativeRuntimeEnabled, false);
  assert.equal(template.networkEnabled, false);
  assert.equal(template.tokenIssuanceEnabled, false);
  assert.equal(template.mediaCaptureEnabled, false);
  assert.equal(template.productionReady, false);
  assert.equal(template.requiredChecks.includes("npm run check:native-android-build-evidence-template"), true);
  assert.equal(template.requiredMetadataRefs.includes("android_artifact_metadata_hash_ref"), true);
});

test("native Android build evidence template rejects production or app id drift", () => {
  const candidate = clone(createNativeAndroidBuildEvidenceTemplate());
  candidate.profile = "production";
  candidate.channel = "production";
  candidate.targetArtifact = "production-aab";
  candidate.buildType = "aab";
  candidate.applicationId = "space.aeternia.phantom.prod";
  candidate.evidence.applicationIdMatchRef = "space.aeternia.phantom.prod";

  const evaluation = evaluateNativeAndroidBuildEvidenceTemplate(candidate);

  assert.equal(evaluation.status, "native_android_build_evidence_template_rejected");
  assert.equal(evaluation.issues.some((issue) => issue.includes("profile must be \"development\"")), true);
  assert.equal(evaluation.issues.some((issue) => issue.includes("channel must be \"development\"")), true);
  assert.equal(evaluation.issues.some((issue) => issue.includes("targetArtifact must be \"development-apk\"")), true);
  assert.equal(evaluation.issues.some((issue) => issue.includes("buildType must be \"apk\"")), true);
  assert.equal(evaluation.issues.some((issue) => issue.includes("applicationId must be \"space.aeternia.phantom\"")), true);
  assert.equal(evaluation.issues.some((issue) => issue.includes("Production profile/channel")), true);
});

test("native Android build evidence template rejects artifacts, URLs, logs, secrets, and tokens", () => {
  const badFields = [
    { key: "artifactPath", value: "C:/tmp/phantom-dev.apk" },
    { key: "downloadUrl", value: "https://expo.dev/artifacts/phantom-dev.apk" },
    { key: "rawBuildLog", value: "Gradle build output" },
    { key: "keystore", value: "release.jks" },
    { key: "privateKey", value: "-----BEGIN PRIVATE KEY-----" },
    { key: "easToken", value: "EAS_TOKEN=secret" },
    { key: "env", value: ".env.production" },
    { key: "googleServicesJson", value: "google-services.json" },
  ] as const;

  for (const { key, value } of badFields) {
    const candidate = clone(createNativeAndroidBuildEvidenceTemplate());
    candidate.evidence[key] = value;
    const evaluation = evaluateNativeAndroidBuildEvidenceTemplate(candidate);

    assert.equal(evaluation.status, "native_android_build_evidence_template_rejected", key);
    assert.equal(
      evaluation.issues.some((issue) => issue.includes("Forbidden evidence key") || issue.includes("Forbidden evidence value")),
      true,
      key,
    );
  }
});

test("native Android build evidence template formatter remains metadata-only", () => {
  const formatted = formatNativeAndroidBuildEvidenceTemplate(createNativeAndroidBuildEvidenceTemplate());

  assert.match(formatted, /metadata-only Android development APK evidence/);
  assert.match(formatted, /Artifact import enabled: false/);
  assert.match(formatted, /Artifact download URL allowed: false/);
  assert.match(formatted, /Build log import enabled: false/);
  assert.match(formatted, /npm run check:native-android-build-evidence-template/);
  assert.doesNotMatch(formatted, /https?:\/\//);
  assert.doesNotMatch(formatted, /\.apk(?:$|[?#\s])/i);
});

test("native Android build evidence template CLI can reject supplied unsafe evidence", () => {
  const unsafeEvidence = clone(createNativeAndroidBuildEvidenceTemplate());
  unsafeEvidence.evidence.artifactPath = "C:/tmp/phantom-dev.apk";
  const tempDir = mkdtempSync(join(tmpdir(), "phantom-android-evidence-"));
  const evidencePath = join(tempDir, "evidence.json");
  writeFileSync(evidencePath, JSON.stringify(unsafeEvidence, null, 2));

  const scriptPath = fileURLToPath(new URL("../scripts/check-native-android-build-evidence-template.js", import.meta.url));
  const result = spawnSync(process.execPath, [scriptPath, "--check", "--evidence", evidencePath], {
    cwd: root,
    encoding: "utf8",
  });

  assert.notEqual(result.status, 0);
});

test("native Android build evidence template check is wired and syntax-valid", () => {
  const packageJson = JSON.parse(read("package.json")) as { scripts: Record<string, string> };
  assert.equal(
    packageJson.scripts["check:native-android-build-evidence-template"],
    "node scripts/check-native-android-build-evidence-template.js --check",
  );
  assert.equal(
    packageJson.scripts["prepare:native-android-build-evidence-template"],
    "node scripts/check-native-android-build-evidence-template.js",
  );

  assert.match(read("scripts/verify.js"), /check:native-android-build-evidence-template/);
  assert.match(read("scripts/prepare-native-android-eas-build-handoff.js"), /check:native-android-build-evidence-template/);
  assert.match(read(".github/workflows/verify.yml"), /native Android build evidence template preflight/);
  assert.match(read("docs/NATIVE_MOBILE_EXPO_SCAFFOLD.md"), /Android Build Evidence Template/);
  assert.match(read("docs/OPERATIONS_RUNBOOK.md"), /native Android build evidence template/);
  assert.match(read("docs/WORK_LOG_2026-05-29.md"), /native Android build evidence template/);

  const scriptPath = fileURLToPath(new URL("../scripts/check-native-android-build-evidence-template.js", import.meta.url));
  const syntax = spawnSync(process.execPath, ["--check", scriptPath], { encoding: "utf8" });
  assert.equal(syntax.status, 0, syntax.stderr);
});
