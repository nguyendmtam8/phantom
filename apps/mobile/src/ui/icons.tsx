// Custom Phantom icon set — bespoke line-art glyphs (no emoji, no icon font).
// Stroke icons share a 24×24 grid, 2px stroke, round caps/joins. Filled glyphs
// (stop/play) use `fill`. Each takes { size, color }.
import Svg, { Circle, Line, Path, Polyline, Rect } from "react-native-svg";

export type IconProps = { size?: number; color?: string; strokeWidth?: number };

const S = (size = 20) => ({ width: size, height: size, viewBox: "0 0 24 24" }) as const;
const stroke = (color: string, w: number) =>
  ({ stroke: color, strokeWidth: w, fill: "none", strokeLinecap: "round", strokeLinejoin: "round" }) as const;

export function LockIcon({ size = 20, color = "#ffffff", strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...S(size)}>
      <Rect x="4" y="10.5" width="16" height="10" rx="2.5" {...stroke(color, strokeWidth)} />
      <Path d="M8 10.5V7a4 4 0 0 1 8 0v3.5" {...stroke(color, strokeWidth)} />
      <Circle cx="12" cy="15.5" r="1.4" fill={color} />
    </Svg>
  );
}

export function ShieldIcon({ size = 20, color = "#ffffff", strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...S(size)}>
      <Path d="M12 2.5 19.5 5.5V11c0 5.2-3.5 8.4-7.5 9.5C8 19.4 4.5 16.2 4.5 11V5.5L12 2.5Z" {...stroke(color, strokeWidth)} />
      <Path d="M9 11.8 11.2 14 15 9.8" {...stroke(color, strokeWidth)} />
    </Svg>
  );
}

export function PhoneIcon({ size = 20, color = "#ffffff", strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...S(size)}>
      <Path
        d="M21 16.9v2.6a2 2 0 0 1-2.2 2 19.5 19.5 0 0 1-8.5-3 19.2 19.2 0 0 1-5.9-5.9 19.5 19.5 0 0 1-3-8.6A2 2 0 0 1 3.4 2H6a2 2 0 0 1 2 1.7c.1.9.3 1.8.7 2.7a2 2 0 0 1-.5 2.1L7.1 9.6a15.5 15.5 0 0 0 5.9 5.9l1.1-1.1a2 2 0 0 1 2.1-.5c.9.3 1.8.5 2.7.7A2 2 0 0 1 21 16.9Z"
        {...stroke(color, strokeWidth)}
      />
    </Svg>
  );
}

export function WarningIcon({ size = 20, color = "#ffffff", strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...S(size)}>
      <Path d="M12 3.5 22 20H2L12 3.5Z" {...stroke(color, strokeWidth)} />
      <Line x1="12" y1="10" x2="12" y2="14" {...stroke(color, strokeWidth)} />
      <Circle cx="12" cy="17" r="1.1" fill={color} />
    </Svg>
  );
}

export function ImageIcon({ size = 20, color = "#ffffff", strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...S(size)}>
      <Rect x="3" y="4" width="18" height="16" rx="2.5" {...stroke(color, strokeWidth)} />
      <Circle cx="8.5" cy="9" r="1.6" {...stroke(color, strokeWidth)} />
      <Polyline points="4 18 9.5 12.5 14 17 17 14 20 17" {...stroke(color, strokeWidth)} />
    </Svg>
  );
}

export function PaperclipIcon({ size = 20, color = "#ffffff", strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...S(size)}>
      <Path
        d="M20.5 11.5 12 20a5.5 5.5 0 0 1-7.8-7.8l8.5-8.5a3.5 3.5 0 0 1 5 5l-8.6 8.6a1.6 1.6 0 0 1-2.3-2.3l7.9-7.9"
        {...stroke(color, strokeWidth)}
      />
    </Svg>
  );
}

