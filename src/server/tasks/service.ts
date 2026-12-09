import "server-only";
import type { SessionUser } from "@/server/auth/queries";
import type { CreateTaskInput, TaskDto } from "@/shared/task-schemas";
import { insertTask, listTasksByOwner } from "./repository";

export function addTask(user: SessionUser, input: CreateTaskInput): Promise<TaskDto> {
  return insertTask(user.id, input.title);
}

export function listTasks(user: SessionUser): Promise<TaskDto[]> {
  return listTasksByOwner(user.id);
}
