import "server-only";
import { fail, type Result } from "@/shared/result";
import type { TaskDto } from "./actions";

export function getTasks(): Promise<Result<TaskDto[]>> {
  return Promise.resolve(fail("internal", "Not implemented"));
}
