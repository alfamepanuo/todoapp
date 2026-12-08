import { Client } from "pg";
import { afterAll, beforeAll, beforeEach } from "vitest";
import { closeDb } from "../../src/server/db";
import { adminUrl, templateName, urlForDatabase, workerDatabaseName } from "./database";

const workerDatabase = workerDatabaseName(process.env.VITEST_POOL_ID);
const workerUrl = urlForDatabase(workerDatabase);

process.env.DATABASE_URL = workerUrl;
process.env.BETTER_AUTH_SECRET ??= "integration-test-secret-0123456789abcdef";
process.env.BETTER_AUTH_URL ??= "http://localhost:3000";

async function withClient<T>(url: string, run: (client: Client) => Promise<T>): Promise<T> {
  const client = new Client({ connectionString: url });
  await client.connect();
  try {
    return await run(client);
  } finally {
    await client.end();
  }
}

beforeAll(async () => {
  await withClient(adminUrl(), async (admin) => {
    await admin.query(`drop database if exists ${workerDatabase} with (force)`);
    await admin.query(`create database ${workerDatabase} template ${templateName}`);
  });
});

beforeEach(async () => {
  await withClient(workerUrl, async (client) => {
    const { rows } = await client.query<{ name: string }>(
      "select quote_ident(tablename) as name from pg_tables where schemaname = 'public'",
    );
    if (rows.length > 0) {
      await client.query(`truncate ${rows.map((row) => row.name).join(", ")} restart identity cascade`);
    }
  });
});

afterAll(async () => {
  await closeDb();
  await withClient(adminUrl(), (admin) =>
    admin.query(`drop database if exists ${workerDatabase} with (force)`),
  );
});
