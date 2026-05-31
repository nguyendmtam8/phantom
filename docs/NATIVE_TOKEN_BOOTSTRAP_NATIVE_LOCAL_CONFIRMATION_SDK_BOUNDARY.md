# Native Token Bootstrap Local Confirmation SDK Boundary

Current status: implemented as a private, test-backed evaluator in `src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundary.ts` plus one shared native SDK boundary declaration under `native/shared/token-bootstrap/tokenBootstrapLocalConfirmationSdkBoundary.mjs`. Production remains `challenge_submit_public/disabled`.

Marker: native_local_confirmation_sdk_boundary
Marker: shared native token-bootstrap local-confirmation SDK boundary

## Scope

This block creates the shared native token-bootstrap local-confirmation SDK boundary that future Android, iOS, and desktop UI modules should call. It consumes the checked reducer/scenario harness and the Android/iOS/desktop local-confirmation screen prototypes before any enabled public token issuance work.

The boundary is deliberately inert:

```text
challenge_submit_public/disabled
no network access
no production mutation
no public token issuance
```

It does not issue challenges, submit signed envelopes, issue lifecycle tokens, rotate lifecycle tokens, persist lifecycle tokens, call production services, or add public routes.

## Boundary Module

The checked declaration is:

```text
native/shared/token-bootstrap/tokenBootstrapLocalConfirmationSdkBoundary.mjs
```

It must export:

```text
TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_SDK_BOUNDARY
loadTokenBootstrapNativeLocalConfirmationSdkBoundary()
```

The declaration imports:

- `native/shared/token-bootstrap/tokenBootstrapLocalConfirmationReducer.mjs`;
- `native/android/token-bootstrap/tokenBootstrapLocalConfirmationScreen.mjs`;
- `native/ios/token-bootstrap/tokenBootstrapLocalConfirmationScreen.mjs`;
- `native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationScreen.mjs`.

## Allowed SDK Surface

The typed reducer API may expose only local, side-effect-bounded actions:

- `load_challenge_readonly`;
- `start_platform_local_auth`;
- `reduce_screen_event`;
- `reduce_sdk_event`;
- `build_signed_envelope_local_only`;
- `prepare_encrypted_delivery_preview`;
- `rollback_to_disabled`.

The boundary must explicitly forbid:

- `issue_challenge`;
- `submit_signed_envelope`;
- `issue_lifecycle_token`;
- `rotate_lifecycle_token`;
- `persist_lifecycle_token`;
- `network_request`.

## Required Dependencies

The boundary requires:

- shared native local-confirmation reducer readiness;
- Android local-confirmation screen prototype readiness;
- iOS local-confirmation screen prototype readiness;
- desktop local-confirmation screen prototype readiness;
- all reducer scenario names exposed through the boundary;
- Android/iOS/desktop local-confirmation screen prototypes present exactly once.

## Deploy-Time Check

The check script lives in:

```text
scripts/check-token-bootstrap-native-local-confirmation-sdk-boundary.js
```

It is exposed through:

```bash
npm run check:token-bootstrap-native-local-confirmation-sdk-boundary
```

The script imports:

```text
dist/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundary.js
native/shared/token-bootstrap/tokenBootstrapLocalConfirmationSdkBoundary.mjs
```

It verifies:

- `tests/fixtures/native-token-bootstrap-native-local-confirmation-sdk-boundary.v1.json` is canonical;
- the shared `.mjs` module is importable with plain Node;
- the module exports and returns its declaration;
- the declaration matches `createDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryDeclaration()`;
- reducer and Android/iOS/desktop screen dependencies are ready;
- only allowed local SDK actions are exposed;
- forbidden submit, issuance, rotation, persistence, and network actions stay forbidden;
- current public server source does not contain runtime token issuance markers;
- CI, full verify, deploy, and operations documentation expose the guard.

The deploy override:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_SDK_BOUNDARY=0
```

is reserved for documented emergencies only. It must not be used to enable token issuance.
