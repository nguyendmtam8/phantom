// ============================================================
// Voice Room mesh manager — native port of mini-app/src/webrtc.ts
// ============================================================
//
// Discord-style mesh: join room → one RTCPeerConnection per peer over the
// existing WS signaling frames (voice_join/voice_joined/voice_peer_joined/
// voice_peer_left, rtc_offer/answer/ice, rtc_media_state, speaking_state).
// DTLS-SRTP encrypts the media end-to-end; SAS lets peers detect a signaling
// MITM out-of-band.
//
// Native adaptations vs the web original:
//   - react-native-webrtc primitives; events via addEventListener.
//   - No <audio> elements — RN plays remote tracks automatically; deafen sets
//     each remote audio track.enabled = false.
//   - No WebAudio AnalyserNode — local speaking is derived from getStats()
//     audioLevel (best-effort); remote speaking arrives via speaking_state.
//   - Camera flip uses the native videoTrack._switchCamera() (no re-acquire).
//   - SAS SHA-256 via @noble/hashes (no crypto.subtle).

import {
  mediaDevices,
  RTCIceCandidate,
  RTCPeerConnection,
  RTCSessionDescription,
  type MediaStream,
  type MediaStreamTrack,
} from "react-native-webrtc";
import { sha256 } from "@noble/hashes/sha256";
import { utf8ToBytes } from "@noble/hashes/utils";

import { ws } from "@/state/phantom";
import { api } from "@/state/phantom";
import {
  getAlwaysRelayCached,
  getPushToTalkCached,
  getVadThresholdCached,
} from "./callSettings";

export type ConnectionQuality = "excellent" | "good" | "fair" | "poor" | "unknown";
export type VoiceState = "idle" | "joining" | "connected" | "reconnecting" | "failed";

export interface VoicePeer {
  userId: number;
  displayName: string;
  muted: boolean;
  videoEnabled: boolean;
  speaking: boolean;
  pc: RTCPeerConnection | null;
  stream: MediaStream | null;
  makingOffer: boolean;
  ignoreOffer: boolean;
}

export interface PerPeerStats {
  roundTripTime: number;
  packetsLost: number;
  jitter: number;
  quality: ConnectionQuality;
}

export interface VoiceEventHandler {
  onStateChange?: (state: VoiceState) => void;
  onPeerJoined?: (peer: VoicePeer) => void;
  onPeerLeft?: (userId: number) => void;
  onPeerStream?: (userId: number, stream: MediaStream) => void;
  onPeerSpeaking?: (userId: number, speaking: boolean) => void;
  onPeerMediaState?: (userId: number, audio: boolean, video: boolean) => void;
  onLocalStream?: (stream: MediaStream) => void;
  onLocalSpeaking?: (speaking: boolean) => void;
  onPeerStats?: (userId: number, stats: PerPeerStats) => void;
  onPeerSas?: (userId: number, sas: string) => void;
  onError?: (error: string) => void;
  /** Diagnostics: surfaces connection + ICE state changes per peer. */
  onPeerConnectionState?: (userId: number, connectionState: string, iceConnectionState: string) => void;
}

const SAS_VERSION = "phantom-sas-v1";
const FALLBACK_OFFER_DELAY_MS = 2500;
const MAX_PENDING_ICE_PER_PEER = 50;
const OPUS_MAX_BITRATE = 48_000;
const VIDEO_MAX_BITRATE = 500_000;

function classifyQuality(rtt: number, lossPct: number): ConnectionQuality {
  if (rtt === 0 && lossPct === 0) return "unknown";
  if (rtt > 400 || lossPct > 5) return "poor";
  if (rtt > 200 || lossPct > 2) return "fair";
  if (rtt > 100 || lossPct > 0.5) return "good";
  return "excellent";
}

function extractDtlsFingerprint(sdp: string | undefined | null): string | null {
  if (!sdp) return null;
  const match = sdp.match(/^a=fingerprint:[^\s]+\s+([0-9A-Fa-f:]+)/m);
  return match ? match[1].toUpperCase().replace(/:/g, "") : null;
}

