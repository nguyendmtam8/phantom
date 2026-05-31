# Phantom Android App Shell

This directory is the Android entry point for Native Phase A.

The Android client must start as a protocol-compatible Phantom client, not as a
Telegram Mini App wrapper. The first usable shell must preserve:

- `android_ios_required`
- `shared_protocol_vectors_required`
- `platform_secure_storage_required`
- `local_device_identity_required`
- `safety_number_or_qr_required`
- `call_sas_required`
- `relay_only_call_mode_required`
- `plaintext_messages_forbidden`
- `plaintext_attachments_forbidden`
- `telegram_auth_for_native_identity_forbidden`
- `public_token_issuance_forbidden`
- `production_release_forbidden`

Phase A Android work should add the minimal Kotlin app shell, secure-storage
adapter boundary, local device identity boundary, identity onboarding surface,
registration intent surface, disabled app-owned registration auth context
surface, disabled registration transport adapter,
protocol-vector runner, safety verification surface, session shell,
contact-warning entry surface, and call
verification surface, plus the encrypted-message composer shell before any
message or attachment sending is enabled. Attachment work starts as an
encrypted-attachment picker/preview shell only. The session detail screen starts
as a local composition shell over the checked session, warning, message,
attachment, and call surfaces.

Current Phase A entry files:

- `phantomAndroidAppShell.mjs` - checked Android app-shell manifest.
- `phantomAndroidSecureStorageBoundary.mjs` - Android Keystore/local identity boundary manifest.
- `phantomAndroidIdentityOnboardingSurface.mjs` - Android local identity onboarding manifest.
- `phantomAndroidRegistrationIntentSurface.mjs` - Android local public registration package manifest.
- `phantomAndroidRegistrationAuthContextSurface.mjs` - Android disabled app-owned registration auth context manifest.
- `phantomAndroidRegistrationTransportAdapter.mjs` - Android disabled registration transport manifest.
- `phantomAndroidProtocolVectorRunner.mjs` - Android local protocol-vector runner manifest.
- `phantomAndroidSafetyVerificationSurface.mjs` - Android local safety-number/QR verification manifest.
- `phantomAndroidCallVerificationSurface.mjs` - Android local call SAS/relay-only verification manifest.
- `phantomAndroidSessionShellSurface.mjs` - Android local session list/create/join shell manifest.
- `phantomAndroidContactWarningEntrySurface.mjs` - Android local contact-warning entry manifest.
- `phantomAndroidMessageComposerSurface.mjs` - Android encrypted-message composer shell manifest.
- `phantomAndroidAttachmentSurface.mjs` - Android encrypted-attachment picker/preview shell manifest.
- `phantomAndroidSessionDetailSurface.mjs` - Android session detail/timeline composition manifest.
- `PhantomAppShell.kt` - minimal Kotlin app-shell model and protocol boundary.
- `PhantomSecureStorageBoundary.kt` - minimal Kotlin secure-storage/local identity boundary.
- `PhantomIdentityOnboardingSurface.kt` - minimal Kotlin identity onboarding boundary.
- `PhantomRegistrationIntentSurface.kt` - minimal Kotlin registration intent boundary.
- `PhantomRegistrationAuthContextSurface.kt` - minimal Kotlin disabled registration auth context boundary.
- `PhantomRegistrationTransportAdapter.kt` - minimal Kotlin disabled registration transport boundary.
- `PhantomProtocolVectorRunner.kt` - minimal Kotlin protocol-vector runner boundary.
- `PhantomSafetyVerificationSurface.kt` - minimal Kotlin safety-number/QR verification boundary.
- `PhantomCallVerificationSurface.kt` - minimal Kotlin call SAS/relay-only verification boundary.
- `PhantomSessionShellSurface.kt` - minimal Kotlin session list/create/join shell boundary.
- `PhantomContactWarningEntrySurface.kt` - minimal Kotlin contact-warning entry boundary.
- `PhantomMessageComposerSurface.kt` - minimal Kotlin encrypted-message composer boundary.
- `PhantomAttachmentSurface.kt` - minimal Kotlin encrypted-attachment boundary.
- `PhantomSessionDetailSurface.kt` - minimal Kotlin session detail/timeline boundary.
