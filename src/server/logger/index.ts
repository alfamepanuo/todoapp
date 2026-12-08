import "server-only";

export type LogLevel = "info" | "warn" | "error";

export type LogEntry = {
  action: string;
  outcome: "success" | "failure";
  durationMs?: number;
  requestId?: string;
  [key: string]: unknown;
};

const SECRET_KEY = /password|secret|token|authorization|cookie|api[-_]?key|session/i;
const EMAIL = /([A-Za-z0-9._%+-])[A-Za-z0-9._%+-]*@([A-Za-z0-9.-]+\.[A-Za-z]{2,})/g;

export function maskEmails(text: string): string {
  return text.replace(EMAIL, "$1***@$2");
}

const URL_CREDENTIALS = /(\b[a-z][a-z0-9+.-]*:\/\/[^\s:/@]*):[^\s@/]+@/gi;
const BEARER = /\b(Bearer|Basic)\s+[^\s,;]+/gi;
const SECRET_ASSIGNMENT =
  /((?:password|passwd|pwd|secret|token|authorization|cookie|api[-_]?key|session)\w*["']?\s*[=:]\s*)(?:"[^"]*"|'[^']*'|[^\s,;&]+)/gi;

export function sanitizeText(text: string): string {
  return maskEmails(
    text
      .replace(URL_CREDENTIALS, "$1:[REDACTED]@")
      .replace(BEARER, "$1 [REDACTED]")
      .replace(SECRET_ASSIGNMENT, "$1[REDACTED]"),
  );
}

export function redact(value: unknown, depth = 0): unknown {
  if (typeof value === "string") return sanitizeText(value);
  if (value instanceof Error) {
    return { name: value.name, message: sanitizeText(value.message) };
  }
  if (value === null || typeof value !== "object" || depth > 6) return value;
  if (Array.isArray(value)) return value.map((item) => redact(item, depth + 1));
  const out: Record<string, unknown> = {};
  for (const [key, item] of Object.entries(value)) {
    out[key] = SECRET_KEY.test(key) ? "[REDACTED]" : redact(item, depth + 1);
  }
  return out;
}

export function formatLine(level: LogLevel, entry: LogEntry, now: Date): string {
  return JSON.stringify({
    time: now.toISOString(),
    level,
    ...(redact(entry) as Record<string, unknown>),
  });
}

function write(level: LogLevel, entry: LogEntry) {
  process.stdout.write(`${formatLine(level, entry, new Date())}\n`);
}

export const logger = {
  info: (entry: LogEntry) => write("info", entry),
  warn: (entry: LogEntry) => write("warn", entry),
  error: (entry: LogEntry) => write("error", entry),
};

export function newRequestId(): string {
  return crypto.randomUUID();
}
