import type { Metadata } from "next";
import { AppHeader } from "@/components/app-header";
import { EntryForm } from "@/components/entry-form";
import { MonthDays } from "@/components/month-days";
import { SummaryCard } from "@/components/summary-card";
import { YearSummary } from "@/components/year-summary";
import { requireUser } from "@/lib/auth";
import { addDays, monthTitle, rangeLabel, todayISO, weekStart } from "@/lib/dates";
import { listResults } from "@/lib/results";
import { summarize } from "@/lib/stats";

export const metadata: Metadata = {
  title: "Bitácora",
};

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ mes?: string | string[] }>;
}) {
  const user = await requireUser();
  const rows = await listResults(user.id);
  const params = await searchParams;

  const today = todayISO();
  const currentMonth = today.slice(0, 7);
  const requested = typeof params.mes === "string" ? params.mes : "";
  const month = /^20\d{2}-(0[1-9]|1[0-2])$/.test(requested) ? requested : currentMonth;
  const year = month.slice(0, 4);
  const monday = weekStart(today);

  const weekRows = rows.filter((row) => weekStart(row.tradeDate) === monday);
  const currentMonthRows = rows.filter((row) => row.tradeDate.startsWith(currentMonth));
  const monthRows = rows.filter((row) => row.tradeDate.startsWith(month));
  const yearRows = rows.filter((row) => row.tradeDate.startsWith(year));

  return (
    <main className="page-shell">
      <AppHeader name={user.name} isAdmin={user.role === "admin"} />

      <EntryForm today={today} />

      <section className="mt-3 grid gap-2.5 md:grid-cols-3" aria-label="Resumen">
        <SummaryCard
          title="Semana"
          detail={rangeLabel(monday, addDays(monday, 6))}
          summary={summarize(weekRows)}
        />
        <SummaryCard
          title="Mes"
          detail={monthTitle(currentMonth)}
          summary={summarize(currentMonthRows)}
        />
        <SummaryCard title="Total" detail="Acumulado" summary={summarize(rows)} />
      </section>

      <div className="mt-3 grid items-start gap-2.5 lg:grid-cols-2">
        <MonthDays month={month} rows={monthRows} isCurrent={month === currentMonth} />
        <YearSummary year={year} selectedMonth={month} rows={yearRows} />
      </div>
    </main>
  );
}
