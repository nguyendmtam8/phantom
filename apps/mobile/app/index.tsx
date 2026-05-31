import { useCallback, useEffect, useRef, useState, type ComponentType } from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router, useFocusEffect } from "expo-router";

import { Btn, Card, E2EBadge, EmptyState, PulseDot, SectionLabel, TopBar } from "@/ui/components";
import {
  ChatIcon,
  ClockIcon,
  LockIcon,
  PhantomIcon,
  PhoneIcon,
  PlusIcon,
  UsersIcon,
  WarningIcon,
  type IconProps,
} from "@/ui/icons";
import { colors, fonts } from "@/ui/theme";
import { useT, type TKey } from "@/i18n";
import { api, connect } from "@/state/phantom";
import { isOnboarded } from "@/lib/prefs";
import { registerForPushNotifications } from "@/lib/push";
import type { Session, SessionType } from "@shared/apiClient";

type Phase = "checking" | "connecting" | "ready" | "error";

export default function IndexRoute() {
  const t = useT();
  const [phase, setPhase] = useState<Phase>("checking");
  const [sessions, setSessions] = useState<Session[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [, forceTick] = useState(0);

  const refresh = useCallback(async () => {
    const res = await api.listSessions();
    setSessions(res.sessions);
  }, []);

  const bootstrap = useCallback(async () => {
    setError(null);
    setPhase("connecting");
    try {
      await connect();
      setPhase("ready");
      void registerForPushNotifications(); // best-effort; needs the connected token
      await refresh();
    } catch (e) {
      setError(messageOf(e));
      setPhase("error");
    }
  }, [refresh]);

  // Launch: onboarding gate → silent auto-connect.
  useEffect(() => {
    let active = true;
    (async () => {
      if (!(await isOnboarded())) {
        if (active) router.replace("/onboarding");
        return;
      }
      if (active) await bootstrap();
    })();
    return () => {
      active = false;
    };
  }, [bootstrap]);

  // Poll the session list every 15s while connected.
  useEffect(() => {
    if (phase !== "ready") return;
    const id = setInterval(() => {
      refresh().catch((e) => setError(messageOf(e)));
    }, 15000);
    return () => clearInterval(id);
  }, [phase, refresh]);

  // 1s ticker so the live countdown timers update smoothly.
  useEffect(() => {
    if (phase !== "ready") return;
    const id = setInterval(() => forceTick((n) => n + 1), 1000);
    return () => clearInterval(id);
  }, [phase]);

  // Refetch when returning to home (e.g. after create / leaving a chat).
  useFocusEffect(
    useCallback(() => {
      if (phase === "ready") refresh().catch((e) => setError(messageOf(e)));
    }, [phase, refresh]),
  );

  return (
    <SafeAreaView edges={["top"]} style={{ backgroundColor: colors.bg, flex: 1 }}>
      <TopBar onSettings={() => router.push("/settings")} />

      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
        {phase === "checking" || phase === "connecting" ? (
          <EmptyState icon={<ClockIcon size={28} color={colors.text} />} title={t("common.loading")} />
        ) : phase === "error" ? (
          <View style={{ gap: 20 }}>
            <EmptyState
              icon={<WarningIcon size={28} color={colors.danger} />}
              title={t("home.connect_failed")}
              description={error ?? undefined}
            />
            <Btn label={t("common.retry")} variant="outline" onPress={() => void bootstrap()} />
          </View>
        ) : (
          <>
            <SectionLabel
              label={`${t("home.active_sessions")}${sessions.length > 0 ? ` (${sessions.length})` : ""}`}
            />

            {sessions.length === 0 ? (
              <EmptyState
                icon={<PhantomIcon size={32} color={colors.text} />}
                title={t("home.no_sessions_title")}
                description={t("home.no_sessions_desc")}
              />
            ) : (
              sessions.map((session) => (
                <SessionRow key={session.id} session={session} t={t} />
              ))
            )}

            <View style={{ marginTop: 24 }}>
              <Btn
                label={t("home.create_session")}
                onPress={() => router.push("/new-session")}
                icon={<PlusIcon size={14} color="#000000" />}
              />
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

// ── Session row (.session-card) ────────────────────────────

type TypeConfig = { dot: string; labelKey: TKey; Icon: ComponentType<IconProps> };

function typeConfig(type: SessionType): TypeConfig {
  switch (type) {
    case "call":
      return { dot: colors.green, labelKey: "home.session_type.call", Icon: PhoneIcon };
    case "group":
      return { dot: colors.purple, labelKey: "home.session_type.group", Icon: UsersIcon };
    default:
      return { dot: colors.accent, labelKey: "home.session_type.chat", Icon: ChatIcon };
  }
}

function SessionRow({ session, t }: { session: Session; t: ReturnType<typeof useT> }) {
  const cfg = typeConfig(session.type);
  const danger = session.status === "destroying";
  return (
    <Card onPress={() => router.push(`/chat?id=${session.id}`)} style={{ marginBottom: 8 }}>
      <View style={{ alignItems: "center", flexDirection: "row", gap: 8, marginBottom: 8 }}>
        <View style={{ backgroundColor: danger ? colors.danger : cfg.dot, borderRadius: 3, height: 6, width: 6 }} />
        <View style={{ alignItems: "center", flexDirection: "row", gap: 6 }}>
          <cfg.Icon size={12} color={colors.text} />
          <Text
            style={{
              color: colors.text,
              fontFamily: fonts.mono,
              fontSize: 11,
              fontWeight: "700",
              letterSpacing: 1.65,
              textTransform: "uppercase",
            }}
          >
            {t(cfg.labelKey)}
          </Text>
        </View>
      </View>

      <View style={{ alignItems: "center", flexDirection: "row", gap: 16, marginTop: 8 }}>
        <Text
          style={{
            color: colors.textMuted,
            fontFamily: fonts.mono,
            fontSize: 10,
            letterSpacing: 1,
            textTransform: "uppercase",
          }}
        >
          {t("home.participants", { n: session.participants.length, max: session.max_participants })}
        </Text>
        <E2EBadge icon={<LockIcon size={11} color={colors.purple} />} />
      </View>

      <View style={{ alignItems: "center", flexDirection: "row", gap: 6, marginTop: 8 }}>
        <PulseDot color={danger ? colors.danger : colors.accent} />
        <Text
          style={{
            color: danger ? colors.danger : colors.accent,
            fontFamily: fonts.mono,
            fontSize: 12,
            fontWeight: "700",
            letterSpacing: 0.6,
          }}
        >
          {formatTimer(session.expires_at)}
        </Text>
      </View>
    </Card>
  );
}

function formatTimer(expiresAtSec: number): string {
  const diff = expiresAtSec - Math.floor(Date.now() / 1000);
  if (diff <= 0) return "00:00:00";
  const h = Math.floor(diff / 3600);
  const m = Math.floor((diff % 3600) / 60);
  const s = diff % 60;
  const p = (n: number) => String(n).padStart(2, "0");
  return `${p(h)}:${p(m)}:${p(s)}`;
}

function messageOf(e: unknown): string {
  if (e && typeof e === "object" && "code" in e && typeof (e as { code: unknown }).code === "string") {
    return (e as { code: string }).code;
  }
  return e instanceof Error ? e.message : String(e);
}
