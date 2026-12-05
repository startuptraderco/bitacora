"use client";

import { useActionState, useState } from "react";
import { setUserPassword, type PasswordState } from "@/app/actions/admin";
import { formatAmount, formatEffectiveness, toneClass } from "@/lib/format";
import type { AdminUserOverview } from "@/lib/users";

export function AdminUsers({ users }: { users: AdminUserOverview[] }) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="card overflow-hidden p-0">
      <div className="flex items-center justify-between gap-3 px-5 py-4">
        <div>
          <h2 className="card-title">Usuarios</h2>
          <p className="muted mt-1 text-xs">{users.length} cuentas</p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Usuario</th>
              <th>Rol</th>
              <th>Días</th>
              <th>Verdes / rojos</th>
              <th>Efect.</th>
              <th>Neto</th>
              <th>Último día</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {users.map((user) => {
              const effectiveness = user.days ? user.green / user.days : null;
              return (
                <tr key={user.id}>
                  <td>
                    <p className="font-semibold text-white">{user.name}</p>
                    <p className="muted text-xs">{user.email}</p>
                  </td>
                  <td>
                    <span className={user.role === "admin" ? "role-admin" : "role-user"}>
                      {user.role === "admin" ? "admin" : "user"}
                    </span>
                  </td>
                  <td>{user.days}</td>
                  <td>
                    <span className="tone-up">{user.green}</span>
                    {" / "}
                    <span className="tone-down">{user.red}</span>
                  </td>
                  <td>{formatEffectiveness(effectiveness)}</td>
                  <td className={toneClass(user.net)}>{formatAmount(user.net)}</td>
                  <td className="muted">{user.lastTradeDate ?? "—"}</td>
                  <td>
                    <button
                      type="button"
                      className="btn-ghost btn-small"
                      onClick={() => setOpenId(openId === user.id ? null : user.id)}
                    >
                      {openId === user.id ? "Cerrar" : "Contraseña"}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {users.map((user) =>
        openId === user.id ? <PasswordPanel key={`pwd-${user.id}`} user={user} /> : null,
      )}
    </div>
  );
}

function PasswordPanel({ user }: { user: AdminUserOverview }) {
  const [state, formAction, pending] = useActionState<PasswordState, FormData>(
    setUserPassword,
    {},
  );

  return (
    <div className="border-t border-[var(--line)] px-5 py-4">
      <p className="mb-3 text-sm text-white">
        Nueva contraseña para <span className="font-semibold">{user.email}</span>
      </p>
      <form action={formAction} className="grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
        <input type="hidden" name="userId" value={user.id} />
        <input
          name="password"
          type="password"
          className="field"
          placeholder="Nueva contraseña"
          minLength={8}
          required
          autoComplete="new-password"
        />
        <input
          name="confirm"
          type="password"
          className="field"
          placeholder="Repetir contraseña"
          minLength={8}
          required
          autoComplete="new-password"
        />
        <button type="submit" className="btn-primary" disabled={pending}>
          {pending ? "Guardando…" : "Guardar"}
        </button>
      </form>
      {state.error ? (
        <p className="form-error" role="alert">
          {state.error}
        </p>
      ) : null}
      {state.message ? <p className="mt-2 text-sm tone-up">{state.message}</p> : null}
    </div>
  );
}
