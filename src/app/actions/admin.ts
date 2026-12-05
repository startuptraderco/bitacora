"use server";

import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { findUserById, updateUserPassword } from "@/lib/users";

export type PasswordState = {
  message?: string;
  error?: string;
  userId?: string;
};

function readText(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export async function setUserPassword(
  _state: PasswordState,
  formData: FormData,
): Promise<PasswordState> {
  await requireAdmin();

  const userId = readText(formData, "userId");
  const password = readText(formData, "password");
  const confirm = readText(formData, "confirm");

  if (!/^[0-9a-f-]{36}$/i.test(userId)) {
    return { error: "Usuario no válido.", userId };
  }
  if (password.length < 8) {
    return { error: "La contraseña debe tener al menos 8 caracteres.", userId };
  }
  if (password !== confirm) {
    return { error: "Las contraseñas no coinciden.", userId };
  }

  const target = await findUserById(userId);
  if (!target) return { error: "No se encontró el usuario.", userId };

  const passwordHash = await bcrypt.hash(password, 10);
  await updateUserPassword(userId, passwordHash);
  revalidatePath("/admin");

  return {
    message: `Contraseña actualizada para ${target.email}.`,
    userId,
  };
}
