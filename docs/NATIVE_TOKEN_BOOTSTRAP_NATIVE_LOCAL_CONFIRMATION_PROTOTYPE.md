# Native Token Bootstrap Local Confirmation Prototype

Current status: implemented as a private, test-backed evaluator in `src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationPrototype.ts` plus platform-local prototype declarations under `native/{android,ios,desktop}/token-bootstrap/tokenBootstrapLocalConfirmationPrototype.mjs`. Production remains `challenge_submit_public/disabled`.

Marker: native_local_confirmation_prototype
Marker: platform-local native token-bootstrap prototype screen/SDK harness

## Scope

This block creates the first platform-local native token-bootstrap prototype screen/SDK harness around the local confirmation flow. It consumes the checked native protocol adapters and describes the user-visible confirmation states plus SDK states that Android, iOS, and desktop clients must preserve before any future token-bootstrap submit path is enabled.

The prototype declarations are intentionally inert:

```text
challenge_submit_public/disabled
no network access
no production mutation
no public token issuance
```

They do not issue challenges, submit envelopes, issue lifecycle tokens, rotate lifecycle tokens, persist native storage, call production services, or add native UI routes.

## Prototype Modules

The checked prototype modules are:

```text
native/android/token-bootstrap/tokenBootstrapLocalConfirmationPrototype.mjs
native/ios/token-bootstrap/tokenBootstrapLocalConfirmationPrototype.mjs
native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationPrototype.mjs
```

Each module must export:

```text
TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_PROTOTYPE
loadTokenBootstrapNativeLocalConfirmationPrototype()
```

`loadTokenBootstrapNativeLocalConfirmationPrototype()` must return the declaration object directly. Each prototype imports:

```text
native/{platform}/token-bootstrap/tokenBootstrapProtocolAdapter.mjs
```

## Required Screen And SDK States

Every platform prototype must expose these screen states:

```text
challenge_context_review
platform_local_auth_prompt
explicit_approve_or_cancel
signed_envelope_ready_local_only
encrypted_delivery_preview
rollback_to_disabled
```

Every platform prototype must expose these SDK states:

```text
idle_disabled
challenge_loaded_readonly
awaiting_local_confirmation
local_confirmation_approved
signing_envelope_local_only
awaiting_encrypted_delivery
rollback_to_disabled
```

## Required Safeguards

Every platform prototype must prove:

- native protocol adapters are ready;
- the platform prototype binds to the checked platform protocol adapter;
- account id, approving device id, requester device id, challenge fingerprint, and replay warning are visible before approval;
- fresh user gesture and platform local auth are required;
- cancel and failed local auth are non-destructive;
- signing can happen only after local confirmation;
- background signing and auto-approve are forbidden;
- signed envelopes stay local-only until a future reviewed submit path exists;
- requester plaintext token material is forbidden;
- plaintext tokens, account ids, device ids, challenge bodies, and signature material stay out of telemetry;
- rollback returns to `challenge_submit_public/disabled`.

## Deploy-Time Check

The check script lives in:

```text
scripts/check-token-bootstrap-native-local-confirmation-prototype.js
```

It is exposed through:

```bash
npm run check:token-bootstrap-native-local-confirmation-prototype
```

The script imports:

```text
dist/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationPrototype.js
native/android/token-bootstrap/tokenBootstrapLocalConfirmationPrototype.mjs
native/ios/token-bootstrap/tokenBootstrapLocalConfirmationPrototype.mjs
native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationPrototype.mjs
```

It verifies:

- `tests/fixtures/native-token-bootstrap-native-local-confirmation-prototype.v1.json` is canonical;
- all three platform prototype `.mjs` modules are importable with plain Node;
- each module exports and returns its declaration;
- the declarations match `createDeviceLifecycleTokenBootstrapNativeLocalConfirmationReferencePrototypes()`;
- native protocol adapters are ready;
- current public server source does not contain runtime token issuance markers;
- CI, full verify, deploy, and operations documentation expose the guard.

The deploy override:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_PROTOTYPE=0
```

is reserved for documented emergencies only. It must not be used to enable token issuance.
