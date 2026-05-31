# Phantom Operations Runbook

This runbook covers local verification, deployment, VPS hardening, health checks, and incident actions.

## Local Verification

Run before deploying:

```bash
npm test
npm run build
npm run build:mini-app
npm audit --omit=dev
npm run check:native-bootstrap-gate
npm run check:token-bootstrap-mount-readiness
npm run check:token-bootstrap-implementation-evidence
npm run check:token-bootstrap-issuance-state
npm run check:token-bootstrap-disabled-public-state
npm run check:token-bootstrap-runtime-issuance-candidate
npm run check:token-bootstrap-production-issuance-smoke-plan
npm run check:token-bootstrap-native-ux-evidence-plan
npm run check:token-bootstrap-native-ux-artifacts
npm run check:token-bootstrap-native-ux-harness
npm run check:token-bootstrap-native-protocol-package
npm run check:token-bootstrap-native-protocol-adapters
npm run check:token-bootstrap-native-local-confirmation-prototype
npm run check:token-bootstrap-native-local-confirmation-state-machine
npm run check:token-bootstrap-native-local-confirmation-reducer
npm run check:token-bootstrap-android-local-confirmation-screen
npm run check:token-bootstrap-ios-local-confirmation-screen
npm run check:token-bootstrap-desktop-local-confirmation-screen
npm run check:token-bootstrap-native-local-confirmation-sdk-boundary
npm run check:token-bootstrap-android-local-confirmation-ui-module
npm run check:token-bootstrap-ios-local-confirmation-ui-module
npm run check:token-bootstrap-desktop-local-confirmation-ui-module
npm run check:token-bootstrap-native-local-confirmation-runtime-package
npm run check:token-bootstrap-native-local-confirmation-bridge-adapters
npm run check:token-bootstrap-native-local-confirmation-bridge-api-stubs
npm run check:token-bootstrap-native-local-confirmation-bridge-api-scenario-harness
npm run check:token-bootstrap-native-local-confirmation-bridge-api-payload-fixtures
npm run check:token-bootstrap-native-local-confirmation-bridge-api-adapter-facade
npm run check:native-mobile-expo-scaffold-contract
npm run check:native-mobile-expo-typecheck
npm run check:native-android-development-build-readiness
npm run check:native-android-eas-upload-hygiene
npm run check:native-android-eas-build-handoff
npm run check:native-android-build-evidence-template
npm run check:deploy-artifacts
```

Or run the full verification wrapper:

```bash
npm run verify
```

CI mirrors this wrapper in `.github/workflows/verify.yml`. A clean CI run installs root, Mini App, and mobile dependencies before running `npm run verify`.

`npm run verify` includes `npm run check:native-android-eas-build-handoff` after the local Android development-build readiness and EAS upload hygiene checks. That handoff is local-only: it prints the approval boundary and reviewed EAS Android development APK command, but it does not run EAS, bind the project, upload source, install an APK, start Metro, launch a dev client, enable native runtime, issue tokens, or target production. CI exposes the mobile scaffold, Android readiness, EAS upload hygiene, and Android EAS build handoff checks as named preflight steps too.

`npm run verify` also includes the native Android build evidence template preflight. That check is for post-build review only: it accepts redacted metadata refs after an approved EAS Android development APK build and rejects APK/AAB/IPA paths, download URLs, build logs, keystores, signing keys, private keys, env data, credentials, Firebase config, tokens, production profile/channel drift, install, dev-client launch, native runtime, network, token issuance, media capture, and production readiness. It does not import artifacts or logs.

`npm run verify` includes `npm run check:native-bootstrap-gate` after backend build. That check imports the compiled cross-platform native bootstrap gate from `dist/`, verifies canonical native/platform fixtures, allows the reviewed disabled auth-preflight mount, and rejects runtime token-bootstrap route/issuance wiring. CI also runs the same command as a named preflight step before the full verify wrapper so the gate is visible in workflow logs.

`npm run verify` also includes `npm run check:token-bootstrap-mount-readiness` after the native bootstrap gate. That check imports the compiled mount-readiness evaluator from `dist/`, verifies the canonical mount-readiness fixture, proves the current token-bootstrap public state is reviewed disabled auth-preflight, and proves state transitions remain blocked without explicit review evidence. CI exposes this as a named preflight step too.

`npm run verify` also includes `npm run check:token-bootstrap-implementation-evidence` after mount-readiness. That check imports the compiled implementation-evidence evaluator from `dist/`, verifies the canonical fixture, checks a reference registry, rejects missing platform evidence, and rejects public token-bootstrap runtime issuance markers. CI exposes this as a named preflight step too.

`npm run verify` also includes `npm run check:token-bootstrap-issuance-state` after implementation-evidence. That check imports the compiled issuance-state evaluator from `dist/`, verifies the canonical fixture, proves current production is `challenge_submit_public/disabled`, rejects public transaction/token markers, and blocks enabled issuance without explicit transition evidence. CI exposes this as a named preflight step too.

`npm run verify` also includes `npm run check:token-bootstrap-disabled-public-state` after issuance-state. That check imports the compiled disabled-public-state plan evaluator from `dist/`, verifies the canonical fixture, proves current production is the reviewed mounted-disabled state, proves challenge/submit can only return `bootstrap_not_enabled`, checks disabled-mode production smoke expectations and rollback commands, and rejects runtime token issue, rotation, transaction, challenge issuer, submit executor, or runtime wiring markers. CI exposes this as a named preflight step too.

`npm run verify` also includes `npm run check:token-bootstrap-runtime-issuance-candidate` after disabled-public-state. That check imports the compiled runtime-issuance-candidate evaluator from `dist/`, verifies the canonical fixture, proves production remains `challenge_submit_public/disabled`, checks private runtime candidate primitives, rejects Telegram bridge auth markers, and requires implementation evidence, disabled-public-state, issuance-state, smoke, operations, CI, verify, and deploy markers. CI exposes this as a named preflight step too.

`npm run verify` also includes `npm run check:token-bootstrap-production-issuance-smoke-plan` after runtime-issuance-candidate. That check imports the compiled production-issuance-smoke-plan evaluator from `dist/`, verifies the canonical fixture, proves production remains `challenge_submit_public/disabled`, requires the runtime issuance candidate guard, keeps the disabled smoke baseline, and requires future production smoke coverage for challenge issue, submit, same-device issue, linked-device encrypted delivery, replay, rollback, cleanup, log redaction, and no plaintext token material. CI exposes this as a named preflight step too.

`npm run verify` also includes `npm run check:token-bootstrap-native-ux-evidence-plan` after production-issuance-smoke-plan. That check imports the compiled native-ux-evidence-plan evaluator from `dist/`, verifies the canonical fixture, proves production remains `challenge_submit_public/disabled`, requires implementation evidence and production smoke planning, and checks Android/iOS/desktop local confirmation UX, linked-device token decrypt UX, recovery/rollback UX, and release-test artifacts before any enabled issuance transition. CI exposes this as a named preflight step too.

`npm run verify` also includes `npm run check:token-bootstrap-native-ux-artifacts` after native-ux-evidence-plan. That check imports the compiled native UX artifact-set evaluator from `dist/`, verifies the canonical fixture, proves production remains `challenge_submit_public/disabled`, requires the native UX evidence plan, and checks the Android/iOS/desktop UX artifact files under `native/` before any enabled issuance transition. CI exposes this as a named preflight step too.

`npm run verify` also includes `npm run check:token-bootstrap-native-ux-harness` after native-ux-artifacts. That check imports the compiled native UX harness evaluator from `dist/`, verifies the canonical fixture, imports Android/iOS/desktop `.mjs` harness declarations with plain Node, proves production remains `challenge_submit_public/disabled`, requires the native UX artifact-set guard, and verifies the declarations run without network access, production mutation, or public token issuance. CI exposes this as a named preflight step too.

`npm run verify` also includes `npm run check:token-bootstrap-native-protocol-package` after native-ux-harness. That check imports the compiled native protocol package evaluator from `dist/`, verifies the canonical fixture, imports the shared native token-bootstrap protocol package `.mjs` declaration with plain Node, requires the cross-platform gate and native UX harness readiness, proves production remains `challenge_submit_public/disabled`, and verifies the package is a single importable native protocol package with no network access, production mutation, persistent storage writes, or public token issuance. Marker: native_protocol_package. CI exposes this as a named preflight step too.

`npm run verify` also includes `npm run check:token-bootstrap-native-protocol-adapters` after native-protocol-package. That check imports the compiled native protocol adapters evaluator from `dist/`, verifies the canonical fixture, imports Android/iOS/desktop platform-local adapter `.mjs` declarations with plain Node, requires the shared native protocol package readiness, proves production remains `challenge_submit_public/disabled`, and verifies adapter declarations consume the shared native protocol package with no network access, production mutation, persistent storage writes, or public token issuance. Marker: native_protocol_adapters. CI exposes this as a named preflight step too.

`npm run verify` also includes `npm run check:token-bootstrap-native-local-confirmation-prototype` after native-protocol-adapters. That check imports the compiled native local-confirmation prototype evaluator from `dist/`, verifies the canonical fixture, imports Android/iOS/desktop platform-local native token-bootstrap prototype screen/SDK harness `.mjs` declarations with plain Node, requires native protocol adapters readiness, proves production remains `challenge_submit_public/disabled`, and verifies the local confirmation flow keeps no network access, no production mutation, no persistent storage writes, and no public token issuance. Marker: native_local_confirmation_prototype. CI exposes this as a named preflight step too.

`npm run verify` also includes `npm run check:token-bootstrap-native-local-confirmation-state-machine` after native-local-confirmation-prototype. That check imports the compiled native local-confirmation state-machine evaluator from `dist/`, verifies the canonical fixture, imports the shared native token-bootstrap local-confirmation state-machine harness `.mjs` declaration with plain Node, requires native local-confirmation prototype readiness, proves production remains `challenge_submit_public/disabled`, and validates allowed transitions between checked screen/SDK states without network access, production mutation, persistent storage writes, or public token issuance. Marker: native_local_confirmation_state_machine. CI exposes this as a named preflight step too.

`npm run verify` also includes `npm run check:token-bootstrap-native-local-confirmation-reducer` after native-local-confirmation-state-machine. That check imports the compiled native local-confirmation reducer evaluator from `dist/`, verifies the canonical fixture, imports the shared native token-bootstrap local-confirmation reducer/scenario harness `.mjs` declaration with plain Node, requires native local-confirmation state-machine readiness, proves production remains `challenge_submit_public/disabled`, and runs deterministic screen/SDK scenario traces without network access, production mutation, persistent storage writes, or public token issuance. Marker: native_local_confirmation_reducer_harness. CI exposes this as a named preflight step too.

`npm run verify` also includes `npm run check:token-bootstrap-android-local-confirmation-screen` after native-local-confirmation-reducer. That check imports the compiled Android local-confirmation screen evaluator from `dist/`, verifies the canonical fixture, imports the Android token-bootstrap local-confirmation screen `.mjs` declaration with plain Node, requires native local-confirmation reducer readiness, proves production remains `challenge_submit_public/disabled`, and checks Android `BiometricPrompt`, Android Keystore, visible challenge context, reducer scenario binding, rollback, no network access, no production mutation, no persistent storage writes, and no public token issuance. Marker: android_local_confirmation_screen_prototype. CI exposes this as a named preflight step too.

`npm run verify` also includes `npm run check:token-bootstrap-ios-local-confirmation-screen` after the Android local-confirmation screen check. That check imports the compiled iOS local-confirmation screen evaluator from `dist/`, verifies the canonical fixture, imports the iOS token-bootstrap local-confirmation screen `.mjs` declaration with plain Node, requires native local-confirmation reducer readiness, proves production remains `challenge_submit_public/disabled`, and checks iOS `LAContext`, iOS Keychain, Secure Enclave when available, visible challenge context, reducer scenario binding, rollback, no network access, no production mutation, no persistent storage writes, and no public token issuance. Marker: ios_local_confirmation_screen_prototype. CI exposes this as a named preflight step too.

`npm run verify` also includes `npm run check:token-bootstrap-desktop-local-confirmation-screen` after the iOS local-confirmation screen check. That check imports the compiled desktop local-confirmation screen evaluator from `dist/`, verifies the canonical fixture, imports the desktop token-bootstrap local-confirmation screen `.mjs` declaration with plain Node, requires native local-confirmation reducer readiness, proves production remains `challenge_submit_public/disabled`, and checks `DesktopLocalAuthPrompt`, desktop OS credential vault, Windows Hello, macOS LocalAuthentication, Linux explicit local confirmation, visible challenge context, reducer scenario binding, rollback, no network access, no production mutation, no persistent storage writes, and no public token issuance. Marker: desktop_local_confirmation_screen_prototype. CI exposes this as a named preflight step too.

