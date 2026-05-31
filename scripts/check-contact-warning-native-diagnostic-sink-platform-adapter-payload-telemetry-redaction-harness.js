#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const distFailureRollbackHarnessModule =
  "dist/services/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.js";
const distTelemetryRedactionHarnessModule =
  "dist/services/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.js";
const fixtureFile =
  "tests/fixtures/device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness.v1.json";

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

const failureSourceModules = [
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
  ...failureRollbackHarnessModules,
];

const telemetrySourceModules = [
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
  ...telemetryRedactionHarnessModules,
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

for (const distModule of [
  distFailureRollbackHarnessModule,
  distTelemetryRedactionHarnessModule,
]) {
  if (!fs.existsSync(projectPath(distModule))) {
    fail("Contact-warning native diagnostic sink platform adapter payload telemetry/redaction check requires compiled dist output.", [
      `Missing ${distModule}`,
      "Run npm run build before npm run check:contact-warning-native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness.",
    ]);
  }
}

const {
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness,
} = await import(pathToFileURL(projectPath(distFailureRollbackHarnessModule)).href);
const {
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionFixtureSet,
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessReferenceDeclarations,
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness,
} = await import(pathToFileURL(projectPath(distTelemetryRedactionHarnessModule)).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionFixtureSet(),
  null,
  2,
)}\n`;

if (fixtureRaw !== expectedFixtureRaw) {
  fail("Contact-warning native diagnostic sink platform adapter payload telemetry/redaction fixture set is not canonical.", [
    `${fixtureFile} must match createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionFixtureSet().`,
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
  "Contact-warning diagnostic sink platform adapter payload telemetry/redaction requires ready failure/rollback declarations.",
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

if (JSON.stringify(telemetryDeclarations) !== JSON.stringify(createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessReferenceDeclarations())) {
  fail("Contact-warning native diagnostic sink platform adapter payload telemetry/redaction declarations are not canonical.", [
    "Platform telemetry/redaction modules must match createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessReferenceDeclarations().",
  ]);
}

const readyInput = {
  telemetryRedactionHarnesses: telemetryDeclarations,
  native_diagnostic_sink_platform_adapter_payload_failure_rollback_harness_evaluation: failureRollbackEvaluation,
  sources: telemetrySourceSnapshot(),
};

assertStatus(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness(readyInput),
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness_ready",
  "Contact-warning native diagnostic sink platform adapter payload telemetry/redaction harness is not ready.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness({
    telemetryRedactionHarnesses: telemetryDeclarations,
    sources: telemetrySourceSnapshot(),
  }),
  "native_diagnostic_sink_platform_adapter_payload_failure_rollback_harness_missing",
  "Contact-warning native diagnostic sink platform adapter payload telemetry/redaction must require failure/rollback readiness.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness({
    ...readyInput,
    telemetryRedactionHarnesses: telemetryDeclarations.filter((declaration) => declaration.platform !== "ios"),
  }),
  "platform_missing",
  "Contact-warning native diagnostic sink platform adapter payload telemetry/redaction must reject missing iOS declarations.",
);

const exportLeak = clone(telemetryDeclarations);
exportLeak[0].telemetryCases[0].noExport = false;

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness({
    ...readyInput,
    telemetryRedactionHarnesses: exportLeak,
  }),
  "telemetry_export_present",
  "Contact-warning native diagnostic sink platform adapter payload telemetry/redaction must reject export paths.",
);

const identifierLeak = clone(telemetryDeclarations);
identifierLeak[1].telemetryCases[0].safeFields = [
  ...identifierLeak[1].telemetryCases[0].safeFields,
  "account_id",
];

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness({
    ...readyInput,
    telemetryRedactionHarnesses: identifierLeak,
  }),
  "telemetry_sensitive_field_present",
  "Contact-warning native diagnostic sink platform adapter payload telemetry/redaction must reject identifier telemetry fields.",
);

const sourceMarkerLeak = telemetrySourceSnapshot();
sourceMarkerLeak.telemetry_redaction_sources = `${sourceMarkerLeak.telemetry_redaction_sources}\nosTelemetryHandle:`;

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness({
    ...readyInput,
    sources: sourceMarkerLeak,
  }),
  "telemetry_source_forbidden_marker",
  "Contact-warning native diagnostic sink platform adapter payload telemetry/redaction must reject OS handle source markers.",
);

const publicServerMarker = telemetrySourceSnapshot();
publicServerMarker.current_public_server_source =
  `${publicServerMarker.current_public_server_source}\nnative_contact_warning_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness`;

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness({
    ...readyInput,
    sources: publicServerMarker,
  }),
  "public_server_marker_forbidden",
  "Contact-warning native diagnostic sink platform adapter payload telemetry/redaction must remain unmounted from public server.",
);

console.log("Contact-warning native diagnostic sink platform adapter payload telemetry/redaction harness check passed.");
