"use client";

import { useState } from "react";
import type { IntakeLine } from "@/lib/intake-schema";
import type { LineForm } from "@/lib/schema";

type Props = {
  defaultModelId: string;
  onResult: (lines: LineForm[], inferred: Record<string, string[]>) => void;
};

const ERROR_MESSAGES: Record<string, string> = {
  rate_limited: "You've tried a few times in the last minute. Wait a moment, or fill in the form below.",
  daily_cap: "The free AI reader has reached its daily limit. It resets at midnight UTC; try again then, or fill in the form below.",
  usage_check_failed: "The AI reader is temporarily unavailable because its daily limit could not be checked. Please try again later, or fill in the form below.",
  too_long: "Please keep your description under 2,000 characters.",
  empty: "Describe your workload first, or fill in the form below.",
  not_configured: "Plain-English intake is turned off right now. Please fill in the form below.",
};

export default function IntakeBox({ defaultModelId, onResult }: Props) {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function readDescription() {
    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch("/api/intake", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ text }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setMessage(ERROR_MESSAGES[data.error] ?? "We couldn't read that. Please fill in the form below.");
        return;
      }

      const lines: LineForm[] = (data.lines as IntakeLine[]).map((l) => ({
        id: crypto.randomUUID(),
        modelId: l.modelId ?? defaultModelId,
        task: l.task,
        requirement: l.requirement,
        requestsPerMonth: l.requestsPerMonth,
        inputTokensPerRequest: l.inputTokensPerRequest,
        outputTokensPerRequest: l.outputTokensPerRequest,
        prefixPercent: l.prefixPercent,
        batchPercent: l.batchPercent,
      }));

      const inferred: Record<string, string[]> = {};
      (data.lines as IntakeLine[]).forEach((l, i) => {
        inferred[lines[i].id] = l.modelId === null ? [...l.inferred, "modelId"] : l.inferred;
      });

      onResult(lines, inferred);
      setMessage("Review the fields below. Values marked “Inferred” were guessed, so check them.");
    } catch {
      setMessage("We couldn't read that. Please fill in the form below.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section aria-label="Describe your workload in your own words" className="mt-4 space-y-3">
      <p className="text-sm text-[var(--muted)]">
        Example: “We run a support bot on GPT-6.3 Astra, about 40k chats a month, long system prompt, and a nightly job that tags 200k tickets.”
      </p>
      <label className="block">
        <span className="sr-only">Workload description</span>
        <textarea
          className="w-full rounded-xl border border-[var(--line)] bg-white p-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          rows={4}
          maxLength={2000}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type how you use LLMs today. Token counts are optional."
        />
      </label>
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs text-[var(--muted)]">{text.length}/2000</p>
        <button
          type="button"
          onClick={readDescription}
          disabled={loading || text.trim().length === 0}
          className="rounded-full bg-[var(--ink)] px-4 py-2 text-sm text-white disabled:opacity-50 focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          {loading ? "Reading…" : "Read my description"}
        </button>
      </div>
      {message && (
        <p role="status" className="text-sm text-[var(--ink)]">
          {message}
        </p>
      )}
    </section>
  );
}
