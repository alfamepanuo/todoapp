import { redirect } from "next/navigation";
import { AddTaskForm } from "@/features/tasks/add-task-form";
import { TaskList } from "@/features/tasks/task-list";
import { getTasks } from "@/server/tasks/queries";

export default async function TasksPage() {
  const result = await getTasks();
  if (!result.ok) {
    if (result.error.code === "unauthenticated") redirect("/sign-in");
    throw new Error(result.error.message);
  }
  return (
    <div className="mx-auto w-full max-w-[40rem] space-y-6">
      <h1 className="text-2xl font-semibold">Tasks</h1>
      <AddTaskForm />
      <TaskList tasks={result.data} />
    </div>
  );
}
