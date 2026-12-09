"use server";

import "server-only";
import { fail, type Result } from "@/shared/result";

export type TaskDto = { id: string; title: string; createdAt: string };

export function addTaskAction(
  previous: Result<TaskDto> | null,
  formData: FormData,
): Promise<Result<TaskDto>> {
  void previous;
  void formData;
  return Promise.resolve(fail("internal", "Not implemented"));
}
