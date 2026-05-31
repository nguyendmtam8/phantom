#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const distFailureRollbackHarnessModule =
  "dist/services/deviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarness.js";
const distTelemetryRedactionHarnessModule =
  "dist/services/deviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarness.js";
const telemetryFixtureFile =
  "tests/fixtures/device-lifecycle-contact-warning-native-platform-adapter-telemetry-redaction-harness.v1.json";

const platformAdapterFailureRollbackHarnessModules = [
  "native/android/contact-warning/contactWarningNativePlatformAdapterFailureRollbackHarness.mjs",
  "native/ios/contact-warning/contactWarningNativePlatformAdapterFailureRollbackHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativePlatformAdapterFailureRollbackHarness.mjs",
];

const platformAdapterTelemetryRedactionHarnessModules = [
  "native/android/contact-warning/contactWarningNativePlatformAdapterTelemetryRedactionHarness.mjs",
  "native/ios/contact-warning/contactWarningNativePlatformAdapterTelemetryRedactionHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativePlatformAdapterTelemetryRedactionHarness.mjs",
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
  distFailureRollbackHarnessModule,
  distTelemetryRedactionHarnessModule,
]) {
  if (!fs.existsSync(projectPath(distModule))) {
    fail("Contact-warning native platform adapter telemetry/redaction harness check requires compiled dist output.", [
      `Missing ${distModule}`,
      "Run npm run build before npm run check:contact-warning-native-platform-adapter-telemetry-redaction-harness.",
    ]);
  }
}

const {
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarness,
} = await import(pathToFileURL(projectPath(distFailureRollbackHarnessModule)).href);
const {
  createDeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionFixtureSet,
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarness,
} = await import(pathToFileURL(projectPath(distTelemetryRedactionHarnessModule)).href);

const telemetryFixtureRaw = readText(telemetryFixtureFile);
const expectedTelemetryFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionFixtureSet(),
  null,
  2,
)}\n`;

if (telemetryFixtureRaw !== expectedTelemetryFixtureRaw) {
  fail("Contact-warning native platform adapter telemetry/redaction fixture set is not canonical.", [
    `${telemetryFixtureFile} must match createDeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionFixtureSet().`,
  ]);
}

const failureRollbackDeclarations = [];
for (const modulePath of platformAdapterFailureRollbackHarnessModules) {
  failureRollbackDeclarations.push(await loadRunner(
    modulePath,
    "runContactWarningNativePlatformAdapterFailureRollbackHarness",
    "CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FAILURE_ROLLBACK_HARNESS",
    "Contact-warning native platform adapter failure/rollback harness",
  ));
}

const nativePlatformAdapterFailureRollbackEvaluation =
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarness({
    failureRollbackHarnesses: failureRollbackDeclarations,
    native_platform_adapter_replay_idempotency_harness_evaluation: {
      status: "native_contact_warning_platform_adapter_replay_idempotency_harness_ready",
      dependency_status: "native_contact_warning_platform_adapter_payload_fixtures_ready",
      issues: [],
    },
  });

assertStatus(
  nativePlatformAdapterFailureRollbackEvaluation,
  "native_contact_warning_platform_adapter_failure_rollback_harness_ready",
  "Contact-warning native platform adapter telemetry/redaction harness requires ready failure/rollback declarations.",
);

const telemetryRedactionDeclarations = [];
for (const modulePath of platformAdapterTelemetryRedactionHarnessModules) {
  telemetryRedactionDeclarations.push(await loadRunner(
    modulePath,
    "runContactWarningNativePlatformAdapterTelemetryRedactionHarness",
    "CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_TELEMETRY_REDACTION_HARNESS",
    "Contact-warning native platform adapter telemetry/redaction harness",
  ));
}

const readyInput = {
  telemetryRedactionHarnesses: telemetryRedactionDeclarations,
  native_platform_adapter_failure_rollback_harness_evaluation: nativePlatformAdapterFailureRollbackEvaluation,
};

assertStatus(
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarness(readyInput),
  "native_contact_warning_platform_adapter_telemetry_redaction_harness_ready",
  "Contact-warning native platform adapter telemetry/redaction harness is not ready.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarness({
    telemetryRedactionHarnesses: telemetryRedactionDeclarations,
  }),
  "native_platform_adapter_failure_rollback_harness_missing",
  "Contact-warning native platform adapter telemetry/redaction harness must require failure/rollback readiness.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarness({
    ...readyInput,
    telemetryRedactionHarnesses: telemetryRedactionDeclarations.filter((declaration) => declaration.platform !== "desktop"),
  }),
  "platform_missing",
  "Contact-warning native platform adapter telemetry/redaction harness must reject missing desktop declarations.",
);

const sensitiveFieldAllowed = clone(telemetryRedactionDeclarations);
sensitiveFieldAllowed[0].telemetryCases[0].safeFields = [
  ...sensitiveFieldAllowed[0].telemetryCases[0].safeFields,
  "account_id",
];

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarness({
    ...readyInput,
    telemetryRedactionHarnesses: sensitiveFieldAllowed,
  }),
  "telemetry_sensitive_field_present",
  "Contact-warning native platform adapter telemetry/redaction harness must reject sensitive safe fields.",
);

const privateKeyMissing = clone(telemetryRedactionDeclarations);
privateKeyMissing[1].telemetryCases[0].noPrivateKeyMaterial = false;
privateKeyMissing[1].telemetryCases[0].redactedFields =
  privateKeyMissing[1].telemetryCases[0].redactedFields.filter((field) => field !== "private_key");

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarness({
    ...readyInput,
    telemetryRedactionHarnesses: privateKeyMissing,
  }),
  "telemetry_redaction_missing",
  "Contact-warning native platform adapter telemetry/redaction harness must reject missing private-key redaction.",
);

const exportEnabled = clone(telemetryRedactionDeclarations);
exportEnabled[2].telemetryCases[0].noExport = false;
exportEnabled[2].telemetryCases[0].noFailurePayloadExport = false;

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarness({
    ...readyInput,
    telemetryRedactionHarnesses: exportEnabled,
  }),
  "telemetry_export_present",
  "Contact-warning native platform adapter telemetry/redaction harness must reject telemetry export paths.",
);

const guardDisabled = clone(telemetryRedactionDeclarations);
guardDisabled[0].guards.noBackgroundUpload = false;

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarness({
    ...readyInput,
    telemetryRedactionHarnesses: guardDisabled,
  }),
  "telemetry_redaction_guard_missing",
  "Contact-warning native platform adapter telemetry/redaction harness must reject disabled guards.",
);

console.log("Contact-warning native platform adapter telemetry/redaction harness check passed.");
