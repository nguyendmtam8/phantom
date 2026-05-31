#!/bin/bash
# Phantom deploy script.
# Builds the Mini App locally, syncs a clean artifact to the VPS, builds the
# backend there, applies service hardening, restarts, and runs a health check.
set -euo pipefail

VPS_HOST="${VPS_HOST:-root@your-server.example.com}"
VPS_KEY="${VPS_KEY:-$HOME/.ssh/phantom_key}"
REMOTE_DIR="${REMOTE_DIR:-/opt/phantom}"
SSH_CMD="ssh -i $VPS_KEY -o StrictHostKeyChecking=no $VPS_HOST"

echo "Deploying Phantom..."

if [ "${VERIFY_BEFORE_DEPLOY:-1}" = "1" ]; then
  echo "Running local verification preflight..."
  npm run verify
else
  echo "Skipping local verification preflight."
fi

echo "Building Mini App..."
npm run build:mini-app

echo "Building backend locally..."
npm run build

if [ "${CHECK_SHARED_IDENTITY_PROTOCOL_CORE:-1}" = "1" ]; then
  echo "Checking shared identity protocol core..."
  npm run check:shared-identity-protocol-core
else
  echo "Skipping shared identity protocol core check."
fi

if [ "${CHECK_SHARED_CONTACT_WARNING_PROTOCOL_CORE:-1}" = "1" ]; then
  echo "Checking shared contact-warning protocol core..."
  npm run check:shared-contact-warning-protocol-core
else
  echo "Skipping shared contact-warning protocol core check."
fi

if [ "${CHECK_SHARED_DEVICE_LIFECYCLE_PROTOCOL_CORE:-1}" = "1" ]; then
  echo "Checking shared device lifecycle protocol core..."
  npm run check:shared-device-lifecycle-protocol-core
else
  echo "Skipping shared device lifecycle protocol core check."
fi

if [ "${CHECK_SHARED_MESSAGE_ENVELOPE_PROTOCOL_CORE:-1}" = "1" ]; then
  echo "Checking shared message envelope protocol core..."
  npm run check:shared-message-envelope-protocol-core
else
  echo "Skipping shared message envelope protocol core check."
fi

if [ "${CHECK_SHARED_CALL_VERIFICATION_PROTOCOL_CORE:-1}" = "1" ]; then
  echo "Checking shared call verification protocol core..."
  npm run check:shared-call-verification-protocol-core
else
  echo "Skipping shared call verification protocol core check."
fi

if [ "${CHECK_SHARED_PROTOCOL_CONFORMANCE:-1}" = "1" ]; then
  echo "Checking shared protocol conformance..."
  npm run check:shared-protocol-conformance
else
  echo "Skipping shared protocol conformance check."
fi

if [ "${CHECK_PROTOCOL_VECTORS:-1}" = "1" ]; then
  echo "Checking canonical protocol vectors..."
  npm run check:protocol-vectors
else
  echo "Skipping canonical protocol vectors check."
fi

if [ "${CHECK_NATIVE_PHASE_A_READINESS:-1}" = "1" ]; then
  echo "Checking native Phase A readiness..."
  npm run check:native-phase-a-readiness
else
  echo "Skipping native Phase A readiness check."
fi

if [ "${CHECK_CONTACT_WARNING_NATIVE_ACTION_HARNESS:-1}" = "1" ]; then
  echo "Checking contact-warning native action harness..."
  npm run check:contact-warning-native-action-harness
else
  echo "Skipping contact-warning native-action-harness check."
fi

if [ "${CHECK_CONTACT_WARNING_NATIVE_UI_STATE_CONTRACT:-1}" = "1" ]; then
  echo "Checking contact-warning native UI state contract..."
  npm run check:contact-warning-native-ui-state-contract
else
  echo "Skipping contact-warning native-ui-state-contract check."
fi

if [ "${CHECK_CONTACT_WARNING_NATIVE_SCENARIO_REDUCER:-1}" = "1" ]; then
  echo "Checking contact-warning native scenario reducer..."
  npm run check:contact-warning-native-scenario-reducer
