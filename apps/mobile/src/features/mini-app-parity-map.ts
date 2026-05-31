export type MiniAppParityStatus =
  | "mobile_product_preview"
  | "shared_protocol_ready"
  | "blocked_until_native_auth"
  | "blocked_until_transport"
  | "mini_app_only";

export type MiniAppParityArea = {
  id: string;
  title: string;
  miniAppSource: readonly string[];
  mobileTarget: readonly string[];
  status: MiniAppParityStatus;
  nativeNextStep: string;
  transportGate: string;
};

export const miniAppParityAreas: readonly MiniAppParityArea[] = Object.freeze([
  {
    id: "home_sessions",
    title: "Home and active sessions",
    miniAppSource: Object.freeze([
      "mini-app/src/App.tsx",
      "mini-app/src/components/SessionList.tsx",
    ]),
    mobileTarget: Object.freeze([
      "apps/mobile/app/index.tsx",
      "apps/mobile/src/features/product-home-screen.tsx",
    ]),
    status: "mobile_product_preview",
    nativeNextStep: "Bind active-session rows to app-owned native session auth instead of Telegram initData.",
    transportGate: "native_session_transport_enablement_required",
  },
  {
    id: "create_join_session",
    title: "Create and join session",
    miniAppSource: Object.freeze([
      "mini-app/src/components/CreateSession.tsx",
      "mini-app/src/api.ts",
    ]),
    mobileTarget: Object.freeze([
      "apps/mobile/app/session.tsx",
      "apps/mobile/src/features/session-intent-contract.ts",
      "apps/mobile/src/features/session-lifecycle-readiness.ts",
    ]),
    status: "blocked_until_transport",
    nativeNextStep: "Turn local create/join intent previews into REST calls after app-owned auth and lifecycle gates pass.",
    transportGate: "rest_session_transport_enabled",
  },
  {
    id: "encrypted_chat",
    title: "Encrypted chat and message composer",
    miniAppSource: Object.freeze([
      "mini-app/src/components/SessionView.tsx",
      "mini-app/src/crypto.ts",
      "mini-app/src/messageEnvelope.ts",
      "mini-app/src/ws.ts",
    ]),
    mobileTarget: Object.freeze([
      "apps/mobile/app/session.tsx",
      "apps/mobile/src/features/message-composer-readiness.ts",
      "src/shared/messageEnvelopeProtocolCore.ts",
    ]),
    status: "shared_protocol_ready",
    nativeNextStep: "Wire the React Native composer to shared envelope helpers and WebSocket send only after native auth is available.",
    transportGate: "message_transport_enabled",
  },
  {
    id: "attachments",
    title: "Encrypted attachments",
    miniAppSource: Object.freeze([
      "mini-app/src/components/AttachmentBubble.tsx",
      "mini-app/src/voiceRecorder.ts",
      "mini-app/src/sanitize.ts",
      "mini-app/src/api.ts",
    ]),
    mobileTarget: Object.freeze([
      "apps/mobile/src/features/message-composer-readiness.ts",
      "src/shared/messageEnvelopeProtocolCore.ts",
    ]),
    status: "shared_protocol_ready",
    nativeNextStep: "Replace local file/image/voice placeholders with native pickers, voice recording, and ciphertext upload after storage, permission, and transport gates pass.",
    transportGate: "attachment_upload_enabled",
  },
  {
    id: "identity_verification",
    title: "Identity, safety number, and QR verification",
    miniAppSource: Object.freeze([
      "mini-app/src/components/Settings.tsx",
      "mini-app/src/components/IdentityVerificationPanel.tsx",
      "mini-app/src/identity.ts",
      "mini-app/src/identityQr.ts",
    ]),
    mobileTarget: Object.freeze([
      "apps/mobile/app/identity.tsx",
      "apps/mobile/app/contact-detail.tsx",
      "src/shared/identityProtocolCore.ts",
    ]),
    status: "shared_protocol_ready",
    nativeNextStep: "Replace local preview refs with SecureStore-backed device keys and native QR scan/confirm flow.",
    transportGate: "native_registration_enablement_required",
  },
  {
    id: "contact_warnings",
    title: "Contact warning inbox and action handling",
    miniAppSource: Object.freeze([
      "mini-app/src/deviceLifecycleContactWarningInbox.ts",
      "mini-app/src/deviceLifecycleContactWarningActions.ts",
      "mini-app/src/components/SessionView.tsx",
    ]),
    mobileTarget: Object.freeze([
      "apps/mobile/app/contacts.tsx",
      "apps/mobile/app/contact-detail.tsx",
      "native/shared/contact-warning",
      "src/shared/contactWarningProtocolCore.ts",
    ]),
    status: "shared_protocol_ready",
    nativeNextStep: "Connect mobile warning UI to the platform-neutral action adapter without server lifecycle mutation shortcuts.",
    transportGate: "contact_warning_native_adapter_gate",
  },
  {
    id: "calls",
    title: "Voice and video calls",
    miniAppSource: Object.freeze([
      "mini-app/src/components/VoiceRoom.tsx",
      "mini-app/src/webrtc.ts",
      "mini-app/src/turnCache.ts",
      "mini-app/src/webrtcDiagnostics.ts",
    ]),
    mobileTarget: Object.freeze([
      "apps/mobile/app/session.tsx",
      "apps/mobile/src/features/call-readiness.ts",
      "src/shared/callVerificationProtocolCore.ts",
    ]),
    status: "blocked_until_native_auth",
    nativeNextStep: "Add native permission prompts, media surfaces, TURN fetch, SDP/ICE signaling, and call SAS checks after proof gates pass.",
    transportGate: "call_transport_enabled",
  },
  {
    id: "settings_security",
    title: "Settings and security center",
    miniAppSource: Object.freeze([
      "mini-app/src/components/Settings.tsx",
      "mini-app/src/settings.ts",
    ]),
    mobileTarget: Object.freeze([
      "apps/mobile/app/security.tsx",
      "apps/mobile/app/onboarding.tsx",
      "apps/mobile/src/features/security-center.ts",
    ]),
    status: "mobile_product_preview",
    nativeNextStep: "Move user-facing security preferences above diagnostic evidence while keeping developer gates reviewable.",
    transportGate: "native_security_center_review",
  },
]);

export const firstNativeParitySlice = Object.freeze([
  "home_sessions",
  "create_join_session",
  "encrypted_chat",
  "attachments",
] as const);

export function summarizeMiniAppParity(): string {
  const previewCount = miniAppParityAreas.filter((area) => area.status === "mobile_product_preview").length;
  const sharedCount = miniAppParityAreas.filter((area) => area.status === "shared_protocol_ready").length;
  const blockedCount = miniAppParityAreas.length - previewCount - sharedCount;

  return `${previewCount} product previews, ${sharedCount} shared-protocol surfaces, ${blockedCount} gated runtime surfaces.`;
}
