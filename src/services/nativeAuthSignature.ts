// ============================================================
// Native App-Owned Auth — signature primitives (dependency-free)
// ============================================================
//
// Pure protocol helpers shared by the server and (ported) by native clients.
// No database / redis / config imports, so this is safe to unit-test and to
// mirror in the mobile crypto adapter. The signature scheme is ECDSA P-256 over
// SHA-256 of a canonical UTF-8 message, with the signature encoded as the raw
// 64-byte r||s pair (base64url).

import { webcrypto } from "crypto";

// The canonical signing message lives in a pure, RN-safe shared module so
// native clients can import it without Node builtins. Re-exported here for
// existing server-side imports.
export {
  NATIVE_AUTH_MESSAGE_VERSION,
  nativeAuthSigningMessage,
  type NativeAuthAction,
} from "../shared/nativeAuthMessage.js";

export const NATIVE_AUTH_SIGNATURE_BYTES = 64; // raw ECDSA P-256 r||s

const ECDSA_IMPORT = { name: "ECDSA", namedCurve: "P-256" } as const;
const ECDSA_VERIFY = { name: "ECDSA", hash: "SHA-256" } as const;

/** Verify a raw r||s ECDSA P-256 signature (base64url) over `message`. */
export async function verifyNativeAuthSignature(
  signingPublicKeyB64u: string,
  message: string,
  signatureB64u: unknown,
): Promise<boolean> {
  if (typeof signatureB64u !== "string" || !/^[A-Za-z0-9_-]+$/.test(signatureB64u)) return false;
  try {
    const signature = Buffer.from(signatureB64u, "base64url");
    if (signature.byteLength !== NATIVE_AUTH_SIGNATURE_BYTES) return false;
    const key = await webcrypto.subtle.importKey(
      "raw",
      Buffer.from(signingPublicKeyB64u, "base64url"),
      ECDSA_IMPORT,
      false,
      ["verify"],
    );
    return await webcrypto.subtle.verify(ECDSA_VERIFY, key, signature, Buffer.from(message, "utf8"));
  } catch {
    return false;
  }
}
