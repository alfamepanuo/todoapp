import "server-only";
import { desc, eq } from "drizzle-orm";
import { getDb, schema } from "@/server/db";
import type { TaskDto } from "@/shared/task-schemas";

function toDto(row: typeof schema.task.$inferSelect): TaskDto {
  return { id: row.id, title: row.title, createdAt: row.createdAt.toISOString() };
}

export async function insertTask(ownerId: string, title: string): Promise<TaskDto> {
  const [row] = await getDb().insert(schema.task).values({ ownerId, title }).returning();
  if (!row) throw new Error("Task insert returned no row");
  return toDto(row);
}

export async function listTasksByOwner(ownerId: string): Promise<TaskDto[]> {
  const rows = await getDb()
    .select()
    .from(schema.task)
    .where(eq(schema.task.ownerId, ownerId))
    .orderBy(desc(schema.task.createdAt), schema.task.id);
  return rows.map(toDto);
}