export function MicIcon({ size = 20, color = "#ffffff", strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...S(size)}>
      <Rect x="9" y="2.5" width="6" height="11" rx="3" {...stroke(color, strokeWidth)} />
      <Path d="M5.5 11a6.5 6.5 0 0 0 13 0" {...stroke(color, strokeWidth)} />
      <Line x1="12" y1="17.5" x2="12" y2="21" {...stroke(color, strokeWidth)} />
      <Line x1="8.5" y1="21" x2="15.5" y2="21" {...stroke(color, strokeWidth)} />
    </Svg>
  );
}

export function MicOffIcon({ size = 20, color = "#ffffff", strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...S(size)}>
      <Rect x="9" y="2.5" width="6" height="11" rx="3" {...stroke(color, strokeWidth)} />
      <Path d="M5.5 11a6.5 6.5 0 0 0 13 0" {...stroke(color, strokeWidth)} />
      <Line x1="12" y1="17.5" x2="12" y2="21" {...stroke(color, strokeWidth)} />
      <Line x1="8.5" y1="21" x2="15.5" y2="21" {...stroke(color, strokeWidth)} />
      <Line x1="3.5" y1="3" x2="20.5" y2="21" {...stroke(color, strokeWidth)} />
    </Svg>
  );
}

export function VideoIcon({ size = 20, color = "#ffffff", strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...S(size)}>
      <Rect x="2.5" y="6" width="13" height="12" rx="2.5" {...stroke(color, strokeWidth)} />
      <Path d="M15.5 10 21.5 6.5V17.5L15.5 14Z" {...stroke(color, strokeWidth)} />
    </Svg>
  );
}

export function VideoOffIcon({ size = 20, color = "#ffffff", strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...S(size)}>
      <Rect x="2.5" y="6" width="13" height="12" rx="2.5" {...stroke(color, strokeWidth)} />
      <Path d="M15.5 10 21.5 6.5V17.5L15.5 14Z" {...stroke(color, strokeWidth)} />
      <Line x1="3" y1="3.5" x2="21" y2="20.5" {...stroke(color, strokeWidth)} />
    </Svg>
  );
}

export function StopIcon({ size = 20, color = "#ffffff" }: IconProps) {
  return (
    <Svg {...S(size)}>
      <Rect x="6.5" y="6.5" width="11" height="11" rx="2" fill={color} />
    </Svg>
  );
}

export function PlayIcon({ size = 20, color = "#ffffff" }: IconProps) {
  return (
    <Svg {...S(size)}>
      <Path d="M8 5.5 18 12 8 18.5Z" fill={color} />
    </Svg>
  );
}

// ── Extended set (Mini-App parity) ─────────────────────────
// Ported 1:1 from mini-app/src/components/icons.tsx, same visual language,
// rendered at the native default 2px stroke for consistency with the glyphs
// above. currentColor → the `color` prop.

/** Phantom brand mark — shield silhouette with a centred sphere. */
export function PhantomIcon({ size = 20, color = "#ffffff", strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...S(size)}>
      <Path d="M12 3 4 6v6c0 4.5 3 8 8 9 5-1 8-4.5 8-9V6l-8-3Z" {...stroke(color, strokeWidth)} />
      <Circle cx="12" cy="11" r="2.2" {...stroke(color, strokeWidth)} />
    </Svg>
  );
}

export function CameraIcon({ size = 20, color = "#ffffff", strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...S(size)}>
      <Rect x="3" y="6" width="13" height="12" rx="2" {...stroke(color, strokeWidth)} />
      <Path d="m16 10 5-3v10l-5-3" {...stroke(color, strokeWidth)} />
    </Svg>
  );
}

export function CameraOffIcon({ size = 20, color = "#ffffff", strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...S(size)}>
      <Path d="M3 8v8a2 2 0 0 0 2 2h9.5" {...stroke(color, strokeWidth)} />
      <Path d="M11 6h3a2 2 0 0 1 2 2v4" {...stroke(color, strokeWidth)} />
      <Path d="m16 10 5-3v10" {...stroke(color, strokeWidth)} />
      <Line x1="3" y1="3" x2="21" y2="21" {...stroke(color, strokeWidth)} />
    </Svg>
  );
}

