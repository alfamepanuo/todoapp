"use server";

import "server-only";
import { revalidatePath } from "next/cache";
import { getSessionUser } from "@/server/auth/queries";
import { logger, newRequestId } from "@/server/logger";
import { fail, ok, type Result } from "@/shared/result";
import { createTaskSchema, type TaskDto } from "@/shared/task-schemas";
import { fieldErrors } from "@/shared/auth-schemas";
import { addTask } from "./service";

export async function addTaskAction(
  _previous: Result<TaskDto> | null,
  formData: FormData,
): Promise<Result<TaskDto>> {
  const started = Date.now();
  const requestId = newRequestId();
  const user = await getSessionUser();
  if (!user) return fail("unauthenticated", "Sign in to continue");
  const title = formData.get("title");
  const parsed = createTaskSchema.safeParse({ title: typeof title === "string" ? title : undefined });
  if (!parsed.success) {
    return fail("validation", "Check the highlighted fields", fieldErrors(parsed.error));
  }
  try {
    const task = await addTask(user, parsed.data);
    revalidatePath("/tasks");
    logger.info({ action: "tasks.add", outcome: "success", durationMs: Date.now() - started, requestId });
    return ok(task);
  } catch (error) {
    logger.error({ action: "tasks.add", outcome: "failure", durationMs: Date.now() - started, requestId, error });
    return fail("internal", `Something went wrong. Reference ${requestId}`);
  }
}
