// ============================================================
// FCM Sender — Android push via Firebase Cloud Messaging HTTP v1
// ============================================================
//
// Sends CONTENTLESS push notifications directly to FCM (no Expo relay). Push
// payloads NEVER contain message text — only a generic title/body plus a small
// `data` blob ({ kind, session_id }) the client uses to route the user. This
// preserves end-to-end privacy: the server cannot read message content and
// neither can FCM.
//
// The feature is a SILENT NO-OP when FCM is not configured (no service account
// / project id). It must NEVER throw: push delivery is strictly best-effort and
// must not block or break the realtime message/voice relay.

import { JWT } from "google-auth-library";
import { config } from "../config.js";
import { getPushTokensForUsers, removePushToken } from "./pushTokenService.js";

const FCM_SCOPE = "https://www.googleapis.com/auth/firebase.messaging";

// Cached JWT client — only built when a service account is configured.
let cachedJwt: JWT | null = null;

function getJwtClient(): JWT | null {
  if (!config.fcmServiceAccount) return null;
  if (!cachedJwt) {
    cachedJwt = new JWT({
      email: config.fcmServiceAccount.client_email,
      key: config.fcmServiceAccount.private_key,
      scopes: [FCM_SCOPE],
    });
  }
  return cachedJwt;
}

export interface PushPayload {
  body: string;
  kind: "message" | "call";
  sessionId: string;
}

/**
 * Best-effort contentless push to every registered token of the given users.
 * Resolves quietly on any failure (not configured, auth error, network error).
 * Prunes tokens that FCM reports as permanently invalid (UNREGISTERED /
 * INVALID_ARGUMENT).
 */
export async function sendPushToUsers(userIds: number[], payload: PushPayload): Promise<void> {
  try {
    const projectId = config.fcmProjectId;
    const jwt = getJwtClient();
    // Silent no-op when FCM isn't configured.
    if (!projectId || !jwt) return;
    if (userIds.length === 0) return;

    const tokens = await getPushTokensForUsers(userIds);
    if (tokens.length === 0) return;

    const tokenResponse = await jwt.getAccessToken();
    const accessToken = tokenResponse?.token;
    if (!accessToken) return;

    const url = `https://fcm.googleapis.com/v1/projects/${projectId}/messages:send`;
    const isCall = payload.kind === "call";

    await Promise.all(
      tokens.map(async (token) => {
        const message = {
          message: {
            token,
            notification: {
              title: "Phantom",
              body: payload.body,
            },
            data: {
              kind: payload.kind,
              session_id: payload.sessionId,
            },
            android: {
              priority: isCall ? "high" : "normal",
            },
          },
        };

        try {
          const res = await fetch(url, {
            method: "POST",
            headers: {
              Authorization: `Bearer ${accessToken}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify(message),
          });

          if (!res.ok) {
            await handleFcmError(res, token);
          }
        } catch (err) {
          // Per-token network error — log and continue with the rest.
          console.error("[FCM] send failed:", err instanceof Error ? err.message : err);
        }
      }),
    );
  } catch (err) {
    // Never throw — push must not break the realtime relay.
    console.error("[FCM] push dispatch failed:", err instanceof Error ? err.message : err);
  }
}

/**
 * Inspect a non-2xx FCM response and prune the token if FCM says it is dead.
 * FCM HTTP v1 returns 404 with status UNREGISTERED for stale tokens and 400
 * with INVALID_ARGUMENT for malformed ones — both are permanent, so we delete.
 */
async function handleFcmError(res: Response, token: string): Promise<void> {
  let bodyText = "";
  try {
    bodyText = await res.text();
  } catch {
    // ignore
  }

  let errorStatus = "";
  try {
    const parsed = JSON.parse(bodyText) as { error?: { status?: string } };
    errorStatus = parsed?.error?.status || "";
  } catch {
    // non-JSON body — leave errorStatus empty
  }

  const isUnregistered = res.status === 404 || errorStatus === "UNREGISTERED";
  const isInvalid = errorStatus === "INVALID_ARGUMENT";

  if (isUnregistered || isInvalid) {
    try {
      await removePushToken(token);
    } catch {
      // best-effort pruning — ignore
    }
    return;
  }

  console.error(`[FCM] send rejected status=${res.status} fcmStatus=${errorStatus || "?"}`);
}
