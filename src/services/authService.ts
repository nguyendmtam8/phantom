// ============================================================
// Auth Service — Telegram WebApp initData validation
// ============================================================

import crypto from "crypto";
import type { Request, Response, NextFunction } from "express";
import { pool } from "../models/db.js";
import type { TgUser, DbUser } from "../types.js";
import { restError } from "../api/protocolEnvelopes.js";
import { authenticateDeviceLifecycleAppRequest } from "./deviceLifecycleAppAuth.js";
import { createRuntimeDeviceLifecycleAppAuthTokenResolver } from "./deviceLifecycleAppTokenResolver.js";
import { getAppAccountDisplayName } from "./appAccountService.js";

const TELEGRAM_AUTH_MAX_AGE_SEC = Math.max(
  60,
  Math.min(parseInt(process.env.TELEGRAM_AUTH_MAX_AGE_SEC || "86400", 10) || 86400, 86400)
);
const TELEGRAM_AUTH_FUTURE_SKEW_SEC = Math.max(
  0,
  Math.min(parseInt(process.env.TELEGRAM_AUTH_FUTURE_SKEW_SEC || "300", 10) || 300, 300)
);
const MAX_INIT_DATA_BYTES = 8 * 1024;

function timingSafeEqualHex(a: string, b: string): boolean {
  if (!/^[0-9a-f]{64}$/i.test(a) || !/^[0-9a-f]{64}$/i.test(b)) return false;
  const left = Buffer.from(a, "hex");
  const right = Buffer.from(b, "hex");
  return left.length === right.length && crypto.timingSafeEqual(left, right);
}

function readInitDataHeader(req: Request): string | null {
  const raw = req.headers["x-init-data"];
  const initData = Array.isArray(raw) ? raw[0] : raw;
  if (typeof initData !== "string" || !initData) return null;
  if (Buffer.byteLength(initData, "utf8") > MAX_INIT_DATA_BYTES) return null;
  return initData;
}

function parsePositiveSafeInteger(value: unknown, fieldName: string): number {
  const parsed = typeof value === "number"
    ? value
    : typeof value === "string" && /^[0-9]+$/.test(value)
      ? Number(value)
      : NaN;

  if (!Number.isSafeInteger(parsed) || parsed <= 0) {
    throw new Error(`invalid_db_user_${fieldName}`);
  }

  return parsed;
}

function timestampToString(value: unknown): string {
  return value instanceof Date ? value.toISOString() : String(value);
}

export function normalizeDbUserRow(row: any): DbUser {
  return {
    id: parsePositiveSafeInteger(row?.id, "id"),
    // Native app-owned users have no Telegram id (tg_id IS NULL).
    tg_id: row?.tg_id === null || row?.tg_id === undefined
      ? null
      : parsePositiveSafeInteger(row.tg_id, "tg_id"),
    public_key: typeof row?.public_key === "string" ? row.public_key : null,
    created_at: timestampToString(row?.created_at),
  };
}

/** Validate Telegram WebApp initData and extract user */
export function validateInitData(initData: string): TgUser | null {
  try {
    const BOT_TOKEN = process.env.BOT_TOKEN;
    if (!BOT_TOKEN) return null;

    const params = new URLSearchParams(initData);
    const hash = params.get("hash");
    if (!hash) return null;

    params.delete("hash");
    const checkString = [...params.entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([k, v]) => `${k}=${v}`)
      .join("\n");

    const secretKey = crypto.createHmac("sha256", "WebAppData").update(BOT_TOKEN).digest();
    const computedHash = crypto.createHmac("sha256", secretKey).update(checkString).digest("hex");

    if (!timingSafeEqualHex(computedHash, hash)) return null;

    const userJson = params.get("user");
    if (!userJson) return null;
    const user = JSON.parse(userJson);
    if (!Number.isSafeInteger(user?.id) || user.id <= 0) return null;

    const authDate = parseInt(params.get("auth_date") || "0");
    if (!Number.isFinite(authDate) || authDate <= 0) return null;
    const nowSec = Date.now() / 1000;
    if (authDate - nowSec > TELEGRAM_AUTH_FUTURE_SKEW_SEC) return null;
    if (nowSec - authDate > TELEGRAM_AUTH_MAX_AGE_SEC) return null;

    return { userId: user.id, username: user.username, firstName: user.first_name };
  } catch {
    return null;
  }
}

