import "server-only";
import { readFileSync } from "node:fs";
import path from "node:path";
import { Pool, type QueryResultRow } from "pg";

const globalForPg = globalThis as unknown as { pool?: Pool };

function getPool() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("Falta DATABASE_URL");
  }

  if (!globalForPg.pool) {
    globalForPg.pool = new Pool({ connectionString });
  }

  return globalForPg.pool;
}

export async function query<T extends QueryResultRow>(
  text: string,
  params: unknown[] = [],
) {
  return getPool().query<T>(text, params);
}

let schemaReady: Promise<void> | null = null;

export function ensureSchema() {
  if (!schemaReady) {
    schemaReady = applySchema().catch((error) => {
      schemaReady = null;
      throw error;
    });
  }

  return schemaReady;
}

async function applySchema() {
  const sql = readFileSync(path.join(process.cwd(), "db/schema.sql"), "utf8");
  const statements = sql
    .split(";")
    .map((statement) => statement.trim())
    .filter(Boolean);

  for (const statement of statements) {
    await getPool().query(statement);
  }
}
