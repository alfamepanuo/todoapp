"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import type { Result } from "@/shared/result";
import { Button } from "@/ui/button";
import { Input } from "@/ui/input";
import { Label } from "@/ui/label";

type Action = (previous: Result<null> | null, formData: FormData) => Promise<Result<null>>;

type Props = {
  action: Action;
  submitLabel: string;
  passwordAutoComplete: "current-password" | "new-password";
  alternate: { href: string; label: string };
};

export function AuthForm({ action, submitLabel, passwordAutoComplete, alternate }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [state, formAction, pending] = useActionState(action, null);
  const error = state && !state.ok ? state.error : null;
  const fields = error?.fields ?? {};
  const formMessage = error && !error.fields ? error.message : null;

  return (
    <form action={formAction} noValidate className="space-y-4">
      {formMessage ? (
        <p role="alert" className="text-sm text-destructive">
          {formMessage}
        </p>
      ) : null}
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          aria-invalid={fields.email ? true : undefined}
          aria-describedby={fields.email ? "email-error" : undefined}
        />
        {fields.email ? (
          <p id="email-error" className="text-sm text-destructive">
            {fields.email.join(". ")}
          </p>
        ) : null}
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete={passwordAutoComplete}
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          aria-invalid={fields.password ? true : undefined}
          aria-describedby={fields.password ? "password-error" : undefined}
        />
        {fields.password ? (
          <p id="password-error" className="text-sm text-destructive">
            {fields.password.join(". ")}
          </p>
        ) : null}
      </div>
      <Button type="submit" disabled={pending} className="w-full">
        {pending ? "Please wait…" : submitLabel}
      </Button>
      <p className="text-sm">
        <Link href={alternate.href} className="inline-flex min-h-11 items-center underline underline-offset-4">
          {alternate.label}
        </Link>
      </p>
    </form>
  );
}
