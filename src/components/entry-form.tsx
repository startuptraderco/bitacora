"use client";

import { useActionState, useState } from "react";
import { saveResult, type EntryState } from "@/app/actions/results";
import { longDate } from "@/lib/dates";

export function EntryForm({ today }: { today: string }) {
  const [state, formAction, pending] = useActionState<EntryState, FormData>(saveResult, {});
  const [date, setDate] = useState(today);

  return (
    <form action={formAction} className="entry">
      <div className="entry-row">
        <label className="entry-date">
          <span className="entry-date-text">{longDate(date)}</span>
          <span className="entry-date-hint">{date === today ? "hoy" : "cambiar"}</span>
          <input
            type="date"
            name="tradeDate"
            aria-label="Fecha"
            value={date}
            required
            onChange={(event) => {
              if (event.target.value) setDate(event.target.value);
            }}
            onClick={(event) => {
              try {
                event.currentTarget.showPicker();
              } catch {
                // El navegador abre su propio selector.
              }
            }}
          />
        </label>
        <input
          name="pnl"
          aria-label="Monto"
          className="entry-amount"
          placeholder="+2000 o -1000"
          defaultValue={state.amount ?? ""}
          autoComplete="off"
          autoFocus
          required
        />
        <button type="submit" className="btn-primary" disabled={pending}>
          {pending ? "Guardando…" : "Guardar"}
        </button>
      </div>
      {state.error ? (
        <p className="form-error" role="alert">
          {state.error}
        </p>
      ) : null}
    </form>
  );
}
