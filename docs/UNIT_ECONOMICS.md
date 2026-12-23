# Unit economics

## Assumptions

- Average converted customer: **$24,000 ARR**. That is a mid-size committed-capacity contract, not a $200 hobby plan. I used $24,000 because a team saving about $2,000 a month on list price could plausibly commit $2,000 a month.
- Meterline gross margin on that committed spend: **25%**. The brief says TokenTrim should assume a 20% customer discount off list. If Meterline buys capacity cheaper than list, a 20% customer discount can still leave room for margin. 25% is an assumption, not a reported Meterline number.
- Expected customer lifetime: **2 years**. Committed-use deals often renew, but I do not assume a long enterprise lifetime.
- TokenTrim itself is free. Its job is to create qualified conversations, not to charge visitors.

## Customer lifetime value

LTV = annual contract × gross margin × years

`$24,000 × 0.25 × 2 = $12,000`

A converted customer is worth about **$12,000** of gross profit over two years under these assumptions.

## Acquisition cost by channel

Organic channels have a cash cost near zero. The real cost is founder or engineer time. I priced that time at $50/hour so CAC is not fake-zero.

| Channel | Cost to get one lead | Lead → call | Call → paying | CAC |
|---|---|---|---|---|
| Interview-led posts and DMs | $15 (about 18 minutes) | 20% | 25% | $15 / (0.20 × 0.25) = **$300** |
| Show HN / niche communities | $8 | 10% | 20% | $8 / (0.10 × 0.20) = **$400** |
| Shared report URLs | $3 | 8% | 20% | $3 / (0.08 × 0.20) = **$188** |
| Meterline gateway re-price check | $5 | 40% | 30% | $5 / (0.40 × 0.30) = **$42** |

CAC = cost per lead ÷ (lead → call rate × call → paying rate)

The gateway channel is cheapest because the user already buys from Meterline. The public tool has to work without that channel, which is why the share link matters.

## Conversion needed to be profitable

The tool is profitable when LTV > CAC. With LTV = $12,000, every channel above is profitable if the conversion rates hold.

Worked example for Show HN:

- Need CAC < $12,000
- `$8 / (0.10 × call_to_paying) < 12,000`
- `0.10 × call_to_paying > 8 / 12,000`
- `call_to_paying > 0.0067`

So even a **0.7%** call-to-paying rate would cover an $8 lead if 10% of leads book a call. The real risk is not CAC math. The real risk is that reports never become calls. If lead → call falls to 2% and call → paying falls to 10%, Show HN CAC becomes `$8 / (0.02 × 0.10) = $4,000`, still under $12,000, but the funnel is much thinner.

Report → call is the conversion I would watch first. A useful planning target is **5% of saved high-savings reports book a call**, and **20% of those calls become paying customers**.

## What would have to be true for $1M ARR in 18 months

`$1,000,000 / $24,000 ≈ 42` paying customers.

Working backward with the planning rates above:

- 42 customers / 20% call-to-paying = **210 calls**
- 210 calls / 5% report-to-call = **4,200 high-savings reports**
- If 15% of all reports are high-savings, that is **28,000 reports**
- If 20% of visitors complete a report, that is **140,000 visitors** in 18 months, about **7,800 visitors a month**

The least realistic step is 4,200 high-savings reports. Many visitors will be students or $20/month coding-tool users, which is what the first interviews looked like. For $1M ARR, TokenTrim has to reach teams with real API invoices, not only people on seat-based coding plans. That is why the GTM plan aims at platform engineers with production spend, and why Meterline’s own gateway customers are the unfair channel.
