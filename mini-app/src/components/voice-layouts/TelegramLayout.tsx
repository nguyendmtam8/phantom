// ============================================================
// Telegram Layout
// Compact circles like native TG group voice. Tap → full-screen video.
// Ring color: green=speaking, red=muted, grey=silent.
// ============================================================

import { useEffect, useState } from "react";
import type { LayoutProps } from "./types";
import { useT } from "../../i18n";

export function TelegramLayout({ local, peers, onSpotlight }: LayoutProps) {
  const t = useT();
  const [toast, setToast] = useState<string | null>(null);

  // Auto-dismiss toast after 1.5s
  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 1500);
    return () => window.clearTimeout(t);
  }, [toast]);

  const handlePeerClick = (p: { userId: number; videoEnabled: boolean; stream: MediaStream | null }) => {
    // Always promote to spotlight — works for both video and audio-only peers.
    // The spotlight overlay handles the no-video case with an avatar.
    onSpotlight?.(p.userId);
  };

  const handleLocalClick = () => {
    if (local.camOn) {
      onSpotlight?.("local");
    } else {
      setToast(t("common.audio_only"));
    }
  };

  return (
    <div className="voice-layout voice-layout-telegram">
      <div className="voice-telegram-grid">
        <TelegramCircle
          label={t("common.you")}
          speaking={local.speaking}
          muted={!local.micOn}
          onClick={handleLocalClick}
        />
        {peers.map(p => (
          <TelegramCircle
            key={p.userId}
            label={p.displayName}
            speaking={p.speaking}
            muted={p.muted}
            onClick={() => handlePeerClick(p)}
          />
        ))}
      </div>

      {/* Legend */}
      <div className="voice-telegram-legend">
        <span><i className="legend-dot legend-speaking" /> {t("voice.label.speaking")}</span>
        <span><i className="legend-dot legend-muted" /> {t("voice.label.muted")}</span>
        <span><i className="legend-dot legend-silent" /> {t("voice.label.silent")}</span>
      </div>

      {toast && <div className="voice-telegram-toast">{toast}</div>}
    </div>
  );
}

interface CircleProps {
  label: string;
  speaking: boolean;
  muted: boolean;
  onClick: () => void;
}

function TelegramCircle({ label, speaking, muted, onClick }: CircleProps) {
  const initial = label.charAt(0).toUpperCase();
  const ringClass = muted
    ? "ring-muted"
    : speaking
    ? "ring-speaking"
    : "ring-silent";
  return (
    <button
      type="button"
      className={`voice-telegram-circle ${ringClass}`}
      onClick={onClick}
    >
      <div className="voice-telegram-circle-inner">{initial}</div>
      <span className="voice-telegram-circle-name">{label}</span>
    </button>
  );
}

void TelegramCircle;
