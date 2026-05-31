# Native Token Bootstrap UX Artifacts

Current status: implemented as a private, test-backed evaluator in `src/services/deviceLifecycleTokenBootstrapNativeUxArtifactSet.ts` plus a deploy-time check script. Production remains `challenge_submit_public/disabled`: this block adds Android/iOS/desktop UX artifact files and does not enable token issuance.

Marker: native_ux_artifact_set
Marker: native_token_bootstrap_ux_artifact_set

The next runnable layer is `native_ux_harness`, documented in `docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_UX_HARNESS.md`. It imports Android/iOS/desktop `.mjs` harness declarations with plain Node while keeping production disabled.

## Scope

This block turns the previous `native_ux_evidence_plan` from reference placeholders into Android/iOS/desktop UX artifact files that can be checked by CI and deploy scripts.

It still provides no public token issuance. The current and expected state is:

```text
challenge_submit_public/disabled
no public token issuance
```

The artifact set lives under:

```text
native/android/token-bootstrap/
native/ios/token-bootstrap/
native/desktop/token-bootstrap/
```

Each platform must include:

- `UX_ARTIFACTS.md`;
- `tokenBootstrapUxArtifacts.ts`;
- `__tests__/tokenBootstrapUxArtifacts.test.ts`.

## Required UX Invariants

Every platform artifact must preserve:

- `local_confirmation_ux`;
- `linked_device_decrypt_ux`;
- `recovery_rollback_ux`;
- `release_artifacts`;
- no silent signing;
- no background approval;
- local user presence before signing or linked-device decrypt;
- no requester plaintext exposure;
- rollback to challenge_submit_public/disabled;
- no debug token export.

## Platform Markers

Android artifact files must mention:

```text
Android Keystore
BiometricPrompt
native-local-auth
```

iOS artifact files must mention:

```text
iOS Keychain
LAContext
Secure Enclave when available
```

Desktop artifact files must mention:

```text
desktop OS credential vault
Windows Hello
macOS LocalAuthentication
Linux explicit local confirmation
```

## Deploy-Time Check

The check script lives in:

```text
scripts/check-token-bootstrap-native-ux-artifacts.js
```

It is exposed through:

```bash
npm run check:token-bootstrap-native-ux-artifacts
```

The script imports:

```text
dist/services/deviceLifecycleTokenBootstrapNativeUxArtifactSet.js
```

It verifies:

- `tests/fixtures/native-token-bootstrap-native-ux-artifacts.v1.json` is canonical;
- the native UX evidence plan is ready;
- current public server source does not contain runtime token issuance markers;
- Android/iOS/desktop artifact files exist at the reviewed paths;
- every artifact file contains the required global and platform markers;
- CI, full verify, deploy, and operations documentation expose the guard.

The deploy override:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_UX_ARTIFACTS=0
```

is reserved for documented emergencies only.

## Future Rule

A future enabled token-bootstrap issuance block must not treat UX references as sufficient. It must pass `native_ux_artifact_set`, then add real platform implementation and release evidence, production issuance smoke coverage, and rollback proof as separate reviewed blocks.
