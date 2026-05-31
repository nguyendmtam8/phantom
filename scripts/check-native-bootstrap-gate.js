#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();

const fixtureFiles = {
  native_client_contract: "tests/fixtures/native-token-bootstrap-client-contract.v1.json",
  android_secure_storage: "tests/fixtures/android-secure-storage-adapter.v1.json",
  android_local_auth_signing: "tests/fixtures/android-local-auth-signing-adapter.v1.json",
  ios_secure_storage_local_auth: "tests/fixtures/ios-secure-storage-local-auth-adapter.v1.json",
  desktop_secure_storage_local_auth: "tests/fixtures/desktop-secure-storage-local-auth-adapter.v1.json",
};
const gateFixtureFile = "tests/fixtures/native-token-bootstrap-cross-platform-gate.v1.json";
const distGateModule = "dist/services/deviceLifecycleTokenBootstrapCrossPlatformGate.js";
const publicServerSources = [
  "src/api/server.ts",
  "dist/api/server.js",
];

function projectPath(relativePath) {
  return path.join(root, relativePath);
}

function readText(relativePath) {
  return fs.readFileSync(projectPath(relativePath), "utf8");
}

function readTextIfExists(relativePath) {
  const fullPath = projectPath(relativePath);
  return fs.existsSync(fullPath) ? fs.readFileSync(fullPath, "utf8") : "";
}

function readJson(relativePath) {
  return JSON.parse(readText(relativePath));
}

function fail(message, details = []) {
  console.error(message);
  for (const detail of details) {
    console.error(`- ${detail}`);
  }
  process.exit(1);
}

const distModulePath = projectPath(distGateModule);
if (!fs.existsSync(distModulePath)) {
  fail("Native bootstrap gate check requires compiled dist output.", [
    `Missing ${distGateModule}`,
    "Run npm run build before npm run check:native-bootstrap-gate.",
  ]);
}

const {
  createDeviceLifecycleTokenBootstrapCrossPlatformGateFixtureSet,
  evaluateDeviceLifecycleTokenBootstrapCrossPlatformGate,
} = await import(pathToFileURL(distModulePath).href);

const gateFixtureRaw = readText(gateFixtureFile);
const expectedGateFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleTokenBootstrapCrossPlatformGateFixtureSet(),
  null,
  2,
)}\n`;

if (gateFixtureRaw !== expectedGateFixtureRaw) {
  fail("Native bootstrap cross-platform gate fixture is not canonical.", [
    `${gateFixtureFile} must match createDeviceLifecycleTokenBootstrapCrossPlatformGateFixtureSet().`,
  ]);
}

const publicServerSource = publicServerSources
  .map((source) => readTextIfExists(source))
  .join("\n");

const evaluation = evaluateDeviceLifecycleTokenBootstrapCrossPlatformGate({
  native_client_contract: readJson(fixtureFiles.native_client_contract),
  android_secure_storage: readJson(fixtureFiles.android_secure_storage),
  android_local_auth_signing: readJson(fixtureFiles.android_local_auth_signing),
  ios_secure_storage_local_auth: readJson(fixtureFiles.ios_secure_storage_local_auth),
  desktop_secure_storage_local_auth: readJson(fixtureFiles.desktop_secure_storage_local_auth),
  public_server_source: publicServerSource,
});

if (evaluation.status !== "ready") {
  fail(
    "Native bootstrap cross-platform gate failed.",
    evaluation.issues.map((issue) => `${issue.component}: ${issue.status}: ${issue.detail}`),
  );
}

console.log("Native bootstrap cross-platform gate check passed.");
