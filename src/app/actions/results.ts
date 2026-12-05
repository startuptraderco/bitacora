"use server";

import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/auth";
import { saveDailyResult } from "@/lib/results";

export type EntryState = {
  error?: string;
  /** Lo que se escribió, para no perderlo si hay un error. */
  amount?: string;
};

function readText(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

/** Acepta +2000, -1000, 2000, 250.50 o 250,50. */
function parseAmount(raw: string) {
  const normalized = raw.replace(/[\s$]/g, "").replace("−", "-").replace(",", ".");
  if (!/^[+-]?\d+(\.\d{1,2})?$/.test(normalized)) return null;
  return Math.round(Number(normalized) * 100) / 100;
}

function isRealDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

export async function saveResult(
  _state: EntryState,
  formData: FormData,
): Promise<EntryState> {
  const user = await requireUser();
  const tradeDate = readText(formData, "tradeDate");
  const rawAmount = readText(formData, "pnl");
  const pnl = parseAmount(rawAmount);

  if (!isRealDate(tradeDate)) {
    return { error: "Elige una fecha válida.", amount: rawAmount };
  }
  if (pnl === null) {
    return { error: "Escribe el monto así: +2000 o -1000.", amount: rawAmount };
  }
  if (Math.abs(pnl) >= 1e12) {
    return { error: "El monto es demasiado grande.", amount: rawAmount };
  }

  await saveDailyResult({ userId: user.id, tradeDate, pnl });
  revalidatePath("/dashboard");
  return {};
}
