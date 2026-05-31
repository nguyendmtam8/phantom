import { useCallback, useEffect, useState } from "react";
import { Alert, Linking, Pressable, ScrollView, Switch, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Stack, router } from "expo-router";
import Constants from "expo-constants";

import { API_BASE } from "@/config/env";

import { Btn, SectionLabel } from "@/ui/components";
import {
  ArrowLeftIcon,
  KeyIcon,
  ShieldCheckIcon,
  ShieldIcon,
  WarningIcon,
} from "@/ui/icons";
import { colors, fonts, radius } from "@/ui/theme";
import { useI18n } from "@/i18n";
import { api, auth } from "@/state/phantom";
import { setOnboarded } from "@/lib/prefs";
import {
  clearVoiceLayout,
  getAlwaysRelayCached,
  getPushToTalkCached,
  getVadThresholdCached,
  setAlwaysRelay,
  setPushToTalk,
  setVadThreshold,
  VAD_PRESETS,
  warmCallSettings,
} from "@/lib/callSettings";

const VERSION = Constants.expoConfig?.version ?? "1.0.0";

// Crypto summary — fixed English list (the Mini App hardcodes it likewise),
// adapted to what's true on the native client.
const SECURITY_LINES = [
  "ECDH P-256 + HKDF-SHA-256 key exchange",
  "AES-256-GCM (96-bit IV, 128-bit tag)",
  "Sender Keys group E2E with forward-secrecy rotation",
  "DTLS-SRTP media with SAS MITM verification",
  "Attachment size-padding (Padme)",
  "EXIF strip on images before send",
  "SDP private-IP sanitizer",
  "HMAC-SHA1 dynamic TURN credentials + TURNS/TLS",
  "App-owned identity — no phone number, no Telegram",
  "Private keys held in device secure storage only",
];

const CANARY_OVERDUE_DAYS = 14;

type Health = {
  ok: boolean;
  checks?: { db?: boolean; redis?: boolean };
  canary?: { statement: string; asOf: string; expectedNextUpdate: string };
};

