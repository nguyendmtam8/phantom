# Native Token Bootstrap Bridge API Adapter Facade

This document defines the `native_local_confirmation_bridge_api_adapter_facade` guard for future Android, iOS, and desktop token-bootstrap work.

Current public runtime state remains `challenge_submit_public/disabled`. This layer is a typed platform bridge API adapter facade only; it does not expose public token issuance.

## Purpose

The typed platform bridge API adapter facade sits after the checked bridge API payload fixtures:

1. `native_local_confirmation_bridge_api_scenario_harness` proves callback order.
2. `native_local_confirmation_bridge_api_payload_fixtures` pins callback request/response payload shapes.
3. `native_local_confirmation_bridge_api_adapter_facade` gives future platform bridge code one local-only facade over those typed payloads.

The goal is to prevent Android, iOS, or desktop implementations from hand-assembling callback payloads that drift from the deterministic local scenario trace.

## Contract

The adapter facade callback bindings must:

- consume checked payload fixtures;
- mirror the deterministic payload trace;
- preserve adapter facade callback bindings for request and response payload kinds;
- keep every callback local in-process;
- keep required request and response fields pinned;
- keep sensitive fields absent;
- keep telemetry redacted.

The facade must run with no plaintext lifecycle token, no private key material, no Telegram bridge auth, no network access, no production mutation, no persistent storage writes, no background signing, no auto approval, and no public token issuance.

## Files

Shared facade declaration:

```text
native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs
```

Platform facade declarations:

```text
native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs
native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs
native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs
```

Server-side evaluator:

```text
src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacade.ts
```

Canonical fixture:

```text
tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-adapter-facade.v1.json
```

Deploy-time check:

```bash
npm run check:token-bootstrap-native-local-confirmation-bridge-api-adapter-facade
```

Emergency deploy override:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_ADAPTER_FACADE=0
```

Use the override only for a documented emergency. Normal CI and deploys must keep the check enabled while production remains `challenge_submit_public/disabled`.
