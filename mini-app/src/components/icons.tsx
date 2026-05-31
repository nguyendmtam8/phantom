// ============================================================
// Phantom — Exclusive icon set
//
// All icons are inline SVGs in a single visual language:
//   · 24×24 viewBox
//   · 1.5px stroke
//   · stroke-linecap="round", stroke-linejoin="round"
//   · color via `currentColor`
//   · no fills (line-art only) unless explicitly noted
//
// No third-party icon packs. No emoji. Designed for Phantom.
// ============================================================

import type { SVGProps } from "react";

export type Props = SVGProps<SVGSVGElement> & { size?: number };

function Base({ size = 18, children, ...rest }: Props & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      {children}
    </svg>
  );
}

// ── Brand ──────────────────────────────────────────────────

/** Phantom mark — ghost-silhouette built from a stylised shield+sphere */
export function IconPhantom(props: Props) {
  return (
    <Base {...props}>
      <path d="M12 3 4 6v6c0 4.5 3 8 8 9 5-1 8-4.5 8-9V6l-8-3Z" />
      <circle cx="12" cy="11" r="2.2" />
    </Base>
  );
}

// ── Media controls ────────────────────────────────────────

export function IconMic(props: Props) {
  return (
    <Base {...props}>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0" />
      <path d="M12 18v3" />
    </Base>
  );
}

export function IconMicOff(props: Props) {
  return (
    <Base {...props}>
      <path d="M9 5.5A3 3 0 0 1 15 6v4" />
      <path d="M9 9v2a3 3 0 0 0 4.6 2.55" />
      <path d="M19 11a7 7 0 0 1-2 4.9" />
      <path d="M5 11a7 7 0 0 0 11.5 5.4" />
      <path d="M12 18v3" />
      <path d="M4 4 20 20" />
    </Base>
  );
}

export function IconCamera(props: Props) {
  return (
    <Base {...props}>
      <rect x="3" y="6" width="13" height="12" rx="2" />
      <path d="m16 10 5-3v10l-5-3" />
    </Base>
  );
}

export function IconCameraOff(props: Props) {
  return (
    <Base {...props}>
      <path d="M3 8v8a2 2 0 0 0 2 2h9.5" />
      <path d="M11 6h3a2 2 0 0 1 2 2v4" />
      <path d="m16 10 5-3v10" />
      <path d="M3 3 21 21" />
    </Base>
  );
}

export function IconFlipCamera(props: Props) {
  return (
    <Base {...props}>
      <rect x="3" y="6" width="18" height="14" rx="2" />
      <circle cx="12" cy="13" r="3" />
      <path d="M9 13a3 3 0 0 1 5-2.2" />
      <path d="M15 13a3 3 0 0 1-5 2.2" />
      <path d="m13.5 9.2 1-1.4-1.6.4" />
      <path d="m10.5 16.8-1 1.4 1.6-.4" />
    </Base>
  );
}

export function IconVolume(props: Props) {
  return (
    <Base {...props}>
      <path d="M11 5v14L6 16H3V8h3l5-3Z" />
      <path d="M15 9a4 4 0 0 1 0 6" />
      <path d="M17.5 6.5a7 7 0 0 1 0 11" />
    </Base>
  );
}

export function IconVolumeOff(props: Props) {
  return (
    <Base {...props}>
      <path d="M11 5v14L6 16H3V8h3l5-3Z" />
      <path d="m16 9 5 6" />
      <path d="m21 9-5 6" />
    </Base>
  );
}

export function IconPhone(props: Props) {
  return (
    <Base {...props}>
      <path d="M5 4h3l2 5-2 1a11 11 0 0 0 6 6l1-2 5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
    </Base>
  );
}

export function IconPhoneOff(props: Props) {
  return (
    <Base {...props}>
      <path d="M3 11a17 17 0 0 1 18 0v3l-4 1-2-3a13 13 0 0 0-6 0l-2 3-4-1v-3Z" />
      <path d="M3 3 21 21" />
    </Base>
  );
}

