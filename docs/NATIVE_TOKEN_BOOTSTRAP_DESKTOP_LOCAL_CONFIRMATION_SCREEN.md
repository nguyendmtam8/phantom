# Desktop Token Bootstrap Local Confirmation Screen

Current status: implemented as a private, test-backed evaluator in `src/services/deviceLifecycleTokenBootstrapDesktopLocalConfirmationScreen.ts` plus one desktop screen prototype declaration under `native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationScreen.mjs`. Production remains `challenge_submit_public/disabled`.

Marker: desktop_local_confirmation_screen_prototype
Marker: Desktop token-bootstrap local-confirmation screen prototype

## Scope

This block adds the desktop local-confirmation screen prototype. It consumes the shared native token-bootstrap local-confirmation reducer/scenario harness and binds reducer screen states to desktop UI/auth surfaces before any enabled public token issuance work.

The desktop screen prototype is intentionally inert:

```text
challenge_submit_public/disabled
no network access
no production mutation
no public token issuance
```

It does not issue challenges, submit envelopes, issue lifecycle tokens, rotate lifecycle tokens, persist native storage, call production services, or add public routes.

## Desktop Surfaces

The checked declaration is:

```text
native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationScreen.mjs
```

It must export:

```text
TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_SCREEN
loadTokenBootstrapDesktopLocalConfirmationScreen()
```

The desktop prototype binds these reducer states:

- `challenge_context_review` -> `TokenBootstrapChallengeReviewWindow`;
- `platform_local_auth_prompt` -> `DesktopLocalAuthPrompt`;
- `explicit_approve_or_cancel` -> `TokenBootstrapExplicitApprovalDialog`;
- `signed_envelope_ready_local_only` -> `TokenBootstrapSignedEnvelopePreview`;
- `encrypted_delivery_preview` -> `TokenBootstrapEncryptedDeliveryPreview`;
- `rollback_to_disabled` -> `TokenBootstrapRollbackWindow`.

## Required Challenge Context

Before local auth or signing, the desktop review surface must show:

- account id;
- approving device id;
- requester device id;
- target device id;
- challenge fingerprint;
- action;
- expiry;
- replay warning.

The user must be able to cancel without side effects before signing.

## Desktop Security Requirements

The screen prototype requires:

- `DesktopLocalAuthPrompt`;
- desktop OS credential vault;
- Windows Hello support on Windows;
- macOS LocalAuthentication and Keychain/Secure Enclave where available;
- Linux explicit local confirmation plus Secret Service/libsecret-backed storage;
- per-signature fresh local user presence;
- OS-vault-backed signing keys;
- non-exportable private keys where the platform supports it;
- key use gated by local authentication or explicit user confirmation;
- plaintext file fallback forbidden;
- no background signing;
- no auto approve;
- no requester plaintext token exposure;
- no telemetry containing token, account, device, challenge, or signature material.

## Reducer Binding

The desktop screen prototype imports the shared native token-bootstrap local-confirmation reducer/scenario harness.

It must:

- expose all reducer scenario names;
- preserve typed reducer transitions;
- reject submit actions in screen bindings;
- reject SDK signing bypasses through reducer scenario checks;
- require rollback to `rollback_to_disabled`.

## Deploy-Time Check

The check script lives in:

```text
scripts/check-token-bootstrap-desktop-local-confirmation-screen.js
```

It is exposed through:

```bash
npm run check:token-bootstrap-desktop-local-confirmation-screen
```

The script imports:

```text
dist/services/deviceLifecycleTokenBootstrapDesktopLocalConfirmationScreen.js
native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationScreen.mjs
```

It verifies:

- `tests/fixtures/native-token-bootstrap-desktop-local-confirmation-screen.v1.json` is canonical;
- the desktop `.mjs` module is importable with plain Node;
- the module exports and returns its declaration;
- the declaration matches `createDeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenDeclaration()`;
- native local-confirmation reducer readiness is required;
- `DesktopLocalAuthPrompt`, desktop OS credential vault, Windows Hello, macOS LocalAuthentication, and Linux explicit local confirmation policies are present;
- challenge context fields are visible;
- reducer scenario names are bound;
- submit actions are rejected;
- current public server source does not contain runtime token issuance markers;
- CI, full verify, deploy, and operations documentation expose the guard.

The deploy override:

```bash
CHECK_TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_SCREEN=0
```

is reserved for documented emergencies only. It must not be used to enable token issuance.
