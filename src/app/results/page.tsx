import { cookies } from "next/headers";
import ResultsContent from "@/components/ResultsContent";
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

  return <MissingWorkload />;
}

function MissingWorkload() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-10">
      <p>
        No report found. Your saved workload details remain on this device.{" "}
        {/* Native navigation keeps the server-only results route free of the Next.js router bundle. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a className="underline" href="/">
          Return to the form to review them and generate your report
        </a>
        .
      </p>
    </main>
  );
}
