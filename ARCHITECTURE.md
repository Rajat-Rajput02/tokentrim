# Architecture

## System diagram

```mermaid
flowchart LR
  U["Visitor browser"] -->|"plain-English text"| I["/api/intake"]
  U -->|"manual form"| LS["localStorage"]
  U -->|"validated submit"| RC["HttpOnly results cookie"]
  I --> RL["Rate limit per IP"]
  I --> CAP[("Supabase: daily_usage")]
  I --> LLM["Anthropic API"]
  LLM --> V["Zod schema check"]
  V --> F["Form with Inferred badges"]
  RC --> E["Cost engine"]
  LS -.->|"legacy fallback"| E
  F --> E
  E --> R["Results page"]
  R -->|"create link"| RP["/api/report"]
  RP --> DB[("Supabase: reports")]
  R -->|"email"| LD["/api/lead"]
  LD --> DB2[("Supabase: leads")]
  LD --> RS["Resend email"]
  DB --> PUB["/r/id public page and OG image"]
```

## Data flow: plain English to final report

1. The visitor either types a workload description or fills the manual form. Form state is stored in `localStorage` under `tokentrim:workload`; submitting validates it on the server and saves a short-lived HttpOnly cookie for server-rendering the report.
2. Plain-English text goes to `POST /api/intake`. The route checks a 2,000-character cap, a per-IP rate limit, and a daily call cap in Supabase.
3. The server calls Anthropic with a 15-second timeout. The reply is stripped of Markdown fences and validated with `intakeSchema`. Invalid output never reaches the cost engine.
4. Valid lines fill the form. Guessed fields are marked **Inferred**. The user can edit every field before calculating.
5. On submit, `/results` reads the validated cookie and runs `analyzeWorkload` on the server. The calculation is deterministic TypeScript: downgrade, routing, caching, batch, then Meterline’s 20% committed discount.
6. The user can create a public report. The browser sends only the workload lines to `POST /api/report`. The server stores those inputs and recalculates savings when `/r/[id]` is opened, so a visitor cannot publish fake savings numbers.
7. Email capture happens after results. The lead row can store email, optional company/role/spend band, and `report_id`. The public page never reads the leads table.

If the LLM key is missing or the call fails, the UI shows a fallback message and the manual form still works.

## Why this stack

- **Next.js + TypeScript:** One project for the UI, Route Handlers, and the Open Graph image. Types keep the form, intake schema, and cost engine aligned.
- **Tailwind:** Fast styling without a dashboard template, which the brief forbids.
- **Zod:** One set of rules for the form, the report API, and LLM output.
- **Supabase:** Free Postgres with row-level security. The public key cannot read leads or reports. Only the server service key can.
- **Resend:** Transactional email with a free tier. A failed email does not undo a saved lead.
- **Vercel:** Deploys from GitHub and fits Next.js. The brief allows other hosts; this is the intended one.

No login is required. The unused Supabase auth proxy was removed so a missing public key cannot break page loads.

## Lever order

1. Downgrade: move to the cheapest model that meets the quality requirement, and only if it is cheaper than the current model.
2. Routing: send 60% of requests to the cheapest Tier 3 model for that task. The 60% split is an assumption: interviews showed people already send easy work to cheaper models, but few teams have measured the split.
3. Caching: applied to the model left after steps 1 and 2. Cache writes are assumed once a day (`CACHE_WRITES_PER_MONTH = 30`). If caching would cost more than the plain price, savings are $0.
4. Batch: applied to the share of traffic that can wait 24 hours, using that model’s batch discount.
5. Committed capacity: flat 20% off the remaining cost. This is Meterline’s assumed discount, not a public list price.

Each lever works on the cost left after the previous lever, so savings are never counted twice. Caching is calculated on the final model, so it cannot add savings on a model that has already been replaced. The test `caching saves $0 when the chosen model has no cache pricing` proves that case.

Headline **optimised monthly spend** includes the Meterline discount. **Self-serve savings** (before committed capacity) decide the “already efficient” message, so a 20% committed cut cannot hide a setup that is already cheap.

## How cost and latency stay bounded

- **Input length:** 2,000 characters maximum on intake.
- **LLM output:** `max_tokens` 1000, timeout 15 seconds.
- **Per-IP rate limit:** 5 requests per minute, in memory, with separate keys for intake, lead, and report.
- **Daily cap:** 500 intake calls per day, enforced in Supabase with `bump_usage`. The check fails closed: if the database call errors, intake is refused.
- **Intake model:** `LLM_MODEL` must stay pinned to `claude-haiku-5-5` for the cost estimate below. The route does not enforce a model allowlist, so changing this setting can invalidate the estimate.
- **Worst-case cost per Haiku call:** `(1,200 × $0.10 + 1,000 × $0.50) / 1,000,000 = $0.00062`.
- **Daily maximum:** `500 × $0.00062 = $0.31`, under the $5/day limit.
- **When the cap is hit:** the API returns `daily_cap` (429) and the UI tells the user to fill the manual form.
- **Provider backstop:** a hard spend limit on the Anthropic key must also be configured and verified. The app's call-count limit is not a provider-side dollar cap.
- **Limitation:** the in-memory rate limit resets when a new server instance starts. Production would use Redis or the database.

## What I'd change for 10,000 reports a day

1. Move rate limits to Redis so every Vercel instance shares one counter.
2. Cache public report pages and OG images. Reports are immutable after insert, so they are safe to cache at the edge.
3. Recalculate a report once at write time and store the snapshot plus the pricing-check date. Recalculating on every public view is simpler and harder to fake, but 10,000 views would repeat the same math.
4. Send confirmation email from a queue so a slow Resend call cannot stall the lead request.
5. Add a global LLM budget alert and a second daily cap in the Anthropic console, not only in `daily_usage`.
6. Use connection pooling (Supabase pooler) and keep the service role key only on the server.
