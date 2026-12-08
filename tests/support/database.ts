const fallbackUrl = "postgresql://todoapp:todoapp@localhost:5432/todoapp";

export const templateName = "todoapp_template";

// Captured at import so a worker overriding DATABASE_URL does not change the admin target.
const admin = process.env.DATABASE_URL ?? fallbackUrl;

export function adminUrl(): string {
  return admin;
}

export function urlForDatabase(name: string): string {
  const url = new URL(admin);
  url.pathname = `/${name}`;
  return url.toString();
}

export function workerDatabaseName(poolId: string | undefined): string {
  return `todoapp_test_${poolId ?? "0"}`;
}
