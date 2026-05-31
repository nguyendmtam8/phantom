# Phantom Architecture

## Runtime Components

Phantom currently consists of these major components:

- `src/bot.ts` - Telegram bot entry point.
- `src/api/server.ts` - Express REST API and static frontend serving.
- `src/api/wsServer.ts` - WebSocket server for realtime messaging and WebRTC signaling.
- `src/api/deviceLifecycleRuntimeWiring.ts` - lifecycle route dependency wiring for app-owned auth, Redis rate limiting, executor dispatch, and fanout broadcast.
- `src/api/deviceLifecycleFanoutBridge.ts` - bridge that lets the API route use WebSocket fanout without a `server.ts` -> `wsServer.ts` import cycle.
- `src/api/deviceLifecycleTokenBootstrapRoutes.ts` - unmounted token-bootstrap route factory for future challenge/submit auth and rate-limit boundaries.
- `src/api/deviceLifecycleTokenBootstrapAuthPreflightRoutes.ts` - guarded auth-preflight-only token-bootstrap route harness without token issue/rotate or transaction dependencies.
- `src/api/deviceLifecycleTokenBootstrapAuthPreflightRuntimeWiring.ts` - mounted disabled public token-bootstrap auth-preflight runtime wiring for app-owned auth, Redis rate limiting, and `bootstrap_not_enabled` responses.
- `src/api/deviceLifecycleTokenBootstrapRuntimeWiring.ts` - unmounted token-bootstrap runtime dependency wiring for app-owned auth, Redis rate limiting, and private executor dispatch.
- `src/shared/identityProtocolCore.ts` - Phase 1 shared identity protocol reference for safety-number material and `phantom-idv1:` QR verification payloads, compiled with the backend and checked against Mini App behavior plus deterministic vectors.
- `src/shared/contactWarningProtocolCore.ts` - Phase 1 shared lifecycle `contact_warning` protocol reference for warning parsing, applied API response consumption, and UI model derivation, compiled with the backend and checked against Mini App behavior, backend policy, and deterministic vectors.
- `src/shared/deviceLifecycleProtocolCore.ts` - Phase 1 shared device lifecycle protocol reference for link/revoke payloads, signing material, signed envelopes, and public signature verification, compiled with the backend and checked against Mini App behavior, backend validation, and deterministic vectors.
- `src/shared/messageEnvelopeProtocolCore.ts` - Phase 1 shared message envelope protocol reference for plaintext v1 envelopes and message/attachment AAD metadata, compiled with the backend and checked against Mini App behavior plus deterministic vectors.
- `src/shared/callVerificationProtocolCore.ts` - Phase 1 shared WebRTC call verification protocol reference for DTLS fingerprint extraction/normalization and `phantom-sas-v1` SAS computation, compiled with the backend and checked against Mini App behavior plus deterministic vectors.
- `src/services/authService.ts` - Telegram initData validation and user upsert helpers.
- `src/services/sessionService.ts` - Redis-backed session/message/key/attachment lifecycle.
- `src/services/deviceLifecycleTokenBootstrapPolicy.ts` - future native lifecycle token-bootstrap policy for signed challenge-bound token issue/rotation decisions.
- `src/services/deviceLifecycleTokenBootstrapChallengeService.ts` - private PostgreSQL-backed one-time challenge issue/load/consume service for future native token bootstrap.
- `src/services/deviceLifecycleTokenDeliveryEnvelope.ts` - encrypted target-device token delivery envelope primitive for future linked-device lifecycle token issue.
- `src/services/deviceLifecycleTokenBootstrapTransactionService.ts` - private transaction orchestrator for bootstrap challenge consume, lifecycle token issue/rotate, encrypted delivery, and rollback on failure.
- `src/services/deviceLifecycleTokenBootstrapApiContract.ts` - unmounted API contract for future token-bootstrap challenge/submit request and response mapping.
- `src/services/deviceLifecycleTokenBootstrapApiExecutor.ts` - private token-bootstrap executor for auth-bound challenge issue and signed-envelope transaction dispatch.
- `src/services/deviceLifecycleTokenBootstrapNativeClientContract.ts` - native client readiness contract for Android/iOS/desktop secure storage, local confirmation, and linked-device token delivery.
- `src/services/deviceLifecycleAndroidSecureStorageContract.ts` - Android secure-storage adapter contract for AndroidKeyStore-backed lifecycle token and private-key storage.
- `src/services/deviceLifecycleAndroidLocalAuthSigningContract.ts` - Android local-auth signing/decrypt adapter contract for per-use user presence before bootstrap signing or linked-device token decrypt.
- `src/services/deviceLifecycleIosSecureStorageLocalAuthContract.ts` - iOS secure-storage/local-auth adapter contract for Keychain/Secure Enclave-backed lifecycle secrets and per-use LocalAuthentication before private-key use.
- `src/services/deviceLifecycleDesktopSecureStorageLocalAuthContract.ts` - desktop secure-storage/local-auth adapter contract for Windows/macOS/Linux OS vault storage and per-use local confirmation before private-key use.
- `src/services/deviceLifecycleTokenBootstrapCrossPlatformGate.ts` - combined shared/Android/iOS/desktop fixture gate and runtime token-bootstrap issuance guard.
- `src/services/deviceLifecycleTokenBootstrapMountReadiness.ts` - token-bootstrap mount-readiness contract for reviewed disabled auth-preflight exposure and future runtime transitions.
- `src/services/deviceLifecycleTokenBootstrapImplementationEvidence.ts` - Android/iOS/desktop implementation-evidence registry required before future token issuance.
- `src/services/deviceLifecycleTokenBootstrapIssuanceState.ts` - explicit issuance-state guard for future challenge/submit exposure and token issuance.
- `src/services/deviceLifecycleTokenBootstrapDisabledPublicStatePlan.ts` - reviewed disabled public challenge/submit mount plan that keeps future public routes returning `bootstrap_not_enabled`.
- `src/services/deviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlan.ts` - runtime issuance candidate guard that keeps production disabled while checking private runtime primitives, native evidence, smoke, operations, CI, and deploy gates.
- `src/services/deviceLifecycleTokenBootstrapProductionIssuanceSmokePlan.ts` - future production issuance smoke guard that keeps production disabled while requiring no-plaintext-token smoke coverage before enabled issuance.
- `src/services/deviceLifecycleTokenBootstrapNativeUxEvidencePlan.ts` - native UX evidence guard for Android/iOS/desktop local confirmation, linked-device decrypt, recovery/rollback, and release artifacts before enabled issuance.
- `src/services/deviceLifecycleTokenBootstrapNativeUxArtifactSet.ts` - native UX artifact guard that keeps production disabled while checking Android/iOS/desktop artifact files under `native/`.
- `src/services/deviceLifecycleTokenBootstrapNativeUxHarness.ts` - native UX harness guard that imports runnable Android/iOS/desktop `.mjs` declarations without network access or production mutation.
- `src/services/deviceLifecycleContactWarningNativeActionHarness.ts` - contact-warning native action harness guard that imports Android/iOS/desktop `.mjs` declarations consuming the shared action fixture without network access or production mutation.
- `src/services/deviceLifecycleContactWarningNativeUiStateContract.ts` - contact-warning native UI state contract guard that imports Android/iOS/desktop `.mjs` declarations consuming the native action harness.
- `src/services/deviceLifecycleContactWarningNativeScenarioReducer.ts` - contact-warning native scenario reducer guard that imports Android/iOS/desktop `.mjs` declarations consuming the native UI state contract and rejecting bypass traces.
- `src/services/deviceLifecycleContactWarningNativeScreenUxHarness.ts` - contact-warning native screen UX guard that imports Android/iOS/desktop `.mjs` declarations consuming the native scenario reducer and required screen-surface bindings.
- `src/services/deviceLifecycleContactWarningNativePlatformAdapterFacade.ts` - contact-warning native platform adapter facade guard that imports Android/iOS/desktop `.mjs` declarations consuming the native screen UX harness and required local operation bindings.
- `src/services/deviceLifecycleContactWarningNativePlatformAdapterScenarioHarness.ts` - contact-warning native platform adapter scenario harness guard that imports Android/iOS/desktop `.mjs` declarations consuming the platform adapter facade and deterministic local operation traces.
- `src/services/deviceLifecycleContactWarningNativePlatformAdapterPayloadFixtures.ts` - contact-warning native platform adapter payload fixture guard that imports Android/iOS/desktop `.mjs` declarations consuming the scenario harness and typed local operation payload schemas.
- `src/services/deviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarness.ts` - contact-warning native platform adapter replay/idempotency guard that imports Android/iOS/desktop `.mjs` declarations consuming the payload fixtures and duplicate local operation replay policies.
- `src/services/deviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarness.ts` - contact-warning native platform adapter failure/rollback guard that imports Android/iOS/desktop `.mjs` declarations consuming the replay/idempotency harness and malformed replay/local-operation rollback policies.
- `src/services/deviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarness.ts` - contact-warning native platform adapter telemetry/redaction guard that imports Android/iOS/desktop `.mjs` declarations consuming the failure/rollback harness and redacted local diagnostic policies.
- `src/services/deviceLifecycleContactWarningNativeDiagnosticSinkHarness.ts` - contact-warning native diagnostic sink guard that imports Android/iOS/desktop `.mjs` declarations consuming the telemetry/redaction harness and local in-memory sink policies.
- `src/services/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarness.ts` - contact-warning native diagnostic sink platform adapter guard that imports Android/iOS/desktop `.mjs` declarations consuming the diagnostic sink harness and deny-by-default local adapter policies.
- `src/services/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.ts` - contact-warning native diagnostic sink platform adapter scenario guard that imports Android/iOS/desktop `.mjs` declarations consuming the diagnostic sink platform adapter harness and deterministic drop-without-export traces.
- `src/services/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.ts` - contact-warning native diagnostic sink platform adapter payload fixture guard that imports Android/iOS/desktop `.mjs` declarations consuming the scenario harness and typed redacted request/response payloads.
- `src/services/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.ts` - contact-warning native diagnostic sink platform adapter payload replay/idempotency guard that imports Android/iOS/desktop `.mjs` declarations consuming the payload fixtures and duplicate redacted payload drop policies.
- `src/services/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.ts` - contact-warning native diagnostic sink platform adapter payload failure/rollback guard that imports Android/iOS/desktop `.mjs` declarations consuming the replay/idempotency harness and malformed/failed duplicate rollback policies.
- `src/services/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.ts` - contact-warning native diagnostic sink platform adapter payload telemetry/redaction guard that imports Android/iOS/desktop `.mjs` declarations consuming the failure/rollback harness and redacted local diagnostic payload policies.
- `src/services/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.ts` - contact-warning native diagnostic sink platform adapter payload retention/backpressure guard that imports Android/iOS/desktop `.mjs` declarations consuming the telemetry/redaction harness and bounded volatile retention policies.
- `src/services/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.ts` - contact-warning native diagnostic sink platform adapter payload retention replay/overflow guard that imports Android/iOS/desktop `.mjs` declarations consuming the retention/backpressure harness and deterministic repeated overflow policies.
- `src/services/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.ts` - contact-warning native diagnostic sink platform adapter payload retention TTL cleanup/expiry guard that imports Android/iOS/desktop `.mjs` declarations consuming the retention replay/overflow harness and deterministic expiry cleanup policies.
- `src/services/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.ts` - contact-warning native diagnostic sink platform adapter payload retention TTL cleanup failure/rollback guard that imports Android/iOS/desktop `.mjs` declarations consuming the TTL cleanup/expiry harness and local rollback policies.
- `src/services/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.ts` - contact-warning native diagnostic sink platform adapter payload retention TTL cleanup recovery/retry guard that imports Android/iOS/desktop `.mjs` declarations consuming the failure/rollback harness and deterministic local retry policies.
- `src/services/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.ts` - contact-warning native diagnostic sink platform adapter payload retention TTL cleanup recovery/backoff guard that imports Android/iOS/desktop `.mjs` declarations consuming the recovery/retry harness and bounded local backoff policies.
- `src/services/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness.ts` - contact-warning native diagnostic sink platform adapter payload retention TTL cleanup recovery/jitter guard that imports Android/iOS/desktop `.mjs` declarations consuming the recovery/backoff harness and deterministic local jitter policies.
- `src/services/deviceLifecycleTokenBootstrapNativeProtocolPackage.ts` - shared native protocol package guard that imports one native `.mjs` package declaration for protocol refs, source-module refs, UX harness refs, and disabled runtime guards.
- `src/services/deviceLifecycleTokenBootstrapNativeProtocolAdapters.ts` - platform-local native protocol adapter guard that imports Android/iOS/desktop `.mjs` adapter declarations consuming the shared protocol package.
- `src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationPrototype.ts` - platform-local native local-confirmation prototype guard that imports Android/iOS/desktop `.mjs` screen/SDK declarations consuming the protocol adapters.
- `src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachine.ts` - shared native local-confirmation state-machine guard that imports one shared `.mjs` transition declaration consuming the platform prototypes.
- `src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationReducer.ts` - shared native local-confirmation reducer/scenario guard that imports one shared `.mjs` reducer declaration consuming the state machine.
- `src/services/deviceLifecycleTokenBootstrapAndroidLocalConfirmationScreen.ts` - Android local-confirmation screen guard that imports one Android `.mjs` screen declaration consuming the shared reducer.
- `src/services/deviceLifecycleTokenBootstrapIosLocalConfirmationScreen.ts` - iOS local-confirmation screen guard that imports one iOS `.mjs` screen declaration consuming the shared reducer.
- `src/services/deviceLifecycleTokenBootstrapDesktopLocalConfirmationScreen.ts` - desktop local-confirmation screen guard that imports one desktop `.mjs` screen declaration consuming the shared reducer.
- `src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundary.ts` - shared native local-confirmation SDK boundary guard that imports one shared `.mjs` SDK declaration consuming the reducer and Android/iOS/desktop screens.
- `src/services/deviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModule.ts` - Android native local-confirmation UI module guard that checks one Android `.mjs` declaration and Kotlin stub consuming the shared SDK boundary.
- `src/services/deviceLifecycleTokenBootstrapIosLocalConfirmationUiModule.ts` - iOS native local-confirmation UI module guard that checks one iOS `.mjs` declaration and Swift stub consuming the shared SDK boundary.
- `src/services/deviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModule.ts` - desktop native local-confirmation UI module guard that checks one desktop `.mjs` declaration and TypeScript desktop stub consuming the shared SDK boundary.
- `src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackage.ts` - shared native local-confirmation runtime package guard that checks one shared `.mjs` package consuming the SDK boundary plus Android/iOS/desktop UI module stubs.
- `src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapters.ts` - Android/iOS/desktop native local-confirmation bridge adapter guard that checks platform `.mjs` declarations consuming the shared runtime package.
- `src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubs.ts` - Android/iOS/desktop native bridge API stub guard that checks platform native source files behind the bridge adapter contract.
- `src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarness.ts` - deterministic native bridge API scenario harness guard that checks callback trace order over the bridge API stubs.
- `src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtures.ts` - typed native bridge API callback payload fixture guard that checks request/response payload shapes over the scenario harness.
- `src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures.ts` - typed native bridge API diagnostic sink platform adapter payload fixture guard that checks redacted request/response payload shapes over the scenario harness.
- `src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.ts` - typed native bridge API diagnostic sink platform adapter payload replay/idempotency guard that checks duplicate payload handling over the payload fixtures.
- `src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.ts` - typed native bridge API diagnostic sink platform adapter payload failure/rollback guard that checks malformed and failed duplicate payload handling over the replay/idempotency harness.
- `src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.ts` - typed native bridge API diagnostic sink platform adapter payload telemetry/redaction guard that checks redacted local diagnostic payloads over the failure/rollback harness.
- `src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.ts` - typed native bridge API diagnostic sink platform adapter payload retention/backpressure guard that checks bounded in-memory retention over the telemetry/redaction harness.
- `src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.ts` - typed native bridge API diagnostic sink platform adapter payload retention replay/overflow guard that checks deterministic repeated overflow handling over the retention/backpressure harness.
- `src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.ts` - typed native bridge API diagnostic sink platform adapter payload retention TTL cleanup/expiry guard that checks deterministic expiry cleanup over the retention replay/overflow harness.
- `src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.ts` - typed native bridge API diagnostic sink platform adapter payload retention TTL cleanup failure/rollback guard that checks failed cleanup rollback over the TTL cleanup/expiry harness.
- `src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.ts` - typed native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/retry guard that checks retry after failed cleanup over the failure/rollback harness.
- `src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.ts` - typed native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/backoff guard that checks bounded local backoff over the recovery/retry harness.
- `src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness.ts` - typed native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/jitter guard that checks deterministic local jitter over the recovery/backoff harness.
- `native/{android,ios,desktop}/token-bootstrap/` - protocol-first native UX artifact files for local confirmation, linked-device decrypt, recovery/rollback, and release-test behavior.
- `native/shared/contact-warning/contactWarningNativeActionHarness.mjs` - shared contact-warning native action harness declaration factory for future Android/iOS/desktop warning-action UI.
- `native/{android,ios,desktop}/contact-warning/contactWarningNativeActionHarness.mjs` - platform-local contact-warning action declarations over the shared action fixture.
- `native/shared/contact-warning/contactWarningNativeUiStateContract.mjs` - shared contact-warning native UI state declaration factory for future Android/iOS/desktop warning-action surfaces.
- `native/{android,ios,desktop}/contact-warning/contactWarningNativeUiStateContract.mjs` - platform-local contact-warning UI state declarations over the native action harness.
- `native/shared/contact-warning/contactWarningNativeScenarioReducer.mjs` - shared contact-warning native scenario reducer declaration factory for future Android/iOS/desktop warning-action state machines.
- `native/{android,ios,desktop}/contact-warning/contactWarningNativeScenarioReducer.mjs` - platform-local contact-warning scenario reducer declarations over the native UI state contract.
- `native/shared/contact-warning/contactWarningNativeScreenUxHarness.mjs` - shared contact-warning native screen UX harness declaration factory for future Android/iOS/desktop warning surfaces.
- `native/{android,ios,desktop}/contact-warning/contactWarningNativeScreenUxHarness.mjs` - platform-local contact-warning screen UX declarations over the native scenario reducer.
- `native/shared/contact-warning/contactWarningNativePlatformAdapterFacade.mjs` - shared contact-warning native platform adapter facade declaration factory for future Android/iOS/desktop local operation bindings.
- `native/{android,ios,desktop}/contact-warning/contactWarningNativePlatformAdapterFacade.mjs` - platform-local contact-warning platform adapter facade declarations over the native screen UX harness.
- `native/shared/contact-warning/contactWarningNativePlatformAdapterScenarioHarness.mjs` - shared contact-warning native platform adapter scenario harness declaration factory for deterministic local operation traces.
- `native/{android,ios,desktop}/contact-warning/contactWarningNativePlatformAdapterScenarioHarness.mjs` - platform-local contact-warning platform adapter scenario declarations over the platform adapter facade.
- `native/shared/contact-warning/contactWarningNativePlatformAdapterPayloadFixtures.mjs` - shared contact-warning native platform adapter payload fixture declaration factory for typed local operation payload schemas.
- `native/{android,ios,desktop}/contact-warning/contactWarningNativePlatformAdapterPayloadFixtures.mjs` - platform-local contact-warning platform adapter payload fixture declarations over the scenario harness.
- `native/shared/contact-warning/contactWarningNativePlatformAdapterReplayIdempotencyHarness.mjs` - shared contact-warning native platform adapter replay/idempotency declaration factory for duplicate local operation policies.
- `native/{android,ios,desktop}/contact-warning/contactWarningNativePlatformAdapterReplayIdempotencyHarness.mjs` - platform-local contact-warning platform adapter replay/idempotency declarations over the payload fixtures.
- `native/shared/contact-warning/contactWarningNativePlatformAdapterFailureRollbackHarness.mjs` - shared contact-warning native platform adapter failure/rollback declaration factory for malformed replay and local-operation rollback policies.
- `native/{android,ios,desktop}/contact-warning/contactWarningNativePlatformAdapterFailureRollbackHarness.mjs` - platform-local contact-warning platform adapter failure/rollback declarations over the replay/idempotency harness.
- `native/shared/contact-warning/contactWarningNativePlatformAdapterTelemetryRedactionHarness.mjs` - shared contact-warning native platform adapter telemetry/redaction declaration factory for redacted local diagnostics.
- `native/{android,ios,desktop}/contact-warning/contactWarningNativePlatformAdapterTelemetryRedactionHarness.mjs` - platform-local contact-warning platform adapter telemetry/redaction declarations over the failure/rollback harness.
- `native/shared/contact-warning/contactWarningNativeDiagnosticSinkHarness.mjs` - shared contact-warning native diagnostic sink declaration factory for local in-memory redacted sinks.
- `native/{android,ios,desktop}/contact-warning/contactWarningNativeDiagnosticSinkHarness.mjs` - platform-local contact-warning diagnostic sink declarations over the telemetry/redaction harness.
- `native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterHarness.mjs` - shared contact-warning native diagnostic sink platform adapter declaration factory for deny-by-default local adapter behavior.
- `native/{android,ios,desktop}/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterHarness.mjs` - platform-local contact-warning diagnostic sink platform adapter declarations over the diagnostic sink harness.
- `native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.mjs` - shared contact-warning native diagnostic sink platform adapter scenario declaration factory for deterministic drop-without-export traces.
- `native/{android,ios,desktop}/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.mjs` - platform-local contact-warning diagnostic sink platform adapter scenario declarations over the platform adapter harness.
- `native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.mjs` - shared contact-warning native diagnostic sink platform adapter payload fixture factory for typed redacted adapter payloads.
- `native/{android,ios,desktop}/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.mjs` - platform-local contact-warning diagnostic sink platform adapter payload declarations over the scenario harness.
- `native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs` - shared contact-warning native diagnostic sink platform adapter payload replay/idempotency factory for duplicate redacted payload handling.
- `native/{android,ios,desktop}/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs` - platform-local contact-warning diagnostic sink platform adapter payload replay/idempotency declarations over the payload fixtures.
- `native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs` - shared contact-warning native diagnostic sink platform adapter payload failure/rollback factory for malformed or failed duplicate redacted payload handling.
- `native/{android,ios,desktop}/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs` - platform-local contact-warning diagnostic sink platform adapter payload failure/rollback declarations over the replay/idempotency harness.
- `native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs` - shared contact-warning native diagnostic sink platform adapter payload telemetry/redaction factory for redacted local failure diagnostics.
- `native/{android,ios,desktop}/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs` - platform-local contact-warning diagnostic sink platform adapter payload telemetry/redaction declarations over the failure/rollback harness.
- `native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs` - shared contact-warning native diagnostic sink platform adapter payload retention/backpressure factory for bounded volatile redacted diagnostic retention.
- `native/{android,ios,desktop}/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs` - platform-local contact-warning diagnostic sink platform adapter payload retention/backpressure declarations over the telemetry/redaction harness.
- `native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs` - shared contact-warning native diagnostic sink platform adapter payload retention replay/overflow factory for repeated buffer-full handling.
- `native/{android,ios,desktop}/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs` - platform-local contact-warning diagnostic sink platform adapter payload retention replay/overflow declarations over the retention/backpressure harness.
- `native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs` - shared contact-warning native diagnostic sink platform adapter payload retention TTL cleanup/expiry factory for expired in-memory diagnostic cleanup.
- `native/{android,ios,desktop}/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs` - platform-local contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry declarations over the retention replay/overflow harness.
- `native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.mjs` - shared contact-warning native diagnostic sink platform adapter payload retention TTL cleanup failure/rollback factory for failed cleanup rollback.
- `native/{android,ios,desktop}/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.mjs` - platform-local contact-warning diagnostic sink platform adapter payload retention TTL cleanup failure/rollback declarations over the TTL cleanup/expiry harness.
- `native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.mjs` - shared contact-warning native diagnostic sink platform adapter payload retention TTL cleanup recovery/retry factory for deterministic retry after failed cleanup rollback.
- `native/{android,ios,desktop}/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.mjs` - platform-local contact-warning diagnostic sink platform adapter payload retention TTL cleanup recovery/retry declarations over the failure/rollback harness.
- `native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs` - shared contact-warning native diagnostic sink platform adapter payload retention TTL cleanup recovery/backoff factory for bounded local backoff after failed cleanup retry.
- `native/{android,ios,desktop}/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs` - platform-local contact-warning diagnostic sink platform adapter payload retention TTL cleanup recovery/backoff declarations over the recovery/retry harness.
- `native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness.mjs` - shared contact-warning native diagnostic sink platform adapter payload retention TTL cleanup recovery/jitter factory for deterministic local jitter after bounded cleanup backoff.
- `native/{android,ios,desktop}/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness.mjs` - platform-local contact-warning diagnostic sink platform adapter payload retention TTL cleanup recovery/jitter declarations over the recovery/backoff harness.
- `native/shared/token-bootstrap/tokenBootstrapNativeProtocolPackage.mjs` - shared importable native protocol package declaration for future Android/iOS/desktop SDK work.
- `native/{android,ios,desktop}/token-bootstrap/tokenBootstrapProtocolAdapter.mjs` - platform-local native protocol adapter declarations for future SDK/prototype work.
- `native/{android,ios,desktop}/token-bootstrap/tokenBootstrapLocalConfirmationPrototype.mjs` - platform-local local-confirmation prototype declarations for future SDK/screen work.
- `native/shared/token-bootstrap/tokenBootstrapLocalConfirmationStateMachine.mjs` - shared local-confirmation transition table for future native SDK work.
- `native/shared/token-bootstrap/tokenBootstrapLocalConfirmationSdkBoundary.mjs` - shared local-confirmation SDK boundary declaration for future native SDK imports.
- `native/shared/token-bootstrap/tokenBootstrapLocalConfirmationRuntimePackage.mjs` - shared local-confirmation runtime package declaration for future platform UI module consolidation.
- `native/{android,ios,desktop}/token-bootstrap/tokenBootstrapLocalConfirmationBridgeAdapter.mjs` - platform-local bridge adapter declarations for future native runtime bridge APIs.
- `native/{android,ios,desktop}/token-bootstrap/NativeLocalConfirmationBridgeAdapter.*` - platform-native bridge API stub files for future local-confirmation runtime bridge APIs.
- `native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiScenarioHarness.mjs` - shared deterministic bridge API scenario harness declaration and trace runner.
- `native/{android,ios,desktop}/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiScenarioHarness.mjs` - platform-local deterministic bridge API scenario declarations over the native bridge API stubs.
- `native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiPayloadFixtures.mjs` - shared typed bridge API callback payload fixture declaration.
- `native/{android,ios,desktop}/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiPayloadFixtures.mjs` - platform-local typed bridge API callback payload fixture declarations over the scenario harness.
- `native/android/token-bootstrap/TokenBootstrapLocalConfirmationModule.kt` - Android Kotlin local-confirmation UI module stub for future native integration.
- `tests/fixtures/native-token-bootstrap-client-contract.v1.json` - native client readiness compatibility fixtures for future platform CI.
- `tests/fixtures/android-secure-storage-adapter.v1.json` - Android secure-storage adapter compatibility fixtures.
- `tests/fixtures/android-local-auth-signing-adapter.v1.json` - Android local-auth signing/decrypt compatibility fixtures.
- `tests/fixtures/ios-secure-storage-local-auth-adapter.v1.json` - iOS secure-storage/local-auth compatibility fixtures.
- `tests/fixtures/desktop-secure-storage-local-auth-adapter.v1.json` - desktop secure-storage/local-auth compatibility fixtures.
- `tests/fixtures/native-token-bootstrap-cross-platform-gate.v1.json` - combined pre-mount gate fixture for shared and platform native bootstrap contracts.
- `tests/fixtures/native-token-bootstrap-mount-readiness.v1.json` - token-bootstrap mount-readiness fixture and review checklist.
- `tests/fixtures/native-token-bootstrap-implementation-evidence.v1.json` - implementation-evidence registry fixture for future token issuance.
- `tests/fixtures/native-token-bootstrap-issuance-state.v1.json` - issuance-state fixture for future public challenge/submit and token issuance transitions.
- `tests/fixtures/native-token-bootstrap-disabled-public-state-plan.v1.json` - disabled public challenge/submit plan fixture.
- `tests/fixtures/native-token-bootstrap-runtime-issuance-candidate-plan.v1.json` - runtime issuance candidate plan fixture.
- `tests/fixtures/native-token-bootstrap-production-issuance-smoke-plan.v1.json` - production issuance smoke plan fixture.
- `tests/fixtures/native-token-bootstrap-native-ux-evidence-plan.v1.json` - native UX evidence plan fixture.
- `tests/fixtures/native-token-bootstrap-native-ux-artifacts.v1.json` - native UX artifact-set fixture.
- `tests/fixtures/native-token-bootstrap-native-ux-harness.v1.json` - native UX harness fixture.
- `tests/fixtures/device-lifecycle-contact-warning-native-action-harness.v1.json` - contact-warning native action harness fixture.
- `tests/fixtures/device-lifecycle-contact-warning-native-ui-state-contract.v1.json` - contact-warning native UI state contract fixture.
- `tests/fixtures/device-lifecycle-contact-warning-native-scenario-reducer.v1.json` - contact-warning native scenario reducer fixture.
- `tests/fixtures/device-lifecycle-contact-warning-native-screen-ux-harness.v1.json` - contact-warning native screen UX harness fixture.
- `tests/fixtures/device-lifecycle-contact-warning-native-platform-adapter-facade.v1.json` - contact-warning native platform adapter facade fixture.
- `tests/fixtures/device-lifecycle-contact-warning-native-platform-adapter-scenario-harness.v1.json` - contact-warning native platform adapter scenario harness fixture.
- `tests/fixtures/device-lifecycle-contact-warning-native-platform-adapter-payload-fixtures.v1.json` - contact-warning native platform adapter payload fixture set.
- `tests/fixtures/device-lifecycle-contact-warning-native-platform-adapter-replay-idempotency-harness.v1.json` - contact-warning native platform adapter replay/idempotency fixture set.
- `tests/fixtures/device-lifecycle-contact-warning-native-platform-adapter-failure-rollback-harness.v1.json` - contact-warning native platform adapter failure/rollback fixture set.
- `tests/fixtures/device-lifecycle-contact-warning-native-platform-adapter-telemetry-redaction-harness.v1.json` - contact-warning native platform adapter telemetry/redaction fixture set.
- `tests/fixtures/device-lifecycle-contact-warning-native-diagnostic-sink-harness.v1.json` - contact-warning native diagnostic sink fixture set.
- `tests/fixtures/device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-harness.v1.json` - contact-warning native diagnostic sink platform adapter fixture set.
- `tests/fixtures/device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-scenario-harness.v1.json` - contact-warning native diagnostic sink platform adapter scenario fixture set.
- `tests/fixtures/device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-fixtures.v1.json` - contact-warning native diagnostic sink platform adapter payload fixture set.
- `tests/fixtures/device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness.v1.json` - contact-warning native diagnostic sink platform adapter payload replay/idempotency fixture set.
- `tests/fixtures/device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness.v1.json` - contact-warning native diagnostic sink platform adapter payload failure/rollback fixture set.
- `tests/fixtures/device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness.v1.json` - contact-warning native diagnostic sink platform adapter payload telemetry/redaction fixture set.
- `tests/fixtures/device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness.v1.json` - contact-warning native diagnostic sink platform adapter payload retention/backpressure fixture set.
- `tests/fixtures/device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness.v1.json` - contact-warning native diagnostic sink platform adapter payload retention replay/overflow fixture set.
- `tests/fixtures/device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness.v1.json` - contact-warning native diagnostic sink platform adapter payload retention TTL cleanup/expiry fixture set.
- `tests/fixtures/device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness.v1.json` - contact-warning native diagnostic sink platform adapter payload retention TTL cleanup failure/rollback fixture set.
- `tests/fixtures/device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness.v1.json` - contact-warning native diagnostic sink platform adapter payload retention TTL cleanup recovery/retry fixture set.
- `tests/fixtures/device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness.v1.json` - contact-warning native diagnostic sink platform adapter payload retention TTL cleanup recovery/backoff fixture set.
- `tests/fixtures/device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness.v1.json` - contact-warning native diagnostic sink platform adapter payload retention TTL cleanup recovery/jitter fixture set.
- `tests/fixtures/native-token-bootstrap-native-protocol-package.v1.json` - native protocol package fixture.
- `tests/fixtures/native-token-bootstrap-native-protocol-adapters.v1.json` - native protocol adapters fixture.
- `tests/fixtures/native-token-bootstrap-native-local-confirmation-prototype.v1.json` - native local-confirmation prototype fixture.
- `tests/fixtures/native-token-bootstrap-native-local-confirmation-state-machine.v1.json` - native local-confirmation state-machine fixture.
- `tests/fixtures/native-token-bootstrap-native-local-confirmation-reducer.v1.json` - native local-confirmation reducer/scenario fixture.
- `tests/fixtures/native-token-bootstrap-android-local-confirmation-screen.v1.json` - Android local-confirmation screen fixture.
- `tests/fixtures/native-token-bootstrap-ios-local-confirmation-screen.v1.json` - iOS local-confirmation screen fixture.
- `tests/fixtures/native-token-bootstrap-desktop-local-confirmation-screen.v1.json` - desktop local-confirmation screen fixture.
- `tests/fixtures/native-token-bootstrap-native-local-confirmation-sdk-boundary.v1.json` - shared native local-confirmation SDK boundary fixture.
- `tests/fixtures/native-token-bootstrap-android-local-confirmation-ui-module.v1.json` - Android native local-confirmation UI module fixture.
- `tests/fixtures/native-token-bootstrap-ios-local-confirmation-ui-module.v1.json` - iOS native local-confirmation UI module fixture.
- `tests/fixtures/native-token-bootstrap-desktop-local-confirmation-ui-module.v1.json` - desktop native local-confirmation UI module fixture.
- `tests/fixtures/native-token-bootstrap-native-local-confirmation-runtime-package.v1.json` - shared native local-confirmation runtime package fixture.
- `tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-adapters.v1.json` - native local-confirmation bridge adapters fixture.
- `tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-stubs.v1.json` - native local-confirmation bridge API stubs fixture.
- `tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-scenario-harness.v1.json` - native bridge API scenario harness fixture.
- `tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-payload-fixtures.v1.json` - native bridge API callback payload fixture set.
- `tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-adapter-facade.v1.json` - native bridge API adapter facade fixture set.
- `tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-replay-idempotency-harness.v1.json` - native bridge API replay/idempotency harness fixture set.
- `tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-failure-rollback-harness.v1.json` - native bridge API failure/rollback harness fixture set.
- `tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-telemetry-redaction-harness.v1.json` - native bridge API telemetry/redaction harness fixture set.
- `tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-stubs.v1.json` - native bridge API diagnostic sink stubs fixture set.
- `tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-harness.v1.json` - native bridge API diagnostic sink platform adapter harness fixture set.
- `tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-scenario-harness.v1.json` - native bridge API diagnostic sink platform adapter scenario harness fixture set.
- `tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-fixtures.v1.json` - native bridge API diagnostic sink platform adapter payload fixture set.
- `tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness.v1.json` - native bridge API diagnostic sink platform adapter payload replay/idempotency fixture set.
- `tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-failure-rollback-harness.v1.json` - native bridge API diagnostic sink platform adapter payload failure/rollback fixture set.
- `tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness.v1.json` - native bridge API diagnostic sink platform adapter payload telemetry/redaction fixture set.
- `tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness.v1.json` - native bridge API diagnostic sink platform adapter payload retention/backpressure fixture set.
- `tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness.v1.json` - native bridge API diagnostic sink platform adapter payload retention replay/overflow fixture set.
- `tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness.v1.json` - native bridge API diagnostic sink platform adapter payload retention TTL cleanup/expiry fixture set.
- `tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness.v1.json` - native bridge API diagnostic sink platform adapter payload retention TTL cleanup failure/rollback fixture set.
- `tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness.v1.json` - native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/retry fixture set.
- `tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness.v1.json` - native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/backoff fixture set.
- `tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness.v1.json` - native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/jitter fixture set.
- `scripts/check-native-bootstrap-gate.js` - deploy-time compiled `dist` check for the combined native bootstrap gate and runtime token-bootstrap issuance state.
- `scripts/check-token-bootstrap-mount-readiness.js` - deploy-time compiled `dist` check for safe unmounted state and blocked auth-preflight readiness without review evidence.
- `scripts/check-token-bootstrap-implementation-evidence.js` - deploy-time compiled `dist` check for native implementation evidence and token-bootstrap mount markers.
- `scripts/check-token-bootstrap-issuance-state.js` - deploy-time compiled `dist` check for current disabled public state, enabled declarations, and public transaction/token markers.
- `scripts/check-token-bootstrap-disabled-public-state.js` - deploy-time compiled `dist` check for disabled public challenge/submit plan, smoke expectations, rollback commands, and runtime issuance marker rejection.
- `scripts/check-token-bootstrap-runtime-issuance-candidate.js` - deploy-time compiled `dist` check for future runtime issuance candidate prerequisites while production remains disabled.
- `scripts/check-token-bootstrap-production-issuance-smoke-plan.js` - deploy-time compiled `dist` check for future production issuance smoke requirements while production remains disabled.
- `scripts/check-token-bootstrap-native-ux-evidence-plan.js` - deploy-time compiled `dist` check for native UX evidence requirements while production remains disabled.
- `scripts/check-token-bootstrap-native-ux-artifacts.js` - deploy-time compiled `dist` and `native/` file check for native UX artifacts while production remains disabled.
- `scripts/check-token-bootstrap-native-ux-harness.js` - deploy-time compiled `dist` and `.mjs` import check for runnable native UX harness declarations while production remains disabled.
- `scripts/check-shared-contact-warning-protocol-core.js` - deploy-time compiled `dist` check for the shared lifecycle `contact_warning` protocol core, deterministic vectors, Mini App/backend policy alignment, source forbidden markers, docs, verify, CI, and deploy wiring.
- `scripts/check-shared-device-lifecycle-protocol-core.js` - deploy-time compiled `dist` check for the shared device lifecycle protocol core, deterministic vectors, Mini App/backend validation alignment, source forbidden markers, docs, verify, CI, and deploy wiring.
- `scripts/check-shared-message-envelope-protocol-core.js` - deploy-time compiled `dist` check for the shared message envelope protocol core, deterministic vectors, Mini App source alignment markers, source forbidden markers, docs, verify, CI, and deploy wiring.
- `scripts/check-shared-call-verification-protocol-core.js` - deploy-time compiled `dist` check for the shared call verification protocol core, deterministic vectors, Mini App source alignment markers, source forbidden markers, docs, verify, CI, and deploy wiring.
- `scripts/check-shared-protocol-conformance.js` - deploy-time compiled aggregate `dist` check that runs the Phase 1 shared identity, contact-warning, device lifecycle, message envelope, and call verification cores against deterministic protocol vectors as one conformance boundary.
- `scripts/check-protocol-vectors.js` - release-gate wrapper for the canonical `tests/protocol-vectors.test.ts` suite, keeping Mini App, backend, and Phase 1 shared primitive compatibility vectors visible in verify, CI, and deploy preflights.
- `scripts/check-contact-warning-native-action-harness.js` - deploy-time compiled `dist`, action fixture, and Android/iOS/desktop `.mjs` import check for native contact-warning action declarations.
- `scripts/check-contact-warning-native-ui-state-contract.js` - deploy-time compiled `dist`, action harness evaluation, and Android/iOS/desktop `.mjs` import check for native contact-warning UI state declarations.
- `scripts/check-contact-warning-native-scenario-reducer.js` - deploy-time compiled `dist`, UI state contract evaluation, and Android/iOS/desktop `.mjs` import check for native contact-warning scenario reducer declarations.
- `scripts/check-contact-warning-native-screen-ux-harness.js` - deploy-time compiled `dist`, scenario reducer evaluation, and Android/iOS/desktop `.mjs` import check for native contact-warning screen UX declarations.
- `scripts/check-contact-warning-native-platform-adapter-facade.js` - deploy-time compiled `dist`, screen UX evaluation, and Android/iOS/desktop `.mjs` import check for native contact-warning platform adapter facade declarations.
- `scripts/check-contact-warning-native-platform-adapter-scenario-harness.js` - deploy-time compiled `dist`, platform adapter facade evaluation, and Android/iOS/desktop `.mjs` import check for deterministic native contact-warning platform adapter scenario declarations.
- `scripts/check-contact-warning-native-platform-adapter-payload-fixtures.js` - deploy-time compiled `dist`, scenario harness evaluation, and Android/iOS/desktop `.mjs` import check for typed native contact-warning platform adapter payload fixtures.
- `scripts/check-contact-warning-native-platform-adapter-replay-idempotency-harness.js` - deploy-time compiled `dist`, payload fixture evaluation, and Android/iOS/desktop `.mjs` import check for duplicate native contact-warning platform adapter replay/idempotency handling.
- `scripts/check-contact-warning-native-platform-adapter-failure-rollback-harness.js` - deploy-time compiled `dist`, replay/idempotency evaluation, and Android/iOS/desktop `.mjs` import check for native contact-warning platform adapter failure/rollback handling.
- `scripts/check-contact-warning-native-platform-adapter-telemetry-redaction-harness.js` - deploy-time compiled `dist`, failure/rollback evaluation, and Android/iOS/desktop `.mjs` import check for native contact-warning platform adapter telemetry/redaction handling.
- `scripts/check-contact-warning-native-diagnostic-sink-harness.js` - deploy-time compiled `dist`, telemetry/redaction evaluation, and Android/iOS/desktop `.mjs` import check for native contact-warning diagnostic sink handling.
- `scripts/check-contact-warning-native-diagnostic-sink-platform-adapter-harness.js` - deploy-time compiled `dist`, diagnostic sink evaluation, Android/iOS/desktop `.mjs` import, source-marker, public-server, verify, CI, and deploy check for native contact-warning diagnostic sink platform adapter handling.
- `scripts/check-contact-warning-native-diagnostic-sink-platform-adapter-scenario-harness.js` - deploy-time compiled `dist`, diagnostic sink platform adapter evaluation, Android/iOS/desktop `.mjs` import, source-marker, public-server, verify, CI, and deploy check for native contact-warning diagnostic sink platform adapter scenario handling.
- `scripts/check-contact-warning-native-diagnostic-sink-platform-adapter-payload-fixtures.js` - deploy-time compiled `dist`, scenario harness evaluation, Android/iOS/desktop `.mjs` import, source-marker, public-server, verify, CI, and deploy check for typed native contact-warning diagnostic sink platform adapter payload fixtures.
- `scripts/check-contact-warning-native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness.js` - deploy-time compiled `dist`, payload fixture evaluation, Android/iOS/desktop `.mjs` import, source-marker, public-server, verify, CI, and deploy check for duplicate native contact-warning diagnostic sink platform adapter payload replay/idempotency.
- `scripts/check-contact-warning-native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness.js` - deploy-time compiled `dist`, replay/idempotency evaluation, Android/iOS/desktop `.mjs` import, source-marker, public-server, verify, CI, and deploy check for malformed or failed duplicate native contact-warning diagnostic sink platform adapter payload rollback.
- `scripts/check-contact-warning-native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness.js` - deploy-time compiled `dist`, failure/rollback evaluation, Android/iOS/desktop `.mjs` import, source-marker, public-server, verify, CI, and deploy check for native contact-warning diagnostic sink platform adapter payload telemetry/redaction.
- `scripts/check-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness.js` - deploy-time compiled `dist`, telemetry/redaction evaluation, Android/iOS/desktop `.mjs` import, source-marker, public-server, verify, CI, and deploy check for native contact-warning diagnostic sink platform adapter payload retention/backpressure.
- `scripts/check-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness.js` - deploy-time compiled `dist`, retention/backpressure evaluation, Android/iOS/desktop `.mjs` import, source-marker, public-server, verify, CI, and deploy check for native contact-warning diagnostic sink platform adapter payload retention replay/overflow.
- `scripts/check-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness.js` - deploy-time compiled `dist`, retention replay/overflow evaluation, Android/iOS/desktop `.mjs` import, source-marker, public-server, verify, CI, and deploy check for native contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry.
- `scripts/check-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness.js` - deploy-time compiled `dist`, TTL cleanup/expiry evaluation, Android/iOS/desktop `.mjs` import, source-marker, public-server, verify, CI, and deploy check for native contact-warning diagnostic sink platform adapter payload retention TTL cleanup failure/rollback.
- `scripts/check-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness.js` - deploy-time compiled `dist`, TTL cleanup failure/rollback evaluation, Android/iOS/desktop `.mjs` import, source-marker, public-server, verify, CI, and deploy check for native contact-warning diagnostic sink platform adapter payload retention TTL cleanup recovery/retry.
- `scripts/check-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness.js` - deploy-time compiled `dist`, TTL cleanup recovery/retry evaluation, Android/iOS/desktop `.mjs` import, source-marker, public-server, verify, CI, and deploy check for native contact-warning diagnostic sink platform adapter payload retention TTL cleanup recovery/backoff.
- `scripts/check-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness.js` - deploy-time compiled `dist`, TTL cleanup recovery/backoff evaluation, Android/iOS/desktop `.mjs` import, source-marker, public-server, verify, CI, and deploy check for native contact-warning diagnostic sink platform adapter payload retention TTL cleanup recovery/jitter.
- `scripts/check-token-bootstrap-native-protocol-package.js` - deploy-time compiled `dist` and shared `.mjs` import check for the native protocol package while production remains disabled.
- `scripts/check-token-bootstrap-native-protocol-adapters.js` - deploy-time compiled `dist` and platform `.mjs` import check for native protocol adapters while production remains disabled.
- `scripts/check-token-bootstrap-native-local-confirmation-prototype.js` - deploy-time compiled `dist` and platform `.mjs` import check for native local-confirmation prototypes while production remains disabled.
- `scripts/check-token-bootstrap-native-local-confirmation-state-machine.js` - deploy-time compiled `dist` and shared `.mjs` import check for the native local-confirmation state machine while production remains disabled.
- `scripts/check-token-bootstrap-native-local-confirmation-reducer.js` - deploy-time compiled `dist` and shared `.mjs` import check for the native local-confirmation reducer/scenario harness while production remains disabled.
- `scripts/check-token-bootstrap-android-local-confirmation-screen.js` - deploy-time compiled `dist` and Android `.mjs` import check for the Android local-confirmation screen prototype while production remains disabled.
- `scripts/check-token-bootstrap-ios-local-confirmation-screen.js` - deploy-time compiled `dist` and iOS `.mjs` import check for the iOS local-confirmation screen prototype while production remains disabled.
- `scripts/check-token-bootstrap-desktop-local-confirmation-screen.js` - deploy-time compiled `dist` and desktop `.mjs` import check for the desktop local-confirmation screen prototype while production remains disabled.
- `scripts/check-token-bootstrap-native-local-confirmation-sdk-boundary.js` - deploy-time compiled `dist` and shared `.mjs` import check for the native local-confirmation SDK boundary while production remains disabled.
- `scripts/check-token-bootstrap-android-local-confirmation-ui-module.js` - deploy-time compiled `dist`, Android `.mjs`, and Kotlin source check for the Android local-confirmation UI module while production remains disabled.
- `scripts/check-token-bootstrap-ios-local-confirmation-ui-module.js` - deploy-time compiled `dist`, iOS `.mjs`, and Swift source check for the iOS local-confirmation UI module while production remains disabled.
- `scripts/check-token-bootstrap-desktop-local-confirmation-ui-module.js` - deploy-time compiled `dist`, desktop `.mjs`, and TypeScript desktop source check for the desktop local-confirmation UI module while production remains disabled.
- `scripts/check-token-bootstrap-native-local-confirmation-runtime-package.js` - deploy-time compiled `dist` and shared `.mjs` import check for the native local-confirmation runtime package while production remains disabled.
- `scripts/check-token-bootstrap-native-local-confirmation-bridge-adapters.js` - deploy-time compiled `dist` and Android/iOS/desktop `.mjs` import check for native local-confirmation bridge adapters while production remains disabled.
- `scripts/check-token-bootstrap-native-local-confirmation-bridge-api-stubs.js` - deploy-time compiled `dist` and Android/iOS/desktop native source check for native local-confirmation bridge API stubs while production remains disabled.
- `scripts/check-token-bootstrap-native-local-confirmation-bridge-api-scenario-harness.js` - deploy-time compiled `dist` and Android/iOS/desktop `.mjs` import check for deterministic native bridge API scenario traces while production remains disabled.
- `scripts/check-token-bootstrap-native-local-confirmation-bridge-api-payload-fixtures.js` - deploy-time compiled `dist` and Android/iOS/desktop `.mjs` import check for typed native bridge API callback payload fixtures while production remains disabled.
- `scripts/check-token-bootstrap-native-local-confirmation-bridge-api-adapter-facade.js` - deploy-time compiled `dist` and Android/iOS/desktop `.mjs` import check for typed native bridge API adapter facades while production remains disabled.
- `scripts/check-token-bootstrap-native-local-confirmation-bridge-api-replay-idempotency-harness.js` - deploy-time compiled `dist` and Android/iOS/desktop `.mjs` import check for typed native bridge API replay/idempotency harnesses while production remains disabled.
- `scripts/check-token-bootstrap-native-local-confirmation-bridge-api-failure-rollback-harness.js` - deploy-time compiled `dist` and Android/iOS/desktop `.mjs` import check for typed native bridge API failure/rollback harnesses while production remains disabled.
- `scripts/check-token-bootstrap-native-local-confirmation-bridge-api-telemetry-redaction-harness.js` - deploy-time compiled `dist` and Android/iOS/desktop `.mjs` import check for typed native bridge API telemetry/redaction harnesses while production remains disabled.
- `scripts/check-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-stubs.js` - deploy-time compiled `dist` and Android/iOS/desktop `.mjs` import check for typed native bridge API diagnostic sink stubs while production remains disabled.
- `scripts/check-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-harness.js` - deploy-time compiled `dist` and Android/iOS/desktop `.mjs` import check for typed native bridge API diagnostic sink platform adapter harnesses while production remains disabled.
- `scripts/check-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-scenario-harness.js` - deploy-time compiled `dist` and Android/iOS/desktop `.mjs` import check for typed native bridge API diagnostic sink platform adapter scenario harnesses while production remains disabled.
- `scripts/check-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-fixtures.js` - deploy-time compiled `dist` and Android/iOS/desktop `.mjs` import check for typed native bridge API diagnostic sink platform adapter payload fixtures while production remains disabled.
- `scripts/check-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness.js` - deploy-time compiled `dist` and Android/iOS/desktop `.mjs` import check for typed native bridge API diagnostic sink platform adapter payload replay/idempotency while production remains disabled.
- `scripts/check-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-failure-rollback-harness.js` - deploy-time compiled `dist` and Android/iOS/desktop `.mjs` import check for typed native bridge API diagnostic sink platform adapter payload failure/rollback while production remains disabled.
- `scripts/check-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness.js` - deploy-time compiled `dist` and Android/iOS/desktop `.mjs` import check for typed native bridge API diagnostic sink platform adapter payload telemetry/redaction while production remains disabled.
- `scripts/check-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness.js` - deploy-time compiled `dist` and Android/iOS/desktop `.mjs` import check for typed native bridge API diagnostic sink platform adapter payload retention/backpressure while production remains disabled.
- `scripts/check-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness.js` - deploy-time compiled `dist` and Android/iOS/desktop `.mjs` import check for typed native bridge API diagnostic sink platform adapter payload retention replay/overflow while production remains disabled.
- `scripts/check-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness.js` - deploy-time compiled `dist` and Android/iOS/desktop `.mjs` import check for typed native bridge API diagnostic sink platform adapter payload retention TTL cleanup/expiry while production remains disabled.
- `scripts/check-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness.js` - deploy-time compiled `dist` and Android/iOS/desktop `.mjs` import check for typed native bridge API diagnostic sink platform adapter payload retention TTL cleanup failure/rollback while production remains disabled.
- `scripts/check-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness.js` - deploy-time compiled `dist` and Android/iOS/desktop `.mjs` import check for typed native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/retry while production remains disabled.
- `scripts/check-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness.js` - deploy-time compiled `dist` and Android/iOS/desktop `.mjs` import check for typed native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/backoff while production remains disabled.
- `scripts/check-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness.js` - deploy-time compiled `dist` and Android/iOS/desktop `.mjs` import check for typed native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/jitter while production remains disabled.
- `src/models/db.ts` - PostgreSQL connection.
- `src/models/redis.ts` - Redis connection.
- `mini-app/src` - React/Vite Telegram Mini App.
- `mini-app/src/crypto.ts` - client-side encryption helpers and session crypto manager.
- `mini-app/src/webrtc.ts` - WebRTC voice/video room manager.
- `mini-app/src/ws.ts` - browser WebSocket client.
- `scripts/` - deployment, VPS hardening, coturn setup, artifact checks.

