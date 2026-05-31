# Native Token Bootstrap Bridge API Diagnostic Sink Stubs

This document defines the `native_local_confirmation_bridge_api_diagnostic_sink_stubs` guard for future Android, iOS, and desktop token-bootstrap diagnostics.

Current public runtime state remains `challenge_submit_public/disabled`. This layer is typed native bridge API diagnostic sink stubs only; it does not expose public token issuance.

## Purpose

The typed native bridge API diagnostic sink stubs sit after the checked telemetry/redaction harness:

1. `native_local_confirmation_bridge_api_failure_rollback_harness` proves failed callbacks roll back without issuance.
2. `native_local_confirmation_bridge_api_telemetry_redaction_harness` proves diagnostic event shapes are redacted.
3. `native_local_confirmation_bridge_api_diagnostic_sink_stubs` proves the future platform sink accepts only those redacted shapes and cannot send them to unsafe outputs.

The goal is to keep local diagnostics useful for future UX/debug flows without creating a metadata or secret leak path.

## Diagnostic Sink Cases

The diagnostic sink cases must:

- consume the checked telemetry/redaction harness;
- preserve the same diagnostic event order and names;
- use only a local in-memory redacted sink;
- accept only redacted diagnostic shape fields;
- require accepts only redacted diagnostic shape behavior;
- keep deterministic shape and bounded value lengths;
- require no network telemetry;
- require no persistent telemetry;
- require no crash-report payload;
- require no console dump;
- require no file write;
- keep challenge secret redacted;
- keep token material redacted;
- keep private key reference redacted;
- keep Telegram auth redacted;
- keep device-identifying metadata redacted;
- preserve no public token issuance.

The stubs must run with no plaintext lifecycle token, no lifecycle auth token, no token hash, no challenge nonce, no challenge reference, no signed envelope, no private key material, no Telegram bridge auth, no account id, no user id, no device id, no session id, no IP address, no user agent, no network analytics, no crash reporting payload, no persistent telemetry, no console dump, no file write, no clipboard export, no debug export, no production mutation, and no public token issuance.

## Files

Shared diagnostic sink stub declaration:

```text
native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkStubs.mjs
```

Platform diagnostic sink stub declarations:

```text
native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkStubs.mjs
native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkStubs.mjs
native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkStubs.mjs
```

Server-side evaluator:

```text
src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubs.ts
```

Canonical fixture:

```text
tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-stubs.v1.json
```

Deploy-time check:

```bash
npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-stubs
```

Emergency deploy override:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_STUBS=0
```

Use the override only for a documented emergency. Normal CI and deploys must keep the check enabled while production remains `challenge_submit_public/disabled`.
