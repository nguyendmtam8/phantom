# Native Token Bootstrap Production Issuance Smoke

This document defines the reviewed contract for the future `production_issuance_smoke_plan`.

Current status: implemented as a private, test-backed evaluator in `src/services/deviceLifecycleTokenBootstrapProductionIssuanceSmokePlan.ts` plus a deploy-time check script. Production remains `challenge_submit_public/disabled`: token-bootstrap paths are visible, but valid app-owned challenge/submit requests still return `bootstrap_not_enabled` and lifecycle token issuance is not enabled.

## Scope

This guard sits after the reviewed `runtime_issuance_candidate` plan. It still does not enable runtime issuance and does not add a runnable production issuance smoke script yet.

It proves that future enablement cannot move forward unless:

- the current public server source is still free of runtime issuance markers;
- the runtime issuance candidate evaluates as `runtime_issuance_candidate_plan_ready`;
- disabled-public-state evaluates as `current_disabled_public_mount_ready`;
- current issuance-state evaluates as `ready_for_challenge_submit_with_issuance_disabled`;
- the current disabled smoke still proves `PHANTOM_EXPECT_TOKEN_BOOTSTRAP_DISABLED=1 npm run smoke:token-bootstrap-endpoint`;
- the future production issuance smoke requirements are documented before any enabled issuance transition;
- native UX evidence planning is completed before any enabled issuance transition;
- verify, CI, deploy, and operations docs expose this plan as an explicit preflight.

## Future Smoke Script Contract

The future runnable script name is reserved as:

```text
smoke:token-bootstrap-issuance
scripts/smoke-token-bootstrap-issuance-endpoint.js
```

This script must not be added as a successful runnable check until runtime token issuance is intentionally enabled in a later reviewed block. When it is added, the smoke must prove all of the following without printing private material:

- missing, malformed, and Telegram bridge auth are rejected before token-bootstrap work starts;
- challenge issue requires active app-owned auth and rate limit;
- submit consumes only a fresh signed challenge;
- same-device token issue returns a bounded response only to the authenticated device;
- linked-device token delivery is encrypted to the target device and validates AAD;
- replay and rollback are idempotent;
- cleanup removes smoke rows and Redis rate-limit keys;
- the smoke must not print plaintext token material;
- log redaction is checked before the smoke is considered successful.

The smoke must create only temporary accounts/devices/tokens and must remove its database rows and Redis rate-limit keys before exit. It must fail closed if it cannot prove cleanup.

## Current Disabled Baseline

The disabled baseline remains mandatory before and after any future issuance work:

```bash
PHANTOM_EXPECT_TOKEN_BOOTSTRAP_DISABLED=1 npm run smoke:token-bootstrap-endpoint
```

This proves valid challenge/submit requests still return `bootstrap_not_enabled` while production remains disabled.

## Rollback

If runtime issuance is ever deployed and misbehaves, rollback runtime issuance to challenge_submit_public/disabled by restoring the disabled auth-preflight router in `src/api/server.ts`, redeploying, restarting `phantom`, and proving:

```bash
PHANTOM_EXPECT_TOKEN_BOOTSTRAP_DISABLED=1 npm run smoke:token-bootstrap-endpoint
```

The emergency preflight override is:

```bash
CHECK_TOKEN_BOOTSTRAP_PRODUCTION_ISSUANCE_SMOKE_PLAN=0
```

Use it only for documented recovery. It must not be used to enable runtime issuance.

## Deploy-Time Check

The check script lives in:

```text
scripts/check-token-bootstrap-production-issuance-smoke-plan.js
```

It is exposed through:

```bash
npm run check:token-bootstrap-production-issuance-smoke-plan
```

The script imports the compiled evaluator from:

```text
dist/services/deviceLifecycleTokenBootstrapProductionIssuanceSmokePlan.js
```

It verifies:

- `tests/fixtures/native-token-bootstrap-production-issuance-smoke-plan.v1.json` is canonical;
- production remains `challenge_submit_public/disabled`;
- current public server source still has no runtime issuance markers;
- the runtime issuance candidate guard is present and ready;
- disabled-public-state and issuance-state guards still report the current disabled production state;
- the current disabled smoke script still contains the disabled runtime guard;
- this document contains the future production issuance smoke contract;
- operations docs, CI, verify, and deploy preflights are wired.

`npm run verify`, CI, and `scripts/deploy.sh` run this after the runtime-issuance-candidate check. The native UX evidence plan check runs immediately after this guard and before Mini App build/artifact work.
