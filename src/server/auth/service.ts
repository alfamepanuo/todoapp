import "server-only";
import { APIError } from "better-auth/api";
import type { SignInInput, SignUpInput } from "@/shared/auth-schemas";
import { getAuth } from "./index";

export class EmailTakenError extends Error {
  constructor() {
    super("An account with this email already exists");
    this.name = "EmailTakenError";
  }
}

export class InvalidCredentialsError extends Error {
  constructor() {
    super("Email or password is incorrect");
    this.name = "InvalidCredentialsError";
  }
}

export async function signUp(input: SignUpInput): Promise<void> {
  try {
    await getAuth().api.signUpEmail({
      body: { name: input.email, email: input.email, password: input.password },
    });
  } catch (error) {
    if (error instanceof APIError && error.status === "UNPROCESSABLE_ENTITY") {
      throw new EmailTakenError();
    }
    throw error;
  }
}

export async function signIn(input: SignInInput): Promise<void> {
  try {
    await getAuth().api.signInEmail({ body: input });
  } catch (error) {
    if (error instanceof APIError && error.status === "UNAUTHORIZED") {
      throw new InvalidCredentialsError();
    }
    throw error;
  }
}
