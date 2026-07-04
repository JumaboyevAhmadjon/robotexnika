import "dotenv/config";
import { Telegraf } from "telegraf";
import { registerHandlers } from "./handlers";

const token = process.env.TELEGRAM_BOT_TOKEN;
if (!token) {
  throw new Error("TELEGRAM_BOT_TOKEN environment variable is not set");
}

const bot = new Telegraf(token);
registerHandlers(bot);

// `bot.launch()`ning qaytargan promise'i bot to'xtatilmaguncha hal bo'lmaydi
// (ichida polling loop davom etadi) — shuning uchun ulanish tasdig'i uchun
// ikkinchi argument (onLaunch callback) ishlatiladi, u faqat `getMe()`
// muvaffaqiyatli bo'lgach, polling boshlanishidan oldin chaqiriladi.
bot
  .launch(() => console.log("Robotexnika Telegram bot ishga tushdi (long-polling)"))
  .catch((error) => console.error("Bot ishga tushishida xatolik:", error));

process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));
