# Native Token Bootstrap Bridge API Telemetry/Redaction Harness

This document defines the `native_local_confirmation_bridge_api_telemetry_redaction_harness` guard for future Android, iOS, and desktop token-bootstrap diagnostics.

Current public runtime state remains `challenge_submit_public/disabled`. This layer is a typed native bridge API telemetry/redaction evidence harness only; it does not expose public token issuance.

## Purpose

The typed native bridge API telemetry/redaction evidence harness sits after the checked failure/rollback harness:

1. `native_local_confirmation_bridge_api_replay_idempotency_harness` proves duplicate local callbacks cannot submit, mutate, or expose token material.
2. `native_local_confirmation_bridge_api_failure_rollback_harness` proves failed local callbacks roll back to the disabled state without issuance.
3. `native_local_confirmation_bridge_api_telemetry_redaction_harness` proves local diagnostics are safe before those callbacks are wired to real platform telemetry.

The goal is to keep replay, failure, cancel, timeout, preview-error, and rollback diagnostics deterministic, local-only, and redacted before any enabled token issuance review.

## Telemetry Redaction Cases

The telemetry redaction cases must:

- consume the checked failure/rollback harness;
- mirror the local callback phases that can emit diagnostics;
- keep every diagnostic event local-only;
- keep every deterministic diagnostic event bounded and platform-agnostic;
- keep rollback target pinned to `challenge_submit_public/disabled`;
- require diagnostic event local-only and deterministic diagnostic event behavior;
- keep challenge secret redacted;
- keep token material redacted;
- keep private key reference redacted;
- keep Telegram auth redacted;
- keep device-identifying metadata redacted;
- require no network telemetry and no persistent telemetry;
- preserve no public token issuance.

The harness must run with no plaintext lifecycle token, no lifecycle auth token, no token hash, no challenge nonce, no challenge reference, no signed envelope, no private key material, no Telegram bridge auth, no account id, no user id, no device id, no session id, no IP address, no user agent, no network access, no production mutation, no persistent storage writes, and no public token issuance.

## Files

Shared telemetry/redaction harness declaration:

```text
native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs
```

Platform telemetry/redaction harness declarations:

```text
native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs
native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs
native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs
```

Server-side evaluator:

```text
src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarness.ts
```

Canonical fixture:

```text
tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-telemetry-redaction-harness.v1.json
```

Deploy-time check:

```bash
npm run check:token-bootstrap-native-local-confirmation-bridge-api-telemetry-redaction-harness
```

Emergency deploy override:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_TELEMETRY_REDACTION_HARNESS=0
```

Use the override only for a documented emergency. Normal CI and deploys must keep the check enabled while production remains `challenge_submit_public/disabled`.
