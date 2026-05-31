#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const distDiagnosticSinkHarnessModule =
  "dist/services/deviceLifecycleContactWarningNativeDiagnosticSinkHarness.js";
const distPlatformAdapterHarnessModule =
  "dist/services/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarness.js";
const distScenarioHarnessModule =
  "dist/services/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.js";
const fixtureFile =
  "tests/fixtures/device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-scenario-harness.v1.json";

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

const scenarioHarnessModules = [
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
];

const platformAdapterSourceModules = [
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterHarness.mjs",
  ...platformAdapterHarnessModules,
];

const scenarioSourceModules = [
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
  ...scenarioHarnessModules,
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

function platformAdapterSourceSnapshot(overrides = {}) {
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

function scenarioSourceSnapshot(overrides = {}) {
  return {
    scenario_harness_sources: scenarioSourceModules.map(readText).join("\n"),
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
  distScenarioHarnessModule,
]) {
  if (!fs.existsSync(projectPath(distModule))) {
    fail("Contact-warning native diagnostic sink platform adapter scenario harness check requires compiled dist output.", [
      `Missing ${distModule}`,
      "Run npm run build before npm run check:contact-warning-native-diagnostic-sink-platform-adapter-scenario-harness.",
    ]);
  }
}

const {
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkHarness,
} = await import(pathToFileURL(projectPath(distDiagnosticSinkHarnessModule)).href);
const {
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarness,
} = await import(pathToFileURL(projectPath(distPlatformAdapterHarnessModule)).href);
const {
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessFixtureSet,
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness,
} = await import(pathToFileURL(projectPath(distScenarioHarnessModule)).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessFixtureSet(),
  null,
  2,
)}\n`;

if (fixtureRaw !== expectedFixtureRaw) {
  fail("Contact-warning native diagnostic sink platform adapter scenario fixture set is not canonical.", [
    `${fixtureFile} must match createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessFixtureSet().`,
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
  "Contact-warning diagnostic sink platform adapter scenario requires ready diagnostic sink declarations.",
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

const nativePlatformAdapterEvaluation =
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarness({
    platformAdapterHarnesses: platformAdapterDeclarations,
    native_diagnostic_sink_harness_evaluation: nativeDiagnosticSinkEvaluation,
    sources: platformAdapterSourceSnapshot(),
  });

assertStatus(
  nativePlatformAdapterEvaluation,
  "native_contact_warning_diagnostic_sink_platform_adapter_harness_ready",
  "Contact-warning diagnostic sink platform adapter scenario requires ready platform adapter declarations.",
);

const scenarioDeclarations = [];
for (const modulePath of scenarioHarnessModules) {
  scenarioDeclarations.push(await loadRunner(
    modulePath,
    "runContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness",
    "CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS",
    "Contact-warning native diagnostic sink platform adapter scenario harness",
  ));
}

const readyInput = {
  scenarioHarnesses: scenarioDeclarations,
  native_diagnostic_sink_platform_adapter_harness_evaluation: nativePlatformAdapterEvaluation,
  sources: scenarioSourceSnapshot(),
};

assertStatus(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness(readyInput),
  "native_contact_warning_diagnostic_sink_platform_adapter_scenario_harness_ready",
  "Contact-warning native diagnostic sink platform adapter scenario harness is not ready.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness({
    scenarioHarnesses: scenarioDeclarations,
    sources: scenarioSourceSnapshot(),
  }),
  "native_diagnostic_sink_platform_adapter_harness_missing",
  "Contact-warning native diagnostic sink platform adapter scenario must require platform adapter readiness.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness({
    ...readyInput,
    scenarioHarnesses: scenarioDeclarations.filter((declaration) => declaration.platform !== "ios"),
  }),
  "platform_missing",
  "Contact-warning native diagnostic sink platform adapter scenario must reject missing iOS declarations.",
);

const telemetryEnabled = clone(scenarioDeclarations);
telemetryEnabled[0].scenarioTrace[0].networkTelemetry = "allowed";

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness({
    ...readyInput,
    scenarioHarnesses: telemetryEnabled,
  }),
  "scenario_trace_policy_mismatch",
  "Contact-warning native diagnostic sink platform adapter scenario must reject network telemetry.",
);

const sensitiveFieldAllowed = clone(scenarioDeclarations);
sensitiveFieldAllowed[1].scenarioTrace[0].allowedFields = [
  ...sensitiveFieldAllowed[1].scenarioTrace[0].allowedFields,
  "account_id",
];

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness({
    ...readyInput,
    scenarioHarnesses: sensitiveFieldAllowed,
  }),
  "scenario_trace_sensitive_field_present",
  "Contact-warning native diagnostic sink platform adapter scenario must reject sensitive allowed fields.",
);

const forbiddenSourceMarker = scenarioSourceSnapshot();
forbiddenSourceMarker.scenario_harness_sources = `${forbiddenSourceMarker.scenario_harness_sources}\nCrashlytics.`;

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness({
    ...readyInput,
    sources: forbiddenSourceMarker,
  }),
  "scenario_source_forbidden_marker",
  "Contact-warning native diagnostic sink platform adapter scenario must reject crash-report source markers.",
);

const publicServerMarker = scenarioSourceSnapshot();
publicServerMarker.current_public_server_source =
  `${publicServerMarker.current_public_server_source}\nnative_contact_warning_diagnostic_sink_platform_adapter_scenario_harness`;

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness({
    ...readyInput,
    sources: publicServerMarker,
  }),
  "public_server_marker_forbidden",
  "Contact-warning native diagnostic sink platform adapter scenario must remain unmounted from public server.",
);

console.log("Contact-warning native diagnostic sink platform adapter scenario harness check passed.");
