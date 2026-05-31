# Native Token Bootstrap Local Confirmation Bridge API Scenario Harness

This document defines the `native_local_confirmation_bridge_api_scenario_harness` layer for Phantom native token bootstrap.

The deterministic native bridge API scenario harness sits after the checked bridge API stubs. It proves Android, iOS, and desktop bridge API declarations share the same callback trace before any real native implementation, runtime submit path, or enabled token issuance is reviewed.

Current server state remains `challenge_submit_public/disabled`.

## Scope

The harness checks platform declarations under:

- `native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiScenarioHarness.mjs`
- `native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiScenarioHarness.mjs`
- `native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiScenarioHarness.mjs`
- `native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiScenarioHarness.mjs`

Each platform harness must consume the checked bridge API stubs and preserve a deterministic callback trace:

1. `load_challenge_readonly_bridge`
2. `reduce_screen_event_bridge`
3. `reduce_sdk_event_bridge`
4. `start_platform_local_auth_bridge`
5. `reduce_screen_event_bridge`
6. `reduce_sdk_event_bridge`
7. `reduce_screen_event_bridge`
8. `build_signed_envelope_local_only_bridge`
9. `prepare_encrypted_delivery_preview_bridge`
10. `rollback_to_disabled_bridge`

This is a local scenario harness only. It has no network access, no production mutation, no persistent storage writes, no public token issuance, and no submit action.

## Required Guards

- The first callback must load the challenge read-only.
- Platform local auth must happen before local-only signing preview.
- The signing preview must stay local-only.
- Encrypted delivery preview must happen before rollback.
- Rollback must be the final callback.
- The harness must forbid challenge issue, signed-envelope submit, lifecycle token issue, lifecycle token rotation, lifecycle token persistence, background signing, auto approval, and network request callbacks.
- The public server must not import runtime issuance wiring.

## Verification

Run:

```bash
npm run check:token-bootstrap-native-local-confirmation-bridge-api-scenario-harness
```

This imports compiled `dist/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarness.js`, verifies the canonical fixture, imports Android/iOS/desktop `.mjs` harness declarations, requires checked bridge API stubs, checks callback trace order, and rejects runtime issuance markers.

The emergency deploy override is:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_SCENARIO_HARNESS=0
```

Use it only for documented recovery. It must not be used to enable runtime issuance.
