export const errorCodes = [
  "validation",
  "unauthenticated",
  "forbidden",
  "not_found",
  "conflict",
  "internal",
] as const;

export type ErrorCode = (typeof errorCodes)[number];

export type AppError = {
  code: ErrorCode;
  message: string;
  fields?: Record<string, string[]>;
};

export type Result<T> = { ok: true; data: T } | { ok: false; error: AppError };

export function ok<T>(data: T): Result<T> {
  return { ok: true, data };
}

export function fail<T = never>(
  code: ErrorCode,
  message: string,
  fields?: Record<string, string[]>,
): Result<T> {
  return { ok: false, error: fields ? { code, message, fields } : { code, message } };
}
