// ============================================================
// Phantom portable WebSocket client (app-owned auth)
// ============================================================
//
// Port of mini-app/src/ws.ts for native clients. Differences:
//   - Auth frame carries an app-owned token: { type: "auth", token } (not
//     Telegram init_data).
//   - Absolute ws(s):// URL from config (native has no location.host).
//   - Dependency-injected WebSocket implementation + logger, so it runs under a
//     mock in tests and uses the global WebSocket on RN/Node otherwise.
// Behaviour preserved: reconnect with backoff, 25s ping, pre-auth send queue,
// type-keyed + wildcard handlers, whenAuthenticated().

const WS_OPEN = 1;

export interface AuthUser {
  id: number;
  tg_id?: number;
  display_name: string;
}

export interface IdentityDeviceClaim {
  account_id: string;
  device_id: string;
}

export type WsMessageHandler = (msg: any) => void;

interface WebSocketLike {
  readyState: number;
  send(data: string): void;
  close(code?: number, reason?: string): void;
  onopen: ((ev: any) => void) | null;
  onmessage: ((ev: { data: any }) => void) | null;
  onclose: ((ev: { code: number; reason: string }) => void) | null;
  onerror: ((ev: any) => void) | null;
}

type WebSocketCtor = new (url: string) => WebSocketLike;

export interface WsClientConfig {
  /** Absolute ws(s):// URL ending in /ws. */
  wsUrl: string;
  /** Returns the current app-owned device token. */
  getAuthToken: () => string | null | undefined;
  /** Override the WebSocket constructor (for tests). Defaults to global. */
  WebSocketImpl?: WebSocketCtor;
  /** Optional logger; defaults to no-op. */
  log?: (...args: unknown[]) => void;
}

export class PhantomWsClient {
  private ws: WebSocketLike | null = null;
  private handlers = new Map<string, Set<WsMessageHandler>>();
  private pendingMessages: any[] = [];
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null;
  private reconnectDelay = 1000;
  private maxReconnectDelay = 30000;
  private pingInterval: ReturnType<typeof setInterval> | null = null;
  private isAuthenticated = false;
  private currentUser: AuthUser | null = null;
  private authReadyPromise: Promise<AuthUser> | null = null;
  private authReadyResolve: ((u: AuthUser) => void) | null = null;
  private intentionallyClosed = false;

  private readonly WS: WebSocketCtor;
  private readonly log: (...args: unknown[]) => void;

  constructor(private readonly config: WsClientConfig) {
    const impl = config.WebSocketImpl ?? (globalThis as any).WebSocket;
    if (!impl) throw new Error("WebSocket is not available; provide WebSocketImpl");
    this.WS = impl as WebSocketCtor;
    this.log = config.log ?? (() => {});
  }

  connect(): void {
    if (this.ws && this.ws.readyState === WS_OPEN) return;
    this.intentionallyClosed = false;
    const ws = new this.WS(this.config.wsUrl);
    this.ws = ws;

    ws.onopen = () => {
      this.reconnectDelay = 1000;
      this.authenticate();
    };
    ws.onmessage = (event) => {
      try {
        const msg = JSON.parse(typeof event.data === "string" ? event.data : String(event.data));
        this.dispatch(msg.type, msg);
      } catch (err) {
        this.log("[WS] parse error", err);
      }
    };
    ws.onclose = () => {
      this.isAuthenticated = false;
      this.currentUser = null;
      this.authReadyPromise = null;
      this.authReadyResolve = null;
      this.clearPing();
      if (!this.intentionallyClosed) this.scheduleReconnect();
    };
    ws.onerror = (err) => this.log("[WS] error", err);
  }

  disconnect(): void {
    this.intentionallyClosed = true;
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
    const token = this.config.getAuthToken();
    if (!token) {
      this.log("[WS] no token for auth");
      return;
    }
    this.send({ type: "auth", token });
  }

