# Native Token Bootstrap Protocol Package

Current status: implemented as a private, test-backed evaluator in `src/services/deviceLifecycleTokenBootstrapNativeProtocolPackage.ts` plus a single importable native protocol package declaration under `native/shared/token-bootstrap/tokenBootstrapNativeProtocolPackage.mjs`. Production remains `challenge_submit_public/disabled`.

Marker: native_protocol_package
Marker: shared native token-bootstrap protocol package

## Scope

This block creates a single importable native protocol package for future Android, iOS, and desktop clients. The package is declaration-only and exists so platform clients can converge on the same protocol refs before any runtime token issuance is enabled.

It is a single importable native protocol package that binds:

- signed lifecycle event expectations;
- token-bootstrap native client contract refs;
- token-delivery AAD refs;
- secure-storage and local-auth refs;
- runnable native UX harness refs;
- current runtime mount state refs.

The package is deliberately inert:

```text
challenge_submit_public/disabled
no network access
no production mutation
no public token issuance
```

It does not issue challenges, submit envelopes, issue lifecycle tokens, rotate lifecycle tokens, persist native storage, or call production services.

## Package Module

The checked package module is:

```text
native/shared/token-bootstrap/tokenBootstrapNativeProtocolPackage.mjs
```

It exports:

```text
TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_PACKAGE
loadTokenBootstrapNativeProtocolPackage()
```

`loadTokenBootstrapNativeProtocolPackage()` must return the declaration object directly. The declaration imports the checked Android, iOS, and desktop UX harness declarations and keeps them side-effect free.

## Required Checks

The package must prove:

- the combined cross-platform native bootstrap gate is ready;
- the runnable native UX harness is ready;
- Android, iOS, and desktop platform harness declarations are present exactly once;
- platform harness declarations match the checked native UX harness declarations;
- protocol vector refs include `protocol-vectors.v1.json`, native client contract fixtures, cross-platform gate fixtures, native UX harness fixtures, and production issuance smoke-plan fixtures;
- source module refs include the shared native client contract, cross-platform gate, native UX harness, token-bootstrap API contract, token-delivery envelope, and Mini App lifecycle protocol helper;
- runtime guards keep production in disabled public state and do not allow network access, production mutation, production secrets, or public token issuance.

## Deploy-Time Check

The check script lives in:

```text
scripts/check-token-bootstrap-native-protocol-package.js
```

It is exposed through:

```bash
npm run check:token-bootstrap-native-protocol-package
```

The script imports:

```text
dist/services/deviceLifecycleTokenBootstrapNativeProtocolPackage.js
native/shared/token-bootstrap/tokenBootstrapNativeProtocolPackage.mjs
```

It verifies:

- `tests/fixtures/native-token-bootstrap-native-protocol-package.v1.json` is canonical;
- the shared package `.mjs` module is importable with plain Node;
- the package runner returns its declaration;
- the cross-platform gate dependency is ready;
- the native UX harness dependency is ready;
- current public server source does not contain runtime token issuance markers;
- CI, full verify, deploy, and operations documentation expose the guard.

The deploy override:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_PACKAGE=0
```

is reserved for documented emergencies only. It must not be used to enable token issuance.
