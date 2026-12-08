import { describe, expect, it } from "vitest";
import { pingDatabase } from "./repository";

describe("health repository", () => {
  it("reaches the real database", async () => {
    await expect(pingDatabase()).resolves.toBe(true);
  });
});
