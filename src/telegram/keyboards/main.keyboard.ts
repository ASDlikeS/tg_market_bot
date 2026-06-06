import { Markup } from "telegraf";

export const mainKeyboard = Markup.keyboard([
  ["👤 Профиль", "📦 Каталог"],
  ["🏆 Лидеры", "🛜 Поддержка"],
])
  .resize()
  .persistent();
