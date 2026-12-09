import { beforeEach, describe, expect, it } from "vitest";
import { insertTaskRow } from "../../../tests/support/tasks";
import { createUser } from "../../../tests/support/users";
import { listTasksByOwner } from "./repository";

describe("tasks repository order", () => {
  beforeEach(async () => {
    await createUser({ id: "user-a", email: "a@example.com" });
  });

  it("lists rows with an equal created time in id order", async () => {
    const createdAt = "2026-01-01T10:00:00.000Z";
    await insertTaskRow({ id: "b0000000-0000-4000-8000-000000000000", ownerId: "user-a", title: "Second", createdAt });
    await insertTaskRow({ id: "a0000000-0000-4000-8000-000000000000", ownerId: "user-a", title: "First", createdAt });

    const tasks = await listTasksByOwner("user-a");

    expect(tasks.map((task) => task.title)).toEqual(["First", "Second"]);
  });
});