`npm run verify` also includes `npm run check:token-bootstrap-native-local-confirmation-sdk-boundary` after the desktop local-confirmation screen check. That check imports the compiled native local-confirmation SDK boundary evaluator from `dist/`, verifies the canonical fixture, imports the shared native token-bootstrap local-confirmation SDK boundary `.mjs` declaration with plain Node, requires reducer plus Android/iOS/desktop screen readiness, proves production remains `challenge_submit_public/disabled`, and checks the shared native token-bootstrap local-confirmation SDK boundary exposes only local challenge-load, local-auth, reducer, local-only signing preview, encrypted-delivery preview, and rollback actions with no network access, no production mutation, no persistent storage writes, and no public token issuance. Marker: native_local_confirmation_sdk_boundary. CI exposes this as a named preflight step too.

`npm run verify` also includes `npm run check:token-bootstrap-android-local-confirmation-ui-module` after the native-local-confirmation-sdk-boundary check. That check imports the compiled Android local-confirmation UI module evaluator from `dist/`, verifies the canonical fixture, imports the Android `.mjs` declaration with plain Node, checks `native/android/token-bootstrap/TokenBootstrapLocalConfirmationModule.kt`, requires shared SDK boundary readiness and Android screen readiness, proves production remains `challenge_submit_public/disabled`, and checks the Android native local-confirmation UI module stub exposes only local Kotlin Android surfaces with no network access, no production mutation, no persistent storage writes, no submit action, and no public token issuance. Marker: android_local_confirmation_ui_module_stub. CI exposes this as a named preflight step too.

`npm run verify` also includes `npm run check:token-bootstrap-ios-local-confirmation-ui-module` after the Android local-confirmation UI module check. That check imports the compiled iOS local-confirmation UI module evaluator from `dist/`, verifies the canonical fixture, imports the iOS `.mjs` declaration with plain Node, checks `native/ios/token-bootstrap/TokenBootstrapLocalConfirmationModule.swift`, requires shared SDK boundary readiness and iOS screen readiness, proves production remains `challenge_submit_public/disabled`, and checks the iOS native local-confirmation UI module stub exposes only local Swift iOS surfaces with no network access, no production mutation, no persistent storage writes, no submit action, and no public token issuance. Marker: ios_local_confirmation_ui_module_stub. CI exposes this as a named preflight step too.

`npm run verify` also includes `npm run check:token-bootstrap-desktop-local-confirmation-ui-module` after the iOS local-confirmation UI module check. That check imports the compiled desktop local-confirmation UI module evaluator from `dist/`, verifies the canonical fixture, imports the desktop `.mjs` declaration with plain Node, checks `native/desktop/token-bootstrap/TokenBootstrapLocalConfirmationModule.ts`, requires shared SDK boundary readiness and desktop screen readiness, proves production remains `challenge_submit_public/disabled`, and checks the Desktop native local-confirmation UI module stub exposes only local TypeScript desktop surfaces with no network access, no production mutation, no persistent storage writes, no submit action, and no public token issuance. Marker: desktop_local_confirmation_ui_module_stub. CI exposes this as a named preflight step too.

`npm run verify` also includes `npm run check:token-bootstrap-native-local-confirmation-runtime-package` after the desktop local-confirmation UI module check. That check imports the compiled native local-confirmation runtime package evaluator from `dist/`, verifies the canonical fixture, imports the shared `.mjs` declaration with plain Node, requires shared SDK boundary readiness and Android/iOS/desktop UI module readiness, proves production remains `challenge_submit_public/disabled`, and checks the shared native local-confirmation runtime package boundary exposes only local runtime actions with no network access, no production mutation, no persistent storage writes, no submit action, and no public token issuance. Marker: native_local_confirmation_runtime_package. CI exposes this as a named preflight step too.

`npm run verify` also includes `npm run check:token-bootstrap-native-local-confirmation-bridge-adapters` after the native local-confirmation runtime package check. That check imports the compiled native local-confirmation bridge adapter evaluator from `dist/`, verifies the canonical fixture, imports Android/iOS/desktop bridge adapter `.mjs` declarations with plain Node, requires shared runtime package readiness, proves production remains `challenge_submit_public/disabled`, and checks the native runtime bridge adapter contract exposes only local in-process bridge callbacks with no network access, no production mutation, no persistent storage writes, no submit action, and no public token issuance. Marker: native_local_confirmation_bridge_adapter. CI exposes this as a named preflight step too.

`npm run verify` also includes `npm run check:token-bootstrap-native-local-confirmation-bridge-api-stubs` after the native local-confirmation bridge adapter check. That check imports the compiled native local-confirmation bridge API stub evaluator from `dist/`, verifies the canonical fixture, checks Android/iOS/desktop native bridge API stub files, requires the checked bridge adapter contract, proves production remains `challenge_submit_public/disabled`, and checks the API stubs expose only local callbacks with no network access, no production mutation, no persistent storage writes, no submit action, and no public token issuance. Marker: native_local_confirmation_bridge_api_stub. CI exposes this as a named preflight step too.

`npm run verify` also includes `npm run check:token-bootstrap-native-local-confirmation-bridge-api-scenario-harness` after the native local-confirmation bridge API stubs check. That check imports the compiled deterministic native bridge API scenario harness evaluator from `dist/`, verifies the canonical fixture, imports Android/iOS/desktop scenario harness declarations, requires checked bridge API stubs, proves production remains `challenge_submit_public/disabled`, and checks the callback trace is local-only and ordered through challenge read, local auth, local-only signing preview, encrypted-delivery preview, and rollback with no network access, no production mutation, no persistent storage writes, no submit action, and no public token issuance. Marker: native_local_confirmation_bridge_api_scenario_harness. CI exposes this as a named preflight step too.

`npm run verify` also includes `npm run check:token-bootstrap-native-local-confirmation-bridge-api-payload-fixtures` after the deterministic native bridge API scenario harness check. That check imports the compiled typed callback payload fixture evaluator from `dist/`, verifies the canonical fixture, imports Android/iOS/desktop payload fixture declarations, requires checked scenario harness readiness, proves production remains `challenge_submit_public/disabled`, and checks request/response payload kinds, required fields, local-only trace binding, no plaintext lifecycle token, no private key material, no Telegram bridge auth, no network access, no production mutation, no persistent storage writes, and no public token issuance. Marker: native_local_confirmation_bridge_api_payload_fixtures. CI exposes this as a named preflight step too.

`npm run verify` also includes `npm run check:token-bootstrap-native-local-confirmation-bridge-api-adapter-facade` after the typed native bridge API payload fixture check. That check imports the compiled typed platform bridge API adapter facade evaluator from `dist/`, verifies the canonical fixture, imports Android/iOS/desktop adapter facade declarations, requires checked payload fixture readiness, proves production remains `challenge_submit_public/disabled`, and checks adapter facade callback bindings mirror the typed payload trace with no plaintext lifecycle token, no private key material, no Telegram bridge auth, no network access, no production mutation, no persistent storage writes, and no public token issuance. Marker: native_local_confirmation_bridge_api_adapter_facade. CI exposes this as a named preflight step too.

`npm run verify` also includes `npm run check:token-bootstrap-native-local-confirmation-bridge-api-replay-idempotency-harness` after the typed platform bridge API adapter facade check. That check imports the compiled typed native bridge API replay/idempotency harness evaluator from `dist/`, verifies the canonical fixture, imports Android/iOS/desktop replay harness declarations, requires checked adapter facade readiness, proves production remains `challenge_submit_public/disabled`, and checks duplicate local callbacks keep no submit on replay, no mutation on replay, no token material on replay, no plaintext lifecycle token, no private key material, no Telegram bridge auth, no network access, no production mutation, and no public token issuance. Marker: native_local_confirmation_bridge_api_replay_idempotency_harness. CI exposes this as a named preflight step too.

`npm run verify` also includes `npm run check:token-bootstrap-native-local-confirmation-bridge-api-failure-rollback-harness` after the typed native bridge API replay/idempotency harness check. That check imports the compiled typed native bridge API failure/rollback harness evaluator from `dist/`, verifies the canonical fixture, imports Android/iOS/desktop failure harness declarations, requires checked replay/idempotency harness readiness, proves production remains `challenge_submit_public/disabled`, and checks local-auth cancel, stale challenge, signing-preview failure, encrypted-delivery failure, and rollback paths keep rollback required, rollback idempotent, submit blocked, mutation blocked, token issuance blocked, token material redacted, no plaintext lifecycle token, no private key material, no Telegram bridge auth, no network access, and no public token issuance. Marker: native_local_confirmation_bridge_api_failure_rollback_harness. CI exposes this as a named preflight step too.

If deploy scripts were changed, validate on Linux:

```bash
bash -n scripts/deploy.sh
bash -n scripts/harden-vps.sh
bash -n scripts/harden-nginx.sh
bash -n scripts/check-production-nginx.sh
bash -n scripts/install-nginx-smoke-timer.sh
bash -n scripts/notify-smoke-failure.sh
bash -n scripts/check-production-secrets.sh
bash -n scripts/harden-log-retention.sh
bash -n scripts/check-log-retention.sh
bash -n scripts/rotate-postgres-password.sh
bash -n scripts/setup-vps.sh
```

On Windows without WSL, run shell syntax checks on the VPS or another Linux environment.

## Deployment

Primary deploy script:

```bash
bash scripts/deploy.sh
```

The script:

1. Runs local `npm run verify` unless `VERIFY_BEFORE_DEPLOY=0` is set.
2. Builds the Mini App with `npm run build:mini-app`.
3. Builds the backend locally.
4. Runs `npm run check:native-bootstrap-gate` unless `CHECK_NATIVE_BOOTSTRAP_GATE=0` is set.
5. Runs `npm run check:token-bootstrap-mount-readiness` unless `CHECK_TOKEN_BOOTSTRAP_MOUNT_READINESS=0` is set.
6. Runs `npm run check:token-bootstrap-implementation-evidence` unless `CHECK_TOKEN_BOOTSTRAP_IMPLEMENTATION_EVIDENCE=0` is set.
7. Runs `npm run check:token-bootstrap-issuance-state` unless `CHECK_TOKEN_BOOTSTRAP_ISSUANCE_STATE=0` is set.
8. Runs `npm run check:token-bootstrap-disabled-public-state` unless `CHECK_TOKEN_BOOTSTRAP_DISABLED_PUBLIC_STATE=0` is set.
9. Runs `npm run check:token-bootstrap-runtime-issuance-candidate` unless `CHECK_TOKEN_BOOTSTRAP_RUNTIME_ISSUANCE_CANDIDATE=0` is set.
10. Runs `npm run check:token-bootstrap-production-issuance-smoke-plan` unless `CHECK_TOKEN_BOOTSTRAP_PRODUCTION_ISSUANCE_SMOKE_PLAN=0` is set.
11. Runs `npm run check:token-bootstrap-native-ux-evidence-plan` unless `CHECK_TOKEN_BOOTSTRAP_NATIVE_UX_EVIDENCE_PLAN=0` is set.
12. Runs `npm run check:token-bootstrap-native-ux-artifacts` unless `CHECK_TOKEN_BOOTSTRAP_NATIVE_UX_ARTIFACTS=0` is set.
13. Runs `npm run check:token-bootstrap-native-ux-harness` unless `CHECK_TOKEN_BOOTSTRAP_NATIVE_UX_HARNESS=0` is set.
14. Runs `npm run check:token-bootstrap-native-protocol-package` unless `CHECK_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_PACKAGE=0` is set.
15. Runs `npm run check:token-bootstrap-native-protocol-adapters` unless `CHECK_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_ADAPTERS=0` is set.
16. Runs `npm run check:token-bootstrap-native-local-confirmation-prototype` unless `CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_PROTOTYPE=0` is set.
17. Runs `npm run check:token-bootstrap-native-local-confirmation-state-machine` unless `CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_STATE_MACHINE=0` is set.
18. Runs `npm run check:token-bootstrap-native-local-confirmation-reducer` unless `CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_REDUCER=0` is set.
19. Runs `npm run check:token-bootstrap-android-local-confirmation-screen` unless `CHECK_TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_SCREEN=0` is set.
20. Runs `npm run check:token-bootstrap-ios-local-confirmation-screen` unless `CHECK_TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_SCREEN=0` is set.
21. Runs `npm run check:token-bootstrap-desktop-local-confirmation-screen` unless `CHECK_TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_SCREEN=0` is set.
22. Runs `npm run check:token-bootstrap-native-local-confirmation-sdk-boundary` unless `CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_SDK_BOUNDARY=0` is set.
23. Runs `npm run check:token-bootstrap-android-local-confirmation-ui-module` unless `CHECK_TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_UI_MODULE=0` is set.
24. Runs `npm run check:token-bootstrap-ios-local-confirmation-ui-module` unless `CHECK_TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_UI_MODULE=0` is set.
25. Runs `npm run check:token-bootstrap-desktop-local-confirmation-ui-module` unless `CHECK_TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_UI_MODULE=0` is set.
26. Recreates `static/` from `mini-app/dist`.
27. Runs deploy artifact checks.
28. Syncs a clean project set to the VPS.
29. Installs production dependencies.
30. Applies VPS hardening.
31. Runs production secret hygiene checks unless `CHECK_PRODUCTION_SECRETS=0` is set.
32. Runs production log-retention checks unless `CHECK_LOG_RETENTION=0` is set.
33. Restarts `phantom`.
34. Runs a local health check.

