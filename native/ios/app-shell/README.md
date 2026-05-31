# Phantom iOS App Shell

This directory is the iOS entry point for Native Phase A.

The iOS client must start as a protocol-compatible Phantom client, not as a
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

Phase A iOS work should add the minimal Swift app shell, Keychain/Secure Enclave
storage boundary where practical, local device identity boundary, protocol-vector
runner, identity onboarding surface, registration intent surface, disabled
app-owned registration auth context surface, disabled registration transport
adapter, safety verification surface, session shell,
contact-warning entry surface, call verification surface, and encrypted-message
composer shell before
any message or attachment sending is enabled. Attachment work starts as an
encrypted-attachment picker/preview shell only. The session detail screen starts
as a local composition shell over the checked session, warning, message,
attachment, and call surfaces.

Current Phase A entry files:

- `phantomIosAppShell.mjs` - checked iOS app-shell manifest.
- `phantomIosSecureStorageBoundary.mjs` - iOS Keychain/Secure Enclave local identity boundary manifest.
- `phantomIosIdentityOnboardingSurface.mjs` - iOS local identity onboarding manifest.
- `phantomIosRegistrationIntentSurface.mjs` - iOS local public registration package manifest.
- `phantomIosRegistrationAuthContextSurface.mjs` - iOS disabled app-owned registration auth context manifest.
- `phantomIosRegistrationTransportAdapter.mjs` - iOS disabled registration transport manifest.
- `phantomIosProtocolVectorRunner.mjs` - iOS local protocol-vector runner manifest.
- `phantomIosSafetyVerificationSurface.mjs` - iOS local safety-number/QR verification manifest.
- `phantomIosCallVerificationSurface.mjs` - iOS local call SAS/relay-only verification manifest.
- `phantomIosSessionShellSurface.mjs` - iOS local session list/create/join shell manifest.
- `phantomIosContactWarningEntrySurface.mjs` - iOS local contact-warning entry manifest.
- `phantomIosMessageComposerSurface.mjs` - iOS encrypted-message composer shell manifest.
- `phantomIosAttachmentSurface.mjs` - iOS encrypted-attachment picker/preview shell manifest.
- `phantomIosSessionDetailSurface.mjs` - iOS session detail/timeline composition manifest.
- `PhantomAppShell.swift` - minimal Swift app-shell model and protocol boundary.
- `PhantomSecureStorageBoundary.swift` - minimal Swift secure-storage/local identity boundary.
- `PhantomIdentityOnboardingSurface.swift` - minimal Swift identity onboarding boundary.
- `PhantomRegistrationIntentSurface.swift` - minimal Swift registration intent boundary.
- `PhantomRegistrationAuthContextSurface.swift` - minimal Swift disabled registration auth context boundary.
- `PhantomRegistrationTransportAdapter.swift` - minimal Swift disabled registration transport boundary.
- `PhantomProtocolVectorRunner.swift` - minimal Swift protocol-vector runner boundary.
- `PhantomSafetyVerificationSurface.swift` - minimal Swift safety-number/QR verification boundary.
- `PhantomCallVerificationSurface.swift` - minimal Swift call SAS/relay-only verification boundary.
- `PhantomSessionShellSurface.swift` - minimal Swift session list/create/join shell boundary.
- `PhantomContactWarningEntrySurface.swift` - minimal Swift contact-warning entry boundary.
- `PhantomMessageComposerSurface.swift` - minimal Swift encrypted-message composer boundary.
- `PhantomAttachmentSurface.swift` - minimal Swift encrypted-attachment boundary.
- `PhantomSessionDetailSurface.swift` - minimal Swift session detail/timeline boundary.
