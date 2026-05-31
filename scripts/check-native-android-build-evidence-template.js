#!/usr/bin/env node
import fs from "node:fs";
import { pathToFileURL } from "node:url";

import { createNativeAndroidEasBuildHandoff } from "./prepare-native-android-eas-build-handoff.js";

const kind = "phantom-native-android-build-evidence-template";
const version = 1;
const expectedApplicationId = "space.aeternia.phantom";
const expectedBuildCommand = "npx eas-cli@latest build -p android --profile development --non-interactive --no-wait";

const requiredMetadataRefs = Object.freeze([
  "eas_build_id_ref",
  "eas_project_id_ref",
  "android_artifact_metadata_hash_ref",
  "android_signed_artifact_metadata_ref",
  "android_development_profile_match_ref",
  "android_application_id_match_ref",
  "android_no_production_channel_ref",
  "android_runtime_gates_closed_ref",
]);

const requiredChecks = Object.freeze([
  "npm run verify",
  "npm run check:native-android-development-build-readiness",
  "npm run check:native-android-eas-upload-hygiene",
  "npm run check:native-android-eas-build-handoff",
  "npm run check:native-android-build-evidence-template",
  "npm --prefix apps/mobile audit --omit=dev",
]);

const forbiddenEvidenceFields = Object.freeze([
  "artifactPath",
  "apkPath",
  "aabPath",
  "localFilePath",
  "downloadUrl",
  "artifactUrl",
  "buildLog",
  "rawBuildLog",
  "keystore",
  "signingKey",
  "privateKey",
  "token",
  "easToken",
  "authToken",
  "secret",
  "env",
  "credential",
  "googleServicesJson",
  "firebaseConfig",
]);

const forbiddenKeyPatterns = Object.freeze([
  /^artifactPath$/i,
  /^apkPath$/i,
  /^aabPath$/i,
  /^ipaPath$/i,
  /^localFilePath$/i,
  /^filePath$/i,
  /^downloadUrl$/i,
  /^artifactUrl$/i,
  /^buildLog$/i,
  /^rawBuildLog$/i,
  /^keystore$/i,
  /^signingKey$/i,
  /^privateKey$/i,
  /^(?:token|easToken|authToken|lifecycleToken|deviceToken)$/i,
  /^secret$/i,
  /^env$/i,
  /^credential$/i,
  /^googleServicesJson$/i,
  /^firebaseConfig$/i,
]);