else
  echo "Skipping contact-warning native-scenario-reducer check."
fi

if [ "${CHECK_CONTACT_WARNING_NATIVE_SCREEN_UX_HARNESS:-1}" = "1" ]; then
  echo "Checking contact-warning native screen UX harness..."
  npm run check:contact-warning-native-screen-ux-harness
else
  echo "Skipping contact-warning native-screen-ux-harness check."
fi

if [ "${CHECK_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FACADE:-1}" = "1" ]; then
  echo "Checking contact-warning native platform adapter facade..."
  npm run check:contact-warning-native-platform-adapter-facade
else
  echo "Skipping contact-warning native-platform-adapter-facade check."
fi

if [ "${CHECK_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_SCENARIO_HARNESS:-1}" = "1" ]; then
  echo "Checking contact-warning native platform adapter scenario harness..."
  npm run check:contact-warning-native-platform-adapter-scenario-harness
else
  echo "Skipping contact-warning native-platform-adapter-scenario-harness check."
fi

if [ "${CHECK_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_PAYLOAD_FIXTURES:-1}" = "1" ]; then
  echo "Checking contact-warning native platform adapter payload fixtures..."
  npm run check:contact-warning-native-platform-adapter-payload-fixtures
else
  echo "Skipping contact-warning native-platform-adapter-payload-fixtures check."
fi

if [ "${CHECK_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_REPLAY_IDEMPOTENCY_HARNESS:-1}" = "1" ]; then
  echo "Checking contact-warning native platform adapter replay/idempotency harness..."
  npm run check:contact-warning-native-platform-adapter-replay-idempotency-harness
else
  echo "Skipping contact-warning native-platform-adapter-replay-idempotency-harness check."
fi

if [ "${CHECK_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FAILURE_ROLLBACK_HARNESS:-1}" = "1" ]; then
  echo "Checking contact-warning native platform adapter failure/rollback harness..."
  npm run check:contact-warning-native-platform-adapter-failure-rollback-harness
else
  echo "Skipping contact-warning native-platform-adapter-failure-rollback-harness check."
fi

if [ "${CHECK_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_TELEMETRY_REDACTION_HARNESS:-1}" = "1" ]; then
  echo "Checking contact-warning native platform adapter telemetry/redaction harness..."
  npm run check:contact-warning-native-platform-adapter-telemetry-redaction-harness
else
  echo "Skipping contact-warning native-platform-adapter-telemetry-redaction-harness check."
fi

if [ "${CHECK_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_HARNESS:-1}" = "1" ]; then
  echo "Checking contact-warning native diagnostic sink harness..."
  npm run check:contact-warning-native-diagnostic-sink-harness
else
  echo "Skipping contact-warning native-diagnostic-sink-harness check."
fi

if [ "${CHECK_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS:-1}" = "1" ]; then
  echo "Checking contact-warning native diagnostic sink platform adapter harness..."
  npm run check:contact-warning-native-diagnostic-sink-platform-adapter-harness
else
  echo "Skipping contact-warning native-diagnostic-sink-platform-adapter-harness check."
fi

if [ "${CHECK_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS:-1}" = "1" ]; then
  echo "Checking contact-warning native diagnostic sink platform adapter scenario harness..."
  npm run check:contact-warning-native-diagnostic-sink-platform-adapter-scenario-harness
else
  echo "Skipping contact-warning native-diagnostic-sink-platform-adapter-scenario-harness check."
fi

if [ "${CHECK_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES:-1}" = "1" ]; then
  echo "Checking contact-warning native diagnostic sink platform adapter payload fixtures..."
  npm run check:contact-warning-native-diagnostic-sink-platform-adapter-payload-fixtures
else
  echo "Skipping contact-warning native-diagnostic-sink-platform-adapter-payload-fixtures check."
fi

if [ "${CHECK_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS:-1}" = "1" ]; then
  echo "Checking contact-warning native diagnostic sink platform adapter payload replay/idempotency harness..."
  npm run check:contact-warning-native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness
