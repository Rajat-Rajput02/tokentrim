# TokenTrim

TokenTrim is a free LLM cost optimizer for backend and platform engineers, and for founders, who suspect they are overpaying for API calls. A visitor describes a workload in plain English or fills a form, then sees current spend, cheaper models that meet the quality bar, and savings from caching, batch pricing, routing, and Meterline committed capacity.

## Screenshots

![Workload form](docs/screenshots/01-form.png)
![Results report](docs/screenshots/02-results.png)

Add a third screenshot of a public `/r/[id]` page after Supabase is configured and the site is deployed.

## Demo video

Add the Loom or YouTube link here after recording a 60–90 second walkthrough.

## Live site

Add the Vercel URL here after deploy. Localhost does not count.

## Quick start

### Install

```bash
npm install
```

### Run locally

```bash
cp .env.example .env.local
# fill in the values
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Before leads, reports, or intake will work, run `supabase.sql` in the Supabase SQL editor.

### Test

```bash
npm test
npm run lint
npm run typecheck
```

### Deploy

Push to `main` on GitHub, import the repo in Vercel, add the environment variables, and deploy. Set the Vercel root to this repository.

### Environment variables

| Name | What it's for |
|---|---|
| `SUPABASE_URL` | Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Active server-only Supabase secret/service-role key from the same project as `SUPABASE_URL`; used for leads, reports, and the daily AI cap |
| `ANTHROPIC_API_KEY` | Plain-English intake. The manual form works without it |
| `LLM_MODEL` | Small intake model, for example `claude-haiku-5-5` |
| `RESEND_API_KEY` | Confirmation email with the report link |
| `EMAIL_FROM` | Sender address |
| `NEXT_PUBLIC_SITE_URL` | Public site URL used in emails and previews |

## Decisions

1. **Keep cost math deterministic.** The LLM only turns prose into form fields. Prices, tiers, and savings are TypeScript, so a bad model reply cannot invent a discount.
2. **Recalculate public reports from stored inputs.** The browser sends workload lines, not savings. `/r/[id]` reruns the engine, so a visitor cannot publish a fake number.
3. **Apply levers in a fixed order.** Downgrade, routing, caching, batch, then committed capacity. Each step uses the cost left after the previous one, which is how caching on a replaced model saves $0.
4. **Ask for email only after results.** The brief requires that, and interview 2 showed that a small-bill user will not trust a tool that asks for contact details first.
5. **Use an in-memory rate limit plus a database daily cap.** Memory is simple and good enough for a take-home. It resets on a new server instance, so production would move the per-IP limit to Redis. The daily cap fails closed if Supabase is unreachable.

## Lighthouse (mobile)

Run this on the deployed URL and paste the scores here. Targets: Performance ≥ 85, Accessibility ≥ 90, Best Practices ≥ 90.


### Email Configuration Note
This project uses Resend's sandbox sender (`EMAIL_FROM=onboarding@resend.dev`) for testing without a custom domain. In sandbox mode, Resend restricts delivery to the verified Resend account owner's email address. To test email delivery locally, replace `RESEND_API_KEY` with your own free key from resend.com and send to your Resend signup email.
