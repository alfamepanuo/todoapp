import { describe, expect, it } from "vitest";
import { fieldErrors, signInSchema, signUpSchema } from "./auth-schemas";

describe("signUpSchema", () => {
  it("trims and lower-cases the email", () => {
    const parsed = signUpSchema.parse({ email: "  Ann@Example.COM ", password: "longenough" });
    expect(parsed.email).toBe("ann@example.com");
  });

  it("rejects an unknown field naming it", () => {
    const result = signUpSchema.safeParse({ email: "a@b.co", password: "longenough", admin: true });
    expect(result.success).toBe(false);
    if (!result.success) expect(fieldErrors(result.error)).toHaveProperty("admin");
  });
});

describe("signInSchema", () => {
  it("rejects an unknown field naming it", () => {
    const result = signInSchema.safeParse({ email: "a@b.co", password: "x", admin: true });
    expect(result.success).toBe(false);
    if (!result.success) expect(fieldErrors(result.error)).toHaveProperty("admin");
  });
});
