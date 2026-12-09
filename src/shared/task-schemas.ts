import { z } from "zod";

export const createTaskSchema = z.strictObject({ title: z.string() });

export type CreateTaskInput = z.infer<typeof createTaskSchema>;

export type TaskDto = { id: string; title: string; createdAt: string };
