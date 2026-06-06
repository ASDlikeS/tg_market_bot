import { Markup } from "telegraf";

export const supportKeyboard = (SUPPORT_BOT_URL: string) =>
  Markup.inlineKeyboard([
    [Markup.button.url("📩 Написать в поддержку", SUPPORT_BOT_URL)],
    [Markup.button.callback("🔙 Главное меню", "back_to_main")],
  ]);
