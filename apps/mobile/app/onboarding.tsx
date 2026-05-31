import { useState, type ComponentType } from "react";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

import { Btn } from "@/ui/components";
import { ClockIcon, LockIcon, PhantomIcon } from "@/ui/icons";
import { colors, fonts } from "@/ui/theme";
import { useT, type TKey } from "@/i18n";
import { setOnboarded } from "@/lib/prefs";
import type { IconProps } from "@/ui/icons";

interface Step {
  Icon: ComponentType<IconProps>;
  titleKey: TKey;
  subtitleKey: TKey;
  color: string;
  border: string;
}

const STEPS: Step[] = [
  {
    Icon: LockIcon,
    titleKey: "onboarding.e2e.title",
    subtitleKey: "onboarding.e2e.subtitle",
    color: colors.purple,
    border: "rgba(139,92,246,0.4)",
  },
  {
    Icon: ClockIcon,
    titleKey: "onboarding.destruct.title",
    subtitleKey: "onboarding.destruct.subtitle",
    color: colors.accent,
    border: "rgba(255,107,0,0.4)",
  },
  {
    Icon: PhantomIcon,
    titleKey: "onboarding.no_traces.title",
    subtitleKey: "onboarding.no_traces.subtitle",
    color: colors.green,
    border: "rgba(34,197,94,0.4)",
  },
];

export default function OnboardingRoute() {
  const [step, setStep] = useState(0);
  const t = useT();
  const isLast = step === STEPS.length - 1;
  const current = STEPS[step];

  const finish = async () => {
    await setOnboarded(true);
    router.replace("/");
  };

  const next = () => {
    if (isLast) void finish();
    else setStep((s) => s + 1);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }}>
      <View style={{ flex: 1, paddingHorizontal: 24, paddingVertical: 40 }}>
        {/* Content */}
        <View style={{ alignItems: "center", flex: 1, justifyContent: "center" }}>
          <View style={{ alignItems: "center", flexDirection: "row", gap: 16, marginBottom: 32 }}>
            <View style={{ backgroundColor: colors.border, height: 1, width: 40 }} />
            <View
              style={{
                alignItems: "center",
                borderColor: current.border,
                borderCurve: "continuous",
                borderWidth: 1,
                height: 56,
                justifyContent: "center",
                width: 56,
              }}
            >
              <current.Icon size={40} color={current.color} strokeWidth={1.2} />
            </View>
            <View style={{ backgroundColor: colors.border, height: 1, width: 40 }} />
          </View>

          <Text
            style={{
              color: colors.text,
              fontFamily: fonts.displayBold,
              fontSize: 22,
              letterSpacing: 1.1,
              marginBottom: 12,
              textAlign: "center",
              textTransform: "uppercase",
            }}
          >
            {t(current.titleKey)}
          </Text>
          <Text
            style={{
              color: colors.textSecondary,
              fontFamily: fonts.body,
              fontSize: 14,
              lineHeight: 22,
              maxWidth: 280,
              textAlign: "center",
            }}
          >
            {t(current.subtitleKey)}
          </Text>
        </View>

        {/* Footer */}
        <View style={{ alignItems: "center", gap: 16, paddingBottom: 20 }}>
          <View style={{ flexDirection: "row", gap: 8 }}>
            {STEPS.map((_, i) => (
              <View
                key={i}
                style={{
                  backgroundColor: i === step ? colors.accent : "rgba(255,255,255,0.15)",
                  borderRadius: 4,
                  height: 8,
                  width: 8,
                }}
              />
            ))}
          </View>

          <Btn label={isLast ? t("common.start") : t("common.next")} onPress={next} />

          {!isLast && (
            <Text
              onPress={() => void finish()}
              suppressHighlighting
              style={{
                color: colors.textDim,
                fontFamily: fonts.mono,
                fontSize: 10,
                letterSpacing: 2,
                padding: 8,
                textTransform: "uppercase",
              }}
            >
              {t("common.skip")}
            </Text>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}
