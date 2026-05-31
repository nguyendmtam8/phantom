// ============================================================
// Session Info overlay — native mirror of mini-app/src/components/SessionInfo.tsx
//
// Rendered as a full-screen overlay from the chat (matching the Mini App, which
// shows SessionInfo as an overlay rather than a route). Status grid, participant
// list with maskable E2E fingerprints, an invite section, and the destroy
// danger zone.
//
// App-owned deviation: the Mini App shares a t.me bot deep link; we have no bot,
// so the shareable invite is the session's invite code (copy + native share).
// ============================================================

import { useEffect, useState } from "react";
import { Alert, Pressable, ScrollView, Share, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Clipboard from "expo-clipboard";

import { Btn, SectionLabel } from "@/ui/components";
import {
  ArrowLeftIcon,
  CheckIcon,
  CopyIcon,
  FlameIcon,
  KeyIcon,
  LockIcon,
  ShareIcon,
  UserIcon,
} from "@/ui/icons";
import { colors, fonts, radius } from "@/ui/theme";
import { useT } from "@/i18n";
import { api } from "@/state/phantom";
import type { Session } from "@shared/apiClient";

interface Props {
  session: Session;
  onBack: () => void;
  onDestroy: () => void;
  myFingerprint?: string;
  peerFingerprints?: Record<number, string>;
  myUserId?: number;
}

function typeDot(type: string): string {
  if (type === "call") return colors.green;
  if (type === "group") return colors.purple;
  return colors.accent;
}

function formatTimer(expiresAtSec: number, nowSec: number): string {
  const diff = expiresAtSec - nowSec;
  if (diff <= 0) return "00:00:00";
  const h = Math.floor(diff / 3600);
  const m = Math.floor((diff % 3600) / 60);
  const s = diff % 60;
  const p = (n: number) => String(n).padStart(2, "0");
  return `${p(h)}:${p(m)}:${p(s)}`;
}

function maskFp(fp: string): string {
  const groups = fp.split(" ");
  if (groups.length <= 2) return fp;
  return [
    groups[0],
    ...groups.slice(1, -1).map((g) => "•".repeat(g.length)),
    groups[groups.length - 1],
  ].join(" ");
}

export function SessionInfoOverlay({ session, onBack, onDestroy, myFingerprint, peerFingerprints, myUserId }: Props) {
  const t = useT();
  const [copied, setCopied] = useState(false);
  const [fpRevealed, setFpRevealed] = useState(false);
  const [nowSec, setNowSec] = useState(() => Math.floor(Date.now() / 1000));

  useEffect(() => {
    const id = setInterval(() => setNowSec(Math.floor(Date.now() / 1000)), 1000);
    return () => clearInterval(id);
  }, []);

  const inviteCode = session.invite_code;

  const handleCopy = async () => {
    await Clipboard.setStringAsync(inviteCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    try {
      await Share.share({ message: inviteCode });
    } catch {
      void handleCopy();
    }
  };

  const handleDestroy = () => {
    Alert.alert(t("info.destroy"), t("info.destroy_confirm"), [
      { text: t("common.cancel"), style: "cancel" },
      {
        text: t("info.destroy"),
        style: "destructive",
        onPress: () => {
          // Only show the "no traces" success overlay if the server actually
          // destroyed the session — never claim success on a failed delete.
          api
            .destroySession(session.id)
            .then(onDestroy)
            .catch((e) => Alert.alert(t("info.destroy"), e instanceof Error ? e.message : String(e)));
        },
      },
    ]);
  };

  const uniqueParticipants = Array.from(new Map(session.participants.map((p) => [p.user_id, p])).values());

  return (
    <View style={{ backgroundColor: colors.bg, bottom: 0, left: 0, position: "absolute", right: 0, top: 0, zIndex: 90 }}>
      <SafeAreaView edges={["top", "bottom"]} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
          {/* Header */}
          <View style={{ alignItems: "center", flexDirection: "row", gap: 8, marginBottom: 16 }}>
            <Pressable
              accessibilityLabel={t("common.back")}
              accessibilityRole="button"
              onPress={onBack}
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
              {t("info.title")}
            </Text>
          </View>

          {/* Status grid */}
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
            <InfoCell label={t("info.status")}>
              <View style={{ alignItems: "center", flexDirection: "row", gap: 6 }}>
                <View style={{ backgroundColor: colors.green, borderRadius: 3, height: 6, width: 6 }} />
                <CellValue text={t("info.active")} />
              </View>
            </InfoCell>
            <InfoCell label={t("info.type")}>
              <View style={{ alignItems: "center", flexDirection: "row", gap: 6 }}>
                <View style={{ backgroundColor: typeDot(session.type), borderRadius: 3, height: 6, width: 6 }} />
                <CellValue text={session.type.toUpperCase()} />
              </View>
            </InfoCell>
            <InfoCell label={t("info.time_remaining")}>
              <CellValue text={formatTimer(session.expires_at, nowSec)} color={colors.accent} />
            </InfoCell>
            <InfoCell label={t("info.encryption")}>
              <View style={{ alignItems: "center", flexDirection: "row", gap: 6 }}>
                <LockIcon size={12} color={colors.purple} />
                <CellValue
                  text={session.security_mode === "verified_required" ? t("info.verified_required") : t("info.e2e_active")}
                  color={colors.purple}
                />
              </View>
            </InfoCell>
          </View>

          {/* Participants */}
          <SectionLabel label={t("info.participants", { n: session.participants.length, max: session.max_participants })} />
          <View style={{ gap: 6, marginBottom: 8 }}>
            {uniqueParticipants.map((p) => {
              const isMe = myUserId !== undefined && p.user_id === myUserId;
              const fp = isMe ? myFingerprint : peerFingerprints?.[p.user_id];
              return (
                <View
                  key={p.user_id}
                  style={{
                    alignItems: "center",
                    borderColor: colors.border,
                    borderRadius: radius.base,
                    borderWidth: 1,
                    flexDirection: "row",
                    gap: 8,
                    paddingHorizontal: 12,
                    paddingVertical: 10,
                  }}
                >
                  <View style={{ backgroundColor: colors.green, borderRadius: 3, height: 6, width: 6 }} />
                  <Text style={{ color: colors.text, fontFamily: fonts.bodyMedium, fontSize: 13 }}>
                    {p.display_name}
                    {isMe ? t("common.you_paren") : ""}
                  </Text>
                  {p.user_id === session.creator_id && (
                    <View style={{ backgroundColor: colors.accentBg, borderRadius: 2, paddingHorizontal: 6, paddingVertical: 2 }}>
                      <Text style={{ color: colors.accent, fontFamily: fonts.mono, fontSize: 9, fontWeight: "700", letterSpacing: 1 }}>
                        {t("info.creator")}
                      </Text>
                    </View>
                  )}
                  {fp ? (
                    <Text
                      style={{ color: colors.purple, fontFamily: fonts.mono, fontSize: 9, letterSpacing: 0.5, marginLeft: "auto" }}
                      numberOfLines={1}
                    >
                      {fpRevealed ? fp : maskFp(fp)}
                    </Text>
                  ) : null}
                </View>
              );
            })}
          </View>
          <Btn label={t("info.invite")} variant="outline" small onPress={handleCopy} icon={<UserIcon size={14} color={colors.text} />} />

          {/* Fingerprint verification */}
          {myFingerprint ? (
            <View style={{ marginTop: 16 }}>
              <View style={{ alignItems: "center", flexDirection: "row", gap: 6, marginBottom: 12 }}>
                <KeyIcon size={12} color={colors.textMuted} />
                <Text style={{ color: colors.textMuted, fontFamily: fonts.mono, fontSize: 10, letterSpacing: 2, textTransform: "uppercase" }}>
                  {t("info.key_fingerprints")}
                </Text>
              </View>
              <View style={{ borderColor: colors.border, borderRadius: radius.base, borderWidth: 1, padding: 12 }}>
                <Text style={{ color: colors.textDim, fontFamily: fonts.mono, fontSize: 9, letterSpacing: 1, marginBottom: 4 }}>
                  {t("info.your_fingerprint_label")}
                </Text>
                <Text selectable style={{ color: colors.purple, fontFamily: fonts.mono, fontSize: 12, letterSpacing: 0.5, lineHeight: 18 }}>
                  {fpRevealed ? myFingerprint : maskFp(myFingerprint)}
                </Text>
                <Text style={{ color: colors.textDim, fontFamily: fonts.body, fontSize: 11, lineHeight: 16, marginTop: 10 }}>
                  {t("info.fingerprint_hint")}
                </Text>
              </View>
              <View style={{ marginTop: 8 }}>
                <Btn label={fpRevealed ? t("info.hide_fp") : t("info.reveal_fp")} variant="outline" small onPress={() => setFpRevealed((v) => !v)} />
              </View>
            </View>
          ) : null}

          {/* Invite */}
          <View style={{ marginTop: 16 }}>
            <SectionLabel label={t("info.invite_link")} />
            <View
              style={{
                alignItems: "center",
                borderColor: colors.border,
                borderRadius: radius.base,
                borderWidth: 1,
                flexDirection: "row",
                gap: 8,
                paddingHorizontal: 12,
                paddingVertical: 10,
              }}
            >
              <Text selectable style={{ color: colors.text, flex: 1, fontFamily: fonts.mono, fontSize: 14, letterSpacing: 1 }}>
                {inviteCode}
              </Text>
              <Pressable accessibilityLabel={t("common.copy")} accessibilityRole="button" onPress={handleCopy} hitSlop={8}>
                {copied ? <CheckIcon size={16} color={colors.green} /> : <CopyIcon size={16} color={colors.textSecondary} />}
              </Pressable>
            </View>
            <View style={{ flexDirection: "row", gap: 8, marginTop: 8 }}>
              <View style={{ flex: 1 }}>
                <Btn label={copied ? t("common.copied") : t("common.copy_link")} onPress={handleCopy} />
              </View>
              <View style={{ flex: 1 }}>
                <Btn label={t("common.share")} variant="outline" onPress={handleShare} icon={<ShareIcon size={14} color={colors.text} />} />
              </View>
            </View>
          </View>

          {/* Danger zone */}
          <View style={{ borderColor: colors.dangerBorder, borderRadius: radius.base, borderWidth: 1, marginTop: 24, padding: 16 }}>
            <Text style={{ color: colors.danger, fontFamily: fonts.mono, fontSize: 10, fontWeight: "700", letterSpacing: 2, marginBottom: 12, textTransform: "uppercase" }}>
              {t("info.danger_zone")}
            </Text>
            <Btn label={t("info.destroy")} variant="danger" onPress={handleDestroy} icon={<FlameIcon size={14} color="#ffffff" />} />
            <Text style={{ color: colors.textDim, fontFamily: fonts.body, fontSize: 11, lineHeight: 16, marginTop: 12 }}>
              {t("info.destroy_note")}
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

function InfoCell({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <View
      style={{
        borderColor: colors.border,
        borderRadius: radius.base,
        borderWidth: 1,
        flexBasis: "47%",
        flexGrow: 1,
        gap: 8,
        padding: 12,
      }}
    >
      <Text style={{ color: colors.textMuted, fontFamily: fonts.mono, fontSize: 9, letterSpacing: 1.5, textTransform: "uppercase" }}>
        {label}
      </Text>
      {children}
    </View>
  );
}

function CellValue({ text, color = colors.text }: { text: string; color?: string }) {
  return <Text style={{ color, fontFamily: fonts.bodySemiBold, fontSize: 13 }}>{text}</Text>;
}
