import "server-only";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { findUserById, type PublicUser } from "@/lib/users";

export async function getCurrentUser(): Promise<PublicUser | null> {
  const session = await getSession();
  if (!session) return null;
  return findUserById(session.userId);
}

export async function requireUser(): Promise<PublicUser> {
  const session = await getSession();
  if (!session) redirect("/login");

  const user = await findUserById(session.userId);
  if (!user) redirect("/salir");
  return user;
}

export async function requireAdmin(): Promise<PublicUser> {
  const user = await requireUser();
  if (user.role !== "admin") redirect("/dashboard");
  return user;
}
