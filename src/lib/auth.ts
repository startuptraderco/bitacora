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
