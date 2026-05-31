# Native Token Bootstrap Bridge API Diagnostic Sink Platform Adapter Harness

This document defines the `native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_harness` guard for future Android, iOS, and desktop diagnostic sink adapters.

Current public runtime state remains `challenge_submit_public/disabled`. This layer is typed native bridge API diagnostic sink platform adapter harness only; it does not expose public token issuance.

## Purpose

The typed native bridge API diagnostic sink platform adapter harness sits after the checked diagnostic sink stubs:

1. `native_local_confirmation_bridge_api_telemetry_redaction_harness` proves diagnostic event shapes are redacted.
2. `native_local_confirmation_bridge_api_diagnostic_sink_stubs` proves redacted events can enter only local in-memory sinks.
3. `native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_harness` proves future platform adapters are deny-by-default before any OS telemetry, crash, console, file, clipboard, or debug API is connected.

The goal is to keep future native diagnostics behind a denied-by-default platform adapter so real Android, iOS, or desktop APIs cannot become a metadata leak path.

## Platform Adapter Cases

The platform adapter cases must:

- consume the checked diagnostic sink stubs;
- preserve the same redacted diagnostic sink event order and names;
- use a deny-by-default platform adapter;
- accept only redacted diagnostic sink events;
- require accepts only redacted diagnostic sink events behavior;
- default to dropping events without export;
- require no network telemetry adapter;
- require no crash-reporting adapter;
- require no persistent telemetry adapter;
- require no console dump adapter;
- require no file write adapter;
- require no clipboard export adapter;
- require no debug export adapter;
- keep challenge secret redacted;
- keep token material redacted;
- keep private key reference redacted;
- keep Telegram auth redacted;
- keep device-identifying metadata redacted;
- preserve no public token issuance.

The harness must run with no plaintext lifecycle token, no lifecycle auth token, no token hash, no challenge nonce, no challenge reference, no signed envelope, no private key material, no Telegram bridge auth, no account id, no user id, no device id, no session id, no IP address, no user agent, no network analytics, no crash-reporting client, no persistent telemetry, no console dump, no file write, no clipboard export, no debug export, no production mutation, and no public token issuance.

## Files

Shared diagnostic sink platform adapter harness declaration:

```text
native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.mjs
```

Platform diagnostic sink platform adapter harness declarations:

```text
native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.mjs
native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.mjs
native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.mjs
```

Server-side evaluator:

```text
src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.ts
```

Canonical fixture:

```text
tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-harness.v1.json
```

Deploy-time check:

```bash
npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-harness
```

Emergency deploy override:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS=0
```

Use the override only for a documented emergency. Normal CI and deploys must keep the check enabled while production remains `challenge_submit_public/disabled`.
