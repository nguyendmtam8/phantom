#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const distModule = "dist/shared/contactWarningProtocolCore.js";
const distPolicyModule = "dist/services/deviceLifecycleContactWarningPolicy.js";
const sourceModule = "src/shared/contactWarningProtocolCore.ts";
const protocolVectorsFile = "tests/fixtures/protocol-vectors.v1.json";
const contractDoc = "docs/SHARED_CONTACT_WARNING_PROTOCOL_CORE.md";
const packageFile = "package.json";
const verifyScript = "scripts/verify.js";
const ciWorkflow = ".github/workflows/verify.yml";
const deployScript = "scripts/deploy.sh";
const commandName = "check:shared-contact-warning-protocol-core";
const commandLine = "npm run check:shared-contact-warning-protocol-core";
const contractMarker = "shared_contact_warning_protocol_core_phase_1_gate";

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

function stable(value) {
  return JSON.stringify(value, Object.keys(value ?? {}).sort());
}

function assertEqual(actual, expected, message) {
  if (actual !== expected) {
    fail(message, [
      `Expected: ${expected}`,
      `Actual: ${actual}`,
    ]);
  }
}

function assertDeepEqual(actual, expected, message) {
  const actualJson = JSON.stringify(actual);
  const expectedJson = JSON.stringify(expected);
  if (actualJson !== expectedJson) {
    fail(message, [
      `Expected: ${expectedJson}`,
      `Actual: ${actualJson}`,
    ]);
  }
}

function assertIncludes(source, needle, label) {
  if (!source.includes(needle)) {
    fail(`${label} is missing required marker.`, [needle]);
  }
}

function assertNotMatches(source, pattern, label) {
  const match = source.match(pattern);
  if (match) {
    fail(`${label} contains a forbidden marker.`, [match[0]]);
  }
}

const distModulePath = projectPath(distModule);
if (!fs.existsSync(distModulePath)) {
  fail("Shared contact-warning protocol core check requires compiled dist output.", [
    `Missing ${distModule}`,
    "Run npm run build before npm run check:shared-contact-warning-protocol-core.",
  ]);
}

const distPolicyModulePath = projectPath(distPolicyModule);
if (!fs.existsSync(distPolicyModulePath)) {
  fail("Shared contact-warning protocol core check requires compiled backend policy output.", [
    `Missing ${distPolicyModule}`,
    "Run npm run build before npm run check:shared-contact-warning-protocol-core.",
  ]);
}

const sharedCore = await import(pathToFileURL(distModulePath).href);
const backendPolicy = await import(pathToFileURL(distPolicyModulePath).href);
const requiredExports = [
  "SHARED_CONTACT_WARNING_PROTOCOL_CORE_VERSION",
  "normalizeSharedDeviceLifecycleContactWarning",
  "sharedDeviceLifecycleContactWarningUiModel",
  "evaluateSharedDeviceLifecycleApiContactWarningConsumption",
];

for (const exportName of requiredExports) {
  if (!(exportName in sharedCore)) {
    fail("Shared contact-warning protocol core is missing a required export.", [exportName]);
  }
}

assertEqual(
  sharedCore.SHARED_CONTACT_WARNING_PROTOCOL_CORE_VERSION,
  1,
  "Shared contact-warning protocol core version changed unexpectedly.",
);

const vectors = readJson(protocolVectorsFile);
const contactWarning = vectors.deviceLifecycleContactWarning;
assertEqual(contactWarning.version, 1, "Contact-warning protocol vector version changed unexpectedly.");

assertDeepEqual(
  sharedCore.evaluateSharedDeviceLifecycleApiContactWarningConsumption(
    contactWarning.activationSuccessResponse,
  ),
  {
    status: "must_surface",
    api_status: "device_activated",
    warning: contactWarning.activationWarning,
    ui: contactWarning.activationUiModel,
  },
  "Shared contact-warning activation response consumption drifted.",
);

