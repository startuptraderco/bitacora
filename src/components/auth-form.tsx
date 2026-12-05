"use client";

import Link from "next/link";
import { useActionState } from "react";
import { login, register, type AuthState } from "@/app/actions/auth";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const action = mode === "login" ? login : register;
  const [state, formAction, pending] = useActionState<AuthState, FormData>(action, {});

  return (
    <form action={formAction} className="space-y-4">
      {mode === "register" ? (
        <div>
          <label className="field-label" htmlFor="name">
            Nombre
          </label>
          <input
            id="name"
            name="name"
            className="field"
            autoComplete="name"
            placeholder="Tu nombre"
            required
          />
          {state.errors?.name ? <p className="form-error">{state.errors.name}</p> : null}
        </div>
      ) : null}

      <div>
        <label className="field-label" htmlFor="email">
          Correo
        </label>
        <input
          id="email"
          name="email"
          type="email"
          className="field"
          autoComplete="email"
          placeholder="tu@correo.com"
          required
        />
        {state.errors?.email ? <p className="form-error">{state.errors.email}</p> : null}
      </div>

      <div>
        <label className="field-label" htmlFor="password">
          Contraseña
        </label>
        <input
          id="password"
          name="password"
          type="password"
          className="field"
          autoComplete={mode === "login" ? "current-password" : "new-password"}
          placeholder="Mínimo 8 caracteres"
          minLength={8}
          required
        />
        {state.errors?.password ? (
          <p className="form-error">{state.errors.password}</p>
        ) : null}
      </div>

      {state.message ? (
        <p className="form-error" role="alert">
          {state.message}
        </p>
      ) : null}

      <button type="submit" className="btn-primary w-full" disabled={pending}>
        {pending ? "Guardando…" : mode === "login" ? "Entrar" : "Crear cuenta"}
      </button>

      <p className="text-center text-sm text-[var(--fg-muted)]">
        {mode === "login" ? (
          <>
            ¿Aún no tienes cuenta?{" "}
            <Link href="/registro" className="text-[var(--accent)]">
              Regístrate
            </Link>
          </>
        ) : (
          <>
            ¿Ya tienes cuenta?{" "}
            <Link href="/login" className="text-[var(--accent)]">
              Entra
            </Link>
          </>
        )}
      </p>
    </form>
  );
}
