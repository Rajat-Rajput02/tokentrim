import { verdictFor, type Verdict } from "@/lib/analyze";
import type { Lever } from "@/lib/engine";
import { money, TASK_LABELS } from "@/lib/format";
import type { analyzeWorkload } from "@/lib/analyze";

export type Analysis = ReturnType<typeof analyzeWorkload>;

const LEVER_LABELS: Record<Lever, string> = {
  downgrade: "Model downgrade",
  routing: "Routing easy requests",
  caching: "Prompt caching",
  batch: "Batch pricing",
  committed: "Committed capacity (20%)",
};

export default function ResultsContent({ analysis }: { analysis: Analysis }) {
  const verdict = verdictFor(analysis.monthlySavings, analysis.selfServeSavings);
  const maxLever = Math.max(...Object.values(analysis.leverTotals), 1);

  return (
    <div className="space-y-10">
      <header>
        <p className="text-sm text-[var(--muted)]">Your savings report</p>
        <h1 className="text-3xl font-bold tracking-tight">Here is where the money goes</h1>
      </header>

      <section aria-labelledby="headline" className="grid gap-4 sm:grid-cols-3">
        <h2 id="headline" className="sr-only">
          Headline numbers
        </h2>
        <Stat label="Current monthly spend" value={money(analysis.currentTotal)} />
        <Stat label="Optimised monthly spend" value={money(analysis.optimisedTotal)} />
        <Stat label="Annual savings" value={money(analysis.annualSavings)} highlight />
      </section>

      <p className="text-sm text-[var(--muted)]">
        Self-serve optimised spend, before Meterline committed capacity: {money(analysis.selfServeTotal)}/mo.
        Optimised spend includes a flat 20% Meterline discount on what remains.
      </p>

      <VerdictMessage verdict={verdict} monthlySavings={analysis.monthlySavings} />

      <section aria-labelledby="levers" className="space-y-3">
        <h2 id="levers" className="text-xl font-semibold">
          Where the savings come from
        </h2>
        <p className="text-sm text-[var(--muted)]">
          Levers apply in this order: downgrade, routing, caching, batch, then committed capacity. Each one uses the cost left after the previous lever.
        </p>
        {(Object.keys(analysis.leverTotals) as Lever[]).map((lever) => {
          const amount = analysis.leverTotals[lever];
          return (
            <div key={lever}>
              <div className="flex justify-between text-sm">
                <span>{LEVER_LABELS[lever]}</span>
                <span>{money(amount)}/mo</span>
              </div>
              <div className="h-3 rounded-full bg-[var(--line)]">
                <div
                  className="h-3 rounded-full bg-[var(--accent)]"
                  style={{ width: `${(amount / maxLever) * 100}%` }}
                />
              </div>
            </div>
          );
        })}
      </section>

      <section aria-labelledby="lines" className="space-y-6">
        <h2 id="lines" className="text-xl font-semibold">
          Per-workload breakdown
        </h2>
        {analysis.results.map((r, i) => (
          <article key={r.lineId} className="space-y-3 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5">
            <h3 className="font-semibold">
              Workload {i + 1}: {TASK_LABELS[r.task]}
            </h3>
            <p>
              Current: {r.current.name}, {money(r.currentMonthly)}/mo
              {" → "}
              Recommended: {r.recommended.name}, {money(r.optimisedMonthly)}/mo
            </p>
            <p className="text-sm text-[var(--muted)]">
              {r.requestsPerMonth.toLocaleString()} requests/mo · {r.inputTokensPerRequest} in / {r.outputTokensPerRequest} out tokens
            </p>
            <p className="text-sm">{r.reason}</p>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <caption className="sr-only">Top three options for workload {i + 1}</caption>
                <thead>
                  <tr className="text-left">
                    <th scope="col" className="py-2">
                      Model
                    </th>
                    <th scope="col">List cost/mo</th>
                    <th scope="col">Quality tier</th>
                    <th scope="col">Trade-off</th>
                  </tr>
                </thead>
                <tbody>
                  {r.options.map((o) => (
                    <tr key={o.model.id} className="border-t border-[var(--line)]">
                      <td className="py-2">{o.model.name}</td>
                      <td>{money(o.monthly)}</td>
                      <td>Tier {o.model.tier[r.task]}</td>
                      <td>{o.tradeoff}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>
        ))}
      </section>

      <section className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5">
        <h2 className="text-xl font-semibold">Share this report</h2>
        <p className="mt-2 text-sm text-[var(--muted)]">
          Create a shareable link or save this report by email.
        </p>
        <a
          href="/results/share"
          className="mt-4 inline-flex rounded-full bg-[var(--ink)] px-4 py-2 text-sm text-white"
        >
          Share or email this report
        </a>
      </section>
    </div>
  );
}

function Stat({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className={`rounded-2xl border border-[var(--line)] p-4 ${highlight ? "bg-[var(--ink)] text-white" : "bg-[var(--card)]"}`}>
      <p className="text-sm opacity-80">{label}</p>
      <p className="text-3xl font-bold">{value}</p>
    </div>
  );
}

function VerdictMessage({
  verdict,
  monthlySavings,
}: {
  verdict: Verdict;
  monthlySavings: number;
}) {
  if (verdict === "meterline") {
    return (
      <div className="rounded-2xl border-2 border-[var(--ink)] bg-[var(--card)] p-5">
        <p className="font-semibold">You could save over $1,000 a month.</p>
        <p className="text-sm">
          Meterline sells committed-use API capacity at a discount, so you can capture more of these savings. Book a call to see how it would work for your stack.
        </p>
      </div>
    );
  }
  if (verdict === "efficient") {
    return (
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5">
        <p className="font-semibold">Your setup is already efficient.</p>
        <p className="text-sm">
          We found less than $50 a month in self-serve savings, so we will not invent any. Want to hear when prices drop for your models?
        </p>
      </div>
    );
  }
  return (
    <p className="text-[var(--muted)]">
      You could save about {money(monthlySavings)} a month with these changes.
    </p>
  );
}
