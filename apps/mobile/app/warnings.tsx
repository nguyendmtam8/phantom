import { useCallback, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Stack, router, useFocusEffect } from "expo-router";

import { Btn, Card, EmptyState, SectionLabel } from "@/ui/components";
import { ArrowLeftIcon, ShieldCheckIcon, ShieldIcon, WarningIcon } from "@/ui/icons";
import { colors, fonts, radius } from "@/ui/theme";
import { useT, type TKey } from "@/i18n";
import {
  acknowledgeWarning,
  loadContactWarnings,
  resolveWarning,
  type ContactWarningItem,
} from "@/lib/contactWarnings";

// Phase 6: contact-warning inbox. Surfaces device/key-change events for your
// contacts (from the device-lifecycle WS fanout) with local acknowledge/resolve.

type T = (key: TKey, vars?: Record<string, string | number>) => string;

const TITLE_KEY: Record<string, TKey> = {
  new_device_linked: "session.lifecycle_warning_new_device",
  device_revoked: "session.lifecycle_warning_device_revoked",
  device_lost: "session.lifecycle_warning_device_lost",
  account_reset: "session.lifecycle_warning_account_reset",
  account_reset_required: "session.lifecycle_warning_account_reset_required",
};

function titleOf(t: T, it: ContactWarningItem): string {
  return t(TITLE_KEY[it.warning.warning] ?? "session.lifecycle_warning_account_reset");
}

function describe(t: T, it: ContactWarningItem): string {
  const who = t("warnings.who", { id: it.account_id.slice(0, 8) });
  switch (it.warning.warning) {
    case "new_device_linked":
      return t("warnings.desc_new_device", { who });
    case "device_revoked":
      return t("warnings.desc_device_revoked", { who });
    case "device_lost":
      return t("warnings.desc_device_lost", { who });
    default:
      return t("warnings.desc_account_reset", { who });
  }
}

function tone(sev: string): "neutral" | "warn" | "danger" {
  return sev === "critical" ? "danger" : sev === "warning" ? "warn" : "neutral";
}

