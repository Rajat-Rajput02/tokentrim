"use client";

import { useState } from "react";
import { STORAGE_KEY } from "@/lib/schema";
import type { Verdict } from "@/lib/analyze";

async function createReport(): Promise<string> {
  const raw = localStorage.getItem(STORAGE_KEY) ?? '{"lines":[]}';
  const res = await fetch("/api/report", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: raw,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error === "not_configured" ? "report_not_configured" : "report_failed");
  }
  return data.id as string;
}

export default function SharePanel({ verdict }: { verdict: Verdict }) {
  const [reportId, setReportId] = useState<string | null>(null);
  const [link, setLink] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [spendBand, setSpendBand] = useState("");
  const [status, setStatus] = useState<"idle" | "busy" | "saved" | "error">("idle");
  const [shareReady, setShareReady] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState<"idle" | "copied" | "error">("idle");
  const [message, setMessage] = useState("");

  async function ensureReport(): Promise<string> {
    if (reportId) return reportId;
    const id = await createReport();
    setReportId(id);
    setLink(`${window.location.origin}/r/${id}`);
    return id;
  }

  async function onShare() {
    setStatus("busy");
    try {
      await ensureReport();
      setShareReady(true);
      setStatus("idle");
      setMessage("Your shareable link is ready. Email and company name are not shown on the public page.");
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error && error.message === "report_not_configured"
          ? "Shareable links aren't configured right now. Please try again later."
          : "We couldn't create the link. Check the Supabase report setup and try again.",
      );
    }
  }

  async function copyLink() {
    if (!link) return;
    try {
      await navigator.clipboard.writeText(link);
      setCopyFeedback("copied");
    } catch {
      setCopyFeedback("error");
    }
  }

  async function onSave(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("busy");
    try {
      const id = await ensureReport();
      const intent =
        verdict === "efficient" ? "price_alert" : verdict === "meterline" ? "meterline_call" : "save_report";
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          email,
          company: company || undefined,
          role: role || undefined,
          spendBand: spendBand || undefined,
          reportId: id,
          intent,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setStatus("error");
        setMessage(data.error ?? "Could not save. Check your email and try again.");
        return;
      }
      setStatus("saved");
      setMessage(
        verdict === "efficient"
          ? "Saved. We'll email you if prices drop for this stack."
          : "Saved. We've emailed you a link to this report.",
      );
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  }

  return (
    <section aria-labelledby="share-heading" className="space-y-6 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5">
      <div className="space-y-3">
        <h2 id="share-heading" className="text-xl font-semibold">
          Share this report
        </h2>
        <p className="text-sm text-[var(--muted)]">
          Anyone with the link can see models, volumes, and savings. Email and company name stay private.
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onShare}
            disabled={status === "busy"}
            className={`inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm disabled:opacity-50 focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
              shareReady ? "bg-[var(--accent)] text-[var(--ink)]" : "border border-[var(--ink)]"
            }`}
          >
            {shareReady && <CheckIcon />}
            {shareReady ? "Link ready" : "Create shareable link"}
          </button>
          {link && (
            <button
              type="button"
              onClick={copyLink}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                copyFeedback === "copied"
                  ? "bg-[var(--accent)] text-[var(--ink)]"
                  : "bg-[var(--ink)] text-white"
              }`}
            >
              {copyFeedback === "copied" && <CheckIcon />}
              {copyFeedback === "copied"
                ? "Copied!"
                : copyFeedback === "error"
                  ? "Try again"
                  : "Copy link"}
            </button>
          )}
        </div>
        {copyFeedback !== "idle" && (
          <p
            role="status"
            className={`text-sm ${copyFeedback === "error" ? "text-red-700" : "text-[var(--ink)]"}`}
          >
            {copyFeedback === "copied"
              ? "Link copied to clipboard."
              : "Couldn't copy automatically. Select and copy the link above."}
          </p>
        )}
        {link && (
          <p className="break-all text-sm">
            Link:{" "}
            <a className="underline" href={link}>
              {link}
            </a>
          </p>
        )}
      </div>

      <form onSubmit={onSave} className="space-y-3">
        <h3 className="font-semibold">
          {verdict === "efficient" ? "Tell me when prices drop for my stack" : "Save this report by email"}
        </h3>
        {verdict === "meterline" && (
          <p className="text-sm text-[var(--muted)]">
            Savings are high enough that a Meterline call is worth offering. Leave your email and we will follow up.
          </p>
        )}

        <label className="block">
          <span className="text-sm">Email (required)</span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 w-full rounded-xl border border-[var(--line)] p-2 outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          />
        </label>

        <label className="block">
          <span className="text-sm">Company (optional)</span>
          <input
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="mt-1 w-full rounded-xl border border-[var(--line)] p-2 outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          />
        </label>

        <label className="block">
          <span className="text-sm">Role (optional)</span>
          <input
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="mt-1 w-full rounded-xl border border-[var(--line)] p-2 outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          />
        </label>

        <label className="block">
          <span className="text-sm">Monthly LLM spend (optional)</span>
          <select
            value={spendBand}
            onChange={(e) => setSpendBand(e.target.value)}
            className="mt-1 w-full rounded-xl border border-[var(--line)] p-2 outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <option value="">Prefer not to say</option>
            <option value="under_1k">Under $1,000</option>
            <option value="1k_10k">$1,000 to $10,000</option>
            <option value="10k_50k">$10,000 to $50,000</option>
            <option value="over_50k">Over $50,000</option>
          </select>
        </label>

        <button
          type="submit"
          disabled={status === "busy"}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] p-3 font-medium text-[var(--ink)] disabled:opacity-50 focus-visible:ring-2 focus-visible:ring-[var(--ink)]"
        >
          {status === "saved" && <CheckIcon />}
          {status === "saved"
            ? "Saved"
            : verdict === "efficient"
              ? "Notify me when prices drop"
              : "Email me this report"}
        </button>
      </form>

      {message && (
        <p role="status" className={status === "error" ? "text-red-700" : "text-[var(--ink)]"}>
          {message}
        </p>
      )}
    </section>
  );
}

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-4 shrink-0"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="m4 10 4 4 8-8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
