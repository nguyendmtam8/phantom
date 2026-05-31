const MODULE_MARKER = "desktop_local_confirmation_ui_module_stub";
const DISABLED_STATE = "challenge_submit_public/disabled";

export interface TokenBootstrapChallengePreview {
  accountId: string;
  approvingDeviceId: string;
  requesterDeviceId: string;
  targetDeviceId: string;
  challengeFingerprint: string;
  action: string;
  expiresAt: string;
  replayWarningVisible: boolean;
}

export type TokenBootstrapLocalConfirmationEvent =
  | "review_challenge"
  | "cancel_review"
  | "local_auth_success"
  | "local_auth_failed"
  | "approve"
  | "cancel_approval"
  | "prepare_encrypted_delivery_preview"
  | "discard_signed_envelope"
  | "finish_or_abort";

export interface NativeLocalConfirmationSdkBoundary {
  loadChallengeReadonly(challengeId: string): TokenBootstrapChallengePreview;
  startPlatformLocalAuth(reason: string): boolean;
  reduceScreenEvent(event: TokenBootstrapLocalConfirmationEvent): string;
  reduceSdkEvent(eventName: string): string;
  buildSignedEnvelopeLocalOnly(): string;
  prepareEncryptedDeliveryPreview(): string;
  rollbackToDisabled(): string;
}

export class WindowsHelloController {
  canRequestUserPresence(): boolean {
    return true;
  }
}

export class MacosLocalAuthenticationController {
  canRequestUserPresence(): boolean {
    return true;
  }
}

export class LinuxExplicitLocalConfirmationController {
  canRequestUserPresence(): boolean {
    return true;
  }
}

export class OsCredentialVaultBinding {
  describeLocalVault(): string[] {
    return [
      "desktop OS credential vault",
      "Windows Hello",
      "macOS LocalAuthentication",
      "Linux explicit local confirmation",
    ];
  }
}

export class TokenBootstrapLocalConfirmationModule {
  constructor(
    private readonly sdk: NativeLocalConfirmationSdkBoundary,
    private readonly desktopLocalAuthPrompt: DesktopLocalAuthPrompt,
  ) {}

  createChallengeReviewWindow(challengeId: string): TokenBootstrapChallengeReviewWindow {
    const challenge = this.sdk.loadChallengeReadonly(challengeId);
    if (DISABLED_STATE !== "challenge_submit_public/disabled") {
      throw new Error("invalid desktop token-bootstrap state");
    }
    return new TokenBootstrapChallengeReviewWindow(challenge, this.sdk);
  }

  createExplicitApprovalDialog(): TokenBootstrapExplicitApprovalDialog {
    return new TokenBootstrapExplicitApprovalDialog(this.sdk, this.desktopLocalAuthPrompt);
  }

  createSignedEnvelopePreviewViewModel(): TokenBootstrapSignedEnvelopePreviewViewModel {
    return new TokenBootstrapSignedEnvelopePreviewViewModel(this.sdk);
  }

  createEncryptedDeliveryPreviewViewModel(): TokenBootstrapEncryptedDeliveryPreviewViewModel {
    return new TokenBootstrapEncryptedDeliveryPreviewViewModel(this.sdk);
  }

  createRollbackController(): TokenBootstrapRollbackController {
    return new TokenBootstrapRollbackController(this.sdk);
  }
}

export class TokenBootstrapChallengeReviewWindow {
  constructor(
    private readonly challenge: TokenBootstrapChallengePreview,
    private readonly sdk: NativeLocalConfirmationSdkBoundary,
  ) {}

  renderChallengeContext(): TokenBootstrapChallengePreview {
    return this.challenge;
  }

  reviewChallenge(): string {
    return this.sdk.reduceScreenEvent("review_challenge");
  }

  cancelReview(): string {
    return this.sdk.reduceScreenEvent("cancel_review");
  }
}

export class DesktopLocalAuthPrompt {
  private readonly windowsHello = new WindowsHelloController();
  private readonly macosLocalAuthentication = new MacosLocalAuthenticationController();
  private readonly linuxExplicitConfirmation = new LinuxExplicitLocalConfirmationController();
  private readonly vault = new OsCredentialVaultBinding();

  constructor(private readonly sdk: NativeLocalConfirmationSdkBoundary) {}

  startLocalAuthPromptWithUserPresence(): string {
    this.windowsHello.canRequestUserPresence();
    this.macosLocalAuthentication.canRequestUserPresence();
    this.linuxExplicitConfirmation.canRequestUserPresence();
    this.vault.describeLocalVault();
    const approved = this.sdk.startPlatformLocalAuth(
      "Authorize Phantom device lifecycle signing on this desktop device",
    );
    return this.sdk.reduceScreenEvent(approved ? "local_auth_success" : "local_auth_failed");
  }
}

export class TokenBootstrapExplicitApprovalDialog {
  constructor(
    private readonly sdk: NativeLocalConfirmationSdkBoundary,
    private readonly desktopLocalAuthPrompt: DesktopLocalAuthPrompt,
  ) {}

  approveAfterLocalAuth(): string {
    this.desktopLocalAuthPrompt.startLocalAuthPromptWithUserPresence();
    return this.sdk.reduceScreenEvent("approve");
  }

  cancelApproval(): string {
    return this.sdk.reduceScreenEvent("cancel_approval");
  }
}

export class TokenBootstrapSignedEnvelopePreviewViewModel {
  constructor(private readonly sdk: NativeLocalConfirmationSdkBoundary) {}

  buildSignedEnvelopePreview(): string {
    const envelope = this.sdk.buildSignedEnvelopeLocalOnly();
    this.sdk.reduceSdkEvent("build_signed_envelope_local_only");
    return envelope;
  }

  discardSignedEnvelope(): string {
    return this.sdk.reduceScreenEvent("discard_signed_envelope");
  }
}

export class TokenBootstrapEncryptedDeliveryPreviewViewModel {
  constructor(private readonly sdk: NativeLocalConfirmationSdkBoundary) {}

  preparePreview(): string {
    const preview = this.sdk.prepareEncryptedDeliveryPreview();
    this.sdk.reduceSdkEvent("prepare_encrypted_delivery_preview");
    return preview;
  }

  finishOrAbort(): string {
    return this.sdk.reduceScreenEvent("finish_or_abort");
  }
}

export class TokenBootstrapRollbackController {
  constructor(private readonly sdk: NativeLocalConfirmationSdkBoundary) {}

  rollbackToDisabled(): string {
    this.sdk.reduceSdkEvent("rollback_to_disabled");
    return this.sdk.rollbackToDisabled();
  }
}

export function tokenBootstrapDesktopLocalConfirmationUiModuleMarkers(): string[] {
  return [
    MODULE_MARKER,
    "TokenBootstrapLocalConfirmationModule",
    "NativeLocalConfirmationSdkBoundary",
    "TokenBootstrapChallengeReviewWindow",
    "DesktopLocalAuthPrompt",
    "WindowsHelloController",
    "MacosLocalAuthenticationController",
    "LinuxExplicitLocalConfirmationController",
    "OsCredentialVaultBinding",
    "TokenBootstrapExplicitApprovalDialog",
    "TokenBootstrapSignedEnvelopePreviewViewModel",
    "TokenBootstrapEncryptedDeliveryPreviewViewModel",
    "TokenBootstrapRollbackController",
    DISABLED_STATE,
    "load_challenge_readonly",
    "start_platform_local_auth",
    "reduce_screen_event",
    "reduce_sdk_event",
    "build_signed_envelope_local_only",
    "prepare_encrypted_delivery_preview",
    "rollback_to_disabled",
  ];
}
