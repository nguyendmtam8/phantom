// ============================================================
// Device secure-storage adapter (expo-secure-store)
// ============================================================
//
// Implements the platform-agnostic SecureKvStore interface used by the shared
// AuthManager, backing it with the OS keystore (iOS Keychain / Android
// Keystore) via expo-secure-store. Private keys + tokens live only here.
//
// NEEDS DEVICE VALIDATION: expo-secure-store requires a native build; it is a
// no-op stub in plain web. Values are capped (~2KB on some platforms) — the
// persisted identity/session blobs are well under that.

import * as SecureStore from "expo-secure-store";

import type { SecureKvStore } from "@shared/authManager";

const OPTIONS: SecureStore.SecureStoreOptions = {
  keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
};

export const secureStore: SecureKvStore = {
  async getItem(key: string): Promise<string | null> {
    return SecureStore.getItemAsync(key, OPTIONS);
  },
  async setItem(key: string, value: string): Promise<void> {
    await SecureStore.setItemAsync(key, value, OPTIONS);
  },
  async removeItem(key: string): Promise<void> {
    await SecureStore.deleteItemAsync(key, OPTIONS);
  },
};