/** Upsert user in DB — only creates identity record, nothing more */
export async function upsertUser(tgUser: TgUser): Promise<DbUser> {
  const res = await pool.query(
    `INSERT INTO users (tg_id) VALUES ($1)
     ON CONFLICT (tg_id) DO UPDATE SET tg_id = EXCLUDED.tg_id
     RETURNING *`,
    [tgUser.userId]
  );
  return normalizeDbUserRow(res.rows[0]);
}

/** Get DB user by Telegram ID */
export async function getUserByTgId(tgId: number): Promise<DbUser | null> {
  const res = await pool.query("SELECT * FROM users WHERE tg_id = $1", [tgId]);
  return res.rows[0] ? normalizeDbUserRow(res.rows[0]) : null;
}

/** Express middleware: require valid Telegram auth */
export function requireAuth(req: Request, res: Response, next: NextFunction): void {
  const initData = readInitDataHeader(req);
  if (!initData) {
    res.status(401).json(restError("auth_required"));
    return;
  }
  const tgUser = validateInitData(initData);
  if (!tgUser) {
    res.status(401).json(restError("auth_invalid"));
    return;
  }
  req.tgUser = tgUser;
  next();
}

/** Express middleware: optional auth (sets tgUser if valid, continues either way) */
export function optionalAuth(req: Request, res: Response, next: NextFunction): void {
  const initData = readInitDataHeader(req);
  if (initData) {
    const tgUser = validateInitData(initData);
    if (tgUser) req.tgUser = tgUser;
  }
  next();
}

// ============================================================
// Unified auth — accept app-owned device tokens OR Telegram initData
// ============================================================
//
// Native clients authenticate with `Authorization: Phantom-App-Device-V1
// <token>` (app-owned, no Telegram dependency). Telegram Mini App clients keep
// sending `X-Init-Data`. Both schemes resolve to the same `req.authUser`
// (internal `users.id` + display name), so route handlers stay scheme-agnostic.

const appDeviceTokenResolver = createRuntimeDeviceLifecycleAppAuthTokenResolver();

function hasAuthorizationHeader(req: Request): boolean {
  const value = req.headers["authorization"];
  if (Array.isArray(value)) return value.length > 0;
  return typeof value === "string" && value.length > 0;
}

/**
 * Require either app-owned device-token auth or Telegram initData auth.
 * App-owned auth wins when an `Authorization` header is present; otherwise we
 * fall back to the Telegram bridge. Populates `req.authUser`.
 */
export async function requireAnyAuth(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    if (hasAuthorizationHeader(req)) {
      const result = await authenticateDeviceLifecycleAppRequest(req, appDeviceTokenResolver);
      if (!result.ok) {
        res.status(401).json(restError(result.error));
        return;
      }
      const displayName = await getAppAccountDisplayName(result.user.accountId);
      req.authUser = {
        userId: result.user.userId,
        displayName: displayName || "Phantom user",
        scheme: "app-owned-device",
        accountId: result.user.accountId,
        deviceId: result.user.deviceId,
      };
      next();
      return;
    }

    const initData = readInitDataHeader(req);
    if (!initData) {
      res.status(401).json(restError("auth_required"));
      return;
    }
    const tgUser = validateInitData(initData);
    if (!tgUser) {
      res.status(401).json(restError("auth_invalid"));
      return;
    }
    const dbUser = await upsertUser(tgUser);
    req.tgUser = tgUser;
    req.authUser = {
      userId: dbUser.id,
      displayName: tgUser.firstName || tgUser.username || "Anon",
      scheme: "telegram",
      tgId: tgUser.userId,
    };
    next();
  } catch (err) {
    console.error("[AUTH] requireAnyAuth error", err);
    res.status(500).json(restError("internal_error"));
  }
}