## Backend Flow

`src/bot.ts` starts the process:

1. Loads config from `.env`.
2. Initializes PostgreSQL schema.
3. Imports the API server.
4. Imports the WebSocket server.
5. Starts Telegram bot polling.

The API server exposes:

- health and canary;
- TURN credential generation;
- session create/list/get/join/leave/destroy;
- encrypted message fetch;
- encrypted attachment upload/download;
- wrapped session key storage/fetch;
- user public key update;
- frontend static fallback.

The WebSocket server handles:

- Telegram initData auth as the first WS auth message;
- session join/leave;
- encrypted message relay;
- typing and presence events;
- key exchange events;
- sender-key relay;
- voice room membership;
- speaking state;
- WebRTC offer/answer/ICE/media-state relay.

## Storage Model

PostgreSQL is intentionally minimal:

- users;
- user Telegram IDs;
- legacy optional public key field;
- app-owned account ownership ledger (`app_accounts`);
- future identity-device public-key registry;
- future device token hashes;
- future app-owned lifecycle auth token hashes for native device lifecycle calls, with one unrevoked token per signing-capable identity device.
- future one-time lifecycle token-bootstrap challenge rows with TTL and consume state.

The native lifecycle REST route is mounted from `src/api/server.ts` and requires app-owned lifecycle auth tokens before mutation work.
Public lifecycle token bootstrap is mounted only in disabled auth-preflight mode; the current private layers already compose signed intents, row-locked one-time challenges, fresh local confirmation, lifecycle token issue/rotation, encrypted target-device delivery, rollback on failure, unmounted API response mapping, an unmounted route factory, a private auth-bound executor, unmounted runtime issuance wiring, native client readiness checks, Android/iOS/desktop secure-storage/local-auth adapter contracts, a combined cross-platform fixture gate, mount-readiness and auth-preflight-only guards, an implementation-evidence registry, an explicit issuance-state guard, a reviewed disabled-public-state plan, a runtime issuance candidate guard, a production issuance smoke plan guard, a native UX evidence plan guard, a native UX artifact-set guard, a native UX harness guard, a shared native protocol package guard, platform-local native protocol adapter guards, a shared native local-confirmation SDK boundary, Android/iOS/desktop native local-confirmation UI module guards, a shared native local-confirmation runtime package guard, Android/iOS/desktop native local-confirmation bridge adapter guards, and Android/iOS/desktop native local-confirmation bridge API stub guards. Token issuance exposure and native UX still need separate review before exposure.