`VERIFY_BEFORE_DEPLOY=0` is intended only for documented emergency deploys. `CHECK_NATIVE_BOOTSTRAP_GATE=0`, `CHECK_TOKEN_BOOTSTRAP_MOUNT_READINESS=0`, `CHECK_TOKEN_BOOTSTRAP_IMPLEMENTATION_EVIDENCE=0`, `CHECK_TOKEN_BOOTSTRAP_ISSUANCE_STATE=0`, `CHECK_TOKEN_BOOTSTRAP_DISABLED_PUBLIC_STATE=0`, `CHECK_TOKEN_BOOTSTRAP_RUNTIME_ISSUANCE_CANDIDATE=0`, `CHECK_TOKEN_BOOTSTRAP_PRODUCTION_ISSUANCE_SMOKE_PLAN=0`, `CHECK_TOKEN_BOOTSTRAP_NATIVE_UX_EVIDENCE_PLAN=0`, `CHECK_TOKEN_BOOTSTRAP_NATIVE_UX_ARTIFACTS=0`, `CHECK_TOKEN_BOOTSTRAP_NATIVE_UX_HARNESS=0`, `CHECK_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_PACKAGE=0`, `CHECK_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_ADAPTERS=0`, `CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_PROTOTYPE=0`, `CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_STATE_MACHINE=0`, `CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_REDUCER=0`, `CHECK_TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_SCREEN=0`, `CHECK_TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_SCREEN=0`, `CHECK_TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_SCREEN=0`, `CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_SDK_BOUNDARY=0`, `CHECK_TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_UI_MODULE=0`, `CHECK_TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_UI_MODULE=0`, and `CHECK_TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_UI_MODULE=0` are matching emergency overrides for the explicit token-bootstrap deploy preflights. A normal production deploy should fail before sync if tests, builds, the native bootstrap gate, mount-readiness, implementation evidence, issuance-state, disabled-public-state plan, runtime-issuance-candidate plan, production-issuance-smoke-plan, native-ux-evidence-plan, native-ux-artifacts, native-ux-harness, native-protocol-package, native-protocol-adapters, native-local-confirmation-prototype, native-local-confirmation-state-machine, native-local-confirmation-reducer, android-local-confirmation-screen, ios-local-confirmation-screen, desktop-local-confirmation-screen, native-local-confirmation-sdk-boundary, android-local-confirmation-ui-module, ios-local-confirmation-ui-module, desktop-local-confirmation-ui-module, audit, or deploy-artifact checks fail.

For VPS shells where `npm` is not present in the default SSH `PATH`, `scripts/deploy.sh` falls back to `/root/.hermes/node/bin/node` with the bundled npm CLI.

Sensitive files are excluded from sync:

- `.env`;
- `.env.*`;
- `docker-compose.yml`;
- `docker-compose.override.yml`;
- `backups`;
- archives;
- SQL dumps;
- `node_modules`;
- generated build folders.

## Production VPS State

Expected production shape:

- project directory: `/opt/phantom`;
- service user: `phantom`;
- service unit: `phantom.service`;
- runtime node copy: `/opt/phantom-runtime/node`;
- env file: `/opt/phantom/.env`;
- env permissions: `600`;
- env owner: `phantom:phantom`;
- nginx reverse proxy;
- PostgreSQL bound to localhost;
- Redis bound to localhost;
- coturn for TURN/TURNS.
- bounded journald/app/nginx log retention.

Fresh `scripts/setup-vps.sh` installs generate a random PostgreSQL password when `POSTGRES_PASSWORD` is not provided and save the root-only setup hint in `/root/phantom-generated-db.env`.

Expected systemd hardening:

- `User=phantom`;
- `Group=phantom`;
- `NoNewPrivileges=yes`;
- `PrivateTmp=yes`;
- `PrivateDevices=yes`;
- `ProtectSystem=strict`;
- `ProtectHome=yes`;
- empty capability sets.

## Health Checks

Local service health:

```bash
curl -s http://localhost:3001/api/health
```

Service status:

```bash
systemctl is-active phantom
systemctl status phantom --no-pager
```

Recent logs:

```bash
journalctl -u phantom -n 50 --no-pager
```

Production should keep `PHANTOM_METADATA_LOGS` unset or false. Enable it only for short, targeted incident debugging because it allows user/session/call identifiers in app logs.

Expected healthy startup includes:

- Redis connected;
- database schema initialized;
- WebSocket server attached;
- API listening;
- bot polling started.

## Hardening Script

Run as root on the VPS:

```bash
cd /opt/phantom
bash scripts/harden-vps.sh
systemctl restart phantom
```

The script:

- creates the service user if missing;
- fixes `.env` owner and permissions;
- fixes `/etc/turnserver.conf` owner and permissions when coturn is installed;
- removes group/world write bits under the project;
- copies Node out of `/root` when needed;
- rewrites the systemd unit with sandboxing;
- applies log-retention hardening when `scripts/harden-log-retention.sh` is available;
- reloads systemd.

## Log Retention And Metadata Logging

Run as root on the VPS:

```bash
cd /opt/phantom
bash scripts/harden-log-retention.sh
bash scripts/check-log-retention.sh
```

`scripts/harden-log-retention.sh` writes a Phantom journald drop-in with 1-day retention, keeps app logs on hourly 24-rotation logrotate, and caps nginx logrotate to 3 daily rotations. It does not read or print log contents.

`scripts/check-log-retention.sh` verifies:

- `PHANTOM_METADATA_LOGS` is disabled;
- journald retention and compression settings exist;
- Phantom app logs rotate hourly and are compressed;
- nginx log retention is bounded and compressed;
- coturn logs through syslog/journal with stdout logging disabled when `/etc/turnserver.conf` exists.

TURN logs are covered by journald retention because the coturn setup uses `syslog` and `no-stdout-log`.

## nginx Sensitive Path Hardening

Run as root on the VPS:

```bash
cd /opt/phantom
bash scripts/harden-nginx.sh
```

The script writes `/etc/nginx/snippets/phantom-deny-sensitive.conf`, includes it in the Phantom nginx server blocks when missing, validates nginx config, and reloads nginx.

It denies `.env`, `.env.*`, `dot-env*`, `turnserver.conf`, backup paths, SQL dumps, and archive extensions before those requests reach the app. Expected public behavior for these paths is `404`.

Production verification on 2026-05-21 confirmed:

- `/.env`, `/.env.example`, `/backups/test.sql`, `/backup/test.sql`, `/turnserver.conf`, `/phantom-deploy.tar.gz`, and `/dump.sql` returned `404` through HTTPS nginx.
- `/api/health` returned `200` through HTTPS nginx.
- nginx and `phantom` services remained active after reload.

After nginx, certbot, proxy, or deploy changes, run the production smoke check on the VPS:

```bash
cd /opt/phantom
bash scripts/check-production-nginx.sh
```

The default check expects HTTPS nginx on port `8443`, HTTP nginx on port `80`, denied sensitive paths returning `404`, HTTPS `/api/health` returning `200`, and HTTP `/api/health` returning `301`. Override with `DOMAIN`, `HTTPS_PORT`, `HTTP_PORT`, `EXPECTED_DENY_CODE`, `EXPECTED_HTTPS_HEALTH_CODE`, or `EXPECTED_HTTP_HEALTH_CODE` when the production nginx shape changes.

Scheduled production smoke check:

```bash
cd /opt/phantom
bash scripts/install-nginx-smoke-timer.sh
systemctl list-timers phantom-nginx-smoke.timer
journalctl -u phantom-nginx-smoke.service -n 50 --no-pager
```

The timer runs `scripts/check-production-nginx.sh` daily at `04:17` with a randomized delay. It is installed by `scripts/deploy.sh` unless `INSTALL_NGINX_SMOKE_TIMER=0` is set for the deploy command. Override `ON_CALENDAR`, `RANDOMIZED_DELAY_SEC`, `RUN_NOW`, or `SERVICE_USER` when installing manually.

Failed smoke-check alerting:

```bash
cat >/etc/phantom-alert.env <<'EOF'
PHANTOM_ALERT_WEBHOOK_URL=https://example.invalid/webhook
# or:
# PHANTOM_ALERT_TELEGRAM_BOT_TOKEN=123456:replace-me
# PHANTOM_ALERT_TELEGRAM_CHAT_ID=123456789
EOF
chmod 600 /etc/phantom-alert.env

cd /opt/phantom
bash scripts/install-nginx-smoke-timer.sh
systemctl cat phantom-nginx-smoke.service
systemctl cat phantom-nginx-smoke-alert@.service
```

`scripts/install-nginx-smoke-timer.sh` wires `OnFailure=phantom-nginx-smoke-alert@%n.service`. `scripts/notify-smoke-failure.sh` sends a compact alert with host, failed unit, systemd status, and recent smoke-check logs. If no alert destination is configured, the alert unit exits successfully and records that state in journal.

## WebRTC Live Smoke

After WebSocket auth, session join, WebRTC signaling, TURN/STUN, Telegram Mini App framing, or media permission changes, run a two-user live smoke with two different Telegram users in the same session.

For non-technical testers, use `docs/LIVE_SMOKE_TESTER_GUIDE.md` first. It covers the current session, message, attachment, call-control, and diagnostics checklist without requiring browser console access.

Both clients should join voice/video, then capture only the local redacted smoke buffer from each browser console:

```js
JSON.stringify(window.__PHANTOM_WEBRTC_SMOKE__.snapshot(), null, 2)
```

Save the two JSON arrays as local files and validate them:

```bash
npm run check:webrtc-live-smoke-log -- client-a.json client-b.json
```

The checker requires both clients to reach `voice_joined`, combined offer/answer/ICE signaling, a connected WebRTC state, and remote audio/video tracks. Connected Mini App reports also include redacted `latency_stats` with RTT, audio jitter, audio/video loss, video FPS/resolution, connection type, and quality for audio/video latency triage. It rejects snapshots that contain SDP, raw ICE candidate material, Telegram auth payloads, private/key/token fields, or IP-looking values. If the check fails, collect browser console errors from both clients and inspect whether the missing step is signaling, ICE/TURN, permissions, or remote track attachment.

## TURN Operations

coturn setup script:

```bash
TURN_REALM=example.com \
TURN_SHARED_SECRET="<same as .env>" \
PUBLIC_IP="<server-ip>" \
bash scripts/setup-coturn.sh
```

The TURN shared secret in `/etc/turnserver.conf` must match `TURN_SHARED_SECRET` in `.env`.

Production secret hygiene check:

```bash
cd /opt/phantom
bash scripts/check-production-secrets.sh
```

The check verifies `.env` ownership and mode, required secret presence, disabled metadata logs, `/etc/turnserver.conf` permissions, and production `docker-compose.yml` permissions without printing secret values.

When rotating TURN secret:

1. Generate a new strong secret.
2. Update `.env`.
3. Update `/etc/turnserver.conf`.
4. Restart coturn.
5. Restart Phantom.
6. Test `/api/turn-credentials`.

For full rotation procedures, see `docs/SECRET_ROTATION.md`.

## Lifecycle Endpoint Smoke

After lifecycle endpoint auth, route, executor, rate-limit, or fanout changes on production:

```bash
cd /opt/phantom
npm run smoke:lifecycle-endpoint
```

The smoke helper creates a temporary signing-capable identity device, issues a short-lived lifecycle token through the private service, checks missing/bad/Telegram auth failures, malformed-body handling, and Redis rate limiting, then deletes the smoke user/device/token rows and Redis rate-limit key. It must not print the plaintext token.