/** SAS — byte-identical to mini-app computeSas (SHA-256, top 4 bytes BE → 7 digits). */
export function computeSas(localFp: string, remoteFp: string, sessionId: string): string {
  const [a, b] = [localFp, remoteFp].sort();
  const hash = sha256(utf8ToBytes(`${SAS_VERSION}|${a}|${b}|${sessionId}`));
  const n = hash[0] * 0x1000000 + (hash[1] << 16) + (hash[2] << 8) + hash[3];
  const decimal = (n % 10_000_000).toString().padStart(7, "0");
  return `${decimal.slice(0, 3)}-${decimal.slice(3)}`;
}

type Evt = { addEventListener(type: string, listener: (e: any) => void): void };

export class VoiceRoomManager {
  private sessionId: string;
  private myUserId: number;
  private handlers: VoiceEventHandler;
  private state: VoiceState = "idle";

  private localStream: MediaStream | null = null;
  private _micEnabled = true;
  private _camEnabled = false;
  private _deafened = false;

  private peers = new Map<number, VoicePeer>();
  private iceServers: RTCIceServer[] = [];
  private fallbackOfferTimers = new Map<number, ReturnType<typeof setTimeout>>();
  private pendingIce = new Map<number, RTCIceCandidateInit[]>();

  private speakingInterval: ReturnType<typeof setInterval> | null = null;
  private statsInterval: ReturnType<typeof setInterval> | null = null;
  private _localSpeaking = false;
  private wsUnsubs: Array<() => void> = [];

  constructor(sessionId: string, myUserId: number, handlers: VoiceEventHandler) {
    this.sessionId = sessionId;
    this.myUserId = myUserId;
    this.handlers = handlers;
  }

  // ── Public API ────────────────────────────────────────────

  async joinRoom(): Promise<void> {
    try {
      this.setState("joining");
      try {
        const turn = await api.getTurnCredentials();
        this.iceServers = turn.iceServers as RTCIceServer[];
      } catch {
        this.iceServers = [{ urls: "stun:stun.l.google.com:19302" }];
      }

      this.localStream = (await mediaDevices.getUserMedia({ audio: true, video: false })) as MediaStream;
      const pttOn = getPushToTalkCached();
      this._micEnabled = !pttOn;
      if (pttOn) this.localStream.getAudioTracks().forEach((tk) => (tk.enabled = false));
      this.handlers.onLocalStream?.(this.localStream);

      this.setupSignalingListeners();
      this.startSpeakingDetection();
      ws.sendVoiceJoin(this.sessionId);
    } catch (err) {
      this.handlers.onError?.(messageOf(err));
      this.setState("failed");
    }
  }

  leaveRoom(): void {
    try {
      ws.sendVoiceLeave(this.sessionId);
    } catch {
      /* ignore */
    }
    this.cleanup();
    this.setState("idle");
  }

  toggleMic(): boolean {
    if (!this.localStream) return this._micEnabled;
    this._micEnabled = !this._micEnabled;
    this.localStream.getAudioTracks().forEach((tk) => (tk.enabled = this._micEnabled));
    ws.sendRtcMediaState(this.sessionId, this._micEnabled, this._camEnabled);
    return this._micEnabled;
  }

  async toggleCamera(): Promise<boolean> {
    if (this._camEnabled) {
      this.removeVideoTrack();
      this._camEnabled = false;
    } else {
      await this.addVideoTrack();
      this._camEnabled = true;
    }
    ws.sendRtcMediaState(this.sessionId, this._micEnabled, this._camEnabled);
    return this._camEnabled;
  }

  /** Native flip — no re-acquire; toggles front/back on the live track. */
  flipCamera(): void {
    const track = this.localStream?.getVideoTracks()[0] as (MediaStreamTrack & { _switchCamera?: () => void }) | undefined;
    try {
      track?._switchCamera?.();
    } catch {
      /* ignore */
    }
  }

  toggleDeafen(): boolean {
    this._deafened = !this._deafened;
    for (const peer of this.peers.values()) {
      peer.stream?.getAudioTracks().forEach((tk) => (tk.enabled = !this._deafened));
    }
    return this._deafened;
  }

