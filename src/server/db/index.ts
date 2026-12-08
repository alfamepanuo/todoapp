import "server-only";
import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { getConfig } from "@/server/config";
import * as schema from "./schema";

export type Database = NodePgDatabase<typeof schema>;

// Kept on globalThis so dev hot reloads reuse one pool.
const globalForDb = globalThis as unknown as { __todoappDb?: { pool: Pool; db: Database } };

export function getDb(): Database {
  if (!globalForDb.__todoappDb) {
    const pool = new Pool({ connectionString: getConfig().databaseUrl });
    globalForDb.__todoappDb = { pool, db: drizzle(pool, { schema }) };
  }
  return globalForDb.__todoappDb.db;
}

export async function closeDb(): Promise<void> {
  const current = globalForDb.__todoappDb;
  globalForDb.__todoappDb = undefined;
  await current?.pool.end();
}

export { schema };
