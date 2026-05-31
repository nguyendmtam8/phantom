// ============================================================
// Shared UI primitives — native mirrors of the Mini App's core CSS classes
// (.btn, .section-label, .empty-state, .top-bar, .card, .pulse-dot).
//
// Built on the theme tokens so every screen matches the Mini App exactly.
// ============================================================

import { useEffect, useRef, type ReactNode } from "react";
import { Animated, Pressable, Text, View, type ViewStyle } from "react-native";

import { colors, fonts, radius } from "./theme";
import { PhantomIcon, SettingsIcon } from "./icons";

// ── Button (.btn) ──────────────────────────────────────────

type BtnVariant = "primary" | "accent" | "danger" | "outline" | "ghost";

const BTN_VARIANTS: Record<
  BtnVariant,
  { bg: string; fg: string; borderColor?: string }
> = {
  primary: { bg: "#ffffff", fg: "#000000" },
  accent: { bg: colors.accent, fg: "#000000" },
  danger: { bg: colors.danger, fg: "#ffffff" },
  outline: { bg: "transparent", fg: colors.text, borderColor: colors.border },
  ghost: { bg: "transparent", fg: colors.textMuted },
};

export function Btn({
  label,
  onPress,
  variant = "primary",
  full = true,
  small = false,
  disabled = false,
  icon,
  style,
}: {
  label: string;
  onPress: () => void;
  variant?: BtnVariant;
  full?: boolean;
  small?: boolean;
  disabled?: boolean;
  icon?: ReactNode;
  style?: ViewStyle;
}) {
  const v = BTN_VARIANTS[variant];
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => ({
        alignItems: "center",
        alignSelf: full ? "stretch" : "flex-start",
        backgroundColor: v.bg,
        borderColor: v.borderColor ?? "transparent",
        borderCurve: "continuous",
        borderRadius: radius.base,
        borderWidth: v.borderColor ? 1 : 0,
        flexDirection: "row",
        gap: 8,
        justifyContent: "center",
        opacity: disabled ? 0.45 : pressed ? 0.9 : 1,
        paddingHorizontal: small ? 14 : 24,
        paddingVertical: small ? 8 : 14,
        transform: [{ scale: pressed ? 0.98 : 1 }],
        ...style,
      })}
    >
      {icon}
      <Text
        style={{
          color: v.fg,
          fontFamily: fonts.mono,
          fontSize: small ? 11 : 12,
          fontWeight: "700",
          letterSpacing: 1.8,
          textTransform: "uppercase",
        }}
      >
        {label}
      </Text>
    </Pressable>
  );
}

/** Foreground color for a button variant — for tinting an `icon` to match. */
export function btnFg(variant: BtnVariant): string {
  return BTN_VARIANTS[variant].fg;
}

// ── Section label (.section-label) ─────────────────────────

export function SectionLabel({ label, style }: { label: string; style?: ViewStyle }) {
  return (
    <View
      style={{ alignItems: "center", flexDirection: "row", gap: 12, marginBottom: 12, ...style }}
    >
      <Text
        style={{
          color: colors.textMuted,
          fontFamily: fonts.mono,
          fontSize: 10,
          letterSpacing: 2,
          textTransform: "uppercase",
        }}
      >
        {label}
      </Text>
      <View style={{ backgroundColor: colors.border, flex: 1, height: 1 }} />
    </View>
  );
}

// ── Empty state (.empty-state) ─────────────────────────────

export function EmptyState({
  icon,
  title,
  description,
}: {
  icon: ReactNode;
  title: string;
  description?: string;
}) {
  return (
    <View style={{ alignItems: "center", justifyContent: "center", paddingHorizontal: 20, paddingVertical: 60 }}>
      <View style={{ marginBottom: 20, opacity: 0.4 }}>{icon}</View>
      <Text
        style={{
          color: colors.textMuted,
          fontFamily: fonts.mono,
          fontSize: 12,
          fontWeight: "700",
          letterSpacing: 2,
          marginBottom: 8,
          textAlign: "center",
          textTransform: "uppercase",
        }}
      >
        {title}
      </Text>
      {description ? (
        <Text
          style={{
            color: colors.textDim,
            fontSize: 13,
            lineHeight: 21,
            maxWidth: 260,
            textAlign: "center",
          }}
        >
          {description}
        </Text>
      ) : null}
    </View>
  );
}

// ── Card (.card) ───────────────────────────────────────────

export function Card({
  children,
  onPress,
  style,
}: {
  children: ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
}) {
  const base: ViewStyle = {
    backgroundColor: colors.bgCard,
    borderColor: colors.border,
    borderCurve: "continuous",
    borderRadius: radius.base,
    borderWidth: 1,
    padding: 16,
    ...style,
  };
  if (!onPress) return <View style={base}>{children}</View>;
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => ({
        ...base,
        backgroundColor: pressed ? colors.bgCardHover : colors.bgCard,
        borderColor: pressed ? colors.borderHover : colors.border,
      })}
    >
      {children}
    </Pressable>
  );
}

// ── Top bar (.top-bar) ─────────────────────────────────────

export function TopBar({
  onSettings,
  topInset = 0,
}: {
  onSettings: () => void;
  topInset?: number;
}) {
  return (
    <View
      style={{
        alignItems: "center",
        backgroundColor: colors.bg,
        borderBottomColor: colors.border,
        borderBottomWidth: 1,
        flexDirection: "row",
        justifyContent: "space-between",
        paddingBottom: 14,
        paddingHorizontal: 16,
        paddingTop: 14 + topInset,
      }}
    >
      <View style={{ alignItems: "center", flexDirection: "row", gap: 8 }}>
        <PhantomIcon size={18} color={colors.green} />
        <Text
          style={{
            color: colors.text,
            fontFamily: fonts.display,
            fontSize: 18,
            fontWeight: "700",
            letterSpacing: 2.7,
          }}
        >
          PHANTOM
        </Text>
      </View>
      <Pressable
        accessibilityLabel="Settings"
        accessibilityRole="button"
        onPress={onSettings}
        style={({ pressed }) => ({
          alignItems: "center",
          borderColor: pressed ? colors.borderHover : colors.border,
          borderCurve: "continuous",
          borderRadius: radius.base,
          borderWidth: 1,
          height: 36,
          justifyContent: "center",
          width: 36,
        })}
      >
        <SettingsIcon size={18} color={colors.textSecondary} />
      </Pressable>
    </View>
  );
}

// ── Pulse dot (.pulse-dot) ─────────────────────────────────

export function PulseDot({ color = colors.accent, size = 5 }: { color?: string; size?: number }) {
  const opacity = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 0.3, duration: 1000, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 1, duration: 1000, useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [opacity]);
  return (
    <Animated.View
      style={{ backgroundColor: color, borderRadius: size / 2, height: size, opacity, width: size }}
    />
  );
}

// ── E2E badge (.e2e-badge) ─────────────────────────────────

export function E2EBadge({ label = "E2E", icon }: { label?: string; icon?: ReactNode }) {
  return (
    <View
      style={{
        alignItems: "center",
        backgroundColor: colors.purpleBg,
        borderColor: colors.purpleBg,
        borderRadius: radius.base,
        borderWidth: 1,
        flexDirection: "row",
        gap: 4,
        paddingHorizontal: 6,
        paddingVertical: 2,
      }}
    >
      {icon}
      <Text
        style={{
          color: colors.purple,
          fontFamily: fonts.mono,
          fontSize: 9,
          fontWeight: "700",
          letterSpacing: 1.4,
          textTransform: "uppercase",
        }}
      >
        {label}
      </Text>
    </View>
  );
}
