# Native Token Bootstrap Local Confirmation State Machine

Current status: implemented as a private, test-backed evaluator in `src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachine.ts` plus one shared native SDK state-machine declaration under `native/shared/token-bootstrap/tokenBootstrapLocalConfirmationStateMachine.mjs`. Production remains `challenge_submit_public/disabled`.

Marker: native_local_confirmation_state_machine
Marker: shared native token-bootstrap local-confirmation state-machine harness

## Scope

This block adds a shared native token-bootstrap local-confirmation state-machine harness. It validates allowed transitions between checked screen/SDK states from the Android, iOS, and desktop local-confirmation prototypes.

The state-machine declaration is intentionally inert:

```text
challenge_submit_public/disabled
no network access
no production mutation
no public token issuance
```

It does not issue challenges, submit envelopes, issue lifecycle tokens, rotate lifecycle tokens, persist native storage, call production services, or add native UI routes.

## Shared Module

The checked shared module is:

```text
native/shared/token-bootstrap/tokenBootstrapLocalConfirmationStateMachine.mjs
```

It must export:

```text
TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_STATE_MACHINE
loadTokenBootstrapNativeLocalConfirmationStateMachine()
```

`loadTokenBootstrapNativeLocalConfirmationStateMachine()` must return the declaration object directly. The shared module imports:

```text
native/android/token-bootstrap/tokenBootstrapLocalConfirmationPrototype.mjs
native/ios/token-bootstrap/tokenBootstrapLocalConfirmationPrototype.mjs
native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationPrototype.mjs
```

## Required Flow

The screen state flow must preserve this order:

```text
challenge_context_review
platform_local_auth_prompt
explicit_approve_or_cancel
signed_envelope_ready_local_only
encrypted_delivery_preview
rollback_to_disabled
```

The SDK state flow must preserve this order:

```text
idle_disabled
challenge_loaded_readonly
awaiting_local_confirmation
local_confirmation_approved
signing_envelope_local_only
awaiting_encrypted_delivery
rollback_to_disabled
```

Rollback to `challenge_submit_public/disabled` must be available from every non-terminal signing path.

## Forbidden Bypasses

The state machine must reject any transition that allows:

- `challenge_context_review` directly to `signed_envelope_ready_local_only`;
- `platform_local_auth_prompt` directly to `signed_envelope_ready_local_only`;
- `explicit_approve_or_cancel` directly to `encrypted_delivery_preview`;
- `idle_disabled` directly to `signing_envelope_local_only`;
- `challenge_loaded_readonly` directly to `signing_envelope_local_only`;
- `awaiting_local_confirmation` directly to `signing_envelope_local_only`.

These bypasses would skip challenge review, local auth, or explicit approval.

## Required Guards

The shared state machine must prove:

- native local-confirmation prototypes are ready;
- challenge review happens before local auth;
- local auth happens before approval;
- explicit approval happens before signing;
- signing remains local-only;
- no submit transition exists in this layer;
- direct review-to-signing is forbidden;
- auth-bypass signing is forbidden;
- rollback exists from every non-terminal state;
- telemetry, token issuance, and storage writes remain outside this harness.

## Deploy-Time Check

The check script lives in:

```text
scripts/check-token-bootstrap-native-local-confirmation-state-machine.js
```

It is exposed through:

```bash
npm run check:token-bootstrap-native-local-confirmation-state-machine
```

The script imports:

```text
dist/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachine.js
native/shared/token-bootstrap/tokenBootstrapLocalConfirmationStateMachine.mjs
```

It verifies:

- `tests/fixtures/native-token-bootstrap-native-local-confirmation-state-machine.v1.json` is canonical;
- the shared `.mjs` module is importable with plain Node;
- the module exports and returns its declaration;
- the declaration matches `createDeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineDeclaration()`;
- native local-confirmation prototypes are ready;
- required screen transitions and SDK transitions are present;
- forbidden bypass transitions are not allowed;
- current public server source does not contain runtime token issuance markers;
- CI, full verify, deploy, and operations documentation expose the guard.

The deploy override:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_STATE_MACHINE=0
```

is reserved for documented emergencies only. It must not be used to enable token issuance.
