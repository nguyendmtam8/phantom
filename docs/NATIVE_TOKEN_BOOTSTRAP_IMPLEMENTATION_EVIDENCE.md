# Native Token Bootstrap Implementation Evidence

This document defines the implementation-evidence registry required before future native token-bootstrap token issuance can be enabled for Android, iOS, or desktop clients.

Current status: implemented as a private, test-backed evaluator in `src/services/deviceLifecycleTokenBootstrapImplementationEvidence.ts` plus a deploy-time check script. Token-bootstrap challenge/submit routes are mounted only in disabled auth-preflight mode; this evidence gate does not issue lifecycle tokens.

## Scope

This guard sits after:

- the shared native-client contract;
- the Android, iOS, and desktop secure-storage/local-auth adapter contracts;
- the combined cross-platform gate;
- the mount-readiness and auth-preflight-only harness.

It answers a stricter question: do the real platform implementations point to concrete evidence that they are ready for token issuance?

The canonical fixture is a compatibility fixture for the registry contract, not proof that production Android/iOS/desktop apps already exist.

## Required Evidence

Every platform entry must cover:

- `secure_storage`: platform keystore/vault use, no plaintext at rest, no cloud sync, backup exclusion, non-exportable private keys, and no secret logging.
- `local_auth`: fresh per-use local confirmation, no silent signing, no background approval, visible challenge context, and signing only after local auth.
- `linked_device_decrypt`: target-device-only decrypt, AAD/context validation, local auth before decrypt, no requester plaintext exposure, and immediate secure-storage persistence.
- `release`: signed release, green CI, green negative tests, and reviewed release evidence.

Every category must include concrete non-secret references:

```text
implementation_ref
test_ref
test_command
passed_at
artifact_ref
reviewed_by
```

`passed_at` must be an ISO timestamp with millisecond precision and a `Z` suffix.

## Public Route Guard

The evaluator can also inspect public server source or compiled server output. It rejects token-bootstrap mount markers while token issuance is not enabled:

```text
deviceLifecycleTokenBootstrapRoutes
deviceLifecycleTokenBootstrapRuntimeWiring
createDeviceLifecycleTokenBootstrapRouter
createDeviceLifecycleTokenBootstrapRuntimeRouter
/api/me/device-lifecycle/token-bootstrap
```

This keeps implementation evidence separate from public exposure. A ready evidence registry is necessary for future issuance, but it is not sufficient by itself to mount routes or issue tokens.

## Deploy-Time Check

The check script lives in:

```text
scripts/check-token-bootstrap-implementation-evidence.js
```

It is exposed through:

```bash
npm run check:token-bootstrap-implementation-evidence
```

The script imports the compiled evaluator from:

```text
dist/services/deviceLifecycleTokenBootstrapImplementationEvidence.js
```

It verifies:

- `tests/fixtures/native-token-bootstrap-implementation-evidence.v1.json` is canonical;
- the reference registry evaluates as ready;
- missing platform evidence is rejected;
- public token-bootstrap runtime issuance markers are rejected.

`npm run verify`, CI, and `scripts/deploy.sh` run this after backend build, the native bootstrap gate, and mount-readiness. The issuance-state check runs immediately after this guard.

The deploy override:

```bash
CHECK_TOKEN_BOOTSTRAP_IMPLEMENTATION_EVIDENCE=0
```

is reserved for documented emergencies only.

## Tests

Tests live in:

```text
tests/device-lifecycle-token-bootstrap-implementation-evidence.test.ts
```

They verify:

- canonical fixture generation;
- complete Android/iOS/desktop evidence is accepted;
- missing category evidence is rejected;
- blank evidence references and invalid timestamps are rejected;
- weak secure-storage, local-auth, linked-device decrypt, and release flags are rejected;
- unsupported and duplicate platform entries are rejected;
- public token-bootstrap runtime issuance references are rejected;
- the check script, npm command, CI step, verify step, and deploy preflight are wired;
- the service remains private and unmounted from `server.ts`.

## Future Issuance Rule

A future token-issuance block must not enable challenge issue, submit execution, token issue, or token rotation unless:

- this implementation-evidence registry passes for Android, iOS, and desktop;
- the evidence points to real platform implementation/test/release artifacts;
- `docs/NATIVE_TOKEN_BOOTSTRAP_ISSUANCE_STATE.md` declares the reviewed target state and `npm run check:token-bootstrap-issuance-state` passes;
- `docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_UX_EVIDENCE.md` declares the reviewed native UX evidence and `npm run check:token-bootstrap-native-ux-evidence-plan` passes;
- `docs/NATIVE_TOKEN_BOOTSTRAP_MOUNT_READINESS.md` is updated for the new mount state;
- production smoke checks are updated and run after deploy;
- the change is reviewed as a separate block from the current auth-preflight-only state.
