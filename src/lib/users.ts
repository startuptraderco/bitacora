import "server-only";
import { ensureSchema, query } from "@/lib/db";

export type UserRole = "admin" | "user";

export type PublicUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
};

type UserRow = PublicUser & {
  password_hash: string;
};

function mapRole(role: string | null | undefined): UserRole {
  return role === "admin" ? "admin" : "user";
}

export async function findUserByEmail(email: string) {
  await ensureSchema();
  const result = await query<UserRow>(
    `SELECT id, name, email, password_hash, role
     FROM users
     WHERE email = $1`,
    [email.toLowerCase()],
  );
  const row = result.rows[0];
  if (!row) return null;
  return { ...row, role: mapRole(row.role) };
}

export async function findUserById(id: string) {
  await ensureSchema();
  const result = await query<PublicUser>(
    `SELECT id, name, email, role
     FROM users
     WHERE id = $1`,
    [id],
  );
  const row = result.rows[0];
  if (!row) return null;
  return { ...row, role: mapRole(row.role) };
}

export async function createUser(name: string, email: string, passwordHash: string) {
  await ensureSchema();
  const result = await query<{ id: string }>(
    `INSERT INTO users (name, email, password_hash, role)
     VALUES ($1, $2, $3, 'user')
     RETURNING id`,
    [name, email.toLowerCase(), passwordHash],
  );
  return result.rows[0];
}

export async function updateUserPassword(userId: string, passwordHash: string) {
  await ensureSchema();
  await query(
    `UPDATE users
     SET password_hash = $2
     WHERE id = $1`,
    [userId, passwordHash],
  );
}

export type AdminUserOverview = PublicUser & {
  createdAt: string;
  days: number;
  green: number;
  red: number;
  net: number;
  lastTradeDate: string | null;
};

export async function listUsersForAdmin(): Promise<AdminUserOverview[]> {
  await ensureSchema();
  const result = await query<{
    id: string;
    name: string;
    email: string;
    role: string;
    created_at: Date;
    days: string;
    green: string;
    red: string;
    net: string | null;
    last_trade_date: string | null;
  }>(
    `SELECT
       u.id,
       u.name,
       u.email,
       u.role,
       u.created_at,
       COUNT(r.id)::text AS days,
       COUNT(*) FILTER (WHERE r.pnl > 0)::text AS green,
       COUNT(*) FILTER (WHERE r.pnl < 0)::text AS red,
       COALESCE(SUM(r.pnl), 0)::text AS net,
       to_char(MAX(r.trade_date), 'YYYY-MM-DD') AS last_trade_date
     FROM users u
     LEFT JOIN daily_results r ON r.user_id = u.id
     GROUP BY u.id
     ORDER BY u.created_at ASC`,
  );

  return result.rows.map((row) => ({
    id: row.id,
    name: row.name,
    email: row.email,
    role: mapRole(row.role),
    createdAt: row.created_at.toISOString(),
    days: Number(row.days),
    green: Number(row.green),
    red: Number(row.red),
    net: Math.round(Number(row.net ?? 0) * 100) / 100,
    lastTradeDate: row.last_trade_date,
  }));
}
