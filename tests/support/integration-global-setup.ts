import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { Client, Pool } from "pg";
import { adminUrl, templateName, urlForDatabase } from "./database";

async function dropTemplate(create: boolean) {
  const admin = new Client({ connectionString: adminUrl() });
  await admin.connect();
  try {
    await admin.query(`drop database if exists ${templateName} with (force)`);
    if (create) await admin.query(`create database ${templateName}`);
  } finally {
    await admin.end();
  }
}

export async function setup() {
  await dropTemplate(true);
  const pool = new Pool({ connectionString: urlForDatabase(templateName) });
  try {
    await migrate(drizzle(pool), { migrationsFolder: "drizzle" });
  } finally {
    await pool.end();
  }
}

export async function teardown() {
  await dropTemplate(false);
}
