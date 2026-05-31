import { Link } from "expo-router";
import type { ReactNode } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";

const colors = {
  accent: "#ff6b00",
  accentBg: "rgba(255, 107, 0, 0.1)",
  accentBorder: "rgba(255, 107, 0, 0.22)",
  bg: "#000000",
  card: "rgba(255, 255, 255, 0.035)",
  cardHover: "rgba(255, 255, 255, 0.065)",
  border: "rgba(255, 255, 255, 0.1)",
  borderHover: "rgba(255, 255, 255, 0.22)",
  danger: "#ef4444",
  dangerBg: "rgba(239, 68, 68, 0.12)",
  dangerBorder: "rgba(239, 68, 68, 0.34)",
  dim: "#4b5563",
  green: "#22c55e",
  greenBg: "rgba(34, 197, 94, 0.12)",
  greenBorder: "rgba(34, 197, 94, 0.28)",
  muted: "#6b7280",
  purple: "#8b5cf6",
  purpleBg: "rgba(139, 92, 246, 0.12)",
  purpleBorder: "rgba(139, 92, 246, 0.28)",
  secondary: "#9ca3af",
  text: "#ffffff",
} as const;

const mono = "SpaceMono_400Regular";
const radius = 2;

export function ScreenShell({ children }: { children: ReactNode }) {
  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={{ backgroundColor: colors.bg }}
      contentContainerStyle={{ gap: 16, padding: 16, paddingBottom: 72 }}
    >
      {children}
    </ScrollView>
  );
}

export function Hero({ eyebrow, title, body }: { eyebrow: string; title: string; body: string }) {
  return (
    <View style={{ gap: 10, paddingTop: 4 }}>
      <Text
        selectable
        style={{
          color: colors.accent,
          fontFamily: mono,
          fontSize: 10,
          fontWeight: "700",
          letterSpacing: 0,
          textTransform: "uppercase",
        }}
      >
        {eyebrow}
      </Text>
      <Text selectable style={{ color: colors.text, fontSize: 34, fontWeight: "800", letterSpacing: 0 }}>
        {title}
      </Text>
      <Text selectable style={{ color: colors.secondary, fontSize: 15, lineHeight: 22 }}>
        {body}
      </Text>
    </View>
  );
}

export function Panel({ children }: { children: ReactNode }) {
  return (
    <View
      style={{
        backgroundColor: colors.card,
        borderColor: colors.border,
        borderCurve: "continuous",
        borderRadius: radius,
        borderWidth: 1,
        gap: 12,
        padding: 16,
      }}
    >
      {children}
    </View>
  );
}

export function SectionHeader({ title, detail }: { title: string; detail: string }) {
  return (
    <View style={{ gap: 6 }}>
      <View style={{ alignItems: "center", flexDirection: "row", gap: 10 }}>
        <Text
          selectable
          style={{
            color: colors.secondary,
            fontFamily: mono,
            fontSize: 10,
            fontWeight: "700",
            letterSpacing: 0,
            textTransform: "uppercase",
          }}
        >
          {title}
        </Text>
        <View style={{ backgroundColor: colors.border, flex: 1, height: 1 }} />
      </View>
      <Text selectable style={{ color: colors.secondary, fontSize: 13, lineHeight: 19 }}>
        {detail}
      </Text>
    </View>
  );
}

export function StatusPill({
  label,
  tone = "neutral",
}: {
  label: string;
  tone?: "good" | "warn" | "danger" | "neutral";
}) {
  const toneColors = {
    danger: { background: colors.dangerBg, border: colors.dangerBorder, text: colors.danger },
    good: { background: colors.greenBg, border: colors.greenBorder, text: colors.green },
    neutral: { background: colors.card, border: colors.border, text: colors.secondary },
    warn: { background: colors.accentBg, border: colors.accentBorder, text: colors.accent },
  }[tone];

  return (
    <View
      style={{
        alignSelf: "flex-start",
        backgroundColor: toneColors.background,
        borderColor: toneColors.border,
        borderCurve: "continuous",
        borderRadius: radius,
        borderWidth: 1,
        minHeight: 28,
        justifyContent: "center",
        paddingHorizontal: 9,
      }}
    >
      <Text selectable style={{ color: toneColors.text, fontFamily: mono, fontSize: 10, fontWeight: "800" }}>
        {label}
      </Text>
    </View>
  );
}

export function SummaryStrip({
  items,
}: {
  items: readonly { label: string; value: string; tone?: "good" | "warn" | "danger" | "neutral" }[];
}) {
  return (
    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
      {items.map((item) => (
        <StatusPill key={`${item.label}:${item.value}`} label={`${item.label}: ${item.value}`} tone={item.tone} />
      ))}
    </View>
  );
}

