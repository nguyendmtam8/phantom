#!/usr/bin/env node
import { spawnSync } from "node:child_process";

const npmCli = process.env.npm_execpath;
const nodeBin = process.env.npm_node_execpath || process.execPath;
const npmCommand = npmCli ? nodeBin : (process.platform === "win32" ? "npm.cmd" : "npm");
const npmArgs = (args) => npmCli ? [npmCli, ...args] : args;

const steps = [
  { command: npmCommand, label: "npm", args: npmArgs(["test"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "build"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:shared-identity-protocol-core"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:shared-contact-warning-protocol-core"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:shared-device-lifecycle-protocol-core"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:shared-message-envelope-protocol-core"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:shared-call-verification-protocol-core"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:shared-protocol-conformance"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:protocol-vectors"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:native-phase-a-readiness"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:native-registration-request-response-contract"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:native-registration-enablement-gate"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:native-registration-rate-limit-operations-plan"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:native-registration-app-owned-auth-runtime-candidate"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:native-registration-local-confirmation-runtime-candidate"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:native-registration-runtime-route-skeleton"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:native-mobile-expo-typecheck"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:native-android-development-build-readiness"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:native-android-eas-upload-hygiene"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:native-android-eas-build-handoff"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:native-android-build-evidence-template"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:contact-warning-native-action-harness"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:contact-warning-native-ui-state-contract"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:contact-warning-native-scenario-reducer"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:contact-warning-native-screen-ux-harness"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:contact-warning-native-platform-adapter-facade"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:contact-warning-native-platform-adapter-scenario-harness"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:contact-warning-native-platform-adapter-payload-fixtures"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:contact-warning-native-platform-adapter-replay-idempotency-harness"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:contact-warning-native-platform-adapter-failure-rollback-harness"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:contact-warning-native-platform-adapter-telemetry-redaction-harness"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:contact-warning-native-diagnostic-sink-harness"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-harness"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-scenario-harness"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-payload-fixtures"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:native-bootstrap-gate"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:token-bootstrap-mount-readiness"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:token-bootstrap-implementation-evidence"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:token-bootstrap-issuance-state"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:token-bootstrap-disabled-public-state"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:token-bootstrap-runtime-issuance-candidate"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:token-bootstrap-production-issuance-smoke-plan"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:token-bootstrap-native-ux-evidence-plan"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:token-bootstrap-native-ux-artifacts"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:token-bootstrap-native-ux-harness"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:token-bootstrap-native-protocol-package"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:token-bootstrap-native-protocol-adapters"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:token-bootstrap-native-local-confirmation-prototype"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:token-bootstrap-native-local-confirmation-state-machine"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:token-bootstrap-native-local-confirmation-reducer"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:token-bootstrap-android-local-confirmation-screen"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:token-bootstrap-ios-local-confirmation-screen"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:token-bootstrap-desktop-local-confirmation-screen"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:token-bootstrap-native-local-confirmation-sdk-boundary"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:token-bootstrap-android-local-confirmation-ui-module"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:token-bootstrap-ios-local-confirmation-ui-module"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:token-bootstrap-desktop-local-confirmation-ui-module"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:token-bootstrap-native-local-confirmation-runtime-package"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:token-bootstrap-native-local-confirmation-bridge-adapters"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:token-bootstrap-native-local-confirmation-bridge-api-stubs"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:token-bootstrap-native-local-confirmation-bridge-api-scenario-harness"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:token-bootstrap-native-local-confirmation-bridge-api-payload-fixtures"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:token-bootstrap-native-local-confirmation-bridge-api-adapter-facade"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:token-bootstrap-native-local-confirmation-bridge-api-replay-idempotency-harness"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:token-bootstrap-native-local-confirmation-bridge-api-failure-rollback-harness"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:token-bootstrap-native-local-confirmation-bridge-api-telemetry-redaction-harness"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-stubs"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-harness"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-scenario-harness"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-fixtures"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-failure-rollback-harness"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness"]) },
  { command: nodeBin, label: "node", args: ["scripts/build-mini-app.js"] },
  { command: npmCommand, label: "npm", args: npmArgs(["audit", "--omit=dev"]) },
  { command: npmCommand, label: "npm", args: npmArgs(["run", "check:deploy-artifacts"]) },
];

for (const { command, label = command, args, cwd = process.cwd() } of steps) {
  console.log(`\n> ${label} ${args.join(" ")}`);
  const result = spawnSync(command, args, {
    cwd,
    stdio: "inherit",
  });

  if (result.error) {
    console.error(result.error.message);
  }

  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

console.log("\nVerification passed.");