const forbiddenValuePatterns = Object.freeze([
  /\.apk(?:$|[?#\s])/i,
  /\.aab(?:$|[?#\s])/i,
  /\.ipa(?:$|[?#\s])/i,
  /\.keystore(?:$|[?#\s])/i,
  /\.jks(?:$|[?#\s])/i,
  /\.p12(?:$|[?#\s])/i,
  /\.pem(?:$|[?#\s])/i,
  /eas-build-[^/\\\s]+\.tar\.gz/i,
  /https?:\/\/\S+/i,
  /file:\/\//i,
  /(?:^|[\\\/])\.env(?:\.|$)/i,
  /google-services\.json/i,
  /GoogleService-Info\.plist/i,
  /BEGIN (?:RSA |EC |OPENSSH |PRIVATE )?KEY/i,
  /(?:^|[\s"'`])(?:EAS|BOT|TELEGRAM|PHANTOM)[A-Z_]*TOKEN(?:=|:|[\s"'`]|$)/i,
  /Phantom-App-Device-V1/i,
]);

const forbiddenFalseFlags = Object.freeze([
  "artifactImportEnabled",
  "artifactPathPersisted",
  "artifactDownloadUrlAllowed",
  "buildLogImportEnabled",
  "buildLogUploadEnabled",
  "deviceInstallEnabled",
  "devClientLaunchEnabled",
  "nativeRuntimeEnabled",
  "networkEnabled",
  "tokenIssuanceEnabled",
  "mediaCaptureEnabled",
  "productionReady",
]);

export function createNativeAndroidBuildEvidenceTemplate(input = {}) {
  const handoff = input.handoff ?? createNativeAndroidEasBuildHandoff();

  return Object.freeze({
    kind,
    version,
    localOnly: true,
    metadataOnly: true,
    postBuildReviewOnly: true,
    platform: "android",
    targetArtifact: "development-apk",
    buildType: "apk",
    profile: "development",
    channel: "development",
    applicationId: expectedApplicationId,
    expectedBuildCommand,
    handoffStatus: handoff.status,
    projectBindingRequired: handoff.projectBindingRequired,
    externalCloudUploadApprovalRequired: true,
    explicitOperatorApprovalRequired: true,
    noProductionTarget: true,
    requiredChecks,
    requiredMetadataRefs,
    evidence: Object.freeze({
      easBuildIdRef: "redacted-eas-build-id-ref",
      easProjectIdRef: "redacted-eas-project-id-ref",
      artifactMetadataHashRef: "sha256-of-redacted-artifact-metadata",
      signedArtifactMetadataRef: "signed-artifact-metadata-reviewed",
      developmentProfileMatchRef: "development-profile-matched",
      applicationIdMatchRef: expectedApplicationId,
      noProductionChannelRef: "development-channel-only",
      runtimeGatesClosedRef: "native-runtime-network-token-media-gates-closed",
    }),
    forbiddenEvidenceFields,
    forbiddenEvidenceValues: Object.freeze([
      ".apk",
      ".aab",
      ".ipa",
      ".keystore",
      ".jks",
      ".p12",
      ".pem",
      ".env",
      "http://",
      "https://",
      "BEGIN PRIVATE KEY",
      "EAS_TOKEN",
      "BOT_TOKEN",
      "TELEGRAM_TOKEN",
      "Phantom-App-Device-V1",
    ]),
    artifactImportEnabled: false,
    artifactPathPersisted: false,
    artifactDownloadUrlAllowed: false,
    buildLogImportEnabled: false,
    buildLogUploadEnabled: false,
    deviceInstallEnabled: false,
    devClientLaunchEnabled: false,
    nativeRuntimeEnabled: false,
    networkEnabled: false,
    tokenIssuanceEnabled: false,
    mediaCaptureEnabled: false,
    productionReady: false,
  });
}

function isPlainObject(value) {
  return value != null && typeof value === "object" && !Array.isArray(value);
}

function scanForbiddenMaterial(value, issues, path = "$") {
  if (Array.isArray(value)) {
    value.forEach((item, index) => scanForbiddenMaterial(item, issues, `${path}[${index}]`));
    return;
  }

  if (isPlainObject(value)) {
    for (const [key, nested] of Object.entries(value)) {
      if (key === "forbiddenEvidenceFields" || key === "forbiddenEvidenceValues") {
        continue;
      }
      if (forbiddenKeyPatterns.some((pattern) => pattern.test(key))) {
        issues.push(`Forbidden evidence key at ${path}.${key}.`);
      }
      scanForbiddenMaterial(nested, issues, `${path}.${key}`);
    }
    return;
  }

  if (typeof value === "string" && forbiddenValuePatterns.some((pattern) => pattern.test(value))) {
    issues.push(`Forbidden evidence value at ${path}.`);
  }
}

function requireArrayIncludes(candidate, key, expectedItems, issues) {
  const items = Array.isArray(candidate[key]) ? candidate[key] : [];
  if (!Array.isArray(candidate[key])) {
    issues.push(`${key} must be an array.`);
  }

  for (const item of expectedItems) {
    if (!items.includes(item)) {
      issues.push(`${key} must include ${item}.`);
    }
  }
}

export function evaluateNativeAndroidBuildEvidenceTemplate(candidate) {
  const issues = [];

  if (!isPlainObject(candidate)) {
    return Object.freeze({
      status: "native_android_build_evidence_template_rejected",
      issues: Object.freeze(["Evidence must be a JSON object."]),
    });
  }

  for (const [key, expected] of Object.entries({
    kind,
    version,
    localOnly: true,
    metadataOnly: true,
    postBuildReviewOnly: true,
    platform: "android",
    targetArtifact: "development-apk",
    buildType: "apk",
    profile: "development",
    channel: "development",
    applicationId: expectedApplicationId,
    expectedBuildCommand,
    externalCloudUploadApprovalRequired: true,
    explicitOperatorApprovalRequired: true,
    noProductionTarget: true,
  })) {
    if (candidate[key] !== expected) {
      issues.push(`${key} must be ${JSON.stringify(expected)}.`);
    }
  }

  for (const key of forbiddenFalseFlags) {
    if (candidate[key] !== false) {
      issues.push(`${key} must be false.`);
    }
  }

  if (candidate.profile === "production" || candidate.channel === "production") {
    issues.push("Production profile/channel evidence is not allowed for Android development APK review.");
  }

  requireArrayIncludes(candidate, "requiredMetadataRefs", requiredMetadataRefs, issues);
  requireArrayIncludes(candidate, "requiredChecks", requiredChecks, issues);
  requireArrayIncludes(candidate, "forbiddenEvidenceFields", forbiddenEvidenceFields, issues);

  const evidence = isPlainObject(candidate.evidence) ? candidate.evidence : null;
  if (evidence == null) {
    issues.push("evidence must be a metadata-only object.");
  } else {
    for (const key of [
      "easBuildIdRef",
      "easProjectIdRef",
      "artifactMetadataHashRef",
      "signedArtifactMetadataRef",
      "developmentProfileMatchRef",
      "applicationIdMatchRef",
      "noProductionChannelRef",
      "runtimeGatesClosedRef",
    ]) {
      if (typeof evidence[key] !== "string" || evidence[key].trim().length === 0) {
        issues.push(`evidence.${key} must be a non-empty metadata ref string.`);
      }
    }
    if (evidence.applicationIdMatchRef !== expectedApplicationId) {
      issues.push(`evidence.applicationIdMatchRef must be ${expectedApplicationId}.`);
    }
  }

  scanForbiddenMaterial(candidate, issues);

  return Object.freeze({
    status: issues.length === 0
      ? "native_android_build_evidence_template_ready"
      : "native_android_build_evidence_template_rejected",
    issues: Object.freeze(issues),
  });
}

export function formatNativeAndroidBuildEvidenceTemplate(template) {
  const evaluation = evaluateNativeAndroidBuildEvidenceTemplate(template);
  const refs = Array.isArray(template.requiredMetadataRefs) ? template.requiredMetadataRefs : [];
  const forbidden = Array.isArray(template.forbiddenEvidenceFields) ? template.forbiddenEvidenceFields : [];
  const lines = [
    "Native Android build evidence template",
    `Status: ${evaluation.status}`,
    "Scope: metadata-only Android development APK evidence",
    `Application id: ${template.applicationId}`,
    `Profile: ${template.profile}`,
    `Channel: ${template.channel}`,
    `Build type: ${template.buildType}`,
    `Expected command: ${template.expectedBuildCommand}`,
    `Artifact import enabled: ${template.artifactImportEnabled}`,
    `Artifact download URL allowed: ${template.artifactDownloadUrlAllowed}`,
    `Build log import enabled: ${template.buildLogImportEnabled}`,
    `Device install enabled: ${template.deviceInstallEnabled}`,
    "",
    "Required checks:",
    ...requiredChecks.map((check) => `- ${check}`),
    "",
    "Required metadata refs:",
    ...refs.map((ref) => `- ${ref}`),
    "",
    "Forbidden evidence fields:",
    ...forbidden.map((item) => `- ${item}`),
  ];

  if (evaluation.issues.length > 0) {
    lines.push("", "Issues:", ...evaluation.issues.map((issue) => `- ${issue}`));
  }

  return `${lines.join("\n")}\n`;
}

function readJsonFile(filePath) {
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch (error) {
    return {
      __invalidJson: String(error instanceof Error ? error.message : error),
    };
  }
}

function main() {
  const jsonOutput = process.argv.includes("--json");
  const checkOnly = process.argv.includes("--check");
  const evidenceArgIndex = process.argv.indexOf("--evidence");
  const evidencePath = evidenceArgIndex >= 0 ? process.argv[evidenceArgIndex + 1] : null;
  const candidate = evidencePath ? readJsonFile(evidencePath) : createNativeAndroidBuildEvidenceTemplate();
  const evaluation = evaluateNativeAndroidBuildEvidenceTemplate(candidate);

  if (jsonOutput) {
    console.log(JSON.stringify(candidate, null, 2));
  } else if (checkOnly) {
    if (evaluation.issues.length === 0) {
      console.log("Native Android build evidence template check passed.");
      console.log("Only metadata refs are accepted; APK artifacts, download URLs, build logs, secrets, tokens, and production targets remain rejected.");
    }
  } else {
    process.stdout.write(formatNativeAndroidBuildEvidenceTemplate(candidate));
  }

  if (evaluation.issues.length > 0) {
    if (!jsonOutput && !checkOnly) {
      console.error("Native Android build evidence template is blocked.");
    }
    process.exit(1);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
