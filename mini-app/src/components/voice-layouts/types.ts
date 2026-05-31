// ============================================================
// Voice Layouts — shared types
// ============================================================

export type ConnectionQuality = "excellent" | "good" | "fair" | "poor" | "unknown";

export interface PeerDisplay {
  userId: number;
  displayName: string;
  muted: boolean;
  videoEnabled: boolean;
  speaking: boolean;
  stream: MediaStream | null;
  quality?: ConnectionQuality;
  rtt?: number;
}

export interface LocalDisplay {
  micOn: boolean;
  camOn: boolean;
  speaking: boolean;
  stream: MediaStream | null;
}

export interface LayoutProps {
  local: LocalDisplay;
  peers: PeerDisplay[];
  /** Ref-setter for the local <video> element */
  setLocalVideoEl: (el: HTMLVideoElement | null) => void;
  /** Ref-setter for a peer <video> element */
  setPeerVideoEl: (userId: number, el: HTMLVideoElement | null) => void;
  /** User tapped a tile/circle — request spotlight. Pass "local" or a peer userId. */
  onSpotlight?: (target: "local" | number) => void;
}

export type LayoutId = "discord" | "zoom" | "telegram";

export const LAYOUT_STORAGE_KEY = "phantom-voice-layout";

export const LAYOUT_OPTIONS: Array<{ id: LayoutId; label: string }> = [
  { id: "discord", label: "DISCORD" },
  { id: "zoom", label: "ZOOM" },
  { id: "telegram", label: "TELEGRAM" },
];
