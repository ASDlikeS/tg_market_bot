import { Context } from "telegraf";
import {
  PurchaseRepository,
  type PurchaseStatus,
} from "../../repositories/purchase.repository";
import { historyPurchaseInlineKeyboard } from "../keyboards/historyPurchaseInline.keyboard";

const purchaseRepo = new PurchaseRepository();

const statusEmoji: Record<PurchaseStatus, string> = {
  pending: "⏳",
  paid: "✅",
  canceled: "❌",
};

export const historyHandler = async (ctx: Context) => {
  if (!ctx.from) return;

  const purchases = await purchaseRepo.findByUser(ctx.from.id);

  if (purchases.length === 0) {
    await ctx.reply("📜 История покупок пуста.");
    return;
  }

  let message = "📜 *История покупок*\n\n";
  for (const p of purchases) {
    message += `${statusEmoji[p.status]} *${p.game}* — ${p.currency_amount} ед. — ${p.price_rub}₽\n`;
    message += `   🕒 ${p.created_at.toLocaleString()}\n\n`;
  }

  await ctx.reply(message, {
    parse_mode: "Markdown",
    ...historyPurchaseInlineKeyboard,
  });
};