  get micEnabled(): boolean { return this._micEnabled; }
  get camEnabled(): boolean { return this._camEnabled; }
  get deafened(): boolean { return this._deafened; }
  get currentState(): VoiceState { return this.state; }
  get localMediaStream(): MediaStream | null { return this.localStream; }

  // ── Peer connection ───────────────────────────────────────

  private createPeerConnection(targetUserId: number): RTCPeerConnection {
    const policy: RTCIceTransportPolicy = getAlwaysRelayCached() ? "relay" : "all";
    const pc = new RTCPeerConnection({
      iceServers: this.iceServers,
      iceTransportPolicy: policy,
      bundlePolicy: "max-bundle",
      rtcpMuxPolicy: "require",
    });
    const ev = pc as unknown as Evt;

    ev.addEventListener("track", (e: any) => {
      const peer = this.peers.get(targetUserId);
      if (!peer) return;
      const stream = (e.streams?.[0] ?? null) as MediaStream | null;
      if (stream) {
        peer.stream = stream;
        if (this._deafened) stream.getAudioTracks().forEach((tk) => (tk.enabled = false));
        this.handlers.onPeerStream?.(targetUserId, stream);
      }
    });

    ev.addEventListener("icecandidate", (e: any) => {
      if (e.candidate) ws.sendRtcIce(this.sessionId, targetUserId, e.candidate.toJSON ? e.candidate.toJSON() : e.candidate);
    });

    ev.addEventListener("negotiationneeded", () => {
      void this.makeOffer(targetUserId, pc);
    });

    const reportConn = () =>
      this.handlers.onPeerConnectionState?.(targetUserId, pc.connectionState, pc.iceConnectionState);
    ev.addEventListener("connectionstatechange", () => {
      const st = pc.connectionState;
      reportConn();
      if (st === "connected") {
        this.setState("connected");
        this.startStatsMonitoring();
        void this.emitSasFor(targetUserId, pc);
      } else if (st === "disconnected") {
        this.setState("reconnecting");
      } else if (st === "failed") {
        this.handlers.onError?.(`peer_${targetUserId}_failed`);
      }
    });
    ev.addEventListener("iceconnectionstatechange", reportConn);

    if (this.localStream) {
      for (const track of this.localStream.getTracks()) pc.addTrack(track, this.localStream);
    }
    return pc;
  }

  private async makeOffer(targetUserId: number, pc: RTCPeerConnection): Promise<void> {
    const peer = this.peers.get(targetUserId);
    if (!peer || peer.pc !== pc) return;
    try {
      peer.makingOffer = true;
      const offer = await pc.createOffer({});
      await pc.setLocalDescription(offer);
      if (pc.localDescription) ws.sendRtcOffer(this.sessionId, targetUserId, pc.localDescription.sdp ?? "");
      await this.applyAudioBitrate(pc);
    } catch {
      /* negotiation retry covered by perfect-negotiation */
    } finally {
      peer.makingOffer = false;
    }
  }

  private getOrCreatePeer(userId: number, displayName = ""): VoicePeer {
    let peer = this.peers.get(userId);
    if (!peer) {
      peer = {
        userId,
        displayName,
        muted: false,
        videoEnabled: false,
        speaking: false,
        pc: null,
        stream: null,
        makingOffer: false,
        ignoreOffer: false,
      };
      this.peers.set(userId, peer);
    }
    if (displayName) peer.displayName = displayName;
    return peer;
  }

  private connectToPeer(userId: number, displayName: string): void {
    if (userId === this.myUserId) return;
    const peer = this.getOrCreatePeer(userId, displayName);
    if (peer.pc && peer.pc.signalingState !== "closed") return;
    peer.pc = this.createPeerConnection(userId);
  }

  private scheduleOfferFallback(userId: number, displayName: string): void {
    if (userId === this.myUserId || this.fallbackOfferTimers.has(userId)) return;
    const timer = setTimeout(() => {
      this.fallbackOfferTimers.delete(userId);
      const peer = this.peers.get(userId);
      if (peer?.pc && peer.pc.signalingState !== "closed") return;
      this.connectToPeer(userId, displayName);
    }, FALLBACK_OFFER_DELAY_MS);
    this.fallbackOfferTimers.set(userId, timer);
  }

