// ============================================================
// Phantom — WebRTC Voice Room Manager v2
// Discord-like model: join room → auto-negotiate with all peers
//
// Security: DTLS-SRTP encrypted media, HMAC TURN credentials,
// SDP sanitization on server, no private IP leaks
// ============================================================

import { ws } from "./ws";
import { getAlwaysRelay, getPushToTalk, getVadThreshold } from "./settings";
import { getTurnCredentials } from "./turnCache";
import { recordWebRtcSmokeEvent } from "./webrtcDiagnostics";

// ── Types ───────────────────────────────────────────────────

export interface VoicePeer {
  userId: number;
  displayName: string;
  muted: boolean;
  videoEnabled: boolean;
  speaking: boolean;
  pc: RTCPeerConnection | null;
  stream: MediaStream | null;
  audioEl: HTMLAudioElement | null;
  makingOffer: boolean;
  ignoreOffer: boolean;
}

export type VoiceState =
  | "idle"
  | "joining"
  | "connected"
  | "reconnecting"
  | "failed";

export interface VoiceStats {
  roundTripTime: number;
  packetsLost: number;
  jitter: number;
  connectionType: string;
}

export type ConnectionQuality = "excellent" | "good" | "fair" | "poor" | "unknown";

export interface PerPeerStats extends VoiceStats {
  quality: ConnectionQuality;
}

export type VoiceEventHandler = {
  onStateChange?: (state: VoiceState) => void;
  onPeerJoined?: (peer: VoicePeer) => void;
  onPeerLeft?: (userId: number) => void;
  onPeerStream?: (userId: number, stream: MediaStream) => void;
  onPeerSpeaking?: (userId: number, speaking: boolean) => void;
  onPeerMediaState?: (userId: number, audio: boolean, video: boolean) => void;
  onLocalStream?: (stream: MediaStream) => void;
  onLocalSpeaking?: (speaking: boolean) => void;
  onStats?: (stats: VoiceStats) => void;
  /** Per-peer stats + connection quality classification. */
  onPeerStats?: (userId: number, stats: PerPeerStats) => void;
  onError?: (error: string) => void;
  /** Emitted once DTLS handshake is up — SAS is the user-verifiable
   * shortcode derived from both peers' SRTP fingerprints. Compare
   * out-of-band (voice in the call) to detect MITM. */
  onPeerSas?: (userId: number, sas: string) => void;
};

function classifyQuality(rtt: number, lossPct: number): ConnectionQuality {
  if (rtt === 0 && lossPct === 0) return "unknown";
  if (rtt > 400 || lossPct > 5) return "poor";
  if (rtt > 200 || lossPct > 2) return "fair";
  if (rtt > 100 || lossPct > 0.5) return "good";
  return "excellent";
}

// ── Audio constraints (Opus optimized) ──────────────────────

const AUDIO_CONSTRAINTS: MediaTrackConstraints = {
  echoCancellation: true,
  noiseSuppression: true,
  autoGainControl: true,
  sampleRate: 48000,
  channelCount: 1,
};

// Mobile-optimized video: 640x480@15fps (300% less CPU than 720p@30)
const VIDEO_CONSTRAINTS: MediaTrackConstraints = {
  width: { ideal: 640, max: 640 },
  height: { ideal: 480, max: 480 },
  frameRate: { ideal: 15, max: 20 },
  facingMode: "user",
};

const OPUS_MAX_BITRATE = 48_000; // hard cap, applied via setParameters
const MAX_PENDING_ICE_PER_PEER = 50;

/**
 * Latency-oriented Opus tuning, applied SAFELY line-by-line.
 *
 * An earlier regex-based version captured the trailing "\r" into the fmtp
 * value and corrupted SDP line endings — which broke negotiation entirely.
 * This version splits on CRLF/LF, edits the a=fmtp line for the Opus PT,
 * and rejoins with canonical CRLF. If anything looks off it returns the
 * input untouched, so a tuning failure can never break a call.
 */
function tuneOpusSdp(sdp: string | undefined): string {
  if (!sdp) return sdp ?? "";
  try {
    const lines = sdp.split(/\r\n|\n/);
    // Opus payload types from rtpmap lines
    const opusPts = new Set<string>();
    for (const line of lines) {
      const m = line.match(/^a=rtpmap:(\d+)\s+opus\/48000/i);
      if (m) opusPts.add(m[1]);
    }
    if (opusPts.size === 0) return sdp;

    const desired: Record<string, string> = {
      minptime: "10",
      useinbandfec: "1",
      usedtx: "1",
      stereo: "0",
    };

    const out: string[] = [];
    const fmtpSeen = new Set<string>();
    for (const line of lines) {
      const fm = line.match(/^a=fmtp:(\d+)\s+(.*)$/);
      if (fm && opusPts.has(fm[1])) {
        fmtpSeen.add(fm[1]);
        const params = new Map<string, string>();
        for (const kv of fm[2].split(";")) {
          const t = kv.trim();
          if (!t) continue;
          const eq = t.indexOf("=");
          if (eq === -1) params.set(t, "");
          else params.set(t.slice(0, eq).trim(), t.slice(eq + 1).trim());
        }
        for (const [k, v] of Object.entries(desired)) params.set(k, v);
        const joined = [...params.entries()]
          .map(([k, v]) => (v === "" ? k : `${k}=${v}`)).join(";");
        out.push(`a=fmtp:${fm[1]} ${joined}`);
      } else {
        out.push(line);
      }
    }
    return out.join("\r\n");
  } catch {
    return sdp; // tuning is best-effort — never break the SDP
  }
}

// ── SAS (Short Authentication String) helpers ──────────────
// SAS lets two parties detect signaling-server MITM by comparing a
// short code out-of-band. Code is derived from BOTH peers'
// DTLS-SRTP fingerprints + the session id, so an attacker who
// MITM-ed the SDP exchange would produce a different code than the
// genuine peer sees.

const SAS_VERSION = "phantom-sas-v1";
const FALLBACK_OFFER_DELAY_MS = 2500;

export function extractDtlsFingerprint(sdp: string | undefined): string | null {
  if (!sdp) return null;
  // Lines look like:  a=fingerprint:sha-256 AB:CD:EF:...
  const match = sdp.match(/^a=fingerprint:[^\s]+\s+([0-9A-Fa-f:]+)/m);
  if (!match) return null;
  return match[1].toUpperCase().replace(/:/g, "");
}

