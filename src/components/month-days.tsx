import Link from "next/link";
import { dayLabel, monthTitle, rangeLabel, shiftMonth } from "@/lib/dates";
import { formatAmount, formatEffectiveness, formatRatio, toneClass } from "@/lib/format";
import { groupByWeek, summarize } from "@/lib/stats";
import type { DailyResult } from "@/lib/types";

export function MonthDays({
  month,
  rows,
  isCurrent,
}: {
  month: string;
  rows: DailyResult[];
  isCurrent: boolean;
}) {
  const summary = summarize(rows);
  const weeks = groupByWeek(rows, month);

  return (
    <section className="card">
      <header className="flex items-center justify-between gap-3">
        <div>
          <h2 className="card-title capitalize">{monthTitle(month)}</h2>
          <p className="muted mt-1 text-xs">{isCurrent ? "Mes en curso" : "Días del mes"}</p>
        </div>
        <nav className="flex items-center gap-1" aria-label="Cambiar de mes">
          <Link
            href={`/dashboard?mes=${shiftMonth(month, -1)}`}
            className="nav-arrow"
            aria-label="Mes anterior"
            scroll={false}
          >
            ‹
          </Link>
          <Link
            href={`/dashboard?mes=${shiftMonth(month, 1)}`}
            className="nav-arrow"
            aria-label="Mes siguiente"
            scroll={false}
          >
            ›
          </Link>
        </nav>
      </header>

      {weeks.length === 0 ? (
        <p className="muted mt-6 text-sm">Sin días registrados en este mes.</p>
      ) : (
        <div className="mt-2.5 space-y-2.5">
          {weeks.map((week) => (
            <div key={week.from}>
              <div className="week-head">
                <span>Semana {rangeLabel(week.from, week.to)}</span>
                <span className="flex items-center gap-2.5">
                  <span>
                    <span className="tone-up">{week.summary.green}</span>
                    {" / "}
                    <span className="tone-down">{week.summary.red}</span>
                  </span>
                  <span>{formatEffectiveness(week.summary.effectiveness)}</span>
                  <span className={`week-net ${toneClass(week.summary.net)}`}>
                    {formatAmount(week.summary.net)}
                  </span>
                </span>
              </div>
              <ul className="mt-1">
                {week.days.map((day) => {
                  const label = dayLabel(day.tradeDate);
                  return (
                    <li key={day.id} className="day-row">
                      <span className={`day-dot ${toneClass(day.pnl)}`} aria-hidden />
                      <span className="day-name">
                        <span className="muted">{label.weekday}</span> {label.day}
                      </span>
                      <span className={`day-amount ${toneClass(day.pnl)}`}>
                        {formatAmount(day.pnl)}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      )}

      {weeks.length > 0 ? (
        <footer className="total-row">
          <span>Mes</span>
          <span className="flex flex-wrap items-center justify-end gap-x-2.5 gap-y-1">
            <span>
              <span className="muted font-normal">prom verde </span>
              <span className="tone-up">
                {summary.green ? formatAmount(summary.avgGreen) : "—"}
              </span>
            </span>
            <span>
              <span className="muted font-normal">prom rojo </span>
              <span className="tone-down">
                {summary.red ? formatAmount(-summary.avgRed) : "—"}
              </span>
            </span>
            <span>
              <span className="tone-up">{summary.green}</span>
              {" / "}
              <span className="tone-down">{summary.red}</span>
            </span>
            <span>{formatEffectiveness(summary.effectiveness)}</span>
            <span>
              <span className="muted font-normal">R </span>
              {formatRatio(summary.ratio)}
            </span>
            <span className={`month-net ${toneClass(summary.net)}`}>
              {formatAmount(summary.net)}
            </span>
          </span>
        </footer>
      ) : null}
    </section>
  );
}
