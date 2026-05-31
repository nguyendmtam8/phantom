import { useCallback, useState, type ComponentType } from "react";
import { Pressable, ScrollView, Switch, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

import { Btn, SectionLabel } from "@/ui/components";
import {
  ArrowLeftIcon,
  ChatIcon,
  FlameIcon,
  LockIcon,
  PhoneIcon,
  PlusIcon,
  ShieldCheckIcon,
  VideoIcon,
  type IconProps,
} from "@/ui/icons";
import { colors, fonts, radius } from "@/ui/theme";
import { useT, type TKey } from "@/i18n";
import { api } from "@/state/phantom";
import type { SessionType } from "@shared/apiClient";

const TYPES: readonly { value: SessionType; Icon: ComponentType<IconProps>; labelKey: TKey }[] = [
  { value: "chat", Icon: ChatIcon, labelKey: "create.type.chat" },
  { value: "call", Icon: PhoneIcon, labelKey: "create.type.call" },
  { value: "group", Icon: VideoIcon, labelKey: "create.type.video" },
];

const DURATIONS: readonly { minutes: number; label: string }[] = [
  { minutes: 15, label: "15M" },
  { minutes: 30, label: "30M" },
  { minutes: 60, label: "1H" },
  { minutes: 120, label: "2H" },
  { minutes: 240, label: "4H" },
];

export default function NewSessionScreen() {
  const t = useT();
  const [type, setType] = useState<SessionType>("chat");
  const [durationMin, setDurationMin] = useState(60);
  const [maxParticipants, setMaxParticipants] = useState(4);
  const [e2e, setE2e] = useState(true);
  const [autoDestroy, setAutoDestroy] = useState(true);
  const [verifiedRequired, setVerifiedRequired] = useState(false);
  const [inviteCode, setInviteCode] = useState("");
  const [busy, setBusy] = useState<null | "create" | "join">(null);
  const [error, setError] = useState<string | null>(null);

  const onCreate = useCallback(async () => {
    if (busy) return;
    setError(null);
    setBusy("create");
    try {
      const res = await api.createSession({
        type,
        ttl_sec: durationMin * 60,
        max_participants: maxParticipants,
        security_mode: verifiedRequired ? "verified_required" : "standard",
      });
      router.replace(`/chat?id=${res.session.id}`);
    } catch (e) {
      setError(messageOf(e));
    } finally {
      setBusy(null);
    }
  }, [busy, type, durationMin, maxParticipants, verifiedRequired]);

  const onJoin = useCallback(async () => {
    const code = inviteCode.trim();
    if (!code || busy) return;
    setError(null);
    setBusy("join");
    try {
      const res = await api.joinByInvite(code);
      router.replace(`/chat?id=${res.session.id}`);
    } catch (e) {
      setError(messageOf(e));
    } finally {
      setBusy(null);
    }
  }, [busy, inviteCode]);

  const durLabel = durationMin < 60 ? `${durationMin}m` : `${durationMin / 60}h`;

  return (
    <SafeAreaView edges={["top"]} style={{ backgroundColor: colors.bg, flex: 1 }}>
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
            {t("create.title")}
          </Text>
        </View>

        {/* Session type */}
        <SectionLabel label={t("create.session_type")} />
        <View style={{ flexDirection: "row", gap: 8, marginBottom: 16 }}>
          {TYPES.map((opt) => {
            const active = opt.value === type;
            return (
              <Pressable
                key={opt.value}
                accessibilityRole="button"
                onPress={() => setType(opt.value)}
                style={{
                  alignItems: "center",
                  backgroundColor: active ? colors.accentBg : colors.bgCard,
                  borderColor: active ? colors.accentBorder : colors.border,
                  borderCurve: "continuous",
                  borderRadius: radius.base,
                  borderWidth: 1,
                  flex: 1,
                  gap: 8,
                  paddingVertical: 16,
                }}
              >
                <opt.Icon size={22} color={active ? colors.accent : colors.textSecondary} />
                <Text
                  style={{
                    color: active ? colors.accent : colors.textSecondary,
                    fontFamily: fonts.mono,
                    fontSize: 11,
                    fontWeight: "700",
                    letterSpacing: 1,
                    textTransform: "uppercase",
                  }}
                >
                  {t(opt.labelKey)}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Duration */}
        <SectionLabel label={t("create.duration")} />
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
          {DURATIONS.map((d) => {
            const active = d.minutes === durationMin;
            return (
              <Pressable
                key={d.minutes}
                accessibilityRole="button"
                onPress={() => setDurationMin(d.minutes)}
                style={{
                  backgroundColor: active ? colors.accentBg : colors.bgCard,
                  borderColor: active ? colors.accentBorder : colors.border,
                  borderRadius: radius.base,
                  borderWidth: 1,
                  justifyContent: "center",
                  minHeight: 40,
                  paddingHorizontal: 18,
                }}
              >
                <Text
                  style={{
                    color: active ? colors.accent : colors.textSecondary,
                    fontFamily: fonts.mono,
                    fontSize: 12,
                    fontWeight: "700",
                    letterSpacing: 0.6,
                  }}
                >
                  {d.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Max participants */}
        <SectionLabel label={t("create.max_participants")} />
        <View style={{ alignItems: "center", flexDirection: "row", gap: 12, marginBottom: 16 }}>
          <StepperButton label="−" onPress={() => setMaxParticipants((v) => Math.max(2, v - 1))} disabled={maxParticipants <= 2} />
          <Text style={{ color: colors.text, fontFamily: fonts.mono, fontSize: 18, fontWeight: "700", minWidth: 40, textAlign: "center" }}>
            {maxParticipants}
          </Text>
          <StepperButton label="+" onPress={() => setMaxParticipants((v) => Math.min(16, v + 1))} disabled={maxParticipants >= 16} />
        </View>

        {/* Security */}
        <SectionLabel label={t("create.security")} />
        <View style={{ gap: 8, marginBottom: 16 }}>
          <ToggleRow icon={<LockIcon size={14} color={colors.textSecondary} />} label={t("create.e2e")} value={e2e} onChange={setE2e} />
          <ToggleRow icon={<FlameIcon size={14} color={colors.textSecondary} />} label={t("create.auto_destroy")} value={autoDestroy} onChange={setAutoDestroy} />
          <ToggleRow icon={<ShieldCheckIcon size={14} color={colors.textSecondary} />} label={t("create.verified_required")} value={verifiedRequired} onChange={setVerifiedRequired} hint={t("create.verified_required_hint")} />
        </View>

        {error && (
          <Text style={{ color: colors.danger, fontFamily: fonts.body, fontSize: 13, marginBottom: 12 }}>
            {error}
          </Text>
        )}

        <Btn
          label={busy === "create" ? t("create.creating") : t("create.create_btn")}
          onPress={onCreate}
          disabled={busy !== null}
          icon={busy === "create" ? undefined : <PlusIcon size={14} color="#000000" />}
        />

        <Text
          style={{
            color: colors.textDim,
            fontFamily: fonts.mono,
            fontSize: 10,
            letterSpacing: 1,
            marginTop: 8,
            textAlign: "center",
            textTransform: "uppercase",
          }}
        >
          {t("create.expires_hint", { dur: durLabel })}
        </Text>

        {/* Join by invite (native-only) */}
        <View style={{ marginTop: 32 }}>
          <SectionLabel label={t("create.join_title")} />
          <Text style={{ color: colors.textDim, fontFamily: fonts.body, fontSize: 13, lineHeight: 19, marginBottom: 12 }}>
            {t("create.join_hint")}
          </Text>
          <TextInput
            value={inviteCode}
            onChangeText={setInviteCode}
            placeholder={t("create.join_code_placeholder")}
            placeholderTextColor={colors.textMuted}
            autoCapitalize="none"
            autoCorrect={false}
            editable={busy === null}
            style={{
              backgroundColor: colors.bgCard,
              borderColor: colors.border,
              borderRadius: radius.base,
              borderWidth: 1,
              color: colors.text,
              fontFamily: fonts.mono,
              marginBottom: 12,
              minHeight: 48,
              paddingHorizontal: 12,
            }}
          />
          <Btn
            label={busy === "join" ? t("create.joining") : t("create.join_btn")}
            onPress={onJoin}
            variant="outline"
            disabled={busy !== null || inviteCode.trim().length === 0}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function StepperButton({ label, onPress, disabled }: { label: string; onPress: () => void; disabled: boolean }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={disabled}
      style={{
        alignItems: "center",
        backgroundColor: colors.bgCard,
        borderColor: colors.border,
        borderRadius: radius.base,
        borderWidth: 1,
        height: 44,
        justifyContent: "center",
        opacity: disabled ? 0.4 : 1,
        width: 48,
      }}
    >
      <Text style={{ color: colors.text, fontSize: 20, fontWeight: "700" }}>{label}</Text>
    </Pressable>
  );
}

function ToggleRow({
  icon,
  label,
  value,
  onChange,
  hint,
}: {
  icon: React.ReactNode;
  label: string;
  value: boolean;
  onChange: (v: boolean) => void;
  hint?: string;
}) {
  return (
    <View
      style={{
        alignItems: "center",
        backgroundColor: colors.bgCard,
        borderColor: colors.border,
        borderCurve: "continuous",
        borderRadius: radius.base,
        borderWidth: 1,
        flexDirection: "row",
        justifyContent: "space-between",
        minHeight: 54,
        paddingHorizontal: 14,
        paddingVertical: 8,
      }}
    >
      <View style={{ alignItems: "center", flexDirection: "row", gap: 8, flex: 1, paddingRight: 12 }}>
        {icon}
        <View style={{ flex: 1 }}>
          <Text style={{ color: colors.text, fontFamily: fonts.bodyMedium, fontSize: 14 }}>{label}</Text>
          {hint ? (
            <Text style={{ color: colors.textMuted, fontFamily: fonts.body, fontSize: 11, lineHeight: 15, marginTop: 2 }}>
              {hint}
            </Text>
          ) : null}
        </View>
      </View>
      <Switch
        value={value}
        onValueChange={onChange}
        trackColor={{ false: "#3f3f46", true: colors.accent }}
        thumbColor="#ffffff"
      />
    </View>
  );
}

function messageOf(e: unknown): string {
  if (e && typeof e === "object" && "code" in e && typeof (e as { code: unknown }).code === "string") {
    return (e as { code: string }).code;
  }
  return e instanceof Error ? e.message : String(e);
}
