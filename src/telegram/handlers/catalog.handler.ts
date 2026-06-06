import { Context, Markup } from "telegraf";
import path from "path";

const games = [
  {
    id: "clash_of_clans",
    name: "Clash of Clans",
    image: "images/clash_of_clans.png",
  },
  { id: "fortnite", name: "Fortnite", image: "images/fortnite.png" },
  { id: "arc_raiders", name: "Arc Raiders", image: "images/arc_raiders.png" },
  {
    id: "dead_by_daylight",
    name: "Dead by Daylight",
    image: "images/dead_by_daylight.png",
  },
  { id: "pubg", name: "PUBG", image: "images/pubg.png" },
];

export const catalogHandler = async (ctx: Context) => {
  for (const game of games) {
    const keyboard = Markup.inlineKeyboard([
      [Markup.button.callback("➡️ Перейти", `game_${game.id}`)],
    ]);

    try {
      await ctx.replyWithPhoto(
        { source: path.join(process.cwd(), game.image) },
        { caption: `🎮 *${game.name}*`, parse_mode: "Markdown", ...keyboard },
      );
    } catch {
      await ctx.reply(`🎮 *${game.name}*`, {
        parse_mode: "Markdown",
        ...keyboard,
      });
    }
  }

  await ctx.reply(
    "🔍 Выберите игру",
    Markup.inlineKeyboard([
      [Markup.button.callback("🔙 Главное меню", "back_to_main")],
    ]),
  );
};
