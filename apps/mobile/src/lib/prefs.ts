// ============================================================
// Local device preferences (secure-store backed)
// ============================================================
//
// Small, non-secret UI/runtime preferences persisted across launches. Mirrors
// the localStorage keys the Mini App uses (phantom_onboarded, phantom-voice-
// layout, …) so behaviour matches. Stored via expo-secure-store for a single
// persistence path on device — values here are not sensitive.

import { secureStore } from "../platform/secureStore";

const ONBOARDED_KEY = "phantom_onboarded";

export async function isOnboarded(): Promise<boolean> {
  try {
    return (await secureStore.getItem(ONBOARDED_KEY)) === "1";
  } catch {
    return false;
  }
}

export async function setOnboarded(value = true): Promise<void> {
  try {
    if (value) await secureStore.setItem(ONBOARDED_KEY, "1");
    else await secureStore.removeItem(ONBOARDED_KEY);
  } catch {
    // best-effort; a failed write just means onboarding shows again
  }
}

/** Generic string pref (used by call settings + voice layout in later WS). */
export async function getPref(key: string): Promise<string | null> {
  try {
    return await secureStore.getItem(key);
  } catch {
    return null;
  }
}

export async function setPref(key: string, value: string): Promise<void> {
  try {
    await secureStore.setItem(key, value);
  } catch {
    // best-effort
  }
}

export async function removePref(key: string): Promise<void> {
  try {
    await secureStore.removeItem(key);
  } catch {
    // best-effort
  }
}