else
  echo "Skipping contact-warning native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness check."
fi

if [ "${CHECK_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FAILURE_ROLLBACK_HARNESS:-1}" = "1" ]; then
  echo "Checking contact-warning native diagnostic sink platform adapter payload failure/rollback harness..."
  npm run check:contact-warning-native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness
else
  echo "Skipping contact-warning native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness check."
fi

if [ "${CHECK_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS:-1}" = "1" ]; then
  echo "Checking contact-warning native diagnostic sink platform adapter payload telemetry/redaction harness..."
  npm run check:contact-warning-native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness
else
  echo "Skipping contact-warning native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness check."
fi

if [ "${CHECK_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS:-1}" = "1" ]; then
  echo "Checking contact-warning native diagnostic sink platform adapter payload retention/backpressure harness..."
  npm run check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness
else
  echo "Skipping contact-warning native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness check."
fi

if [ "${CHECK_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS:-1}" = "1" ]; then
  echo "Checking contact-warning native diagnostic sink platform adapter payload retention replay/overflow harness..."
  npm run check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness
else
  echo "Skipping contact-warning native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness check."
fi

if [ "${CHECK_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS:-1}" = "1" ]; then
  echo "Checking contact-warning native diagnostic sink platform adapter payload retention TTL cleanup/expiry harness..."
  npm run check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness
else
  echo "Skipping contact-warning native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness check."
fi

if [ "${CHECK_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS:-1}" = "1" ]; then
  echo "Checking contact-warning native diagnostic sink platform adapter payload retention TTL cleanup failure/rollback harness..."
  npm run check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness
else
  echo "Skipping contact-warning native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness check."
fi

if [ "${CHECK_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_RETRY_HARNESS:-1}" = "1" ]; then
  echo "Checking contact-warning native diagnostic sink platform adapter payload retention TTL cleanup recovery/retry harness..."
  npm run check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness
else
  echo "Skipping contact-warning native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness check."
fi

if [ "${CHECK_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS:-1}" = "1" ]; then
  echo "Checking contact-warning native diagnostic sink platform adapter payload retention TTL cleanup recovery/backoff harness..."
  npm run check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness
else
  echo "Skipping contact-warning native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness check."
fi

if [ "${CHECK_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_JITTER_HARNESS:-1}" = "1" ]; then
  echo "Checking contact-warning native diagnostic sink platform adapter payload retention TTL cleanup recovery/jitter harness..."
  npm run check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness
else
  echo "Skipping contact-warning native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness check."
fi

if [ "${CHECK_NATIVE_BOOTSTRAP_GATE:-1}" = "1" ]; then
  echo "Checking native bootstrap gate..."
  npm run check:native-bootstrap-gate
else
  echo "Skipping native bootstrap gate check."
fi

if [ "${CHECK_TOKEN_BOOTSTRAP_MOUNT_READINESS:-1}" = "1" ]; then
  echo "Checking token-bootstrap mount readiness..."
  npm run check:token-bootstrap-mount-readiness
else
  echo "Skipping token-bootstrap mount-readiness check."
fi

if [ "${CHECK_TOKEN_BOOTSTRAP_IMPLEMENTATION_EVIDENCE:-1}" = "1" ]; then
  echo "Checking token-bootstrap implementation evidence..."
  npm run check:token-bootstrap-implementation-evidence
else
  echo "Skipping token-bootstrap implementation-evidence check."
fi

if [ "${CHECK_TOKEN_BOOTSTRAP_ISSUANCE_STATE:-1}" = "1" ]; then
  echo "Checking token-bootstrap issuance state..."
  npm run check:token-bootstrap-issuance-state
else
  echo "Skipping token-bootstrap issuance-state check."
fi

if [ "${CHECK_TOKEN_BOOTSTRAP_DISABLED_PUBLIC_STATE:-1}" = "1" ]; then
  echo "Checking token-bootstrap disabled public-state plan..."
  npm run check:token-bootstrap-disabled-public-state
