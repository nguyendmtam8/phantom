import { useCallback, useEffect, useState } from "react";
import { Stack } from "expo-router/stack";
import { router } from "expo-router";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import * as Notifications from "expo-notifications";
import {
  SpaceGrotesk_600SemiBold,
  SpaceGrotesk_700Bold,
} from "@expo-google-fonts/space-grotesk";
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
} from "@expo-google-fonts/inter";
import { SpaceMono_400Regular } from "@expo-google-fonts/space-mono";

import { I18nProvider } from "@/i18n";
import { colors } from "@/ui/theme";
import { parsePushData, type PushData } from "@/lib/push";
import { IncomingCallRing } from "@/features/incomingCallRing";

// Keep the splash visible until the brand fonts are ready, so the first painted
// frame is already in Space Grotesk / Inter (no flash of system font).
SplashScreen.preventAutoHideAsync().catch(() => {});

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    SpaceGrotesk_600SemiBold,
    SpaceGrotesk_700Bold,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    SpaceMono_400Regular,
  });

  // Session id of an incoming call to ring for (set by a foreground call push).
  const [incomingCall, setIncomingCall] = useState<string | null>(null);

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync().catch(() => {});
    }
  }, [fontsLoaded, fontError]);

  const routeFromPush = useCallback((d: PushData) => {
    if (d.kind === "call") router.push(`/call?id=${d.sessionId}`);
    else router.push(`/chat?id=${d.sessionId}`);
  }, []);

  // Notification routing: a tap (foreground/background/cold-start) navigates;
  // a foreground "call" push raises the ring overlay.
  useEffect(() => {
    const respSub = Notifications.addNotificationResponseReceivedListener((resp) => {
      const d = parsePushData(resp.notification.request.content.data);
      if (d) routeFromPush(d);
    });
    const recvSub = Notifications.addNotificationReceivedListener((notif) => {
      const d = parsePushData(notif.request.content.data);
      if (d?.kind === "call") setIncomingCall(d.sessionId);
    });
    // Cold start from tapping a notification.
    Notifications.getLastNotificationResponseAsync().then((resp) => {
      const d = resp && parsePushData(resp.notification.request.content.data);
      if (d) routeFromPush(d);
    });
    return () => {
      respSub.remove();
      recvSub.remove();
    };
  }, [routeFromPush]);

  // Render nothing until fonts resolve (or fail) — the splash covers this.
  if (!fontsLoaded && !fontError) return null;

  return (
    <I18nProvider>
      <Stack
        screenOptions={{
          contentStyle: { backgroundColor: colors.bg },
          headerShadowVisible: false,
          headerStyle: { backgroundColor: colors.bg },
          headerTintColor: colors.text,
          headerTitleStyle: { color: colors.text, fontFamily: "SpaceGrotesk_600SemiBold" },
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="onboarding" options={{ headerShown: false }} />
        <Stack.Screen name="new-session" options={{ title: "New session" }} />
        <Stack.Screen name="chat" options={{ title: "Secure chat" }} />
        <Stack.Screen name="call" options={{ title: "Voice call" }} />
        <Stack.Screen name="settings" options={{ title: "Settings" }} />
        <Stack.Screen name="verify" options={{ title: "Verify identity" }} />
        <Stack.Screen name="warnings" options={{ title: "Contact warnings" }} />
      </Stack>

      {incomingCall && (
        <IncomingCallRing
          onAccept={() => {
            const id = incomingCall;
            setIncomingCall(null);
            router.push(`/call?id=${id}`);
          }}
          onDecline={() => setIncomingCall(null)}
        />
      )}
    </I18nProvider>
  );
}
