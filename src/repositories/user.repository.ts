import pool from "../database/db";

export interface User {
  telegram_id: number;
  nickname: string;
  balance: number;
  created_at: Date;
  updated_at: Date;
}

export class UserRepository {
  public async createOrGet(
    telegramId: number,
    nickname?: string,
  ): Promise<User> {
    const query = `
        INSERT INTO users (telegram_id, nickname, balance)
        VALUES ($1, $2, 0)
        ON CONFLICT (telegram_id) DO UPDATE
        SET nickname = COALESCE(EXCLUDED.nickname, users.nickname)
        RETURNING *
        `;

    const res = await pool.query(query, [telegramId, nickname || null]);
    return res.rows[0];
  }

  public async getBalance(telegramId: number): Promise<number> {
    const res = await pool.query(
      `
         SELECT balance FROM users WHERE telegram_id = $1   
        `,
      [telegramId],
    );

    if (res.rows.length == 0) return 0;
    return res.rows[0].balance;
  }

  async updateBalance(telegramId: number, newBalance: number): Promise<void> {
    await pool.query(
      "UPDATE users SET balance = $1, updated_at = NOW() WHERE telegram_id = $2",
      [newBalance, telegramId],
    );
  }
}
