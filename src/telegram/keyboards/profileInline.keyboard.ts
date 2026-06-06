import { Markup } from "telegraf";

export const profileInlineKeyboard = Markup.inlineKeyboard([
  [Markup.button.callback("🔙 Назад", "back_to_main")],
  [Markup.button.callback("📜 История покупок", "history")],
]);
