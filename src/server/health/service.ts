import "server-only";
import { fail, ok, type Result } from "@/shared/result";
import { logger, newRequestId } from "@/server/logger";
import { pingDatabase } from "./repository";

export async function checkHealth(): Promise<Result<{ ok: true }>> {
  try {
    if (await pingDatabase()) return ok({ ok: true });
    return fail("internal", "Database did not answer");
  } catch (error) {
    const requestId = newRequestId();
    logger.error({ action: "health.check", outcome: "failure", requestId, error });
    return fail("internal", `Database unavailable. Reference ${requestId}`);
  }
}