  private shouldInitiateWith(peerUserId: number): boolean {
    return this.myUserId > peerUserId;
  }
  private isPoliteWith(peerUserId: number): boolean {
    return this.myUserId < peerUserId;
  }

  private queueIce(peerUserId: number, candidate: RTCIceCandidateInit): void {
    const pending = this.pendingIce.get(peerUserId) ?? [];
    pending.push(candidate);
    if (pending.length > MAX_PENDING_ICE_PER_PEER) pending.splice(0, pending.length - MAX_PENDING_ICE_PER_PEER);
    this.pendingIce.set(peerUserId, pending);
  }

  private async flushPendingIce(peerUserId: number, pc: RTCPeerConnection): Promise<void> {
    if (!pc.remoteDescription || pc.signalingState === "closed") return;
    const pending = this.pendingIce.get(peerUserId);
    if (!pending?.length) return;
    this.pendingIce.delete(peerUserId);
    for (const candidate of pending) {
      try {
        await pc.addIceCandidate(new RTCIceCandidate(candidate));
      } catch {
        /* candidate races are non-fatal */
      }
    }
  }

  private async applyAudioBitrate(pc: RTCPeerConnection): Promise<void> {
    try {
      const sender = pc.getSenders().find((s) => s.track?.kind === "audio");
      if (!sender) return;
      const params = sender.getParameters();
      if (!params.encodings || params.encodings.length === 0) params.encodings = [{ active: true }];
      params.encodings[0].maxBitrate = OPUS_MAX_BITRATE;
      await sender.setParameters(params);
    } catch {
      /* best-effort */
    }
  }

  private async emitSasFor(peerUserId: number, pc: RTCPeerConnection): Promise<void> {
    try {
      const localFp = extractDtlsFingerprint(pc.localDescription?.sdp);
      const remoteFp = extractDtlsFingerprint(pc.remoteDescription?.sdp);
      if (!localFp || !remoteFp) return;
      this.handlers.onPeerSas?.(peerUserId, computeSas(localFp, remoteFp, this.sessionId));
    } catch {
      /* ignore */
    }
  }

  // ── Video track management ────────────────────────────────

  private async addVideoTrack(): Promise<void> {
    const stream = (await mediaDevices.getUserMedia({
      video: { facingMode: "user", width: 640, height: 480, frameRate: 20 },
    })) as MediaStream;
    const videoTrack = stream.getVideoTracks()[0];
    if (!videoTrack || !this.localStream) return;
    this.localStream.addTrack(videoTrack);
    for (const peer of this.peers.values()) {
      if (!peer.pc || peer.pc.signalingState === "closed") continue;
      peer.pc.addTrack(videoTrack, this.localStream);
      try {
        const sender = peer.pc.getSenders().find((s) => s.track?.kind === "video");
        if (sender) {
          const params = sender.getParameters();
          if (!params.encodings || params.encodings.length === 0) params.encodings = [{ active: true }];
          params.encodings[0].maxBitrate = VIDEO_MAX_BITRATE;
          await sender.setParameters(params);
        }
      } catch {
        /* best-effort */
      }
    }
    this.handlers.onLocalStream?.(this.localStream);
  }

  private removeVideoTrack(): void {
    if (!this.localStream) return;
    for (const track of this.localStream.getVideoTracks()) {
      for (const peer of this.peers.values()) {
        const sender = peer.pc?.getSenders().find((s) => s.track === track);
        if (sender && peer.pc) peer.pc.removeTrack(sender);
      }
      track.stop();
      this.localStream.removeTrack(track);
    }
    this.handlers.onLocalStream?.(this.localStream);
  }

  // ── Signaling ─────────────────────────────────────────────

