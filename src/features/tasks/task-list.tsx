import type { TaskDto } from "@/shared/task-schemas";

export function TaskList({ tasks }: { tasks: TaskDto[] }) {
  if (tasks.length === 0) {
    return <p className="text-sm text-muted-foreground">No tasks yet</p>;
  }
  return (
    <ul className="space-y-2">
      {tasks.map((task) => (
        <li key={task.id} className="rounded-md border px-3 py-3">
          {task.title}
        </li>
      ))}
    </ul>
  );
}
