import { getHealth } from "@/server/health/queries";

export const dynamic = "force-dynamic";

export async function GET() {
  const result = await getHealth();
  return result.ok
    ? Response.json({ ok: true })
    : Response.json({ ok: false, error: result.error.code }, { status: 503 });
}
