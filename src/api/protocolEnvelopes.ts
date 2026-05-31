import type { WsClientMessage, WsServerMessage } from "../types.js";

export type RestErrorEnvelope = Readonly<{
  ok: false;
  error: string;
}>;

export type RestSuccessEnvelope<T extends Record<string, unknown> = Record<never, never>> =
  Readonly<{ ok: true } & T>;

export function restOk<T extends Record<string, unknown> = Record<never, never>>(
  body?: T,
): RestSuccessEnvelope<T> {
  if (!body) return { ok: true } as RestSuccessEnvelope<T>;
  return { ok: true, ...body } as RestSuccessEnvelope<T>;
}

export function restError(error: string): RestErrorEnvelope {
  return { ok: false, error };
}

export function wsAuthError(error: string): Extract<WsServerMessage, { type: "auth_error" }> {
  return { type: "auth_error", error };
}

export function wsSessionError(error: string): Extract<WsServerMessage, { type: "session_error" }> {
  return { type: "session_error", error };
}

export type WsJsonDecodeResult =
  | { ok: true; msg: { type?: unknown } }
  | { ok: false; error: "bad_payload" };

export function decodeWsJsonPayload(raw: string): WsJsonDecodeResult {
  try {
    const msg = JSON.parse(raw);
    if (!msg || typeof msg !== "object" || Array.isArray(msg)) {
      return { ok: false, error: "bad_payload" };
    }
    return { ok: true, msg: msg as { type?: unknown } };
  } catch {
    return { ok: false, error: "bad_payload" };
  }
}

export function wsPreAuthResponse(
  msg: Pick<WsClientMessage, "type"> | { type?: unknown } | null,
): Extract<WsServerMessage, { type: "auth_error" }> | null {
  if (msg?.type === "auth") return null;
  return wsAuthError("not_authenticated");
}