export default function WarningsScreen() {
  const t = useT();
  const [items, setItems] = useState<ContactWarningItem[]>([]);

  const refresh = useCallback(() => {
    loadContactWarnings().then(setItems).catch(() => setItems([]));
  }, []);

  useFocusEffect(useCallback(() => refresh(), [refresh]));

  const onVerify = useCallback(
    async (it: ContactWarningItem) => {
      await acknowledgeWarning(it.event_hash);
      router.push("/verify" as never);
    },
    [],
  );

  const onResolve = useCallback(
    async (it: ContactWarningItem) => {
      const resolution = it.warning.warning === "device_lost" ? "reviewed_lost_device" : "removed_revoked_device";
      await resolveWarning(it.event_hash, resolution);
      refresh();
    },
    [refresh],
  );

  const onSeen = useCallback(
    async (it: ContactWarningItem) => {
      await acknowledgeWarning(it.event_hash);
      refresh();
    },
    [refresh],
  );

  const active = items.filter((it) => !it.resolved_at);
  const resolved = items.filter((it) => it.resolved_at);

  return (
    <SafeAreaView edges={["top"]} style={{ backgroundColor: colors.bg, flex: 1 }}>
      <Stack.Screen options={{ headerShown: false }} />
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 48 }}>
        {/* Header */}
        <View style={{ alignItems: "center", flexDirection: "row", gap: 8, marginBottom: 16 }}>
          <Pressable
            accessibilityLabel={t("common.back")}
            accessibilityRole="button"
            onPress={() => router.back()}
            style={({ pressed }) => ({
              alignItems: "center",
              borderColor: pressed ? colors.borderHover : colors.border,
              borderRadius: radius.base,
              borderWidth: 1,
              height: 36,
              justifyContent: "center",
              width: 36,
            })}
          >
            <ArrowLeftIcon size={18} color={colors.text} />
          </Pressable>
          <Text style={{ color: colors.text, fontFamily: fonts.display, fontSize: 16, fontWeight: "700", letterSpacing: 1 }}>
            {t("warnings.title")}
          </Text>
        </View>

        {/* Hero */}
        <View style={{ marginBottom: 24 }}>
          <Text style={{ color: colors.accent, fontFamily: fonts.mono, fontSize: 10, letterSpacing: 2, marginBottom: 8, textTransform: "uppercase" }}>
            {t("warnings.eyebrow")}
          </Text>
          <Text style={{ color: colors.text, fontFamily: fonts.display, fontSize: 22, fontWeight: "700", lineHeight: 28, marginBottom: 8 }}>
            {t("warnings.title")}
          </Text>
          <Text style={{ color: colors.textSecondary, fontFamily: fonts.body, fontSize: 13, lineHeight: 19 }}>
            {t("warnings.hero_body")}
          </Text>
        </View>

        {/* Active */}
        <SectionLabel label={t("warnings.section_active")} />
        <Text style={{ color: colors.textMuted, fontFamily: fonts.body, fontSize: 12, lineHeight: 17, marginBottom: 12 }}>
          {t("warnings.active_count", { n: active.length })}
        </Text>
        {active.length === 0 ? (
          <EmptyState
            icon={<ShieldCheckIcon size={48} color={colors.textMuted} />}
            title={t("warnings.none_active")}
          />
        ) : (
          <View style={{ gap: 8 }}>
            {active.map((it) => {
              const verifyAction = it.ui.action === "verify_new_device" || it.ui.action === "reverify_account";
              return (
                <Card key={it.event_hash} style={{ gap: 12 }}>
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                    <Pill label={it.warning.severity} tone={tone(it.warning.severity)} />
                    <Text style={{ color: colors.text, fontFamily: fonts.bodySemiBold, fontSize: 14, fontWeight: "800", flexShrink: 1 }}>
                      {titleOf(t, it)}
                    </Text>
                  </View>
                  <Text style={{ color: colors.textSecondary, fontFamily: fonts.body, fontSize: 13, lineHeight: 19 }}>
                    {describe(t, it)}
                  </Text>
                  <Field label={t("warnings.device_label")} value={it.target_device_id} />
                  {verifyAction ? (
                    <Btn
                      label={t("session.lifecycle_warning_action_verify_new_device")}
                      variant="accent"
                      onPress={() => onVerify(it)}
                      icon={<ShieldCheckIcon size={16} color="#000000" />}
                    />
                  ) : (
                    <Btn
                      label={t("warnings.acknowledge")}
                      variant="outline"
                      onPress={() => onResolve(it)}
                      icon={<ShieldIcon size={16} color={colors.text} />}
                    />
                  )}
                  <Text style={{ color: colors.textDim, fontFamily: fonts.mono, fontSize: 9, letterSpacing: 0.5, lineHeight: 14 }}>
                    {verifyAction ? t("warnings.verify_detail") : t("warnings.acknowledge_detail")}
                  </Text>
                  {!it.seen_at && (
                    <Pressable accessibilityRole="button" onPress={() => onSeen(it)}>
                      <Text style={{ color: colors.textMuted, fontFamily: fonts.mono, fontSize: 10, fontWeight: "700", letterSpacing: 1.2, textTransform: "uppercase" }}>
                        {t("warnings.mark_seen")}
                      </Text>
                    </Pressable>
                  )}
                </Card>
              );
            })}
          </View>
        )}

        {/* Resolved */}
        {resolved.length > 0 && (
          <View style={{ marginTop: 24 }}>
            <SectionLabel label={t("warnings.section_resolved")} />
            <Text style={{ color: colors.textMuted, fontFamily: fonts.body, fontSize: 12, lineHeight: 17, marginBottom: 12 }}>
              {t("warnings.resolved_count", { n: resolved.length })}
            </Text>
            <View style={{ gap: 8 }}>
              {resolved.map((it) => (
                <Card key={it.event_hash} style={{ gap: 12 }}>
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                    <Pill label={t("warnings.resolved_pill")} tone="good" icon={<ShieldCheckIcon size={12} color={colors.green} />} />
                    <Text style={{ color: colors.textSecondary, fontFamily: fonts.body, fontSize: 13, flexShrink: 1 }}>
                      {titleOf(t, it)}
                    </Text>
                  </View>
                  <Field label={t("warnings.device_label")} value={it.target_device_id} />
                </Card>
              ))}
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <View style={{ gap: 4 }}>
      <Text style={{ color: colors.textMuted, fontFamily: fonts.mono, fontSize: 9, letterSpacing: 1.5, textTransform: "uppercase" }}>
        {label}
      </Text>
      <Text style={{ color: colors.text, fontFamily: fonts.mono, fontSize: 12, lineHeight: 18 }} selectable>
        {value}
      </Text>
    </View>
  );
}

function Pill({ label, tone, icon }: { label: string; tone: "good" | "warn" | "danger" | "neutral"; icon?: React.ReactNode }) {
  const map = {
    good: { fg: colors.green, bg: colors.greenBg, border: colors.green },
    warn: { fg: colors.accent, bg: colors.accentBg, border: colors.accentBorder },
    danger: { fg: colors.danger, bg: colors.dangerBg, border: colors.dangerBorder },
    neutral: { fg: colors.textSecondary, bg: colors.bgCard, border: colors.border },
  }[tone];
  return (
    <View
      style={{
        alignItems: "center",
        alignSelf: "flex-start",
        backgroundColor: map.bg,
        borderColor: map.border,
        borderRadius: radius.base,
        borderWidth: 1,
        flexDirection: "row",
        gap: 4,
        paddingHorizontal: 8,
        paddingVertical: 4,
      }}
    >
      {icon}
      <Text style={{ color: map.fg, fontFamily: fonts.mono, fontSize: 9, fontWeight: "700", letterSpacing: 1.2, textTransform: "uppercase" }}>
        {label}
      </Text>
    </View>
  );
}
