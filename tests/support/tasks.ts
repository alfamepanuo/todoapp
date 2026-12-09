import { Client } from "pg";

export async function insertTaskRow(row: {
  id: string;
  ownerId: string;
  title: string;
  createdAt: string;
}): Promise<void> {
  const client = new Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();
  try {
    await client.query(
      "insert into task (id, owner_id, title, created_at) values ($1, $2, $3, $4)",
      [row.id, row.ownerId, row.title, row.createdAt],
    );
  } finally {
    await client.end();
  }
}

export async function countTaskRows(): Promise<number> {
  const client = new Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();
  try {
    const { rows } = await client.query<{ count: string }>("select count(*) from task");
    return Number(rows[0]?.count);
  } finally {
    await client.end();
  }
}
