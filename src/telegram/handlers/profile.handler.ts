import { Context } from "telegraf";
import { UserRepository } from "../../repositories/user.repository";
import pool from "../../database/db";
import { profileInlineKeyboard } from "../keyboards/profileInline.keyboard";

const userRepo = new UserRepository();

export const profileHandler = async (ctx: Context) => {
  if (!ctx.from) return;
  const user = await userRepo.createOrGet(ctx.from.id, ctx.from.username);

  const statsQuery = await pool.query(
    `SELECT 
       COUNT(*) FILTER (WHERE status = 'paid') as paid_count,
       COALESCE(SUM(price_rub) FILTER (WHERE status = 'paid'), 0) as total_spent
     FROM purchases 
     WHERE user_id = $1`,
    [user.telegram_id],
  );
  const { paid_count, total_spent } = statsQuery.rows[0];

  await ctx.reply(
    `👤 *Ваш профиль*\n\n` +
      `🆔 ID: ${user.telegram_id}\n` +
      `💰 Баланс: ${user.balance} ₽\n` +
      `📦 Оплаченных покупок: ${paid_count}\n` +
      `💸 Всего потрачено: ${total_spent} ₽\n` +
      `📅 Регистрация: ${user.created_at.toLocaleDateString()}`,
    { parse_mode: "Markdown", ...profileInlineKeyboard },
  );
};
