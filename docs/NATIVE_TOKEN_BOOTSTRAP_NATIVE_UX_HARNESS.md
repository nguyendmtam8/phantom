# Native Token Bootstrap UX Harness

Current status: implemented as a private, test-backed evaluator in `src/services/deviceLifecycleTokenBootstrapNativeUxHarness.ts` plus Node-importable platform harness declarations under `native/`. Production remains `challenge_submit_public/disabled`.

Marker: native_ux_harness
Marker: native_token_bootstrap_ux_harness

## Scope

This block makes the Android/iOS/desktop native UX artifacts runnable without requiring native SDKs or production secrets. It provides runnable Android/iOS/desktop UX harness declarations as `.mjs` modules so local CI and the VPS can import them with plain Node.

The harness is declaration-only:

```text
challenge_submit_public/disabled
no network access
no production mutation
no public token issuance
```

It does not issue challenges, submit envelopes, issue lifecycle tokens, rotate lifecycle tokens, or call production services.

## Platform Harness Modules

The checked harness modules are:

```text
native/android/token-bootstrap/tokenBootstrapUxHarness.mjs
native/ios/token-bootstrap/tokenBootstrapUxHarness.mjs
native/desktop/token-bootstrap/tokenBootstrapUxHarness.mjs
```

Each module must export:

```text
TOKEN_BOOTSTRAP_NATIVE_UX_HARNESS
runTokenBootstrapNativeUxHarness()
```

`runTokenBootstrapNativeUxHarness()` must return the declaration object directly. This makes the harness runnable while staying side-effect free.

## Required Checks

Every platform declaration must prove:

- `local_confirmation_ux`: local user presence, no silent signing, no background approval, challenge context, replay warning, and signing only after local confirmation.
- `linked_device_decrypt_ux`: requester plaintext token is forbidden, target-device decrypt is local-auth gated, AAD validation happens before storage, and decrypt failure is non-destructive.
- `recovery_rollback_ux`: rollback stays `challenge_submit_public/disabled`, destructive actions require confirmation, and expired/revoked/lost-device recovery states are visible.
- `release_artifacts`: signed release evidence, release-test artifacts, negative tests, telemetry redaction, and no debug token export.

Android harness declarations must carry `Android Keystore`, `BiometricPrompt`, and `native-local-auth`.
iOS harness declarations must carry `iOS Keychain`, `LAContext`, and `Secure Enclave when available`.
Desktop harness declarations must carry `desktop OS credential vault`, `Windows Hello`, `macOS LocalAuthentication`, and `Linux explicit local confirmation`.

## Deploy-Time Check

The check script lives in:

```text
scripts/check-token-bootstrap-native-ux-harness.js
```

It is exposed through:

```bash
npm run check:token-bootstrap-native-ux-harness
```

The script imports:

```text
dist/services/deviceLifecycleTokenBootstrapNativeUxHarness.js
```

It verifies:

- `tests/fixtures/native-token-bootstrap-native-ux-harness.v1.json` is canonical;
- Android/iOS/desktop `.mjs` harness modules are importable with plain Node;
- each module exports and returns its declaration;
- the native UX artifact-set guard is ready;
- current public server source does not contain runtime token issuance markers;
- CI, full verify, deploy, and operations documentation expose the guard.

The deploy override:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_UX_HARNESS=0
```

is reserved for documented emergencies only. It must not be used to enable token issuance.