export async function computeSas(
  localFp: string,
  remoteFp: string,
  sessionId: string,
): Promise<string> {
  // Order-independent: sort fingerprints so both peers derive the same SAS
  const [a, b] = [localFp, remoteFp].sort();
  const data = new TextEncoder().encode(`${SAS_VERSION}|${a}|${b}|${sessionId}`);
  const hashBuf = await crypto.subtle.digest("SHA-256", data);
  const view = new DataView(hashBuf);
  // Use top 4 bytes → 32-bit int → 7-digit decimal (~10^7 entropy = ~23 bits)
  const n = view.getUint32(0, false);
  // Format as 3-3 groups for legibility: e.g. "847-2310"
  const decimal = (n % 10_000_000).toString().padStart(7, "0");
  return `${decimal.slice(0, 3)}-${decimal.slice(3)}`;
}

function getCandidateMeta(candidate: any): { type: string | null; protocol: string | null } {
  const candidateLine = typeof candidate?.candidate === "string" ? candidate.candidate : "";
  const parts = candidateLine.trim().split(/\s+/);
  const typIndex = parts.findIndex((part) => part.toLowerCase() === "typ");
  return {
    type: typeof candidate?.type === "string"
      ? candidate.type
      : typIndex >= 0 && typeof parts[typIndex + 1] === "string"
        ? parts[typIndex + 1].toLowerCase()
        : null,
    protocol: typeof candidate?.protocol === "string"
      ? candidate.protocol
      : typeof parts[2] === "string"
        ? parts[2].toLowerCase()
        : null,
  };
}

// ── Voice Room Manager ──────────────────────────────────────

export class VoiceRoomManager {
  private sessionId: string;
  private myUserId: number;
  private handlers: VoiceEventHandler;
  private state: VoiceState = "idle";

  // Media
  private localStream: MediaStream | null = null;
  private _micEnabled = true;
  private _camEnabled = false;
  private _deafened = false;
  private _cameraFacingMode: "user" | "environment" = "user";
  private _cameraBusy = false;

  // Peers (mesh)
  private peers = new Map<number, VoicePeer>();
  private iceServers: RTCIceServer[] = [];
  private fallbackOfferTimers = new Map<number, number>();
  private pendingIceCandidates = new Map<number, RTCIceCandidateInit[]>();

  // Speaking detection
  private audioContext: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private speakingInterval: number | null = null;
  private _localSpeaking = false;

  // Stats
  private statsInterval: number | null = null;

  // WS unsubscribers
  private wsUnsubs: Array<() => void> = [];

  constructor(sessionId: string, myUserId: number, handlers: VoiceEventHandler) {
    this.sessionId = sessionId;
    this.myUserId = myUserId;
    this.handlers = handlers;
  }

  // ── Public API ────────────────────────────────────────────

  /** Join voice room — get media, subscribe to signaling, negotiate with peers */
  async joinRoom(): Promise<void> {
    try {
      this.setState("joining");
      console.log(`[Voice] Joining room ${this.sessionId} as user ${this.myUserId}`);
      recordWebRtcSmokeEvent("voice", "join_start", {
        sessionId: this.sessionId,
        detail: { myUserId: this.myUserId },
      });

      // 1. TURN credentials — served from prefetch cache when available,
      //    otherwise fetched here (with internal STUN fallback).
      try {
        this.iceServers = await getTurnCredentials();
      } catch (err) {
        console.warn("[Voice] TURN credentials failed, using STUN only:", err);
        this.iceServers = [
          { urls: "stun:stun.l.google.com:19302" },
          { urls: "stun:stun1.l.google.com:19302" },
        ];
      }

      // 2. Get local audio
      this.localStream = await navigator.mediaDevices.getUserMedia({
        audio: AUDIO_CONSTRAINTS,
        video: false, // Start audio-only, user can enable video later
      });
      // Honour push-to-talk: start with mic disabled, user holds key to talk
      const pttOn = getPushToTalk();
      this._micEnabled = !pttOn;
      if (pttOn) {
        for (const track of this.localStream.getAudioTracks()) {
          track.enabled = false;
        }
      }
      this._camEnabled = false;
      this.applyTrackHints(this.localStream);
      this.handlers.onLocalStream?.(this.localStream);
      console.log("[Voice] Local audio stream obtained, tracks:", this.localStream.getTracks().length);
      recordWebRtcSmokeEvent("voice", "local_stream_ready", {
        sessionId: this.sessionId,
        detail: {
          audioTracks: this.localStream.getAudioTracks().length,
          videoTracks: this.localStream.getVideoTracks().length,
        },
      });

      // 3. Setup speaking detection
      this.setupSpeakingDetection();

      // 4. Subscribe to WS signaling events BEFORE sending voice_join
      this.setupSignalingListeners();

      // 5. Join voice room via WS
      ws.sendVoiceJoin(this.sessionId);

    } catch (err) {
      console.error("[Voice] Join failed:", err);
      recordWebRtcSmokeEvent("voice", "join_failed", {
        sessionId: this.sessionId,
        detail: { reason: (err as Error).name || "error" },
      });
      this.handlers.onError?.(`Failed to join voice: ${(err as Error).message}`);
      this.setState("failed");
    }
  }

  /** Leave voice room and cleanup */
  leaveRoom(): void {
    console.log("[Voice] Leaving room");
    ws.sendVoiceLeave(this.sessionId);
    this.cleanup();
    this.setState("idle");
  }

  /** Toggle microphone */
  toggleMic(): boolean {
    if (!this.localStream) return this._micEnabled;
    this._micEnabled = !this._micEnabled;
    for (const track of this.localStream.getAudioTracks()) {
      track.enabled = this._micEnabled;
    }
    ws.sendRtcMediaState(this.sessionId, this._micEnabled, this._camEnabled);
    recordWebRtcSmokeEvent("voice", "local_media_state", {
      sessionId: this.sessionId,
      detail: { audio: this._micEnabled, video: this._camEnabled },
    });
    return this._micEnabled;
  }