else
  echo "Skipping token-bootstrap disabled-public-state check."
fi

if [ "${CHECK_TOKEN_BOOTSTRAP_RUNTIME_ISSUANCE_CANDIDATE:-1}" = "1" ]; then
  echo "Checking token-bootstrap runtime issuance candidate plan..."
  npm run check:token-bootstrap-runtime-issuance-candidate
else
  echo "Skipping token-bootstrap runtime-issuance-candidate check."
fi

if [ "${CHECK_TOKEN_BOOTSTRAP_PRODUCTION_ISSUANCE_SMOKE_PLAN:-1}" = "1" ]; then
  echo "Checking token-bootstrap production issuance smoke plan..."
  npm run check:token-bootstrap-production-issuance-smoke-plan
else
  echo "Skipping token-bootstrap production-issuance-smoke-plan check."
fi

if [ "${CHECK_TOKEN_BOOTSTRAP_NATIVE_UX_EVIDENCE_PLAN:-1}" = "1" ]; then
  echo "Checking token-bootstrap native UX evidence plan..."
  npm run check:token-bootstrap-native-ux-evidence-plan
else
  echo "Skipping token-bootstrap native-ux-evidence-plan check."
fi

if [ "${CHECK_TOKEN_BOOTSTRAP_NATIVE_UX_ARTIFACTS:-1}" = "1" ]; then
  echo "Checking token-bootstrap native UX artifacts..."
  npm run check:token-bootstrap-native-ux-artifacts
else
  echo "Skipping token-bootstrap native-ux-artifacts check."
fi

if [ "${CHECK_TOKEN_BOOTSTRAP_NATIVE_UX_HARNESS:-1}" = "1" ]; then
  echo "Checking token-bootstrap native UX harness..."
  npm run check:token-bootstrap-native-ux-harness
else
  echo "Skipping token-bootstrap native-ux-harness check."
fi

if [ "${CHECK_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_PACKAGE:-1}" = "1" ]; then
  echo "Checking token-bootstrap native protocol package..."
  npm run check:token-bootstrap-native-protocol-package
else
  echo "Skipping token-bootstrap native-protocol-package check."
fi

if [ "${CHECK_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_ADAPTERS:-1}" = "1" ]; then
  echo "Checking token-bootstrap native protocol adapters..."
  npm run check:token-bootstrap-native-protocol-adapters
else
  echo "Skipping token-bootstrap native-protocol-adapters check."
fi

if [ "${CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_PROTOTYPE:-1}" = "1" ]; then
  echo "Checking token-bootstrap native local-confirmation prototype..."
  npm run check:token-bootstrap-native-local-confirmation-prototype
else
  echo "Skipping token-bootstrap native-local-confirmation-prototype check."
fi

if [ "${CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_STATE_MACHINE:-1}" = "1" ]; then
  echo "Checking token-bootstrap native local-confirmation state machine..."
  npm run check:token-bootstrap-native-local-confirmation-state-machine
else
  echo "Skipping token-bootstrap native-local-confirmation-state-machine check."
fi

if [ "${CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_REDUCER:-1}" = "1" ]; then
  echo "Checking token-bootstrap native local-confirmation reducer..."
  npm run check:token-bootstrap-native-local-confirmation-reducer
else
  echo "Skipping token-bootstrap native-local-confirmation-reducer check."
fi

if [ "${CHECK_TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_SCREEN:-1}" = "1" ]; then
  echo "Checking token-bootstrap Android local-confirmation screen..."
  npm run check:token-bootstrap-android-local-confirmation-screen
else
  echo "Skipping token-bootstrap android-local-confirmation-screen check."
fi

if [ "${CHECK_TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_SCREEN:-1}" = "1" ]; then
  echo "Checking token-bootstrap iOS local-confirmation screen..."
  npm run check:token-bootstrap-ios-local-confirmation-screen
else
  echo "Skipping token-bootstrap ios-local-confirmation-screen check."
fi

