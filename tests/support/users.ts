import { Client } from "pg";

export async function createUser(user: { id: string; email: string }): Promise<void> {
  const client = new Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();
  try {
    await client.query('insert into "user" (id, name, email) values ($1, $1, $2)', [user.id, user.email]);
  } finally {
    await client.end();
  }
}
