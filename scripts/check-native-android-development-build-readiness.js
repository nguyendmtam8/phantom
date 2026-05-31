#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const appRoot = "apps/mobile";
const expectedAppId = "space.aeternia.phantom";
const expectedDependencies = Object.freeze({
  expo: "~54.0.0",
  "expo-constants": "~18.0.13",
  "expo-dev-client": "~6.0.21",
  "expo-linking": "~8.0.12",
  "expo-router": "~6.0.23",
  "expo-secure-store": "~15.0.8",
  react: "19.1.0",
  "react-dom": "19.1.0",
  "react-native": "0.81.5",
});
const forbiddenScriptMarkers = Object.freeze([
  "eas build",
  "eas submit",
  "expo start --dev-client",
  "expo prebuild",
  "gradlew",
  "adb install",
]);

function parseJson(source, label, issues) {
  try {
    return JSON.parse(source);
  } catch {
    issues.push(`${label} must be valid JSON.`);
    return null;
  }
}

function readPath(object, parts) {
  let cursor = object;
  for (const part of parts) {
    if (cursor == null || typeof cursor !== "object") {
      return undefined;
    }
    cursor = cursor[part];
  }
  return cursor;
}

function collectDependencies(packageJson) {
  return {
    ...(packageJson?.dependencies ?? {}),
    ...(packageJson?.devDependencies ?? {}),
  };
}

function packageLockRoot(packageLockJson) {
  const rootPackage = packageLockJson?.packages?.[""];
  return rootPackage != null && typeof rootPackage === "object" ? rootPackage : null;
}

export function evaluateNativeAndroidDevelopmentBuildReadiness(input) {
  const issues = [];
  const warnings = [];

  const packageJson = parseJson(input.packageJson, "apps/mobile/package.json", issues);
  const packageLockJson = parseJson(input.packageLockJson, "apps/mobile/package-lock.json", issues);
  const appJson = parseJson(input.appJson, "apps/mobile/app.json", issues);
  const easJson = parseJson(input.easJson, "apps/mobile/eas.json", issues);
  const metroConfig = input.metroConfig ?? "";

  const dependencies = collectDependencies(packageJson);
  for (const [name, expectedVersion] of Object.entries(expectedDependencies)) {
    if (dependencies[name] !== expectedVersion) {
      issues.push(`${name} must stay pinned to ${expectedVersion}.`);
    }
  }

  const lockDependencies = packageLockRoot(packageLockJson)?.dependencies ?? {};
  for (const [name, expectedVersion] of Object.entries(expectedDependencies)) {
    if (lockDependencies[name] !== expectedVersion) {
      issues.push(`package-lock root dependency ${name} must stay pinned to ${expectedVersion}.`);
    }
  }

  for (const [scriptName, scriptValue] of Object.entries(packageJson?.scripts ?? {})) {
    for (const marker of forbiddenScriptMarkers) {
      if (String(scriptValue).includes(marker)) {
        issues.push(`apps/mobile script ${scriptName} must not contain ${marker}.`);
      }
    }
  }

  if (!metroConfig.includes("expo/metro-config") || !metroConfig.includes("getDefaultConfig(__dirname)")) {
    issues.push("apps/mobile/metro.config.js must extend expo/metro-config.");
  }

  const expoConfig = appJson?.expo ?? {};
  const plugins = Array.isArray(expoConfig.plugins) ? expoConfig.plugins : [];
  if (expoConfig.name !== "Phantom") {
    issues.push("Expo app name must stay Phantom.");
  }
  if (expoConfig.slug !== "phantom-secure-messenger") {
    issues.push("Expo slug must stay phantom-secure-messenger.");
  }
  if (expoConfig.scheme !== "phantom") {
    issues.push("Expo scheme must stay phantom.");
  }
  if (readPath(expoConfig, ["android", "package"]) !== expectedAppId) {
    issues.push(`Android package must stay ${expectedAppId}.`);
  }
  if (readPath(expoConfig, ["ios", "bundleIdentifier"]) !== expectedAppId) {
    issues.push(`iOS bundle identifier must stay ${expectedAppId}.`);
  }
  if (!plugins.includes("expo-router") || !plugins.includes("expo-secure-store")) {
    issues.push("Expo plugins must include expo-router and expo-secure-store.");
  }
  if (readPath(expoConfig, ["extra", "eas", "projectId"]) == null) {
    warnings.push("EAS projectId is not bound locally yet; EAS may require project init during the approved external build step.");
  }

  if (readPath(easJson, ["cli", "appVersionSource"]) !== "remote") {
    issues.push("EAS cli.appVersionSource must stay remote.");
  }
  if (readPath(easJson, ["build", "development", "developmentClient"]) !== true) {
    issues.push("EAS development profile must keep developmentClient true.");
  }
  if (readPath(easJson, ["build", "development", "distribution"]) !== "internal") {
    issues.push("EAS development profile must keep distribution internal.");
  }
  if (readPath(easJson, ["build", "development", "channel"]) !== "development") {
    issues.push("EAS development profile must keep channel development.");
  }
  if (readPath(easJson, ["build", "development", "android", "buildType"]) !== "apk") {
    issues.push("EAS Android development profile must keep buildType apk.");
  }
  if (readPath(easJson, ["build", "development", "ios", "simulator"]) !== false) {
    issues.push("EAS iOS development profile must keep simulator false.");
  }

  return {
    status: issues.length === 0 ? "native_android_development_build_readiness_ready" : "native_android_development_build_readiness_rejected",
    issues,
    warnings,
    checkedCommand: "eas build -p android --profile development",
    externalCloudUploadApprovalRequired: true,
  };
}

export function readNativeAndroidDevelopmentBuildReadinessInputs(root = process.cwd()) {
  const read = (relativePath) => fs.readFileSync(path.join(root, relativePath), "utf8");

  return {
    packageJson: read(`${appRoot}/package.json`),
    packageLockJson: read(`${appRoot}/package-lock.json`),
    appJson: read(`${appRoot}/app.json`),
    easJson: read(`${appRoot}/eas.json`),
    metroConfig: read(`${appRoot}/metro.config.js`),
  };
}

function fail(readiness) {
  console.error("Native Android development build readiness check failed.");
  for (const issue of readiness.issues) {
    console.error(`- ${issue}`);
  }
  process.exit(1);
}

function main() {
  const readiness = evaluateNativeAndroidDevelopmentBuildReadiness(
    readNativeAndroidDevelopmentBuildReadinessInputs(),
  );

  if (readiness.issues.length > 0) {
    fail(readiness);
  }

  console.log("Native Android development build readiness check passed.");
  for (const warning of readiness.warnings) {
    console.warn(`Warning: ${warning}`);
  }
  console.log(`Checked command: ${readiness.checkedCommand}`);
  console.log("External EAS cloud upload/build still requires explicit approval.");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
