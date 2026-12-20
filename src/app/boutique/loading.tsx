export default function Loading() {
  return (
    <div className="container-page pb-24 pt-10 md:pt-16" aria-busy="true">
      <span className="sr-only" role="status">
        Chargement…
      </span>
      <div className="h-14 w-64 animate-pulse rounded-card bg-violet/10" />
      <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i}>
            <div className="aspect-4/5 animate-pulse rounded-card bg-violet/10" />
            <div className="mt-4 h-5 w-3/4 animate-pulse rounded bg-violet/10" />
          </div>
        ))}
      </div>
    </div>
  );
}
