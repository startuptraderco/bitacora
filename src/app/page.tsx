import Link from "next/link";
import { AppHeader } from "@/components/app-header";
import { getCurrentUser } from "@/lib/auth";
import { brandName } from "@/lib/config";

export default async function HomePage() {
  const user = await getCurrentUser();

  return (
    <div className="hero min-h-screen">
      <div className="grid-bg" aria-hidden />
      <main className="relative mx-auto flex w-full max-w-5xl flex-col px-4 py-8 md:py-12">
        <AppHeader name={user?.name} isAdmin={user?.role === "admin"} />

        <section className="grid items-start gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <div>
            <p className="mb-3 text-sm uppercase tracking-[0.16em] text-[var(--accent)]">
              {brandName}
            </p>
            <h1 className="display mb-4 max-w-xl text-[2rem] leading-[1.12] text-white md:text-[2.6rem]">
              Registra cada día y mira tu performance real
            </h1>
            <p className="mb-6 max-w-lg text-[0.98rem] leading-relaxed text-[var(--fg-muted)]">
              Anota la fecha y el monto del día. La bitácora calcula efectividad, ratio
              y promedios de la semana, del mes y de todo tu histórico.
            </p>
            <div className="flex flex-wrap gap-3">
              {user ? (
                <Link href="/dashboard" className="btn-primary">
                  Ir al dashboard
                </Link>
              ) : (
                <>
                  <Link href="/registro" className="btn-primary">
                    Empezar bitácora
                  </Link>
                  <Link href="/login" className="btn-ghost">
                    Ya tengo cuenta
                  </Link>
                </>
              )}
            </div>
          </div>

          <aside className="panel panel-good space-y-4">
            <h2 className="display text-xl text-white">Qué puedes ver</h2>
            <ul className="space-y-2.5 text-sm text-[var(--fg-muted)]">
              <li>✓ Cada día del mes, agrupado por semana</li>
              <li>✓ Días verdes y rojos de la semana, del mes y acumulados</li>
              <li>✓ Efectividad semanal, mensual y total</li>
              <li>✓ Promedio del día verde, del día rojo y ratio</li>
              <li>✓ Resumen del año mes a mes</li>
            </ul>
            <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-2)] p-4">
              <p className="field-label">Cómo se anota</p>
              <p className="text-sm text-white">
                +2000 si el día fue ganador, -1000 si fue perdedor. Si repites la
                fecha, ese día se actualiza.
              </p>
            </div>
          </aside>
        </section>
      </main>
    </div>
  );
}
