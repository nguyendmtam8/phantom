import * as SecureStore from "expo-secure-store";

export type SecureStoragePreviewStatus =
  | "idle"
  | "available"
  | "unavailable"
  | "probe_passed"
  | "probe_failed";

export type SecureStoragePreviewResult = {
  status: SecureStoragePreviewStatus;
  detail: string;
};

const previewKey = "phantom.secure_store.preview.canary";
const previewValue = "canary-v1";

export async function checkSecureStorageAvailability(): Promise<SecureStoragePreviewResult> {
  try {
    const available = await SecureStore.isAvailableAsync();
    return available
      ? { status: "available", detail: "SecureStore API is available on this device." }
      : { status: "unavailable", detail: "SecureStore API is not available on this device." };
  } catch {
    return { status: "unavailable", detail: "SecureStore availability check failed closed." };
  }
}

export async function runSecureStoragePreviewProbe(): Promise<SecureStoragePreviewResult> {
  try {
    const available = await SecureStore.isAvailableAsync();
    if (!available) {
      return { status: "unavailable", detail: "SecureStore API is not available on this device." };
    }

    await SecureStore.setItemAsync(previewKey, previewValue, {
      keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
      keychainService: "phantom.preview.secure-store",
    });
    const storedValue = await SecureStore.getItemAsync(previewKey, {
      keychainService: "phantom.preview.secure-store",
    });
    await SecureStore.deleteItemAsync(previewKey, {
      keychainService: "phantom.preview.secure-store",
    });

    if (storedValue !== previewValue) {
      return { status: "probe_failed", detail: "SecureStore probe returned unexpected data and was cleared." };
    }

    return { status: "probe_passed", detail: "SecureStore can store and clear non-secret preview data." };
  } catch {
    return { status: "probe_failed", detail: "SecureStore probe failed closed without storing production material." };
  }
}

