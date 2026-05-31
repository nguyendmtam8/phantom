# Native Token Bootstrap Local Confirmation Reducer

Current status: implemented as a private, test-backed evaluator in `src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationReducer.ts` plus one shared native SDK reducer/scenario harness declaration under `native/shared/token-bootstrap/tokenBootstrapLocalConfirmationReducer.mjs`. Production remains `challenge_submit_public/disabled`.

Marker: native_local_confirmation_reducer_harness
Marker: shared native token-bootstrap local-confirmation reducer/scenario harness

## Scope

This block adds a shared native token-bootstrap local-confirmation reducer/scenario harness. It runs deterministic screen/SDK scenario traces over the checked local-confirmation state machine so Android, iOS, and desktop clients can share the same transition semantics before any enabled public token issuance work.

The reducer harness is intentionally inert:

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
native/shared/token-bootstrap/tokenBootstrapLocalConfirmationReducer.mjs
```

It must export:

```text
TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_REDUCER_HARNESS
loadTokenBootstrapNativeLocalConfirmationReducerHarness()
```

`loadTokenBootstrapNativeLocalConfirmationReducerHarness()` must return the declaration object directly. The shared module imports:

```text
native/shared/token-bootstrap/tokenBootstrapLocalConfirmationStateMachine.mjs
```

## Reducer Contract

The reducer applies one event to one SDK or screen state and returns either:

```text
transition_applied
transition_rejected
```

Rejected transitions must be typed and must include the allowed events for the current state. This is the behavior native SDKs should preserve before connecting real Android, iOS, or desktop UI screens.

## Required Scenarios

The reducer harness must carry deterministic scenario traces for:

- `happy-path-preview-then-rollback`;
- `local-auth-failure-rollback`;
- `challenge-review-cancel-rollback`;
- `signed-envelope-discard-rollback`.

Each scenario starts from:

```text
screen: challenge_context_review
sdk: idle_disabled
```

Each scenario must end at:

```text
rollback_to_disabled
```

This keeps the current server state at `challenge_submit_public/disabled` and proves local confirmation does not silently drift into submit or issuance behavior.

## Forbidden Behavior

The reducer harness must reject:

- SDK signing before challenge review, local auth, and explicit approval;
- screen jumps that skip local auth or approval;
- any scenario event or state containing submit behavior;
- any scenario that ends outside `rollback_to_disabled`;
- network access;
- production mutation;
- persistent storage writes;
- public token issuance.

## Deploy-Time Check

The check script lives in:

```text
scripts/check-token-bootstrap-native-local-confirmation-reducer.js
```

It is exposed through:

```bash
npm run check:token-bootstrap-native-local-confirmation-reducer
```

The script imports:

```text
dist/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationReducer.js
native/shared/token-bootstrap/tokenBootstrapLocalConfirmationReducer.mjs
```

It verifies:

- `tests/fixtures/native-token-bootstrap-native-local-confirmation-reducer.v1.json` is canonical;
- the shared `.mjs` module is importable with plain Node;
- the module exports and returns its reducer harness declaration;
- the declaration matches `createDeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerHarnessDeclaration()`;
- native local-confirmation state-machine readiness is required;
- required scenarios are present and deterministic;
- reducer runs the happy-path trace to `rollback_to_disabled`;
- forbidden SDK bypasses and submit steps are rejected;
- current public server source does not contain runtime token issuance markers;
- CI, full verify, deploy, and operations documentation expose the guard.

The deploy override:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_REDUCER=0
```

is reserved for documented emergencies only. It must not be used to enable token issuance.
