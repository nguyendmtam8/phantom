#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const fixtureFile = "tests/fixtures/native-token-bootstrap-native-local-confirmation-prototype.v1.json";
const distPrototypeModule = "dist/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationPrototype.js";

const prototypeModules = [
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationPrototype.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationPrototype.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationPrototype.mjs",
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

function issueStatuses(evaluation) {
  return evaluation.issues.map((issue) => issue.status);
}

function formatIssues(evaluation) {
  return evaluation.issues.map((issue) => {
    const scope = [
      issue.component,
      issue.platform,
      issue.ref,
    ].filter(Boolean).join("/");
    return `${scope}: ${issue.status}: ${issue.detail}`;
  });
}

function assertStatus(evaluation, expectedStatus, message) {
  if (evaluation.status !== expectedStatus) {
    fail(message, formatIssues(evaluation));
  }
}

function assertIncludesIssue(evaluation, expectedIssueStatus, message) {
  if (!issueStatuses(evaluation).includes(expectedIssueStatus)) {
    fail(message, [
      `Expected ${expectedIssueStatus}`,
      `Actual statuses: ${issueStatuses(evaluation).join(", ") || "none"}`,
    ]);
  }
}

async function loadPrototype(relativePath) {
  const modulePath = projectPath(relativePath);
  if (!fs.existsSync(modulePath)) {
    fail("Token-bootstrap native local-confirmation prototype module is missing.", [relativePath]);
  }
  const module = await import(pathToFileURL(modulePath).href);
  if (typeof module.loadTokenBootstrapNativeLocalConfirmationPrototype !== "function") {
    fail("Token-bootstrap native local-confirmation prototype module must export loadTokenBootstrapNativeLocalConfirmationPrototype().", [
      relativePath,
    ]);
  }
  const declaration = module.loadTokenBootstrapNativeLocalConfirmationPrototype();
  if (!declaration || declaration !== module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_PROTOTYPE) {
    fail("Token-bootstrap native local-confirmation prototype loader must return TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_PROTOTYPE.", [
      relativePath,
    ]);
  }
  return declaration;
}

const distModulePath = projectPath(distPrototypeModule);
if (!fs.existsSync(distModulePath)) {
  fail("Token-bootstrap native-local-confirmation-prototype check requires compiled dist output.", [
    `Missing ${distPrototypeModule}`,
    "Run npm run build before npm run check:token-bootstrap-native-local-confirmation-prototype.",
  ]);
}

const {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationReferencePrototypes,
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototype,
} = await import(pathToFileURL(distModulePath).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeFixtureSet(),
  null,
  2,
)}\n`;

if (fixtureRaw !== expectedFixtureRaw) {
  fail("Token-bootstrap native-local-confirmation-prototype fixture is not canonical.", [
    `${fixtureFile} must match createDeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeFixtureSet().`,
  ]);
}

const prototypes = [];
for (const prototypeModule of prototypeModules) {
  prototypes.push(await loadPrototype(prototypeModule));
}

if (JSON.stringify(prototypes) !== JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationReferencePrototypes())) {
  fail("Token-bootstrap native local-confirmation prototype declarations are not canonical.", [
    "Platform prototype modules must match createDeviceLifecycleTokenBootstrapNativeLocalConfirmationReferencePrototypes().",
  ]);
}

const sourceSnapshot = {
  current_public_server_source: [
    readTextIfExists("src/api/server.ts"),
    readTextIfExists("dist/api/server.js"),
    readTextIfExists("src/api/deviceLifecycleTokenBootstrapAuthPreflightRuntimeWiring.ts"),
    readTextIfExists("dist/api/deviceLifecycleTokenBootstrapAuthPreflightRuntimeWiring.js"),
    readTextIfExists("src/api/deviceLifecycleTokenBootstrapAuthPreflightRoutes.ts"),
    readTextIfExists("dist/api/deviceLifecycleTokenBootstrapAuthPreflightRoutes.js"),
    readTextIfExists("src/services/deviceLifecycleTokenBootstrapApiContract.ts"),
    readTextIfExists("dist/services/deviceLifecycleTokenBootstrapApiContract.js"),
  ].join("\n"),
  contract_document_source: readText("docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_PROTOTYPE.md"),
  operations_runbook_source: readText("docs/OPERATIONS_RUNBOOK.md"),
  verify_script_source: readText("scripts/verify.js"),
  ci_workflow_source: readText(".github/workflows/verify.yml"),
  deploy_script_source: readText("scripts/deploy.sh"),
};

const readyInput = {
  prototypes,
  sources: sourceSnapshot,
  native_protocol_adapters_evaluation: {
    status: "native_protocol_adapters_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  },
};

assertStatus(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototype(readyInput),
  "native_local_confirmation_prototype_ready",
  "Token-bootstrap native local-confirmation prototypes are not ready while production remains disabled.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototype({
    ...readyInput,
    prototypes: prototypes.filter((prototype) => prototype.platform !== "ios"),
  }),
  "platform_missing",
  "Native local-confirmation prototypes must reject missing platform prototypes.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototype({
    ...readyInput,
    native_protocol_adapters_evaluation: {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "protocol-adapters", status: "public_issuance_enabled", detail: "test" }],
    },
  }),
  "native_protocol_adapters_not_ready",
  "Native local-confirmation prototypes must depend on native protocol adapters readiness.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototype({
    ...readyInput,
    prototypes: prototypes.map((prototype) => prototype.platform === "android"
      ? {
          ...prototype,
          signingGate: {
            ...prototype.signingGate,
            noBackgroundSigning: false,
          },
        }
      : prototype),
  }),
  "signing_gate_missing",
  "Native local-confirmation prototypes must reject background signing.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototype({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      current_public_server_source: `${sourceSnapshot.current_public_server_source}
        createDeviceLifecycleTokenBootstrapRuntimeRouter({});
      `,
    },
  }),
  "current_public_issuance_marker_forbidden",
  "Native local-confirmation prototypes must reject runtime issuance markers in current public server source.",
);

console.log("Token-bootstrap native-local-confirmation-prototype check passed.");
