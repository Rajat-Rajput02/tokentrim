# Project status

This is an extra project note, not an assignment deliverable. The assignment repository is `tokentrim/`, a Next.js and TypeScript app named TokenTrim.

## What works

- Manual multi-line workload entry, validation, and browser persistence.
- Optional plain-English intake through a server route, with Zod validation, inferred-field review, and manual-form fallback.
- Deterministic cost estimates for model downgrade, routing, prompt caching, batch pricing, and the assumed 20% Meterline committed discount.
- Results with headline spend and savings, per-line recommendations, model comparisons, and a lever breakdown.
- Supabase-backed public report URLs, recalculated from stored inputs, with an Open Graph image. A deployed public report page was opened and checked for private contact fields.
- Supabase lead storage and a Resend integration are implemented; successful end-to-end lead email delivery has not been verified here. The lead API currently returns success even when email is unconfigured or Resend fails, so the UI can falsely claim an email was sent.

## Verification completed

- `npm test`: 19 tests passed.
- `npm run lint`: passed.
- `npx next typegen` and `npm run typecheck`: passed.
- `npm run build`: passed.
- The latest GitHub Actions run on `main` passed for commit `707047c`.
- Deployment: [https://tokentrim-128m.vercel.app](https://tokentrim-128m.vercel.app).

## Submission gaps to resolve

- README now has three screenshots, including a public report with a representative nonzero workload. The demo-video link and mobile Lighthouse scores are still missing.
- Mobile Lighthouse scores have not been measured.
- Configure and verify a provider-side hard daily spend cap for the Anthropic key. The application cap assumes `claude-haiku-5-5`; the request-count cap alone is not a provider spend limit.
- The three conversation notes record seat-based subscriptions, not verified API invoices or API spend. Confirm they qualify with the interviewees or conduct three replacement conversations; never invent quotes or spending.
- Based on the stated 2026-12-17 release date, Git history shows only four distinct commit dates by the 2026-12-23 deadline. Commits on December 24 and 25 are late; they cannot be represented as on-time work.
- Build-log hours are estimates and need personal confirmation. The exact required Markdown filenames now exist in this repository.
Do not commit `.env.local` or any service keys.