export function FlowSteps({
  steps,
}: {
  steps: readonly { label: string; detail: string; status: string; tone?: "good" | "warn" | "danger" | "neutral" }[];
}) {
  return (
    <View style={{ gap: 8 }}>
      {steps.map((step, index) => (
        <View
          key={`${step.label}:${step.status}`}
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.025)",
            borderColor: colors.border,
            borderCurve: "continuous",
            borderRadius: radius,
            borderWidth: 1,
            flexDirection: "row",
            gap: 12,
            padding: 12,
          }}
        >
          <View
            style={{
              alignItems: "center",
              backgroundColor: colors.accentBg,
              borderColor: colors.accentBorder,
              borderCurve: "continuous",
              borderRadius: radius,
              borderWidth: 1,
              height: 28,
              justifyContent: "center",
              width: 28,
            }}
          >
            <Text selectable style={{ color: colors.accent, fontFamily: mono, fontSize: 12, fontWeight: "800" }}>
              {index + 1}
            </Text>
          </View>
          <View style={{ flex: 1, gap: 6 }}>
            <View style={{ alignItems: "flex-start", gap: 6 }}>
              <Text selectable style={{ color: colors.text, fontSize: 14, fontWeight: "800" }}>
                {step.label}
              </Text>
              <StatusPill label={step.status} tone={step.tone ?? "neutral"} />
            </View>
            <Text selectable style={{ color: colors.secondary, fontSize: 13, lineHeight: 18 }}>
              {step.detail}
            </Text>
          </View>
        </View>
      ))}
    </View>
  );
}

export function ActionCluster({ children }: { children: ReactNode }) {
  return (
    <View style={{ gap: 8 }}>
      {children}
    </View>
  );
}

export function KeyValue({ label, value }: { label: string; value: string }) {
  return (
    <View style={{ gap: 4 }}>
      <Text selectable style={{ color: colors.muted, fontSize: 12, fontWeight: "700" }}>
        {label}
      </Text>
      <Text selectable style={{ color: colors.text, fontSize: 15, lineHeight: 21 }}>
        {value}
      </Text>
    </View>
  );
}

export function PhantomTopBar({ onSettings, settingsHref = "/security" }: { onSettings?: () => void; settingsHref?: string }) {
  const settingsButton = <TopBarSettingsButton onPress={onSettings} />;

  return (
    <View
      style={{
        alignItems: "center",
        borderBottomColor: colors.border,
        borderBottomWidth: 1,
        flexDirection: "row",
        justifyContent: "space-between",
        minHeight: 52,
        paddingBottom: 12,
      }}
    >
      <View style={{ alignItems: "center", flexDirection: "row", gap: 8 }}>
        <View
          style={{
            backgroundColor: colors.green,
            borderRadius: 999,
            height: 6,
            width: 6,
          }}
        />
        <Text selectable style={{ color: colors.text, fontFamily: mono, fontSize: 18, fontWeight: "800" }}>
          PHANTOM
        </Text>
      </View>
      {onSettings ? settingsButton : (
        <Link href={settingsHref as never} asChild>
          {settingsButton}
        </Link>
      )}
    </View>
  );
}

function TopBarSettingsButton({ onPress }: { onPress?: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => ({
        alignItems: "center",
        backgroundColor: pressed ? colors.cardHover : colors.bg,
        borderColor: colors.border,
        borderCurve: "continuous",
        borderRadius: radius,
        borderWidth: 1,
        height: 36,
        justifyContent: "center",
        width: 36,
      })}
    >
      <Text selectable style={{ color: colors.secondary, fontFamily: mono, fontSize: 18, fontWeight: "700" }}>
        ...
      </Text>
    </Pressable>
  );
}

export function EmptyState({ title, detail }: { title: string; detail: string }) {
  return (
    <View
      style={{
        alignItems: "center",
        borderColor: colors.border,
        borderCurve: "continuous",
        borderRadius: radius,
        borderWidth: 1,
        gap: 10,
        justifyContent: "center",
        minHeight: 178,
        padding: 22,
      }}
    >
      <View
        style={{
          alignItems: "center",
          backgroundColor: colors.card,
          borderColor: colors.border,
          borderCurve: "continuous",
          borderRadius: 999,
          borderWidth: 1,
          height: 58,
          justifyContent: "center",
          width: 58,
        }}
      >
        <Text selectable style={{ color: colors.text, fontFamily: mono, fontSize: 22, fontWeight: "800" }}>
          P
        </Text>
      </View>
      <Text selectable style={{ color: colors.text, fontSize: 18, fontWeight: "800", textAlign: "center" }}>
        {title}
      </Text>
      <Text selectable style={{ color: colors.secondary, fontSize: 13, lineHeight: 19, textAlign: "center" }}>
        {detail}
      </Text>
    </View>
  );
}

