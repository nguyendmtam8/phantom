# Native Token Bootstrap iOS Local Confirmation UI Module

Current status: implemented as a private, test-backed evaluator in `src/services/deviceLifecycleTokenBootstrapIosLocalConfirmationUiModule.ts` plus one iOS native local-confirmation UI module stub under `native/ios/token-bootstrap/TokenBootstrapLocalConfirmationModule.swift`. Production remains `challenge_submit_public/disabled`.

Marker: ios_local_confirmation_ui_module_stub
Marker: iOS native local-confirmation UI module stub

## Scope

This block turns the iOS local-confirmation screen prototype and the shared native local-confirmation SDK boundary into an iOS native local-confirmation UI module stub. It is still declaration/stub work: no public token issuance, token submission, token rotation, production mutation, storage write, or network call is enabled.

The module is deliberately inert:

```text
challenge_submit_public/disabled
no network access
no production mutation
no public token issuance
no submit action
```

## iOS Module Files

The checked iOS files are:

```text
native/ios/token-bootstrap/TokenBootstrapLocalConfirmationModule.swift
native/ios/token-bootstrap/tokenBootstrapLocalConfirmationUiModule.mjs
```

The `.mjs` declaration must export:

```text
TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_UI_MODULE
loadTokenBootstrapIosLocalConfirmationUiModule()
```

The Swift stub must expose `TokenBootstrapLocalConfirmationModule` and consume a `NativeLocalConfirmationSdkBoundary` with only local SDK actions.

## Required iOS Surfaces

The iOS native local-confirmation UI module stub binds:

- `TokenBootstrapChallengeReviewView` to read-only challenge loading and screen reduction;
- `LocalAuthenticationController` to `LAContext` local auth and screen reduction;
- `TokenBootstrapExplicitApprovalSheet` to explicit user approval or cancel;
- `TokenBootstrapSignedEnvelopePreviewViewModel` to local-only signed envelope preview;
- `TokenBootstrapEncryptedDeliveryPreviewViewModel` to encrypted delivery preview;
- `TokenBootstrapRollbackController` to rollback back to disabled state.

These surfaces must stay local-only and must not expose submit, issue, rotate, persist, or network behavior.

## SDK Boundary

The iOS UI module must consume `NativeLocalConfirmationSdkBoundary` from the shared SDK boundary contract. Allowed actions are limited to:

- `load_challenge_readonly`;
- `start_platform_local_auth`;
- `reduce_screen_event`;
- `reduce_sdk_event`;
- `build_signed_envelope_local_only`;
- `prepare_encrypted_delivery_preview`;
- `rollback_to_disabled`.

The module must not use `submit_signed_envelope`, challenge issue, lifecycle-token issue, lifecycle-token rotation, lifecycle-token persistence, network clients, repository writes, plaintext token rendering, background signing, or auto approval.

## iOS Local Auth And Key Binding

The Swift stub preserves the iOS-specific markers required by the screen prototype:

- `LAContext`;
- `SecAccessControl`;
- `kSecAttrAccessibleWhenUnlockedThisDeviceOnly`;
- `kSecAttrTokenIDSecureEnclave`.

Those markers are contract checks only in this block. They do not write Keychain entries, persist tokens, or enable production issuance.

## Deploy-Time Check

The check script lives in:

```text
scripts/check-token-bootstrap-ios-local-confirmation-ui-module.js
```

It is exposed through:

```bash
npm run check:token-bootstrap-ios-local-confirmation-ui-module
```

The script imports:

```text
dist/services/deviceLifecycleTokenBootstrapIosLocalConfirmationUiModule.js
native/ios/token-bootstrap/tokenBootstrapLocalConfirmationUiModule.mjs
native/ios/token-bootstrap/TokenBootstrapLocalConfirmationModule.swift
```

It verifies:

- `tests/fixtures/native-token-bootstrap-ios-local-confirmation-ui-module.v1.json` is canonical;
- the iOS `.mjs` declaration is importable with plain Node;
- the Swift stub contains the required iOS class, `LAContext`, Security, and SDK boundary markers;
- the Swift stub does not contain network client, submit, issue, rotate, persistence, or storage-write markers;
- the declaration requires shared SDK boundary readiness and iOS screen readiness;
- the declaration keeps current production at `challenge_submit_public/disabled`;
- CI, full verify, deploy, and operations documentation expose the guard.

The deploy override:

```bash
CHECK_TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_UI_MODULE=0
```

is reserved for documented emergencies only. It must not be used to enable token issuance.
