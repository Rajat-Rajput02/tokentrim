export default function Home() {
  return (
    <main className="mx-auto max-w-xl px-6 py-10">
      <p className="mb-2 text-sm font-medium text-[var(--muted)]">Free, no login</p>
      <h1 className="mb-3 text-4xl font-bold tracking-tight">Find the cheaper model that still does the job</h1>
      <p className="mb-8 text-[var(--muted)]">
        Compare model costs for your real LLM usage and find savings from caching, batch processing, and routing.
      </p>
      <a
        href="/workload"
        className="inline-flex rounded-full bg-[var(--ink)] px-5 py-3 font-medium text-white focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
      >
        Describe your workload
      </a>
    </main>
  );
}