if [ "${CHECK_TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_SCREEN:-1}" = "1" ]; then
  echo "Checking token-bootstrap desktop local-confirmation screen..."
  npm run check:token-bootstrap-desktop-local-confirmation-screen
else
  echo "Skipping token-bootstrap desktop-local-confirmation-screen check."
fi

if [ "${CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_SDK_BOUNDARY:-1}" = "1" ]; then
  echo "Checking token-bootstrap native local-confirmation SDK boundary..."
  npm run check:token-bootstrap-native-local-confirmation-sdk-boundary
else
  echo "Skipping token-bootstrap native-local-confirmation-sdk-boundary check."
fi

if [ "${CHECK_TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_UI_MODULE:-1}" = "1" ]; then
  echo "Checking token-bootstrap Android local-confirmation UI module..."
  npm run check:token-bootstrap-android-local-confirmation-ui-module
else
  echo "Skipping token-bootstrap android-local-confirmation-ui-module check."
fi

if [ "${CHECK_TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_UI_MODULE:-1}" = "1" ]; then
  echo "Checking token-bootstrap iOS local-confirmation UI module..."
  npm run check:token-bootstrap-ios-local-confirmation-ui-module
else
  echo "Skipping token-bootstrap ios-local-confirmation-ui-module check."
fi

if [ "${CHECK_TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_UI_MODULE:-1}" = "1" ]; then
  echo "Checking token-bootstrap desktop local-confirmation UI module..."
  npm run check:token-bootstrap-desktop-local-confirmation-ui-module
else
  echo "Skipping token-bootstrap desktop-local-confirmation-ui-module check."
fi

if [ "${CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_RUNTIME_PACKAGE:-1}" = "1" ]; then
  echo "Checking token-bootstrap native local-confirmation runtime package..."
  npm run check:token-bootstrap-native-local-confirmation-runtime-package
else
  echo "Skipping token-bootstrap native-local-confirmation-runtime-package check."
fi

if [ "${CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_ADAPTERS:-1}" = "1" ]; then
  echo "Checking token-bootstrap native local-confirmation bridge adapters..."
  npm run check:token-bootstrap-native-local-confirmation-bridge-adapters
else
  echo "Skipping token-bootstrap native-local-confirmation-bridge-adapters check."
fi

if [ "${CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_STUBS:-1}" = "1" ]; then
  echo "Checking token-bootstrap native local-confirmation bridge API stubs..."
  npm run check:token-bootstrap-native-local-confirmation-bridge-api-stubs
else
  echo "Skipping token-bootstrap native-local-confirmation-bridge-api-stubs check."
fi

if [ "${CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_SCENARIO_HARNESS:-1}" = "1" ]; then
  echo "Checking token-bootstrap native local-confirmation bridge API scenario harness..."
  npm run check:token-bootstrap-native-local-confirmation-bridge-api-scenario-harness
else
  echo "Skipping token-bootstrap native-local-confirmation-bridge-api-scenario-harness check."
fi

if [ "${CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_PAYLOAD_FIXTURES:-1}" = "1" ]; then
  echo "Checking token-bootstrap native local-confirmation bridge API payload fixtures..."
  npm run check:token-bootstrap-native-local-confirmation-bridge-api-payload-fixtures
else
  echo "Skipping token-bootstrap native-local-confirmation-bridge-api-payload-fixtures check."
fi

if [ "${CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_ADAPTER_FACADE:-1}" = "1" ]; then
  echo "Checking token-bootstrap native local-confirmation bridge API adapter facade..."
  npm run check:token-bootstrap-native-local-confirmation-bridge-api-adapter-facade
else
  echo "Skipping token-bootstrap native-local-confirmation-bridge-api-adapter-facade check."
fi

if [ "${CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_REPLAY_IDEMPOTENCY_HARNESS:-1}" = "1" ]; then
  echo "Checking token-bootstrap native local-confirmation bridge API replay/idempotency harness..."
  npm run check:token-bootstrap-native-local-confirmation-bridge-api-replay-idempotency-harness
else
  echo "Skipping token-bootstrap native-local-confirmation-bridge-api-replay-idempotency-harness check."
