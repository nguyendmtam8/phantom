// ============================================================
// Incoming-call ring — full-screen overlay shown when a "call" push arrives
// while the app is foregrounded (or when reopened from a call notification).
// Accept → join the call; Decline → dismiss.
// ============================================================

import { useEffect, useRef } from "react";
import { Animated, Easing, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { PhoneIcon, PhoneOffIcon, PhantomIcon } from "@/ui/icons";
import { colors, fonts, radius } from "@/ui/theme";
import { useT } from "@/i18n";
import { haptic } from "@/lib/haptics";

export function IncomingCallRing({
  onAccept,
  onDecline,
}: {
  onAccept: () => void;
  onDecline: () => void;
}) {
  const t = useT();
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    haptic.heavy();
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1.12, duration: 700, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 1, duration: 700, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [pulse]);

  return (
    <View style={{ backgroundColor: colors.bg, bottom: 0, left: 0, position: "absolute", right: 0, top: 0, zIndex: 120 }}>
      <SafeAreaView style={{ alignItems: "center", flex: 1, justifyContent: "space-between", paddingVertical: 64 }}>
        <View style={{ alignItems: "center", gap: 24, marginTop: 48 }}>
          <Animated.View
            style={{
              alignItems: "center",
              borderColor: colors.accentBorder,
              borderRadius: 999,
              borderWidth: 1,
              height: 120,
              justifyContent: "center",
              transform: [{ scale: pulse }],
              width: 120,
            }}
          >
            <PhantomIcon size={52} color={colors.accent} />
          </Animated.View>
          <Text style={{ color: colors.text, fontFamily: fonts.displayBold, fontSize: 22, letterSpacing: 1.5, textTransform: "uppercase" }}>
            {t("voice.incoming_call")}
          </Text>
          <Text style={{ color: colors.textMuted, fontFamily: fonts.mono, fontSize: 11, letterSpacing: 1 }}>
            {t("app.brand")}
          </Text>
        </View>

        <View style={{ alignItems: "center", flexDirection: "row", gap: 64, justifyContent: "center" }}>
          <RingBtn color={colors.danger} icon={<PhoneOffIcon size={28} color="#ffffff" />} label={t("voice.decline")} onPress={onDecline} />
          <RingBtn color={colors.green} icon={<PhoneIcon size={28} color="#ffffff" />} label={t("voice.accept")} onPress={onAccept} />
        </View>
      </SafeAreaView>
    </View>
  );
}

function RingBtn({ color, icon, label, onPress }: { color: string; icon: React.ReactNode; label: string; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={{ alignItems: "center", gap: 10 }}>
      <View style={{ alignItems: "center", backgroundColor: color, borderRadius: 999, height: 68, justifyContent: "center", width: 68 }}>
        {icon}
      </View>
      <Text style={{ color: colors.textSecondary, fontFamily: fonts.mono, fontSize: 11, fontWeight: "700", letterSpacing: 1, textTransform: "uppercase" }}>
        {label}
      </Text>
    </Pressable>
  );
}
