import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/server/tasks/actions", () => ({ addTaskAction: vi.fn() }));

import { AddTaskForm } from "./add-task-form";

describe("AddTaskForm", () => {
  it("renders a labelled Title input and an add button", () => {
    render(<AddTaskForm />);
    expect(screen.getByLabelText("Title")).toHaveAttribute("type", "text");
    expect(screen.getByRole("button", { name: "Add task" })).toBeEnabled();
  });
});
