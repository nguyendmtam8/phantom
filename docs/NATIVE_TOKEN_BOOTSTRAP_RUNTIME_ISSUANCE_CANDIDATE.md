# Native Token Bootstrap Runtime Issuance Candidate

This document defines the reviewed guard for a future `runtime_issuance_candidate` block.

Current status: implemented as a private, test-backed evaluator in `src/services/deviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlan.ts` plus a deploy-time check script. Production remains `challenge_submit_public/disabled`: token-bootstrap paths are visible, but valid app-owned challenge/submit requests still return `bootstrap_not_enabled` and lifecycle token issuance is not enabled.

## Scope

This guard sits after:

- implementation evidence;
- issuance-state;
- disabled-public-state;
- mounted-disabled production smoke.

It does not mount runtime issuance. It only proves that a future candidate cannot move forward unless:

- current public server source is still free of runtime issuance markers;
- private runtime candidate source contains the expected auth, rate-limit, challenge, transaction, token issue/rotation, and encrypted linked-device delivery primitives;
- Telegram bridge auth markers are absent from the runtime candidate;
- implementation evidence evaluates as `ready`;
- disabled-public-state evaluates as `current_disabled_public_mount_ready`;
- current issuance-state evaluates as `ready_for_challenge_submit_with_issuance_disabled`;
- disabled production smoke, future production issuance smoke planning, and rollback language are documented.

## Required Runtime Candidate Markers

The private candidate source must include:

```text
createDeviceLifecycleTokenBootstrapRuntimeRouter
createDeviceLifecycleTokenBootstrapRuntimeRouteDependencies
DEVICE_LIFECYCLE_APP_AUTH_SCHEME
createDeviceLifecycleAppAuthenticator
createDeviceLifecycleAppAuthTokenResolver
createRedisDeviceLifecycleRateLimiter
executeDeviceLifecycleTokenBootstrapChallengeApiRequestWithRuntimeServices
executeDeviceLifecycleTokenBootstrapSubmitApiRequestWithRuntimeServices
issueRuntimeDeviceLifecycleTokenBootstrapChallenge
executeDeviceLifecycleTokenBootstrapTransactionForUser
executeDeviceLifecycleTokenBootstrapTransactionForUserWithPool
consumeDeviceLifecycleTokenBootstrapChallengeForPayload
issueDeviceLifecycleAppAuthToken
rotateDeviceLifecycleAppAuthToken
encryptDeviceLifecycleTokenDeliveryEnvelope
```

The current public server source must not include runtime issuance markers such as runtime router wiring, runtime challenge issue, submit executor, token-bootstrap transactions, token issue, or token rotation.

The candidate runtime source must not contain Telegram bridge auth markers:

```text
X-Init-Data
init_data
query.initData
req.query
Telegram.WebApp
```

Native token-bootstrap issuance must use app-owned lifecycle auth tokens only.

## Production Smoke And Rollback

Before any future enablement review, the current disabled smoke must stay green:

```bash
PHANTOM_EXPECT_TOKEN_BOOTSTRAP_DISABLED=1 npm run smoke:token-bootstrap-endpoint
```

A separate production issuance smoke must be added before enabling runtime issuance. That future production issuance smoke must prove, without printing plaintext tokens:

- missing/bad/Telegram auth is rejected;
- challenge issue requires active app-owned auth and rate limit;
- submit consumes only a fresh signed challenge;
- same-device token issue returns a bounded response only to the authenticated device;
- linked-device token delivery is encrypted to the target device and validates AAD;
- replay and rollback paths are idempotent and do not leak token material;
- cleanup removes smoke rows and Redis rate-limit keys.

If runtime issuance is ever deployed and misbehaves, rollback runtime issuance to challenge_submit_public/disabled by removing `createDeviceLifecycleTokenBootstrapRuntimeRouter()` from `src/api/server.ts`, restoring the disabled auth-preflight router, redeploying, restarting `phantom`, and proving:

```bash
PHANTOM_EXPECT_TOKEN_BOOTSTRAP_DISABLED=1 npm run smoke:token-bootstrap-endpoint
```

The emergency deploy override is:

```bash
CHECK_TOKEN_BOOTSTRAP_RUNTIME_ISSUANCE_CANDIDATE=0
```

Use it only for documented recovery. It must not be used to enable runtime issuance.

## Deploy-Time Check

The check script lives in:

```text
scripts/check-token-bootstrap-runtime-issuance-candidate.js
```

It is exposed through:

```bash
npm run check:token-bootstrap-runtime-issuance-candidate
```

The script imports the compiled evaluator from:

```text
dist/services/deviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlan.js
```

It verifies:

- `tests/fixtures/native-token-bootstrap-runtime-issuance-candidate-plan.v1.json` is canonical;
- production remains mounted-disabled, not runtime-enabled;
- private runtime candidate source contains the expected runtime primitives;
- Telegram bridge auth markers are rejected;
- implementation evidence, disabled-public-state, and issuance-state evaluations are required;
- smoke, operations, CI, verify, and deploy preflight markers are wired.

`npm run verify`, CI, and `scripts/deploy.sh` run this after the disabled-public-state check and before Mini App build/artifact work.
