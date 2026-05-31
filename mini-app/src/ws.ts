// ============================================================
// WebSocket Client for Phantom Mini App
// ============================================================

import { recordWebRtcSmokeEvent } from "./webrtcDiagnostics";

type MessageHandler = (msg: any) => void;

export interface AuthUser {
  id: number;
  tg_id: number;
  display_name: string;
}

export interface IdentityDeviceClaim {
  account_id: string;
  device_id: string;
}

class PhantomWS {
  private ws: WebSocket | null = null;
  private handlers = new Map<string, Set<MessageHandler>>();
  private pendingMessages: any[] = [];
  private reconnectTimer: number | null = null;
  private reconnectDelay = 1000;
  private maxReconnectDelay = 30000;
  private pingInterval: number | null = null;
  private isAuthenticated = false;
  private currentUser: AuthUser | null = null;
  private authReadyPromise: Promise<AuthUser> | null = null;
  private authReadyResolve: ((u: AuthUser) => void) | null = null;

  connect(): void {
    if (this.ws?.readyState === WebSocket.OPEN) return;

    const protocol = location.protocol === "https:" ? "wss:" : "ws:";
    const url = `${protocol}//${location.host}/ws`;

    console.log("[WS] Connecting to", url);
    this.ws = new WebSocket(url);

    this.ws.onopen = () => {
      console.log("[WS] Connected");
      this.reconnectDelay = 1000;
      this.authenticate();
    };

    this.ws.onmessage = (event) => {
      try {
        const msg = JSON.parse(event.data);
        this.dispatch(msg.type, msg);
      } catch (err) {
        console.error("[WS] Parse error:", err);
      }
    };

    this.ws.onclose = (event) => {
      console.log("[WS] Closed:", event.code, event.reason);
      this.isAuthenticated = false;
      this.currentUser = null;
      // Reset the auth-ready promise so subscribers after reconnect get a fresh one
      this.authReadyPromise = null;
      this.authReadyResolve = null;
      this.clearPing();
      this.scheduleReconnect();
    };

    this.ws.onerror = (err) => {
      console.error("[WS] Error:", err);
    };
  }

  disconnect(): void {
    this.clearPing();
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    if (this.ws) {
      this.ws.onclose = null;
      this.ws.close();
      this.ws = null;
    }
    this.isAuthenticated = false;
  }

  private authenticate(): void {
    const initData = (window as any).Telegram?.WebApp?.initData;
    if (!initData) {
      console.error("[WS] No initData for auth");
      return;
    }
    this.send({ type: "auth", init_data: initData });
  }

  private scheduleReconnect(): void {
    if (this.reconnectTimer) return;
    console.log(`[WS] Reconnecting in ${this.reconnectDelay}ms...`);
    this.reconnectTimer = window.setTimeout(() => {
      this.reconnectTimer = null;
      this.connect();
    }, this.reconnectDelay);
    this.reconnectDelay = Math.min(this.reconnectDelay * 1.5, this.maxReconnectDelay);
  }

  private startPing(): void {
    this.clearPing();
    this.pingInterval = window.setInterval(() => {
      this.send({ type: "ping" });
    }, 25000);
  }

  private clearPing(): void {
    if (this.pingInterval) {
      clearInterval(this.pingInterval);
      this.pingInterval = null;
    }
  }

  send(msg: any): void {
    const isAuthMessage = msg?.type === "auth";
    if (this.ws?.readyState === WebSocket.OPEN && (this.isAuthenticated || isAuthMessage)) {
      this.ws.send(JSON.stringify(msg));
      return;
    }

    if (!isAuthMessage) {
      this.pendingMessages.push(msg);
      recordWebRtcSmokeEvent("ws", "queued_before_auth", {
        sessionId: typeof msg?.session_id === "string" ? msg.session_id : undefined,
        peerUserId: typeof msg?.target_user_id === "number" ? msg.target_user_id : undefined,
        detail: {
          type: typeof msg?.type === "string" ? msg.type : "unknown",
          pending: this.pendingMessages.length,
        },
      });
      if (this.pendingMessages.length > 200) {
        this.pendingMessages.splice(0, this.pendingMessages.length - 200);
      }
    }
  }

  // ── Event system ──────────────────────────────────────────

  on(type: string, handler: MessageHandler): () => void {
    if (!this.handlers.has(type)) {
      this.handlers.set(type, new Set());
    }
    this.handlers.get(type)!.add(handler);
    return () => this.handlers.get(type)?.delete(handler);
  }

