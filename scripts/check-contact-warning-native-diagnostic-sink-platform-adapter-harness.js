#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const distDiagnosticSinkHarnessModule =
  "dist/services/deviceLifecycleContactWarningNativeDiagnosticSinkHarness.js";
const distPlatformAdapterHarnessModule =
  "dist/services/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarness.js";
const fixtureFile =
  "tests/fixtures/device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-harness.v1.json";

const diagnosticSinkHarnessModules = [
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkHarness.mjs",
];

const platformAdapterHarnessModules = [
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterHarness.mjs",
];

const platformAdapterSourceModules = [
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterHarness.mjs",
  ...platformAdapterHarnessModules,
];

function projectPath(relativePath) {
  return path.join(root, relativePath);
}

function readText(relativePath) {
  return fs.readFileSync(projectPath(relativePath), "utf8");
}

function fail(message, details = []) {
  console.error(message);
  for (const detail of details) {
    console.error(`- ${detail}`);
  }
  process.exit(1);
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function issueStatuses(evaluation) {
  return evaluation.issues.map((issue) => issue.status);
}

function formatIssues(evaluation) {
  return evaluation.issues.map((issue) => {
    const scope = [
      issue.component,
      issue.platform,
      issue.action,
      issue.scenario,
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

async function loadRunner(relativePath, runnerName, exportName, label) {
  const modulePath = projectPath(relativePath);
  if (!fs.existsSync(modulePath)) {
    fail(`${label} module is missing.`, [relativePath]);
  }
  const module = await import(pathToFileURL(modulePath).href);
  if (typeof module[runnerName] !== "function") {
    fail(`${label} module must export ${runnerName}().`, [relativePath]);
  }
  const declaration = module[runnerName]();
  if (exportName && declaration !== module[exportName]) {
    fail(`${label} runner must return ${exportName}.`, [relativePath]);
  }
  return declaration;
}

function sourceSnapshot(overrides = {}) {
  return {
    platform_adapter_sources: platformAdapterSourceModules.map(readText).join("\n"),
    current_public_server_source: readText("src/api/server.ts"),
    protocol_document_source: readText("docs/PROTOCOL.md"),
    security_model_source: readText("docs/SECURITY_MODEL.md"),
    verify_script_source: readText("scripts/verify.js"),
    ci_workflow_source: readText(".github/workflows/verify.yml"),
    deploy_script_source: readText("scripts/deploy.sh"),
    ...overrides,
  };
}

for (const distModule of [
  distDiagnosticSinkHarnessModule,
  distPlatformAdapterHarnessModule,
]) {
  if (!fs.existsSync(projectPath(distModule))) {
    fail("Contact-warning native diagnostic sink platform adapter harness check requires compiled dist output.", [
      `Missing ${distModule}`,
      "Run npm run build before npm run check:contact-warning-native-diagnostic-sink-platform-adapter-harness.",
    ]);
  }
}

const {
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkHarness,
} = await import(pathToFileURL(projectPath(distDiagnosticSinkHarnessModule)).href);
const {
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessFixtureSet,
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarness,
} = await import(pathToFileURL(projectPath(distPlatformAdapterHarnessModule)).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessFixtureSet(),
  null,
  2,
)}\n`;

if (fixtureRaw !== expectedFixtureRaw) {
  fail("Contact-warning native diagnostic sink platform adapter fixture set is not canonical.", [
    `${fixtureFile} must match createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessFixtureSet().`,
  ]);
}

const diagnosticSinkDeclarations = [];
for (const modulePath of diagnosticSinkHarnessModules) {
  diagnosticSinkDeclarations.push(await loadRunner(
    modulePath,
    "runContactWarningNativeDiagnosticSinkHarness",
    "CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_HARNESS",
    "Contact-warning native diagnostic sink harness",
  ));
}

const nativeDiagnosticSinkEvaluation =
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkHarness({
    diagnosticSinkHarnesses: diagnosticSinkDeclarations,
    native_platform_adapter_telemetry_redaction_harness_evaluation: {
      status: "native_contact_warning_platform_adapter_telemetry_redaction_harness_ready",
      dependency_status: "native_contact_warning_platform_adapter_failure_rollback_harness_ready",
      issues: [],
    },
  });

assertStatus(
  nativeDiagnosticSinkEvaluation,
  "native_contact_warning_diagnostic_sink_harness_ready",
  "Contact-warning native diagnostic sink platform adapter requires ready diagnostic sink declarations.",
);

const platformAdapterDeclarations = [];
for (const modulePath of platformAdapterHarnessModules) {
  platformAdapterDeclarations.push(await loadRunner(
    modulePath,
    "runContactWarningNativeDiagnosticSinkPlatformAdapterHarness",
    "CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS",
    "Contact-warning native diagnostic sink platform adapter harness",
  ));
}

const readyInput = {
  platformAdapterHarnesses: platformAdapterDeclarations,
  native_diagnostic_sink_harness_evaluation: nativeDiagnosticSinkEvaluation,
  sources: sourceSnapshot(),
};

assertStatus(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarness(readyInput),
  "native_contact_warning_diagnostic_sink_platform_adapter_harness_ready",
  "Contact-warning native diagnostic sink platform adapter harness is not ready.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarness({
    platformAdapterHarnesses: platformAdapterDeclarations,
    sources: sourceSnapshot(),
  }),
  "native_diagnostic_sink_harness_missing",
  "Contact-warning native diagnostic sink platform adapter must require diagnostic sink readiness.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarness({
    ...readyInput,
    platformAdapterHarnesses: platformAdapterDeclarations.filter((declaration) => declaration.platform !== "desktop"),
  }),
  "platform_missing",
  "Contact-warning native diagnostic sink platform adapter must reject missing desktop declarations.",
);

const networkEnabled = clone(platformAdapterDeclarations);
networkEnabled[0].adapterCases[0].networkTelemetry = "allowed";

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarness({
    ...readyInput,
    platformAdapterHarnesses: networkEnabled,
  }),
  "platform_adapter_policy_mismatch",
  "Contact-warning native diagnostic sink platform adapter must reject network telemetry adapters.",
);

const sensitiveFieldAllowed = clone(platformAdapterDeclarations);
sensitiveFieldAllowed[1].adapterCases[0].allowedFields = [
  ...sensitiveFieldAllowed[1].adapterCases[0].allowedFields,
  "account_id",
];

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarness({
    ...readyInput,
    platformAdapterHarnesses: sensitiveFieldAllowed,
  }),
  "platform_adapter_sensitive_field_present",
  "Contact-warning native diagnostic sink platform adapter must reject sensitive allowed fields.",
);

const forbiddenSourceMarker = sourceSnapshot();
forbiddenSourceMarker.platform_adapter_sources = `${forbiddenSourceMarker.platform_adapter_sources}\nconsole.error(`;

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarness({
    ...readyInput,
    sources: forbiddenSourceMarker,
  }),
  "platform_adapter_source_forbidden_marker",
  "Contact-warning native diagnostic sink platform adapter must reject debug export source markers.",
);

const publicServerMarker = sourceSnapshot();
publicServerMarker.current_public_server_source =
  `${publicServerMarker.current_public_server_source}\nnative_contact_warning_diagnostic_sink_platform_adapter_harness`;

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarness({
    ...readyInput,
    sources: publicServerMarker,
  }),
  "public_server_marker_forbidden",
  "Contact-warning native diagnostic sink platform adapter must remain unmounted from public server.",
);

console.log("Contact-warning native diagnostic sink platform adapter harness check passed.");
