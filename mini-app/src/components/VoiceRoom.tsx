import { useState, useEffect, useRef, useCallback } from "react";
import { VoiceRoomManager, type VoiceState, type VoiceStats } from "../webrtc";
import { DiscordLayout } from "./voice-layouts/DiscordLayout";
import { ZoomLayout } from "./voice-layouts/ZoomLayout";
import { TelegramLayout } from "./voice-layouts/TelegramLayout";
import { LayoutSwitcher, getStoredLayout } from "./voice-layouts/LayoutSwitcher";
import type { PeerDisplay, LayoutId } from "./voice-layouts/types";
import { SasBanner } from "./SasBanner";
import { SpotlightOverlay, type SpotlightFocus } from "./SpotlightOverlay";
import {
  IconMic, IconMicOff, IconCamera, IconCameraOff, IconFlipCamera,
  IconVolume, IconVolumeOff, IconPhoneOff, IconCopy, IconWarning, IconChat,
} from "./icons";
import { useT } from "../i18n";
import { getPushToTalk } from "../settings";
import { createWebRtcSmokeReport } from "../webrtcDiagnostics";

interface Props {
  sessionId: string;
  myUserId: number;
  onLeave: () => void;
  onOpenChat?: () => void;
}

export function VoiceRoom({ sessionId, myUserId, onLeave, onOpenChat }: Props) {
  const [voiceState, setVoiceState] = useState<VoiceState>("idle");
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(false);
  const [deafened, setDeafened] = useState(false);
  const [peers, setPeers] = useState<Map<number, PeerDisplay>>(new Map());
  const [stats, setStats] = useState<VoiceStats | null>(null);
  const [localSpeaking, setLocalSpeaking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [layoutId, setLayoutId] = useState<LayoutId>(() => getStoredLayout());
  const [peerSas, setPeerSas] = useState<Map<number, string>>(new Map());
  const [verifiedSas, setVerifiedSas] = useState<Set<number>>(new Set());
  const [spotlight, setSpotlight] = useState<SpotlightFocus | null>(null);
  const [diagnosticStatus, setDiagnosticStatus] = useState<string | null>(null);
  const [diagnosticPayload, setDiagnosticPayload] = useState<string | null>(null);
  const t = useT();
  // localStream lives in state — not ref — so any change re-renders layouts
  // and the video element receives a fresh srcObject. Using a ref here was
  // the root cause of the "video flickers / sometimes doesn't appear" bug.
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);

  const localVideoRef = useRef<HTMLVideoElement | null>(null);
  const managerRef = useRef<VoiceRoomManager | null>(null);
  const peerVideoRefs = useRef<Map<number, HTMLVideoElement>>(new Map());

  // ── Initialize voice room ─────────────────────────────────
  useEffect(() => {
    const manager = new VoiceRoomManager(sessionId, myUserId, {
      onStateChange: (state) => setVoiceState(state),
      onLocalStream: (stream) => {
        setLocalStream(stream);
        // Eager attach so the very first render with stream available also has
        // a populated srcObject (helps when the element was mounted earlier).
        if (localVideoRef.current && localVideoRef.current.srcObject !== stream) {
          localVideoRef.current.srcObject = stream;
        }
      },
      onLocalSpeaking: (speaking) => setLocalSpeaking(speaking),
      onPeerJoined: (peer) => {
        setPeers(prev => {
          const next = new Map(prev);
          next.set(peer.userId, {
            userId: peer.userId,
            displayName: peer.displayName,
            muted: peer.muted,
            videoEnabled: peer.videoEnabled,
            speaking: false,
            stream: null,
          });
          return next;
        });
      },
      onPeerLeft: (userId) => {
        setPeers(prev => {
          const next = new Map(prev);
          next.delete(userId);
          return next;
        });
        peerVideoRefs.current.delete(userId);
      },
      onPeerStream: (userId, stream) => {
        setPeers(prev => {
          const next = new Map(prev);
          const p = next.get(userId);
          if (p) next.set(userId, { ...p, stream });
          return next;
        });
        const videoEl = peerVideoRefs.current.get(userId);
        if (videoEl) videoEl.srcObject = stream;
      },
      onPeerSpeaking: (userId, speaking) => {
        setPeers(prev => {
          const next = new Map(prev);
          const p = next.get(userId);
          if (p) next.set(userId, { ...p, speaking });
          return next;
        });
      },
      onPeerMediaState: (userId, audio, video) => {
        setPeers(prev => {
          const next = new Map(prev);
          const p = next.get(userId);
          if (p) next.set(userId, { ...p, muted: !audio, videoEnabled: video });
          return next;
        });
      },
      onStats: (s) => setStats(s),
      onPeerStats: (userId, s) => {
        setPeers(prev => {
          const next = new Map(prev);
          const p = next.get(userId);
          if (p) next.set(userId, { ...p, quality: s.quality, rtt: s.roundTripTime });
          return next;
        });
      },
      onError: (err) => setError(err),
      onPeerSas: (userId, sas) => {
        setPeerSas(prev => {
          const next = new Map(prev);
          next.set(userId, sas);
          return next;
        });
      },
    });

    managerRef.current = manager;
    manager.joinRoom();

    return () => {
      manager.leaveRoom();
      setLocalStream(null);
    };
  }, [sessionId, myUserId]);

  // ── Controls ──────────────────────────────────────────────
  const handleMic = useCallback(() => {
    const enabled = managerRef.current?.toggleMic();
    if (enabled !== undefined) setMicOn(enabled);
  }, []);

  const handleCam = useCallback(async () => {
    try {
      setError(null);
      const enabled = await managerRef.current?.toggleCamera();
      if (enabled !== undefined) setCamOn(enabled);
    } catch {
      setCamOn(false);
      setError(t("voice.camera_permission_error"));
    }
  }, [t]);

  const handleFlip = useCallback(async () => {
    await managerRef.current?.flipCamera();
  }, []);

  const handleDeafen = useCallback(() => {
    const deaf = managerRef.current?.toggleDeafen();
    if (deaf !== undefined) setDeafened(deaf);
  }, []);

  const handleLeave = useCallback(() => {
    managerRef.current?.leaveRoom();
    onLeave();
  }, [onLeave]);

  const handleCopyDiagnostics = useCallback(async () => {
    const report = createWebRtcSmokeReport();
    const text = JSON.stringify(report, null, 2);
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.setAttribute("readonly", "true");
        textarea.style.position = "fixed";
        textarea.style.left = "-9999px";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        textarea.remove();
      }
      setDiagnosticStatus(
        report.summary.verdict === "ready"
          ? "DIAGNOSTICS COPIED: CALL PATH READY"
          : `DIAGNOSTICS COPIED: MISSING ${report.summary.missing.join(", ") || "EVENTS"}`,
      );
      setDiagnosticPayload(null);
    } catch {
      setDiagnosticStatus("COPY FAILED: SELECT THE REPORT BELOW");
      setDiagnosticPayload(text);
    }
  }, []);

  // ── Ref helpers shared with layouts ───────────────────────
  // setLocalVideoEl / setPeerVideoEl are STABLE callbacks: they only register
  // the DOM node. The actual `srcObject` attachment is performed by the
  // useEffect blocks below, which re-run whenever the relevant stream
  // changes — so streams that arrive AFTER the element mounts (the bug case)
  // are still picked up reliably.
  const setLocalVideoEl = useCallback((el: HTMLVideoElement | null) => {
    localVideoRef.current = el;
    if (el && localStream && el.srcObject !== localStream) {
      el.srcObject = localStream;
    }
  }, [localStream]);

  const setPeerVideoEl = useCallback((userId: number, el: HTMLVideoElement | null) => {
    if (!el) {
      peerVideoRefs.current.delete(userId);
      return;
    }
    peerVideoRefs.current.set(userId, el);
    const p = peers.get(userId);
    if (p?.stream && el.srcObject !== p.stream) el.srcObject = p.stream;
  }, [peers]);

  // Effect: keep the local <video>.srcObject in sync with the current stream
  useEffect(() => {
    const el = localVideoRef.current;
    if (el && localStream && el.srcObject !== localStream) {
      el.srcObject = localStream;
    }
    if (el && !localStream) {
      el.srcObject = null;
    }
  }, [localStream]);

  // Effect: keep each peer <video>.srcObject in sync with its current stream
  useEffect(() => {
    for (const [userId, p] of peers) {
      const el = peerVideoRefs.current.get(userId);
      if (el && p.stream && el.srcObject !== p.stream) {
        el.srcObject = p.stream;
      }
    }
  }, [peers]);

  // ── Render ────────────────────────────────────────────────
  const peerArray = Array.from(peers.values());
  const totalParticipants = peerArray.length + 1;

  const handleSpotlight = useCallback((target: "local" | number) => {
    setSpotlight(target === "local" ? "local" : { peerId: target });
  }, []);

  // ── Push-to-talk: spacebar holds the mic open while pressed.
  // Auto-mute on release. Only active when PTT is enabled in Settings.
  useEffect(() => {
    const ptt = getPushToTalk();
    if (!ptt) return;
    const isTypingTarget = (t: EventTarget | null) =>
      !!t && (t as HTMLElement).tagName?.match(/^(INPUT|TEXTAREA|SELECT)$/);
    const onDown = (e: KeyboardEvent) => {
      if (e.code !== "Space" || e.repeat) return;
      if (isTypingTarget(e.target)) return;
      e.preventDefault();
      if (!micOn) {
        const enabled = managerRef.current?.toggleMic();
        if (enabled !== undefined) setMicOn(enabled);
      }
    };
    const onUp = (e: KeyboardEvent) => {
      if (e.code !== "Space") return;
      if (isTypingTarget(e.target)) return;
      e.preventDefault();
      if (micOn) {
        const enabled = managerRef.current?.toggleMic();
        if (enabled !== undefined) setMicOn(enabled);
      }
    };
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
    };
  }, [micOn]);

  const layoutProps = {
    local: {
      micOn,
      camOn,
      speaking: localSpeaking,
      stream: localStream,
    },
    peers: peerArray,
    setLocalVideoEl,
    setPeerVideoEl,
    onSpotlight: handleSpotlight,
  };

  const connectedPeerCount = peerArray.filter((p) => {
    const hasRemoteAudio = p.stream?.getAudioTracks().some((track) => track.readyState === "live");
    const hasRemoteVideo = p.stream?.getVideoTracks().some((track) => track.readyState === "live");
    return hasRemoteAudio || hasRemoteVideo || typeof p.rtt === "number";
  }).length;

  const callNotice = (() => {
    if (voiceState === "failed") {
      return { tone: "danger", text: error || t("voice.notice.failed") };
    }
    if (error) {
      return { tone: "danger", text: error };
    }
    if (voiceState === "reconnecting") {
      return { tone: "warning", text: t("voice.notice.reconnecting") };
    }
    if (voiceState === "joining") {
      return { tone: "muted", text: t("voice.notice.joining") };
    }
    if (peerArray.length === 0) {
      return { tone: "muted", text: t("voice.notice.waiting_peer") };
    }
    if (connectedPeerCount === 0) {
      return { tone: "warning", text: t("voice.notice.establishing_media") };
    }
    const waitingVideo = peerArray.some((p) =>
      p.videoEnabled && !p.stream?.getVideoTracks().some((track) => track.readyState === "live")
    );
    if (waitingVideo) {
      return { tone: "warning", text: t("voice.notice.waiting_video") };
    }
    if (stats && (stats.roundTripTime >= 300 || stats.packetsLost > 0 || stats.jitter >= 80)) {
      return {
        tone: "warning",
        text: t("voice.notice.poor_network", { rtt: stats.roundTripTime }),
      };
    }
    return { tone: "ok", text: t("voice.notice.ready") };
  })();

  return (
    <div className="voice-room">
      {/* Status bar */}
      <div className="voice-status-bar">
        <span className="voice-status-dot" data-state={voiceState} />
        <span className="voice-status-text">
          {voiceState === "connected"
            ? t("voice.connected", { n: totalParticipants })
            : voiceState === "joining"
            ? t("voice.connecting")
            : voiceState === "failed"
            ? t("voice.failed")
            : t("voice.idle")
          }
        </span>
        {stats && voiceState === "connected" && (
          <span className="voice-stats">
            {stats.roundTripTime}MS
            {stats.connectionType === "relay" && " RELAY"}
          </span>
        )}
        <div className="voice-status-spacer" />
        <LayoutSwitcher value={layoutId} onChange={setLayoutId} />
      </div>

      <div className={`voice-call-notice ${callNotice.tone}`}>
        {callNotice.tone !== "ok" && <IconWarning size={12} />}
        <span>{callNotice.text}</span>
      </div>

      {/* SAS verification banner */}
      <SasBanner
        peers={peerArray
          .filter(p => peerSas.has(p.userId))
          .map(p => ({
            userId: p.userId,
            displayName: p.displayName,
            sas: peerSas.get(p.userId)!,
            verified: verifiedSas.has(p.userId),
          }))}
        onMarkVerified={(uid) =>
          setVerifiedSas(prev => {
            const next = new Set(prev);
            next.add(uid);
            return next;
          })
        }
      />

      {/* Layout */}
      {layoutId === "discord" && <DiscordLayout {...layoutProps} />}
      {layoutId === "zoom" && <ZoomLayout {...layoutProps} />}
      {layoutId === "telegram" && <TelegramLayout {...layoutProps} />}

      {/* Spotlight overlay — opened by tapping any tile */}
      {spotlight && (
        <SpotlightOverlay
          focus={spotlight}
          local={{
            micOn,
            camOn,
            speaking: localSpeaking,
            stream: localStream,
          }}
          peers={peerArray}
          onClose={() => setSpotlight(null)}
          onSwap={(next) => setSpotlight(next)}
        />
      )}

      {/* Control bar — media controls grouped left, leave separated right */}
      <div className="voice-controls">
        <div className="voice-ctrl-group">
          <button
            className={`voice-ctrl-btn${!micOn ? " off" : ""}`}
            onClick={handleMic}
            title={micOn ? t("voice.mute") : t("voice.unmute")}
            aria-label={micOn ? t("voice.mute") : t("voice.unmute")}
            aria-pressed={!micOn}
            data-tip={micOn ? t("voice.mute") : t("voice.unmute")}
          >
            {micOn ? <IconMic size={22} /> : <IconMicOff size={22} />}
          </button>

          <button
            className={`voice-ctrl-btn${!camOn ? " off" : ""}`}
            onClick={handleCam}
            title={camOn ? t("voice.camera_off") : t("voice.camera_on")}
            aria-label={camOn ? t("voice.camera_off") : t("voice.camera_on")}
            aria-pressed={!camOn}
            data-tip={camOn ? t("voice.camera_off") : t("voice.camera_on")}
          >
            {camOn ? <IconCamera size={22} /> : <IconCameraOff size={22} />}
          </button>

          {camOn && (
            <button
              className="voice-ctrl-btn"
              onClick={handleFlip}
              title={t("voice.flip")}
              aria-label={t("voice.flip")}
              data-tip={t("voice.flip")}
            >
              <IconFlipCamera size={22} />
            </button>
          )}

          <button
            className={`voice-ctrl-btn${deafened ? " off" : ""}`}
            onClick={handleDeafen}
            title={deafened ? t("voice.undeafen") : t("voice.deafen")}
            aria-label={deafened ? t("voice.undeafen") : t("voice.deafen")}
            aria-pressed={deafened}
            data-tip={deafened ? t("voice.undeafen") : t("voice.deafen")}
          >
            {deafened ? <IconVolumeOff size={22} /> : <IconVolume size={22} />}
          </button>

          <button
            className="voice-ctrl-btn"
            onClick={handleCopyDiagnostics}
            title="COPY CALL DIAGNOSTICS"
            aria-label="COPY CALL DIAGNOSTICS"
            data-tip="COPY CALL DIAGNOSTICS"
          >
            <IconCopy size={22} />
          </button>

          {onOpenChat && (
            <button
              className="voice-ctrl-btn"
              onClick={onOpenChat}
              title={t("session.open_call_chat")}
              aria-label={t("session.open_call_chat")}
              data-tip={t("session.open_call_chat")}
            >
              <IconChat size={22} />
            </button>
          )}
        </div>

        <button
          className="voice-ctrl-btn voice-ctrl-leave"
          onClick={handleLeave}
          title={t("voice.leave")}
          aria-label={t("voice.leave")}
          data-tip={t("voice.leave")}
        >
          <IconPhoneOff size={22} />
        </button>
      </div>

      {diagnosticStatus && (
        <div className="voice-diagnostics-status">{diagnosticStatus}</div>
      )}
      {diagnosticPayload && (
        <textarea
          className="voice-diagnostics-payload"
          value={diagnosticPayload}
          readOnly
          onFocus={(event) => event.currentTarget.select()}
          aria-label="CALL DIAGNOSTICS REPORT"
        />
      )}
    </div>
  );
}
