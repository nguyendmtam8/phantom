# Native Token Bootstrap Local Confirmation Bridge API Diagnostic Sink Platform Adapter Payload Failure/Rollback Harness

This document pins `native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_failure_rollback_harness`.

The typed native bridge API diagnostic sink platform adapter payload failure/rollback harness is a pre-mount guard for Android, iOS, and desktop. It consumes the checked diagnostic sink platform adapter payload replay/idempotency harness and proves malformed or failed duplicate diagnostic adapter payload handling stays local, rollback-only, and drop-without-export while production remains `challenge_submit_public/disabled`.

No public token-bootstrap issuance endpoint is enabled by this block.

## Dependency

- Required status: `native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness_ready`.
- Required source layer: checked diagnostic sink platform adapter payload replay/idempotency harness.
- Required runtime state: `challenge_submit_public/disabled`.
- Public token issuance: disabled.

## Failure Cases

Every replay case from the checked payload replay/idempotency harness is mirrored as a failure case.

Each failure case pins:

- the same idempotency key;
- malformed payload rejected;
- failed duplicate rollback;
- rollback required;
- rollback idempotent;
- drop-without-export;
- no export on failure;
- no OS telemetry on failure;
- no identifier fields;
- no OS telemetry handles;
- no mutation on failure;
- no issuance on failure;
- no public token issuance.

## Forbidden Outputs

The harness forbids network requests, background upload, platform telemetry/crash/debug/file/clipboard calls, persistent storage writes, production mutation, payload export, retry export, partial payload commit, lifecycle token issuance, and public token issuance.

Sensitive material and identifiers must remain absent from failure payloads: challenge secret/nonce/ref, signed envelope, lifecycle token material, private-key refs, Telegram auth artifacts, account/user/device/session identifiers, IP/user-agent metadata, OS telemetry handles, network requests, mutation requests, issuance requests, and public token issuance fields.

## Verification

Run:

```bash
npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-failure-rollback-harness
```

The deploy-time check imports compiled `dist/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.js`, verifies the canonical fixture, imports Android/iOS/desktop runnable `.mjs` failure declarations, requires checked replay/idempotency readiness, checks this contract and operations runbook markers, and fails closed if public runtime issuance markers appear in the current public server sources.

Emergency deploy override, for documented incident use only:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FAILURE_ROLLBACK_HARNESS=0
```
