import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { loadReport } from "@/lib/reports";
import { money, TASK_LABELS } from "@/lib/format";
import { verdictFor } from "@/lib/analyze";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const report = await loadReport(id);
  if (!report) return { title: "Report not found" };

  const title = `Save ${money(report.analysis.annualSavings)} a year on LLM costs`;
  const description = `Optimised spend: ${money(report.analysis.optimisedTotal)} a month, down from ${money(report.analysis.currentTotal)}.`;

  return {
    title,
    description,
    openGraph: { title, description, type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function ReportPage({ params }: Props) {
  const { id } = await params;
  const report = await loadReport(id);
  if (!report) notFound();

  const { analysis, lines } = report;
  const verdict = verdictFor(analysis.monthlySavings, analysis.selfServeSavings);

  return (
    <main className="mx-auto max-w-3xl space-y-8 px-6 py-10">
      <header>
        <p className="text-sm text-[var(--muted)]">Public savings report</p>
        <h1 className="text-3xl font-bold tracking-tight">Save {money(analysis.annualSavings)} a year</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">
          This page shows models, volumes, and savings. It does not show an email address or company name.
        </p>
      </header>

      <section aria-labelledby="totals" className="grid gap-4 sm:grid-cols-3">
        <h2 id="totals" className="sr-only">
          Totals
        </h2>
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4">
          <p className="text-sm">Current monthly spend</p>
          <p className="text-2xl font-bold">{money(analysis.currentTotal)}</p>
        </div>
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4">
          <p className="text-sm">Optimised monthly spend</p>
          <p className="text-2xl font-bold">{money(analysis.optimisedTotal)}</p>
        </div>
        <div className="rounded-2xl bg-[var(--ink)] p-4 text-white">
          <p className="text-sm">Annual savings</p>
          <p className="text-2xl font-bold">{money(analysis.annualSavings)}</p>
        </div>
      </section>

      {verdict === "meterline" && (
        <p className="rounded-2xl border-2 border-[var(--ink)] bg-[var(--card)] p-4 text-sm">
          This workload could save over $1,000 a month. Meterline committed capacity is one way to capture more of that.
        </p>
      )}
      {verdict === "efficient" && (
        <p className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 text-sm">
          This setup is already efficient. TokenTrim will not invent savings that are not there.
        </p>
      )}

      <section aria-labelledby="lines" className="space-y-4">
        <h2 id="lines" className="text-xl font-semibold">
          Workloads
        </h2>
        {analysis.results.map((r, i) => (
          <article key={r.lineId} className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4">
            <h3 className="font-semibold">
              Workload {i + 1}: {TASK_LABELS[r.task]}
            </h3>
            <p className="text-sm">
              {r.current.name} → {r.recommended.name}
            </p>
            <p className="text-sm text-[var(--muted)]">
              {lines[i]?.requestsPerMonth.toLocaleString()} requests/mo · {lines[i]?.inputTokensPerRequest} in / {lines[i]?.outputTokensPerRequest} out
            </p>
            <p className="text-sm">{r.reason}</p>
            <p className="text-sm">
              {money(r.currentMonthly)}/mo → {money(r.optimisedMonthly)}/mo
            </p>
          </article>
        ))}
      </section>

      <footer className="border-t border-[var(--line)] pt-4">
        <Link className="underline" href="/">
          Check your own workload
        </Link>
      </footer>
    </main>
  );
}
