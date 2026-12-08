import { describe, expect, it } from "vitest";
import { parseConfig } from "./index";

describe("parseConfig", () => {
  it("names every missing variable", () => {
    expect(() => parseConfig({ BETTER_AUTH_SECRET: "x".repeat(32) })).toThrow(
      /DATABASE_URL, BETTER_AUTH_URL/,
    );
  });

  it("returns the typed settings", () => {
    expect(
      parseConfig({
        DATABASE_URL: "postgresql://u:p@localhost:5432/d",
        BETTER_AUTH_SECRET: "x".repeat(32),
        BETTER_AUTH_URL: "http://localhost:3000",
      }),
    ).toEqual({
      databaseUrl: "postgresql://u:p@localhost:5432/d",
      authSecret: "x".repeat(32),
      authUrl: "http://localhost:3000",
    });
  });
});