  private scheduleReconnect(): void {
    if (this.reconnectTimer) return;
    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = null;
      this.connect();
    }, this.reconnectDelay);
    this.reconnectDelay = Math.min(this.reconnectDelay * 1.5, this.maxReconnectDelay);
  }

  private startPing(): void {
    this.clearPing();
    this.pingInterval = setInterval(() => this.send({ type: "ping" }), 25000);
  }

  private clearPing(): void {
    if (this.pingInterval) {
      clearInterval(this.pingInterval);
      this.pingInterval = null;
    }
  }

  send(msg: any): void {
    const isAuthMessage = msg?.type === "auth";
    if (this.ws?.readyState === WS_OPEN && (this.isAuthenticated || isAuthMessage)) {
      this.ws.send(JSON.stringify(msg));
      return;
    }
    if (!isAuthMessage) {
      this.pendingMessages.push(msg);
      if (this.pendingMessages.length > 200) {
        this.pendingMessages.splice(0, this.pendingMessages.length - 200);
      }
    }
  }

  on(type: string, handler: WsMessageHandler): () => void {
    if (!this.handlers.has(type)) this.handlers.set(type, new Set());
    this.handlers.get(type)!.add(handler);
    return () => this.handlers.get(type)?.delete(handler);
  }

  private dispatch(type: string, msg: any): void {
    if (type === "auth_ok") {
      this.isAuthenticated = true;
      this.currentUser = msg.user as AuthUser;
      this.startPing();
      if (this.authReadyResolve) {
        this.authReadyResolve(this.currentUser);
        this.authReadyResolve = null;
      }
      this.flushPendingMessages();
    }

    for (const handler of this.handlers.get(type) ?? []) {
      try { handler(msg); } catch (err) { this.log("[WS handler error]", err); }
    }
    for (const handler of this.handlers.get("*") ?? []) {
      try { handler(msg); } catch (err) { this.log("[WS * handler error]", err); }
    }
  }

  private flushPendingMessages(): void {
    if (!this.isAuthenticated || this.ws?.readyState !== WS_OPEN) return;
    const pending = this.pendingMessages.splice(0);
    for (const msg of pending) this.ws.send(JSON.stringify(msg));
  }

  // ── Convenience senders ────────────────────────────────
  joinSession(sessionId: string): void { this.send({ type: "join_session", session_id: sessionId }); }
  leaveSession(sessionId: string): void { this.send({ type: "leave_session", session_id: sessionId }); }
  sendMessage(sessionId: string, payload: { id: string; ciphertext: string; nonce: string; sender_key_epoch?: number; reply_to?: string }): void {
    this.send({ type: "message", session_id: sessionId, payload });
  }
  sendTyping(sessionId: string): void { this.send({ type: "typing", session_id: sessionId }); }
  sendKeyExchange(sessionId: string, publicKey: string, identityDevice?: IdentityDeviceClaim): void {
    this.send({
      type: "key_exchange",
      session_id: sessionId,
      public_key: publicKey,
      ...(identityDevice ? { identity_device: { account_id: identityDevice.account_id, device_id: identityDevice.device_id } } : {}),
    });
  }
  sendSenderKey(sessionId: string, targetUserId: number, wrapped: { wrapped_key: string; iv: string; sender_key_epoch?: number }): void {
    this.send({ type: "sender_key", session_id: sessionId, target_user_id: targetUserId, wrapped_key: wrapped.wrapped_key, iv: wrapped.iv, sender_key_epoch: wrapped.sender_key_epoch });
  }
  sendRtcOffer(sessionId: string, targetUserId: number, sdp: string): void { this.send({ type: "rtc_offer", session_id: sessionId, target_user_id: targetUserId, sdp }); }
  sendRtcAnswer(sessionId: string, targetUserId: number, sdp: string): void { this.send({ type: "rtc_answer", session_id: sessionId, target_user_id: targetUserId, sdp }); }
  sendRtcIce(sessionId: string, targetUserId: number, candidate: unknown): void { this.send({ type: "rtc_ice", session_id: sessionId, target_user_id: targetUserId, candidate }); }
  sendVoiceJoin(sessionId: string): void { this.send({ type: "voice_join", session_id: sessionId }); }
  sendVoiceLeave(sessionId: string): void { this.send({ type: "voice_leave", session_id: sessionId }); }
  sendSpeakingState(sessionId: string, speaking: boolean): void { this.send({ type: "speaking_state", session_id: sessionId, speaking }); }
  sendRtcMediaState(sessionId: string, audio: boolean, video: boolean): void { this.send({ type: "rtc_media_state", session_id: sessionId, audio, video }); }

  get connected(): boolean { return this.ws?.readyState === WS_OPEN && this.isAuthenticated; }
  get user(): AuthUser | null { return this.currentUser; }

  whenAuthenticated(): Promise<AuthUser> {
    if (this.currentUser) return Promise.resolve(this.currentUser);
    if (!this.authReadyPromise) {
      this.authReadyPromise = new Promise<AuthUser>((resolve) => { this.authReadyResolve = resolve; });
    }
    return this.authReadyPromise;
  }
}
