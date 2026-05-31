# Native Token Bootstrap Issuance State

This document defines the explicit issuance-state guard for future native token-bootstrap challenge/submit exposure.

Current status: implemented as a private, test-backed evaluator in `src/services/deviceLifecycleTokenBootstrapIssuanceState.ts` plus a deploy-time check script. Production now mounts token-bootstrap challenge/submit paths only in disabled auth-preflight mode and does not enable lifecycle token issuance. The disabled public challenge/submit plan is documented in `docs/NATIVE_TOKEN_BOOTSTRAP_DISABLED_PUBLIC_STATE.md`.

## Scope

This guard sits after:

- the native client contract;
- Android, iOS, and desktop secure-storage/local-auth adapter contracts;
- the cross-platform native bootstrap gate;
- the mount-readiness contract and guarded auth-preflight-only harness;
- the implementation-evidence registry.

It answers a narrow question: what public token-bootstrap state is allowed, and is token issuance explicitly unavailable, disabled, or enabled?

## State Model

The current production declaration is:

```json
{
  "public_mount_state": "challenge_submit_public",
  "issuance_mode": "disabled"
}
```

Allowed combinations are:

- `absent/not_available`: rollback state where public token-bootstrap routes are not mounted.
- `auth_preflight_only/disabled`: reviewed state that can authenticate, rate limit, parse bounded bodies, and return `bootstrap_not_enabled`, but cannot issue challenges or tokens.
- `challenge_submit_public/disabled`: current production state where challenge/submit paths are visible only with an explicit disabled marker and no runtime issuance markers.
- `challenge_submit_public/enabled`: future reviewed state that requires implementation evidence, all issuance-review evidence, and `allow_token_issuance_transition: true`.

Invalid combinations fail closed. For example, `absent/disabled` and `auth_preflight_only/enabled` are rejected.

## Public Source Guard

While production is `absent/not_available`, public server source and compiled server output must not reference:

- token-bootstrap route factories;
- token-bootstrap runtime wiring;
- token-bootstrap auth-preflight route mounts;
- token-bootstrap challenge/submit paths;
- token-bootstrap transaction, token issue, or token rotation markers.

While issuance is disabled, public server source must still reject runtime issuance markers such as transaction execution, token issue, token rotation, and runtime router wiring.

## Evidence Requirements

Any `disabled` or `enabled` issuance declaration requires ready implementation evidence.

`disabled` declarations require review evidence for:

- implementation evidence review;
- native secure-storage release review;
- native local-auth release review;
- linked-device delivery review;
- public challenge/submit review;
- disabled kill-switch review;
- disabled-state production smoke plan;
- logging redaction review;
- rollback plan.

`enabled` declarations additionally require:

- token issue transaction review;
- production issuance smoke plan;
- native UX evidence plan;
- `allow_token_issuance_transition: true`.

## Deploy-Time Check

The check script lives in:

```text
scripts/check-token-bootstrap-issuance-state.js
```

It is exposed through:

```bash
npm run check:token-bootstrap-issuance-state
```

The script imports the compiled evaluator from:

```text
dist/services/deviceLifecycleTokenBootstrapIssuanceState.js
```

It verifies:

- `tests/fixtures/native-token-bootstrap-issuance-state.v1.json` is canonical;
- current production evaluates as `ready_for_challenge_submit_with_issuance_disabled`;
- public mount markers are rejected while current state is absent;
- public transaction/token markers are rejected while issuance is not enabled;
- `disabled` states require implementation evidence;
- `enabled` states require explicit transition evidence.

`npm run verify`, CI, and `scripts/deploy.sh` run this after the implementation-evidence check and before the disabled-public-state plan check, Mini App build, and artifact work.

The deploy override:

```bash
CHECK_TOKEN_BOOTSTRAP_ISSUANCE_STATE=0
```

is reserved for documented emergencies only.

## Tests

Tests live in:

```text
tests/device-lifecycle-token-bootstrap-issuance-state.test.ts
```

They verify:

- canonical fixture generation;
- current `challenge_submit_public/disabled` state is accepted;
- public route and transaction markers are rejected;
- invalid state combinations are rejected;
- `disabled` requires ready implementation evidence and review evidence;
- `enabled` requires explicit transition evidence;
- the auth-preflight harness remains free of issuance dependencies;
- the check script, npm command, CI step, verify step, and deploy preflight are wired;
- the service remains private and unmounted from `server.ts`.

## Future Rule

A future block that enables token issuance must update this declaration and tests in the same reviewed change, then pass the disabled-public-state plan, production smoke plan, and native UX evidence plan. Public route mounting alone is not sufficient. Token issuance remains blocked until a separate reviewed transition sets `issuance_mode: "enabled"` with real platform implementation evidence, native UX evidence, transaction review, production smoke coverage, and rollback evidence.
