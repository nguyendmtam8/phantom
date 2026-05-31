# Native Token Bootstrap Bridge API Diagnostic Sink Platform Adapter Scenario Harness

This document defines the `native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_scenario_harness` guard for future Android, iOS, and desktop diagnostic sink adapter calls.

Current public runtime state remains `challenge_submit_public/disabled`. This layer is a typed native bridge API diagnostic sink platform adapter scenario harness only; it does not expose public token issuance.

## Purpose

The typed native bridge API diagnostic sink platform adapter scenario harness sits after the checked diagnostic sink platform adapter harness:

1. `native_local_confirmation_bridge_api_diagnostic_sink_stubs` proves redacted diagnostics can enter only local in-memory sinks.
2. `native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_harness` proves platform adapters are deny-by-default.
3. `native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_scenario_harness` proves every future adapter call follows a deterministic adapter trace and ends with drop-without-export.

The goal is to keep future native diagnostics behind a deterministic local trace so real OS telemetry, crash, console, file, clipboard, debug, network, mutation, or issuance paths cannot appear as side effects.

## Scenario Trace

The scenario trace must:

- consume the checked diagnostic sink platform adapter harness;
- mirror every checked platform adapter case in the same order;
- call only `accept_redacted_diagnostic_sink_event`;
- accept only redacted diagnostic sink events;
- require accepts only redacted diagnostic sink events behavior;
- end every step with drop-without-export;
- produce no platform output;
- require no OS telemetry side effects;
- require no network telemetry adapter;
- require no crash-reporting adapter;
- require no persistent telemetry adapter;
- require no console output;
- require no file write adapter;
- require no clipboard export;
- require no debug export;
- keep challenge secret redacted;
- keep token material redacted;
- keep private key reference redacted;
- keep Telegram auth redacted;
- keep device-identifying metadata redacted;
- preserve no public token issuance.

The harness must run with no plaintext lifecycle token, no lifecycle auth token, no token hash, no challenge nonce, no challenge reference, no signed envelope, no private key material, no Telegram bridge auth, no account id, no user id, no device id, no session id, no IP address, no user agent, no OS telemetry handle, no crash-reporting client, no file handle, no clipboard handle, no debug export channel, no production mutation, and no public token issuance.

## Files

Shared diagnostic sink platform adapter scenario harness declaration:

```text
native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness.mjs
```

Platform diagnostic sink platform adapter scenario harness declarations:

```text
native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness.mjs
native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness.mjs
native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness.mjs
```

Server-side evaluator:

```text
src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness.ts
```

Canonical fixture:

```text
tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-scenario-harness.v1.json
```

Deploy-time check:

```bash
npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-scenario-harness
```

Emergency deploy override:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS=0
```

Use the override only for a documented emergency. Normal CI and deploys must keep the check enabled while production remains `challenge_submit_public/disabled`.