export function SessionCard({
  label,
  meta,
  timer,
  tone = "warn",
  href,
}: {
  label: string;
  meta: string;
  timer: string;
  tone?: "good" | "warn" | "danger" | "neutral";
  href: string;
}) {
  const dot = {
    danger: colors.danger,
    good: colors.green,
    neutral: colors.muted,
    warn: colors.accent,
  }[tone];

  return (
    <Link href={href as never} asChild>
      <Pressable
        accessibilityRole="button"
        style={({ pressed }) => ({
          backgroundColor: pressed ? colors.cardHover : colors.card,
          borderColor: pressed ? colors.borderHover : colors.border,
          borderCurve: "continuous",
          borderRadius: radius,
          borderWidth: 1,
          gap: 10,
          minHeight: 104,
          padding: 16,
        })}
      >
        <View style={{ alignItems: "center", flexDirection: "row", gap: 8 }}>
          <View style={{ backgroundColor: dot, borderRadius: 999, height: 6, width: 6 }} />
          <Text
            selectable
            style={{
              color: colors.text,
              fontFamily: mono,
              fontSize: 11,
              fontWeight: "800",
              letterSpacing: 0,
              textTransform: "uppercase",
            }}
          >
            {label}
          </Text>
        </View>
        <Text selectable style={{ color: colors.secondary, fontSize: 13, lineHeight: 19 }}>
          {meta}
        </Text>
        <View style={{ alignItems: "center", flexDirection: "row", justifyContent: "space-between" }}>
          <Text selectable style={{ color: colors.accent, fontFamily: mono, fontSize: 12, fontWeight: "800" }}>
            {timer}
          </Text>
          <Text selectable style={{ color: colors.muted, fontFamily: mono, fontSize: 16, fontWeight: "800" }}>
            -&gt;
          </Text>
        </View>
      </Pressable>
    </Link>
  );
}

export function RouteButton({ href, label, detail }: { href: string; label: string; detail: string }) {
  return (
    <Link href={href as never} asChild>
      <Pressable
        accessibilityRole="button"
        style={({ pressed }) => ({
          alignItems: "center",
          backgroundColor: pressed ? colors.cardHover : colors.card,
          borderColor: pressed ? colors.borderHover : colors.border,
          borderCurve: "continuous",
          borderRadius: radius,
          borderWidth: 1,
          flexDirection: "row",
          gap: 8,
          justifyContent: "space-between",
          minHeight: 74,
          paddingHorizontal: 14,
          paddingVertical: 12,
        })}
      >
        <View style={{ flex: 1, gap: 5, paddingRight: 10 }}>
          <Text style={{ color: colors.text, fontSize: 16, fontWeight: "800" }}>
            {label}
          </Text>
          <Text style={{ color: colors.secondary, fontSize: 13, lineHeight: 18 }}>
            {detail}
          </Text>
        </View>
        <View
          style={{
            alignItems: "center",
            backgroundColor: colors.bg,
            borderColor: colors.border,
            borderCurve: "continuous",
            borderRadius: radius,
            borderWidth: 1,
            justifyContent: "center",
            minHeight: 32,
            paddingHorizontal: 10,
          }}
        >
          <Text style={{ color: colors.accent, fontFamily: mono, fontSize: 11, fontWeight: "800" }}>
            Open
          </Text>
        </View>
      </Pressable>
    </Link>
  );
}

export function ActionButton({ label, detail, onPress }: { label: string; detail: string; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        backgroundColor: pressed ? "#e5e5e5" : colors.text,
        borderColor: colors.text,
        borderCurve: "continuous",
        borderRadius: radius,
        borderWidth: 1,
        gap: 6,
        padding: 14,
      })}
    >
      <Text selectable style={{ color: colors.bg, fontFamily: mono, fontSize: 12, fontWeight: "800", textTransform: "uppercase" }}>
        {label}
      </Text>
      <Text selectable style={{ color: "#222222", fontSize: 13, lineHeight: 19 }}>
        {detail}
      </Text>
    </Pressable>
  );
}

export function CompactActionButton({
  label,
  detail,
  onPress,
  actionLabel = "Mark",
}: {
  label: string;
  detail: string;
  onPress: () => void;
  actionLabel?: string;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => ({
        alignItems: "center",
        backgroundColor: pressed ? colors.cardHover : colors.card,
        borderColor: colors.border,
        borderCurve: "continuous",
        borderRadius: radius,
        borderWidth: 1,
        flexDirection: "row",
        gap: 10,
        justifyContent: "space-between",
        minHeight: 54,
        paddingHorizontal: 12,
        paddingVertical: 10,
      })}
    >
      <View style={{ flex: 1, gap: 3 }}>
        <Text selectable style={{ color: colors.text, fontSize: 14, fontWeight: "800" }}>
          {label}
        </Text>
        <Text selectable style={{ color: colors.secondary, fontSize: 12, lineHeight: 16 }}>
          {detail}
        </Text>
      </View>
      <Text selectable style={{ color: colors.accent, fontFamily: mono, fontSize: 11, fontWeight: "800" }}>
        {actionLabel}
      </Text>
    </Pressable>
  );
}