assertDeepEqual(
  sharedCore.evaluateSharedDeviceLifecycleApiContactWarningConsumption(
    contactWarning.revocationSuccessResponse,
  ),
  {
    status: "must_surface",
    api_status: "device_revoked",
    warning: contactWarning.revocationWarning,
    ui: contactWarning.revocationUiModel,
  },
  "Shared contact-warning revocation response consumption drifted.",
);

assertDeepEqual(
  sharedCore.evaluateSharedDeviceLifecycleApiContactWarningConsumption(
    contactWarning.replaySuccessResponse,
  ),
  { status: "no_warning_required", api_status: "replay" },
  "Shared contact-warning replay response consumption drifted.",
);

assertDeepEqual(
  sharedCore.evaluateSharedDeviceLifecycleApiContactWarningConsumption(
    contactWarning.activationMissingWarningResponse,
  ),
  { status: "blocked", reason: "missing_contact_warning" },
  "Shared contact-warning core must block applied success without warning metadata.",
);

assertDeepEqual(
  sharedCore.evaluateSharedDeviceLifecycleApiContactWarningConsumption(
    contactWarning.activationMismatchedWarningResponse,
  ),
  { status: "blocked", reason: "contact_warning_status_mismatch" },
  "Shared contact-warning core must block mismatched warning metadata.",
);

assertDeepEqual(
  sharedCore.evaluateSharedDeviceLifecycleApiContactWarningConsumption({
    ...contactWarning.replaySuccessResponse,
    contact_warning: contactWarning.activationWarning,
  }),
  { status: "blocked", reason: "unexpected_contact_warning" },
  "Shared contact-warning core must block replay responses that carry warning metadata.",
);

for (const [warningKey, uiKey] of [
  ["activationWarning", "activationUiModel"],
  ["revocationWarning", "revocationUiModel"],
  ["lostDeviceWarning", "lostDeviceUiModel"],
  ["accountResetWarning", "accountResetUiModel"],
  ["accountResetRequiredWarning", "accountResetRequiredUiModel"],
]) {
  const warning = sharedCore.normalizeSharedDeviceLifecycleContactWarning(
    contactWarning[warningKey],
  );
  assertDeepEqual(
    warning,
    contactWarning[warningKey],
    `Shared contact-warning parser rejected ${warningKey}.`,
  );
  assertDeepEqual(
    sharedCore.sharedDeviceLifecycleContactWarningUiModel(warning),
    contactWarning[uiKey],
    `Shared contact-warning UI model drifted for ${warningKey}.`,
  );
}

const linkedPolicy = backendPolicy.evaluateDeviceLifecycleContactWarning({
  kind: "device_linked",
  account_id: contactWarning.activationWarning.account_id,
  device_id: contactWarning.activationWarning.device_id,
});
assertDeepEqual(
  sharedCore.normalizeSharedDeviceLifecycleContactWarning(linkedPolicy),
  contactWarning.activationWarning,
  "Shared contact-warning core drifted from backend linked-device policy.",
);

const revokedPolicy = backendPolicy.evaluateDeviceLifecycleContactWarning({
  kind: "device_revoked",
  account_id: contactWarning.revocationWarning.account_id,
  device_id: contactWarning.revocationWarning.device_id,
  revoke_reason: contactWarning.revocationWarning.revoke_reason,
});
assertDeepEqual(
  sharedCore.normalizeSharedDeviceLifecycleContactWarning(revokedPolicy),
  contactWarning.revocationWarning,
  "Shared contact-warning core drifted from backend revoked-device policy.",
);

const lostPolicy = backendPolicy.evaluateDeviceLifecycleContactWarning({
  kind: "device_revoked",
  account_id: contactWarning.lostDeviceWarning.account_id,
  device_id: contactWarning.lostDeviceWarning.device_id,
  revoke_reason: "lost",
});
assertDeepEqual(
  sharedCore.normalizeSharedDeviceLifecycleContactWarning(lostPolicy),
  contactWarning.lostDeviceWarning,
  "Shared contact-warning core drifted from backend lost-device policy.",
);