export function FlipCameraIcon({ size = 20, color = "#ffffff", strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...S(size)}>
      <Rect x="3" y="6" width="18" height="14" rx="2" {...stroke(color, strokeWidth)} />
      <Circle cx="12" cy="13" r="3" {...stroke(color, strokeWidth)} />
      <Path d="M9 13a3 3 0 0 1 5-2.2" {...stroke(color, strokeWidth)} />
      <Path d="M15 13a3 3 0 0 1-5 2.2" {...stroke(color, strokeWidth)} />
      <Path d="m13.5 9.2 1-1.4-1.6.4" {...stroke(color, strokeWidth)} />
      <Path d="m10.5 16.8-1 1.4 1.6-.4" {...stroke(color, strokeWidth)} />
    </Svg>
  );
}

export function VolumeIcon({ size = 20, color = "#ffffff", strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...S(size)}>
      <Path d="M11 5v14L6 16H3V8h3l5-3Z" {...stroke(color, strokeWidth)} />
      <Path d="M15 9a4 4 0 0 1 0 6" {...stroke(color, strokeWidth)} />
      <Path d="M17.5 6.5a7 7 0 0 1 0 11" {...stroke(color, strokeWidth)} />
    </Svg>
  );
}

export function VolumeOffIcon({ size = 20, color = "#ffffff", strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...S(size)}>
      <Path d="M11 5v14L6 16H3V8h3l5-3Z" {...stroke(color, strokeWidth)} />
      <Path d="m16 9 5 6" {...stroke(color, strokeWidth)} />
      <Path d="m21 9-5 6" {...stroke(color, strokeWidth)} />
    </Svg>
  );
}

export function PhoneOffIcon({ size = 20, color = "#ffffff", strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...S(size)}>
      <Path d="M3 11a17 17 0 0 1 18 0v3l-4 1-2-3a13 13 0 0 0-6 0l-2 3-4-1v-3Z" {...stroke(color, strokeWidth)} />
      <Line x1="3" y1="3" x2="21" y2="21" {...stroke(color, strokeWidth)} />
    </Svg>
  );
}

export function SendIcon({ size = 20, color = "#ffffff", strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...S(size)}>
      <Path d="M3 12 21 4l-3 17-5-7-7-2Z" {...stroke(color, strokeWidth)} />
    </Svg>
  );
}

export function ArrowLeftIcon({ size = 20, color = "#ffffff", strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...S(size)}>
      <Path d="M19 12H5" {...stroke(color, strokeWidth)} />
      <Path d="m11 6-6 6 6 6" {...stroke(color, strokeWidth)} />
    </Svg>
  );
}

export function PlusIcon({ size = 20, color = "#ffffff", strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...S(size)}>
      <Path d="M12 5v14" {...stroke(color, strokeWidth)} />
      <Path d="M5 12h14" {...stroke(color, strokeWidth)} />
    </Svg>
  );
}

export function CloseIcon({ size = 20, color = "#ffffff", strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...S(size)}>
      <Path d="m6 6 12 12" {...stroke(color, strokeWidth)} />
      <Path d="M18 6 6 18" {...stroke(color, strokeWidth)} />
    </Svg>
  );
}

export function KeyIcon({ size = 20, color = "#ffffff", strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...S(size)}>
      <Circle cx="8" cy="15" r="4" {...stroke(color, strokeWidth)} />
      <Path d="m11 12 9-9" {...stroke(color, strokeWidth)} />
      <Path d="m17 5 3 3" {...stroke(color, strokeWidth)} />
      <Path d="m14 8 3 3" {...stroke(color, strokeWidth)} />
    </Svg>
  );
}

export function ClockIcon({ size = 20, color = "#ffffff", strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...S(size)}>
      <Circle cx="12" cy="12" r="9" {...stroke(color, strokeWidth)} />
      <Path d="M12 7v5l3 2" {...stroke(color, strokeWidth)} />
    </Svg>
  );
}

