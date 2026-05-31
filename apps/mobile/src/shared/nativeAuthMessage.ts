// ============================================================
// Native auth canonical signing message (pure, RN-safe)
// ============================================================
//
// Dependency-free string builder for the app-owned auth challenge-response.
// Kept separate from nativeAuthSignature.ts (which uses Node webcrypto to
// VERIFY on the server) so native clients can import the message format without
// pulling in any Node builtins — safe for Metro/Hermes bundling.

export const NATIVE_AUTH_MESSAGE_VERSION = "phantom-native-auth-v1";

export type NativeAuthAction = "register" | "login";

/**
 * The exact UTF-8 string the client signs. Binding the action, account, device
 * and one-time challenge prevents cross-action / cross-device signature reuse.
 */
export function nativeAuthSigningMessage(
  action: NativeAuthAction,
  accountId: string,
  deviceId: string,
  challenge: string,
): string {
  return [NATIVE_AUTH_MESSAGE_VERSION, action, accountId, deviceId, challenge].join("\n");
}
