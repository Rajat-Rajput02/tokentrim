import { cookies } from "next/headers";
import { analyzeWorkload, formToLines, verdictFor } from "@/lib/analyze";
import { MODELS } from "@/lib/models";
import { formSchema } from "@/lib/schema";
import SharePanel from "@/components/SharePanel";

const RESULTS_COOKIE = "tokentrim_results";

export default async function SharePage() {
  const raw = (await cookies()).get(RESULTS_COOKIE)?.value;
  if (!raw) return <MissingReport />;

  let data: unknown;
  try {
    data = JSON.parse(Buffer.from(raw, "base64url").toString("utf8"));
  } catch {
    return <MissingReport />;
  }

  const parsed = formSchema.safeParse(data);
  if (
    !parsed.success ||
    parsed.data.lines.some((line) => !MODELS.some((model) => model.id === line.modelId))
  ) {
    return <MissingReport />;
  }

  const analysis = analyzeWorkload(formToLines(parsed.data.lines));
  const verdict = verdictFor(analysis.monthlySavings, analysis.selfServeSavings);

  return (
    <main className="mx-auto max-w-3xl space-y-6 px-6 py-10">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Share this report</h1>
        <a className="mt-2 inline-block text-sm underline" href="/results">
          Back to your savings report
        </a>
      </header>
      <SharePanel verdict={verdict} />
    </main>
  );
}

function MissingReport() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-10">
      <p>
        No report found.{" "}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a className="underline" href="/">
          Return to the form
        </a>
        .
      </p>
    </main>
  );
}
