// Todas las fechas son cadenas YYYY-MM-DD y los meses YYYY-MM.
// Se calculan en UTC para que el día no cambie según la zona horaria.

function toDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day));
}

function toISO(date: Date) {
  return date.toISOString().slice(0, 10);
}

function parts(iso: string, options: Intl.DateTimeFormatOptions) {
  const formatter = new Intl.DateTimeFormat("es-ES", { ...options, timeZone: "UTC" });
  const found: Record<string, string> = {};
  for (const part of formatter.formatToParts(toDate(iso))) {
    found[part.type] = part.value.replace(".", "");
  }
  return found;
}

export function todayISO() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

export function addDays(iso: string, days: number) {
  const date = toDate(iso);
  date.setUTCDate(date.getUTCDate() + days);
  return toISO(date);
}

/** Lunes de la semana a la que pertenece la fecha. */
export function weekStart(iso: string) {
  const date = toDate(iso);
  return addDays(iso, -((date.getUTCDay() + 6) % 7));
}

export function monthEnd(month: string) {
  const [year, monthNumber] = month.split("-").map(Number);
  return toISO(new Date(Date.UTC(year, monthNumber, 0)));
}

export function shiftMonth(month: string, delta: number) {
  const [year, monthNumber] = month.split("-").map(Number);
  return toISO(new Date(Date.UTC(year, monthNumber - 1 + delta, 1))).slice(0, 7);
}

/** viernes 4 dic 2026 */
export function longDate(iso: string) {
  const p = parts(iso, { weekday: "long", day: "numeric", month: "short", year: "numeric" });
  return `${p.weekday} ${p.day} ${p.month} ${p.year}`;
}

/** vie 4 */
export function dayLabel(iso: string) {
  const p = parts(iso, { weekday: "short", day: "numeric" });
  return { weekday: p.weekday, day: p.day };
}

/** diciembre 2026 */
export function monthTitle(month: string) {
  const p = parts(`${month}-01`, { month: "long", year: "numeric" });
  return `${p.month} ${p.year}`;
}

/** diciembre */
export function monthName(month: string) {
  return parts(`${month}-01`, { month: "long" }).month;
}

/** 30 nov – 6 dic, o 1 – 4 dic si es el mismo mes */
export function rangeLabel(from: string, to: string) {
  const a = parts(from, { day: "numeric", month: "short" });
  const b = parts(to, { day: "numeric", month: "short" });
  if (from === to) return `${a.day} ${a.month}`;
  if (a.month === b.month) return `${a.day} – ${b.day} ${b.month}`;
  return `${a.day} ${a.month} – ${b.day} ${b.month}`;
}
