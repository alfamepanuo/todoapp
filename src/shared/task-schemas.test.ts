import { describe, expect, it } from "vitest";
import { fieldErrors } from "./auth-schemas";
import { createTaskSchema } from "./task-schemas";

describe("createTaskSchema title", () => {
  it.each(["", "   "])("rejects the blank title %j naming the field", (title) => {
    const result = createTaskSchema.safeParse({ title });
    expect(result.success).toBe(false);
    if (!result.success) expect(fieldErrors(result.error).title?.length).toBeGreaterThan(0);
  });
});