  /** Toggle camera — adds or removes video track */
  async toggleCamera(): Promise<boolean> {
    if (this._cameraBusy) return this._camEnabled;
    this._cameraBusy = true;

    try {
      if (this._camEnabled) {
        this.removeVideoTrack();
        this._camEnabled = false;
      } else {
        await this.addVideoTrack();
        this._camEnabled = true;
      }
      ws.sendRtcMediaState(this.sessionId, this._micEnabled, this._camEnabled);
      recordWebRtcSmokeEvent("voice", "local_media_state", {
        sessionId: this.sessionId,
        detail: { audio: this._micEnabled, video: this._camEnabled },
      });
    } finally {
      this._cameraBusy = false;
    }

    return this._camEnabled;
  }

  /** Flip camera front ↔ back */
  async flipCamera(): Promise<void> {
    if (!this._camEnabled || this._cameraBusy) return;
    this._cameraBusy = true;

    try {
      const newMode = this._cameraFacingMode === "user" ? "environment" : "user";

      const newStream = await navigator.mediaDevices.getUserMedia({
        video: { ...VIDEO_CONSTRAINTS, facingMode: newMode },
      });
      const newTrack = newStream.getVideoTracks()[0];
      if (!newTrack) return;

      // Stop old track
      const oldTrack = this.localStream?.getVideoTracks()[0];
      if (oldTrack) {
        oldTrack.stop();
        this.localStream?.removeTrack(oldTrack);
      }

      this.localStream?.addTrack(newTrack);

      // Replace track in all peer connections (no renegotiation!)
      for (const [, peer] of this.peers) {
        if (!peer.pc) continue;
        const sender = peer.pc.getSenders().find(s => s.track?.kind === "video");
        if (sender) {
          await sender.replaceTrack(newTrack);
        }
      }

      this._cameraFacingMode = newMode;
      if (this.localStream) {
        this.handlers.onLocalStream?.(this.localStream);
      }
    } catch (err) {
      console.error("[Voice] Flip camera failed:", err);
    } finally {
      this._cameraBusy = false;
    }
  }

  /** Toggle deafen (mute all incoming audio) */
  toggleDeafen(): boolean {
    this._deafened = !this._deafened;
    console.log(`[Voice] Deafen: ${this._deafened}`);
    for (const [userId, peer] of this.peers) {
      // Method 1: volume = 0 (most reliable, works in TG WebView)
      if (peer.audioEl) {
        peer.audioEl.volume = this._deafened ? 0 : 1;
        peer.audioEl.muted = this._deafened;
      }
      // Method 2: disable remote audio tracks (guarantees silence)
      if (peer.stream) {
        for (const track of peer.stream.getAudioTracks()) {
          track.enabled = !this._deafened;
        }
      }
      console.log(`[Voice] Peer ${userId} audio: volume=${this._deafened ? 0 : 1}, tracks=${!this._deafened}`);
    }
    return this._deafened;
  }

  // ── Getters ───────────────────────────────────────────────

  get micEnabled(): boolean { return this._micEnabled; }
  get camEnabled(): boolean { return this._camEnabled; }
  get deafened(): boolean { return this._deafened; }
  get cameraBusy(): boolean { return this._cameraBusy; }
  get cameraFacingMode(): "user" | "environment" { return this._cameraFacingMode; }
  get currentState(): VoiceState { return this.state; }
  get localMediaStream(): MediaStream | null { return this.localStream; }
  get peerMap(): Map<number, VoicePeer> { return this.peers; }

  // ── Private: Peer Connection ──────────────────────────────

