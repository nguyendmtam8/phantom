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
const distPayloadFixturesModule =
  "dist/services/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.js";
const distReplayHarnessModule =
  "dist/services/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.js";
const distFailureRollbackHarnessModule =
  "dist/services/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.js";
const fixtureFile =
  "tests/fixtures/device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness.v1.json";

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

const payloadFixtureModules = [
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
];

const replayHarnessModules = [
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
];

const failureRollbackHarnessModules = [
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
];

const platformAdapterSourceModules = [
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterHarness.mjs",
  ...platformAdapterHarnessModules,
];

const scenarioSourceModules = [
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
  ...scenarioHarnessModules,
];

const payloadSourceModules = [
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
  ...payloadFixtureModules,
];

const replaySourceModules = [
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
  ...replayHarnessModules,
];

const failureSourceModules = [
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
  ...failureRollbackHarnessModules,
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

function payloadSourceSnapshot(overrides = {}) {
  return {
    payload_fixture_sources: payloadSourceModules.map(readText).join("\n"),
    current_public_server_source: readText("src/api/server.ts"),
    protocol_document_source: readText("docs/PROTOCOL.md"),
    security_model_source: readText("docs/SECURITY_MODEL.md"),
    verify_script_source: readText("scripts/verify.js"),
    ci_workflow_source: readText(".github/workflows/verify.yml"),
    deploy_script_source: readText("scripts/deploy.sh"),
    ...overrides,
  };
}

function replaySourceSnapshot(overrides = {}) {
  return {
    replay_harness_sources: replaySourceModules.map(readText).join("\n"),
    current_public_server_source: readText("src/api/server.ts"),
    protocol_document_source: readText("docs/PROTOCOL.md"),
    security_model_source: readText("docs/SECURITY_MODEL.md"),
    verify_script_source: readText("scripts/verify.js"),
    ci_workflow_source: readText(".github/workflows/verify.yml"),
    deploy_script_source: readText("scripts/deploy.sh"),
    ...overrides,
  };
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

for (const distModule of [
  distDiagnosticSinkHarnessModule,
  distPlatformAdapterHarnessModule,
  distScenarioHarnessModule,
  distPayloadFixturesModule,
  distReplayHarnessModule,
  distFailureRollbackHarnessModule,
]) {
  if (!fs.existsSync(projectPath(distModule))) {
    fail("Contact-warning native diagnostic sink platform adapter payload failure/rollback check requires compiled dist output.", [
      `Missing ${distModule}`,
      "Run npm run build before npm run check:contact-warning-native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness.",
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
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness,
} = await import(pathToFileURL(projectPath(distScenarioHarnessModule)).href);
const {
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures,
} = await import(pathToFileURL(projectPath(distPayloadFixturesModule)).href);
const {
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness,
} = await import(pathToFileURL(projectPath(distReplayHarnessModule)).href);
const {
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackFixtureSet,
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness,
} = await import(pathToFileURL(projectPath(distFailureRollbackHarnessModule)).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackFixtureSet(),
  null,
  2,
)}\n`;

if (fixtureRaw !== expectedFixtureRaw) {
  fail("Contact-warning native diagnostic sink platform adapter payload failure/rollback fixture set is not canonical.", [
    `${fixtureFile} must match createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackFixtureSet().`,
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
  "Contact-warning diagnostic sink platform adapter payload failure/rollback requires ready diagnostic sink declarations.",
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
  "Contact-warning diagnostic sink platform adapter payload failure/rollback requires ready platform adapter declarations.",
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

const nativeScenarioEvaluation =
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness({
    scenarioHarnesses: scenarioDeclarations,
    native_diagnostic_sink_platform_adapter_harness_evaluation: nativePlatformAdapterEvaluation,
    sources: scenarioSourceSnapshot(),
  });

assertStatus(
  nativeScenarioEvaluation,
  "native_contact_warning_diagnostic_sink_platform_adapter_scenario_harness_ready",
  "Contact-warning diagnostic sink platform adapter payload failure/rollback requires ready scenario declarations.",
);

const payloadDeclarations = [];
for (const modulePath of payloadFixtureModules) {
  payloadDeclarations.push(await loadRunner(
    modulePath,
    "runContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures",
    "CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES",
    "Contact-warning native diagnostic sink platform adapter payload fixtures",
  ));
}

const payloadEvaluation =
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures({
    payloadFixtures: payloadDeclarations,
    native_diagnostic_sink_platform_adapter_scenario_harness_evaluation: nativeScenarioEvaluation,
    sources: payloadSourceSnapshot(),
  });

assertStatus(
  payloadEvaluation,
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_fixtures_ready",
  "Contact-warning diagnostic sink platform adapter payload failure/rollback requires ready payload fixtures.",
);

const replayDeclarations = [];
for (const modulePath of replayHarnessModules) {
  replayDeclarations.push(await loadRunner(
    modulePath,
    "runContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness",
    "CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS",
    "Contact-warning native diagnostic sink platform adapter payload replay/idempotency harness",
  ));
}

const replayEvaluation =
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness({
    replayHarnesses: replayDeclarations,
    native_diagnostic_sink_platform_adapter_payload_fixtures_evaluation: payloadEvaluation,
    sources: replaySourceSnapshot(),
  });

assertStatus(
  replayEvaluation,
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness_ready",
  "Contact-warning diagnostic sink platform adapter payload failure/rollback requires ready replay/idempotency harness.",
);

const failureDeclarations = [];
for (const modulePath of failureRollbackHarnessModules) {
  failureDeclarations.push(await loadRunner(
    modulePath,
    "runContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness",
    "CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FAILURE_ROLLBACK_HARNESS",
    "Contact-warning native diagnostic sink platform adapter payload failure/rollback harness",
  ));
}

const readyInput = {
  failureRollbackHarnesses: failureDeclarations,
  native_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness_evaluation: replayEvaluation,
  sources: failureSourceSnapshot(),
};

assertStatus(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness(readyInput),
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_failure_rollback_harness_ready",
  "Contact-warning native diagnostic sink platform adapter payload failure/rollback harness is not ready.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness({
    failureRollbackHarnesses: failureDeclarations,
    sources: failureSourceSnapshot(),
  }),
  "native_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness_missing",
  "Contact-warning native diagnostic sink platform adapter payload failure/rollback must require replay/idempotency readiness.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness({
    ...readyInput,
    failureRollbackHarnesses: failureDeclarations.filter((declaration) => declaration.platform !== "ios"),
  }),
  "platform_missing",
  "Contact-warning native diagnostic sink platform adapter payload failure/rollback must reject missing iOS declarations.",
);

const exportLeak = clone(failureDeclarations);
exportLeak[0].failureCases[0].noExportOnFailure = false;

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness({
    ...readyInput,
    failureRollbackHarnesses: exportLeak,
  }),
  "failure_export_present",
  "Contact-warning native diagnostic sink platform adapter payload failure/rollback must reject export on failure.",
);

const identifierLeak = clone(failureDeclarations);
identifierLeak[1].failureCases[0].noIdentifierFieldsOnFailure = false;

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness({
    ...readyInput,
    failureRollbackHarnesses: identifierLeak,
  }),
  "failure_identifier_present",
  "Contact-warning native diagnostic sink platform adapter payload failure/rollback must reject identifier failure paths.",
);

const sourceMarkerLeak = failureSourceSnapshot();
sourceMarkerLeak.failure_rollback_sources = `${sourceMarkerLeak.failure_rollback_sources}\nosTelemetryHandle:`;

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness({
    ...readyInput,
    sources: sourceMarkerLeak,
  }),
  "failure_source_forbidden_marker",
  "Contact-warning native diagnostic sink platform adapter payload failure/rollback must reject OS handle source markers.",
);

const publicServerMarker = failureSourceSnapshot();
publicServerMarker.current_public_server_source =
  `${publicServerMarker.current_public_server_source}\nnative_contact_warning_diagnostic_sink_platform_adapter_payload_failure_rollback_harness`;

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness({
    ...readyInput,
    sources: publicServerMarker,
  }),
  "public_server_marker_forbidden",
  "Contact-warning native diagnostic sink platform adapter payload failure/rollback must remain unmounted from public server.",
);

console.log("Contact-warning native diagnostic sink platform adapter payload failure/rollback harness check passed.");