const resetPolicy = backendPolicy.evaluateDeviceLifecycleContactWarning({
  kind: "account_reset_required",
  account_id: contactWarning.accountResetRequiredWarning.account_id,
  device_id: contactWarning.accountResetRequiredWarning.device_id,
});
assertDeepEqual(
  sharedCore.normalizeSharedDeviceLifecycleContactWarning(resetPolicy),
  contactWarning.accountResetRequiredWarning,
  "Shared contact-warning core drifted from backend reset-required policy.",
);

for (const invalid of [
  null,
  { ...contactWarning.activationWarning, extra: true },
  { ...contactWarning.activationWarning, may_silently_update_trust: true },
  { ...contactWarning.activationWarning, requires_contact_notice: false },
  { ...contactWarning.activationWarning, account_id: "../acct" },
  { ...contactWarning.activationWarning, send_action: "allow_existing_verified_devices" },
  { ...contactWarning.accountResetWarning, device_id: contactWarning.activationWarning.device_id },
  { ...contactWarning.accountResetRequiredWarning, requires_key_rotation_fanout: true },
]) {
  if (sharedCore.normalizeSharedDeviceLifecycleContactWarning(invalid)) {
    fail("Shared contact-warning parser accepted malformed or overbroad metadata.", [
      stable(invalid),
    ]);
  }
}

const sharedSource = `${readText(sourceModule)}\n${readTextIfExists(distModule)}`;
assertNotMatches(
  sharedSource,
  /private[_-]?key|secret|lifecycle[_-]?token|init_data|x-init-data|telegram|fetch|XMLHttpRequest|WebSocket|persistent write|device_lifecycle_auth_tokens/i,
  "Shared contact-warning protocol core source",
);

assertNotMatches(
  sharedSource,
  /createDeviceLifecycleTokenBootstrapRuntimeRouter|issueLifecycleDeviceToken|rotateLifecycleDeviceToken/i,
  "Shared contact-warning protocol core source",
);

const packageJson = readJson(packageFile);
if (packageJson.scripts?.[commandName] !== "node scripts/check-shared-contact-warning-protocol-core.js") {
  fail("package.json does not expose the shared contact-warning protocol core check.", [commandName]);
}

assertIncludes(readText(verifyScript), commandName, "scripts/verify.js");
assertIncludes(readText(ciWorkflow), commandLine, ".github/workflows/verify.yml");
assertIncludes(readText(deployScript), commandLine, "scripts/deploy.sh");
assertIncludes(readText(deployScript), "CHECK_SHARED_CONTACT_WARNING_PROTOCOL_CORE", "scripts/deploy.sh");
assertIncludes(readText(contractDoc), contractMarker, contractDoc);
assertIncludes(readText("docs/INDEX.md"), "SHARED_CONTACT_WARNING_PROTOCOL_CORE.md", "docs/INDEX.md");
assertIncludes(readText("docs/DOCUMENTATION_MAINTENANCE.md"), "SHARED_CONTACT_WARNING_PROTOCOL_CORE.md", "docs/DOCUMENTATION_MAINTENANCE.md");
assertIncludes(readText("docs/SECURITY_ROADMAP.md"), sourceModule, "docs/SECURITY_ROADMAP.md");
assertIncludes(readText("docs/CROSS_PLATFORM_PLAN.md"), sourceModule, "docs/CROSS_PLATFORM_PLAN.md");
assertIncludes(readText("docs/PROTOCOL.md"), sourceModule, "docs/PROTOCOL.md");
assertIncludes(readText("docs/ARCHITECTURE.md"), sourceModule, "docs/ARCHITECTURE.md");
assertIncludes(readText("docs/SECURITY_MODEL.md"), sourceModule, "docs/SECURITY_MODEL.md");
assertIncludes(readText("docs/IMPLEMENTATION_STATUS.md"), sourceModule, "docs/IMPLEMENTATION_STATUS.md");
assertIncludes(readText("README.md"), commandName, "README.md");
assertIncludes(readText("AGENTS.md"), sourceModule, "AGENTS.md");

console.log("Shared contact-warning protocol core check passed.");
