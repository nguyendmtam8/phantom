# Native Token Bootstrap Bridge API Replay/Idempotency Harness

This document defines the `native_local_confirmation_bridge_api_replay_idempotency_harness` guard for future Android, iOS, and desktop token-bootstrap work.

Current public runtime state remains `challenge_submit_public/disabled`. This layer is a typed native bridge API replay/idempotency harness only; it does not expose public token issuance.

## Purpose

The typed native bridge API replay/idempotency harness sits after the checked adapter facade:

1. `native_local_confirmation_bridge_api_payload_fixtures` pins callback request/response payloads.
2. `native_local_confirmation_bridge_api_adapter_facade` binds platform bridge code to those payloads.
3. `native_local_confirmation_bridge_api_replay_idempotency_harness` proves duplicate local callbacks cannot submit twice, mutate state twice, or expose token material during retries.

The goal is to keep retries, repeated UI events, duplicate platform auth callbacks, and local preview rebuilds deterministic before any enabled token issuance review.

## Replay Cases

The replay idempotency cases must:

- mirror the checked adapter facade callback bindings;
- pin one idempotency key per callback, phase, and request payload kind;
- keep duplicate read, screen, SDK, local auth, approval, preview, and rollback callbacks local in-process;
- require fresh platform confirmation for local auth start without treating a replay as approval;
- return the same local state or preview hash on duplicate callbacks;
- preserve no submit on replay, no mutation on replay, and no token material on replay;
- keep telemetry redacted.

The harness must run with no plaintext lifecycle token, no private key material, no Telegram bridge auth, no network access, no production mutation, no persistent storage writes, no background signing, no auto approval, and no public token issuance.

## Files

Shared replay harness declaration:

```text
native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs
```

Platform replay harness declarations:

```text
native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs
native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs
native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs
```

Server-side evaluator:

```text
src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarness.ts
```

Canonical fixture:

```text
tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-replay-idempotency-harness.v1.json
```

Deploy-time check:

```bash
npm run check:token-bootstrap-native-local-confirmation-bridge-api-replay-idempotency-harness
```

Emergency deploy override:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_REPLAY_IDEMPOTENCY_HARNESS=0
```

Use the override only for a documented emergency. Normal CI and deploys must keep the check enabled while production remains `challenge_submit_public/disabled`.
