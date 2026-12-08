"use client";

import { signInAction } from "@/server/auth/actions";
import { AuthForm } from "./auth-form";

export function SignInForm() {
  return (
    <AuthForm
      action={signInAction}
      submitLabel="Sign in"
      passwordAutoComplete="current-password"
      alternate={{ href: "/sign-up", label: "No account yet? Create one" }}
    />
  );
}