export function ShieldCheckIcon({ size = 20, color = "#ffffff", strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...S(size)}>
      <Path d="M12 3 4 6v6c0 4.5 3 8 8 9 5-1 8-4.5 8-9V6l-8-3Z" {...stroke(color, strokeWidth)} />
      <Path d="m8.5 12 2.5 2.5L16 9.5" {...stroke(color, strokeWidth)} />
    </Svg>
  );
}

/** Self-destruct flame. */
export function FlameIcon({ size = 20, color = "#ffffff", strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...S(size)}>
      <Path d="M12 3c0 4 4 5 4 9a4 4 0 0 1-8 0c0-2 1.5-3 1.5-5L12 3Z" {...stroke(color, strokeWidth)} />
      <Path d="M10.5 16a2 2 0 1 0 3 0" {...stroke(color, strokeWidth)} />
    </Svg>
  );
}

export function UsersIcon({ size = 20, color = "#ffffff", strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...S(size)}>
      <Circle cx="8" cy="9" r="3" {...stroke(color, strokeWidth)} />
      <Path d="M3 19c0-3 2-5 5-5s5 2 5 5" {...stroke(color, strokeWidth)} />
      <Circle cx="17" cy="10" r="2.5" {...stroke(color, strokeWidth)} />
      <Path d="M14 19c0-2.5 1.5-4 3.5-4S21 16.5 21 19" {...stroke(color, strokeWidth)} />
    </Svg>
  );
}

export function UserIcon({ size = 20, color = "#ffffff", strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...S(size)}>
      <Circle cx="12" cy="8" r="4" {...stroke(color, strokeWidth)} />
      <Path d="M4 21c0-4 4-6 8-6s8 2 8 6" {...stroke(color, strokeWidth)} />
    </Svg>
  );
}

export function ChatIcon({ size = 20, color = "#ffffff", strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...S(size)}>
      <Path d="M4 5h16v11H8l-4 4V5Z" {...stroke(color, strokeWidth)} />
    </Svg>
  );
}

export function SettingsIcon({ size = 20, color = "#ffffff", strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...S(size)}>
      <Circle cx="12" cy="12" r="3" {...stroke(color, strokeWidth)} />
      <Path
        d="M19 14a1.5 1.5 0 0 0 .3 1.6l.1.1a2 2 0 0 1-2.8 2.8l-.1-.1A1.5 1.5 0 0 0 14 19a1.5 1.5 0 0 0-1 1.4V21a2 2 0 1 1-4 0v-.1A1.5 1.5 0 0 0 8 19a1.5 1.5 0 0 0-1.6.3l-.1.1A2 2 0 1 1 3.5 16.6l.1-.1A1.5 1.5 0 0 0 4 15a1.5 1.5 0 0 0-1.4-1H2a2 2 0 1 1 0-4h.1A1.5 1.5 0 0 0 4 9a1.5 1.5 0 0 0-.3-1.6l-.1-.1A2 2 0 1 1 6.4 4.5l.1.1A1.5 1.5 0 0 0 8 5a1.5 1.5 0 0 0 1-1.4V3a2 2 0 1 1 4 0v.1A1.5 1.5 0 0 0 14 5a1.5 1.5 0 0 0 1.6-.3l.1-.1a2 2 0 1 1 2.9 2.9l-.1.1A1.5 1.5 0 0 0 19 9a1.5 1.5 0 0 0 1.4 1H21a2 2 0 1 1 0 4h-.1a1.5 1.5 0 0 0-1.4 1Z"
        {...stroke(color, strokeWidth)}
      />
    </Svg>
  );
}

export function CopyIcon({ size = 20, color = "#ffffff", strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...S(size)}>
      <Rect x="8" y="8" width="12" height="12" rx="2" {...stroke(color, strokeWidth)} />
      <Path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3" {...stroke(color, strokeWidth)} />
    </Svg>
  );
}

