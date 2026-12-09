"use client";

import { useActionState } from "react";
import { addTaskAction } from "@/server/tasks/actions";
import { Button } from "@/ui/button";
import { Input } from "@/ui/input";
import { Label } from "@/ui/label";

export function AddTaskForm() {
  const [, formAction, pending] = useActionState(addTaskAction, null);

  return (
    <form action={formAction} noValidate className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="title">Title</Label>
        <Input id="title" name="title" type="text" autoComplete="off" required />
      </div>
      <Button type="submit" disabled={pending}>
        {pending ? "Adding…" : "Add task"}
      </Button>
    </form>
  );
}
