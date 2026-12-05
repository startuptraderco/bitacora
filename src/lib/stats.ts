import { addDays, monthEnd, weekStart } from "@/lib/dates";
import type { DailyResult } from "@/lib/types";

export type Summary = {
  /** Días operados (verdes, rojos y en cero). */
  days: number;
  green: number;
  red: number;
  net: number;
  /** Días verdes entre días operados. */
  effectiveness: number | null;
  /** Promedio ganado en un día verde. */
  avgGreen: number;
  /** Promedio perdido en un día rojo, en positivo. */
  avgRed: number;
  /** avgGreen / avgRed. Hace falta al menos un día de cada color. */
  ratio: number | null;
};

export type WeekGroup = {
  from: string;
  to: string;
  days: DailyResult[];
  summary: Summary;
};

function round(value: number) {
  return Math.round(value * 100) / 100;
}

export function summarize(rows: DailyResult[]): Summary {
  let green = 0;
  let red = 0;
  let profit = 0;
  let loss = 0;

  for (const row of rows) {
    if (row.pnl > 0) {
      green += 1;
      profit += row.pnl;
    } else if (row.pnl < 0) {
      red += 1;
      loss -= row.pnl;
    }
  }

  const avgGreen = green ? profit / green : 0;
  const avgRed = red ? loss / red : 0;

  return {
    days: rows.length,
    green,
    red,
    net: round(profit - loss),
    effectiveness: rows.length ? green / rows.length : null,
    avgGreen: round(avgGreen),
    avgRed: round(avgRed),
    ratio: green && red ? avgGreen / avgRed : null,
  };
}

/**
 * Agrupa los días de un mes por semana (lunes a domingo), de más antiguo a más reciente.
 * El rango de cada semana se recorta a los límites del mes.
 */
export function groupByWeek(rows: DailyResult[], month: string): WeekGroup[] {
  const first = `${month}-01`;
  const last = monthEnd(month);
  const weeks = new Map<string, DailyResult[]>();

  for (const row of rows) {
    const key = weekStart(row.tradeDate);
    const list = weeks.get(key);
    if (list) list.push(row);
    else weeks.set(key, [row]);
  }

  return [...weeks.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([monday, days]) => {
      const sunday = addDays(monday, 6);
      return {
        from: monday < first ? first : monday,
        to: sunday > last ? last : sunday,
        days: [...days].sort((a, b) => a.tradeDate.localeCompare(b.tradeDate)),
        summary: summarize(days),
      };
    });
}
