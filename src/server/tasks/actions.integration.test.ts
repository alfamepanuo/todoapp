import { beforeEach, describe, expect, it, vi } from "vitest";
import { countTaskRows } from "../../../tests/support/tasks";
import { createUser } from "../../../tests/support/users";

const session = vi.hoisted(() => ({ current: null as { id: string; email: string } | null }));

vi.mock("@/server/auth/queries", () => ({
  getSessionUser: () => Promise.resolve(session.current),
}));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));

import { addTaskAction } from "./actions";
import { getTasks } from "./queries";

const userA = { id: "user-a", email: "a@example.com" };
const userB = { id: "user-b", email: "b@example.com" };

function titleForm(title: string): FormData {
  const form = new FormData();
  form.set("title", title);
  return form;
}

describe("tasks add and list", () => {
  beforeEach(async () => {
    await createUser(userA);
    await createUser(userB);
    session.current = userA;
  });

  it("stores a valid title as the signed-in user's task and lists it", async () => {
    const added = await addTaskAction(null, titleForm("Buy milk"));

    expect(added.ok).toBe(true);
    if (!added.ok) return;
    expect(added.data).toEqual({
      id: expect.stringMatching(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/) as string,
      title: "Buy milk",
      createdAt: expect.stringMatching(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/) as string,
    });

    const listed = await getTasks();
    expect(listed.ok).toBe(true);
    if (!listed.ok) return;
    expect(listed.data.map((task) => task.title)).toEqual(["Buy milk"]);
  });

  it("lists the newest task first", async () => {
    await addTaskAction(null, titleForm("Buy milk"));
    await addTaskAction(null, titleForm("Call mom"));

    const listed = await getTasks();
    expect(listed.ok).toBe(true);
    if (!listed.ok) return;
    expect(listed.data.map((task) => task.title)).toEqual(["Call mom", "Buy milk"]);
  });

  it.each(["", "   "])("refuses the blank title %j and stores nothing", async (title) => {
    const added = await addTaskAction(null, titleForm(title));

    expect(added.ok).toBe(false);
    if (added.ok) return;
    expect(added.error.code).toBe("validation");
    expect(added.error.fields?.title?.length).toBeGreaterThan(0);

    const listed = await getTasks();
    expect(listed.ok && listed.data).toEqual([]);
  });

  it("stores the trimmed title", async () => {
    const added = await addTaskAction(null, titleForm("  Buy milk "));

    expect(added.ok && added.data.title).toBe("Buy milk");
    const listed = await getTasks();
    expect(listed.ok && listed.data.map((task) => task.title)).toEqual(["Buy milk"]);
  });

  it("refuses a 201-character title and stores nothing", async () => {
    const added = await addTaskAction(null, titleForm("x".repeat(201)));

    expect(added.ok).toBe(false);
    if (added.ok) return;
    expect(added.error.code).toBe("validation");
    expect(added.error.fields?.title?.length).toBeGreaterThan(0);
    const listed = await getTasks();
    expect(listed.ok && listed.data).toEqual([]);
  });

  it("lists only the signed-in user's own tasks", async () => {
    await addTaskAction(null, titleForm("Buy milk"));

    session.current = userB;
    const forB = await getTasks();
    expect(forB.ok && forB.data).toEqual([]);

    session.current = userA;
    const forA = await getTasks();
    expect(forA.ok && forA.data.map((task) => task.title)).toEqual(["Buy milk"]);
  });

  it("refuses a signed-out add before validation and stores nothing", async () => {
    session.current = null;

    const added = await addTaskAction(null, titleForm("Buy milk"));
    expect(added.ok).toBe(false);
    if (!added.ok) expect(added.error.code).toBe("unauthenticated");

    const invalid = await addTaskAction(null, titleForm(""));
    expect(invalid.ok).toBe(false);
    if (!invalid.ok) expect(invalid.error.code).toBe("unauthenticated");

    expect(await countTaskRows()).toBe(0);
  });

  it("answers unauthenticated to a signed-out list query", async () => {
    session.current = null;

    const listed = await getTasks();
    expect(listed.ok).toBe(false);
    if (!listed.ok) expect(listed.error.code).toBe("unauthenticated");
  });
});
