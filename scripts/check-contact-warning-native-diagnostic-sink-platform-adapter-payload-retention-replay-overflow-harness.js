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
const distRetentionReplayOverflowHarnessModule =
  "dist/services/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.js";
const fixtureFile =
  "tests/fixtures/device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness.v1.json";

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

const retentionReplayOverflowHarnessModules = [
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs",
];

const failureSourceModules = [
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
  ...failureRollbackHarnessModules,
];

const telemetrySourceModules = [
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
  ...telemetryRedactionHarnessModules,
];

const retentionBackpressureSourceModules = [
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
  ...retentionBackpressureHarnessModules,
];

const retentionReplayOverflowSourceModules = [
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs",
  ...retentionReplayOverflowHarnessModules,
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

function retentionBackpressureSourceSnapshot(overrides = {}) {
  return {
    retention_backpressure_sources: retentionBackpressureSourceModules.map(readText).join("\n"),
    current_public_server_source: readText("src/api/server.ts"),
    protocol_document_source: readText("docs/PROTOCOL.md"),
    security_model_source: readText("docs/SECURITY_MODEL.md"),
    verify_script_source: readText("scripts/verify.js"),
    ci_workflow_source: readText(".github/workflows/verify.yml"),
    deploy_script_source: readText("scripts/deploy.sh"),
    ...overrides,
  };
}

function retentionReplayOverflowSourceSnapshot(overrides = {}) {
  return {
    retention_replay_overflow_sources: retentionReplayOverflowSourceModules.map(readText).join("\n"),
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
  distRetentionReplayOverflowHarnessModule,
]) {
  if (!fs.existsSync(projectPath(distModule))) {
    fail("Contact-warning native diagnostic sink platform adapter payload retention replay/overflow check requires compiled dist output.", [
      `Missing ${distModule}`,
      "Run npm run build before npm run check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness.",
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
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness,
} = await import(pathToFileURL(projectPath(distRetentionBackpressureHarnessModule)).href);
const {
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowFixtureSet,
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessReferenceDeclarations,
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness,
} = await import(pathToFileURL(projectPath(distRetentionReplayOverflowHarnessModule)).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowFixtureSet(),
  null,
  2,
)}\n`;

if (fixtureRaw !== expectedFixtureRaw) {
  fail("Contact-warning native diagnostic sink platform adapter payload retention replay/overflow fixture set is not canonical.", [
    `${fixtureFile} must match createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowFixtureSet().`,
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
  "Contact-warning diagnostic sink platform adapter payload retention replay/overflow requires ready failure/rollback declarations.",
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
  "Contact-warning diagnostic sink platform adapter payload retention replay/overflow requires ready telemetry/redaction declarations.",
);

const retentionBackpressureDeclarations = [];
for (const modulePath of retentionBackpressureHarnessModules) {
  retentionBackpressureDeclarations.push(await loadRunner(
    modulePath,
    "runContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness",
    "CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS",
    "Contact-warning native diagnostic sink platform adapter payload retention/backpressure harness",
  ));
}

const retentionBackpressureEvaluation =
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness({
    retentionBackpressureHarnesses: retentionBackpressureDeclarations,
    native_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness_evaluation: telemetryEvaluation,
    sources: retentionBackpressureSourceSnapshot(),
  });

assertStatus(
  retentionBackpressureEvaluation,
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness_ready",
  "Contact-warning diagnostic sink platform adapter payload retention replay/overflow requires ready retention/backpressure declarations.",
);

const replayOverflowDeclarations = [];
for (const modulePath of retentionReplayOverflowHarnessModules) {
  replayOverflowDeclarations.push(await loadRunner(
    modulePath,
    "runContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness",
    "CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS",
    "Contact-warning native diagnostic sink platform adapter payload retention replay/overflow harness",
  ));
}

if (JSON.stringify(replayOverflowDeclarations) !== JSON.stringify(createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessReferenceDeclarations())) {
  fail("Contact-warning native diagnostic sink platform adapter payload retention replay/overflow declarations are not canonical.", [
    "Platform retention replay/overflow modules must match createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessReferenceDeclarations().",
  ]);
}

const readyInput = {
  retentionReplayOverflowHarnesses: replayOverflowDeclarations,
  native_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness_evaluation: retentionBackpressureEvaluation,
  sources: retentionReplayOverflowSourceSnapshot(),
};

assertStatus(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness(readyInput),
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness_ready",
  "Contact-warning native diagnostic sink platform adapter payload retention replay/overflow harness is not ready.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness({
    retentionReplayOverflowHarnesses: replayOverflowDeclarations,
    sources: retentionReplayOverflowSourceSnapshot(),
  }),
  "native_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness_missing",
  "Contact-warning native diagnostic sink platform adapter payload retention replay/overflow must require retention/backpressure readiness.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness({
    ...readyInput,
    retentionReplayOverflowHarnesses: replayOverflowDeclarations.filter((declaration) => declaration.platform !== "ios"),
  }),
  "platform_missing",
  "Contact-warning native diagnostic sink platform adapter payload retention replay/overflow must reject missing iOS declarations.",
);

const signalAmplification = clone(replayOverflowDeclarations);
signalAmplification[1].replayOverflowCases[0].noSignalAmplification = false;

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness({
    ...readyInput,
    retentionReplayOverflowHarnesses: signalAmplification,
  }),
  "overflow_amplification_present",
  "Contact-warning native diagnostic sink platform adapter payload retention replay/overflow must reject signal amplification.",
);

const sourceMarkerLeak = retentionReplayOverflowSourceSnapshot();
sourceMarkerLeak.retention_replay_overflow_sources = `${sourceMarkerLeak.retention_replay_overflow_sources}\nreplayLogFile:`;

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness({
    ...readyInput,
    sources: sourceMarkerLeak,
  }),
  "replay_overflow_source_forbidden_marker",
  "Contact-warning native diagnostic sink platform adapter payload retention replay/overflow must reject replay log source markers.",
);

const publicServerMarker = retentionReplayOverflowSourceSnapshot();
publicServerMarker.current_public_server_source =
  `${publicServerMarker.current_public_server_source}\nnative_contact_warning_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness`;

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness({
    ...readyInput,
    sources: publicServerMarker,
  }),
  "public_server_marker_forbidden",
  "Contact-warning native diagnostic sink platform adapter payload retention replay/overflow must remain unmounted from public server.",
);

console.log("Contact-warning native diagnostic sink platform adapter payload retention replay/overflow harness check passed.");
