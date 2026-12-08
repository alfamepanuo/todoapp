import { redirect } from "next/navigation";
import { getSessionUser } from "@/server/auth/queries";

export const dynamic = "force-dynamic";

export default async function TasksLayout({ children }: { children: React.ReactNode }) {
  if (!(await getSessionUser())) redirect("/sign-in");
  return <>{children}</>;
}
