# Native Token Bootstrap Local Confirmation Runtime Package

Current status: implemented as a private, test-backed evaluator in `src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackage.ts` plus one shared native declaration under `native/shared/token-bootstrap/tokenBootstrapLocalConfirmationRuntimePackage.mjs`. Production remains `challenge_submit_public/disabled`.

Marker: native_local_confirmation_runtime_package
Marker: shared native local-confirmation runtime package boundary

## Scope

This block groups the Android/iOS/desktop local-confirmation UI modules behind one shared native local-confirmation runtime package boundary. It is still declaration/package work: no public token issuance, token submission, token rotation, production mutation, storage write, or network call is enabled.

The package is deliberately inert:

```text
challenge_submit_public/disabled
no network access
no production mutation
no public token issuance
no submit action
```

## Runtime Package File

The checked shared file is:

```text
native/shared/token-bootstrap/tokenBootstrapLocalConfirmationRuntimePackage.mjs
```

The declaration must export:

```text
TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_RUNTIME_PACKAGE
loadTokenBootstrapNativeLocalConfirmationRuntimePackage()
```

## Dependencies

The package must consume:

- `NativeLocalConfirmationSdkBoundary`;
- Android/iOS/desktop local-confirmation UI modules;
- the checked Android Kotlin, iOS Swift, and desktop TypeScript UI module stubs.

The required platform UI module statuses are:

- `android_local_confirmation_ui_module_stub_ready`;
- `ios_local_confirmation_ui_module_stub_ready`;
- `desktop_local_confirmation_ui_module_stub_ready`.

## Allowed Runtime Actions

The runtime package may expose only the local actions already allowed by the shared SDK boundary:

- `load_challenge_readonly`;
- `start_platform_local_auth`;
- `reduce_screen_event`;
- `reduce_sdk_event`;
- `build_signed_envelope_local_only`;
- `prepare_encrypted_delivery_preview`;
- `rollback_to_disabled`.

It must not expose submit, issue, rotate, persist, network, background signing, auto approval, plaintext token rendering, repository writes, or production mutation.

## Deploy-Time Check

The check script lives in:

```text
scripts/check-token-bootstrap-native-local-confirmation-runtime-package.js
```

It is exposed through:

```bash
npm run check:token-bootstrap-native-local-confirmation-runtime-package
```

The script imports:

```text
dist/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackage.js
native/shared/token-bootstrap/tokenBootstrapLocalConfirmationRuntimePackage.mjs
```

It verifies:

- `tests/fixtures/native-token-bootstrap-native-local-confirmation-runtime-package.v1.json` is canonical;
- the shared `.mjs` declaration is importable with plain Node;
- the declaration consumes the shared SDK boundary and all three platform UI modules;
- all platform UI surfaces remain local-only and use only allowed runtime actions;
- current production remains `challenge_submit_public/disabled`;
- current public server source has no runtime issuance markers;
- CI, full verify, deploy, and operations documentation expose the guard.

The deploy override:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_RUNTIME_PACKAGE=0
```

is reserved for documented emergencies only. It must not be used to enable token issuance.