  private setupSignalingListeners(): void {
    this.wsUnsubs.push(
      ws.on("voice_joined", (msg: any) => {
        if (msg.session_id !== this.sessionId) return;
        const realPeers = (msg.peers || []).filter((p: any) => p.user_id !== this.myUserId);
        for (const p of realPeers) {
          this.handlers.onPeerJoined?.(this.getOrCreatePeer(p.user_id, p.display_name));
          if (this.shouldInitiateWith(p.user_id)) this.connectToPeer(p.user_id, p.display_name);
          else this.scheduleOfferFallback(p.user_id, p.display_name);
        }
        if (realPeers.length === 0) this.setState("connected");
      }),
    );

    this.wsUnsubs.push(
      ws.on("voice_peer_joined", (msg: any) => {
        if (msg.session_id !== this.sessionId || msg.user_id === this.myUserId) return;
        this.handlers.onPeerJoined?.(this.getOrCreatePeer(msg.user_id, msg.display_name));
        if (this.shouldInitiateWith(msg.user_id)) this.connectToPeer(msg.user_id, msg.display_name);
        else this.scheduleOfferFallback(msg.user_id, msg.display_name);
      }),
    );

    this.wsUnsubs.push(
      ws.on("voice_peer_left", (msg: any) => {
        if (msg.session_id !== this.sessionId) return;
        this.removePeer(msg.user_id);
        this.handlers.onPeerLeft?.(msg.user_id);
      }),
    );

    this.wsUnsubs.push(
      ws.on("rtc_offer", async (msg: any) => {
        if (msg.session_id !== this.sessionId || msg.from_user_id === this.myUserId) return;
        const timer = this.fallbackOfferTimers.get(msg.from_user_id);
        if (timer !== undefined) {
          clearTimeout(timer);
          this.fallbackOfferTimers.delete(msg.from_user_id);
        }
        const peer = this.getOrCreatePeer(msg.from_user_id);
        if (!peer.pc || peer.pc.signalingState === "closed") peer.pc = this.createPeerConnection(msg.from_user_id);
        const pc = peer.pc;
        const polite = this.isPoliteWith(msg.from_user_id);
        const collision = peer.makingOffer || pc.signalingState !== "stable";
        peer.ignoreOffer = !polite && collision;
        if (peer.ignoreOffer) return;
        try {
          await pc.setRemoteDescription(new RTCSessionDescription({ type: "offer", sdp: msg.sdp }));
          await this.flushPendingIce(msg.from_user_id, pc);
          const answer = await pc.createAnswer();
          await pc.setLocalDescription(answer);
          if (pc.localDescription) ws.sendRtcAnswer(this.sessionId, msg.from_user_id, pc.localDescription.sdp ?? "");
          await this.applyAudioBitrate(pc);
        } catch {
          /* handled by perfect-negotiation */
        }
      }),
    );

    this.wsUnsubs.push(
      ws.on("rtc_answer", async (msg: any) => {
        if (msg.session_id !== this.sessionId) return;
        const peer = this.peers.get(msg.from_user_id);
        if (!peer?.pc) return;
        try {
          await peer.pc.setRemoteDescription(new RTCSessionDescription({ type: "answer", sdp: msg.sdp }));
          await this.flushPendingIce(msg.from_user_id, peer.pc);
        } catch {
          /* ignore */
        }
      }),
    );

    this.wsUnsubs.push(
      ws.on("rtc_ice", async (msg: any) => {
        if (msg.session_id !== this.sessionId || !msg.candidate) return;
        const peer = this.peers.get(msg.from_user_id);
        if (!peer?.pc || !peer.pc.remoteDescription) {
          this.queueIce(msg.from_user_id, msg.candidate);
          return;
        }
        try {
          await peer.pc.addIceCandidate(new RTCIceCandidate(msg.candidate));
        } catch {
          /* candidate races are non-fatal */
        }
      }),
    );

    this.wsUnsubs.push(
      ws.on("rtc_media_state", (msg: any) => {
        if (msg.session_id !== this.sessionId) return;
        const peer = this.peers.get(msg.user_id);
        if (peer) {
          peer.muted = !msg.audio;
          peer.videoEnabled = !!msg.video;
        }
        this.handlers.onPeerMediaState?.(msg.user_id, !!msg.audio, !!msg.video);
      }),
    );

    this.wsUnsubs.push(
      ws.on("speaking_state", (msg: any) => {
        if (msg.session_id !== this.sessionId) return;
        const peer = this.peers.get(msg.user_id);
        if (peer) peer.speaking = !!msg.speaking;
        this.handlers.onPeerSpeaking?.(msg.user_id, !!msg.speaking);
      }),
    );
  }

  // ── Speaking detection (getStats audioLevel) ──────────────

