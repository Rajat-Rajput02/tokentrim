# Retro

These answers describe the real state of the project. Edit them so they match what you personally did, especially hours, bugs you hit yourself, and AI-tool moments only you saw.

## 1. The hardest bug I hit

The hardest bug was not a wrong dollar figure. It was a set of silent mismatches that made the AI path look finished when it could not run. The intake route imported `@/lib/intake-prompt` and `@/lib/rate-limit`, but the files on disk were `intake-prompts.ts` and `rate-limt.ts`. The form and results pages existed, so a click-through of the manual path could still look fine. The required AI feature would fail at build or at the first request.

I first suspected the Anthropic key or the Zod schema, because those are the usual intake failures. Checking the route imports against the filenames showed the real problem. The same pattern showed up in the lead route: it read `NEXT_PUBLIC_SUPABASE_URL`, while the intake route and the Day 3 notes used `SUPABASE_URL`. A half-filled `.env.local` could save a lead in one mental model and fail the daily cap in another.

What worked was making the filenames match the imports, adding one server helper that accepts `SUPABASE_URL` or `NEXT_PUBLIC_SUPABASE_URL`, and keeping the service role key off the client. After that, typecheck and the intake tests could actually speak to the same modules the route uses. The lesson is boring and useful: if a required path is not in the build, it is not done.

## 2. A decision I reversed

The first results design treated Meterline’s 20% committed discount as just another lever inside “optimised monthly spend,” and the “already efficient” rule looked only at total savings. That sounded consistent with the brief’s lever list. It also meant almost every report would show at least a 20% cut, so a cheap, already-sensible stack could still look like a savings opportunity.

What changed my mind was the brief’s honesty rule: if savings are under $50 a month, or the setup is already efficient, say so and do not invent savings. A flat 20% on a $40 bill is $8. That is real if the customer buys Meterline capacity, but it is not evidence that their model choice is wasteful. I reversed the verdict rule. Self-serve savings, after downgrade, routing, caching, and batch, now decide the “already efficient” message. Total savings, including the 20% committed discount, decide whether to surface Meterline. The results page still shows both numbers, so the committed lever stays visible without rewriting a small bill as a crisis.

## 3. How my intake prompt evolved

The intake prompt started as a short request: turn this paragraph into workload fields. That version was too loose. A model could reply with a friendly paragraph, wrap JSON in Markdown fences, invent a model name such as “GPT-4-class,” or omit token counts because the user never typed them. Any of those failures would have blocked the calculator, which the brief does not allow.

One input that breaks a loose prompt is the brief’s own example: “We run a support bot on GPT-4-class models, about 40k chats a month, long system prompt, and a nightly job that tags 200k tickets.” It names two workloads, uses a class of model rather than a catalog ID, and gives no token counts. An early parser that required a single line and an exact model ID would fail or guess in silence.

The prompt now says to return only JSON, to emit one object per workload, to use a catalog `modelId` or `null`, to estimate missing numbers, and to list guessed fields in `inferred`. The before line was essentially “return JSON for this workload.” The after lines include “No Markdown code fences,” “modelId: one of [catalog IDs], or null,” and “add that field to inferred.” Code still validates the result. If the model ignores the prompt, the user sees the manual form.

## 4. How I used AI coding tools

Claude was used first to turn the assignment into a day-by-day plan and to draft beginner steps for the cost engine, form, intake, and documents. Cursor / Grok was used later to compare that plan with the repo, finish missing MVP paths, and write the required Markdown files. I did not trust either tool with customer quotes, live pricing, or the claim that a file existed just because a chat said it did.

One concrete miss: the generated Day 4 route was written against `intake-prompt.ts` and `rate-limit.ts`, while the files saved in the project used different names. The chat looked complete. The repo was not. I caught it by reading the imports and listing `src/lib`, not by trusting the transcript. I also re-checked prices on the official OpenAI, Anthropic, Gemini, Mistral, DeepSeek, and Together pages on 2026-12-22 instead of copying homepage URLs from the earlier draft.

I still would not let a model invent interview notes, Lighthouse scores, or a deployed URL. Those have to come from real calls, a real deploy, and a real measurement.

## 5. Self-rating (1–10)

Replace these scores with your own. They are a starting point based on the repo, not a grade.

- **Discipline: 5.** Days 1–3 moved, then two days left no commits, and required root files lived outside the GitHub repo. A stronger week would have committed every day, even when the work was only a failing test or a document draft.
- **Code quality: 7.** The cost engine is typed, tested, and kept away from the LLM. Some earlier files were unfinished or misnamed, which is why the intake path looked done in chat and broken on disk.
- **Design sense: 6.** The results page now has headline numbers, a lever chart, and a share panel, but it still needs a live visual pass, screenshots, and a Lighthouse run on the deployed URL.
- **Problem-solving: 7.** The lever-order and intake-fallback problems were identified and fixed in code rather than papered over. The remaining risk is operational: deploy, SQL, and spend caps still have to be done on the real accounts.
- **Product thinking: 6.** The honest low-savings path and proof-oriented recommendations match the interviews. The interviews themselves still skew toward seat-based tools rather than API invoices, so the lead-gen story is not fully proven yet.
