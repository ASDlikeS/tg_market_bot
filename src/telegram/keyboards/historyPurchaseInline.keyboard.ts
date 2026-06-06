import { Markup } from "telegraf";

export const historyPurchaseInlineKeyboard = Markup.inlineKeyboard([
  [Markup.button.callback("◀️", "noop"), Markup.button.callback("▶️", "noop")],
  [Markup.button.callback("🔙 Назад", "back_to_profile")],
]);