// ── Composer ──────────────────────────────────────────────

export function IconAttach(props: Props) {
  return (
    <Base {...props}>
      <path d="m20 12-8 8a5 5 0 0 1-7-7l8-8a3.5 3.5 0 0 1 5 5l-8 8a2 2 0 0 1-3-3l7-7" />
    </Base>
  );
}

export function IconSend(props: Props) {
  return (
    <Base {...props}>
      <path d="M3 12 21 4l-3 17-5-7-7-2Z" />
    </Base>
  );
}

export function IconArrowLeft(props: Props) {
  return (
    <Base {...props}>
      <path d="M19 12H5" />
      <path d="m11 6-6 6 6 6" />
    </Base>
  );
}

export function IconPlus(props: Props) {
  return (
    <Base {...props}>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </Base>
  );
}

export function IconClose(props: Props) {
  return (
    <Base {...props}>
      <path d="m6 6 12 12" />
      <path d="M18 6 6 18" />
    </Base>
  );
}

// ── Status / meta ─────────────────────────────────────────

export function IconLock(props: Props) {
  return (
    <Base {...props}>
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </Base>
  );
}

export function IconKey(props: Props) {
  return (
    <Base {...props}>
      <circle cx="8" cy="15" r="4" />
      <path d="m11 12 9-9" />
      <path d="m17 5 3 3" />
      <path d="m14 8 3 3" />
    </Base>
  );
}

