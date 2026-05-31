#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const appRoot = "apps/mobile";

const requiredIgnorePatterns = Object.freeze([
  "node_modules/",
  ".expo/",
  ".tmp/",
  ".env",
  ".env.*",
  "*.pem",
  "*.key",
  "*.p12",
  "*.jks",
  "*.keystore",
  "*.mobileprovision",
  "GoogleService-Info.plist",
  "*.log",
  "dist/",
  "build/",
  "coverage/",
  "eas-build-*.tar.gz",
  "*.apk",
  "*.aab",
  "*.ipa",
  "android/",
  "ios/",
]);

const skippedDirectories = Object.freeze(new Set([
  "node_modules",
  ".expo",
  ".tmp",
  "dist",
  "build",
  "coverage",
  "android",
  "ios",
]));

// NOTE: google-services.json is deliberately NOT treated as sensitive. It is
// public, package-restricted Android FCM config (referenced by app.json's
// android.googleServicesFile) that EAS must upload to embed at build time — it
// ships inside every Firebase Android APK. Real secrets (keystores, .p12,
// .pem, .env, the iOS GoogleService-Info.plist) remain flagged below.
const sensitiveExactNames = Object.freeze(new Set([
  ".env",
  ".env.local",
  ".env.production",
  ".npmrc",
  "GoogleService-Info.plist",
]));

const sensitiveExtensions = Object.freeze(new Set([
  ".pem",
  ".key",
  ".p12",
  ".jks",
  ".keystore",
  ".mobileprovision",
  ".apk",
  ".aab",
  ".ipa",
]));

function normalizeLine(line) {
  return line.trim().replaceAll("\\", "/");
}

export function parseEasIgnorePatterns(source) {
  return source
    .split(/\r?\n/)
    .map(normalizeLine)
    .filter((line) => line.length > 0 && !line.startsWith("#"));
}

function walkFiles(root, relativeDirectory = "") {
  const directory = path.join(root, relativeDirectory);
  const entries = fs.readdirSync(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const relativePath = path.join(relativeDirectory, entry.name).replaceAll("\\", "/");
    if (entry.isDirectory()) {
      if (!skippedDirectories.has(entry.name)) {
        files.push(...walkFiles(root, relativePath));
      }
      continue;
    }
    files.push(relativePath);
  }

  return files;
}

function isSensitivePath(relativePath) {
  const baseName = path.posix.basename(relativePath);
  const extension = path.posix.extname(relativePath);
  return (
    sensitiveExactNames.has(baseName)
    || baseName.startsWith(".env.")
    || sensitiveExtensions.has(extension)
    || /\.log$/i.test(baseName)
  );
}

export function evaluateNativeAndroidEasUploadHygiene(input) {
  const issues = [];
  const patterns = parseEasIgnorePatterns(input.easIgnore);

  for (const pattern of requiredIgnorePatterns) {
    if (!patterns.includes(pattern)) {
      issues.push(`apps/mobile/.easignore must include ${pattern}.`);
    }
  }

  const sensitiveFiles = input.files.filter(isSensitivePath);
  for (const file of sensitiveFiles) {
    issues.push(`Sensitive mobile upload-context file is present: ${file}.`);
  }

  return {
    status: issues.length === 0 ? "native_android_eas_upload_hygiene_ready" : "native_android_eas_upload_hygiene_rejected",
    issues,
    checkedRoot: appRoot,
    externalCloudUploadApprovalRequired: true,
  };
}

export function readNativeAndroidEasUploadHygieneInputs(root = process.cwd()) {
  const mobileRoot = path.join(root, appRoot);
  return {
    easIgnore: fs.readFileSync(path.join(mobileRoot, ".easignore"), "utf8"),
    files: walkFiles(mobileRoot),
  };
}

function main() {
  const hygiene = evaluateNativeAndroidEasUploadHygiene(
    readNativeAndroidEasUploadHygieneInputs(),
  );

  if (hygiene.issues.length > 0) {
    console.error("Native Android EAS upload hygiene check failed.");
    for (const issue of hygiene.issues) {
      console.error(`- ${issue}`);
    }
    process.exit(1);
  }

  console.log("Native Android EAS upload hygiene check passed.");
  console.log("External EAS cloud upload/build still requires explicit approval.");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