  private startSpeakingDetection(): void {
    this.speakingInterval = setInterval(() => {
      void this.pollLocalSpeaking();
    }, 250);
  }

  private async pollLocalSpeaking(): Promise<void> {
    if (!this._micEnabled) {
      if (this._localSpeaking) {
        this._localSpeaking = false;
        ws.sendSpeakingState(this.sessionId, false);
        this.handlers.onLocalSpeaking?.(false);
      }
      return;
    }
    let level = 0;
    for (const peer of this.peers.values()) {
      if (!peer.pc || peer.pc.connectionState !== "connected") continue;
      try {
        const stats = await peer.pc.getStats();
        stats.forEach((report: any) => {
          // The local mic level lives on the audio "media-source" report. Some
          // RN-webrtc builds omit the `kind` field, so match on audioLevel
          // presence (only the audio source carries it).
          if (report.type === "media-source" && typeof report.audioLevel === "number") {
            level = Math.max(level, report.audioLevel);
          }
        });
        break; // local audioLevel is the same across PCs; one read suffices
      } catch {
        /* ignore */
      }
    }
    const speaking = level > getVadThresholdCached();
    if (speaking !== this._localSpeaking) {
      this._localSpeaking = speaking;
      ws.sendSpeakingState(this.sessionId, speaking);
      this.handlers.onLocalSpeaking?.(speaking);
    }
  }

  // ── Stats ─────────────────────────────────────────────────

  private startStatsMonitoring(): void {
    if (this.statsInterval) return;
    this.statsInterval = setInterval(() => {
      void this.pollStats();
    }, 3000);
  }

  private async pollStats(): Promise<void> {
    for (const [userId, peer] of this.peers) {
      if (!peer.pc || peer.pc.connectionState !== "connected") continue;
      try {
        const stats = await peer.pc.getStats();
        let rtt = 0;
        let packetsLost = 0;
        let packetsReceived = 0;
        let jitter = 0;
        stats.forEach((report: any) => {
          if (report.type === "candidate-pair" && (report.state === "succeeded" || report.nominated)) {
            rtt = (report.currentRoundTripTime ?? 0) * 1000;
          }
          if (report.type === "inbound-rtp" && report.kind === "audio") {
            packetsLost += report.packetsLost || 0;
            packetsReceived += report.packetsReceived || 0;
            jitter = (report.jitter || 0) * 1000;
          }
        });
        const total = packetsLost + packetsReceived;
        const lossPct = total > 0 ? (packetsLost / total) * 100 : 0;
        this.handlers.onPeerStats?.(userId, {
          roundTripTime: Math.round(rtt),
          packetsLost,
          jitter: Math.round(jitter),
          quality: classifyQuality(rtt, lossPct),
        });
      } catch {
        /* ignore */
      }
    }
  }

  // ── Cleanup ───────────────────────────────────────────────

  private removePeer(userId: number): void {
    const peer = this.peers.get(userId);
    if (!peer) return;
    this.pendingIce.delete(userId);
    try {
      peer.pc?.close();
    } catch {
      /* ignore */
    }
    peer.pc = null;
    this.peers.delete(userId);
  }

  private cleanup(): void {
    for (const timer of this.fallbackOfferTimers.values()) clearTimeout(timer);
    this.fallbackOfferTimers.clear();
    for (const userId of [...this.peers.keys()]) this.removePeer(userId);
    this.peers.clear();
    this.pendingIce.clear();
    if (this.speakingInterval) clearInterval(this.speakingInterval);
    if (this.statsInterval) clearInterval(this.statsInterval);
    this.speakingInterval = null;
    this.statsInterval = null;
    if (this.localStream) {
      this.localStream.getTracks().forEach((tk) => tk.stop());
      this.localStream = null;
    }
    this._micEnabled = true;
    this._camEnabled = false;
    this._deafened = false;
    this._localSpeaking = false;
    for (const unsub of this.wsUnsubs) unsub();
    this.wsUnsubs = [];
  }

  private setState(state: VoiceState): void {
    this.state = state;
    this.handlers.onStateChange?.(state);
  }
}

function messageOf(e: unknown): string {
  return e instanceof Error ? e.message : String(e);
}
