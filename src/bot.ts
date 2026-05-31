// ============================================================
// Phantom Bot — Telegram entry point
// ============================================================

import { Bot, InlineKeyboard, type Context } from "grammy";
import { config } from "./config.js";
import { pool } from "./models/db.js";
import { redis } from "./models/redis.js";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import { upsertUser } from "./services/authService.js";
import { createSession, getSessionByInvite } from "./services/sessionService.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// ── Database init ───────────────────────────────────────────

async function initDb() {
  const schemaPath = join(__dirname, "models", "schema.sql");
  const schema = readFileSync(schemaPath, "utf8");
  await pool.query(schema);
  console.log("✅ Database schema initialized");
}

// ── Bot setup ───────────────────────────────────────────────

async function main() {
  console.log("🔒 Starting Phantom...");
  await initDb();

  // Start API + WebSocket server
  await import("./api/server.js");
  await import("./api/wsServer.js");

  const bot = new Bot<Context>(config.botToken);

  // ── /start — welcome or deep link join ──────────────────

  bot.command("start", async (ctx) => {
    if (!ctx.from || ctx.from.is_bot) return;

    const dbUser = await upsertUser({
      userId: ctx.from.id,
      username: ctx.from.username,
      firstName: ctx.from.first_name,
    });

    // Check for deep link: /start session_<invite_code>
    const payload = ctx.match?.trim();
    if (payload && payload.startsWith("session_")) {
      const inviteCode = payload.slice(8);
      const session = await getSessionByInvite(inviteCode);

      if (!session) {
        await ctx.reply("❌ Сессия не найдена или истекла.", { parse_mode: "HTML" });
        return;
      }

      // Open Mini App with session context
      const kb = new InlineKeyboard().webApp(
        "🔒 Войти в сессию",
        `https://${config.domain}/#join/${inviteCode}`
      );

      await ctx.reply(
        `<b>🔒 Вас пригласили в защищённую сессию</b>\n\n` +
        `Участников: ${session.participants.length}/${session.max_participants}\n` +
        `Нажмите кнопку, чтобы войти.`,
        { parse_mode: "HTML", reply_markup: kb }
      );
      return;
    }

    // Normal /start — welcome screen
    const kb = new InlineKeyboard().webApp("🔒 Открыть Phantom", `https://${config.domain}/`);

    await ctx.reply(
      `<b>🔒 Phantom</b>\n\n` +
      `Защищённый мессенджер с эфемерными сессиями.\n\n` +
      `• Создайте сессию\n` +
      `• Отправьте ссылку собеседнику\n` +
      `• Общайтесь текстом, голосом или видео\n` +
      `• Завершите — все данные уничтожены\n\n` +
      `<i>Ни одного следа после завершения.</i>`,
      { parse_mode: "HTML", reply_markup: kb }
    );
  });

  // ── /new — quick session creation ───────────────────────

  bot.command("new", async (ctx) => {
    if (!ctx.from || ctx.from.is_bot) return;

    const dbUser = await upsertUser({
      userId: ctx.from.id,
      username: ctx.from.username,
      firstName: ctx.from.first_name,
    });

    const session = await createSession(
      dbUser.id,
      ctx.from.first_name || ctx.from.username || "Anon",
      { type: "chat", ttl_sec: config.sessionDefaultTtlSec, tg_id: ctx.from.id }
    );

    const inviteLink = `https://t.me/${(await bot.api.getMe()).username}?start=session_${session.invite_code}`;

    const kb = new InlineKeyboard()
      .webApp("🔒 Открыть сессию", `https://${config.domain}/#session/${session.id}`)
      .row()
      .url("📤 Поделиться ссылкой", `https://t.me/share/url?url=${encodeURIComponent(inviteLink)}&text=${encodeURIComponent("Заходи в Phantom — защищённый чат")}`);

    await ctx.reply(
      `<b>✅ Сессия создана</b>\n\n` +
      `🔗 Ссылка для приглашения:\n<code>${inviteLink}</code>\n\n` +
      `⏱ Автоуничтожение через ${Math.round(session.ttl_sec / 60)} мин.\n\n` +
      `Отправьте ссылку собеседнику или нажмите кнопку ниже.`,
      { parse_mode: "HTML", reply_markup: kb }
    );
  });

  // ── /help ───────────────────────────────────────────────

  bot.command("help", async (ctx) => {
    await ctx.reply(
      `<b>🔒 Phantom — команды</b>\n\n` +
      `/start — Открыть Phantom\n` +
      `/new — Создать новую сессию\n` +
      `/help — Эта справка\n\n` +
      `<b>Как работает:</b>\n` +
      `1. /new — создаёте сессию\n` +
      `2. Отправляете ссылку собеседнику\n` +
      `3. Общаетесь (текст, голос, видео)\n` +
      `4. Завершаете — все данные уничтожены\n\n` +
      `<i>Сообщения зашифрованы E2E.\nСервер не может их прочитать.</i>`,
      { parse_mode: "HTML" }
    );
  });

  // ── Bot commands menu + polling ─────────────────────────
  // Skipped on the native-only backend (DISABLE_TELEGRAM_BOT), which shares the
  // BOT_TOKEN with the Mini App deployment — running getUpdates here would 409.

  if (config.disableTelegramBot) {
    console.log("⏸️  Telegram bot disabled (DISABLE_TELEGRAM_BOT) — REST API + WebSocket only");
  } else {
    await bot.api.setMyCommands([
      { command: "start", description: "Открыть Phantom" },
      { command: "new", description: "Создать сессию" },
      { command: "help", description: "Справка" },
    ]);

    await bot.api.setChatMenuButton({
      menu_button: {
        type: "web_app",
        text: "🔒 Phantom",
        web_app: { url: `https://${config.domain}/` },
      },
    });

    const me = await bot.api.getMe();
    console.log(`🤖 Bot: @${me.username}`);

    await bot.api.deleteWebhook({ drop_pending_updates: true });
    bot.start({
      onStart: (info) => console.log(`✅ Polling started as @${info.username}`),
    });
  }

  // ── Graceful shutdown ───────────────────────────────────

  const shutdown = async () => {
    console.log("\n🛑 Shutting down Phantom...");
    bot.stop();
    redis.disconnect();
    await pool.end();
    process.exit(0);
  };

  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
