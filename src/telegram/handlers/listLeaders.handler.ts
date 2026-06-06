import { Context, Markup } from "telegraf";
import pool from "../../database/db";

export const listLeadersHandler = async (ctx: Context) => {
  if (!ctx.from) return;

  const query = `
    SELECT 
      u.telegram_id,
      u.nickname,
      COALESCE(SUM(p.price_rub), 0) as total_spent
    FROM users u
    LEFT JOIN purchases p ON u.telegram_id = p.user_id AND p.status = 'paid'
    GROUP BY u.telegram_id
    ORDER BY total_spent DESC
    LIMIT 10
  `;

  const res = await pool.query(query);
  const leaders = res.rows;

  if (leaders.length === 0) {
    await ctx.reply(
      "🏆 Пока нет лидеров. Совершайте покупки, чтобы попасть в топ!",
    );
    return;
  }

  let message = "🏆 *Топ-10 игроков месяца*\n\n";
  for (let i = 0; i < leaders.length; i++) {
    const user = leaders[i];
    const medal =
      i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : `${i + 1}.`;
    const name = user.nickname || `id${user.telegram_id}`;
    message += `${medal} ${name} — ${user.total_spent} ₽\n`;
  }

  message += "\n🎮 Трое победителей в конце месяца получат ключи GTA 6!";

  const keyboard = Markup.inlineKeyboard([
    [Markup.button.callback("🔙 Главное меню", "back_to_main")],
  ]);

  await ctx.reply(message, { parse_mode: "Markdown", ...keyboard });
};
