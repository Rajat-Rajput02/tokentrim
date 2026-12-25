# Customer Conversations

Notes from three 10–15 minute conversations, as recorded in the project.

**Assignment fit:** The spending recorded below is for seat-based subscriptions, not confirmed raw LLM API invoices. These notes do not establish that the participants pay for LLM APIs or record their API spend. Before submitting, verify those facts with each participant and update the notes, or replace these with three qualifying conversations. Confirm each quote is accurate; do not invent or reconstruct quotes.

---

## Interview 1: A.S. (Cursor Premium)
- **Role:** Software Engineer (3-person development team)
- **Company stage:** Early-stage team, 3 developers
- **Reported spend:** $30/month (Cursor Premium subscription; API spend not recorded)
- **Quotes:**
  - "When I am doing basic reasoning so I use any Grok agent, but for coding related tasks I use Claude Opus 4.8 and GPT-6.3 Astra."
  - "I always wanted to switch to Cursor Plus so it could cost me only $8/monthly, but it ran out of tokens when I used it and also we have a 3-person team. I wanted the work to be good and there's no compromise about that."
  - "We heavily rely on caching because of prompt caching and chat context."
  - "If that is not going to compromise in code quality and error handling, then I'll trust that with open arms."
- **Most surprising:** Even on a fixed-seat tool rather than raw API keys, this developer instinctively splits workloads by task difficulty—using a cheaper model for basic reasoning while keeping frontier models for coding—and clearly understood how prompt caching keeps multi-turn chat context affordable.
- **What it changed:** Validated per-line quality controls in TokenTrim. High-stakes `code` lines marked `"must stay frontier"` remain locked to Tier 1 models, and every recommendation displays explicit trade-offs around reliability and error handling.

---

## Interview 2: R.M. (Claude Code)
- **Role:** Freelance Web Developer
- **Company stage:** Independent freelancer, 1 person
- **Reported spend:** $20/month (Claude Pro / Claude Code subscription; API spend not recorded)
- **Quotes:**
  - "Building websites for customers and local vendors."
  - "I use Claude Fable 5.2 and Claude Sonnet 5.5, haven't tried cheaper alternatives yet."
  - "No [I don't use caching or batch], because the work isn't that much, just normal website building."
  - "After the first try I'll definitely trust that tool."
- **Most surprising:** Solo builders with moderate monthly spend default straight to flagship models (Claude Fable 5.2) even for routine local business websites because their bill feels small enough that optimizing never feels urgent—and they trust a live hands-on trial far more than abstract pricing charts.
- **What it changed:** Reinforced keeping TokenTrim's plain-English intake friction-free with zero login required before showing results, and adding an honest "already-efficient / low-savings" message when a user's current spend is too small to justify complex migrations.

---

## Interview 3: K.V. (Devin AI)
- **Role:** Software Developer Intern
- **Company stage:** Small web & gaming development team
- **Reported spend:** $80/month (Devin Teams subscription; API spend not recorded)
- **Quotes:**
  - "Scraping websites and building gaming websites."
  - "For scraping tasks we use models according to the site because we also wanted to save tokens, so we sometimes use free SWE models, and for a big site scraping we use Claude or SWE's paid models because for game integration and error resolving we have to save Devin's best models."
  - "Yes, sometimes when we have more projects and we have to scrape big sites, Devin's limit gets exceeded a few times."
  - "Why not [use a cost optimizer], but I need proof."
- **Most surprising:** Even interns manually ration token quotas—saving frontier models for complex game logic and debugging while routing simpler scraping jobs to free or smaller models—yet they hit usage caps during traffic spikes and still demand concrete proof before trusting automated recommendations.
- **What it changed:** Directly shaped TokenTrim's **Smart Routing** lever (splitting easy vs. hard requests across small and frontier models) and confirmed that every recommended model must link to public benchmarks (`MODEL_TIERS.md`) and official pricing (`PRICING_SOURCES.md`) as verifiable proof.