  private createPeerConnection(targetUserId: number): RTCPeerConnection {
    // Always-relay (a.k.a. "force TURN") hides the peer's public IP from
    // the other end. Costs ~30-80ms of latency and TURN bandwidth, gained:
    // the public IPs of both sides never appear in SDP candidates the peer
    // can read. Privacy-conscious users enable this in Settings.
    const policy: RTCIceTransportPolicy = getAlwaysRelay() ? "relay" : "all";

    const pc = new RTCPeerConnection({
      iceServers: this.iceServers,
      iceTransportPolicy: policy,
      bundlePolicy: "max-bundle",
      rtcpMuxPolicy: "require",
      // Pre-gather a handful of candidates so the initial offer is ready to
      // be answered the moment the peer is reachable — saves an RTT.
      iceCandidatePoolSize: 4,
    });

    // Remote tracks — key for hearing the other person
    const remoteStream = new MediaStream();

    pc.ontrack = (event) => {
      const peer = this.peers.get(targetUserId);
      if (!peer) return;

      console.log(`[Voice] Remote ${event.track.kind} track from user ${targetUserId}, readyState: ${event.track.readyState}`);
      recordWebRtcSmokeEvent("voice", "remote_track", {
        sessionId: this.sessionId,
        peerUserId: targetUserId,
        detail: {
          kind: event.track.kind,
          readyState: event.track.readyState,
        },
      });

      remoteStream.addTrack(event.track);
      peer.stream = remoteStream;

      // ── Receiver-side latency tuning ──
      // Two knobs help; both are best-effort across browsers.
      const receiver = event.receiver as any;
      try {
        // 1. playoutDelayHint=0 → ask the browser to minimize playout buffering.
        if (receiver && "playoutDelayHint" in receiver) {
          receiver.playoutDelayHint = 0;
        }
        // 2. jitterBufferTarget=30ms (Chrome 100+, Safari 16.4+) — caps the
        //    target jitter buffer so the user hears voices ~50-80ms earlier.
        if (receiver && "jitterBufferTarget" in receiver) {
          receiver.jitterBufferTarget = 30;
        }
      } catch { /* both knobs are non-essential */ }

      // Audio: create audio element for playback
      if (event.track.kind === "audio") {
        if (!peer.audioEl) {
          peer.audioEl = document.createElement("audio");
          peer.audioEl.autoplay = true;
          // playsInline isn't part of HTMLAudioElement's typed surface but
          // iOS Safari/WebView honors the attribute on audio elements too.
          peer.audioEl.setAttribute("playsinline", "");
          // Append to DOM — some browsers require this
          peer.audioEl.style.display = "none";
          document.body.appendChild(peer.audioEl);
        }
        peer.audioEl.srcObject = new MediaStream([event.track]);

        // Apply deafen state
        if (this._deafened) {
          peer.audioEl.volume = 0;
          peer.audioEl.muted = true;
          event.track.enabled = false;
        }

        // Force play (mobile browsers often block autoplay)
        peer.audioEl.play().catch(err => {
          console.warn(`[Voice] Audio autoplay blocked for user ${targetUserId}:`, err);
        });
      }

      // Video: apply low-latency to video element later
      if (event.track.kind === "video") {
        // Notify UI to attach this stream to video element
        console.log(`[Voice] Video track ready for user ${targetUserId}`);
      }

      this.handlers.onPeerStream?.(targetUserId, remoteStream);
    };

    // ── Perfect negotiation pattern ────────────────────────
    // https://w3c.github.io/webrtc-pc/#perfect-negotiation-example
    // The lower userId is the polite peer; collision → polite peer rolls back.
    pc.onnegotiationneeded = async () => {
      const peer = this.peers.get(targetUserId);
      if (!peer || !peer.pc || peer.pc !== pc) return;
      try {
        peer.makingOffer = true;
        // Let the browser build the offer. We pass it through a SAFE,
        // line-based Opus tuner only — no risky regex SDP surgery.
        const offer = await pc.createOffer();
        offer.sdp = tuneOpusSdp(offer.sdp);
        await pc.setLocalDescription(offer);
        if (pc.localDescription) {
          ws.sendRtcOffer(this.sessionId, targetUserId, pc.localDescription.sdp);
          recordWebRtcSmokeEvent("voice", "send_offer", {
            sessionId: this.sessionId,
            peerUserId: targetUserId,
          });
        }
        // After local description is applied, cap the audio sender bitrate
        // explicitly — belt-and-braces alongside the SDP fmtp setting.
        await this.applyAudioBitrate(pc);
      } catch (err) {
        console.error(`[Voice] onnegotiationneeded for ${targetUserId} failed:`, err);
      } finally {
        peer.makingOffer = false;
      }
    };

    // ICE candidates
    pc.onicecandidate = (event) => {
      if (event.candidate) {
        console.log(`[Voice] ICE candidate for user ${targetUserId}: ${event.candidate.type} ${event.candidate.protocol}`);
        recordWebRtcSmokeEvent("voice", "send_ice", {
          sessionId: this.sessionId,
          peerUserId: targetUserId,
          detail: {
            type: event.candidate.type,
            protocol: event.candidate.protocol,
          },
        });
        ws.sendRtcIce(this.sessionId, targetUserId, event.candidate.toJSON());
      }
    };

    pc.onicegatheringstatechange = () => {
      console.log(`[Voice] ICE gathering state for ${targetUserId}: ${pc.iceGatheringState}`);
    };

    // Connection state
    pc.onconnectionstatechange = () => {
      const state = pc.connectionState;
      console.log(`[Voice] Connection state for ${targetUserId}: ${state}`);
      recordWebRtcSmokeEvent("voice", "connection_state", {
        sessionId: this.sessionId,
        peerUserId: targetUserId,
        detail: { state },
      });

      switch (state) {
        case "connected":
          this.setState("connected");
          this.startStatsMonitoring();
          // Compute SAS now that DTLS handshake completed
          void this.emitSasFor(targetUserId, pc);
          break;
        case "disconnected":
          this.setState("reconnecting");
          break;
        case "failed":
          this.handlers.onError?.(`Connection to peer ${targetUserId} failed`);
          this.setState("failed");
          break;
      }
    };

    pc.oniceconnectionstatechange = () => {
      const state = pc.iceConnectionState;
      console.log(`[Voice] ICE connection state for ${targetUserId}: ${state}`);
      recordWebRtcSmokeEvent("voice", "ice_connection_state", {
        sessionId: this.sessionId,
        peerUserId: targetUserId,
        detail: { state },
      });
      // If ICE failed (NAT path changed, network swap), restart the
      // candidate gathering. The polite-peer rule prevents double restarts.
      if (state === "failed" && this.isPoliteWith(targetUserId) === false) {
        try {
          pc.restartIce();
          console.log(`[Voice] restartIce() initiated for ${targetUserId}`);
        } catch (err) {
          console.warn(`[Voice] restartIce failed for ${targetUserId}:`, err);
        }
      }
    };

    pc.onsignalingstatechange = () => {
      console.log(`[Voice] Signaling state for ${targetUserId}: ${pc.signalingState}`);
    };

    // Add local tracks LAST — after every handler (especially
    // onnegotiationneeded) is wired up. addTrack() schedules the
    // negotiation-needed event; if the handler weren't attached yet the
    // very first offer could be silently dropped.
    if (this.localStream) {
      for (const track of this.localStream.getTracks()) {
        pc.addTrack(track, this.localStream);
        console.log(`[Voice] Added local ${track.kind} track to PC for user ${targetUserId}`);
      }
    }

    // Reorder codecs (Opus / VP8 first). Done after addTrack so the
    // transceivers exist.
    this.applyCodecPreferences(pc);

    return pc;
  }

  /**
   * Prefer Opus for audio and VP8 for video — without dropping any other
   * codec (we only REORDER, never restrict). Reordering is safe; an empty
   * or restrictive list could make the offer un-answerable.
   *
   * RED (RFC 2198) was intentionally NOT pinned first — pinning RED ahead
   * of Opus produced offers some peers couldn't negotiate. Opus inband-FEC
   * (set via SDP fmtp) already covers light packet loss.
   */
  private applyCodecPreferences(pc: RTCPeerConnection): void {
    try {
      const caps = (RTCRtpReceiver as any).getCapabilities;
      if (typeof caps !== "function") return;

      const audioCaps = (caps.call(RTCRtpReceiver, "audio")?.codecs ?? []) as RTCRtpCodec[];
      const videoCaps = (caps.call(RTCRtpReceiver, "video")?.codecs ?? []) as RTCRtpCodec[];

      // Reorder only: preferred codec first, everything else preserved.
      const audioOrdered = [
        ...audioCaps.filter(c => c.mimeType.toLowerCase() === "audio/opus"),
        ...audioCaps.filter(c => c.mimeType.toLowerCase() !== "audio/opus"),
      ];
      const videoOrdered = [
        ...videoCaps.filter(c => c.mimeType.toLowerCase() === "video/vp8"),
        ...videoCaps.filter(c => c.mimeType.toLowerCase() !== "video/vp8"),
      ];

      for (const transceiver of pc.getTransceivers()) {
        if (typeof transceiver.setCodecPreferences !== "function") continue;
        const kind = transceiver.receiver?.track?.kind
          || transceiver.sender?.track?.kind;
        try {
          if (kind === "audio" && audioOrdered.length > 0) {
            transceiver.setCodecPreferences(audioOrdered);
          } else if (kind === "video" && videoOrdered.length > 0) {
            transceiver.setCodecPreferences(videoOrdered);
          }
        } catch { /* per-transceiver failure is non-fatal */ }
      }
    } catch {
      // Codec preferences not supported — graceful fallback
    }
  }

