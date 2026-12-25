import { cookies } from "next/headers";
import Link from "next/link";
import ResultsContent from "@/components/ResultsContent";
import ResultsView from "@/components/ResultsView";
import { analyzeWorkload, formToLines } from "@/lib/analyze";
import { MODELS } from "@/lib/models";
import { formSchema } from "@/lib/schema";

const RESULTS_COOKIE = "tokentrim_results";

export default async function ResultsPage() {
  const raw = (await cookies()).get(RESULTS_COOKIE)?.value;
  if (raw) {
    let data: unknown;
    try {
      data = JSON.parse(Buffer.from(raw, "base64url").toString("utf8"));
    } catch {
      data = null;
    }

    const parsed = formSchema.safeParse(data);
    if (
      parsed.success &&
      parsed.data.lines.every((line) => MODELS.some((model) => model.id === line.modelId))
    ) {
      return (
        <main className="mx-auto max-w-3xl px-6 py-10">
          <ResultsContent analysis={analyzeWorkload(formToLines(parsed.data.lines))} />
        </main>
      );
    }

    return <MissingWorkload />;
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-10">
      <ResultsView />
    </main>
  );
}

function MissingWorkload() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-10">
      <p>
        No valid workload found.{" "}
        <Link className="underline" href="/">
          Fill in the form first
        </Link>
        .
      </p>
    </main>
  );
}
