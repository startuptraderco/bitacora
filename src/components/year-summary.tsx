import Link from "next/link";
import { monthName } from "@/lib/dates";
import {
  formatAmount,
  formatEffectiveness,
  formatRatio,
  formatWholeAmount,
  toneClass,
} from "@/lib/format";
import { summarize } from "@/lib/stats";
import type { DailyResult } from "@/lib/types";

export function YearSummary({
  year,
  selectedMonth,
  rows,
}: {
  year: string;
  selectedMonth: string;
  rows: DailyResult[];
}) {
  const total = summarize(rows);
  const monthNumber = selectedMonth.slice(5);
  const months = Array.from({ length: 12 }, (_, index) => {
    const key = `${year}-${String(index + 1).padStart(2, "0")}`;
    return { key, summary: summarize(rows.filter((row) => row.tradeDate.startsWith(key))) };
  });

  return (
    <section className="card">
      <header className="flex items-center justify-between gap-3">
        <div>
          <h2 className="card-title">{year}</h2>
          <p className="muted mt-1 text-xs">Resumen del año</p>
        </div>
        <nav className="flex items-center gap-1" aria-label="Cambiar de año">
          <Link
            href={`/dashboard?mes=${Number(year) - 1}-${monthNumber}`}
            className="nav-arrow"
            aria-label="Año anterior"
            scroll={false}
          >
            ‹
          </Link>
          <Link
            href={`/dashboard?mes=${Number(year) + 1}-${monthNumber}`}
            className="nav-arrow"
            aria-label="Año siguiente"
            scroll={false}
          >
            ›
          </Link>
        </nav>
      </header>

      <table className="year-table">
        <thead>
          <tr>
            <th>Mes</th>
            <th>Verdes / rojos</th>
            <th>Efect.</th>
            <th>Neto</th>
          </tr>
        </thead>
        <tbody>
          {months.map(({ key, summary }) => (
            <tr
              key={key}
              className={`${key === selectedMonth ? "is-selected" : ""} ${summary.days ? "" : "is-empty"}`}
            >
              <td>
                <Link href={`/dashboard?mes=${key}`} className="capitalize" scroll={false}>
                  {monthName(key)}
                </Link>
              </td>
              <td>
                {summary.days ? (
                  <>
                    <span className="tone-up">{summary.green}</span>
                    {" / "}
                    <span className="tone-down">{summary.red}</span>
                  </>
                ) : (
                  "—"
                )}
              </td>
              <td>{formatEffectiveness(summary.effectiveness)}</td>
              <td className={summary.days ? toneClass(summary.net) : ""}>
                {summary.days ? formatWholeAmount(summary.net) : "—"}
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td>Año</td>
            <td>
              <span className="tone-up">{total.green}</span>
              {" / "}
              <span className="tone-down">{total.red}</span>
            </td>
            <td>{formatEffectiveness(total.effectiveness)}</td>
            <td className={toneClass(total.net)}>{formatWholeAmount(total.net)}</td>
          </tr>
        </tfoot>
      </table>

      <dl className="stat-list">
        <div>
          <dt>Prom. día verde</dt>
          <dd className="tone-up">{total.green ? formatAmount(total.avgGreen) : "—"}</dd>
        </div>
        <div>
          <dt>Prom. día rojo</dt>
          <dd className="tone-down">{total.red ? formatAmount(-total.avgRed) : "—"}</dd>
        </div>
        <div>
          <dt>Ratio</dt>
          <dd>{formatRatio(total.ratio)}</dd>
        </div>
      </dl>
    </section>
  );
}
