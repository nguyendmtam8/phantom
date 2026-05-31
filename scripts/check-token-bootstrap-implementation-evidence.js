#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const evidenceFixtureFile = "tests/fixtures/native-token-bootstrap-implementation-evidence.v1.json";
const distEvidenceModule = "dist/services/deviceLifecycleTokenBootstrapImplementationEvidence.js";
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

function fail(message, details = []) {
  console.error(message);
  for (const detail of details) {
    console.error(`- ${detail}`);
  }
  process.exit(1);
}

const distModulePath = projectPath(distEvidenceModule);
if (!fs.existsSync(distModulePath)) {
  fail("Token-bootstrap implementation-evidence check requires compiled dist output.", [
    `Missing ${distEvidenceModule}`,
    "Run npm run build before npm run check:token-bootstrap-implementation-evidence.",
  ]);
}

const {
  createDeviceLifecycleTokenBootstrapImplementationEvidenceFixtureSet,
  createDeviceLifecycleTokenBootstrapReferenceImplementationEvidenceRegistry,
  evaluateDeviceLifecycleTokenBootstrapImplementationEvidenceRegistry,
} = await import(pathToFileURL(distModulePath).href);

const evidenceFixtureRaw = readText(evidenceFixtureFile);
const expectedEvidenceFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleTokenBootstrapImplementationEvidenceFixtureSet(),
  null,
  2,
)}\n`;

if (evidenceFixtureRaw !== expectedEvidenceFixtureRaw) {
  fail("Token-bootstrap implementation-evidence fixture is not canonical.", [
    `${evidenceFixtureFile} must match createDeviceLifecycleTokenBootstrapImplementationEvidenceFixtureSet().`,
  ]);
}

const publicServerSource = publicServerSources
  .map((source) => readTextIfExists(source))
  .join("\n");

const readyRegistry = createDeviceLifecycleTokenBootstrapReferenceImplementationEvidenceRegistry();
const readyEvaluation = evaluateDeviceLifecycleTokenBootstrapImplementationEvidenceRegistry(readyRegistry, {
  public_server_source: publicServerSource,
});
if (readyEvaluation.status !== "ready") {
  fail(
    "Reference token-bootstrap implementation-evidence registry failed.",
    readyEvaluation.issues.map((issue) => `${issue.platform}: ${issue.status}: ${issue.detail}`),
  );
}

const emptyRegistry = {
  ...readyRegistry,
  registry_name: "empty-native-token-bootstrap-implementation-evidence",
  platforms: [],
};
const emptyEvaluation = evaluateDeviceLifecycleTokenBootstrapImplementationEvidenceRegistry(emptyRegistry);
if (
  emptyEvaluation.status !== "not_ready"
  || !emptyEvaluation.issues.some((issue) => issue.status === "platform_missing")
) {
  fail("Token-bootstrap implementation-evidence must reject missing platform evidence.");
}

const mountedEvaluation = evaluateDeviceLifecycleTokenBootstrapImplementationEvidenceRegistry(readyRegistry, {
  public_server_source: `
    import { createDeviceLifecycleTokenBootstrapRuntimeRouter } from "./deviceLifecycleTokenBootstrapRuntimeWiring.js";
    app.use("/api/me/device-lifecycle/token-bootstrap", createDeviceLifecycleTokenBootstrapRuntimeRouter(deps));
  `,
});
if (
  mountedEvaluation.status !== "not_ready"
  || !mountedEvaluation.issues.some((issue) => issue.status === "public_token_bootstrap_route_mounted")
) {
  fail("Token-bootstrap implementation-evidence must fail closed when public bootstrap routes are mounted.");
}

console.log("Token-bootstrap implementation-evidence check passed.");
