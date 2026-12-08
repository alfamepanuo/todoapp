import { describe, expect, it } from "vitest";
import { formatLine } from "./index";

describe("logger", () => {
  it("writes a JSON line with redacted secrets and masked emails", () => {
    const line = formatLine(
      "info",
      {
        action: "auth.sign-in",
        outcome: "failure",
        durationMs: 12,
        requestId: "req-1",
        password: "hunter2",
        nested: { token: "abc", note: "for jane.doe@example.com" },
      },
      new Date("2026-01-01T00:00:00Z"),
    );
    const parsed: unknown = JSON.parse(line);
    expect(parsed).toMatchObject({
      time: "2026-01-01T00:00:00.000Z",
      level: "info",
      action: "auth.sign-in",
      outcome: "failure",
      durationMs: 12,
      requestId: "req-1",
      password: "[REDACTED]",
      nested: { token: "[REDACTED]", note: "for j***@example.com" },
    });
    expect(line).not.toContain("hunter2");
    expect(line).not.toContain("jane.doe");
  });
});
