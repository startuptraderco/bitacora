import type { Metadata } from "next";
import { AdminUsers } from "@/components/admin-users";
import { AppHeader } from "@/components/app-header";
import { requireAdmin } from "@/lib/auth";
import { formatAmount } from "@/lib/format";
import { listUsersForAdmin } from "@/lib/users";

export const metadata: Metadata = {
  title: "Admin",
};

export default async function AdminPage() {
  const admin = await requireAdmin();
  const users = await listUsersForAdmin();
  const traders = users.filter((user) => user.days > 0);
  const totalNet = users.reduce((sum, user) => sum + user.net, 0);

  return (
    <main className="page-shell">
      <AppHeader name={admin.name} isAdmin />

      <div className="mb-4">
        <p className="page-kicker">Admin</p>
        <h1 className="page-title">Usuarios</h1>
        <p className="page-sub">
          Revisa cómo van las bitácoras y cambia contraseñas cuando haga falta.
        </p>
      </div>

      <section className="mb-3 grid gap-2.5 sm:grid-cols-3">
        <article className="card">
          <p className="field-label">Cuentas</p>
          <p className="big-number text-white">{users.length}</p>
        </article>
        <article className="card">
          <p className="field-label">Con días registrados</p>
          <p className="big-number text-white">{traders.length}</p>
        </article>
        <article className="card">
          <p className="field-label">Neto combinado</p>
          <p className={`big-number ${totalNet >= 0 ? "tone-up" : "tone-down"}`}>
            {formatAmount(totalNet)}
          </p>
        </article>
      </section>

      <AdminUsers users={users} />
    </main>
  );
}
