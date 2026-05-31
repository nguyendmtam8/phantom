# Native Token Bootstrap Mount Readiness

This document defines the mount-readiness contract for the public native token-bootstrap disabled auth-preflight routes.

Current status: implemented as a private, test-backed evaluator in `src/services/deviceLifecycleTokenBootstrapMountReadiness.ts` plus a deploy-time check script. Public token-bootstrap routes are mounted only in disabled auth-preflight mode and do not issue lifecycle tokens.

## Scope

The mount-readiness contract sits after the cross-platform native bootstrap gate and before any movement beyond disabled auth-preflight.

It answers two separate questions:

- is the current production state still reviewed for disabled auth-preflight exposure;
- what evidence must exist before a reviewed change may alter token-bootstrap public mount behavior.

It is intentionally stricter than the route factory tests. A route factory can be correct in isolation while the product is still not ready for exposure. Mount readiness requires route, runtime, CI, deploy, smoke, API, cross-platform client, and review evidence to line up.

## Auth-Preflight Harness

The guarded future mount harness lives in:

```text
src/api/deviceLifecycleTokenBootstrapAuthPreflightRoutes.ts
```

It is mounted in production through disabled runtime wiring and is not a token issuance path.

The harness may perform only:

- app-owned lifecycle token auth;
- Redis-compatible rate-limit preflight;
- bounded challenge/submit body normalization;
- challenge account/requester binding to authenticated device context;
- a final `bootstrap_not_enabled` response.

It must not reference:

```text
issueChallenge
submitBootstrap
executeDeviceLifecycleTokenBootstrapChallengeApiRequestWithRuntimeServices
executeDeviceLifecycleTokenBootstrapSubmitApiRequestWithRuntimeServices
executeDeviceLifecycleTokenBootstrapTransaction
issueDeviceLifecycleAppToken
rotateDeviceLifecycleAppToken
```

This means the current disabled deployment can prove auth behavior without issuing challenges, submitting bootstrap envelopes to the transaction service, issuing lifecycle tokens, or rotating lifecycle tokens.

## Public Route State

Current public state:

```text
challenge_submit_public/disabled
```

Next allowed reviewed state:

```text
token_issuance_enabled
```

The public paths remain:

```text
POST /api/me/device-lifecycle/token-bootstrap/challenges
POST /api/me/device-lifecycle/token-bootstrap
```

The current server bundle may reference disabled auth-preflight mount markers, but it must not reference runtime token-bootstrap issuer, submit executor, transaction, token issue, or token rotation markers.

## Required Preconditions

For the disabled auth-preflight mount to stay declared ready, the evaluator requires:

- the public server source and bundle avoid runtime token-bootstrap issuance wiring;
- the auth-preflight harness exists and contains no token issue, token rotate, submit executor, or transaction path;
- the route factory runs app-owned auth before rate limiting, body normalization, requester binding, or executor work;
- the runtime wiring uses the hash-only app-token resolver, app-owned authenticator, Redis rate limiter, and private challenge/submit executors;
- the API contract keeps app-owned auth, Telegram rejection, bounded JSON, per-account rate limits, canonical signed envelopes, trusted signer ownership, one-time challenge, fresh local confirmation, transactional token issue/rotate, and no plaintext linked-device token as explicit preconditions;
- the smoke script supports both unmounted mode and mounted auth-preflight mode;
- `npm run verify`, CI, and `scripts/deploy.sh` expose the native bootstrap gate and mount-readiness checks;
- the combined cross-platform native bootstrap gate is ready;
- explicit review evidence exists for native client release evidence, platform secure-storage tests, platform local-auth tests, linked-device encrypted-delivery UX, token transaction review, mounted smoke plan, logging redaction, and rollback plan.

Without the review evidence, the evaluator must return `not_ready` for `auth_preflight_only` even if all source checks pass.

## Deploy-Time Check

The check script lives in:

```text
scripts/check-token-bootstrap-mount-readiness.js
```

It is exposed through:

```bash
npm run check:token-bootstrap-mount-readiness
```

The script imports the compiled evaluator from `dist/services/deviceLifecycleTokenBootstrapMountReadiness.js`, so it must run after `npm run build`.

The script verifies:

- `tests/fixtures/native-token-bootstrap-mount-readiness.v1.json` is canonical;
- the current project state evaluates as `ready_for_auth_preflight_mount`;
- the auth-preflight harness is present and cannot call token issue/rotate paths;
- `auth_preflight_only` remains blocked when explicit review evidence is absent.

`npm run verify` runs this check after `npm run check:native-bootstrap-gate` and before Mini App build, audit, and deploy artifact checks.

CI and production deploys also expose it as a named preflight step. The deploy override:

```bash
CHECK_TOKEN_BOOTSTRAP_MOUNT_READINESS=0
```

is reserved for documented emergencies only.

## Tests

Tests live in:

```text
tests/device-lifecycle-token-bootstrap-mount-readiness.test.ts
```

They verify:

- canonical mount-readiness fixture generation;
- current disabled auth-preflight state is accepted;
- `auth_preflight_only` is blocked without review evidence;
- a fully reviewed `auth_preflight_only` input can be declared ready;
- auth-preflight harness token issue/rotate paths are rejected by source guard;
- public runtime issuance references are rejected;
- missing API preconditions and broken route preflight ordering are rejected;
- the check script, npm command, CI step, verify step, and deploy preflight are wired;
- the readiness service remains private and not publicly exposed.

## Future Mount Rule

A future route-mount change must update this document, the evaluator, the fixture, the smoke script expectations, and production runbook in the same reviewed block. The first public mount must not silently jump from `absent` to token issuance without the `auth_preflight_only` evidence path.

Token issuance is a later state than `auth_preflight_only`. Before any challenge issue, submit executor, token issue, token rotation, or transaction path can be enabled publicly, the project must also pass `docs/NATIVE_TOKEN_BOOTSTRAP_IMPLEMENTATION_EVIDENCE.md`, `docs/NATIVE_TOKEN_BOOTSTRAP_ISSUANCE_STATE.md`, `npm run check:token-bootstrap-implementation-evidence`, and `npm run check:token-bootstrap-issuance-state` with real Android, iOS, and desktop implementation evidence plus an explicit reviewed issuance-state transition.
