import { Context, Telegraf } from "telegraf";
import { UserRepository } from "../../repositories/user.repository";
import { mainKeyboard } from "../keyboards/main.keyboard";

const userRepo = new UserRepository();

export const startHandler =
  (bot: Telegraf, keyboard = mainKeyboard) =>
  async (ctx: Context) => {
    if (!ctx.from) return;
    await userRepo.createOrGet(ctx.from.id, ctx.from.username);
    await ctx.reply(
      "Добро пожаловать в NEXORA Shop! САМАЯ ДЕШЕВАЯ игровая валюта НА ВСЕМ РЫНКЕ!.\nВыбери действие:",
      keyboard,
    );
  };
