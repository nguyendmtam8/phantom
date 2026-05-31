// ============================================================
// Push notifications (Android / FCM) — client registration + routing
// ============================================================
//
// Registers this device's native FCM token with the backend, which sends
// CONTENTLESS pushes ("New message" / "Incoming call") — never plaintext. The
// data payload carries only { kind, session_id } so a tap can route to the
// right screen. All calls are best-effort; push is non-critical.

import * as Notifications from "expo-notifications";
import * as Device from "expo-device";
import { Platform } from "react-native";

import { api } from "@/state/phantom";

export const CALL_CHANNEL = "calls";
export const MESSAGE_CHANNEL = "messages";

export type PushKind = "message" | "call";
export interface PushData {
  kind: PushKind;
  sessionId: string;
}

// Foreground display behavior (SDK 54 fields).
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

/** Parse the { kind, session_id } a notification carries (FCM data is strings). */
export function parsePushData(data: unknown): PushData | null {
  if (!data || typeof data !== "object") return null;
  const d = data as Record<string, unknown>;
  const kind = d.kind;
  const sessionId = d.session_id ?? d.sessionId;
  if ((kind === "message" || kind === "call") && typeof sessionId === "string" && sessionId) {
    return { kind, sessionId };
  }
  return null;
}

async function ensureAndroidChannels(): Promise<void> {
  if (Platform.OS !== "android") return;
  await Notifications.setNotificationChannelAsync(MESSAGE_CHANNEL, {
    name: "Messages",
    importance: Notifications.AndroidImportance.HIGH,
    sound: "default",
  });
  await Notifications.setNotificationChannelAsync(CALL_CHANNEL, {
    name: "Calls",
    importance: Notifications.AndroidImportance.MAX,
    sound: "default",
    vibrationPattern: [0, 600, 400, 600],
    enableVibrate: true,
    bypassDnd: true,
  });
}

/**
 * Request permission, ensure channels, get the native FCM token, and register
 * it with the backend. Safe to call repeatedly (idempotent upsert server-side).
 */
export async function registerForPushNotifications(): Promise<void> {
  try {
    if (!Device.isDevice) return; // push tokens aren't reliable on emulators
    await ensureAndroidChannels();

    const existing = await Notifications.getPermissionsAsync();
    let granted = existing.granted || existing.status === "granted";
    if (!granted) {
      const req = await Notifications.requestPermissionsAsync();
      granted = req.granted || req.status === "granted";
    }
    if (!granted) return;

    const token = await Notifications.getDevicePushTokenAsync(); // FCM token on Android
    if (token?.data) {
      await api.registerPushToken(String(token.data), Platform.OS);
    }
  } catch {
    // best-effort — the app works without push
  }
}
