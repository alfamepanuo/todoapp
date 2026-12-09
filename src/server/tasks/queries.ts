import "server-only";
import { getSessionUser } from "@/server/auth/queries";
import { fail, ok, type Result } from "@/shared/result";
import type { TaskDto } from "@/shared/task-schemas";
import { listTasks } from "./service";

export async function getTasks(): Promise<Result<TaskDto[]>> {
  const user = await getSessionUser();
  if (!user) return fail("unauthenticated", "Sign in to continue");
  return ok(await listTasks(user));
}
