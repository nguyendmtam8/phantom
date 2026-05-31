#!/usr/bin/env node
import { pathToFileURL } from "node:url";

import {
  evaluateNativeAndroidDevelopmentBuildReadiness,
  readNativeAndroidDevelopmentBuildReadinessInputs,
} from "./check-native-android-development-build-readiness.js";
import {
  evaluateNativeAndroidEasUploadHygiene,
  readNativeAndroidEasUploadHygieneInputs,
} from "./check-native-android-eas-upload-hygiene.js";

const appRoot = "apps/mobile";
const approvalInstruction =
  "The operator must explicitly approve uploading the mobile project to Expo/EAS and starting the Android development build.";
const buildCommand = "npx eas-cli@latest build -p android --profile development --non-interactive --no-wait";
const projectInitCommand = "npx eas-cli@latest init";
const whoamiCommand = "npx eas-cli@latest whoami";

function hasProjectBindingWarning(readiness) {
  return readiness.warnings.some((warning) => warning.includes("EAS projectId is not bound"));
}

export function createNativeAndroidEasBuildHandoff(input = {}) {
  const readiness = input.readiness
    ?? evaluateNativeAndroidDevelopmentBuildReadiness(
      input.readinessInputs ?? readNativeAndroidDevelopmentBuildReadinessInputs(),
    );
  const hygiene = input.hygiene
    ?? evaluateNativeAndroidEasUploadHygiene(input.hygieneInputs ?? readNativeAndroidEasUploadHygieneInputs());
  const issues = [
    ...readiness.issues.map((issue) => `readiness: ${issue}`),
    ...hygiene.issues.map((issue) => `upload hygiene: ${issue}`),
  ];
  const projectBindingRequired = hasProjectBindingWarning(readiness);

  return Object.freeze({
    status: issues.length === 0
      ? "native_android_eas_build_handoff_ready"
      : "native_android_eas_build_handoff_rejected",
    localOnly: true,
    platform: "android",
    targetArtifact: "development-apk",
    workingDirectory: appRoot,
    checkedProfile: "development",
    checkedBuildType: "apk",
    localChecks: Object.freeze({
      developmentBuildReadiness: readiness.status,
      easUploadHygiene: hygiene.status,
    }),
    issues: Object.freeze(issues),
    warnings: Object.freeze([...readiness.warnings]),
    projectBindingRequired,
    externalCloudUploadApprovalRequired: true,
    explicitOperatorApprovalRequired: true,
    approvalInstruction,
    noExternalCommandExecution: true,
    noPackageScriptExecution: true,
    noAppSideCommandCopy: true,
    noProductionTarget: true,
    appRuntimeNetworkEnabled: false,
    appRuntimeNativeRegistrationEnabled: false,
    appRuntimeTokenIssuanceEnabled: false,
    appRuntimeMediaCaptureEnabled: false,
    preExternalChecks: Object.freeze([
      "npm run verify",
      "npm run check:native-android-development-build-readiness",
      "npm run check:native-android-eas-upload-hygiene",
      "npm --prefix apps/mobile audit --omit=dev",
      "npm run check:native-android-build-evidence-template",
    ]),
    operatorNetworkChecks: Object.freeze([
      Object.freeze({ workingDirectory: appRoot, command: whoamiCommand }),
    ]),
    externalApprovalCommands: Object.freeze([
      ...(projectBindingRequired
        ? [Object.freeze({
            workingDirectory: appRoot,
            command: projectInitCommand,
            reason: "Bind or create the Expo/EAS project id before the non-interactive Android build.",
            uploadsProjectMetadata: true,
          })]
        : []),
      Object.freeze({
        workingDirectory: appRoot,
        command: buildCommand,
        reason: "Start the reviewed internal Android development APK build.",
        uploadsProjectSource: true,
      }),
    ]),
    forbiddenAutomation: Object.freeze([
      "package script that runs eas build",
      "package script that runs eas submit",
      "package script that runs expo start --dev-client",
      "package script that runs expo prebuild",
      "Gradle or adb install automation from package scripts",
      "app UI command execution or command copy",
      "production profile build",
    ]),
  });
}

export function formatNativeAndroidEasBuildHandoff(handoff) {
  const lines = [
    "Native Android EAS build handoff",
    `Status: ${handoff.status}`,
    `Working directory: ${handoff.workingDirectory}`,
    `Target: ${handoff.platform} ${handoff.targetArtifact}`,
    `Profile: ${handoff.checkedProfile}`,
    `Build type: ${handoff.checkedBuildType}`,
    `External approval required: ${handoff.externalCloudUploadApprovalRequired}`,
    `Project binding required: ${handoff.projectBindingRequired}`,
    `No external command execution in this script: ${handoff.noExternalCommandExecution}`,
    "",
    "Local checks before approval:",
    ...handoff.preExternalChecks.map((command) => `- ${command}`),
    "",
    "Operator network checks after approval:",
    ...handoff.operatorNetworkChecks.map((step) => `- (${step.workingDirectory}) ${step.command}`),
    "",
    "External approval commands:",
    ...handoff.externalApprovalCommands.map((step) => `- (${step.workingDirectory}) ${step.command}`),
    "",
    "Approval boundary:",
    `- ${handoff.approvalInstruction}`,
  ];

  if (handoff.warnings.length > 0) {
    lines.push("", "Warnings:", ...handoff.warnings.map((warning) => `- ${warning}`));
  }
  if (handoff.issues.length > 0) {
    lines.push("", "Issues:", ...handoff.issues.map((issue) => `- ${issue}`));
  }

  return `${lines.join("\n")}\n`;
}

function main() {
  const handoff = createNativeAndroidEasBuildHandoff();
  const checkOnly = process.argv.includes("--check");
  const jsonOutput = process.argv.includes("--json");

  if (jsonOutput) {
    console.log(JSON.stringify(handoff, null, 2));
  } else if (checkOnly) {
    if (handoff.issues.length === 0) {
      console.log("Native Android EAS build handoff check passed.");
      console.log("External EAS cloud upload/build still requires explicit approval.");
    }
  } else {
    process.stdout.write(formatNativeAndroidEasBuildHandoff(handoff));
  }

  if (handoff.issues.length > 0) {
    if (!jsonOutput && !checkOnly) {
      console.error("Native Android EAS build handoff is blocked.");
    }
    process.exit(1);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
