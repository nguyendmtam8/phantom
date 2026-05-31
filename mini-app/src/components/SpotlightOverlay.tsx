// ============================================================
// SpotlightOverlay — focus one peer (or self) to fullscreen with the
// other party in a small draggable Picture-in-Picture corner window.
//
// User flow:
//   · Tap any tile / circle  →  that participant becomes spotlight
//   · Tap the PiP            →  swap (PiP becomes spotlight, spotlight becomes PiP)
//   · Tap the dark backdrop  →  close spotlight, back to grid
//   · Drag the PiP           →  reposition to any of 4 corners
// ============================================================

import { useCallback, useEffect, useRef, useState } from "react";
import { IconClose, IconUser, IconShrink } from "./icons";
import { useT } from "../i18n";

export type SpotlightFocus = "local" | { peerId: number };

export interface SpotlightPeer {
  userId: number;
  displayName: string;
  videoEnabled: boolean;
  muted: boolean;
  speaking: boolean;
  stream: MediaStream | null;
}

export interface SpotlightLocal {
  micOn: boolean;
  camOn: boolean;
  speaking: boolean;
  stream: MediaStream | null;
}

interface Props {
  focus: SpotlightFocus;
  local: SpotlightLocal;
  peers: SpotlightPeer[];
  onClose: () => void;
  onSwap: (next: SpotlightFocus) => void;
}

type Corner = "tl" | "tr" | "bl" | "br";

export function SpotlightOverlay({ focus, local, peers, onClose, onSwap }: Props) {
  const t = useT();
  const [pipCorner, setPipCorner] = useState<Corner>("br");
  const mainVideoRef = useRef<HTMLVideoElement>(null);
  const pipVideoRef = useRef<HTMLVideoElement>(null);

  // Resolve which participant is main vs PiP
  const focusPeer = typeof focus === "object" ? peers.find(p => p.userId === focus.peerId) : null;
  const isLocalMain = focus === "local";
  const mainStream = isLocalMain ? local.stream : focusPeer?.stream ?? null;
  const mainHasVideo = isLocalMain ? local.camOn : !!(focusPeer?.videoEnabled && focusPeer.stream);
  const mainLabel = isLocalMain ? t("common.you") : focusPeer?.displayName ?? "";
  const mainMuted = isLocalMain ? !local.micOn : focusPeer?.muted ?? false;
  const mainSpeaking = isLocalMain ? local.speaking : focusPeer?.speaking ?? false;

  // PiP is the OTHER party — local when peer is main, first peer when local is main
  const pipPeer = isLocalMain ? peers[0] : null;
  const pipStream = isLocalMain ? pipPeer?.stream ?? null : local.stream;
  const pipHasVideo = isLocalMain
    ? !!(pipPeer?.videoEnabled && pipPeer.stream)
    : local.camOn;
  const pipLabel = isLocalMain ? pipPeer?.displayName ?? "—" : t("common.you");

  // Attach streams to videos whenever they change
  useEffect(() => {
    const el = mainVideoRef.current;
    if (el && mainStream && el.srcObject !== mainStream) el.srcObject = mainStream;
    if (el && !mainStream) el.srcObject = null;
  }, [mainStream]);
  useEffect(() => {
    const el = pipVideoRef.current;
    if (el && pipStream && el.srcObject !== pipStream) el.srcObject = pipStream;
    if (el && !pipStream) el.srcObject = null;
  }, [pipStream]);

  // Esc to close
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const handleSwap = useCallback(() => {
    if (isLocalMain && pipPeer) {
      onSwap({ peerId: pipPeer.userId });
    } else if (!isLocalMain) {
      onSwap("local");
    }
  }, [isLocalMain, pipPeer, onSwap]);

  // ── PiP drag-to-corner ──────────────────────────────────
  const dragState = useRef<{ x: number; y: number; moved: boolean } | null>(null);

  const onPipPointerDown = (e: React.PointerEvent) => {
    (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
    dragState.current = { x: e.clientX, y: e.clientY, moved: false };
  };
  const onPipPointerMove = (e: React.PointerEvent) => {
    if (!dragState.current) return;
    const dx = e.clientX - dragState.current.x;
    const dy = e.clientY - dragState.current.y;
    if (Math.abs(dx) > 6 || Math.abs(dy) > 6) {
      dragState.current.moved = true;
    }
  };
  const onPipPointerUp = (e: React.PointerEvent) => {
    if (!dragState.current) return;
    const moved = dragState.current.moved;
    dragState.current = null;
    if (!moved) {
      // tap → swap
      handleSwap();
      return;
    }
    // Snap to nearest corner based on release coords
    const w = window.innerWidth;
    const h = window.innerHeight;
    const left = e.clientX < w / 2;
    const top = e.clientY < h / 2;
    setPipCorner(top ? (left ? "tl" : "tr") : (left ? "bl" : "br"));
  };

  return (
    <div className="spotlight-overlay" role="dialog" aria-modal="true">
      <div className="spotlight-backdrop" onClick={onClose} />

      <div className={`spotlight-main${mainSpeaking ? " speaking" : ""}`}>
        {mainHasVideo ? (
          <video
            ref={mainVideoRef}
            autoPlay
            playsInline
            muted={isLocalMain}
            disablePictureInPicture
            className="spotlight-main-video"
            style={isLocalMain ? { transform: "scaleX(-1)" } : undefined}
          />
        ) : (
          <div className="spotlight-main-avatar">
            <IconUser size={120} strokeWidth={1} />
          </div>
        )}

        <div className="spotlight-main-meta">
          <span className="spotlight-main-name">{mainLabel.toUpperCase()}</span>
          {mainMuted && <span className="spotlight-main-badge">{t("voice.label.muted")}</span>}
        </div>

        <button
          type="button"
          className="spotlight-close"
          onClick={onClose}
          aria-label={t("voice.spotlight_exit")}
          title={t("voice.spotlight_exit")}
        >
          <IconShrink size={18} />
        </button>
        <button
          type="button"
          className="spotlight-close spotlight-close-x"
          onClick={onClose}
          aria-label={t("voice.spotlight_close")}
          title={t("voice.spotlight_close")}
        >
          <IconClose size={18} />
        </button>
      </div>

      {/* PiP */}
      {(pipStream || (!isLocalMain && local.stream) || (isLocalMain && pipPeer)) && (
        <div
          className={`spotlight-pip spotlight-pip-${pipCorner}`}
          onPointerDown={onPipPointerDown}
          onPointerMove={onPipPointerMove}
          onPointerUp={onPipPointerUp}
          title={t("voice.pip_hint")}
        >
          {pipHasVideo ? (
            <video
              ref={pipVideoRef}
              autoPlay
              playsInline
              muted={!isLocalMain}
              disablePictureInPicture
              className="spotlight-pip-video"
              style={!isLocalMain ? { transform: "scaleX(-1)" } : undefined}
            />
          ) : (
            <div className="spotlight-pip-avatar">
              {(pipLabel || "?").charAt(0).toUpperCase()}
            </div>
          )}
          <div className="spotlight-pip-label">{pipLabel.toUpperCase()}</div>
        </div>
      )}
    </div>
  );
}
