import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TaskList } from "./task-list";

describe("TaskList", () => {
  it("shows an empty state when there are no tasks", () => {
    render(<TaskList tasks={[]} />);
    expect(screen.getByText("No tasks yet")).toBeVisible();
    expect(screen.queryByRole("listitem")).not.toBeInTheDocument();
  });

  it("renders each task as a list item in the given order", () => {
    render(
      <TaskList
        tasks={[
          { id: "2", title: "Call mom", createdAt: "2026-01-02T00:00:00.000Z" },
          { id: "1", title: "Buy milk", createdAt: "2026-01-01T00:00:00.000Z" },
        ]}
      />,
    );
    const items = within(screen.getByRole("list")).getAllByRole("listitem");
    expect(items.map((item) => item.textContent)).toEqual(["Call mom", "Buy milk"]);
    expect(screen.queryByText("No tasks yet")).not.toBeInTheDocument();
  });
});
