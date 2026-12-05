import type { Metadata } from "next";
import { AuthForm } from "@/components/auth-form";
import { AppHeader } from "@/components/app-header";

export const metadata: Metadata = {
  title: "Entrar",
};

export default function LoginPage() {
  return (
    <div className="hero min-h-screen">
      <div className="grid-bg" aria-hidden />
      <main className="relative mx-auto flex w-full max-w-lg flex-col px-4 py-8">
        <AppHeader />
        <section className="panel">
          <p className="mb-2 text-sm uppercase tracking-[0.16em] text-[var(--accent)]">
            Bitácora
          </p>
          <h1 className="display mb-2 text-3xl text-white">Entra a tu cuenta</h1>
          <p className="mb-6 text-sm text-[var(--fg-muted)]">
            Tus resultados se quedan asociados a tu usuario.
          </p>
          <AuthForm mode="login" />
        </section>
      </main>
    </div>
  );
}