export default function SettingsScreen() {
  const { t, lang, setLang } = useI18n();
  const [health, setHealth] = useState<Health | "loading" | "error">("loading");
  const [alwaysRelay, setRelayState] = useState(getAlwaysRelayCached());
  const [ptt, setPttState] = useState(getPushToTalkCached());
  const [vad, setVadState] = useState(getVadThresholdCached());
  const [reonboard, setReonboard] = useState(false);

  useEffect(() => {
    let alive = true;
    (async () => {
      const s = await warmCallSettings();
      if (alive) {
        setRelayState(s.alwaysRelay);
        setPttState(s.pushToTalk);
        setVadState(s.vadThreshold);
      }
      try {
        const h = await api.request<Health>("GET", "/api/health");
        if (alive) setHealth(h);
      } catch {
        if (alive) setHealth("error");
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const toggleRelay = useCallback((v: boolean) => {
    setRelayState(v);
    void setAlwaysRelay(v);
  }, []);
  const togglePtt = useCallback((v: boolean) => {
    setPttState(v);
    void setPushToTalk(v);
  }, []);
  const pickVad = useCallback((v: number) => {
    setVadState(v);
    void setVadThreshold(v);
  }, []);

  const onResetOnboarding = useCallback(() => {
    setReonboard(true);
    void (async () => {
      await setOnboarded(false);
      router.replace("/onboarding");
    })();
  }, []);

  const onResetIdentity = useCallback(() => {
    Alert.alert(t("settings.reset_identity"), t("settings.reset_identity_confirm"), [
      { text: t("common.cancel"), style: "cancel" },
      {
        text: t("settings.reset_identity"),
        style: "destructive",
        onPress: async () => {
          await auth.clearAll();
          router.replace("/");
        },
      },
    ]);
  }, [t]);

  const onDeleteAccount = useCallback(() => {
    Alert.alert(t("settings.delete_account"), t("settings.delete_account_confirm"), [
      { text: t("common.cancel"), style: "cancel" },
      {
        text: t("settings.delete_account"),
        style: "destructive",
        onPress: async () => {
          // Only wipe local identity if the server actually deleted the account.
          try {
            await api.deleteAccount();
          } catch (e) {
            Alert.alert(t("settings.delete_account"), e instanceof Error ? e.message : String(e));
            return;
          }
          await auth.clearAll();
          router.replace("/");
        },
      },
    ]);
  }, [t]);

  const canary = typeof health === "object" ? health.canary : undefined;
  const cs = canaryStatus(canary);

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
            {t("settings.title")}
          </Text>
        </View>

        {/* Language */}
        <SectionLabel label={t("settings.language")} />
        <View style={{ flexDirection: "row", gap: 8, marginBottom: 20 }}>
          {(["en", "ru"] as const).map((code) => {
            const active = lang === code;
            return (
              <Pressable
                key={code}
                accessibilityRole="button"
                onPress={() => setLang(code)}
                style={{
                  alignItems: "center",
                  backgroundColor: active ? colors.accentBg : colors.bgCard,
                  borderColor: active ? colors.accentBorder : colors.border,
                  borderRadius: radius.base,
                  borderWidth: 1,
                  flex: 1,
                  paddingVertical: 12,
                }}
              >
                <Text style={{ color: active ? colors.accent : colors.textSecondary, fontFamily: fonts.mono, fontSize: 13, fontWeight: "700", letterSpacing: 2 }}>
                  {code.toUpperCase()}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* About */}
        <SectionLabel label={t("settings.about")} />
        <View style={{ flexDirection: "row", gap: 8 }}>
          <InfoCell label={t("settings.version")}>
            <Text style={{ color: colors.text, fontFamily: fonts.mono, fontSize: 13 }}>{VERSION}</Text>
          </InfoCell>
          <InfoCell label={t("settings.server")}>
            {health === "loading" ? (
              <Text style={{ color: colors.textDim, fontFamily: fonts.mono, fontSize: 13 }}>…</Text>
            ) : health === "error" ? (
              <Text style={{ color: colors.danger, fontFamily: fonts.mono, fontSize: 13 }}>{t("settings.server.offline")}</Text>
            ) : (
              <Text style={{ color: health.ok ? colors.green : colors.danger, fontFamily: fonts.mono, fontSize: 13 }}>
                {health.ok ? t("settings.server.online") : t("settings.server.degraded")}
              </Text>
            )}
          </InfoCell>
        </View>
        {typeof health === "object" && (
          <Text style={{ color: colors.textDim, fontFamily: fonts.mono, fontSize: 10, letterSpacing: 1, marginTop: 8 }}>
            DB {health.checks?.db ? "OK" : "DOWN"} · REDIS {health.checks?.redis ? "OK" : "DOWN"}
          </Text>
        )}

        {/* Security */}
        <View style={{ marginTop: 20 }}>
          <SectionLabel label={t("settings.security")} />
          <View style={{ borderColor: colors.border, borderRadius: radius.base, borderWidth: 1, gap: 4, padding: 12 }}>
            {SECURITY_LINES.map((line) => (
              <Text key={line} style={{ color: colors.textSecondary, fontFamily: fonts.mono, fontSize: 10, letterSpacing: 0.3, lineHeight: 16 }}>
                · {line}
              </Text>
            ))}
          </View>
        </View>

        {/* Identity verification + contact warnings */}
        <View style={{ marginTop: 20 }}>
          <SectionLabel label={t("settings.identity_verification")} />
          <View style={{ gap: 8 }}>
            <Btn label={t("settings.identity_verification")} variant="outline" small onPress={() => router.push("/verify")} icon={<ShieldCheckIcon size={14} color={colors.text} />} />
            <Btn label={t("settings.contact_warnings")} variant="outline" small onPress={() => router.push("/warnings")} icon={<WarningIcon size={14} color={colors.text} />} />
          </View>
        </View>

        {/* Warrant canary */}
        <View style={{ marginTop: 20 }}>
          <View style={{ alignItems: "center", flexDirection: "row", gap: 6, marginBottom: 12 }}>
            <WarningIcon size={12} color={colors.textMuted} />
            <Text style={{ color: colors.textMuted, fontFamily: fonts.mono, fontSize: 10, letterSpacing: 2, textTransform: "uppercase" }}>
              {t("settings.canary")}
            </Text>
          </View>
          <View
            style={{
              backgroundColor: cs.state === "ok" ? colors.greenBg : "rgba(255,107,0,0.05)",
              borderColor: cs.state === "ok" ? colors.green : cs.state === "stale" ? colors.accent : colors.danger,
              borderRadius: radius.base,
              borderWidth: 1,
              padding: 12,
            }}
          >
            {typeof health !== "object" ? (
              <Text style={{ color: colors.textDim, fontFamily: fonts.mono, fontSize: 10 }}>…</Text>
            ) : cs.state === "missing" ? (
              <Text style={{ color: colors.danger, fontFamily: fonts.mono, fontSize: 10, lineHeight: 16 }}>{t("settings.canary.missing")}</Text>
            ) : cs.state === "stale" ? (
              <Text style={{ color: colors.accent, fontFamily: fonts.mono, fontSize: 10, lineHeight: 16 }}>{t("settings.canary.overdue", { days: cs.daysAgo ?? 0 })}</Text>
            ) : (
              canary && (
                <>
                  <View style={{ alignItems: "center", flexDirection: "row", gap: 6, marginBottom: 6 }}>
                    <ShieldCheckIcon size={12} color={colors.green} />
                    <Text style={{ color: colors.green, fontFamily: fonts.mono, fontSize: 10, letterSpacing: 0.5 }}>{t("settings.canary.active", { date: canary.asOf })}</Text>
                  </View>
                  <Text style={{ color: colors.textSecondary, fontFamily: fonts.body, fontSize: 12, lineHeight: 17 }}>{canary.statement}</Text>
                  <Text style={{ color: colors.textDim, fontFamily: fonts.mono, fontSize: 9, marginTop: 6 }}>{t("settings.canary.next", { date: canary.expectedNextUpdate })}</Text>
                </>
              )
            )}
          </View>
        </View>

        {/* Calls */}
        <View style={{ marginTop: 20 }}>
          <SectionLabel label={t("settings.calls")} />
          <ToggleRow icon={<ShieldIcon size={14} color={colors.textSecondary} />} label={t("settings.always_relay")} hint={t("settings.always_relay_hint")} value={alwaysRelay} onChange={toggleRelay} />
          <View style={{ height: 10 }} />
          <ToggleRow icon={<KeyIcon size={14} color={colors.textSecondary} />} label={t("settings.push_to_talk")} hint={t("settings.push_to_talk_hint")} value={ptt} onChange={togglePtt} />

          <Text style={{ color: colors.textSecondary, fontFamily: fonts.mono, fontSize: 10, letterSpacing: 1, marginBottom: 8, marginTop: 16 }}>
            {t("settings.vad")} · {vad.toFixed(3)}
          </Text>
          <View style={{ flexDirection: "row", gap: 8 }}>
            {(
              [
                { v: VAD_PRESETS.sensitive, label: t("settings.vad_sensitive") },
                { v: VAD_PRESETS.balanced, label: t("settings.vad_balanced") },
                { v: VAD_PRESETS.strict, label: t("settings.vad_strict") },
              ] as const
            ).map((p) => {
              const active = Math.abs(vad - p.v) < 0.001;
              return (
                <Pressable
                  key={p.v}
                  accessibilityRole="button"
                  onPress={() => pickVad(p.v)}
                  style={{
                    alignItems: "center",
                    backgroundColor: active ? colors.accentBg : colors.bgCard,
                    borderColor: active ? colors.accentBorder : colors.border,
                    borderRadius: radius.base,
                    borderWidth: 1,
                    flex: 1,
                    paddingVertical: 10,
                  }}
                >
                  <Text style={{ color: active ? colors.accent : colors.textSecondary, fontFamily: fonts.mono, fontSize: 10, fontWeight: "700", letterSpacing: 1 }}>
                    {p.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
          <Text style={{ color: colors.textDim, fontFamily: fonts.mono, fontSize: 9, letterSpacing: 0.5, lineHeight: 14, marginTop: 8 }}>
            {t("settings.vad_hint")}
          </Text>
        </View>

        {/* Storage */}
        <View style={{ marginTop: 20 }}>
          <SectionLabel label={t("settings.storage")} />
          <View style={{ gap: 8 }}>
            <Btn label={t("settings.clear_voice_layout")} variant="outline" small onPress={() => void clearVoiceLayout()} />
            <Btn label={reonboard ? t("settings.restarting") : t("settings.reset_onboarding")} variant="outline" small disabled={reonboard} onPress={onResetOnboarding} />
          </View>
        </View>

        {/* Legal */}
        <View style={{ marginTop: 20 }}>
          <SectionLabel label={t("settings.legal")} />
          <View style={{ gap: 8 }}>
            <Btn label={t("settings.privacy_policy")} variant="outline" small onPress={() => void Linking.openURL(`${API_BASE}/privacy`)} />
            <Btn label={t("settings.terms")} variant="outline" small onPress={() => void Linking.openURL(`${API_BASE}/terms`)} />
          </View>
        </View>

        {/* Danger zone */}
        <View style={{ borderColor: colors.dangerBorder, borderRadius: radius.base, borderWidth: 1, marginTop: 24, padding: 16 }}>
          <Text style={{ color: colors.danger, fontFamily: fonts.mono, fontSize: 10, fontWeight: "700", letterSpacing: 2, marginBottom: 12, textTransform: "uppercase" }}>
            {t("settings.danger_zone")}
          </Text>
          <Btn label={t("settings.reset_identity")} variant="danger" onPress={onResetIdentity} />
          <Text style={{ color: colors.textDim, fontFamily: fonts.body, fontSize: 11, lineHeight: 16, marginTop: 12 }}>
            {t("settings.reset_identity_note")}
          </Text>
          <View style={{ height: 16 }} />
          <Btn label={t("settings.delete_account")} variant="danger" onPress={onDeleteAccount} />
          <Text style={{ color: colors.textDim, fontFamily: fonts.body, fontSize: 11, lineHeight: 16, marginTop: 12 }}>
            {t("settings.delete_account_note")}
          </Text>
        </View>

        {/* Footer */}
        <Text style={{ color: colors.textDim, fontFamily: fonts.mono, fontSize: 9, letterSpacing: 2, marginTop: 24, textAlign: "center", textTransform: "uppercase" }}>
          {t("app.tagline")}
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function InfoCell({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <View style={{ borderColor: colors.border, borderRadius: radius.base, borderWidth: 1, flex: 1, gap: 8, padding: 12 }}>
      <Text style={{ color: colors.textMuted, fontFamily: fonts.mono, fontSize: 9, letterSpacing: 1.5, textTransform: "uppercase" }}>{label}</Text>
      {children}
    </View>
  );
}

function ToggleRow({
  icon,
  label,
  hint,
  value,
  onChange,
}: {
  icon: React.ReactNode;
  label: string;
  hint?: string;
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <View>
      <View
        style={{
          alignItems: "center",
          borderColor: colors.border,
          borderRadius: radius.base,
          borderWidth: 1,
          flexDirection: "row",
          justifyContent: "space-between",
          minHeight: 50,
          paddingHorizontal: 12,
          paddingVertical: 6,
        }}
      >
        <View style={{ alignItems: "center", flexDirection: "row", gap: 8 }}>
          {icon}
          <Text style={{ color: colors.text, fontFamily: fonts.bodyMedium, fontSize: 13 }}>{label}</Text>
        </View>
        <Switch value={value} onValueChange={onChange} trackColor={{ false: "#3f3f46", true: colors.accent }} thumbColor="#ffffff" />
      </View>
      {hint ? (
        <Text style={{ color: colors.textDim, fontFamily: fonts.mono, fontSize: 9, letterSpacing: 0.5, lineHeight: 14, marginTop: 6, paddingHorizontal: 2 }}>
          {hint}
        </Text>
      ) : null}
    </View>
  );
}

function canaryStatus(c?: Health["canary"]): { state: "ok" | "stale" | "missing"; daysAgo?: number } {
  if (!c || !c.statement || !c.asOf) return { state: "missing" };
  const asOf = Date.parse(c.asOf);
  if (Number.isNaN(asOf)) return { state: "missing" };
  const next = c.expectedNextUpdate ? Date.parse(c.expectedNextUpdate) : NaN;
  const daysAgo = Math.floor((Date.now() - asOf) / (24 * 3600 * 1000));
  const stale = (!Number.isNaN(next) && Date.now() > next) || daysAgo > CANARY_OVERDUE_DAYS * 30;
  return { state: stale ? "stale" : "ok", daysAgo };
}
