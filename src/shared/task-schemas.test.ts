import { describe, expect, it } from "vitest";
import { fieldErrors } from "./auth-schemas";
import { createTaskSchema } from "./task-schemas";

describe("createTaskSchema title", () => {
  it.each(["", "   "])("rejects the blank title %j naming the field", (title) => {
    const result = createTaskSchema.safeParse({ title });
    expect(result.success).toBe(false);
    if (!result.success) expect(fieldErrors(result.error).title?.length).toBeGreaterThan(0);
  });

  it("rejects an unknown field naming it", () => {
    const result = createTaskSchema.safeParse({ title: "Buy milk", done: true });
    expect(result.success).toBe(false);
    if (!result.success) expect(fieldErrors(result.error)).toHaveProperty("done");
  });

  it("trims the title and accepts 200 characters but not 201", () => {
    expect(createTaskSchema.parse({ title: "  Buy milk " }).title).toBe("Buy milk");
    expect(createTaskSchema.safeParse({ title: "x".repeat(200) }).success).toBe(true);
    expect(createTaskSchema.safeParse({ title: "x".repeat(201) }).success).toBe(false);
  });
});
