import WorkloadForm from "@/components/WorkloadForm";

export default function Home() {
  return (
    <main className="mx-auto max-w-xl px-6 py-10">
      <p className="mb-2 text-sm font-medium text-[var(--muted)]">Free, no login</p>
      <h1 className="mb-3 text-4xl font-bold tracking-tight">Find the cheaper model that still does the job</h1>
      <p className="mb-8 text-[var(--muted)]">
        Describe your LLM workload, or fill in the form. TokenTrim shows current spend, cheaper models that meet your quality bar, and the savings from caching, batch, and routing.
      </p>
      <WorkloadForm />
    </main>
  );
}