export function IconClock(props: Props) {
  return (
    <Base {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </Base>
  );
}

export function IconShield(props: Props) {
  return (
    <Base {...props}>
      <path d="M12 3 4 6v6c0 4.5 3 8 8 9 5-1 8-4.5 8-9V6l-8-3Z" />
    </Base>
  );
}

export function IconShieldCheck(props: Props) {
  return (
    <Base {...props}>
      <path d="M12 3 4 6v6c0 4.5 3 8 8 9 5-1 8-4.5 8-9V6l-8-3Z" />
      <path d="m8.5 12 2.5 2.5L16 9.5" />
    </Base>
  );
}

export function IconWarning(props: Props) {
  return (
    <Base {...props}>
      <path d="M12 4 2 20h20L12 4Z" />
      <path d="M12 10v5" />
      <path d="M12 18v.5" />
    </Base>
  );
}

export function IconFlame(props: Props) {
  return (
    <Base {...props}>
      <path d="M12 3c0 4 4 5 4 9a4 4 0 0 1-8 0c0-2 1.5-3 1.5-5L12 3Z" />
      <path d="M10.5 16a2 2 0 1 0 3 0" />
    </Base>
  );
}

export function IconUsers(props: Props) {
  return (
    <Base {...props}>
      <circle cx="8" cy="9" r="3" />
      <path d="M3 19c0-3 2-5 5-5s5 2 5 5" />
      <circle cx="17" cy="10" r="2.5" />
      <path d="M14 19c0-2.5 1.5-4 3.5-4S21 16.5 21 19" />
    </Base>
  );
}

export function IconUser(props: Props) {
  return (
    <Base {...props}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
    </Base>
  );
}

export function IconChat(props: Props) {
  return (
    <Base {...props}>
      <path d="M4 5h16v11H8l-4 4V5Z" />
    </Base>
  );
}

export function IconVideo(props: Props) {
  return (
    <Base {...props}>
      <rect x="3" y="6" width="13" height="12" rx="2" />
      <path d="m16 10 5-3v10l-5-3" />
    </Base>
  );
}

export function IconSettings(props: Props) {
  return (
    <Base {...props}>
      <circle cx="12" cy="12" r="3" />
      <path d="M19 14a1.5 1.5 0 0 0 .3 1.6l.1.1a2 2 0 0 1-2.8 2.8l-.1-.1A1.5 1.5 0 0 0 14 19a1.5 1.5 0 0 0-1 1.4V21a2 2 0 1 1-4 0v-.1A1.5 1.5 0 0 0 8 19a1.5 1.5 0 0 0-1.6.3l-.1.1A2 2 0 1 1 3.5 16.6l.1-.1A1.5 1.5 0 0 0 4 15a1.5 1.5 0 0 0-1.4-1H2a2 2 0 1 1 0-4h.1A1.5 1.5 0 0 0 4 9a1.5 1.5 0 0 0-.3-1.6l-.1-.1A2 2 0 1 1 6.4 4.5l.1.1A1.5 1.5 0 0 0 8 5a1.5 1.5 0 0 0 1-1.4V3a2 2 0 1 1 4 0v.1A1.5 1.5 0 0 0 14 5a1.5 1.5 0 0 0 1.6-.3l.1-.1a2 2 0 1 1 2.9 2.9l-.1.1A1.5 1.5 0 0 0 19 9a1.5 1.5 0 0 0 1.4 1H21a2 2 0 1 1 0 4h-.1a1.5 1.5 0 0 0-1.4 1Z" />
    </Base>
  );
}

export function IconCopy(props: Props) {
  return (
    <Base {...props}>
      <rect x="8" y="8" width="12" height="12" rx="2" />
      <path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3" />
    </Base>
  );
}

export function IconShare(props: Props) {
  return (
    <Base {...props}>
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="18" cy="6" r="2.5" />
      <circle cx="18" cy="18" r="2.5" />
      <path d="m8 11 8-4" />
      <path d="m8 13 8 4" />
    </Base>
  );
}

export function IconCheck(props: Props) {
  return (
    <Base {...props}>
      <path d="m5 12 5 5L20 7" />
    </Base>
  );
}

export function IconCheckDouble(props: Props) {
  return (
    <Base {...props}>
      <path d="m3 12 4 4 8-8" />
      <path d="m11 16 4 4 8-8" />
    </Base>
  );
}

export function IconDownload(props: Props) {
  return (
    <Base {...props}>
      <path d="M12 4v12" />
      <path d="m7 11 5 5 5-5" />
      <path d="M4 20h16" />
    </Base>
  );
}

export function IconPlay(props: Props) {
  return (
    <Base {...props}>
      <path d="M7 5v14l12-7L7 5Z" />
    </Base>
  );
}

export function IconImage(props: Props) {
  return (
    <Base {...props}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="9" cy="10" r="2" />
      <path d="m4 18 5-5 4 4 3-3 4 4" />
    </Base>
  );
}

export function IconFile(props: Props) {
  return (
    <Base {...props}>
      <path d="M7 3h7l5 5v13H7V3Z" />
      <path d="M14 3v5h5" />
    </Base>
  );
}

export function IconExpand(props: Props) {
  return (
    <Base {...props}>
      <path d="M9 3H3v6" />
      <path d="M21 9V3h-6" />
      <path d="M3 15v6h6" />
      <path d="M15 21h6v-6" />
    </Base>
  );
}

export function IconShrink(props: Props) {
  return (
    <Base {...props}>
      <path d="M3 9h6V3" />
      <path d="M21 9h-6V3" />
      <path d="M3 15h6v6" />
      <path d="M21 15h-6v6" />
    </Base>
  );
}

export function IconDots(props: Props) {
  return (
    <Base {...props}>
      <circle cx="5" cy="12" r="1.2" />
      <circle cx="12" cy="12" r="1.2" />
      <circle cx="19" cy="12" r="1.2" />
    </Base>
  );
}

export function IconCaret(props: Props) {
  return (
    <Base {...props}>
      <path d="m6 9 6 6 6-6" />
    </Base>
  );
}

export function IconRefresh(props: Props) {
  return (
    <Base {...props}>
      <path d="M20 11a8 8 0 0 0-14-5l-2 2" />
      <path d="M4 4v4h4" />
      <path d="M4 13a8 8 0 0 0 14 5l2-2" />
      <path d="M20 20v-4h-4" />
    </Base>
  );
}