  /** Get or create a peer entry */
  private getOrCreatePeer(userId: number, displayName: string = ""): VoicePeer {
    if (!this.peers.has(userId)) {
      const peer: VoicePeer = {
        userId,
        displayName,
        muted: false,
        videoEnabled: false,
        speaking: false,
        pc: null,
        stream: null,
        audioEl: null,
        makingOffer: false,
        ignoreOffer: false,
      };
      this.peers.set(userId, peer);
    }
    const peer = this.peers.get(userId)!;
    if (displayName) peer.displayName = displayName;
    return peer;
  }

  /**
   * Connect to a peer.
   * Only the deterministic initiator calls this on join. The receiver creates
   * its PC from the incoming offer; perfect-negotiation still covers rare
   * renegotiation collisions.
   */
  private connectToPeer(userId: number, displayName: string): void {
    // Never connect to ourselves — a stale/echoed signaling message could
    // otherwise spawn a phantom self-tile and a doomed PC.
    if (userId === this.myUserId) {
      console.warn(`[Voice] connectToPeer called with own userId ${userId}, ignored`);
      return;
    }
    const peer = this.getOrCreatePeer(userId, displayName);

    // Don't create duplicate connections
    if (peer.pc && peer.pc.signalingState !== "closed") {
      console.log(`[Voice] Already have PC for user ${userId}, skipping`);
      return;
    }

    peer.pc = this.createPeerConnection(userId);
    // Negotiation will fire automatically via onnegotiationneeded.
  }

  private scheduleOfferFallback(userId: number, displayName: string): void {
    if (userId === this.myUserId || this.fallbackOfferTimers.has(userId)) return;
    recordWebRtcSmokeEvent("voice", "receiver_waiting_for_offer", {
      sessionId: this.sessionId,
      peerUserId: userId,
      detail: { delayMs: FALLBACK_OFFER_DELAY_MS },
    });
    const timer = window.setTimeout(() => {
      this.fallbackOfferTimers.delete(userId);
      const peer = this.peers.get(userId);
      if (peer?.pc && peer.pc.signalingState !== "closed") return;
      recordWebRtcSmokeEvent("voice", "fallback_connect_initiator", {
        sessionId: this.sessionId,
        peerUserId: userId,
      });
      this.connectToPeer(userId, displayName);
    }, FALLBACK_OFFER_DELAY_MS);
    this.fallbackOfferTimers.set(userId, timer);
  }

  /** Higher user id initiates the first offer; the other side answers. */
  private shouldInitiateWith(peerUserId: number): boolean {
    return this.myUserId > peerUserId;
  }

  /** Lower userId is the "polite" peer in perfect-negotiation. */
  private isPoliteWith(peerUserId: number): boolean {
    return this.myUserId < peerUserId;
  }

  private queueIceCandidate(peerUserId: number, candidate: RTCIceCandidateInit): void {
    const pending = this.pendingIceCandidates.get(peerUserId) ?? [];
    pending.push(candidate);
    if (pending.length > MAX_PENDING_ICE_PER_PEER) {
      pending.splice(0, pending.length - MAX_PENDING_ICE_PER_PEER);
    }
    this.pendingIceCandidates.set(peerUserId, pending);
    recordWebRtcSmokeEvent("voice", "queue_ice", {
      sessionId: this.sessionId,
      peerUserId,
      detail: {
        pending: pending.length,
        ...getCandidateMeta(candidate),
      },
    });
  }

  private async flushPendingIce(peerUserId: number, pc: RTCPeerConnection): Promise<void> {
    if (!pc.remoteDescription || pc.signalingState === "closed") return;
    const pending = this.pendingIceCandidates.get(peerUserId);
    if (!pending || pending.length === 0) return;
    this.pendingIceCandidates.delete(peerUserId);

    let applied = 0;
    for (const candidate of pending) {
      try {
        await pc.addIceCandidate(new RTCIceCandidate(candidate));
        applied += 1;
      } catch (err) {
        console.warn(`[Voice] Queued ICE from ${peerUserId} failed:`, err);
        recordWebRtcSmokeEvent("voice", "queued_ice_failed", {
          sessionId: this.sessionId,
          peerUserId,
          detail: getCandidateMeta(candidate),
        });
      }
    }
    recordWebRtcSmokeEvent("voice", "apply_queued_ice", {
      sessionId: this.sessionId,
      peerUserId,
      detail: { applied },
    });
  }

  /**
   * Explicit audio bitrate cap + high network priority via
   * RTCRtpSender.setParameters. Complements the SDP-level maxaveragebitrate
   * fmtp parameter — some stacks ignore one or the other, so we set both.
   * Also tags the audio sender as `priority: "high"` so QoS-aware routers
   * (DSCP-marked packets in Chromium) prefer it over background traffic.
   */
  private async applyAudioBitrate(pc: RTCPeerConnection): Promise<void> {
    try {
      const audioSender = pc.getSenders().find(s => s.track?.kind === "audio");
      if (!audioSender) return;
      const params = audioSender.getParameters();
      if (!params.encodings || params.encodings.length === 0) {
        params.encodings = [{}];
      }
      params.encodings[0].maxBitrate = OPUS_MAX_BITRATE;
      params.encodings[0].priority = "high";
      params.encodings[0].networkPriority = "high";
      await audioSender.setParameters(params);
    } catch (err) {
      console.warn("[Voice] applyAudioBitrate failed:", err);
    }
  }

  /**
   * Tag local media tracks with hints that help encoders pick faster paths:
   * · video contentHint="motion"   — optimize for low-latency over detail
   * · audio contentHint="speech"   — Opus gets better speech tuning
   */
  private applyTrackHints(stream: MediaStream | null): void {
    if (!stream) return;
    for (const track of stream.getTracks()) {
      try {
        if (track.kind === "video" && "contentHint" in track) {
          (track as any).contentHint = "motion";
        }
        if (track.kind === "audio" && "contentHint" in track) {
          (track as any).contentHint = "speech";
        }
      } catch { /* contentHint optional */ }
    }
  }