Redis stores ephemeral data:

- sessions;
- invite-code mapping;
- user-session indexes;
- ciphertext messages;
- encrypted attachments;
- wrapped session keys;
- voice presence state.

Messages and attachments are not stored as plaintext by the server.

## Frontend Flow

The Mini App:

1. Reads Telegram WebApp initData.
2. Sends REST auth through `X-Init-Data`.
3. Authenticates WebSocket with an `auth` message.
4. Creates or joins sessions.
5. Initializes client crypto.
6. Exchanges public keys and wrapped sender keys.
7. Encrypts messages and attachments before sending, including AAD-bound ciphertext and explicit sender-key epoch ids for new messages and attachments.
8. Uses WebRTC for audio/video calls.
9. Uses TURN credentials fetched through authenticated REST.

## WebRTC Architecture

The current media architecture is mesh WebRTC:

- each participant creates peer connections to other participants;
- API provides STUN/TURN server list and short-lived TURN credentials;
- WS server relays offers, answers, ICE candidates, and media state;
- SDP and ICE candidates are sanitized to reduce private IP exposure;
- media uses browser DTLS-SRTP;
- SAS/fingerprint comparison exists as a mitigation against signaling-server MITM when users compare codes.

This is suitable for small groups. Larger groups will need SFU planning and media E2EE before high-security claims.

## Deployment Architecture

Production deployment currently targets a VPS:

- app directory: `/opt/phantom`;
- service user: `phantom`;
- runtime node copy: `/opt/phantom-runtime/node`;
- systemd service: `phantom`;
- reverse proxy: nginx;
- PostgreSQL and Redis: local services/containers bound to localhost;
- TURN/TURNS: coturn.

The service is hardened through `scripts/harden-vps.sh`.
