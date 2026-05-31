// ============================================================
// Destroy overlay — native mirror of mini-app/src/components/DestroyOverlay.tsx
//
// Full-screen takeover shown while a session self-destructs: a pulsing flame,
// a staggered wipe log (messages / keys / metadata), then a terminal
// "SESSION TERMINATED · NO TRACES" confirmation with a return-home action.
// ============================================================

import { useEffect, useRef, useState, type ComponentType } from "react";
import { Animated, Easing, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Btn } from "@/ui/components";
import { CheckIcon, FlameIcon } from "@/ui/icons";
import { colors, fonts } from "@/ui/theme";
import { useT, type TKey } from "@/i18n";
import { haptic } from "@/lib/haptics";

const LOG_ITEMS: { labelKey: TKey; statusKey: TKey; delay: number }[] = [
  { labelKey: "destroy.messages", statusKey: "destroy.wiped", delay: 800 },
  { labelKey: "destroy.keys", statusKey: "destroy.destroyed", delay: 1600 },
  { labelKey: "destroy.metadata", statusKey: "destroy.purged", delay: 2400 },
];

export function DestroyOverlay({ onComplete }: { onComplete: () => void }) {
  const [visibleItems, setVisibleItems] = useState(0);
  const [completed, setCompleted] = useState(false);
  const t = useT();
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1.15, duration: 700, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 1, duration: 700, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [pulse]);

  useEffect(() => {
    haptic.heavy();
    const timers: ReturnType<typeof setTimeout>[] = [];
    LOG_ITEMS.forEach((item, i) => {
      timers.push(setTimeout(() => setVisibleItems(i + 1), item.delay));
    });
    timers.push(setTimeout(() => setCompleted(true), 3200));
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <View style={{ backgroundColor: colors.bg, bottom: 0, left: 0, position: "absolute", right: 0, top: 0, zIndex: 100 }}>
      <SafeAreaView style={{ alignItems: "center", flex: 1, justifyContent: "center", padding: 24 }}>
        {completed ? (
          <>
            <View style={{ marginBottom: 24 }}>
              <CheckIcon size={48} color={colors.green} strokeWidth={1.4} />
            </View>
            <Text
              style={{
                color: colors.text,
                fontFamily: fonts.displayBold,
                fontSize: 20,
                letterSpacing: 1.5,
                marginBottom: 8,
                textAlign: "center",
                textTransform: "uppercase",
              }}
            >
              {t("destroy.terminated_title")}
            </Text>
            <Text
              style={{ color: colors.textSecondary, fontFamily: fonts.body, fontSize: 14, marginBottom: 20, textAlign: "center" }}
            >
              {t("destroy.terminated_subtitle")}
            </Text>
            <View
              style={{
                borderColor: colors.green,
                borderRadius: 2,
                borderWidth: 1,
                marginBottom: 32,
                paddingHorizontal: 12,
                paddingVertical: 6,
              }}
            >
              <Text style={{ color: colors.green, fontFamily: fonts.mono, fontSize: 10, fontWeight: "700", letterSpacing: 1.5 }}>
                {t("destroy.no_traces")}
              </Text>
            </View>
            <View style={{ alignSelf: "stretch" }}>
              <Btn label={t("destroy.return_home")} onPress={onComplete} />
            </View>
          </>
        ) : (
          <>
            <Animated.View
              style={{
                alignItems: "center",
                borderColor: colors.dangerBorder,
                borderRadius: 999,
                borderWidth: 1,
                height: 96,
                justifyContent: "center",
                marginBottom: 28,
                transform: [{ scale: pulse }],
                width: 96,
              }}
            >
              <FlameIcon size={36} color={colors.danger} strokeWidth={1.4} />
            </Animated.View>

            <Text
              style={{
                color: colors.danger,
                fontFamily: fonts.mono,
                fontSize: 12,
                fontWeight: "700",
                letterSpacing: 2,
                marginBottom: 24,
                textTransform: "uppercase",
              }}
            >
              {t("destroy.destroying")}
            </Text>

            <View style={{ alignSelf: "stretch", gap: 8, maxWidth: 320, width: "100%" }}>
              {LOG_ITEMS.slice(0, visibleItems).map((item, i) => (
                <LogRow key={i} labelKey={item.labelKey} statusKey={item.statusKey} t={t} CheckIcon={CheckIcon} />
              ))}
            </View>
          </>
        )}
      </SafeAreaView>
    </View>
  );
}

function LogRow({
  labelKey,
  statusKey,
  t,
  CheckIcon,
}: {
  labelKey: TKey;
  statusKey: TKey;
  t: ReturnType<typeof useT>;
  CheckIcon: ComponentType<{ size?: number; color?: string }>;
}) {
  const fade = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(fade, { toValue: 1, duration: 250, useNativeDriver: true }).start();
  }, [fade]);
  return (
    <Animated.View
      style={{
        alignItems: "center",
        borderColor: colors.border,
        borderRadius: 2,
        borderWidth: 1,
        flexDirection: "row",
        justifyContent: "space-between",
        opacity: fade,
        paddingHorizontal: 12,
        paddingVertical: 10,
      }}
    >
      <Text style={{ color: colors.textSecondary, fontFamily: fonts.mono, fontSize: 11, letterSpacing: 1, textTransform: "uppercase" }}>
        {t(labelKey)}
      </Text>
      <View style={{ alignItems: "center", flexDirection: "row", gap: 5 }}>
        <CheckIcon size={11} color={colors.green} />
        <Text style={{ color: colors.green, fontFamily: fonts.mono, fontSize: 11, letterSpacing: 1, textTransform: "uppercase" }}>
          {t(statusKey)}
        </Text>
      </View>
    </Animated.View>
  );
}
