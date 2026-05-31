# Native Token Bootstrap Bridge API Failure/Rollback Harness

This document defines the `native_local_confirmation_bridge_api_failure_rollback_harness` guard for future Android, iOS, and desktop token-bootstrap work.

Current public runtime state remains `challenge_submit_public/disabled`. This layer is a typed native bridge API failure/rollback harness only; it does not expose public token issuance.

## Purpose

The typed native bridge API failure/rollback harness sits after the checked replay/idempotency harness:

1. `native_local_confirmation_bridge_api_adapter_facade` binds platform bridge code to typed payloads.
2. `native_local_confirmation_bridge_api_replay_idempotency_harness` proves duplicate local callbacks cannot submit, mutate, or expose token material.
3. `native_local_confirmation_bridge_api_failure_rollback_harness` proves failed local callbacks roll back to the disabled state without issuance.

The goal is to keep local-auth cancellation, stale challenges, invalid local-auth results, signing preview failures, encrypted-delivery preview failures, and rollback paths deterministic before any enabled token issuance review.

## Failure Rollback Cases

The failure rollback cases must:

- consume the checked replay/idempotency harness;
- mirror the local callback phases that can fail;
- keep rollback target pinned to `challenge_submit_public/disabled`;
- require rollback required and rollback idempotent behavior;
- require submit blocked, mutation blocked, and token issuance blocked behavior;
- keep local auth cancel and local auth timeout retryable only through fresh platform confirmation;
- block signed-envelope submit, production mutation, lifecycle token issuance, and token rendering on every failure path;
- keep token material redacted and telemetry redacted;
- preserve no plaintext lifecycle token, no private key material, no Telegram bridge auth, no network access, and no public token issuance.

The harness must run with no plaintext lifecycle token, no private key material, no Telegram bridge auth, no network access, no production mutation, no persistent storage writes, no background signing, no auto approval, and no public token issuance.

## Files

Shared failure/rollback harness declaration:

```text
native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs
```

Platform failure/rollback harness declarations:

```text
native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs
native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs
native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs
```

Server-side evaluator:

```text
src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarness.ts
```

Canonical fixture:

```text
tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-failure-rollback-harness.v1.json
```

Deploy-time check:

```bash
npm run check:token-bootstrap-native-local-confirmation-bridge-api-failure-rollback-harness
```

Emergency deploy override:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_FAILURE_ROLLBACK_HARNESS=0
```

Use the override only for a documented emergency. Normal CI and deploys must keep the check enabled while production remains `challenge_submit_public/disabled`.
