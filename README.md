# TokenTrim

TokenTrim is a free LLM cost optimizer for backend and platform engineers who suspect their production API workloads are more expensive than they need to be. It turns a plain-English or manually entered workload into a deterministic comparison of model downgrade, prompt caching, batch pricing, routing, and Meterline committed capacity.

## Screenshots

![TokenTrim workload form](screenshots/01-form.png)
![TokenTrim results report](screenshots/02-results.png)
![TokenTrim public savings report](screenshots/03-public-report.png)

The public report screenshot uses an illustrative workload and contains no personal details.

## Demo video

A 60-90 second demo video has not been recorded yet. Add its public Loom or YouTube URL here before submitting.

## Live deployment

[https://tokentrim-128m.vercel.app](https://tokentrim-128m.vercel.app)

## Quick start

### Install and run locally

```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Add values for the services you want to use to `.env.local`. Run `supabase.sql` in the Supabase SQL editor before testing intake, saved reports, or lead capture. Manual workload entry and cost calculations do not need an LLM key.

### Validate

```powershell
npm test
npm run lint
npx next typegen
npm run typecheck
npm run build
```

### Deploy

The app is deployed at [tokentrim-128m.vercel.app](https://tokentrim-128m.vercel.app). To deploy your own copy, import the repository into Vercel, set the project root to this app repository, configure the environment variables, and deploy from `main`.

### Environment variables

| Variable | Purpose |
| --- | --- |
| `SUPABASE_URL` | Supabase project URL; required for intake quota, reports, and leads |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only Supabase key for the same project; never expose it in the client |
| `ANTHROPIC_API_KEY` | Optional server-side key for plain-English intake |
| `LLM_MODEL` | Intake model ID; keep this on the documented low-cost model, `claude-haiku-5-5` |
| `RESEND_API_KEY` | Optional Resend key for transactional email |
| `EMAIL_FROM` | Verified Resend sender address; sandbox sender has delivery restrictions |
| `NEXT_PUBLIC_SITE_URL` | Public origin used in report emails and social previews |

## Decisions

1. **Keep cost math deterministic.** The LLM only extracts candidate form fields. Prices, tier selection, and savings are calculated in TypeScript so an LLM response cannot invent savings.
2. **Recalculate public reports from stored inputs.** The report API stores validated workload lines, not browser-supplied totals. Public pages run the cost engine again and do not expose email or company details.
3. **Apply savings levers in a fixed order.** Downgrade, routing, caching, batch, then committed capacity. Each lever uses the remaining cost, avoiding double-counting savings on traffic or models already changed.
4. **Ask for email after the result.** Visitors can use the calculator without an account. The email form appears on the follow-up share page, after the report has been calculated.
5. **Use an in-memory per-IP limiter and a database daily cap.** The intake endpoint limits request length and rate, and Supabase caps calls at 500 per UTC day. The documented $0.31 estimate assumes the configured Haiku model; a provider-side spend limit still needs to be configured and verified before accepting public traffic. In-memory limits do not coordinate across serverless instances.

## Lighthouse (mobile)

Not measured yet. The assignment targets are Performance >= 85, Accessibility >= 90, and Best Practices >= 90. Record the Lighthouse scores from the deployed URL before submission.

## Email testing note

`onboarding@resend.dev` is a sandbox sender. Resend restricts sandbox delivery to the verified account owner's address. Use a verified sender domain for normal delivery.
