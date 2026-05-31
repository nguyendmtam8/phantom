# Native Token Bootstrap Native UX Evidence

This document defines the reviewed contract for the future `native_ux_evidence_plan`.

Current status: implemented as a private, test-backed evaluator in `src/services/deviceLifecycleTokenBootstrapNativeUxEvidencePlan.ts` plus a deploy-time check script. Production remains `challenge_submit_public/disabled`: token-bootstrap paths are visible, but valid app-owned challenge/submit requests still return `bootstrap_not_enabled` and lifecycle token issuance is not enabled.

The next artifact layer is `native_ux_artifact_set`, documented in `docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_UX_ARTIFACTS.md`. It turns the evidence references into checked Android/iOS/desktop UX artifact files under `native/` while keeping production disabled.

## Scope

This guard sits after:

- implementation evidence;
- runtime issuance candidate planning;
- production issuance smoke planning.

It still does not enable runtime issuance. It defines the UX and evidence contract that future Android, iOS, and desktop clients must satisfy before a later reviewed block can make `smoke:token-bootstrap-issuance` runnable or move issuance to `enabled`.

The canonical fixture is a compatibility fixture for the UX evidence shape, not proof that production Android/iOS/desktop apps already exist.

## Required Native UX Evidence

Every platform entry must cover these categories:

- local confirmation UX;
- linked-device token decrypt UX;
- recovery/rollback UX;
- release-test artifacts.

Each evidence category must include concrete non-secret references:

```text
design_ref
implementation_ref
test_ref
test_command
passed_at
artifact_ref
reviewed_by
```

`passed_at` must be an ISO timestamp with millisecond precision and a `Z` suffix.

## Local Confirmation UX

Native token-bootstrap signing must never happen silently. The local confirmation UX evidence must prove:

- the server challenge context is visible before signing;
- account and device context are visible before signing;
- biometric or device credential confirmation is required;
- no background approval is possible;
- cancellation is available and non-destructive;
- replay or stale challenge warnings are visible.

## Linked-Device Token Decrypt UX

Linked-device token issue must never expose plaintext token material to the requester. The linked-device token decrypt UX evidence must prove:

- target device context is visible before decrypt;
- AAD/context is validated before display or storage;
- local auth runs before decrypt;
- no requester plaintext exposure is possible;
- secure storage success is required before success is shown;
- decrypt failure is non-destructive and does not burn recovery state.

The required marker for review is no requester plaintext exposure.

## Recovery/Rollback UX

Recovery must explain what happened without weakening the security boundary. The recovery/rollback UX evidence must prove:

- expired challenge recovery is visible;
- revoked device recovery is visible;
- lost-device warnings are visible;
- rollback to challenge_submit_public/disabled is documented;
- token rotation retry guidance exists;
- destructive actions require confirmation.

## Release-Test Artifacts

Before enabled issuance, each native platform must provide release-test artifacts proving:

- signed release artifact availability;
- green CI;
- green negative tests;
- platform security review;
- telemetry redaction checks;
- no debug token export.

## Public Server Guard

The current public server source must stay free of runtime issuance markers such as:

```text
deviceLifecycleTokenBootstrapRuntimeWiring
createDeviceLifecycleTokenBootstrapRuntimeRouter
executeDeviceLifecycleTokenBootstrapChallengeApiRequestWithRuntimeServices
executeDeviceLifecycleTokenBootstrapSubmitApiRequestWithRuntimeServices
issueRuntimeDeviceLifecycleTokenBootstrapChallenge
issueDeviceLifecycleAppAuthToken
rotateDeviceLifecycleAppAuthToken
```

This guard is private. It must not be imported by `src/api/server.ts` and must not expose a public route.

## Deploy-Time Check

The check script lives in:

```text
scripts/check-token-bootstrap-native-ux-evidence-plan.js
```

It is exposed through:

```bash
npm run check:token-bootstrap-native-ux-evidence-plan
```

The script imports the compiled evaluator from:

```text
dist/services/deviceLifecycleTokenBootstrapNativeUxEvidencePlan.js
```

It verifies:

- `tests/fixtures/native-token-bootstrap-native-ux-evidence-plan.v1.json` is canonical;
- production remains `challenge_submit_public/disabled`;
- implementation evidence evaluates as `ready`;
- production issuance smoke plan evaluates as `production_issuance_smoke_plan_ready`;
- Android, iOS, and desktop evidence categories are present;
- evidence references point at the native UX artifact files checked by `npm run check:token-bootstrap-native-ux-artifacts`;
- weak local confirmation UX, linked-device token decrypt UX, recovery/rollback UX, and release-test artifacts are rejected;
- the current public server source has no runtime issuance markers;
- operations docs, CI, verify, and deploy preflights are wired.

`npm run verify`, CI, and `scripts/deploy.sh` run this after the production-issuance-smoke-plan check and before Mini App build/artifact work.

The emergency preflight override is:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_UX_EVIDENCE_PLAN=0
```

Use it only for documented recovery. It must not be used to enable runtime issuance.
