# Shared Contact Warning Protocol Core

This document is the Phase 1 guard for shared lifecycle `contact_warning` wire metadata.

Marker: `shared_contact_warning_protocol_core_phase_1_gate`

## Scope

`src/shared/contactWarningProtocolCore.ts` is the backend-compiled shared reference for:

- lifecycle `contact_warning` metadata parsing;
- applied lifecycle API response consumption for `device_activated`, `device_revoked`, and `replay`;
- platform-neutral UI model derivation for visible lifecycle contact warnings.

The shared core must match:

- `tests/fixtures/protocol-vectors.v1.json` `deviceLifecycleContactWarning`;
- current Mini App behavior in `mini-app/src/deviceLifecycleContactWarning.ts`;
- backend warning policy in `src/services/deviceLifecycleContactWarningPolicy.ts`.

## Non-Goals

This Phase 1 guard must not add:

- contact-warning inbox storage;
- platform action-adapter behavior;
- native platform reducers or UI declarations;
- server lifecycle mutation;
- token-bootstrap challenge, submit, issue, or rotate behavior;
- networking;
- persistent storage;
- Telegram auth consumption.

## Required Check

Run after backend build:

```bash
npm run check:shared-contact-warning-protocol-core
```

The check imports `dist/shared/contactWarningProtocolCore.js`, compares API consumption, warning parsing, UI models, and backend policy output against deterministic vectors, verifies malformed and silent-trust metadata rejection, scans the shared core for forbidden auth/network/runtime markers, and confirms the preflight is visible in `package.json`, `scripts/verify.js`, GitHub Actions, and `scripts/deploy.sh`.

## Phase Boundary

This guard extends Phase 1 from `docs/SECURITY_ROADMAP.md`. It is allowed to stabilize shared public lifecycle-warning metadata references. It is not allowed to enable runtime token issuance, public native lifecycle routes, contact-warning resolution side effects, or server-side trust mutation.
