export default function Loading() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <div className="mb-8 h-10 w-56 animate-pulse rounded-lg bg-crust/10" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-72 animate-pulse rounded-2xl bg-crust/10" />
        ))}
      </div>
    </section>
  );
}