fi

if [ "${CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_FAILURE_ROLLBACK_HARNESS:-1}" = "1" ]; then
  echo "Checking token-bootstrap native local-confirmation bridge API failure/rollback harness..."
  npm run check:token-bootstrap-native-local-confirmation-bridge-api-failure-rollback-harness
else
  echo "Skipping token-bootstrap native-local-confirmation-bridge-api-failure-rollback-harness check."
fi

if [ "${CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_TELEMETRY_REDACTION_HARNESS:-1}" = "1" ]; then
  echo "Checking token-bootstrap native local-confirmation bridge API telemetry/redaction harness..."
  npm run check:token-bootstrap-native-local-confirmation-bridge-api-telemetry-redaction-harness
else
  echo "Skipping token-bootstrap native-local-confirmation-bridge-api-telemetry-redaction-harness check."
fi

if [ "${CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_STUBS:-1}" = "1" ]; then
  echo "Checking token-bootstrap native local-confirmation bridge API diagnostic sink stubs..."
  npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-stubs
else
  echo "Skipping token-bootstrap native-local-confirmation-bridge-api-diagnostic-sink-stubs check."
fi

if [ "${CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS:-1}" = "1" ]; then
  echo "Checking token-bootstrap native local-confirmation bridge API diagnostic sink platform adapter harness..."
  npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-harness
else
  echo "Skipping token-bootstrap native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-harness check."
fi

if [ "${CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS:-1}" = "1" ]; then
  echo "Checking token-bootstrap native local-confirmation bridge API diagnostic sink platform adapter scenario harness..."
  npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-scenario-harness
else
  echo "Skipping token-bootstrap native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-scenario-harness check."
fi

if [ "${CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES:-1}" = "1" ]; then
  echo "Checking token-bootstrap native local-confirmation bridge API diagnostic sink platform adapter payload fixtures..."
  npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-fixtures
else
  echo "Skipping token-bootstrap native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-fixtures check."
fi

if [ "${CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS:-1}" = "1" ]; then
  echo "Checking token-bootstrap native local-confirmation bridge API diagnostic sink platform adapter payload replay/idempotency harness..."
  npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness
else
  echo "Skipping token-bootstrap native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness check."
fi

if [ "${CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FAILURE_ROLLBACK_HARNESS:-1}" = "1" ]; then
  echo "Checking token-bootstrap native local-confirmation bridge API diagnostic sink platform adapter payload failure/rollback harness..."
  npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-failure-rollback-harness
else
  echo "Skipping token-bootstrap native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-failure-rollback-harness check."
fi

if [ "${CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS:-1}" = "1" ]; then
  echo "Checking token-bootstrap native local-confirmation bridge API diagnostic sink platform adapter payload telemetry/redaction harness..."
  npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness
else
  echo "Skipping token-bootstrap native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness check."
fi

if [ "${CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS:-1}" = "1" ]; then
  echo "Checking token-bootstrap native local-confirmation bridge API diagnostic sink platform adapter payload retention/backpressure harness..."
  npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness
else
  echo "Skipping token-bootstrap native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness check."
fi

if [ "${CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS:-1}" = "1" ]; then
  echo "Checking token-bootstrap native local-confirmation bridge API diagnostic sink platform adapter payload retention replay/overflow harness..."
  npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness
else
  echo "Skipping token-bootstrap native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness check."
fi

if [ "${CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS:-1}" = "1" ]; then
  echo "Checking token-bootstrap native local-confirmation bridge API diagnostic sink platform adapter payload retention TTL cleanup/expiry harness..."
  npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness
else
  echo "Skipping token-bootstrap native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness check."
fi

if [ "${CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS:-1}" = "1" ]; then
  echo "Checking token-bootstrap native local-confirmation bridge API diagnostic sink platform adapter payload retention TTL cleanup failure/rollback harness..."
  npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness
else
  echo "Skipping token-bootstrap native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness check."
fi

