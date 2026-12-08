import { redirect } from "next/navigation";
import { getSessionUser } from "@/server/auth/queries";

export const dynamic = "force-dynamic";

export default async function Home() {
  redirect((await getSessionUser()) ? "/tasks" : "/sign-in");
}
