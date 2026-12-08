import { describe, expect, it } from "vitest";
import { formatLine, redact } from "./index";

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

  it("sanitizes secrets inside error messages", () => {
    const error = new Error(
      "connect failed postgres://todoapp:s3cretpw@localhost:5432/todoapp password=hunter2 token: abc123 Bearer xyz.789",
    );
    const text = JSON.stringify(redact(error));
    for (const leak of ["s3cretpw", "hunter2", "abc123", "xyz.789"]) {
      expect(text).not.toContain(leak);
    }
  });
});
