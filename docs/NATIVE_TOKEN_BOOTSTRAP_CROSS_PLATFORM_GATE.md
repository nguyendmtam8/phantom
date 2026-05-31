# Native Token Bootstrap Cross-Platform Gate

This document defines the combined readiness gate for token-bootstrap route exposure.

Current status: implemented as a private, test-backed gate in `src/services/deviceLifecycleTokenBootstrapCrossPlatformGate.ts`. It allows the reviewed disabled auth-preflight mount, does not issue tokens, and does not replace the platform-specific contracts.

## Scope

The gate combines the shared native token-bootstrap contract with the platform adapter contracts:

- shared native token-bootstrap client contract;
- Android secure-storage adapter contract;
- Android local-auth signing/decrypt contract;
- iOS secure-storage/local-auth contract;
- desktop secure-storage/local-auth contract.

The intent is to prevent a future bootstrap route from being mounted after only one platform contract passes. The server must treat the whole cross-platform fixture set as a single pre-mount requirement.

## Required Fixtures

The gate requires these fixture files before public token-bootstrap exposure:

```text
tests/fixtures/native-token-bootstrap-client-contract.v1.json
tests/fixtures/android-secure-storage-adapter.v1.json
tests/fixtures/android-local-auth-signing-adapter.v1.json
tests/fixtures/ios-secure-storage-local-auth-adapter.v1.json
tests/fixtures/desktop-secure-storage-local-auth-adapter.v1.json
tests/fixtures/native-token-bootstrap-cross-platform-gate.v1.json
```

The gate fixture must stay canonical with:

```text
createDeviceLifecycleTokenBootstrapCrossPlatformGateFixtureSet()
```

## Readiness Checks

`evaluateDeviceLifecycleTokenBootstrapCrossPlatformGate()` returns `ready` only when:

- every required fixture set is present;
- every fixture kind matches the expected versioned kind;
- every shared ready platform contract evaluates as ready;
- every platform ready adapter evaluates as ready;
- every negative fixture preserves its expected typed issue statuses;
- Android secure-storage embeds the shared Android native contract;
- Android local-auth embeds the Android secure-storage ready fixture;
- iOS secure-storage/local-auth embeds the shared iOS native contract;
- desktop secure-storage/local-auth embeds the shared desktop native contract;
- public `server.ts` source has no runtime token-bootstrap issuance route references.

The evaluator is intentionally strict about fixture drift. A platform adapter can still be individually ready while being wired to the wrong shared platform contract; the cross-platform gate rejects that mismatch.

## Public Mount Gate

Runtime token-bootstrap issuance routes must remain unmounted while the gate reports `not_ready`.

The gate currently treats these public server references as forbidden before reviewed token issuance exposure:

```text
deviceLifecycleTokenBootstrapRuntimeWiring
deviceLifecycleTokenBootstrapRoutes
createDeviceLifecycleTokenBootstrapRouter
createDeviceLifecycleTokenBootstrapRuntimeRouter
```

Future token issuance route mounting must update this document, the gate tests, the token-bootstrap smoke script expectations, and the production deployment checklist in the same reviewed block.

## Deploy-Time Check

The deploy-time check script lives in:

```text
scripts/check-native-bootstrap-gate.js
```

It is exposed through:

```bash
npm run check:native-bootstrap-gate
```

The script imports the compiled gate from `dist/services/deviceLifecycleTokenBootstrapCrossPlatformGate.js`, so it must run after `npm run build`. It verifies the canonical gate fixture, evaluates every shared/platform fixture, and checks both `src/api/server.ts` and `dist/api/server.js` for runtime token-bootstrap issuance mount references.

`npm run verify` runs this check after backend build and before the token-bootstrap mount-readiness check, Mini App build, audit, and deploy artifact checks.

CI also exposes the gate as a named preflight step in `.github/workflows/verify.yml`:

```text
Build backend for native bootstrap gate
Run native bootstrap gate preflight
Run verification
```

Production deploys expose the same check explicitly in `scripts/deploy.sh` after local backend build and before static/deploy artifact preparation. The deploy check defaults to enabled and can be skipped only with:

```bash
CHECK_NATIVE_BOOTSTRAP_GATE=0
```

That override is reserved for documented emergencies.

After this gate passes, token-bootstrap runtime issuance is still not automatically mountable. The next required guard is `docs/NATIVE_TOKEN_BOOTSTRAP_MOUNT_READINESS.md`, which proves the current disabled auth-preflight route state and defines the explicit review evidence required for state changes. Future token issuance also requires `docs/NATIVE_TOKEN_BOOTSTRAP_IMPLEMENTATION_EVIDENCE.md`.

## Tests

Tests live in:

```text
tests/device-lifecycle-token-bootstrap-cross-platform-gate.test.ts
```

The tests verify:

- the cross-platform gate fixture is canonical;
- the current full fixture set evaluates as ready;
- missing platform fixtures fail closed;
- negative fixture status drift is detected;
- platform contract drift is detected;
- detached Android local-auth storage dependency is detected;
- public token-bootstrap runtime issuance references are detected;
- the gate service remains private and unmounted from `server.ts`.

Script wiring tests live in:

```text
tests/native-bootstrap-gate-script.test.ts
```

They verify the npm command, script syntax, verify-order placement, compiled-gate import, canonical fixture check, and public server source checks.
They also verify the named CI preflight step and the explicit deploy-script gate check.
