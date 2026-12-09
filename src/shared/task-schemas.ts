import { z } from "zod";

export const createTaskSchema = z.strictObject({
  title: z
    .string()
    .trim()
    .min(1, "Enter a title")
    .max(200, "Title must be at most 200 characters"),
});

export type CreateTaskInput = z.infer<typeof createTaskSchema>;

export type TaskDto = { id: string; title: string; createdAt: string };