## Token Bootstrap Smoke

After token-bootstrap contract, native-client contract, route, executor, runtime wiring, smoke script, or mount-state changes on production:

```bash
cd /opt/phantom
npm run smoke:token-bootstrap-endpoint
```

Default mode auto-detects the built server bundle. In an unmounted rollback build it requires `404 not_found`; in the current mounted-disabled build it checks missing auth, malformed app auth, Telegram auth rejection, and valid app-owned auth returning `409/bootstrap_not_enabled`. To force auth-preflight-only mode, run:

```bash
PHANTOM_EXPECT_TOKEN_BOOTSTRAP_MOUNTED=1 npm run smoke:token-bootstrap-endpoint
```

Mounted-preflight mode checks missing auth, malformed app auth, and Telegram auth artifacts fail as `401` before any bootstrap work.

For the current reviewed `challenge_submit_public/disabled` mount, run:

```bash
PHANTOM_EXPECT_TOKEN_BOOTSTRAP_DISABLED=1 npm run smoke:token-bootstrap-endpoint
```

Mounted-disabled mode first repeats auth preflight failures, then creates a temporary signing-capable smoke device, issues a private app-owned lifecycle token, and requires both the challenge and submit paths to return `409/bootstrap_not_enabled` for valid app-owned auth. It must clean up the smoke user/device/token rows and rate-limit keys without printing plaintext token material.

## Token Bootstrap Mount Readiness

After token-bootstrap contract, native-client contract, route, executor, runtime wiring, smoke script, CI/deploy preflight, or mount-state changes on production:

```bash
cd /opt/phantom
npm run check:token-bootstrap-mount-readiness
```

Default mode proves the current disabled auth-preflight mount remains reviewed and that runtime token-bootstrap issuance is still absent. A future mount-state change must update the review evidence and fixture expectations in the reviewed block, then run the mounted token-bootstrap smoke mode after restart.

The guarded auth-preflight-only harness is mounted for the reviewed disabled public state. It must keep returning `bootstrap_not_enabled` after valid auth/rate/body checks and must not call token issue, token rotation, token-bootstrap transaction, challenge issuer, or submit executor paths.

## Token Bootstrap Implementation Evidence

After native token-bootstrap implementation evidence, platform secure-storage/local-auth evidence, CI/deploy preflight, or issuance-state changes on production:

```bash
cd /opt/phantom
npm run check:token-bootstrap-implementation-evidence
```

Default mode proves the implementation-evidence fixture is canonical, the reference registry shape is valid, missing platform evidence is rejected, and public runtime issuance markers are rejected. A future token-issuance review must replace reference evidence with real Android, iOS, and desktop implementation/test/release artifacts in the reviewed block before any challenge issue, submit executor, token issue, token rotation, or transaction path is enabled publicly.

## Token Bootstrap Issuance State

After token-bootstrap issuance declaration, challenge/submit exposure, transaction wiring, CI/deploy preflight, or native issuance evidence changes on production:

```bash
cd /opt/phantom
npm run check:token-bootstrap-issuance-state
```

Default mode proves current production remains `challenge_submit_public/disabled`, public token-bootstrap transaction/token markers are absent, and `enabled` issuance states require explicit transition evidence. A future token-issuance enablement must also provide real implementation evidence, transaction review, production smoke coverage, and rollback evidence.

## Token Bootstrap Disabled Public State

After token-bootstrap challenge/submit mount planning, disabled-state smoke coverage, CI/deploy preflight, rollback-plan, or issuance-state changes on production:

```bash
cd /opt/phantom
npm run check:token-bootstrap-disabled-public-state
```

Default mode proves current production is mounted in reviewed `challenge_submit_public/disabled` mode. The disabled public mount must return `bootstrap_not_enabled` from both public challenge and submit paths and must not import runtime token-bootstrap router wiring, challenge issuers, submit executors, token-bootstrap transactions, lifecycle token issue, or lifecycle token rotation into the public source.

Required production disabled-mode smoke after changes to this mount:

```bash
PHANTOM_EXPECT_TOKEN_BOOTSTRAP_DISABLED=1 npm run smoke:token-bootstrap-endpoint
```

Rollback path for a bad disabled public mount:

```bash
systemctl restart phantom
npm run smoke:token-bootstrap-endpoint
```

`CHECK_TOKEN_BOOTSTRAP_DISABLED_PUBLIC_STATE=0` is reserved for documented emergencies only.

## Token Bootstrap Runtime Issuance Candidate

After token-bootstrap runtime wiring, native implementation evidence, disabled-state smoke, issuance-state, transaction review, or rollback-plan changes on production:

```bash
cd /opt/phantom
npm run check:token-bootstrap-runtime-issuance-candidate
```

This section is the `runtime_issuance_candidate` planning gate. It does not enable production issuance.

Default mode proves production remains `challenge_submit_public/disabled`, current public server source has no runtime issuance references, the private runtime candidate contains app-owned auth, Redis rate limiting, runtime challenge issue, submit executor, token-bootstrap transaction, token issue/rotation, challenge consumption, and encrypted linked-device delivery primitives, and Telegram bridge auth markers are absent from the candidate.

This is a planning gate, not an enablement gate. Runtime issuance remains off until a separate reviewed block adds production issuance smoke, real native release evidence, transaction review, and a deliberate issuance-state transition.

Required disabled baseline smoke:

```bash
PHANTOM_EXPECT_TOKEN_BOOTSTRAP_DISABLED=1 npm run smoke:token-bootstrap-endpoint
```

Before runtime issuance can ever be enabled, a separate production issuance smoke must be implemented and reviewed. It must prove challenge issue, submit, same-device token issue, linked-device encrypted delivery, replay, rollback, cleanup, and log redaction without printing plaintext token material.

If a future runtime issuance deploy misbehaves, rollback runtime issuance to challenge_submit_public/disabled by restoring the disabled auth-preflight route, restarting `phantom`, and running:

```bash
PHANTOM_EXPECT_TOKEN_BOOTSTRAP_DISABLED=1 npm run smoke:token-bootstrap-endpoint
```

`CHECK_TOKEN_BOOTSTRAP_RUNTIME_ISSUANCE_CANDIDATE=0` is reserved for documented emergencies only.

## Token Bootstrap Production Issuance Smoke Plan

After token-bootstrap runtime issuance candidate, native release evidence, future smoke contract, CI/deploy preflight, or rollback-plan changes on production:

```bash
cd /opt/phantom
npm run check:token-bootstrap-production-issuance-smoke-plan
```

This section is the `production_issuance_smoke_plan` guard. It does not enable production issuance and it does not make `smoke:token-bootstrap-issuance` runnable yet.

Default mode proves production remains `challenge_submit_public/disabled`, current public server source has no runtime issuance references, the runtime issuance candidate guard is ready, the disabled baseline smoke still checks `bootstrap_not_enabled`, and the future issuance smoke contract requires missing/bad/Telegram auth rejection, challenge issue, submit, same-device token issue, linked-device encrypted delivery with AAD validation, replay, rollback, cleanup, and log redaction without printing plaintext token material.

The future runnable smoke is reserved as:

```bash
npm run smoke:token-bootstrap-issuance
```

Do not add it as a successful production smoke until a separate reviewed block intentionally enables runtime issuance.

Rollback baseline remains:

```bash
PHANTOM_EXPECT_TOKEN_BOOTSTRAP_DISABLED=1 npm run smoke:token-bootstrap-endpoint
```

`CHECK_TOKEN_BOOTSTRAP_PRODUCTION_ISSUANCE_SMOKE_PLAN=0` is reserved for documented emergencies only.

## Token Bootstrap Native UX Evidence Plan

After native UX evidence, local-confirmation behavior, linked-device decrypt behavior, recovery/rollback UX, release artifacts, CI/deploy preflight, or rollback-plan changes on production:

```bash
cd /opt/phantom
npm run check:token-bootstrap-native-ux-evidence-plan
```

This section is the `native_ux_evidence_plan` guard. It does not enable production issuance and it does not make `smoke:token-bootstrap-issuance` runnable.

Default mode proves production remains `challenge_submit_public/disabled`, current public server source has no runtime issuance references, implementation evidence is ready, production issuance smoke planning is ready, and Android/iOS/desktop native evidence includes local confirmation UX, linked-device token decrypt UX, recovery/rollback UX, and release-test artifacts.

The native UX evidence must prove no silent signing, no background approval, no requester plaintext exposure, rollback to `challenge_submit_public/disabled`, and no debug token export before enabled issuance can be reviewed.

The emergency preflight override is:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_UX_EVIDENCE_PLAN=0
```

Use it only for documented recovery. It must not be used to enable runtime issuance.

## Token Bootstrap Native UX Artifacts

After native UX artifact files, local-confirmation screens, linked-device decrypt screens, recovery/rollback screens, release-test evidence, CI/deploy preflight, or rollback-plan changes on production:

```bash
cd /opt/phantom
npm run check:token-bootstrap-native-ux-artifacts
```

This section is the `native_ux_artifact_set` guard. It does not enable production issuance and it does not make `smoke:token-bootstrap-issuance` runnable.

Default mode proves production remains `challenge_submit_public/disabled`, current public server source has no runtime issuance references, the native UX evidence plan is ready, and Android/iOS/desktop UX artifact files exist under `native/` with the required `native_token_bootstrap_ux_artifact_set` markers.

The artifact files must keep no silent signing, no background approval, local user presence, no requester plaintext exposure, rollback to `challenge_submit_public/disabled`, no public token issuance, and no debug token export as explicit checked markers.

The emergency preflight override is:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_UX_ARTIFACTS=0
```

Use it only for documented recovery. It must not be used to enable runtime issuance.

## Token Bootstrap Native UX Harness

After runnable native UX harness declarations, local-confirmation checks, linked-device decrypt checks, recovery/rollback checks, release-test checks, CI/deploy preflight, or rollback-plan changes on production:

```bash
cd /opt/phantom
npm run check:token-bootstrap-native-ux-harness
```

This section is the `native_ux_harness` guard. It does not enable production issuance and it does not make `smoke:token-bootstrap-issuance` runnable.

Default mode proves production remains `challenge_submit_public/disabled`, current public server source has no runtime issuance references, the native UX artifact-set guard is ready, and Android/iOS/desktop `.mjs` harness modules can be imported with plain Node without network access, production mutation, or public token issuance.

The runnable declarations must expose `native_token_bootstrap_ux_harness`, `TOKEN_BOOTSTRAP_NATIVE_UX_HARNESS`, and `runTokenBootstrapNativeUxHarness()` for Android, iOS, and desktop.

The emergency preflight override is:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_UX_HARNESS=0
```

Use it only for documented recovery. It must not be used to enable runtime issuance.

## Token Bootstrap Native Protocol Package

After shared native protocol package declarations, protocol vector refs, source module refs, CI/deploy preflight, or rollback-plan changes on production:

```bash
cd /opt/phantom
npm run check:token-bootstrap-native-protocol-package
```

This section is the `native_protocol_package` guard for the shared native token-bootstrap protocol package. It does not enable production issuance and it does not make `smoke:token-bootstrap-issuance` runnable.

Default mode proves production remains `challenge_submit_public/disabled`, current public server source has no runtime issuance references, the combined cross-platform gate is ready, the native UX harness is ready, and `native/shared/token-bootstrap/tokenBootstrapNativeProtocolPackage.mjs` is a single importable native protocol package with no network access, no production mutation, no persistent storage writes, and no public token issuance.

The shared package must expose `TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_PACKAGE` and `loadTokenBootstrapNativeProtocolPackage()` while pointing at the checked Android/iOS/desktop UX harness declarations and the canonical protocol/vector/source refs.

The emergency preflight override is:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_PACKAGE=0
```

Use it only for documented recovery. It must not be used to enable runtime issuance.

## Token Bootstrap Native Protocol Adapters

After platform-local native token-bootstrap protocol adapters, SDK prototype surfaces, CI/deploy preflight, or rollback-plan changes on production:

```bash
cd /opt/phantom
npm run check:token-bootstrap-native-protocol-adapters
```

This section is the `native_protocol_adapters` guard for platform-local native token-bootstrap protocol adapters. It does not enable production issuance and it does not make `smoke:token-bootstrap-issuance` runnable.

Default mode proves production remains `challenge_submit_public/disabled`, current public server source has no runtime issuance references, the shared native protocol package is ready, and Android/iOS/desktop `tokenBootstrapProtocolAdapter.mjs` declarations consume the shared package with no network access, no production mutation, no persistent storage writes, and no public token issuance.

