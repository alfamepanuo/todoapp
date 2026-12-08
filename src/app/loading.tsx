export default function Loading() {
  return (
    <div role="status" aria-live="polite" className="space-y-3">
      <span className="sr-only">Loading</span>
      <div className="h-8 w-1/2 animate-pulse rounded-md bg-accent" />
      <div className="h-11 w-full animate-pulse rounded-md bg-accent" />
      <div className="h-11 w-full animate-pulse rounded-md bg-accent" />
    </div>
  );
}
