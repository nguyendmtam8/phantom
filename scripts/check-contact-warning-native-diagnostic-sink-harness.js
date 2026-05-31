#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const distTelemetryRedactionHarnessModule =
  "dist/services/deviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarness.js";
const distDiagnosticSinkHarnessModule =
  "dist/services/deviceLifecycleContactWarningNativeDiagnosticSinkHarness.js";
const fixtureFile =
  "tests/fixtures/device-lifecycle-contact-warning-native-diagnostic-sink-harness.v1.json";

const telemetryRedactionHarnessModules = [
  "native/android/contact-warning/contactWarningNativePlatformAdapterTelemetryRedactionHarness.mjs",
  "native/ios/contact-warning/contactWarningNativePlatformAdapterTelemetryRedactionHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativePlatformAdapterTelemetryRedactionHarness.mjs",
];

const diagnosticSinkHarnessModules = [
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkHarness.mjs",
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

for (const distModule of [
  distTelemetryRedactionHarnessModule,
  distDiagnosticSinkHarnessModule,
]) {
  if (!fs.existsSync(projectPath(distModule))) {
    fail("Contact-warning native diagnostic sink harness check requires compiled dist output.", [
      `Missing ${distModule}`,
      "Run npm run build before npm run check:contact-warning-native-diagnostic-sink-harness.",
    ]);
  }
}

const {
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarness,
} = await import(pathToFileURL(projectPath(distTelemetryRedactionHarnessModule)).href);
const {
  createDeviceLifecycleContactWarningNativeDiagnosticSinkFixtureSet,
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkHarness,
} = await import(pathToFileURL(projectPath(distDiagnosticSinkHarnessModule)).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleContactWarningNativeDiagnosticSinkFixtureSet(),
  null,
  2,
)}\n`;

if (fixtureRaw !== expectedFixtureRaw) {
  fail("Contact-warning native diagnostic sink fixture set is not canonical.", [
    `${fixtureFile} must match createDeviceLifecycleContactWarningNativeDiagnosticSinkFixtureSet().`,
  ]);
}

const telemetryRedactionDeclarations = [];
for (const modulePath of telemetryRedactionHarnessModules) {
  telemetryRedactionDeclarations.push(await loadRunner(
    modulePath,
    "runContactWarningNativePlatformAdapterTelemetryRedactionHarness",
    "CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_TELEMETRY_REDACTION_HARNESS",
    "Contact-warning native platform adapter telemetry/redaction harness",
  ));
}

const nativePlatformAdapterTelemetryRedactionEvaluation =
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarness({
    telemetryRedactionHarnesses: telemetryRedactionDeclarations,
    native_platform_adapter_failure_rollback_harness_evaluation: {
      status: "native_contact_warning_platform_adapter_failure_rollback_harness_ready",
      dependency_status: "native_contact_warning_platform_adapter_replay_idempotency_harness_ready",
      issues: [],
    },
  });

assertStatus(
  nativePlatformAdapterTelemetryRedactionEvaluation,
  "native_contact_warning_platform_adapter_telemetry_redaction_harness_ready",
  "Contact-warning native diagnostic sink requires ready telemetry/redaction declarations.",
);

const diagnosticSinkDeclarations = [];
for (const modulePath of diagnosticSinkHarnessModules) {
  diagnosticSinkDeclarations.push(await loadRunner(
    modulePath,
    "runContactWarningNativeDiagnosticSinkHarness",
    "CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_HARNESS",
    "Contact-warning native diagnostic sink harness",
  ));
}

const readyInput = {
  diagnosticSinkHarnesses: diagnosticSinkDeclarations,
  native_platform_adapter_telemetry_redaction_harness_evaluation: nativePlatformAdapterTelemetryRedactionEvaluation,
};

assertStatus(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkHarness(readyInput),
  "native_contact_warning_diagnostic_sink_harness_ready",
  "Contact-warning native diagnostic sink harness is not ready.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkHarness({
    diagnosticSinkHarnesses: diagnosticSinkDeclarations,
  }),
  "native_platform_adapter_telemetry_redaction_harness_missing",
  "Contact-warning native diagnostic sink must require telemetry/redaction readiness.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkHarness({
    ...readyInput,
    diagnosticSinkHarnesses: diagnosticSinkDeclarations.filter((declaration) => declaration.platform !== "desktop"),
  }),
  "platform_missing",
  "Contact-warning native diagnostic sink must reject missing desktop declarations.",
);

const networkEnabled = clone(diagnosticSinkDeclarations);
networkEnabled[0].diagnosticSinkCases[0].transport = "network";

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkHarness({
    ...readyInput,
    diagnosticSinkHarnesses: networkEnabled,
  }),
  "diagnostic_sink_policy_mismatch",
  "Contact-warning native diagnostic sink must reject network telemetry sinks.",
);

const sensitiveFieldAllowed = clone(diagnosticSinkDeclarations);
sensitiveFieldAllowed[1].diagnosticSinkCases[0].allowedFields = [
  ...sensitiveFieldAllowed[1].diagnosticSinkCases[0].allowedFields,
  "account_id",
];

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkHarness({
    ...readyInput,
    diagnosticSinkHarnesses: sensitiveFieldAllowed,
  }),
  "diagnostic_sink_sensitive_field_present",
  "Contact-warning native diagnostic sink must reject sensitive allowed fields.",
);

const guardDisabled = clone(diagnosticSinkDeclarations);
guardDisabled[2].guards.noCrashReportPayload = false;

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkHarness({
    ...readyInput,
    diagnosticSinkHarnesses: guardDisabled,
  }),
  "diagnostic_sink_guard_missing",
  "Contact-warning native diagnostic sink must reject disabled guards.",
);

console.log("Contact-warning native diagnostic sink harness check passed.");
