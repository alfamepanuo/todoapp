"use client";

import { Button } from "@/ui/button";

export default function ErrorScreen({ reset }: { error: Error; reset: () => void }) {
  return (
    <div role="alert" className="space-y-4">
      <h1 className="text-2xl font-semibold">Something went wrong</h1>
      <p className="text-muted-foreground">The page could not be loaded. Try again.</p>
      <Button onClick={reset}>Try again</Button>
    </div>
  );
}
