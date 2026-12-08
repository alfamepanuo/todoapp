import "server-only";
import { sql } from "drizzle-orm";
import { getDb } from "@/server/db";

export async function pingDatabase(): Promise<boolean> {
  const result = await getDb().execute(sql`select 1 as ok`);
  return result.rows.length === 1;
}
