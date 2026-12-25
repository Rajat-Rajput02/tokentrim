import WorkloadForm from "@/components/WorkloadForm";
import { MODELS } from "@/lib/models";

export default function WorkloadPage() {
  return (
    <main className="mx-auto max-w-xl px-6 py-10">
      <p className="mb-2 text-sm font-medium text-[var(--muted)]">Free, no login</p>
      <h1 className="mb-3 text-4xl font-bold tracking-tight">Describe your LLM workload</h1>
      <p className="mb-8 text-[var(--muted)]">
        TokenTrim shows your current spend, cheaper models that meet your quality bar, and savings from caching, batch, and routing.
      </p>
      <WorkloadForm
        models={MODELS.map(({ id, name, provider }) => ({ id, name, provider }))}
        defaultModelId={MODELS[0]?.id ?? ""}
      />
    </main>
  );
}
