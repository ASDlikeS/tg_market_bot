import { Context, Markup } from "telegraf";
import { supportKeyboard } from "../keyboards/support.keyboard";

const SUPPORT_BOT_URL = "https://t.me/nexora_support";
const SUPPORT_USERNAME = "@nexora_support_bot";

export const supportHandler = async (ctx: Context) => {
  await ctx.reply(
    "🛜 *Техническая поддержка*\n\n" +
      "По всем вопросам покупки и пополнения обращайтесь:\n" +
      `${SUPPORT_USERNAME}\n\n` +
      "Нажмите на кнопку ниже, чтобы перейти к боту поддержки.",
    { parse_mode: "Markdown", ...supportKeyboard(SUPPORT_BOT_URL) },
  );
};
