import "server-only";
import { ensureSchema, query } from "@/lib/db";
import type { DailyResult } from "@/lib/types";

type ResultRow = {
  id: string;
  trade_date: string;
  pnl: string;
};

export async function listResults(userId: string): Promise<DailyResult[]> {
  await ensureSchema();
  const result = await query<ResultRow>(
    `SELECT id,
            to_char(trade_date, 'YYYY-MM-DD') AS trade_date,
            pnl::text AS pnl
     FROM daily_results
     WHERE user_id = $1
     ORDER BY trade_date DESC`,
    [userId],
  );
  return result.rows.map((row) => ({
    id: row.id,
    tradeDate: row.trade_date,
    pnl: Math.round(Number(row.pnl) * 100) / 100,
  }));
}

/** Un resultado por fecha: si el día ya existe, se actualiza el monto. */
export async function saveDailyResult(input: {
  userId: string;
  tradeDate: string;
  pnl: number;
}) {
  await ensureSchema();
  await query(
    `INSERT INTO daily_results (user_id, trade_date, pnl)
     VALUES ($1, $2, $3)
     ON CONFLICT (user_id, trade_date)
     DO UPDATE SET pnl = EXCLUDED.pnl, updated_at = now()`,
    [input.userId, input.tradeDate, input.pnl],
  );
}