The adapters must expose `TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_ADAPTER` and `loadTokenBootstrapNativeProtocolAdapter()` while binding to platform secure-storage docs, local-auth docs, and the checked platform UX harness.

The emergency preflight override is:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_ADAPTERS=0
```

Use it only for documented recovery. It must not be used to enable runtime issuance.

## Token Bootstrap Native Local Confirmation Prototype

After platform-local native token-bootstrap prototype screen/SDK harness work, local confirmation flow changes, CI/deploy preflight, or rollback-plan changes on production:

```bash
cd /opt/phantom
npm run check:token-bootstrap-native-local-confirmation-prototype
```

This section is the `native_local_confirmation_prototype` guard for Android/iOS/desktop local confirmation prototype declarations. It does not enable production issuance and it does not make `smoke:token-bootstrap-issuance` runnable.

Default mode proves production remains `challenge_submit_public/disabled`, current public server source has no runtime issuance references, native protocol adapters are ready, and Android/iOS/desktop `tokenBootstrapLocalConfirmationPrototype.mjs` declarations expose the required screen states, SDK states, local-auth confirmation policy, signing gate, telemetry redaction, rollback to disabled mode, no network access, no production mutation, no persistent storage writes, and no public token issuance.

The prototypes must expose `TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_PROTOTYPE` and `loadTokenBootstrapNativeLocalConfirmationPrototype()` while binding to the checked platform protocol adapter.

The emergency preflight override is:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_PROTOTYPE=0
```

Use it only for documented recovery. It must not be used to enable runtime issuance.

## Token Bootstrap Native Local Confirmation State Machine

After shared native SDK state-machine harness work, local-confirmation transition changes, CI/deploy preflight, or rollback-plan changes on production:

```bash
cd /opt/phantom
npm run check:token-bootstrap-native-local-confirmation-state-machine
```

This section is the `native_local_confirmation_state_machine` guard for the shared native token-bootstrap local-confirmation state-machine harness. It does not enable production issuance and it does not make `smoke:token-bootstrap-issuance` runnable.

Default mode proves production remains `challenge_submit_public/disabled`, current public server source has no runtime issuance references, native local-confirmation prototypes are ready, and `native/shared/token-bootstrap/tokenBootstrapLocalConfirmationStateMachine.mjs` validates allowed transitions between checked screen/SDK states while rejecting direct signing bypasses.

The state machine must expose `TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_STATE_MACHINE` and `loadTokenBootstrapNativeLocalConfirmationStateMachine()` while preserving challenge review, local auth, explicit approval, local-only signing, encrypted delivery preview, and rollback ordering.

The emergency preflight override is:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_STATE_MACHINE=0
```

Use it only for documented recovery. It must not be used to enable runtime issuance.

## Token Bootstrap Native Local Confirmation Reducer

After shared native SDK reducer/scenario harness work, local-confirmation scenario changes, CI/deploy preflight, or rollback-plan changes on production:

```bash
cd /opt/phantom
npm run check:token-bootstrap-native-local-confirmation-reducer
```

This section is the `native_local_confirmation_reducer_harness` guard for the shared native token-bootstrap local-confirmation reducer/scenario harness. It does not enable production issuance and it does not make `smoke:token-bootstrap-issuance` runnable.

Default mode proves production remains `challenge_submit_public/disabled`, current public server source has no runtime issuance references, native local-confirmation state-machine readiness is required, and `native/shared/token-bootstrap/tokenBootstrapLocalConfirmationReducer.mjs` runs deterministic screen/SDK scenario traces while rejecting direct signing bypasses, submit steps, and non-rollback final states.

The reducer harness must expose `TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_REDUCER_HARNESS` and `loadTokenBootstrapNativeLocalConfirmationReducerHarness()` while preserving typed `transition_applied` and `transition_rejected` reducer behavior for shared native clients.

The emergency preflight override is:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_REDUCER=0
```

Use it only for documented recovery. It must not be used to enable runtime issuance.

## Token Bootstrap Android Local Confirmation Screen

After Android local-confirmation screen prototype work, Android `BiometricPrompt` policy changes, reducer binding changes, CI/deploy preflight, or rollback-plan changes on production:

```bash
cd /opt/phantom
npm run check:token-bootstrap-android-local-confirmation-screen
```

This section is the `android_local_confirmation_screen_prototype` guard for the Android token-bootstrap local-confirmation screen prototype. It does not enable production issuance and it does not make `smoke:token-bootstrap-issuance` runnable.

Default mode proves production remains `challenge_submit_public/disabled`, current public server source has no runtime issuance references, native local-confirmation reducer readiness is required, and `native/android/token-bootstrap/tokenBootstrapLocalConfirmationScreen.mjs` binds challenge review, `BiometricPrompt`, explicit approval, signed-envelope preview, encrypted-delivery preview, and rollback screens to the shared reducer.

The Android screen prototype must expose `TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_SCREEN` and `loadTokenBootstrapAndroidLocalConfirmationScreen()` while preserving Android Keystore, `BiometricPrompt`, visible challenge context, reducer scenario binding, typed rejection behavior, no submit action, no network access, no production mutation, no persistent storage writes, and no public token issuance.

The emergency preflight override is:

```bash
CHECK_TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_SCREEN=0
```

Use it only for documented recovery. It must not be used to enable runtime issuance.

## Token Bootstrap iOS Local Confirmation Screen

After iOS local-confirmation screen prototype work, `LAContext` policy changes, iOS Keychain/Secure Enclave binding changes, reducer binding changes, CI/deploy preflight, or rollback-plan changes on production:

```bash
cd /opt/phantom
npm run check:token-bootstrap-ios-local-confirmation-screen
```

This section is the `ios_local_confirmation_screen_prototype` guard for the iOS token-bootstrap local-confirmation screen prototype. It does not enable production issuance and it does not make `smoke:token-bootstrap-issuance` runnable.

Default mode proves production remains `challenge_submit_public/disabled`, current public server source has no runtime issuance references, native local-confirmation reducer readiness is required, and `native/ios/token-bootstrap/tokenBootstrapLocalConfirmationScreen.mjs` binds challenge review, `LAContext`, explicit approval, signed-envelope preview, encrypted-delivery preview, and rollback views to the shared reducer.

The iOS screen prototype must expose `TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_SCREEN` and `loadTokenBootstrapIosLocalConfirmationScreen()` while preserving iOS Keychain, Secure Enclave when available, `LAContext`, visible challenge context, reducer scenario binding, typed rejection behavior, no submit action, no network access, no production mutation, no persistent storage writes, and no public token issuance.

The emergency preflight override is:

```bash
CHECK_TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_SCREEN=0
```

Use it only for documented recovery. It must not be used to enable runtime issuance.

## Token Bootstrap Desktop Local Confirmation Screen

After desktop local-confirmation screen prototype work, OS credential vault policy changes, Windows Hello/macOS LocalAuthentication/Linux local confirmation binding changes, reducer binding changes, CI/deploy preflight, or rollback-plan changes on production:

```bash
cd /opt/phantom
npm run check:token-bootstrap-desktop-local-confirmation-screen
```

This section is the `desktop_local_confirmation_screen_prototype` guard for the Desktop token-bootstrap local-confirmation screen prototype. It does not enable production issuance and it does not make `smoke:token-bootstrap-issuance` runnable.

Default mode proves production remains `challenge_submit_public/disabled`, current public server source has no runtime issuance references, native local-confirmation reducer readiness is required, and `native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationScreen.mjs` binds challenge review, `DesktopLocalAuthPrompt`, explicit approval, signed-envelope preview, encrypted-delivery preview, and rollback windows to the shared reducer.

The desktop screen prototype must expose `TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_SCREEN` and `loadTokenBootstrapDesktopLocalConfirmationScreen()` while preserving desktop OS credential vault storage, Windows Hello, macOS LocalAuthentication, Linux explicit local confirmation, visible challenge context, reducer scenario binding, typed rejection behavior, no submit action, no network access, no production mutation, no persistent storage writes, and no public token issuance.

The emergency preflight override is:

```bash
CHECK_TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_SCREEN=0
```

Use it only for documented recovery. It must not be used to enable runtime issuance.

## Token Bootstrap Native Local Confirmation SDK Boundary

After shared native token-bootstrap local-confirmation SDK boundary work, Android/iOS/desktop screen dependency changes, reducer API changes, CI/deploy preflight, or rollback-plan changes on production:

```bash
cd /opt/phantom
npm run check:token-bootstrap-native-local-confirmation-sdk-boundary
```

This section is the `native_local_confirmation_sdk_boundary` guard for the shared native token-bootstrap local-confirmation SDK boundary. It does not enable production issuance and it does not make `smoke:token-bootstrap-issuance` runnable.

Default mode proves production remains `challenge_submit_public/disabled`, current public server source has no runtime issuance references, native local-confirmation reducer readiness is required, Android/iOS/desktop screen readiness is required, and `native/shared/token-bootstrap/tokenBootstrapLocalConfirmationSdkBoundary.mjs` exposes the shared native token-bootstrap local-confirmation SDK boundary.

The SDK boundary must expose `TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_SDK_BOUNDARY` and `loadTokenBootstrapNativeLocalConfirmationSdkBoundary()` while preserving only local challenge-load, platform local-auth, typed reducer, local-only signed-envelope preview, encrypted-delivery preview, and rollback actions. It must forbid submit, token issue, token rotation, token persistence, network requests, production mutation, persistent storage writes, and public token issuance.