export function ShareIcon({ size = 20, color = "#ffffff", strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...S(size)}>
      <Circle cx="6" cy="12" r="2.5" {...stroke(color, strokeWidth)} />
      <Circle cx="18" cy="6" r="2.5" {...stroke(color, strokeWidth)} />
      <Circle cx="18" cy="18" r="2.5" {...stroke(color, strokeWidth)} />
      <Path d="m8 11 8-4" {...stroke(color, strokeWidth)} />
      <Path d="m8 13 8 4" {...stroke(color, strokeWidth)} />
    </Svg>
  );
}

export function CheckIcon({ size = 20, color = "#ffffff", strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...S(size)}>
      <Path d="m5 12 5 5L20 7" {...stroke(color, strokeWidth)} />
    </Svg>
  );
}

export function CheckDoubleIcon({ size = 20, color = "#ffffff", strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...S(size)}>
      <Path d="m3 12 4 4 8-8" {...stroke(color, strokeWidth)} />
      <Path d="m11 16 4 4 8-8" {...stroke(color, strokeWidth)} />
    </Svg>
  );
}

export function DownloadIcon({ size = 20, color = "#ffffff", strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...S(size)}>
      <Path d="M12 4v12" {...stroke(color, strokeWidth)} />
      <Path d="m7 11 5 5 5-5" {...stroke(color, strokeWidth)} />
      <Path d="M4 20h16" {...stroke(color, strokeWidth)} />
    </Svg>
  );
}

export function FileIcon({ size = 20, color = "#ffffff", strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...S(size)}>
      <Path d="M7 3h7l5 5v13H7V3Z" {...stroke(color, strokeWidth)} />
      <Path d="M14 3v5h5" {...stroke(color, strokeWidth)} />
    </Svg>
  );
}

export function ExpandIcon({ size = 20, color = "#ffffff", strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...S(size)}>
      <Path d="M9 3H3v6" {...stroke(color, strokeWidth)} />
      <Path d="M21 9V3h-6" {...stroke(color, strokeWidth)} />
      <Path d="M3 15v6h6" {...stroke(color, strokeWidth)} />
      <Path d="M15 21h6v-6" {...stroke(color, strokeWidth)} />
    </Svg>
  );
}

export function ShrinkIcon({ size = 20, color = "#ffffff", strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...S(size)}>
      <Path d="M3 9h6V3" {...stroke(color, strokeWidth)} />
      <Path d="M21 9h-6V3" {...stroke(color, strokeWidth)} />
      <Path d="M3 15h6v6" {...stroke(color, strokeWidth)} />
      <Path d="M21 15h-6v6" {...stroke(color, strokeWidth)} />
    </Svg>
  );
}

export function DotsIcon({ size = 20, color = "#ffffff" }: IconProps) {
  return (
    <Svg {...S(size)}>
      <Circle cx="5" cy="12" r="1.4" fill={color} />
      <Circle cx="12" cy="12" r="1.4" fill={color} />
      <Circle cx="19" cy="12" r="1.4" fill={color} />
    </Svg>
  );
}

export function CaretIcon({ size = 20, color = "#ffffff", strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...S(size)}>
      <Path d="m6 9 6 6 6-6" {...stroke(color, strokeWidth)} />
    </Svg>
  );
}

export function RefreshIcon({ size = 20, color = "#ffffff", strokeWidth = 2 }: IconProps) {
  return (
    <Svg {...S(size)}>
      <Path d="M20 11a8 8 0 0 0-14-5l-2 2" {...stroke(color, strokeWidth)} />
      <Path d="M4 4v4h4" {...stroke(color, strokeWidth)} />
      <Path d="M4 13a8 8 0 0 0 14 5l2-2" {...stroke(color, strokeWidth)} />
      <Path d="M20 20v-4h-4" {...stroke(color, strokeWidth)} />
    </Svg>
  );
}
