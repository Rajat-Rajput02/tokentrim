# Customer Conversations

Notes from three real conversations with developers and builders who pay for AI coding and development workflows. Quotes are the words recorded from those conversations.

These three people pay for seat-based tools (Cursor, Claude Code, Devin) more than raw API keys. That is a real finding, and it is also a gap versus the brief’s target of people who pay for LLM APIs. See the note at the end.

---

## Interview 1: A.S. (Cursor Premium)

- **Role:** Software Engineer (3-person development team)
- **Company stage:** Early-stage team, 3 developers
- **Monthly LLM spend:** $30/month (Cursor Premium plan)
- **Quotes:**
  - "When I am doing basic reasoning so I use any Grok agent, but for coding related tasks I use Claude Opus 4.8 and GPT-6.3 Astra."
  - "I always wanted to switch to Cursor Plus so it could cost me only $8/monthly, but it ran out of tokens when I used it and also we have a 3-person team. I wanted the work to be good and there's no compromise about that."
  - "We heavily rely on caching because of prompt caching and chat context."
  - "If that is not going to compromise in code quality and error handling, then I'll trust that with open arms."
- **Most surprising:** Even on a fixed-seat tool rather than raw API keys, this developer already splits work by difficulty. Basic reasoning can go to a cheaper agent. Coding stays on a frontier model. They also understood that prompt caching is what keeps multi-turn context affordable.
- **What it changed:** TokenTrim keeps a per-line quality requirement. A `code` line marked “must stay frontier” stays on Tier 1 models. Every recommendation shows the quality trade-off, because this person would not switch if error handling got worse.

---

## Interview 2: R.M. (Claude Code)

- **Role:** Freelance Web Developer
- **Company stage:** Independent freelancer, 1 person
- **Monthly LLM spend:** $20/month (Claude Pro / Claude Code)
- **Quotes:**
  - "Building websites for customers and local vendors."
  - "I use Claude Fable 5.2 and Claude Sonnet 5.5, haven't tried cheaper alternatives yet."
  - "No [I don't use caching or batch], because the work isn't that much, just normal website building."
  - "After the first try I'll definitely trust that tool."
- **Most surprising:** A solo builder with a small monthly bill still defaults to a flagship model for routine client websites. The bill feels too small to optimize, and a live trial would earn trust faster than a pricing chart.
- **What it changed:** TokenTrim asks for email only after results, and it shows an honest low-savings message when the setup is already cheap. Inventing a migration plan for a $20 bill would lose this user.

---

## Interview 3: K.V. (Devin AI)

- **Role:** Software Developer Intern
- **Company stage:** Small web and gaming development team
- **Monthly LLM spend:** $80/month (Devin Teams plan)
- **Quotes:**
  - "Scraping websites and building gaming websites."
  - "For scraping tasks we use models according to the site because we also wanted to save tokens, so we sometimes use free SWE models, and for a big site scraping we use Claude or SWE's paid models because for game integration and error resolving we have to save Devin's best models."
  - "Yes, sometimes when we have more projects and we have to scrape big sites, Devin's limit gets exceeded a few times."
  - "Why not [use a cost optimizer], but I need proof."
- **Most surprising:** Even an intern already rations expensive models: cheaper or free models for simpler scraping, frontier models for game logic and debugging. They still hit caps when work spikes, and they want proof before trusting a recommendation.
- **What it changed:** The routing lever exists because people already split easy and hard requests by hand. Recommendations have to point at public pricing and tier sources, because “trust me” is not enough.

---

## Gap to close before submission

The brief asks for three conversations with people who pay for **LLM APIs**. These notes are real, but the spend is mostly seat plans. If you can still do one or more 10–15 minute calls with a founder or engineer who pays an OpenAI, Anthropic, Gemini, or similar API invoice, replace or add those notes here. Do not invent quotes.
