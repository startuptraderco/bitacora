import { formatAmount, formatEffectiveness, formatRatio, toneClass } from "@/lib/format";
import type { Summary } from "@/lib/stats";

export function SummaryCard({
  title,
  detail,
  summary,
}: {
  title: string;
  detail: string;
  summary: Summary;
}) {
  return (
    <article className="card">
      <header className="flex items-baseline justify-between gap-3">
        <h2 className="card-title">{title}</h2>
        <p className="muted text-xs">{detail}</p>
      </header>

      <div className="mt-2.5 flex items-end justify-between gap-3">
        <p className={`big-number ${toneClass(summary.net)}`}>{formatAmount(summary.net)}</p>
        <p className="text-right">
          <span className="big-number text-white">
            {formatEffectiveness(summary.effectiveness)}
          </span>
          <span className="muted mt-0.5 block text-[0.65rem]">efectividad</span>
        </p>
      </div>

      <DayBar summary={summary} />

      <dl className="stat-list">
        <div>
          <dt>Prom. día verde</dt>
          <dd className="tone-up">{summary.green ? formatAmount(summary.avgGreen) : "—"}</dd>
        </div>
        <div>
          <dt>Prom. día rojo</dt>
          <dd className="tone-down">{summary.red ? formatAmount(-summary.avgRed) : "—"}</dd>
        </div>
        <div>
          <dt>Ratio</dt>
          <dd>{formatRatio(summary.ratio)}</dd>
        </div>
      </dl>
    </article>
  );
}

/** Días verdes y rojos, con una barra proporcional. */
export function DayBar({ summary }: { summary: Summary }) {
  const flat = summary.days - summary.green - summary.red;

  return (
    <div className="mt-2.5">
      <div className="day-bar" aria-hidden>
        {summary.green > 0 ? <span className="bg-up" style={{ flexGrow: summary.green }} /> : null}
        {flat > 0 ? <span className="bg-flat" style={{ flexGrow: flat }} /> : null}
        {summary.red > 0 ? <span className="bg-down" style={{ flexGrow: summary.red }} /> : null}
      </div>
      <p className="mt-1.5 flex justify-between text-[0.72rem]">
        <span className="tone-up">
          {summary.green} {summary.green === 1 ? "verde" : "verdes"}
        </span>
        <span className="muted">
          {summary.days} {summary.days === 1 ? "día" : "días"}
        </span>
        <span className="tone-down">
          {summary.red} {summary.red === 1 ? "rojo" : "rojos"}
        </span>
      </p>
    </div>
  );
}
