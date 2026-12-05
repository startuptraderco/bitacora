import Image from "next/image";
import Link from "next/link";
import { logout } from "@/app/actions/auth";
import { logoPath } from "@/lib/config";

export function AppHeader({ name }: { name?: string }) {
  return (
    <header className="mb-6 flex items-center justify-between gap-4">
      <Link href={name ? "/dashboard" : "/"} className="shrink-0">
        <Image
          src={logoPath}
          alt="StartupTrader"
          width={180}
          height={40}
          className="h-8 w-auto md:h-9"
          priority
        />
      </Link>
      {name ? (
        <div className="flex items-center gap-3">
          <span className="hidden text-sm text-[var(--fg-muted)] sm:inline">{name}</span>
          <form action={logout}>
            <button type="submit" className="btn-ghost btn-small">
              Salir
            </button>
          </form>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <Link href="/login" className="btn-ghost btn-small">
            Entrar
          </Link>
          <Link href="/registro" className="btn-primary btn-small">
            Crear cuenta
          </Link>
        </div>
      )}
    </header>
  );
}
