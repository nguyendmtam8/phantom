# Native Token Bootstrap Local Confirmation Bridge Adapters

Current status: implemented as a private, test-backed evaluator in `src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapters.ts` plus Android/iOS/desktop declarations under `native/*/token-bootstrap/tokenBootstrapLocalConfirmationBridgeAdapter.mjs`. Production remains `challenge_submit_public/disabled`.

Marker: native_local_confirmation_bridge_adapter
Marker: native runtime bridge adapter contract

## Scope

This block defines the native runtime bridge adapter contract that maps future Android/iOS/desktop bridge APIs onto the shared native local-confirmation runtime package. It is still declaration work: no network access, no production mutation, no public token issuance, no submit action, no token rotation, and no persistent token write is enabled.

The bridge adapters are deliberately inert:

```text
challenge_submit_public/disabled
no network access
no production mutation
no public token issuance
no submit action
```

## Bridge Adapter Files

The checked platform files are:

```text
native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeAdapter.mjs
native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeAdapter.mjs
native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeAdapter.mjs
```

Each declaration must export:

```text
TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_ADAPTER
loadTokenBootstrapNativeLocalConfirmationBridgeAdapter()
```

## Dependencies

The bridge adapters must consume the shared native local-confirmation runtime package and the matching platform UI module:

- `native/shared/token-bootstrap/tokenBootstrapLocalConfirmationRuntimePackage.mjs`;
- Android/iOS/desktop local-confirmation UI modules;
- `local_in_process_native_bridge` transport only.

The required upstream status is:

```text
native_local_confirmation_runtime_package_ready
```

The checked package is the shared native local-confirmation runtime package. Android/iOS/desktop bridge adapters must not bypass it or bind directly to token issuance services.

## Allowed Bridge Callbacks

The bridge adapters may expose only local callbacks:

- `load_challenge_readonly_bridge`;
- `start_platform_local_auth_bridge`;
- `reduce_screen_event_bridge`;
- `reduce_sdk_event_bridge`;
- `build_signed_envelope_local_only_bridge`;
- `prepare_encrypted_delivery_preview_bridge`;
- `rollback_to_disabled_bridge`.

The callbacks may only move data between the already checked runtime package and local platform UI modules. They must preserve explicit user approval, local confirmation before signing, redacted telemetry, and local rollback.

## Forbidden Bridge Behavior

Bridge adapters must not expose or call:

- challenge issue;
- signed-envelope submit;
- lifecycle token issue;
- lifecycle token rotation;
- lifecycle token persistence;
- network clients;
- background signing;
- auto approval;
- plaintext requester-token rendering.

The Android/iOS/desktop bridge adapters are contracts for future native bridge APIs, not production token-bootstrap issuance code.

## Deploy-Time Check

The check script lives in:

```text
scripts/check-token-bootstrap-native-local-confirmation-bridge-adapters.js
```

It is exposed through:

```bash
npm run check:token-bootstrap-native-local-confirmation-bridge-adapters
```

The script imports:

```text
dist/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapters.js
native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeAdapter.mjs
native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeAdapter.mjs
native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeAdapter.mjs
```

It verifies:

- `tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-adapters.v1.json` is canonical;
- all platform `.mjs` bridge adapter declarations are importable with plain Node;
- bridge adapters match the server reference declaration;
- the runtime package remains a required dependency;
- platform UI module declarations remain canonical;
- all bridge callbacks are local-only and allowed;
- current production remains `challenge_submit_public/disabled`;
- current public server source has no runtime issuance markers;
- CI, full verify, deploy, and operations documentation expose the guard.

The deploy override:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_ADAPTERS=0
```

is reserved for documented emergencies only. It must not be used to enable token issuance.
