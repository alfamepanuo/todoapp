"use server";

import "server-only";
import { redirect } from "next/navigation";
import { fail, type Result } from "@/shared/result";
import { fieldErrors, signInSchema, signUpSchema } from "@/shared/auth-schemas";
import { logger, newRequestId } from "@/server/logger";
import { EmailTakenError, InvalidCredentialsError, signIn, signUp } from "./service";

function text(formData: FormData, name: string): unknown {
  const value = formData.get(name);
  return typeof value === "string" ? value : undefined;
}

function readCredentials(formData: FormData) {
  return { email: text(formData, "email"), password: text(formData, "password") };
}

export async function signUpAction(
  _previous: Result<null> | null,
  formData: FormData,
): Promise<Result<null>> {
  const started = Date.now();
  const requestId = newRequestId();
  const parsed = signUpSchema.safeParse(readCredentials(formData));
  if (!parsed.success) {
    return fail("validation", "Check the highlighted fields", fieldErrors(parsed.error));
  }
  try {
    await signUp(parsed.data);
    logger.info({ action: "auth.sign-up", outcome: "success", durationMs: Date.now() - started, requestId });
  } catch (error) {
    if (error instanceof EmailTakenError) {
      return fail("conflict", "An account with this email already exists", {
        email: ["An account with this email already exists"],
      });
    }
    logger.error({ action: "auth.sign-up", outcome: "failure", durationMs: Date.now() - started, requestId, error });
    return fail("internal", `Something went wrong. Reference ${requestId}`);
  }
  redirect("/tasks");
}

export async function signInAction(
  _previous: Result<null> | null,
  formData: FormData,
): Promise<Result<null>> {
  const started = Date.now();
  const requestId = newRequestId();
  const parsed = signInSchema.safeParse(readCredentials(formData));
  if (!parsed.success) {
    return fail("validation", "Check the highlighted fields", fieldErrors(parsed.error));
  }
  try {
    await signIn(parsed.data);
    logger.info({ action: "auth.sign-in", outcome: "success", durationMs: Date.now() - started, requestId });
  } catch (error) {
    if (error instanceof InvalidCredentialsError) {
      return fail("unauthenticated", "Email or password is incorrect");
    }
    logger.error({ action: "auth.sign-in", outcome: "failure", durationMs: Date.now() - started, requestId, error });
    return fail("internal", `Something went wrong. Reference ${requestId}`);
  }
  redirect("/tasks");
}