  private dispatch(type: string, msg: any): void {
    // Handle internal events
    if (type === "auth_ok") {
      this.isAuthenticated = true;
      this.currentUser = msg.user as AuthUser;
      this.startPing();
      console.log("[WS] Authenticated:", msg.user);
      // Resolve any waiters; if no one called whenAuthenticated() yet,
      // currentUser is already cached so a later call resolves immediately.
      if (this.authReadyResolve) {
        this.authReadyResolve(this.currentUser);
        this.authReadyResolve = null;
      }
      this.flushPendingMessages();
      recordWebRtcSmokeEvent("ws", "auth_ok", {
        detail: { pending: this.pendingMessages.length },
      });
    }

    if (type === "session_error") {
      recordWebRtcSmokeEvent("ws", "session_error", {
        detail: {
          error: typeof msg?.error === "string" ? msg.error : "unknown",
        },
      });
    }

    // Dispatch to listeners
    const handlers = this.handlers.get(type);
    if (handlers) {
      for (const handler of handlers) {
        try { handler(msg); } catch (err) { console.error("[WS handler error]", err); }
      }
    }

    // Also dispatch to "*" listeners
    const allHandlers = this.handlers.get("*");
    if (allHandlers) {
      for (const handler of allHandlers) {
        try { handler(msg); } catch (err) { console.error("[WS * handler error]", err); }
      }
    }
  }

  private flushPendingMessages(): void {
    if (!this.isAuthenticated || this.ws?.readyState !== WebSocket.OPEN) return;
    const pending = this.pendingMessages.splice(0);
    if (pending.length > 0) {
      recordWebRtcSmokeEvent("ws", "flush_pending", {
        detail: { count: pending.length },
      });
    }
    for (const msg of pending) {
      this.ws.send(JSON.stringify(msg));
    }
  }

  // ── Convenience methods ───────────────────────────────────

  joinSession(sessionId: string): void {
    this.send({ type: "join_session", session_id: sessionId });
  }

  leaveSession(sessionId: string): void {
    this.send({ type: "leave_session", session_id: sessionId });
  }

  sendMessage(
    sessionId: string,
    payload: { id: string; ciphertext: string; nonce: string; sender_key_epoch?: number; reply_to?: string },
  ): void {
    this.send({ type: "message", session_id: sessionId, payload });
  }

  sendTyping(sessionId: string): void {
    this.send({ type: "typing", session_id: sessionId });
  }

  /** Send our E2E public key to session participants */
  sendKeyExchange(sessionId: string, publicKey: string, identityDevice?: IdentityDeviceClaim): void {
    this.send({
      type: "key_exchange",
      session_id: sessionId,
      public_key: publicKey,
      ...(identityDevice ? {
        identity_device: {
          account_id: identityDevice.account_id,
          device_id: identityDevice.device_id,
        },
      } : {}),
    });
  }

  /** Send our ECDH-wrapped sender key to a specific peer (group E2E) */
  sendSenderKey(
    sessionId: string,
    targetUserId: number,
    wrapped: { wrapped_key: string; iv: string; sender_key_epoch?: number }
  ): void {
    this.send({
      type: "sender_key",
      session_id: sessionId,
      target_user_id: targetUserId,
      wrapped_key: wrapped.wrapped_key,
      iv: wrapped.iv,
      sender_key_epoch: wrapped.sender_key_epoch,
    });
  }

  /** WebRTC signaling: send offer */
  sendRtcOffer(sessionId: string, targetUserId: number, sdp: string): void {
    this.send({ type: "rtc_offer", session_id: sessionId, target_user_id: targetUserId, sdp });
  }

  /** WebRTC signaling: send answer */
  sendRtcAnswer(sessionId: string, targetUserId: number, sdp: string): void {
    this.send({ type: "rtc_answer", session_id: sessionId, target_user_id: targetUserId, sdp });
  }

  /** WebRTC signaling: send ICE candidate */
  sendRtcIce(sessionId: string, targetUserId: number, candidate: unknown): void {
    this.send({ type: "rtc_ice", session_id: sessionId, target_user_id: targetUserId, candidate });
  }

  /** Voice room: join */
  sendVoiceJoin(sessionId: string): void {
    this.send({ type: "voice_join", session_id: sessionId });
  }

  /** Voice room: leave */
  sendVoiceLeave(sessionId: string): void {
    this.send({ type: "voice_leave", session_id: sessionId });
  }

  /** Voice room: speaking state */
  sendSpeakingState(sessionId: string, speaking: boolean): void {
    this.send({ type: "speaking_state", session_id: sessionId, speaking });
  }

  /** WebRTC signaling: send media state */
  sendRtcMediaState(sessionId: string, audio: boolean, video: boolean): void {
    this.send({ type: "rtc_media_state", session_id: sessionId, audio, video });
  }

  get connected(): boolean {
    return this.ws?.readyState === WebSocket.OPEN && this.isAuthenticated;
  }

  /** Synchronous read of the authenticated user (null if not yet authed). */
  get user(): AuthUser | null {
    return this.currentUser;
  }

  /**
   * Resolves with the authenticated user as soon as auth_ok arrives.
   * If auth already happened, resolves on the next microtask.
   */
  whenAuthenticated(): Promise<AuthUser> {
    if (this.currentUser) return Promise.resolve(this.currentUser);
    if (!this.authReadyPromise) {
      this.authReadyPromise = new Promise<AuthUser>((resolve) => {
        this.authReadyResolve = resolve;
      });
    }
    return this.authReadyPromise;
  }
}

export const ws = new PhantomWS();
