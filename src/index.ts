import { Telegraf } from "telegraf";

const token = process.env.BOT_TOKEN;
if (!token) throw new Error("BOT_TOKEN не указан в .env");

const bot = new Telegraf(token);

bot.start((ctx) => {
  ctx.reply(
    "Привет! Я бот для продажи игровой валюты.\nПока умею только отвечать на /start.",
  );
});

bot.launch();
console.log("Bot started!");

process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));
