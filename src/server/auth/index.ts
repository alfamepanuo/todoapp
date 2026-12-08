import "server-only";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { getConfig } from "@/server/config";
import { getDb, schema } from "@/server/db";

function createAuth() {
  const config = getConfig();
  return betterAuth({
    baseURL: config.authUrl,
    secret: config.authSecret,
    database: drizzleAdapter(getDb(), { provider: "pg", schema }),
    emailAndPassword: { enabled: true, requireEmailVerification: false },
    plugins: [nextCookies()],
  });
}

type Auth = ReturnType<typeof createAuth>;

const globalForAuth = globalThis as unknown as { __todoappAuth?: Auth };

export function getAuth(): Auth {
  globalForAuth.__todoappAuth ??= createAuth();
  return globalForAuth.__todoappAuth;
}
