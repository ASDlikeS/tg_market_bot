import { Telegraf } from "telegraf";
import { mainKeyboard } from "./telegram/keyboards/main.keyboard";
import { startHandler } from "./telegram/handlers/start.handler";
import { profileHandler } from "./telegram/handlers/profile.handler";
import { supportHandler } from "./telegram/handlers/support.handler.ts";
import { catalogHandler } from "./telegram/handlers/catalog.handler";
import { listLeadersHandler } from "./telegram/handlers/listLeaders.handler";

const token = process.env.BOT_TOKEN;
if (!token) throw new Error("BOT_TOKEN не указан в .env");

const bot = new Telegraf(token);

bot.start(startHandler(bot, mainKeyboard));
bot.hears("👤 Профиль", profileHandler);
bot.hears("📦 Каталог", catalogHandler);
bot.hears("🏆 Лидеры", listLeadersHandler);
bot.hears("🛜 Поддержка", supportHandler);

bot.action("back_to_main", async (ctx) => {
  await ctx.answerCbQuery();
  await ctx.reply("Главное меню:", mainKeyboard);
  await ctx.deleteMessage();
});

bot.launch();
console.log("Bot started");

process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));
