// ============================================================
// Theme tokens — native mirror of mini-app/src/styles.css :root
// ============================================================
//
// Single source of truth for colors, radii, spacing, and type scale, so every
// native screen matches the Mini App exactly. Values are copied verbatim from
// the Mini App's CSS custom properties (rgba kept as rgba strings, which
// react-native StyleSheet accepts).

export const colors = {
  // Surfaces
  bg: "#000000",
  bgCard: "rgba(255,255,255,0.03)",
  bgCardHover: "rgba(255,255,255,0.06)",
  bgInput: "transparent",
  bgOverlay: "rgba(0,0,0,0.92)",

  // Borders
  border: "rgba(255,255,255,0.1)",
  borderHover: "rgba(255,255,255,0.2)",
  borderFocus: "rgba(255,255,255,0.3)",

  // Text
  text: "#ffffff",
  textSecondary: "#9CA3AF",
  textMuted: "#6B7280",
  textDim: "#4B5563",

  // Accent (Phantom orange)
  accent: "#FF6B00",
  accentBg: "rgba(255,107,0,0.1)",
  accentBorder: "rgba(255,107,0,0.2)",

  // Status — green
  green: "#22C55E",
  greenBg: "rgba(34,197,94,0.1)",

  // Status — purple
  purple: "#8B5CF6",
  purpleBg: "rgba(139,92,246,0.1)",

  // Status — danger
  danger: "#EF4444",
  dangerBg: "rgba(239,68,68,0.1)",
  dangerBorder: "rgba(239,68,68,0.3)",

  // Voice tile rings (speaking / muted / silent)
  ringSpeaking: "#10B981",
  ringMuted: "#EF4444",
  ringSilent: "#6B7280",
} as const;

export const fonts = {
  // Family names match the keys loaded via @expo-google-fonts in _layout.tsx.
  display: "SpaceGrotesk_600SemiBold",
  displayBold: "SpaceGrotesk_700Bold",
  body: "Inter_400Regular",
  bodyMedium: "Inter_500Medium",
  bodySemiBold: "Inter_600SemiBold",
  mono: "SpaceMono_400Regular",
} as const;

// Mini App uses a hard 2px radius everywhere (sharp, terminal-like).
export const radius = {
  base: 2,
  pill: 999,
} as const;

export const space = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const type = {
  // Mini App scale (px → unitless RN font sizes).
  micro: 10,
  caption: 11,
  small: 12,
  body: 13,
  base: 14,
  lead: 16,
  title: 20,
  display: 28,
} as const;

export type Colors = typeof colors;
