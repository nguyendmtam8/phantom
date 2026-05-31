#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const distFailureRollbackHarnessModule =
  "dist/services/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.js";
const distTelemetryRedactionHarnessModule =
  "dist/services/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.js";
const distRetentionBackpressureHarnessModule =
  "dist/services/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.js";
const fixtureFile =
  "tests/fixtures/device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness.v1.json";

const failureRollbackHarnessModules = [
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
];

const telemetryRedactionHarnessModules = [
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
];

const retentionBackpressureHarnessModules = [
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
];

const failureSourceModules = [
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
  ...failureRollbackHarnessModules,
];

const telemetrySourceModules = [
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
  ...telemetryRedactionHarnessModules,
];

const retentionSourceModules = [
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
  ...retentionBackpressureHarnessModules,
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

function failureSourceSnapshot(overrides = {}) {
  return {
    failure_rollback_sources: failureSourceModules.map(readText).join("\n"),
    current_public_server_source: readText("src/api/server.ts"),
    protocol_document_source: readText("docs/PROTOCOL.md"),
    security_model_source: readText("docs/SECURITY_MODEL.md"),
    verify_script_source: readText("scripts/verify.js"),
    ci_workflow_source: readText(".github/workflows/verify.yml"),
    deploy_script_source: readText("scripts/deploy.sh"),
    ...overrides,
  };
}

function telemetrySourceSnapshot(overrides = {}) {
  return {
    telemetry_redaction_sources: telemetrySourceModules.map(readText).join("\n"),
    current_public_server_source: readText("src/api/server.ts"),
    protocol_document_source: readText("docs/PROTOCOL.md"),
    security_model_source: readText("docs/SECURITY_MODEL.md"),
    verify_script_source: readText("scripts/verify.js"),
    ci_workflow_source: readText(".github/workflows/verify.yml"),
    deploy_script_source: readText("scripts/deploy.sh"),
    ...overrides,
  };
}

function retentionSourceSnapshot(overrides = {}) {
  return {
    retention_backpressure_sources: retentionSourceModules.map(readText).join("\n"),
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
  distFailureRollbackHarnessModule,
  distTelemetryRedactionHarnessModule,
  distRetentionBackpressureHarnessModule,
]) {
  if (!fs.existsSync(projectPath(distModule))) {
    fail("Contact-warning native diagnostic sink platform adapter payload retention/backpressure check requires compiled dist output.", [
      `Missing ${distModule}`,
      "Run npm run build before npm run check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness.",
    ]);
  }
}

const {
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness,
} = await import(pathToFileURL(projectPath(distFailureRollbackHarnessModule)).href);
const {
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness,
} = await import(pathToFileURL(projectPath(distTelemetryRedactionHarnessModule)).href);
const {
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureFixtureSet,
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessReferenceDeclarations,
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness,
} = await import(pathToFileURL(projectPath(distRetentionBackpressureHarnessModule)).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureFixtureSet(),
  null,
  2,
)}\n`;

if (fixtureRaw !== expectedFixtureRaw) {
  fail("Contact-warning native diagnostic sink platform adapter payload retention/backpressure fixture set is not canonical.", [
    `${fixtureFile} must match createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureFixtureSet().`,
  ]);
}

const failureRollbackDeclarations = [];
for (const modulePath of failureRollbackHarnessModules) {
  failureRollbackDeclarations.push(await loadRunner(
    modulePath,
    "runContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness",
    "CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FAILURE_ROLLBACK_HARNESS",
    "Contact-warning native diagnostic sink platform adapter payload failure/rollback harness",
  ));
}

const failureRollbackEvaluation =
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness({
    failureRollbackHarnesses: failureRollbackDeclarations,
    native_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness_evaluation: {
      status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness_ready",
      dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_fixtures_ready",
      issues: [],
    },
    sources: failureSourceSnapshot(),
  });

assertStatus(
  failureRollbackEvaluation,
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_failure_rollback_harness_ready",
  "Contact-warning diagnostic sink platform adapter payload retention/backpressure requires ready failure/rollback declarations.",
);

const telemetryDeclarations = [];
for (const modulePath of telemetryRedactionHarnessModules) {
  telemetryDeclarations.push(await loadRunner(
    modulePath,
    "runContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness",
    "CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS",
    "Contact-warning native diagnostic sink platform adapter payload telemetry/redaction harness",
  ));
}

const telemetryEvaluation =
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness({
    telemetryRedactionHarnesses: telemetryDeclarations,
    native_diagnostic_sink_platform_adapter_payload_failure_rollback_harness_evaluation: failureRollbackEvaluation,
    sources: telemetrySourceSnapshot(),
  });

assertStatus(
  telemetryEvaluation,
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness_ready",
  "Contact-warning diagnostic sink platform adapter payload retention/backpressure requires ready telemetry/redaction declarations.",
);

const retentionDeclarations = [];
for (const modulePath of retentionBackpressureHarnessModules) {
  retentionDeclarations.push(await loadRunner(
    modulePath,
    "runContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness",
    "CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS",
    "Contact-warning native diagnostic sink platform adapter payload retention/backpressure harness",
  ));
}

if (JSON.stringify(retentionDeclarations) !== JSON.stringify(createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessReferenceDeclarations())) {
  fail("Contact-warning native diagnostic sink platform adapter payload retention/backpressure declarations are not canonical.", [
    "Platform retention/backpressure modules must match createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessReferenceDeclarations().",
  ]);
}

const readyInput = {
  retentionBackpressureHarnesses: retentionDeclarations,
  native_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness_evaluation: telemetryEvaluation,
  sources: retentionSourceSnapshot(),
};

assertStatus(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness(readyInput),
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness_ready",
  "Contact-warning native diagnostic sink platform adapter payload retention/backpressure harness is not ready.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness({
    retentionBackpressureHarnesses: retentionDeclarations,
    sources: retentionSourceSnapshot(),
  }),
  "native_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness_missing",
  "Contact-warning native diagnostic sink platform adapter payload retention/backpressure must require telemetry/redaction readiness.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness({
    ...readyInput,
    retentionBackpressureHarnesses: retentionDeclarations.filter((declaration) => declaration.platform !== "ios"),
  }),
  "platform_missing",
  "Contact-warning native diagnostic sink platform adapter payload retention/backpressure must reject missing iOS declarations.",
);

const persistentRetention = clone(retentionDeclarations);
persistentRetention[2].retentionCases[0].noPersistentStorageWrites = false;

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness({
    ...readyInput,
    retentionBackpressureHarnesses: persistentRetention,
  }),
  "retention_persistence_present",
  "Contact-warning native diagnostic sink platform adapter payload retention/backpressure must reject persistent writes.",
);

const sourceMarkerLeak = retentionSourceSnapshot();
sourceMarkerLeak.retention_backpressure_sources = `${sourceMarkerLeak.retention_backpressure_sources}\nlocalStorage`;

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness({
    ...readyInput,
    sources: sourceMarkerLeak,
  }),
  "retention_source_forbidden_marker",
  "Contact-warning native diagnostic sink platform adapter payload retention/backpressure must reject persistent storage source markers.",
);

const publicServerMarker = retentionSourceSnapshot();
publicServerMarker.current_public_server_source =
  `${publicServerMarker.current_public_server_source}\nnative_contact_warning_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness`;

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness({
    ...readyInput,
    sources: publicServerMarker,
  }),
  "public_server_marker_forbidden",
  "Contact-warning native diagnostic sink platform adapter payload retention/backpressure must remain unmounted from public server.",
);

console.log("Contact-warning native diagnostic sink platform adapter payload retention/backpressure harness check passed.");
