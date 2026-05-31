# Native Token Bootstrap Desktop Local Confirmation UI Module

Current status: implemented as a private, test-backed evaluator in `src/services/deviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModule.ts` plus one desktop native local-confirmation UI module stub under `native/desktop/token-bootstrap/TokenBootstrapLocalConfirmationModule.ts`. Production remains `challenge_submit_public/disabled`.

Marker: desktop_local_confirmation_ui_module_stub
Marker: Desktop native local-confirmation UI module stub

## Scope

This block turns the desktop local-confirmation screen prototype and the shared native local-confirmation SDK boundary into a desktop native local-confirmation UI module stub. It is still declaration/stub work: no public token issuance, token submission, token rotation, production mutation, storage write, or network call is enabled.

The module is deliberately inert:

```text
challenge_submit_public/disabled
no network access
no production mutation
no public token issuance
no submit action
```

## Desktop Module Files

The checked desktop files are:

```text
native/desktop/token-bootstrap/TokenBootstrapLocalConfirmationModule.ts
native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationUiModule.mjs
```

The `.mjs` declaration must export:

```text
TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_UI_MODULE
loadTokenBootstrapDesktopLocalConfirmationUiModule()
```

The TypeScript stub must expose `TokenBootstrapLocalConfirmationModule` and consume a `NativeLocalConfirmationSdkBoundary` with only local SDK actions.

## Required Desktop Surfaces

The desktop native local-confirmation UI module stub binds:

- `TokenBootstrapChallengeReviewWindow` to read-only challenge loading and screen reduction;
- `DesktopLocalAuthPrompt` to platform local auth and screen reduction;
- `TokenBootstrapExplicitApprovalDialog` to explicit user approval or cancel;
- `TokenBootstrapSignedEnvelopePreviewViewModel` to local-only signed envelope preview;
- `TokenBootstrapEncryptedDeliveryPreviewViewModel` to encrypted delivery preview;
- `TokenBootstrapRollbackController` to rollback back to disabled state.

These surfaces must stay local-only and must not expose submit, issue, rotate, persist, or network behavior.

## Platform Local Auth And Vault Binding

The desktop UI module must preserve platform-local auth markers:

- `WindowsHelloController`;
- `MacosLocalAuthenticationController`;
- `LinuxExplicitLocalConfirmationController`;
- `OsCredentialVaultBinding`.

Those markers represent future platform-specific adapters for Windows Hello, macOS LocalAuthentication, Linux explicit local confirmation, and desktop OS credential vault handling. They do not persist tokens, write files, open windows, or enable production issuance in this block.

## SDK Boundary

The desktop UI module must consume `NativeLocalConfirmationSdkBoundary` from the shared SDK boundary contract. Allowed actions are limited to:

- `load_challenge_readonly`;
- `start_platform_local_auth`;
- `reduce_screen_event`;
- `reduce_sdk_event`;
- `build_signed_envelope_local_only`;
- `prepare_encrypted_delivery_preview`;
- `rollback_to_disabled`.

The module must not use `submit_signed_envelope`, challenge issue, lifecycle-token issue, lifecycle-token rotation, lifecycle-token persistence, network clients, repository writes, plaintext token rendering, background signing, auto approval, or plaintext file fallback.

## Deploy-Time Check

The check script lives in:

```text
scripts/check-token-bootstrap-desktop-local-confirmation-ui-module.js
```

It is exposed through:

```bash
npm run check:token-bootstrap-desktop-local-confirmation-ui-module
```

The script imports:

```text
dist/services/deviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModule.js
native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationUiModule.mjs
native/desktop/token-bootstrap/TokenBootstrapLocalConfirmationModule.ts
```

It verifies:

- `tests/fixtures/native-token-bootstrap-desktop-local-confirmation-ui-module.v1.json` is canonical;
- the desktop `.mjs` declaration is importable with plain Node;
- the TypeScript stub contains the required desktop class, OS local-auth, OS vault, and SDK boundary markers;
- the TypeScript stub does not contain network client, submit, issue, rotate, persistence, Electron window, IPC, browser storage, or file-write markers;
- the declaration requires shared SDK boundary readiness and desktop screen readiness;
- the declaration keeps current production at `challenge_submit_public/disabled`;
- CI, full verify, deploy, and operations documentation expose the guard.

The deploy override:

```bash
CHECK_TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_UI_MODULE=0
```

is reserved for documented emergencies only. It must not be used to enable token issuance.
