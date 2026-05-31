# Native Token Bootstrap Local Confirmation Bridge API Stubs

Current status: implemented as a private, test-backed evaluator in `src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubs.ts` plus Android/iOS/desktop native source stubs under `native/*/token-bootstrap/NativeLocalConfirmationBridgeAdapter.*`. Production remains `challenge_submit_public/disabled`.

Marker: native_local_confirmation_bridge_api_stub
Marker: native bridge API stub files

## Scope

This block adds Android/iOS/desktop native bridge API stubs behind the checked bridge adapter contract. The files are placeholders for future real platform bridges, but they are deliberately local-only: no network access, no production mutation, no public token issuance, no submit action, no token rotation, no token persistence, and no persistent storage write is enabled.

The stubs are deliberately inert:

```text
challenge_submit_public/disabled
no network access
no production mutation
no public token issuance
no submit action
```

## Stub Files

The checked platform files are:

```text
native/android/token-bootstrap/NativeLocalConfirmationBridgeAdapter.kt
native/ios/token-bootstrap/NativeLocalConfirmationBridgeAdapter.swift
native/desktop/token-bootstrap/NativeLocalConfirmationBridgeAdapter.ts
```

They are tied to the Android/iOS/desktop bridge adapters:

```text
native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeAdapter.mjs
native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeAdapter.mjs
native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeAdapter.mjs
```

## Dependencies

The stubs must consume the checked bridge adapter contract and must use only:

```text
local_in_process_native_bridge
```

The required upstream status is:

```text
native_local_confirmation_bridge_adapters_ready
```

## Allowed Stub Callbacks

The native bridge API stubs may expose only local callback methods:

- `load_challenge_readonly_bridge`;
- `start_platform_local_auth_bridge`;
- `reduce_screen_event_bridge`;
- `reduce_sdk_event_bridge`;
- `build_signed_envelope_local_only_bridge`;
- `prepare_encrypted_delivery_preview_bridge`;
- `rollback_to_disabled_bridge`.

The callbacks may only move data between the checked bridge adapter contract and local platform code. They must preserve explicit user approval, local confirmation before signing, redacted telemetry, and rollback.

## Forbidden Stub Behavior

Bridge API stubs must not expose or call:

- challenge issue;
- signed-envelope submit;
- lifecycle token issue;
- lifecycle token rotation;
- lifecycle token persistence;
- network clients;
- background signing;
- auto approval;
- plaintext requester-token rendering;
- browser, mobile, or desktop persistent storage writes.

## Deploy-Time Check

The check script lives in:

```text
scripts/check-token-bootstrap-native-local-confirmation-bridge-api-stubs.js
```

It is exposed through:

```bash
npm run check:token-bootstrap-native-local-confirmation-bridge-api-stubs
```

The script imports:

```text
dist/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubs.js
```

It verifies:

- `tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-stubs.v1.json` is canonical;
- Android/iOS/desktop native source stubs exist;
- the stubs contain the required marker strings and local-only callback names;
- the stubs contain no network, submit, issuance, persistence, or storage-write markers;
- the checked bridge adapter contract remains a required dependency;
- current production remains `challenge_submit_public/disabled`;
- current public server source has no runtime issuance markers;
- CI, full verify, deploy, and operations documentation expose the guard.

The deploy override:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_STUBS=0
```

is reserved for documented emergencies only. It must not be used to enable token issuance.