The emergency preflight override is:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_SDK_BOUNDARY=0
```

Use it only for documented recovery. It must not be used to enable runtime issuance.

## Token Bootstrap Android Local Confirmation UI Module

After Android native local-confirmation UI module stub work, Kotlin surface changes, shared SDK boundary dependency changes, CI/deploy preflight, or rollback-plan changes on production:

```bash
cd /opt/phantom
npm run check:token-bootstrap-android-local-confirmation-ui-module
```

This section is the `android_local_confirmation_ui_module_stub` guard for the Android native local-confirmation UI module stub. It does not enable production issuance and it does not make `smoke:token-bootstrap-issuance` runnable.

Default mode proves production remains `challenge_submit_public/disabled`, current public server source has no runtime issuance references, shared SDK boundary readiness is required, Android screen readiness is required, and `native/android/token-bootstrap/TokenBootstrapLocalConfirmationModule.kt` binds Kotlin Android surfaces to local-only SDK actions.

The Android module must expose `TokenBootstrapLocalConfirmationModule`, `NativeLocalConfirmationSdkBoundary`, `TokenBootstrapChallengeReviewFragment`, `BiometricPromptController`, `TokenBootstrapExplicitApprovalBottomSheet`, `TokenBootstrapSignedEnvelopePreviewViewModel`, `TokenBootstrapEncryptedDeliveryPreviewViewModel`, and `TokenBootstrapRollbackController`. It must forbid submit, token issue, token rotation, token persistence, network clients, repository writes, persistent storage writes, plaintext token rendering, production mutation, and public token issuance.

The emergency preflight override is:

```bash
CHECK_TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_UI_MODULE=0
```

Use it only for documented recovery. It must not be used to enable runtime issuance.

## Token Bootstrap iOS Local Confirmation UI Module

After iOS native local-confirmation UI module stub work, Swift surface changes, shared SDK boundary dependency changes, CI/deploy preflight, or rollback-plan changes on production:

```bash
cd /opt/phantom
npm run check:token-bootstrap-ios-local-confirmation-ui-module
```

This section is the `ios_local_confirmation_ui_module_stub` guard for the iOS native local-confirmation UI module stub. It does not enable production issuance and it does not make `smoke:token-bootstrap-issuance` runnable.

Default mode proves production remains `challenge_submit_public/disabled`, current public server source has no runtime issuance references, shared SDK boundary readiness is required, iOS screen readiness is required, and `native/ios/token-bootstrap/TokenBootstrapLocalConfirmationModule.swift` binds Swift iOS surfaces to local-only SDK actions.

The iOS module must expose `TokenBootstrapLocalConfirmationModule`, `NativeLocalConfirmationSdkBoundary`, `TokenBootstrapChallengeReviewView`, `LocalAuthenticationController`, `TokenBootstrapExplicitApprovalSheet`, `TokenBootstrapSignedEnvelopePreviewViewModel`, `TokenBootstrapEncryptedDeliveryPreviewViewModel`, and `TokenBootstrapRollbackController`. It must preserve `LAContext`, `SecAccessControl`, `kSecAttrAccessibleWhenUnlockedThisDeviceOnly`, and `kSecAttrTokenIDSecureEnclave` markers, while forbidding submit, token issue, token rotation, token persistence, network clients, repository writes, persistent storage writes, plaintext token rendering, production mutation, and public token issuance.

The emergency preflight override is:

```bash
CHECK_TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_UI_MODULE=0
```

Use it only for documented recovery. It must not be used to enable runtime issuance.

## Token Bootstrap Desktop Local Confirmation UI Module

After desktop native local-confirmation UI module stub work, TypeScript desktop surface changes, shared SDK boundary dependency changes, CI/deploy preflight, or rollback-plan changes on production:

```bash
cd /opt/phantom
npm run check:token-bootstrap-desktop-local-confirmation-ui-module
```

This section is the `desktop_local_confirmation_ui_module_stub` guard for the Desktop native local-confirmation UI module stub. It does not enable production issuance and it does not make `smoke:token-bootstrap-issuance` runnable.

Default mode proves production remains `challenge_submit_public/disabled`, current public server source has no runtime issuance references, shared SDK boundary readiness is required, desktop screen readiness is required, and `native/desktop/token-bootstrap/TokenBootstrapLocalConfirmationModule.ts` binds TypeScript desktop surfaces to local-only SDK actions.

The desktop module must expose `TokenBootstrapLocalConfirmationModule`, `NativeLocalConfirmationSdkBoundary`, `TokenBootstrapChallengeReviewWindow`, `DesktopLocalAuthPrompt`, `WindowsHelloController`, `MacosLocalAuthenticationController`, `LinuxExplicitLocalConfirmationController`, `OsCredentialVaultBinding`, `TokenBootstrapExplicitApprovalDialog`, `TokenBootstrapSignedEnvelopePreviewViewModel`, `TokenBootstrapEncryptedDeliveryPreviewViewModel`, and `TokenBootstrapRollbackController`. It must forbid submit, token issue, token rotation, token persistence, network clients, Electron window or IPC surfaces, browser storage, file writes, repository writes, persistent storage writes, plaintext token rendering, production mutation, and public token issuance.

The emergency preflight override is:

```bash
CHECK_TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_UI_MODULE=0
```

Use it only for documented recovery. It must not be used to enable runtime issuance.

## Token Bootstrap Native Local Confirmation Runtime Package

After shared native local-confirmation runtime package boundary work, Android/iOS/desktop UI module dependency changes, CI/deploy preflight, or rollback-plan changes on production:

```bash
cd /opt/phantom
npm run check:token-bootstrap-native-local-confirmation-runtime-package
```

This section is the `native_local_confirmation_runtime_package` guard for the shared native local-confirmation runtime package boundary. It does not enable production issuance and it does not make `smoke:token-bootstrap-issuance` runnable.

Default mode proves production remains `challenge_submit_public/disabled`, current public server source has no runtime issuance references, shared SDK boundary readiness is required, Android/iOS/desktop local-confirmation UI modules are required, and `native/shared/token-bootstrap/tokenBootstrapLocalConfirmationRuntimePackage.mjs` exposes a single importable package with no network access, no production mutation, no persistent storage writes, no submit action, and no public token issuance.

The runtime package must expose `TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_RUNTIME_PACKAGE` and `loadTokenBootstrapNativeLocalConfirmationRuntimePackage()` while preserving only local challenge-load, platform local-auth, reducer, local-only signed-envelope preview, encrypted-delivery preview, and rollback actions. It must forbid submit, token issue, token rotation, token persistence, background signing, auto approval, network clients, production mutation, persistent storage writes, and public token issuance.

The emergency preflight override is:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_RUNTIME_PACKAGE=0
```

Use it only for documented recovery. It must not be used to enable runtime issuance.

## Token Bootstrap Native Local Confirmation Bridge Adapters

After native runtime bridge adapter contract work, Android/iOS/desktop bridge adapter dependency changes, CI/deploy preflight, or rollback-plan changes on production:

```bash
cd /opt/phantom
npm run check:token-bootstrap-native-local-confirmation-bridge-adapters
```

This section is the `native_local_confirmation_bridge_adapter` guard for the native runtime bridge adapter contract. It does not enable production issuance and it does not make `smoke:token-bootstrap-issuance` runnable.

Default mode proves production remains `challenge_submit_public/disabled`, current public server source has no runtime issuance references, shared runtime package readiness is required, Android/iOS/desktop bridge adapters are required, and each bridge adapter uses `local_in_process_native_bridge` with no network access, no production mutation, no persistent storage writes, no submit action, and no public token issuance.

The bridge adapters must expose only local callbacks for readonly challenge loading, platform local auth, screen event reduction, SDK event reduction, local-only signed-envelope preview, encrypted-delivery preview, and rollback. They must forbid challenge issue, signed-envelope submit, lifecycle token issue, lifecycle token rotation, lifecycle token persistence, background signing, auto approval, network clients, production mutation, persistent storage writes, and public token issuance.

The emergency preflight override is:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_ADAPTERS=0
```

Use it only for documented recovery. It must not be used to enable runtime issuance.

## Token Bootstrap Native Local Confirmation Bridge API Stubs

After Android/iOS/desktop native bridge API stub files, checked bridge adapter contract bindings, CI/deploy preflight, or rollback-plan changes on production:

```bash
cd /opt/phantom
npm run check:token-bootstrap-native-local-confirmation-bridge-api-stubs
```

This section is the `native_local_confirmation_bridge_api_stub` guard for the native bridge API stub files behind the checked bridge adapter contract. It does not enable production issuance and it does not make `smoke:token-bootstrap-issuance` runnable.

Default mode proves production remains `challenge_submit_public/disabled`, current public server source has no runtime issuance references, checked bridge adapter readiness is required, Android/iOS/desktop native bridge API stubs are required, and each API stub uses `local_in_process_native_bridge` with no network access, no production mutation, no persistent storage writes, no submit action, and no public token issuance.

The native bridge API stub files must expose only local callbacks for readonly challenge loading, platform local auth, screen event reduction, SDK event reduction, local-only signed-envelope preview, encrypted-delivery preview, and rollback. They must forbid challenge issue, signed-envelope submit, lifecycle token issue, lifecycle token rotation, lifecycle token persistence, background signing, auto approval, network clients, production mutation, persistent storage writes, and public token issuance.

The emergency preflight override is:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_STUBS=0
```

Use it only for documented recovery. It must not be used to enable runtime issuance.

## Token Bootstrap Native Local Confirmation Bridge API Scenario Harness

After deterministic native bridge API scenario harness, callback trace, checked bridge API stubs dependency, CI/deploy preflight, or rollback-plan changes on production:

```bash
cd /opt/phantom
npm run check:token-bootstrap-native-local-confirmation-bridge-api-scenario-harness
```

This section is the `native_local_confirmation_bridge_api_scenario_harness` guard for the deterministic native bridge API scenario harness behind checked bridge API stubs. It does not enable production issuance and it does not make `smoke:token-bootstrap-issuance` runnable.

Default mode proves production remains `challenge_submit_public/disabled`, current public server source has no runtime issuance references, checked bridge API stubs readiness is required, Android/iOS/desktop scenario harness declarations are required, and each callback trace uses `local_in_process_native_bridge` with no network access, no production mutation, no persistent storage writes, no submit action, and no public token issuance.

The scenario harness must preserve the callback trace order: read-only challenge load, screen review, SDK challenge load, platform local auth, screen local-auth success, SDK local-auth success, explicit approval, local-only signed-envelope preview, encrypted-delivery preview, and rollback. It must forbid challenge issue, signed-envelope submit, lifecycle token issue, lifecycle token rotation, lifecycle token persistence, background signing, auto approval, network clients, production mutation, persistent storage writes, and public token issuance.

The emergency preflight override is:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_SCENARIO_HARNESS=0
```

Use it only for documented recovery. It must not be used to enable runtime issuance.

## Token Bootstrap Native Local Confirmation Bridge API Payload Fixtures

After typed callback payload fixtures, payload trace, checked scenario harness dependency, CI/deploy preflight, or rollback-plan changes on production:

```bash
cd /opt/phantom
npm run check:token-bootstrap-native-local-confirmation-bridge-api-payload-fixtures
```

This section is the `native_local_confirmation_bridge_api_payload_fixtures` guard for typed callback payload fixtures behind the deterministic native bridge API scenario harness. It does not enable production issuance and it does not make `smoke:token-bootstrap-issuance` runnable.

Default mode proves production remains `challenge_submit_public/disabled`, current public server source has no runtime issuance references, scenario harness readiness is required, Android/iOS/desktop payload fixture declarations are required, and each payload trace step preserves stable request/response `payload_kind` values with no plaintext lifecycle token, no private key material, no Telegram bridge auth, no network access, no production mutation, no persistent storage writes, and no public token issuance.

The payload fixtures must preserve typed request/response shapes for read-only challenge load, screen events, SDK events, platform local auth, local-only signed-envelope preview, encrypted-delivery preview, and rollback. They must forbid challenge issue, signed-envelope submit, lifecycle token issue, lifecycle token rotation, lifecycle token persistence, background signing, auto approval, network clients, production mutation, persistent storage writes, and public token issuance.

The emergency preflight override is:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_PAYLOAD_FIXTURES=0
```

Use it only for documented recovery. It must not be used to enable runtime issuance.

## Token Bootstrap Native Local Confirmation Bridge API Adapter Facade

After typed platform bridge API adapter facade, callback binding, checked payload fixture dependency, CI/deploy preflight, or rollback-plan changes on production:

```bash
cd /opt/phantom
npm run check:token-bootstrap-native-local-confirmation-bridge-api-adapter-facade
```

This section is the `native_local_confirmation_bridge_api_adapter_facade` guard for the typed platform bridge API adapter facade behind the checked payload fixtures. It does not enable production issuance and it does not make `smoke:token-bootstrap-issuance` runnable.

Default mode proves production remains `challenge_submit_public/disabled`, current public server source has no runtime issuance references, typed payload fixture readiness is required, Android/iOS/desktop adapter facade declarations are required, and each facade callback binding mirrors the payload trace with no plaintext lifecycle token, no private key material, no Telegram bridge auth, no network access, no production mutation, no persistent storage writes, and no public token issuance.

The adapter facade must preserve local in-process entrypoints for read-only challenge load, screen events, SDK events, platform local auth, local-only signed-envelope preview, encrypted-delivery preview, and rollback. It must forbid challenge issue, signed-envelope submit, lifecycle token issue, lifecycle token rotation, lifecycle token persistence, background signing, auto approval, network clients, production mutation, persistent storage writes, and public token issuance.

The emergency preflight override is:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_ADAPTER_FACADE=0
```

Use it only for documented recovery. It must not be used to enable runtime issuance.

## Token Bootstrap Native Local Confirmation Bridge API Replay Idempotency Harness

After typed native bridge API replay/idempotency harness, duplicate-callback retry policy, checked adapter facade dependency, CI/deploy preflight, or rollback-plan changes on production:

```bash
cd /opt/phantom
npm run check:token-bootstrap-native-local-confirmation-bridge-api-replay-idempotency-harness
```

This section is the `native_local_confirmation_bridge_api_replay_idempotency_harness` guard for the typed native bridge API replay/idempotency harness behind the checked adapter facade. It does not enable production issuance and it does not make `smoke:token-bootstrap-issuance` runnable.

Default mode proves production remains `challenge_submit_public/disabled`, current public server source has no runtime issuance references, adapter facade readiness is required, Android/iOS/desktop replay harness declarations are required, and each replay case mirrors adapter facade callbacks with pinned idempotency keys, no submit on replay, no mutation on replay, no token material on replay, no plaintext lifecycle token, no private key material, no Telegram bridge auth, no network access, no production mutation, no persistent storage writes, and no public token issuance.

The replay harness must preserve local in-process duplicate handling for read-only challenge load, screen events, SDK events, platform local auth, local-only signed-envelope preview, encrypted-delivery preview, and rollback. It must forbid challenge issue, signed-envelope submit, lifecycle token issue, lifecycle token rotation, lifecycle token persistence, background signing, auto approval, network clients, production mutation, persistent storage writes, and public token issuance.

The emergency preflight override is:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_REPLAY_IDEMPOTENCY_HARNESS=0
```

Use it only for documented recovery. It must not be used to enable runtime issuance.

## Token Bootstrap Native Local Confirmation Bridge API Failure Rollback Harness

After typed native bridge API failure/rollback harness, local-auth cancel, stale challenge, signing-preview failure, encrypted-delivery failure, checked replay/idempotency dependency, CI/deploy preflight, or rollback-plan changes on production:

```bash
cd /opt/phantom
npm run check:token-bootstrap-native-local-confirmation-bridge-api-failure-rollback-harness
```

