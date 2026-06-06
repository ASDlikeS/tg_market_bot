import pool from "../database/db";

export type PurchaseStatus = "pending" | "paid" | "canceled";

export interface Purchase {
  id: number;
  user_id: number;
  game: string;
  currency_amount: number;
  price_rub: number;
  status: PurchaseStatus;
  created_at: Date;
  updated_at: Date;
}

export class PurchaseRepository {
  async create(
    userId: number,
    game: string,
    currencyAmount: number,
    priceRub: number,
  ): Promise<Purchase> {
    const result = await pool.query(
      `INSERT INTO purchases (user_id, game, currency_amount, price_rub, status)
       VALUES ($1, $2, $3, $4, 'pending')
       RETURNING *`,
      [userId, game, currencyAmount, priceRub],
    );
    return result.rows[0];
  }

  async findByUser(userId: number): Promise<Purchase[]> {
    const result = await pool.query(
      `SELECT * FROM purchases WHERE user_id = $1 ORDER BY created_at DESC`,
      [userId],
    );
    return result.rows;
  }

  async updateStatus(
    purchaseId: number,
    status: PurchaseStatus,
  ): Promise<void> {
    await pool.query(
      `UPDATE purchases SET status = $1, updated_at = NOW() WHERE id = $2`,
      [status, purchaseId],
    );
  }
}
