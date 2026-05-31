# Native Token Bootstrap Protocol Adapters

Current status: implemented as a private, test-backed evaluator in `src/services/deviceLifecycleTokenBootstrapNativeProtocolAdapters.ts` plus platform-local adapter declarations under `native/{android,ios,desktop}/token-bootstrap/tokenBootstrapProtocolAdapter.mjs`. Production remains `challenge_submit_public/disabled`.

Marker: native_protocol_adapters
Marker: platform-local native token-bootstrap protocol adapters

## Scope

This block creates platform-local native token-bootstrap protocol adapters for future Android, iOS, and desktop SDK or prototype-screen work. The adapter declarations consume the shared native protocol package and bind it to platform storage, local-auth, UX harness, and rollback refs.

These adapter declarations are intentionally inert:

```text
challenge_submit_public/disabled
no network access
no production mutation
no public token issuance
```

They do not issue challenges, submit envelopes, issue lifecycle tokens, rotate lifecycle tokens, persist native storage, call production services, or add native UI routes.

## Adapter Modules

The checked adapter modules are:

```text
native/android/token-bootstrap/tokenBootstrapProtocolAdapter.mjs
native/ios/token-bootstrap/tokenBootstrapProtocolAdapter.mjs
native/desktop/token-bootstrap/tokenBootstrapProtocolAdapter.mjs
```

Each module must export:

```text
TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_ADAPTER
loadTokenBootstrapNativeProtocolAdapter()
```

`loadTokenBootstrapNativeProtocolAdapter()` must return the declaration object directly. Each adapter imports:

```text
native/shared/token-bootstrap/tokenBootstrapNativeProtocolPackage.mjs
native/{platform}/token-bootstrap/tokenBootstrapUxHarness.mjs
```

## Required Checks

Every platform adapter must prove:

- the shared native protocol package guard is ready;
- adapter declarations consume the shared native protocol package;
- the platform UX harness declaration matches the checked harness;
- the adapter exposes `protocol_package_import`, `bootstrap_intent_builder`, `challenge_display_view_model`, `local_confirmation_gate`, `linked_device_delivery_decoder`, and `recovery_rollback_view_model`;
- Android binds to `docs/ANDROID_SECURE_STORAGE_CONTRACT.md` and `docs/ANDROID_LOCAL_AUTH_SIGNING_CONTRACT.md`;
- iOS binds to `docs/IOS_SECURE_STORAGE_LOCAL_AUTH_CONTRACT.md`;
- desktop binds to `docs/DESKTOP_SECURE_STORAGE_LOCAL_AUTH_CONTRACT.md`;
- app-owned auth is required and Telegram bridge auth is forbidden;
- local confirmation happens before signing;
- linked-device delivery remains encrypted-only;
- requester plaintext token material is forbidden;
- rollback returns to `challenge_submit_public/disabled`;
- persistent storage writes remain forbidden in this declaration-only adapter layer.

## Deploy-Time Check

The check script lives in:

```text
scripts/check-token-bootstrap-native-protocol-adapters.js
```

It is exposed through:

```bash
npm run check:token-bootstrap-native-protocol-adapters
```

The script imports:

```text
dist/services/deviceLifecycleTokenBootstrapNativeProtocolAdapters.js
native/android/token-bootstrap/tokenBootstrapProtocolAdapter.mjs
native/ios/token-bootstrap/tokenBootstrapProtocolAdapter.mjs
native/desktop/token-bootstrap/tokenBootstrapProtocolAdapter.mjs
```

It verifies:

- `tests/fixtures/native-token-bootstrap-native-protocol-adapters.v1.json` is canonical;
- all three platform adapter `.mjs` modules are importable with plain Node;
- each module exports and returns its declaration;
- the declarations match `createDeviceLifecycleTokenBootstrapNativeProtocolReferenceAdapters()`;
- the shared native protocol package guard is ready;
- current public server source does not contain runtime token issuance markers;
- CI, full verify, deploy, and operations documentation expose the guard.

The deploy override:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_ADAPTERS=0
```

is reserved for documented emergencies only. It must not be used to enable token issuance.
