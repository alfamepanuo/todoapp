import "server-only";
import type { Result } from "@/shared/result";
import { checkHealth } from "./service";

export function getHealth(): Promise<Result<{ ok: true }>> {
  return checkHealth();
}
