"use client";

import { lazy, Suspense, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { saveResultsWorkload } from "@/app/results/actions";
import { REQUIREMENT_LABELS, TASK_LABELS } from "@/lib/format";
import {
  REQUIREMENTS,
  STORAGE_KEY,
  TASKS,
  formSchema,
  type LineForm,
} from "@/lib/schema";

const INFERRED_KEY = "tokentrim:inferred";
const IntakeBox = lazy(() => import("./IntakeBox"));

type ModelOption = {
  id: string;
  name: string;
  provider: string;
};

const FIELD_LABELS: Record<string, string> = {
  requestsPerMonth: "Requests per month",
  inputTokensPerRequest: "Average input tokens per request",
  outputTokensPerRequest: "Average output tokens per request",
  prefixPercent: "Share of input that repeats",
  batchPercent: "Share of requests that can wait 24h",
};

function newLine(defaultModelId: string, id?: string): LineForm {
  return {
    id: id ?? crypto.randomUUID(),
    modelId: defaultModelId,
    task: "chat",
    requirement: "good_enough",
    requestsPerMonth: Number.NaN,
    inputTokensPerRequest: Number.NaN,
    outputTokensPerRequest: Number.NaN,
    prefixPercent: 0,
    batchPercent: 0,
  };
}

const toNumber = (v: string) => (v === "" ? NaN : Number(v));

export default function WorkloadForm({
  models,
  defaultModelId,
}: {
  models: ModelOption[];
  defaultModelId: string;
}) {
  const router = useRouter();
  const [lines, setLines] = useState<LineForm[]>(() => [newLine(defaultModelId, "line-1")]);
  const [inferred, setInferred] = useState<Record<string, string[]>>({});
  const [loaded, setLoaded] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [showIntake, setShowIntake] = useState(false);

  const isInferred = (lineId: string, field: string) => inferred[lineId]?.includes(field) ?? false;

  useEffect(() => {
    let cancelled = false;

    queueMicrotask(() => {
      if (cancelled) return;
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = formSchema.safeParse(JSON.parse(raw));
          if (parsed.success) setLines(parsed.data.lines);
        }
        const inferredRaw = localStorage.getItem(INFERRED_KEY);
        if (inferredRaw) setInferred(JSON.parse(inferredRaw) as Record<string, string[]>);
      } catch {
        // Corrupt saved data: keep the default form
      } finally {
        setLoaded(true);
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ lines }));
    localStorage.setItem(INFERRED_KEY, JSON.stringify(inferred));
  }, [lines, inferred, loaded]);

  function update(index: number, patch: Partial<LineForm>) {
    const lineId = lines[index].id;
    setLines((prev) => prev.map((l, i) => (i === index ? { ...l, ...patch } : l)));
    setInferred((prev) => ({
      ...prev,
      [lineId]: (prev[lineId] ?? []).filter((f) => !(f in patch)),
    }));
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const result = formSchema.safeParse({ lines });
    if (!result.success) {
      setErrors(
        result.error.issues.map((issue) => {
          const lineNumber =
            typeof issue.path[1] === "number" ? `Workload ${issue.path[1] + 1}` : "";
          const fieldLabel =
            typeof issue.path[2] === "string" ? FIELD_LABELS[issue.path[2]] : undefined;
          return [lineNumber, fieldLabel, issue.message].filter(Boolean).join(": ");
        }),
      );
      return;
    }
    setErrors([]);
    setSubmitting(true);
    try {
      const saveResult = await saveResultsWorkload(result.data);
      if (saveResult !== "saved") {
        setErrors([
          saveResult === "too_large"
            ? "This report is too large to prepare. Remove a workload and try again."
            : "Your report could not be validated. Review the workload details and try again.",
        ]);
        return;
      }
      router.push("/results");
    } catch {
      setErrors(["Your report could not be prepared. Please try again."]);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <details
        className="mb-8 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5"
        onToggle={(event) => {
          if (event.currentTarget.open) setShowIntake(true);
        }}
      >
        <summary className="cursor-pointer font-semibold">
          Describe your workload in your own words
        </summary>
        {showIntake && (
          <Suspense fallback={<p role="status" className="mt-4 text-sm">Loading workload reader…</p>}>
            <IntakeBox
              defaultModelId={defaultModelId}
              onResult={(newLines, inf) => {
                setLines(newLines);
                setInferred(inf);
              }}
            />
          </Suspense>
        )}
      </details>

      <form onSubmit={onSubmit} className="space-y-8">
        {lines.map((line, i) => (
          <fieldset key={line.id} className="space-y-4 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5">
            <legend className="px-1 font-semibold">Workload {i + 1}</legend>

            <label className="block">
              <span className="text-sm">
                Current model
                {isInferred(line.id, "modelId") && <Badge />}
              </span>
              <select
                className="mt-1 w-full rounded-xl border border-[var(--line)] p-2 outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                value={line.modelId}
                onChange={(e) => update(i, { modelId: e.target.value })}
              >
                {models.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.provider}: {m.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="text-sm">
                Task type
                {isInferred(line.id, "task") && <Badge />}
              </span>
              <select
                className="mt-1 w-full rounded-xl border border-[var(--line)] p-2 outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                value={line.task}
                onChange={(e) => update(i, { task: e.target.value as LineForm["task"] })}
              >
                {TASKS.map((t) => (
                  <option key={t} value={t}>
                    {TASK_LABELS[t]}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="text-sm">
                Quality requirement
                {isInferred(line.id, "requirement") && <Badge />}
              </span>
              <select
                className="mt-1 w-full rounded-xl border border-[var(--line)] p-2 outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                value={line.requirement}
                onChange={(e) => update(i, { requirement: e.target.value as LineForm["requirement"] })}
              >
                {REQUIREMENTS.map((r) => (
                  <option key={r} value={r}>
                    {REQUIREMENT_LABELS[r]}
                  </option>
                ))}
              </select>
            </label>

            <NumberField
              label="Requests per month"
              value={line.requestsPerMonth}
              badge={isInferred(line.id, "requestsPerMonth")}
              onChange={(v) => update(i, { requestsPerMonth: v })}
            />
            <NumberField
              label="Average input tokens per request"
              value={line.inputTokensPerRequest}
              badge={isInferred(line.id, "inputTokensPerRequest")}
              onChange={(v) => update(i, { inputTokensPerRequest: v })}
            />
            <NumberField
              label="Average output tokens per request"
              value={line.outputTokensPerRequest}
              badge={isInferred(line.id, "outputTokensPerRequest")}
              onChange={(v) => update(i, { outputTokensPerRequest: v })}
            />
            <NumberField
              label="Share of input that repeats, %"
              value={line.prefixPercent}
              badge={isInferred(line.id, "prefixPercent")}
              onChange={(v) => update(i, { prefixPercent: v })}
            />
            <NumberField
              label="Share of requests that can wait 24h, %"
              value={line.batchPercent}
              badge={isInferred(line.id, "batchPercent")}
              onChange={(v) => update(i, { batchPercent: v })}
            />

            {lines.length > 1 && (
              <button
                type="button"
                className="text-sm underline"
                onClick={() => setLines((prev) => prev.filter((_, idx) => idx !== i))}
              >
                Remove this workload
              </button>
            )}
          </fieldset>
        ))}

        {lines.length < 10 && (
          <button
            type="button"
            className="rounded-full border border-[var(--ink)] px-4 py-2 text-sm focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            onClick={() => setLines((prev) => [...prev, newLine(defaultModelId)])}
          >
            + Add another workload
          </button>
        )}

        {errors.length > 0 && (
          <ul role="alert" className="list-disc rounded-xl bg-red-50 p-3 text-red-700">
            {errors.map((err, index) => (
              <li key={`${index}:${err}`}>{err}</li>
            ))}
          </ul>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-full bg-[var(--ink)] p-3 font-medium text-white focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          {submitting ? "Preparing your report…" : "See my savings"}
        </button>
      </form>
    </div>
  );
}

function Badge() {
  return <span className="ml-2 rounded bg-amber-100 px-2 text-xs text-amber-900">Inferred</span>;
}

function NumberField({
  label,
  value,
  onChange,
  badge = false,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  badge?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-sm">
        {label}
        {badge && <Badge />}
      </span>
      <input
        type="number"
        inputMode="decimal"
        className="mt-1 w-full rounded-xl border border-[var(--line)] p-2 outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        value={Number.isNaN(value) ? "" : value}
        onChange={(e) => onChange(toNumber(e.target.value))}
      />
    </label>
  );
}
