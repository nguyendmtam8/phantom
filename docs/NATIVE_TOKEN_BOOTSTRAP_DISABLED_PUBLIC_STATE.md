# Native Token Bootstrap Disabled Public State

This document defines the reviewed plan for a future `challenge_submit_public/disabled` token-bootstrap mount.

Current status: implemented as a private, test-backed plan evaluator in `src/services/deviceLifecycleTokenBootstrapDisabledPublicStatePlan.ts` plus deploy-time checks and production smoke expectations. Public token-bootstrap challenge/submit routes are mounted only in disabled auth-preflight mode; lifecycle token issuance is not enabled.

## Scope

This block sits after:

- native bootstrap cross-platform gate;
- mount-readiness;
- auth-preflight-only harness;
- implementation evidence;
- issuance-state guard.

It verifies the current public state:

```json
{
  "public_mount_state": "challenge_submit_public",
  "issuance_mode": "disabled"
}
```

The public route may be visible only because it still returns `bootstrap_not_enabled` and does not wire runtime issuance dependencies.

## Required Source Markers

A future disabled public candidate must include:

```text
/api/me/device-lifecycle/token-bootstrap
/api/me/device-lifecycle/token-bootstrap/challenges
createDeviceLifecycleTokenBootstrapAuthPreflightRouter
bootstrap_not_enabled
```

It must not include:

```text
deviceLifecycleTokenBootstrapRuntimeWiring
createDeviceLifecycleTokenBootstrapRuntimeRouter
createDeviceLifecycleTokenBootstrapRuntimeRouteDependencies
executeDeviceLifecycleTokenBootstrapChallengeApiRequestWithRuntimeServices
executeDeviceLifecycleTokenBootstrapSubmitApiRequestWithRuntimeServices
executeDeviceLifecycleTokenBootstrapTransaction
executeDeviceLifecycleTokenBootstrapTransactionForUser
executeDeviceLifecycleTokenBootstrapTransactionForUserWithPool
issueRuntimeDeviceLifecycleTokenBootstrapChallenge
issueDeviceLifecycleAppAuthToken
rotateDeviceLifecycleAppAuthToken
```

The current production server must remain free of token-bootstrap mount markers until the reviewed disabled public mount is intentionally deployed.

## Production Smoke Expectations

Current default smoke auto-detects mounted-disabled state:

```bash
npm run smoke:token-bootstrap-endpoint
```

That proves valid app-owned challenge/submit requests still return `bootstrap_not_enabled` when the server bundle is mounted-disabled. In rollback builds, the same command still accepts the unmounted `404 not_found` state.

To force the disabled public expectation, run:

```bash
PHANTOM_EXPECT_TOKEN_BOOTSTRAP_DISABLED=1 npm run smoke:token-bootstrap-endpoint
```

This future mode checks:

- missing auth returns `401/auth_required`;
- malformed app auth returns `401/auth_invalid`;
- Telegram auth artifacts are rejected;
- a temporary signing-capable smoke identity device can receive a short-lived app-owned token;
- valid app-owned auth against the challenge and submit paths returns `409/bootstrap_not_enabled`;
- temporary smoke rows and rate-limit keys are cleaned up.

## Rollback Commands

If the disabled public mount misbehaves:

```bash
cd /opt/phantom
systemctl restart phantom
npm run smoke:token-bootstrap-endpoint
```

For a reviewed rollback deploy, remove the token-bootstrap public mount from `src/api/server.ts`, redeploy the last known unmounted build, then verify the auto-detected unmounted state:

```bash
cd /opt/phantom
npm run smoke:token-bootstrap-endpoint
```

During a documented emergency only, the deploy-time plan preflight can be skipped with:

```bash
CHECK_TOKEN_BOOTSTRAP_DISABLED_PUBLIC_STATE=0
```

Do not use that override to enable token issuance. It only bypasses this plan check for emergency recovery.

## Deploy-Time Check

The check script lives in:

```text
scripts/check-token-bootstrap-disabled-public-state.js
```

It is exposed through:

```bash
npm run check:token-bootstrap-disabled-public-state
```

The script imports the compiled evaluator from:

```text
dist/services/deviceLifecycleTokenBootstrapDisabledPublicStatePlan.js
```

It verifies:

- `tests/fixtures/native-token-bootstrap-disabled-public-state-plan.v1.json` is canonical;
- current production remains safe in mounted-disabled state;
- a reference disabled public candidate can pass when issuance-state reports `ready_for_challenge_submit_with_issuance_disabled`;
- runtime issuance markers are rejected;
- a candidate cannot pass without issuance-state evaluation;
- smoke coverage for `PHANTOM_EXPECT_TOKEN_BOOTSTRAP_DISABLED=1` exists.

`npm run verify`, CI, and `scripts/deploy.sh` run this after the issuance-state check and before Mini App build/artifact work.

## Future Mount Rule

A future token-issuance mount must be a separate reviewed block. The current disabled mount may use only the auth-preflight router to expose the paths, and it must still return `bootstrap_not_enabled` after valid auth/body checks. It must not use runtime token-bootstrap wiring, transaction services, challenge issue services, token issue, or token rotation.