if [ "${CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_RETRY_HARNESS:-1}" = "1" ]; then
  echo "Checking token-bootstrap native local-confirmation bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/retry harness..."
  npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness
else
  echo "Skipping token-bootstrap native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness check."
fi

if [ "${CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS:-1}" = "1" ]; then
  echo "Checking token-bootstrap native local-confirmation bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/backoff harness..."
  npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness
else
  echo "Skipping token-bootstrap native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness check."
fi

if [ "${CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_JITTER_HARNESS:-1}" = "1" ]; then
  echo "Checking token-bootstrap native local-confirmation bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/jitter harness..."
  npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness
else
  echo "Skipping token-bootstrap native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness check."
fi

echo "Preparing static files..."
rm -rf static
mkdir -p static
cp -r mini-app/dist/* static/

echo "Checking deploy artifacts..."
npm run check:deploy-artifacts

echo "Syncing clean project to VPS..."
rsync -avz --delete \
  --exclude=node_modules \
  --exclude=.git \
  --exclude=.env \
  --exclude='.env.*' \
  --exclude=docker-compose.yml \
  --exclude=docker-compose.override.yml \
  --exclude=backups \
  --exclude='*.zip' \
  --exclude='*.tar' \
  --exclude='*.tar.gz' \
  --exclude='*.sql' \
  --exclude=mini-app/node_modules \
  --exclude=mini-app/dist \
  -e "ssh -i $VPS_KEY -o StrictHostKeyChecking=no" \
  . "$VPS_HOST:$REMOTE_DIR/"

echo "Syncing required schema contract..."
$SSH_CMD "mkdir -p $REMOTE_DIR/src/models $REMOTE_DIR/dist/models"
scp -i "$VPS_KEY" -o StrictHostKeyChecking=no src/models/schema.sql "$VPS_HOST:$REMOTE_DIR/src/models/schema.sql"
scp -i "$VPS_KEY" -o StrictHostKeyChecking=no dist/models/schema.sql "$VPS_HOST:$REMOTE_DIR/dist/models/schema.sql"

echo "Installing production dependencies on VPS..."
$SSH_CMD "cd $REMOTE_DIR && if command -v npm >/dev/null 2>&1; then npm install --omit=dev; elif [ -x /root/.hermes/node/bin/node ] && [ -f /root/.hermes/node/lib/node_modules/npm/bin/npm-cli.js ]; then /root/.hermes/node/bin/node /root/.hermes/node/lib/node_modules/npm/bin/npm-cli.js install --omit=dev; else echo 'npm runtime not found on VPS' >&2; exit 1; fi"

echo "Applying VPS hardening..."
$SSH_CMD "cd $REMOTE_DIR && bash scripts/harden-vps.sh"

if [ "${CHECK_PRODUCTION_SECRETS:-1}" = "1" ]; then
  echo "Checking production secret hygiene..."
  $SSH_CMD "cd $REMOTE_DIR && bash scripts/check-production-secrets.sh"
else
  echo "Skipping production secret hygiene check."
fi

if [ "${CHECK_LOG_RETENTION:-1}" = "1" ]; then
  echo "Checking production log retention..."
  $SSH_CMD "cd $REMOTE_DIR && bash scripts/check-log-retention.sh"
else
  echo "Skipping production log-retention check."
fi

echo "Applying nginx hardening..."
$SSH_CMD "cd $REMOTE_DIR && bash scripts/harden-nginx.sh"

echo "Restarting service..."
$SSH_CMD "systemctl restart phantom && sleep 2 && systemctl status phantom --no-pager"

echo ""
echo "Health check..."
sleep 3
$SSH_CMD "curl -s http://localhost:3001/api/health"

if [ "${INSTALL_NGINX_SMOKE_TIMER:-1}" = "1" ]; then
  echo ""
  echo "Installing nginx smoke timer..."
  $SSH_CMD "cd $REMOTE_DIR && bash scripts/install-nginx-smoke-timer.sh"
else
  echo ""
  echo "Skipping nginx smoke timer install."
fi

echo ""
echo "Deploy complete."
