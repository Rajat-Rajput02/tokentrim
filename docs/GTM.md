# Go-to-market

## Target user

The first user is a backend or platform engineer at a Series A or Series B company, roughly 20–150 people, who already has an LLM feature in production and pays the API bill. They are not shopping for a new model for fun. They own a monthly invoice that grew after launch, and nobody on the team has time to re-check whether classification, extraction, or nightly summarisation still needs a frontier model.

A founder at a seed-stage startup can use the same tool, but the paid Meterline conversation is aimed at teams whose savings can clear $1,000 a month.

## The moment they need this

The trigger is a bill, not a blog post. Finance asks why the OpenAI or Anthropic line doubled. A provider changes cache or batch pricing. Or a new engineer notices that a support bot and a nightly tagger share one expensive model. They search for things like “cheaper alternative to GPT for classification,” “OpenAI batch API savings,” or “prompt caching cost calculator.” TokenTrim should be the page that answers with their own volumes, not a generic price table.

## Where they spend time online

These are places I would actually post or reply, not a generic “AI Twitter” list:

- Hacker News, especially threads about API bills and model choice
- r/LocalLLaMA and r/MachineLearning for engineers comparing hosted models
- The Latent Space newsletter and Discord, where practitioners discuss production LLM stacks
- Provider Discords and forums: OpenAI developer community, Anthropic Discord, Gemini developer forum
- X lists of infra and platform engineers who post about evals and cost
- Indie Hackers and the Cursor / coding-agent Discords, because several early conversations came from people already paying for coding tools

## First 100 users in 30 days, no paid budget

Week 1: Publish the three interview findings (quality lock for code, proof over charts, routing easy work) with a live TokenTrim link. Reply to 20 public threads where someone asks about LLM cost. Target 25 completed reports.

Week 2: Post a short teardown of one public workload, for example “40k support chats + 200k nightly tags,” and show the lever chart. Ask two of the interviewees to try the tool and share the public report URL. Target 50 total reports.

Week 3: Write a Hacker News “Show HN” post with the calculator, the pricing sources, and the honest “already efficient” path. Target 80 total reports.

Week 4: Email or DM the people who saved a report and had savings over $1,000, offering a 15-minute walkthrough. Target 100 reports and the first booked calls.

No paid ads. The shareable report URL is the loop: one engineer sends a screenshot to a teammate, and the teammate runs their own workload.

## One distribution channel only Meterline could use

Meterline already sells committed-use capacity and runs a routing gateway. It can offer existing gateway customers a free “re-price my last 30 days” check: the customer uploads or pastes volumes, TokenTrim produces the public report, and Meterline sales only follows up when savings clear the $1,000 threshold. A generic cost blog cannot attach that offer to live routed traffic.

## What good week-1 numbers look like

- 400 unique visitors, because a few niche posts plus replies can do that without ads
- 80 completed reports (20% of visitors), because the form is usable without login
- 16 saved emails (20% of reports), because email is asked only after the result
- 2 booked calls, because only high-savings reports get the Meterline prompt

If week 1 produces reports but almost no shares, the public page and OG image are the first thing to fix. If visitors bounce on token counts, the plain-English intake is the first thing to fix.
