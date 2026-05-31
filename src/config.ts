import "dotenv/config";

// Local-development fallback only. Production MUST set TURN_SHARED_SECRET to a
// unique 256-bit+ value that matches the coturn `static-auth-secret`. The
// check-production-secrets gate refuses to deploy while this placeholder is in use.
const DEFAULT_DEV_TURN_SECRET = "dev-insecure-turn-secret-change-me";
const TRUE_ENV_RE = /^(1|true|yes)$/i;

/**
 * Firebase service account, used to mint OAuth2 access tokens for the FCM
 * HTTP v1 API. Accepts the raw service-account JSON string OR a base64-encoded
 * copy of it (Railway secrets sometimes need base64 to survive newlines in the
 * private_key). Returns null on missing/invalid input so the push feature is a
 * silent no-op until the secret is configured.
 */
interface FcmServiceAccount {
  client_email: string;
  private_key: string;
  project_id?: string;
}

function parseFcmServiceAccount(raw: string | undefined): FcmServiceAccount | null {
  const value = (raw || "").trim();
  if (!value) return null;

  const candidates: string[] = [value];
  // Tolerate base64-wrapped JSON.
  if (!value.startsWith("{")) {
    try {
      candidates.push(Buffer.from(value, "base64").toString("utf8"));
    } catch {
      // ignore — fall through to JSON.parse failure below
    }
  }

  for (const candidate of candidates) {
    try {
      const parsed = JSON.parse(candidate) as Partial<FcmServiceAccount>;
      if (
        parsed
        && typeof parsed.client_email === "string"
        && typeof parsed.private_key === "string"
      ) {
        return {
          client_email: parsed.client_email,
          private_key: parsed.private_key,
          ...(typeof parsed.project_id === "string" ? { project_id: parsed.project_id } : {}),
        };
      }
    } catch {
      // try next candidate
    }
  }
  return null;
}

const fcmServiceAccount = parseFcmServiceAccount(process.env.FCM_SERVICE_ACCOUNT);
const fcmProjectId = fcmServiceAccount?.project_id || process.env.FCM_PROJECT_ID || null;

export const config = {
  botToken: process.env.BOT_TOKEN!,
  databaseUrl: process.env.DATABASE_URL || "postgresql://phantom:phantom_secret@localhost:5432/phantom",
  redisUrl: process.env.REDIS_URL || "redis://localhost:6379",
  nodeEnv: process.env.NODE_ENV || "development",

  // Server ports. PORT is honored first so single-port PaaS hosts (Railway,
  // Render, Fly) can inject the public listen port; API_PORT remains the local
  // default. The WS server attaches to this same HTTP server at /ws, so one
  // port serves REST + WebSocket.
  apiPort: parseInt(process.env.PORT || process.env.API_PORT || "3001", 10),
  wsSignalingPort: parseInt(process.env.WS_SIGNALING_PORT || "3002", 10),

  // Session limits
  sessionDefaultTtlSec: parseInt(process.env.SESSION_DEFAULT_TTL_SEC || "3600", 10),
  sessionMaxTtlSec: parseInt(process.env.SESSION_MAX_TTL_SEC || "86400", 10),
  sessionMaxParticipants: parseInt(process.env.SESSION_MAX_PARTICIPANTS || "8", 10),

  // Domain
  domain: process.env.DOMAIN || "localhost",

  // TURN server (for WebRTC)
  turnSharedSecret: process.env.TURN_SHARED_SECRET || DEFAULT_DEV_TURN_SECRET,
  // Plain UDP/TCP TURN host (IP is fine — DTLS-SRTP still encrypts media)
  turnServerHost: process.env.TURN_SERVER_HOST || process.env.TURN_SERVER_IP || "",
  // TURNS host must be a domain (required for a valid TLS certificate).
  // Falls back to plain host if no dedicated TURNS host is configured.
  turnsServerHost: process.env.TURNS_SERVER_HOST || process.env.TURN_SERVER_HOST || "",
  turnPort: parseInt(process.env.TURN_PORT || "3478", 10),
  turnsPort: parseInt(process.env.TURNS_PORT || "5349", 10),

  // Off by default: user/session/call identifiers in logs are sensitive metadata.
  metadataLogs: TRUE_ENV_RE.test(process.env.PHANTOM_METADATA_LOGS || ""),

  // Skip the Telegram bot (long-polling) entirely — set on the native-only
  // backend so it doesn't 409-conflict with the Mini App deployment that shares
  // the same BOT_TOKEN. The REST API + WebSocket server still run.
  disableTelegramBot: TRUE_ENV_RE.test(process.env.DISABLE_TELEGRAM_BOT || ""),

  // Android push (FCM HTTP v1). Null when FCM_SERVICE_ACCOUNT is unset/invalid,
  // which disables the entire push feature (silent no-op). fcmProjectId is
  // derived from the service-account JSON's project_id, falling back to env.
  fcmServiceAccount,
  fcmProjectId,
} as const;

if (!config.botToken) {
  throw new Error("BOT_TOKEN is required in .env");
}

if (
  config.nodeEnv === "production"
  && (!process.env.TURN_SHARED_SECRET || process.env.TURN_SHARED_SECRET === DEFAULT_DEV_TURN_SECRET)
) {
  throw new Error("TURN_SHARED_SECRET must be set to a strong unique value in production");
}
