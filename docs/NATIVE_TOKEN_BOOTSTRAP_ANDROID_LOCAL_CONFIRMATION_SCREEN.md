# Android Token Bootstrap Local Confirmation Screen

Current status: implemented as a private, test-backed evaluator in `src/services/deviceLifecycleTokenBootstrapAndroidLocalConfirmationScreen.ts` plus one Android screen prototype declaration under `native/android/token-bootstrap/tokenBootstrapLocalConfirmationScreen.mjs`. Production remains `challenge_submit_public/disabled`.

Marker: android_local_confirmation_screen_prototype
Marker: Android token-bootstrap local-confirmation screen prototype

## Scope

This block adds the first platform-specific local-confirmation screen prototype for Android. It consumes the shared native token-bootstrap local-confirmation reducer/scenario harness and binds reducer screen states to Android UI surfaces before any enabled public token issuance work.

The Android screen prototype is intentionally inert:

```text
challenge_submit_public/disabled
no network access
no production mutation
no public token issuance
```

It does not issue challenges, submit envelopes, issue lifecycle tokens, rotate lifecycle tokens, persist native storage, call production services, or add public routes.

## Android Surfaces

The checked declaration is:

```text
native/android/token-bootstrap/tokenBootstrapLocalConfirmationScreen.mjs
```

It must export:

```text
TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_SCREEN
loadTokenBootstrapAndroidLocalConfirmationScreen()
```

The Android prototype binds these reducer states:

- `challenge_context_review` -> `TokenBootstrapChallengeReviewScreen`;
- `platform_local_auth_prompt` -> `BiometricPrompt`;
- `explicit_approve_or_cancel` -> `TokenBootstrapExplicitApprovalSheet`;
- `signed_envelope_ready_local_only` -> `TokenBootstrapSignedEnvelopePreview`;
- `encrypted_delivery_preview` -> `TokenBootstrapEncryptedDeliveryPreview`;
- `rollback_to_disabled` -> `TokenBootstrapRollbackScreen`.

## Required Challenge Context

Before local auth or signing, the Android review surface must show:

- account id;
- approving device id;
- requester device id;
- target device id;
- challenge fingerprint;
- action;
- expiry;
- replay warning.

The user must be able to cancel without side effects before signing.

## Android Security Requirements

The screen prototype requires:

- `BiometricPrompt`;
- Android Keystore;
- per-signature fresh user presence;
- a CryptoObject or equivalent key-use binding for the signing key;
- non-exportable signing keys;
- auth validity duration of `0`;
- backup exclusion for sensitive key material;
- no background signing;
- no auto approve;
- no requester plaintext token exposure;
- no telemetry containing token, account, device, challenge, or signature material.

## Reducer Binding

The Android screen prototype imports the shared native token-bootstrap local-confirmation reducer/scenario harness.

It must:

- expose all reducer scenario names;
- preserve typed reducer transitions;
- reject submit actions in screen bindings;
- reject SDK signing bypasses through reducer scenario checks;
- require rollback to `rollback_to_disabled`.

## Deploy-Time Check

The check script lives in:

```text
scripts/check-token-bootstrap-android-local-confirmation-screen.js
```

It is exposed through:

```bash
npm run check:token-bootstrap-android-local-confirmation-screen
```

The script imports:

```text
dist/services/deviceLifecycleTokenBootstrapAndroidLocalConfirmationScreen.js
native/android/token-bootstrap/tokenBootstrapLocalConfirmationScreen.mjs
```

It verifies:

- `tests/fixtures/native-token-bootstrap-android-local-confirmation-screen.v1.json` is canonical;
- the Android `.mjs` module is importable with plain Node;
- the module exports and returns its declaration;
- the declaration matches `createDeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenDeclaration()`;
- native local-confirmation reducer readiness is required;
- `BiometricPrompt` and Android Keystore policies are present;
- challenge context fields are visible;
- reducer scenario names are bound;
- submit actions are rejected;
- current public server source does not contain runtime token issuance markers;
- CI, full verify, deploy, and operations documentation expose the guard.

The deploy override:

```bash
CHECK_TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_SCREEN=0
```

is reserved for documented emergencies only. It must not be used to enable token issuance.
