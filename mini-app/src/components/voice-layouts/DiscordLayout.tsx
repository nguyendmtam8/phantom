// ============================================================
// Discord Layout
// Big video tiles (4:3) + avatar pill strip for audio-only users
// ============================================================

import type { LayoutProps, PeerDisplay, ConnectionQuality } from "./types";
import { IconVolume, IconMicOff } from "../icons";
import { useT } from "../../i18n";

export function DiscordLayout({
  local, peers, setLocalVideoEl, setPeerVideoEl, onSpotlight,
}: LayoutProps) {
  const t = useT();
  const videoPeers = peers.filter(p => p.videoEnabled && p.stream);
  const audioPeers = peers.filter(p => !(p.videoEnabled && p.stream));
  const showLocalAsTile = local.camOn;
  const tileCount = videoPeers.length + (showLocalAsTile ? 1 : 0);

  // Responsive columns: 1 → 1col, 2 → 2col, 3-4 → 2col, 5+ → 3col
  const cols = tileCount <= 1 ? 1 : tileCount <= 4 ? 2 : 3;

  return (
    <div className={`voice-layout voice-layout-discord${tileCount <= 1 ? " voice-layout-compact-video" : ""}`}>
      <div
        className="voice-discord-grid"
        style={{
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
        }}
      >
        {showLocalAsTile && (
          <DiscordTile
            label={t("common.you")}
            speaking={local.speaking}
            muted={!local.micOn}
            isSelf
            onClick={() => onSpotlight?.("local")}
          >
            <video
              ref={setLocalVideoEl}
              autoPlay
              playsInline
              muted
              disablePictureInPicture
              className="voice-video"
              style={{ transform: "scaleX(-1)" }}
            />
          </DiscordTile>
        )}

        {videoPeers.map(p => (
          <DiscordTile
            key={p.userId}
            label={p.displayName.toUpperCase()}
            speaking={p.speaking}
            muted={p.muted}
            quality={p.quality}
            onClick={() => onSpotlight?.(p.userId)}
          >
            <video
              ref={el => setPeerVideoEl(p.userId, el)}
              autoPlay
              playsInline
              disablePictureInPicture
              className="voice-video"
            />
          </DiscordTile>
        ))}
      </div>

      {/* Avatar pill strip for audio-only participants */}
      {(audioPeers.length > 0 || !showLocalAsTile) && (
        <div className="voice-discord-pills">
          {!showLocalAsTile && (
            <AvatarPill
              label={t("common.you")}
              speaking={local.speaking}
              muted={!local.micOn}
              isSelf
            />
          )}
          {audioPeers.map(p => (
            <AvatarPill
              key={p.userId}
              label={p.displayName}
              speaking={p.speaking}
              muted={p.muted}
            />
          ))}
        </div>
      )}
    </div>
  );
}

interface TileProps {
  label: string;
  speaking: boolean;
  muted: boolean;
  isSelf?: boolean;
  quality?: ConnectionQuality;
  onClick?: () => void;
  children: React.ReactNode;
}

function DiscordTile({ label, speaking, muted, quality, onClick, children }: TileProps) {
  const t = useT();
  return (
    <div
      className={`voice-discord-tile${speaking ? " speaking" : ""}${muted ? " muted" : ""}${onClick ? " clickable" : ""}`}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      {children}
      {quality && quality !== "unknown" && (
        <span className={`voice-quality-dot quality-${quality}`} title={quality} />
      )}
      <div className="voice-discord-tile-label">{label}</div>
      {speaking && (
        <div className="voice-discord-tile-badge speaking-badge">
          <IconVolume size={10} /> {t("voice.label.speaking")}
        </div>
      )}
      {muted && !speaking && (
        <div className="voice-discord-tile-badge muted-badge">
          <IconMicOff size={10} /> {t("voice.label.muted")}
        </div>
      )}
    </div>
  );
}

interface PillProps {
  label: string;
  speaking: boolean;
  muted: boolean;
  isSelf?: boolean;
}

function AvatarPill({ label, speaking, muted }: PillProps) {
  const initial = label.charAt(0).toUpperCase();
  return (
    <div className={`voice-discord-pill${speaking ? " speaking" : ""}${muted ? " muted" : ""}`}>
      <div className="voice-discord-pill-avatar">{initial}</div>
      <span className="voice-discord-pill-name">{label.toUpperCase()}</span>
      {muted && <span className="voice-discord-pill-icon"><IconMicOff size={10} /></span>}
    </div>
  );
}

// Avoid TS unused-name warning when StrictMode types are tight
void DiscordTile;
void AvatarPill;
export type { PeerDisplay };