This section is the `native_local_confirmation_bridge_api_failure_rollback_harness` guard for the typed native bridge API failure/rollback harness behind the checked replay/idempotency harness. It does not enable production issuance and it does not make `smoke:token-bootstrap-issuance` runnable.

Default mode proves production remains `challenge_submit_public/disabled`, current public server source has no runtime issuance references, replay/idempotency harness readiness is required, Android/iOS/desktop failure harness declarations are required, and each failure rollback case keeps rollback required, rollback idempotent, submit blocked, mutation blocked, token issuance blocked, token material redacted, no plaintext lifecycle token, no private key material, no Telegram bridge auth, no network access, no production mutation, no persistent storage writes, and no public token issuance.

The failure/rollback harness must preserve local in-process failure handling for read-only challenge load, screen events, SDK events, platform local auth, local-only signed-envelope preview, encrypted-delivery preview, and rollback. It must forbid challenge issue, signed-envelope submit, lifecycle token issue, lifecycle token rotation, lifecycle token persistence, background signing, auto approval, network clients, production mutation, persistent storage writes, plaintext token rendering, and public token issuance.

The emergency preflight override is:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_FAILURE_ROLLBACK_HARNESS=0
```

Use it only for documented recovery. It must not be used to enable runtime issuance.

## Token Bootstrap Native Local Confirmation Bridge API Telemetry Redaction Harness

After typed native bridge API telemetry/redaction evidence harness, diagnostic-event schema, checked failure/rollback dependency, CI/deploy preflight, or redaction-policy changes on production:

```bash
cd /opt/phantom
npm run check:token-bootstrap-native-local-confirmation-bridge-api-telemetry-redaction-harness
```

This section is the `native_local_confirmation_bridge_api_telemetry_redaction_harness` guard for the typed native bridge API telemetry/redaction evidence harness behind the checked failure/rollback harness. It does not enable production issuance and it does not make `smoke:token-bootstrap-issuance` runnable.

Default mode proves production remains `challenge_submit_public/disabled`, current public server source has no runtime issuance references, failure/rollback harness readiness is required, Android/iOS/desktop telemetry harness declarations are required, and each diagnostic event is local-only, deterministic, bounded, and keeps challenge secret redacted, token material redacted, private key reference redacted, Telegram auth redacted, device-identifying metadata redacted, no network telemetry, no persistent telemetry, no production mutation, and no public token issuance.

The telemetry/redaction harness must preserve local in-process diagnostics for read-only challenge load, screen events, SDK events, platform local auth, local-only signed-envelope preview, encrypted-delivery preview, and rollback. It must forbid challenge secrets, lifecycle token material, private key refs, Telegram auth artifacts, account ids, user ids, device ids, session ids, IP addresses, user agents, network telemetry, persistent telemetry, production mutation, persistent storage writes, and public token issuance.

The emergency preflight override is:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_TELEMETRY_REDACTION_HARNESS=0
```

Use it only for documented recovery. It must not be used to enable runtime issuance.

## Token Bootstrap Native Local Confirmation Bridge API Diagnostic Sink Stubs

After typed native bridge API diagnostic sink stubs, platform diagnostic sink shape, checked telemetry/redaction dependency, CI/deploy preflight, or local diagnostics output changes on production:

```bash
cd /opt/phantom
npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-stubs
```

This section is the `native_local_confirmation_bridge_api_diagnostic_sink_stubs` guard for the typed native bridge API diagnostic sink stubs behind the checked telemetry/redaction harness. It does not enable production issuance and it does not make `smoke:token-bootstrap-issuance` runnable.

Default mode proves production remains `challenge_submit_public/disabled`, current public server source has no runtime issuance references, telemetry/redaction harness readiness is required, Android/iOS/desktop diagnostic sink declarations are required, and each sink case uses only a local in-memory redacted sink that accepts only redacted diagnostic shape data with no network telemetry, no persistent telemetry, no crash-report payload, no console dump, no file write, no production mutation, and no public token issuance.

The diagnostic sink stubs must preserve local-only diagnostics for read-only challenge load, screen events, SDK events, platform local auth, local-only signed-envelope preview, encrypted-delivery preview, and rollback. They must forbid network analytics, crash-reporting payloads, persistent telemetry, console dumps, file writes, clipboard export, debug export, challenge secrets, lifecycle token material, private key refs, Telegram auth artifacts, account ids, user ids, device ids, session ids, IP addresses, user agents, production mutation, and public token issuance.

The emergency preflight override is:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_STUBS=0
```

Use it only for documented recovery. It must not be used to enable runtime issuance.

## Token Bootstrap Native Local Confirmation Bridge API Diagnostic Sink Platform Adapter Harness

After typed native bridge API diagnostic sink platform adapter harnesses, denied platform adapter bindings, checked diagnostic sink stubs dependency, CI/deploy preflight, or local diagnostics adapter behavior changes on production:

```bash
cd /opt/phantom
npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-harness
```

This section is the `native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_harness` guard for the typed native bridge API diagnostic sink platform adapter harness behind the checked diagnostic sink stubs. It does not enable production issuance and it does not make `smoke:token-bootstrap-issuance` runnable.

Default mode proves production remains `challenge_submit_public/disabled`, current public server source has no runtime issuance references, diagnostic sink stubs readiness is required, Android/iOS/desktop platform adapter declarations are required, and each adapter case uses a deny-by-default platform adapter that accepts only redacted diagnostic sink events with no network telemetry adapter, no crash-reporting adapter, no persistent telemetry adapter, no console dump adapter, no file write adapter, no clipboard export adapter, no debug export adapter, no production mutation, and no public token issuance.

The platform adapter harness must keep real Android, iOS, and desktop OS telemetry, crash, console, file, clipboard, and debug APIs disconnected until a future reviewed native implementation proves an explicit safe adapter. It must forbid challenge secrets, lifecycle token material, private key refs, Telegram auth artifacts, account ids, user ids, device ids, session ids, IP addresses, user agents, production mutation, and public token issuance.

The emergency preflight override is:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS=0
```

Use it only for documented recovery. It must not be used to enable runtime issuance.

## Token Bootstrap Native Local Confirmation Bridge API Diagnostic Sink Platform Adapter Scenario Harness

After typed native bridge API diagnostic sink platform adapter scenario harnesses, deterministic adapter trace declarations, checked diagnostic sink platform adapter harness dependency, CI/deploy preflight, or local diagnostics adapter call behavior changes on production:

```bash
cd /opt/phantom
npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-scenario-harness
```

This section is the `native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_scenario_harness` guard for the typed native bridge API diagnostic sink platform adapter scenario harness behind the checked platform adapter harness. It does not enable production issuance and it does not make `smoke:token-bootstrap-issuance` runnable.

Default mode proves production remains `challenge_submit_public/disabled`, current public server source has no runtime issuance references, diagnostic sink platform adapter harness readiness is required, Android/iOS/desktop scenario declarations are required, and each deterministic adapter trace step accepts only redacted diagnostic sink events and ends with drop-without-export with no OS telemetry side effects, no network telemetry adapter, no crash-reporting adapter, no console output, no file write adapter, no clipboard export, no debug export, no production mutation, and no public token issuance.

The platform adapter scenario harness must keep future Android, iOS, and desktop adapter calls deterministic and local-only. It must forbid challenge secrets, lifecycle token material, private key refs, Telegram auth artifacts, account ids, user ids, device ids, session ids, IP addresses, user agents, OS telemetry handles, crash clients, file handles, clipboard handles, debug export handles, production mutation, and public token issuance.

The emergency preflight override is:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS=0
```

Use it only for documented recovery. It must not be used to enable runtime issuance.

## Token Bootstrap Native Local Confirmation Bridge API Diagnostic Sink Platform Adapter Payload Fixtures

After typed native bridge API diagnostic sink platform adapter payload fixtures, redacted adapter payload shape declarations, checked diagnostic sink platform adapter scenario harness dependency, CI/deploy preflight, or local diagnostics adapter payload behavior changes on production:

```bash
cd /opt/phantom
npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-fixtures
```

This section is the `native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_fixtures` guard for typed native bridge API diagnostic sink platform adapter payload fixtures behind the checked diagnostic sink platform adapter scenario harness. It does not enable production issuance and it does not make `smoke:token-bootstrap-issuance` runnable.

Default mode proves production remains `challenge_submit_public/disabled`, current public server source has no runtime issuance references, scenario harness readiness is required, Android/iOS/desktop payload fixture declarations are required, and each deterministic redacted adapter payload stays local-only, has sensitive fields absent, has no identifier fields, has no OS telemetry handles, and ends with drop-without-export.

The payload fixtures must keep future Android, iOS, and desktop diagnostic adapter payloads typed but non-exfiltrating. They must forbid challenge secrets, lifecycle token material, private key refs, Telegram auth artifacts, account ids, user ids, device ids, session ids, IP addresses, user agents, OS telemetry handles, crash clients, file handles, clipboard handles, debug export handles, production mutation, and public token issuance.

The emergency preflight override is:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES=0
```

Use it only for documented recovery. It must not be used to enable runtime issuance.

## Token Bootstrap Native Local Confirmation Bridge API Diagnostic Sink Platform Adapter Payload Replay/Idempotency Harness

After typed native bridge API diagnostic sink platform adapter payload replay/idempotency harnesses, duplicate payload handling declarations, checked payload fixture dependency, CI/deploy preflight, or local diagnostics adapter payload replay behavior changes on production:

```bash
cd /opt/phantom
npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness
```

This section is the `native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness` guard for the typed native bridge API diagnostic sink platform adapter payload replay/idempotency harness behind the checked diagnostic sink platform adapter payload fixtures. It does not enable production issuance and it does not make `smoke:token-bootstrap-issuance` runnable.

Default mode proves production remains `challenge_submit_public/disabled`, current public server source has no runtime issuance references, diagnostic sink platform adapter payload fixture readiness is required, Android/iOS/desktop replay declarations are required, every duplicate payload has a pinned idempotency key, remains replay safe, preserves drop-without-export, has no export on replay, has no OS telemetry on replay, has no identifier fields, has no OS telemetry handles, has no mutation on replay, has no issuance on replay, and has no public token issuance.

The emergency preflight override is:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS=0
```

Use it only for documented recovery. It must not be used to enable runtime issuance.

## Token Bootstrap Native Local Confirmation Bridge API Diagnostic Sink Platform Adapter Payload Failure/Rollback Harness

After typed native bridge API diagnostic sink platform adapter payload failure/rollback harnesses, malformed duplicate payload handling declarations, checked payload replay/idempotency dependency, CI/deploy preflight, or local diagnostics adapter payload rollback behavior changes on production:

```bash
cd /opt/phantom
npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-failure-rollback-harness
```

This section is the `native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_failure_rollback_harness` guard for the typed native bridge API diagnostic sink platform adapter payload failure/rollback harness behind the checked diagnostic sink platform adapter payload replay/idempotency harness. It does not enable production issuance and it does not make `smoke:token-bootstrap-issuance` runnable.

Default mode proves production remains `challenge_submit_public/disabled`, current public server source has no runtime issuance references, replay/idempotency readiness is required, Android/iOS/desktop failure declarations are required, every malformed or failed duplicate payload preserves the idempotency key, keeps malformed payload rejected, failed duplicate rollback, rollback required, rollback idempotent, drop-without-export, no export on failure, no OS telemetry on failure, no identifier fields, no OS telemetry handles, no mutation on failure, no issuance on failure, and no public token issuance.

The emergency preflight override is:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FAILURE_ROLLBACK_HARNESS=0
```

Use it only for documented recovery. It must not be used to enable runtime issuance.

## Token Bootstrap Native Local Confirmation Bridge API Diagnostic Sink Platform Adapter Payload Telemetry/Redaction Harness

After typed native bridge API diagnostic sink platform adapter payload telemetry/redaction harnesses, checked payload failure/rollback dependency, CI/deploy preflight, or local diagnostics adapter payload redaction behavior changes on production:

```bash
cd /opt/phantom
npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness
```

This section is the `native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness` guard for the typed native bridge API diagnostic sink platform adapter payload telemetry/redaction harness behind the checked diagnostic sink platform adapter payload failure/rollback harness. It does not enable production issuance and it does not make `smoke:token-bootstrap-issuance` runnable.

