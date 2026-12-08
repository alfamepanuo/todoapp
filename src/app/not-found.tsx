import Link from "next/link";
import { buttonVariants } from "@/ui/button";

export default function NotFound() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <p className="text-muted-foreground">The page you are looking for does not exist.</p>
      <Link href="/" className={buttonVariants()}>
        Go to the start
      </Link>
    </div>
  );
}
