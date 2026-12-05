const whole = new Intl.NumberFormat("es-ES", {
  maximumFractionDigits: 0,
  useGrouping: "always",
});

const withCents = new Intl.NumberFormat("es-ES", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
  useGrouping: "always",
});

const ratioNumber = new Intl.NumberFormat("es-ES", {
  maximumFractionDigits: 1,
});

/** +2.000, −1.000 o 0. Los céntimos solo aparecen si el monto los tiene. */
export function formatAmount(value: number) {
  const sign = value > 0 ? "+" : value < 0 ? "−" : "";
  const absolute = Math.abs(value);
  const formatter = Number.isInteger(absolute) ? whole : withCents;
  return `${sign}${formatter.format(absolute)}`;
}

/** Igual que formatAmount, pero siempre sin decimales. */
export function formatWholeAmount(value: number) {
  const sign = value > 0 ? "+" : value < 0 ? "−" : "";
  return `${sign}${whole.format(Math.abs(value))}`;
}

export function formatEffectiveness(value: number | null) {
  return value === null ? "—" : `${Math.round(value * 100)}%`;
}

/** Promedio verde entre promedio rojo, escrito como «1 a 3». */
export function formatRatio(value: number | null) {
  return value === null ? "—" : `1 a ${ratioNumber.format(value)}`;
}

export function toneClass(value: number) {
  if (value > 0) return "tone-up";
  if (value < 0) return "tone-down";
  return "tone-flat";
}
