// Same grid and card height as the real list, so nothing jumps when data arrives.
export default function UsersSkeleton() {
  return (
    <div role="status" aria-label="Loading users" className="space-y-4">
      <h1 className="text-3xl font-bold">Users</h1>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <li key={i} className="min-h-24 animate-pulse rounded-card border border-line bg-surface" />
        ))}
      </ul>
    </div>
  );
}
