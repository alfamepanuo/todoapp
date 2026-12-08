"use client";

import { signUpAction } from "@/server/auth/actions";
import { AuthForm } from "./auth-form";

export function SignUpForm() {
  return (
    <AuthForm
      action={signUpAction}
      submitLabel="Create account"
      passwordAutoComplete="new-password"
      alternate={{ href: "/sign-in", label: "Already have an account? Sign in" }}
    />
  );
}
