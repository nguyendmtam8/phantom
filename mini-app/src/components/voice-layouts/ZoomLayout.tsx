// ============================================================
// Zoom Layout
// Equal-sized cards, balanced grid auto-resizing by count
// ============================================================

import type { LayoutProps } from "./types";
import { useT } from "../../i18n";

export function ZoomLayout({
  local, peers, setLocalVideoEl, setPeerVideoEl, onSpotlight,
}: LayoutProps) {
  const t = useT();
  const all: Array<
    | { kind: "local"; data: typeof local }
    | { kind: "peer"; data: (typeof peers)[number] }
  > = [
    { kind: "local", data: local },
    ...peers.map(p => ({ kind: "peer" as const, data: p })),
  ];

  // Balanced grid: try to keep tiles roughly square
  const n = all.length;
  const cols = n <= 1 ? 1 : n <= 4 ? 2 : n <= 9 ? 3 : 4;
  const rows = Math.ceil(n / cols);

  return (
    <div className={`voice-layout voice-layout-zoom${n <= 2 ? " voice-layout-compact-video" : ""}`}>
      <div
        className="voice-zoom-grid"
        style={{
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
          gridTemplateRows: `repeat(${rows}, 1fr)`,
        }}
      >
        {all.map((item, idx) => {
          if (item.kind === "local") {
            const l = item.data;
            return (
              <ZoomCard
                key={`local-${idx}`}
                label={t("common.you")}
                speaking={l.speaking}
                muted={!l.micOn}
                hasVideo={l.camOn}
                onClick={() => onSpotlight?.("local")}
              >
                <video
                  ref={setLocalVideoEl}
                  autoPlay
                  playsInline
                  muted
                  disablePictureInPicture
                  className="voice-video"
                  style={{
                    transform: "scaleX(-1)",
                    display: l.camOn ? "block" : "none",
                  }}
                />
              </ZoomCard>
            );
          }
          const p = item.data;
          const hasVideo = !!(p.videoEnabled && p.stream);
          return (
            <ZoomCard
              key={p.userId}
              label={p.displayName.toUpperCase()}
              speaking={p.speaking}
              muted={p.muted}
              hasVideo={hasVideo}
              onClick={() => onSpotlight?.(p.userId)}
            >
              {hasVideo && (
                <video
                  ref={el => setPeerVideoEl(p.userId, el)}
                  autoPlay
                  playsInline
                  disablePictureInPicture
                  className="voice-video"
                />
              )}
            </ZoomCard>
          );
        })}
      </div>
    </div>
  );
}

interface ZoomCardProps {
  label: string;
  speaking: boolean;
  muted: boolean;
  hasVideo: boolean;
  onClick?: () => void;
  children?: React.ReactNode;
}

function ZoomCard({ label, speaking, muted, hasVideo, onClick, children }: ZoomCardProps) {
  const initial = label.charAt(0).toUpperCase();
  return (
    <div
      className={`voice-zoom-card${speaking ? " speaking" : ""}${muted ? " muted" : ""}${onClick ? " clickable" : ""}`}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      {hasVideo ? (
        children
      ) : (
        <div className={`voice-zoom-avatar${speaking ? " talking" : ""}`}>{initial}</div>
      )}
      <div className="voice-zoom-card-label">
        {label}
        {muted && <span className="voice-zoom-mute-dot" title="muted" />}
      </div>
    </div>
  );
}

void ZoomCard;