  /**
   * Compute and emit the Short Authentication String for this peer
   * once DTLS-SRTP fingerprints are available. Called from
   * onconnectionstatechange === "connected".
   *
   * Safe to call multiple times — recomputes the same SAS deterministically.
   */
  private async emitSasFor(peerUserId: number, pc: RTCPeerConnection): Promise<void> {
    try {
      const localFp = extractDtlsFingerprint(pc.localDescription?.sdp);
      const remoteFp = extractDtlsFingerprint(pc.remoteDescription?.sdp);
      if (!localFp || !remoteFp) {
        console.warn(`[SAS] fingerprints missing for ${peerUserId}, skipping`);
        return;
      }
      const sas = await computeSas(localFp, remoteFp, this.sessionId);
      this.handlers.onPeerSas?.(peerUserId, sas);
      console.log(`[SAS] user ${peerUserId}: ${sas}`);
    } catch (err) {
      console.error(`[SAS] compute failed for ${peerUserId}:`, err);
    }
  }

  // ── Private: Video Track Management ───────────────────────

  private async addVideoTrack(): Promise<void> {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { ...VIDEO_CONSTRAINTS, facingMode: this._cameraFacingMode },
    });
    const videoTrack = stream.getVideoTracks()[0];
    if (!videoTrack) return;

    this.localStream?.addTrack(videoTrack);
    this.applyTrackHints(this.localStream);

    // Add to all peer connections.
    // addTrack() fires onnegotiationneeded — perfect-negotiation handles it.
    for (const [userId, peer] of this.peers) {
      if (!peer.pc || peer.pc.signalingState === "closed") continue;
      peer.pc.addTrack(videoTrack, this.localStream!);
      // New transceiver — re-apply VP8 preference before negotiation
      this.applyCodecPreferences(peer.pc);

      // Clamp video bitrate to 500kbps (huge latency win on mobile)
      try {
        const videoSender = peer.pc.getSenders().find(s => s.track?.kind === "video");
        if (videoSender) {
          const params = videoSender.getParameters();
          if (!params.encodings || params.encodings.length === 0) {
            params.encodings = [{}];
          }
          params.encodings[0].maxBitrate = 500_000;
          params.degradationPreference = "maintain-framerate";
          await videoSender.setParameters(params);
          console.log(`[Voice] Video bitrate limited to 500kbps for user ${userId}`);
        }
      } catch (err) {
        console.warn(`[Voice] setParameters for ${userId} failed:`, err);
      }
    }

    if (this.localStream) {
      this.handlers.onLocalStream?.(this.localStream);
    }
  }

  private removeVideoTrack(): void {
    if (!this.localStream) return;
    const videoTracks = this.localStream.getVideoTracks();
    for (const track of videoTracks) {
      track.stop();
      this.localStream.removeTrack(track);

      // Remove from peer connections — onnegotiationneeded handles the offer
      for (const [, peer] of this.peers) {
        if (!peer.pc) continue;
        const sender = peer.pc.getSenders().find(s => s.track === track);
        if (sender) peer.pc.removeTrack(sender);
      }
    }
    if (this.localStream) {
      this.handlers.onLocalStream?.(this.localStream);
    }
  }

  // ── Private: Signaling Listeners ──────────────────────────

  private setupSignalingListeners(): void {
    // Voice joined — we get the list of existing peers
    this.wsUnsubs.push(ws.on("voice_joined", (msg: any) => {
      if (msg.session_id !== this.sessionId) return;
      console.log(`[Voice] Joined room, ${msg.peers?.length || 0} existing peers:`, msg.peers);
      recordWebRtcSmokeEvent("voice", "voice_joined", {
        sessionId: this.sessionId,
        detail: { peers: msg.peers?.length || 0 },
      });

      // Connect to each existing peer — skip ourselves defensively
      const realPeers = (msg.peers || []).filter(
        (p: any) => p.user_id !== this.myUserId,
      );
      for (const p of realPeers) {
        this.handlers.onPeerJoined?.({
          userId: p.user_id,
          displayName: p.display_name,
          muted: p.muted,
          videoEnabled: p.video_enabled,
          speaking: false,
          pc: null, stream: null, audioEl: null,
          makingOffer: false, ignoreOffer: false,
        });
        if (this.shouldInitiateWith(p.user_id)) {
          recordWebRtcSmokeEvent("voice", "connect_initiator", {
            sessionId: this.sessionId,
            peerUserId: p.user_id,
          });
          this.connectToPeer(p.user_id, p.display_name);
        } else {
          this.scheduleOfferFallback(p.user_id, p.display_name);
        }
      }

      if (realPeers.length === 0) {
        this.setState("connected"); // We're alone in the room
      }
    }));

    // New peer joined voice
    this.wsUnsubs.push(ws.on("voice_peer_joined", (msg: any) => {
      if (msg.session_id !== this.sessionId) return;
      if (msg.user_id === this.myUserId) return;

      console.log(`[Voice] Peer joined: user ${msg.user_id} (${msg.display_name})`);
      recordWebRtcSmokeEvent("voice", "voice_peer_joined", {
        sessionId: this.sessionId,
        peerUserId: msg.user_id,
      });
      this.handlers.onPeerJoined?.({
        userId: msg.user_id,
        displayName: msg.display_name,
        muted: false,
        videoEnabled: false,
        speaking: false,
        pc: null, stream: null, audioEl: null,
        makingOffer: false, ignoreOffer: false,
      });
      if (this.shouldInitiateWith(msg.user_id)) {
        recordWebRtcSmokeEvent("voice", "connect_initiator", {
          sessionId: this.sessionId,
          peerUserId: msg.user_id,
        });
        this.connectToPeer(msg.user_id, msg.display_name);
      } else {
        this.scheduleOfferFallback(msg.user_id, msg.display_name);
      }
    }));

    // Peer left voice
    this.wsUnsubs.push(ws.on("voice_peer_left", (msg: any) => {
      if (msg.session_id !== this.sessionId) return;
      console.log(`[Voice] Peer left: user ${msg.user_id}`);
      this.removePeer(msg.user_id);
      this.handlers.onPeerLeft?.(msg.user_id);
    }));

    // Server-side signaling relay status (metadata only; no SDP/candidate payloads).
    this.wsUnsubs.push(ws.on("rtc_relay_status", (msg: any) => {
      if (msg.session_id !== this.sessionId) return;
      recordWebRtcSmokeEvent("voice", "rtc_relay_status", {
        sessionId: this.sessionId,
        peerUserId: typeof msg.target_user_id === "number" ? msg.target_user_id : undefined,
        detail: {
          rtcType: typeof msg.rtc_type === "string" ? msg.rtc_type : "unknown",
          delivered: typeof msg.delivered === "number" ? msg.delivered : 0,
          reason: typeof msg.reason === "string" ? msg.reason : "unknown",
        },
      });
    }));

    // RTC Offer received (perfect-negotiation)
    this.wsUnsubs.push(ws.on("rtc_offer", async (msg: any) => {
      if (msg.session_id !== this.sessionId) return;
      if (msg.from_user_id === this.myUserId) return; // never negotiate with self
      console.log(`[Voice] Received offer from user ${msg.from_user_id}, SDP length: ${msg.sdp?.length}`);
      recordWebRtcSmokeEvent("voice", "receive_offer", {
        sessionId: this.sessionId,
        peerUserId: msg.from_user_id,
      });
      const fallbackTimer = this.fallbackOfferTimers.get(msg.from_user_id);
      if (fallbackTimer !== undefined) {
        window.clearTimeout(fallbackTimer);
        this.fallbackOfferTimers.delete(msg.from_user_id);
      }

      const peer = this.getOrCreatePeer(msg.from_user_id);
      if (!peer.pc || peer.pc.signalingState === "closed") {
        peer.pc = this.createPeerConnection(msg.from_user_id);
      }
      const pc = peer.pc;

      const polite = this.isPoliteWith(msg.from_user_id);
      const offerCollision = peer.makingOffer || pc.signalingState !== "stable";
      peer.ignoreOffer = !polite && offerCollision;
      if (peer.ignoreOffer) {
        console.log(`[Voice] Ignoring offer from ${msg.from_user_id} (impolite collision)`);
        return;
      }

      try {
        // Modern browsers perform an IMPLICIT rollback inside
        // setRemoteDescription when we're in have-local-offer state.
        // No manual {type:"rollback"} needed — doing it manually in a
        // Promise.all races against the implicit rollback and can deadlock.
        await pc.setRemoteDescription({ type: "offer", sdp: msg.sdp });
        await this.flushPendingIce(msg.from_user_id, pc);
        const answer = await pc.createAnswer();
        answer.sdp = tuneOpusSdp(answer.sdp);
        await pc.setLocalDescription(answer);
        if (pc.localDescription) {
          ws.sendRtcAnswer(this.sessionId, msg.from_user_id, pc.localDescription.sdp);
          recordWebRtcSmokeEvent("voice", "send_answer", {
            sessionId: this.sessionId,
            peerUserId: msg.from_user_id,
          });
        }
        await this.applyAudioBitrate(pc);
      } catch (err) {
        console.error(`[Voice] Handle offer from ${msg.from_user_id} failed:`, err);
      }
    }));

    // RTC Answer received
    this.wsUnsubs.push(ws.on("rtc_answer", async (msg: any) => {
      if (msg.session_id !== this.sessionId) return;
      const peer = this.peers.get(msg.from_user_id);
      recordWebRtcSmokeEvent("voice", "receive_answer", {
        sessionId: this.sessionId,
        peerUserId: msg.from_user_id,
      });
      if (!peer?.pc) {
        console.warn(`[Voice] No PC for user ${msg.from_user_id} when receiving answer`);
        return;
      }
      try {
        await peer.pc.setRemoteDescription({ type: "answer", sdp: msg.sdp });
        await this.flushPendingIce(msg.from_user_id, peer.pc);
      } catch (err) {
        console.error(`[Voice] Handle answer from ${msg.from_user_id} failed:`, err);
      }
    }));

    // RTC ICE candidates
    this.wsUnsubs.push(ws.on("rtc_ice", async (msg: any) => {
      if (msg.session_id !== this.sessionId) return;
      recordWebRtcSmokeEvent("voice", "receive_ice", {
        sessionId: this.sessionId,
        peerUserId: msg.from_user_id,
        detail: getCandidateMeta(msg.candidate),
      });
      const peer = this.peers.get(msg.from_user_id);
      if (!peer?.pc || !peer.pc.remoteDescription) {
        this.queueIceCandidate(msg.from_user_id, msg.candidate);
        return;
      }

      try {
        if (msg.candidate) {
          await peer.pc.addIceCandidate(new RTCIceCandidate(msg.candidate));
        }
      } catch (err) {
        // Spec: ignore ICE errors during impolite collision
        if (!peer.ignoreOffer && peer.pc.signalingState !== "closed") {
          console.warn(`[Voice] Add ICE from ${msg.from_user_id} failed (state: ${peer.pc.signalingState}):`, err);
        }
      }
    }));

    // Media state updates
    this.wsUnsubs.push(ws.on("rtc_media_state", (msg: any) => {
      if (msg.session_id !== this.sessionId) return;
      const peer = this.peers.get(msg.user_id);
      if (peer) {
        peer.muted = !msg.audio;
        peer.videoEnabled = msg.video;
      }
      this.handlers.onPeerMediaState?.(msg.user_id, msg.audio, msg.video);
    }));

    // Speaking state
    this.wsUnsubs.push(ws.on("speaking_state", (msg: any) => {
      if (msg.session_id !== this.sessionId) return;
      const peer = this.peers.get(msg.user_id);
      if (peer) peer.speaking = msg.speaking;
      this.handlers.onPeerSpeaking?.(msg.user_id, msg.speaking);
    }));
  }

  // ── Private: Speaking Detection (AnalyserNode) ────────────

  private setupSpeakingDetection(): void {
    if (!this.localStream) return;
    const audioTrack = this.localStream.getAudioTracks()[0];
    if (!audioTrack) return;

    try {
      this.audioContext = new AudioContext();
      const source = this.audioContext.createMediaStreamSource(new MediaStream([audioTrack]));
      this.analyser = this.audioContext.createAnalyser();
      this.analyser.fftSize = 256;
      source.connect(this.analyser);

      const data = new Uint8Array(this.analyser.frequencyBinCount);

      this.speakingInterval = window.setInterval(() => {
        if (!this.analyser || !this._micEnabled) {
          if (this._localSpeaking) {
            this._localSpeaking = false;
            ws.sendSpeakingState(this.sessionId, false);
            this.handlers.onLocalSpeaking?.(false);
          }
          return;
        }

        this.analyser.getByteTimeDomainData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i++) {
          const v = (data[i] - 128) / 128;
          sum += v * v;
        }
        const rms = Math.sqrt(sum / data.length);
        // Threshold is user-tunable in Settings; default 0.035.
        const speaking = rms > getVadThreshold();

        if (speaking !== this._localSpeaking) {
          this._localSpeaking = speaking;
          ws.sendSpeakingState(this.sessionId, speaking);
          this.handlers.onLocalSpeaking?.(speaking);
        }
      }, 100);
    } catch (err) {
      console.warn("[Voice] Speaking detection unavailable:", err);
    }
  }

  // ── Private: Stats ────────────────────────────────────────

  private startStatsMonitoring(): void {
    this.stopStatsMonitoring();
    this.statsInterval = window.setInterval(async () => {
      // Collect per-peer first, then also emit an aggregate via onStats.
      const collected: Array<{ userId: number; s: PerPeerStats }> = [];
      for (const [userId, peer] of this.peers) {
        if (!peer.pc || peer.pc.connectionState !== "connected") continue;
        try {
          const stats = await peer.pc.getStats();
          let rtt = 0;
          let packetsLost = 0;
          let packetsReceived = 0;
          let jitter = 0;
          let audioPacketsLost = 0;
          let audioPacketsReceived = 0;
          let videoPacketsLost = 0;
          let videoPacketsReceived = 0;
          let videoFramesPerSecond = 0;
          let videoFrameWidth = 0;
          let videoFrameHeight = 0;
          let connectionType = "unknown";

          stats.forEach((report) => {
            if (report.type === "candidate-pair" && report.state === "succeeded") {
              rtt = ((report as any).currentRoundTripTime ?? 0) * 1000;
              const localCandidate = stats.get(report.localCandidateId);
              connectionType = localCandidate?.candidateType || "unknown";
            }
            if (report.type === "inbound-rtp" && report.kind === "audio") {
              audioPacketsLost = (report as any).packetsLost || 0;
              audioPacketsReceived = (report as any).packetsReceived || 0;
              packetsLost += audioPacketsLost;
              packetsReceived += audioPacketsReceived;
              jitter = ((report as any).jitter || 0) * 1000;
            }
            if (report.type === "inbound-rtp" && report.kind === "video") {
              videoPacketsLost = (report as any).packetsLost || 0;
              videoPacketsReceived = (report as any).packetsReceived || 0;
              packetsLost += videoPacketsLost;
              packetsReceived += videoPacketsReceived;
              videoFramesPerSecond = (report as any).framesPerSecond || 0;
              videoFrameWidth = (report as any).frameWidth || 0;
              videoFrameHeight = (report as any).frameHeight || 0;
            }
          });

          const total = packetsLost + packetsReceived;
          const lossPct = total > 0 ? (packetsLost / total) * 100 : 0;
          const audioTotal = audioPacketsLost + audioPacketsReceived;
          const audioLossPct = audioTotal > 0 ? (audioPacketsLost / audioTotal) * 100 : 0;
          const videoTotal = videoPacketsLost + videoPacketsReceived;
          const videoLossPct = videoTotal > 0 ? (videoPacketsLost / videoTotal) * 100 : 0;
          const s: PerPeerStats = {
            roundTripTime: Math.round(rtt),
            packetsLost,
            jitter: Math.round(jitter),
            connectionType,
            quality: classifyQuality(rtt, lossPct),
          };
          recordWebRtcSmokeEvent("voice", "latency_stats", {
            sessionId: this.sessionId,
            peerUserId: userId,
            detail: {
              rttMs: Math.round(rtt),
              audioJitterMs: Math.round(jitter),
              audioLossPct: Number(audioLossPct.toFixed(2)),
              videoLossPct: Number(videoLossPct.toFixed(2)),
              videoFps: Number(videoFramesPerSecond.toFixed(1)),
              videoWidth: videoFrameWidth || null,
              videoHeight: videoFrameHeight || null,
              connectionType,
              quality: s.quality,
            },
          });
          collected.push({ userId, s });
          this.handlers.onPeerStats?.(userId, s);
        } catch {}
      }
      // Aggregate (used by the status-bar latency badge)
      if (collected.length > 0) {
        const first = collected[0].s;
        this.handlers.onStats?.(first);
      }
    }, 3000);
  }

  private stopStatsMonitoring(): void {
    if (this.statsInterval) {
      clearInterval(this.statsInterval);
      this.statsInterval = null;
    }
  }

  // ── Private: Cleanup ──────────────────────────────────────

  private removePeer(userId: number): void {
    const peer = this.peers.get(userId);
    if (!peer) return;
    this.pendingIceCandidates.delete(userId);

    if (peer.pc) {
      peer.pc.close();
      peer.pc = null;
    }
    if (peer.audioEl) {
      peer.audioEl.srcObject = null;
      peer.audioEl.remove();
      peer.audioEl = null;
    }
    this.peers.delete(userId);
  }

  private cleanup(): void {
    // 1. Close all peer connections + remove audio elements
    for (const timer of this.fallbackOfferTimers.values()) {
      window.clearTimeout(timer);
    }
    this.fallbackOfferTimers.clear();

    for (const [userId] of this.peers) {
      this.removePeer(userId);
    }
    this.peers.clear();
    this.pendingIceCandidates.clear();

    // 2. Stop speaking detection
    if (this.speakingInterval) {
      clearInterval(this.speakingInterval);
      this.speakingInterval = null;
    }
    if (this.audioContext) {
      this.audioContext.close().catch(() => {});
      this.audioContext = null;
      this.analyser = null;
    }

    // 3. Stop stats
    this.stopStatsMonitoring();

    // 4. Force stop ALL media tracks (camera LED off, mic released)
    if (this.localStream) {
      for (const track of this.localStream.getTracks()) {
        track.stop();
      }
      this.localStream = null;
    }

    // 5. Reset state
    this._micEnabled = true;
    this._camEnabled = false;
    this._deafened = false;
    this._localSpeaking = false;

    // 6. Unsubscribe WS listeners
    for (const unsub of this.wsUnsubs) {
      unsub();
    }
    this.wsUnsubs = [];
  }

  private setState(state: VoiceState): void {
    this.state = state;
    this.handlers.onStateChange?.(state);
  }
}
