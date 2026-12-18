export default function Loading() {
  return (
    <div className="space-y-4" aria-label="Loading">
      <div className="h-8 w-56 animate-pulse rounded-lg bg-amber-100" />
      <div className="grid gap-4 sm:grid-cols-3">
        {[0, 1, 2].map((i) => <div key={i} className="card h-32 animate-pulse bg-amber-50" />)}
      </div>
    </div>
  );
}