Default mode proves production remains `challenge_submit_public/disabled`, current public server source has no runtime issuance references, payload failure/rollback readiness is required, Android/iOS/desktop telemetry/redaction declarations are required, and every diagnostic payload case remains a redacted local diagnostic payload with redacted local hash only, local stable hash only, metadata-only no payload export, deterministic diagnostic event, bounded diagnostic payload, redaction required, no export, no OS telemetry, no identifier fields, no OS telemetry handles, no token material, no private-key reference, no Telegram auth artifact, no mutation, no issuance, and no public token issuance.

The emergency preflight override is:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS=0
```

Use it only for documented recovery. It must not be used to enable runtime issuance.

## Token Bootstrap Native Local Confirmation Bridge API Diagnostic Sink Platform Adapter Payload Retention/Backpressure Harness

After typed native bridge API diagnostic sink platform adapter payload retention/backpressure harnesses, checked payload telemetry/redaction dependency, CI/deploy preflight, or local diagnostics adapter payload retention behavior changes on production:

```bash
cd /opt/phantom
npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness
```

This section is the `native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness` guard for the typed native bridge API diagnostic sink platform adapter payload retention/backpressure harness behind the checked diagnostic sink platform adapter payload telemetry/redaction harness. It does not enable production issuance and it does not make `smoke:token-bootstrap-issuance` runnable.

Default mode proves production remains `challenge_submit_public/disabled`, current public server source has no runtime issuance references, payload telemetry/redaction readiness is required, Android/iOS/desktop retention/backpressure declarations are required, and every diagnostic payload case remains volatile in-memory process-only, stored only in a redacted diagnostic payload local ring, capped at max buffered payloads 8, capped at max payload bytes 1024, bounded by retention TTL 300000 ms, dropped newest without export on overflow, and reported only through a deterministic backpressure signal with no persistent storage writes, no export, no OS telemetry, no network, no mutation, no issuance, and no public token issuance.

## Token-bootstrap Native Local Confirmation Bridge API Diagnostic Sink Platform Adapter Payload Retention Replay/Overflow Harness

After typed native bridge API diagnostic sink platform adapter payload retention replay/overflow harnesses, checked payload retention/backpressure dependency, CI/deploy preflight, or local diagnostics adapter payload overflow behavior changes on production:

```bash
cd /opt/phantom
npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness
```

This section is the `native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness` guard for the typed native bridge API diagnostic sink platform adapter payload retention replay/overflow harness behind the checked diagnostic sink platform adapter payload retention/backpressure harness. It does not enable production issuance and it does not make `smoke:token-bootstrap-issuance` runnable.

Default mode proves production remains `challenge_submit_public/disabled`, current public server source has no runtime issuance references, retention/backpressure readiness is required, Android/iOS/desktop retention replay/overflow declarations are required, repeat overflow handling stays deterministic, buffer full repeats return the same backpressure result, repeated overflow is coalesced with no signal amplification, queues have no growth beyond cap, diagnostic payloads remain in bounded volatile memory only, and no persistent storage writes, export, OS telemetry, network, mutation, issuance, or public token issuance paths are allowed.

The emergency override is:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS=0
```

Use it only for a documented emergency rollback. It must not be used to ship runtime token issuance.

The emergency preflight override is:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS=0
```

Use it only for documented recovery. It must not be used to enable runtime issuance.

## Token-bootstrap Native Local Confirmation Bridge API Diagnostic Sink Platform Adapter Payload Retention TTL Cleanup/Expiry Harness

After typed native bridge API diagnostic sink platform adapter payload retention TTL cleanup/expiry harnesses, checked payload retention replay/overflow dependency, CI/deploy preflight, or local diagnostics adapter payload expiry behavior changes on production:

```bash
cd /opt/phantom
npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness
```

This section is the `native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness` guard for the typed native bridge API diagnostic sink platform adapter payload retention TTL cleanup/expiry harness behind the checked diagnostic sink platform adapter payload retention replay/overflow harness. It does not enable production issuance and it does not make `smoke:token-bootstrap-issuance` runnable.

Default mode proves production remains `challenge_submit_public/disabled`, current public server source has no runtime issuance references, retention replay/overflow readiness is required, Android/iOS/desktop TTL cleanup/expiry declarations are required, TTL expired local cleanup uses a monotonic local clock, expired payloads are removed from the in-memory ring, repeated cleanup is idempotent, expired payloads are not replayed, queues have no growth beyond cap, and no persistent storage writes, export, OS telemetry, network, mutation, issuance, or public token issuance paths are allowed.

The emergency override is:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS=0
```

Use it only for a documented emergency rollback. It must not be used to ship runtime token issuance.

## Token-bootstrap Native Local Confirmation Bridge API Diagnostic Sink Platform Adapter Payload Retention TTL Cleanup Failure/Rollback Harness

After typed native bridge API diagnostic sink platform adapter payload retention TTL cleanup failure/rollback harnesses, checked TTL cleanup/expiry dependency, CI/deploy preflight, or local diagnostics adapter payload cleanup-failure behavior changes on production:

```bash
cd /opt/phantom
npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness
```

This section is the `native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness` guard for the typed native bridge API diagnostic sink platform adapter payload retention TTL cleanup failure/rollback harness behind the checked diagnostic sink platform adapter payload retention TTL cleanup/expiry harness. It does not enable production issuance and it does not make `smoke:token-bootstrap-issuance` runnable.

Default mode proves production remains `challenge_submit_public/disabled`, current public server source has no runtime issuance references, TTL cleanup/expiry readiness is required, Android/iOS/desktop TTL cleanup failure/rollback declarations are required, TTL cleanup expiry failure or partial cleanup error is rejected locally, cleanup rejected and rolled back locally preserves the in-memory ring cap, rollback required and rollback idempotent are pinned, expired payload not restored is enforced, expired payloads are not replayed, queues have no growth beyond cap, and no persistent storage writes, export on failure, OS telemetry on failure, network, mutation, issuance, or public token issuance paths are allowed.

The emergency override is:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS=0
```

Use it only for a documented emergency rollback. It must not be used to ship runtime token issuance.

## Token-bootstrap Native Local Confirmation Bridge API Diagnostic Sink Platform Adapter Payload Retention TTL Cleanup Recovery/Retry Harness

After typed native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/retry harnesses, checked TTL cleanup failure/rollback dependency, CI/deploy preflight, or local diagnostics adapter payload cleanup-retry behavior changes on production:

```bash
cd /opt/phantom
npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness
```

This section is the `native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness` guard for the typed native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/retry harness behind the checked diagnostic sink platform adapter payload retention TTL cleanup failure/rollback harness. It does not enable production issuance and it does not make `smoke:token-bootstrap-issuance` runnable.

Default mode proves production remains `challenge_submit_public/disabled`, current public server source has no runtime issuance references, TTL cleanup failure/rollback readiness is required, Android/iOS/desktop TTL cleanup recovery/retry declarations are required, retry after TTL cleanup failure/rollback stays local, cleanup rejected and rolled back locally is the only prior failure state, retry can only reload the checked TTL-expiry case, expired payloads are not restored or replayed, queues have no growth beyond cap, and no persistent storage writes, export on failure, OS telemetry on failure, network, mutation, issuance, or public token issuance paths are allowed.

The emergency override is:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_RETRY_HARNESS=0
```

Use it only for a documented emergency rollback. It must not be used to ship runtime token issuance.

## Token-bootstrap Native Local Confirmation Bridge API Diagnostic Sink Platform Adapter Payload Retention TTL Cleanup Recovery/Backoff Harness

After typed native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/backoff harnesses, checked TTL cleanup recovery/retry dependency, CI/deploy preflight, or local diagnostics adapter payload cleanup-retry backoff behavior changes on production:

```bash
cd /opt/phantom
npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness
```

This section is the `native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness` guard for the typed native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/backoff harness behind the checked diagnostic sink platform adapter payload retention TTL cleanup recovery/retry harness. It does not enable production issuance and it does not make `smoke:token-bootstrap-issuance` runnable.

Default mode proves production remains `challenge_submit_public/disabled`, current public server source has no runtime issuance references, TTL cleanup recovery/retry readiness is required, Android/iOS/desktop TTL cleanup recovery/backoff declarations are required, retry after TTL cleanup recovery/retry stays local, bounded backoff after TTL cleanup recovery/retry uses a fixed `[250, 1000, 5000]` ms schedule, bounded local backoff without timer spin is required, retry is suppressed during backoff, cleanup rejected and rolled back locally remains the prior failure state, expired payloads are not restored or replayed, queues have no growth beyond cap, there is no CPU spin, no timer spin, no signal amplification, no persistent storage writes, no export on failure, no export on backoff, no OS telemetry on failure, no OS telemetry on backoff, and no network, mutation, issuance, or public token issuance paths are allowed.

The emergency override is:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS=0
```

Use it only for a documented emergency rollback. It must not be used to ship runtime token issuance.

## Token-bootstrap Native Local Confirmation Bridge API Diagnostic Sink Platform Adapter Payload Retention TTL Cleanup Recovery/Jitter Harness

After typed native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/jitter harnesses, checked TTL cleanup recovery/backoff dependency, CI/deploy preflight, or local diagnostics adapter payload cleanup-retry jitter behavior changes on production:

```bash
cd /opt/phantom
npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness
```

This section is the `native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_jitter_harness` guard for the typed native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/jitter harness behind the checked diagnostic sink platform adapter payload retention TTL cleanup recovery/backoff harness. It does not enable production issuance and it does not make `smoke:token-bootstrap-issuance` runnable.

Default mode proves production remains `challenge_submit_public/disabled`, current public server source has no runtime issuance references, TTL cleanup recovery/backoff readiness is required, Android/iOS/desktop TTL cleanup recovery/jitter declarations are required, retry after TTL cleanup recovery/backoff stays local, bounded backoff after TTL cleanup recovery/backoff remains pinned to the fixed `[250, 1000, 5000]` ms schedule, deterministic jitter after TTL cleanup recovery/backoff uses a fixed `[0, 31, 83]` ms schedule, deterministic local jitter without fingerprintable timing is required, jitter can derive only from redacted retention case index data, cleanup rejected and rolled back locally remains the prior failure state, expired payloads are not restored or replayed, queues have no growth beyond cap, there is no CPU spin, no timer spin, no signal amplification, no random API, no wall-clock fingerprint, no device fingerprint timing, no network timing signal, no identifier-derived jitter, no persistent storage writes, no export on failure, no export on backoff, no OS telemetry on failure, no OS telemetry on backoff, and no network, mutation, issuance, or public token issuance paths are allowed.

The emergency override is:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_JITTER_HARNESS=0
```

Use it only for a documented emergency rollback. It must not be used to ship runtime token issuance.

## Incident Actions

If `.env`, backups, SQL dumps, archives, or TURN configs were exposed:

1. Remove the exposed files from all public paths.
2. Check access logs for downloads.
3. Rotate `BOT_TOKEN`.
4. Rotate `TURN_SHARED_SECRET`.
5. Rotate database and Redis passwords if included.
6. Restart affected services.
7. Verify health.
8. Document the incident and exact time window.

If the app process is suspected compromised:

1. Preserve logs and timestamps.
2. Stop the service.
3. Rotate secrets.
4. Review deployed files for unexpected changes.
5. Re-deploy from a clean local workspace.
6. Re-run hardening.
7. Restart and verify.

## Pre-Deploy Safety Checklist

- Tests pass.
- Backend build passes.
- Mini App build passes.
- Full `npm run verify` passes.
- `scripts/deploy.sh` local verify preflight is not skipped, except during a documented emergency.
- Token-bootstrap native bootstrap gate, mount-readiness, implementation-evidence, issuance-state, disabled-public-state, runtime-issuance-candidate, production-issuance-smoke-plan, native-ux-evidence-plan, native-ux-artifacts, native-ux-harness, native-protocol-package, native-protocol-adapters, native-local-confirmation-prototype, native-local-confirmation-state-machine, native-local-confirmation-reducer, Android/iOS/desktop local-confirmation screen, native-local-confirmation SDK boundary, Android/iOS/desktop local-confirmation UI module, and native-local-confirmation runtime package preflights are not skipped, except during a documented emergency.
- Verify CI is green when changes are pushed through a repository workflow.
- Production nginx smoke check passes after proxy changes.
- Production secret hygiene check passes after `.env`, database, Redis, TURN, or alert secret changes.
- Production log-retention check passes after journald, nginx, app-log, or TURN logging changes.
- `npm audit --omit=dev` has no actionable production findings.
- Deploy artifact check passes.
- No archives or backup folders in `static/`.
- No `.env` variants in deploy artifacts.
- No SQL dumps in public frontend artifacts.
- `.env` exists on VPS and is not overwritten by deploy.
- nginx denies sensitive path classes.
