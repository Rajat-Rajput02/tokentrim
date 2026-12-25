"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ResultsContent from "./ResultsContent";
import { analyzeWorkload, formToLines } from "@/lib/analyze";
import { STORAGE_KEY, formSchema } from "@/lib/schema";
import type { Analysis } from "./ResultsContent";

export default function ResultsView() {
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    let cancelled = false;

    queueMicrotask(() => {
      if (cancelled) return;
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        const parsed = raw ? formSchema.safeParse(JSON.parse(raw)) : null;
        if (!parsed?.success) {
          setMissing(true);
          return;
        }
        setAnalysis(analyzeWorkload(formToLines(parsed.data.lines)));
      } catch {
        setMissing(true);
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  if (missing) {
    return (
      <p>
        No workload found.{" "}
        <Link className="underline" href="/">
          Fill in the form first
        </Link>
        .
      </p>
    );
  }
  if (!analysis) return <p>Calculating…</p>;

  return <ResultsContent analysis={analysis} />;
}
