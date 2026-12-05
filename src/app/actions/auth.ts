"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { createSession, deleteSession } from "@/lib/session";
import { createUser, findUserByEmail } from "@/lib/users";

export type AuthState = {
  message?: string;
  errors?: {
    name?: string;
    email?: string;
    password?: string;
  };
};

function readText(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function validateEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function register(
  _state: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const name = readText(formData, "name");
  const email = readText(formData, "email").toLowerCase();
  const password = readText(formData, "password");
  const errors: AuthState["errors"] = {};

  if (name.length < 2) errors.name = "Escribe tu nombre (mínimo 2 caracteres).";
  if (!validateEmail(email)) errors.email = "Escribe un correo válido.";
  if (password.length < 8) errors.password = "La contraseña debe tener al menos 8 caracteres.";
  if (errors.name || errors.email || errors.password) return { errors };

  try {
    const existing = await findUserByEmail(email);
    if (existing) return { message: "Ya existe una cuenta con ese correo." };

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await createUser(name, email, passwordHash);
    await createSession(user.id);
  } catch {
    return { message: "No se pudo crear la cuenta. Revisa que PostgreSQL esté en marcha." };
  }

  redirect("/dashboard");
}

export async function login(
  _state: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const email = readText(formData, "email").toLowerCase();
  const password = readText(formData, "password");

  if (!validateEmail(email) || password.length < 8) {
    return { message: "Correo o contraseña incorrectos." };
  }

  try {
    const user = await findUserByEmail(email);
    const valid = user ? await bcrypt.compare(password, user.password_hash) : false;
    if (!user || !valid) {
      return { message: "Correo o contraseña incorrectos." };
    }
    await createSession(user.id);
  } catch {
    return { message: "No se pudo entrar. Revisa que PostgreSQL esté en marcha." };
  }

  redirect("/dashboard");
}

export async function logout() {
  await deleteSession();
  redirect("/login");
}
