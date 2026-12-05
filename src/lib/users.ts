import "server-only";
import { ensureSchema, query } from "@/lib/db";

export type PublicUser = {
  id: string;
  name: string;
  email: string;
};

type UserRow = PublicUser & {
  password_hash: string;
};

export async function findUserByEmail(email: string) {
  await ensureSchema();
  const result = await query<UserRow>(
    `SELECT id, name, email, password_hash
     FROM users
     WHERE email = $1`,
    [email],
  );
  return result.rows[0] ?? null;
}

export async function findUserById(id: string) {
  await ensureSchema();
  const result = await query<PublicUser>(
    `SELECT id, name, email
     FROM users
     WHERE id = $1`,
    [id],
  );
  return result.rows[0] ?? null;
}

export async function createUser(name: string, email: string, passwordHash: string) {
  await ensureSchema();
  const result = await query<{ id: string }>(
    `INSERT INTO users (name, email, password_hash)
     VALUES ($1, $2, $3)
     RETURNING id`,
    [name, email, passwordHash],
  );
  return result.rows[0];
}
