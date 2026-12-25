# Model Quality Tiers

## Quality Requirement Mapping Rules

When a user selects a quality requirement for a workload line, the cost engine filters eligible models using the maximum tier allowed for that task type:

| User Quality Requirement | Allowed Tiers | Meaning |
|---|---|---|
| `must stay frontier` | Tier 1 only | Only top-scoring frontier models for that specific task type are eligible. |
| `good enough is fine` | Tier 1 or Tier 2 | Strong mid-tier models (and frontier models if cheaper) are eligible. |
| `cheapest that works` | Tier 1, Tier 2, or Tier 3 | All models, including small fast models suited for well-defined tasks, are eligible. |

The engine then picks the **cheapest qualifying model by list price** for that line’s token mix. It never recommends a model that costs more than the current one.

---

## Tier Definitions

- **Tier 1 (Frontier):** Top-scoring models for that task, suited for complex reasoning, multi-step orchestration, high-stakes code, and nuanced open-ended work.
- **Tier 2 (Strong Mid):** Strong capability at a fraction of frontier cost; handles everyday production chat, summarization, RAG, and moderately complex tasks reliably.
- **Tier 3 (Small):** Fast, low-cost models designed for simple, well-defined tasks like short-label classification, schema extraction, and straightforward compaction.

Tiers are **per task type**. A model can be Tier 1 for chat and Tier 2 for agentic work. In this catalog, most models keep the same tier across tasks because public task-specific scores are incomplete. Where that happened, it is listed under Judgment calls.

---

## Classification / Extraction

| Model | Tier | Source | Notes |
|---|---|---|---|
| GPT-6.3 Astra | 1 | https://artificialanalysis.ai/models | Flagship OpenAI model; used as the frontier classification/extraction option. |
| Claude Fable 5.2 | 1 | https://platform.claude.com/docs/en/models/overview | Anthropic flagship for demanding reasoning and structured work. |
| Gemini 4 Carbon | 1 | https://aistudio.google.com/docs/models/gemini-4-carbon | Google’s most capable reasoning model, including high factual accuracy. |
| GPT-6.2 Sol | 2 | https://developers.openai.com/api/docs/pricing | Mid-tier OpenAI model at 1/4 of Astra’s list price. |
| Claude Sonnet 5.6 | 2 | https://platform.claude.com/docs/en/models/overview | Anthropic’s current mid-tier “speed and intelligence” model. |
| Gemini 3.8 Flash | 2 | https://aistudio.google.com/docs/models/gemini-3.8-flash | Flash-class model positioned for complex enterprise workflows at lower cost. |
| Mistral Large 4 | 2 | https://docs.mistral.ai/models/mistral-large-4-0 | Mistral flagship, priced well below US frontier models; treated as strong mid vs GPT/Claude/Gemini flagships. |
| DeepSeek V4 Pro | 2 | https://api-docs.deepseek.com/quick_start/pricing/ | DeepSeek flagship; strong structured parsing at a low list price. |
| Qwen4-Max | 2 | https://www.together.ai/blog/qwen4-max | Together-hosted open-weight flagship. |
| GPT-6 Luna | 3 | https://developers.openai.com/api/docs/pricing | Small OpenAI model for high-volume tagging. |
| Claude Haiku 5.5 | 3 | https://platform.claude.com/docs/en/models/haiku-5-5/overview | Anthropic positions Haiku 5.5 for classification, extraction, and routing. |
| Gemini 3.1 Flash-Lite | 3 | https://aistudio.google.com/docs/pricing | Cost-efficient Gemini model for simple data processing. |
| Mistral 5 Flash | 3 | https://docs.mistral.ai/inference/pricing | Fast mid-small Mistral tier for routine extraction. |
| Ministral 3 3B | 3 | https://docs.mistral.ai/inference/pricing | Compact 3B model for simple classification. |
| DeepSeek Flash | 3 | https://api-docs.deepseek.com/quick_start/pricing/ | Low-cost DeepSeek tier for high-volume tagging. |
| Qwen3.7-Plus | 3 | https://docs.together.ai/docs/serverless/models | Mid-small open-weight model for JSON/label extraction. |
| Qwen3.5-9B | 3 | https://docs.together.ai/docs/serverless/models | Compact 9B model for basic classification. |

---

## Summarisation

| Model | Tier | Source | Notes |
|---|---|---|---|
| GPT-6.3 Astra | 1 | https://developers.openai.com/api/docs/models/gpt-6.3-astra | Flagship with a 1.05M context window. |
| Claude Fable 5.2 | 1 | https://platform.claude.com/docs/en/models/overview | Flagship with 1M context, suited to long-document synthesis. |
| Gemini 4 Carbon | 1 | https://aistudio.google.com/docs/models/gemini-4-carbon | 1M-token decode, built for long generation. |
| GPT-6.2 Sol | 2 | https://developers.openai.com/api/docs/pricing | Mid-tier long-context synthesis. |
| Claude Sonnet 5.6 | 2 | https://platform.claude.com/docs/en/models/overview | 1M context at mid-tier price. |
| Gemini 3.8 Flash | 2 | https://aistudio.google.com/docs/models/gemini-3.8-flash | Long-context Flash model for enterprise summarisation. |
| Mistral Large 4 | 2 | https://docs.mistral.ai/models/mistral-large-4-0 | 1M context flagship at a lower list price than US frontier models. |
| DeepSeek V4 Pro | 2 | https://api-docs.deepseek.com/quick_start/pricing/ | 1M context, low off-peak price. |
| Qwen4-Max | 2 | https://www.together.ai/blog/qwen4-max | 1M context open-weight flagship. |
| GPT-6 Luna | 3 | https://developers.openai.com/api/docs/pricing | Small model for short summaries. |
| Claude Haiku 5.5 | 3 | https://platform.claude.com/docs/en/models/haiku-5-5/overview | Compact model for high-volume summarisation. |
| Gemini 3.1 Flash-Lite | 3 | https://aistudio.google.com/docs/pricing | Cost-efficient short-digest model. |
| Mistral 5 Flash | 3 | https://docs.mistral.ai/inference/pricing | Fast, low-cost summarisation. |
| Ministral 3 3B | 3 | https://docs.mistral.ai/inference/pricing | Short-input bullet summaries only. |
| DeepSeek Flash | 3 | https://api-docs.deepseek.com/quick_start/pricing/ | Budget summarisation tier. |
| Qwen3.7-Plus | 3 | https://docs.together.ai/docs/serverless/models | Standard article/chat summarisation. |
| Qwen3.5-9B | 3 | https://docs.together.ai/docs/serverless/models | Short, straightforward condensation. |

---

## Chat

| Model | Tier | Source | Notes |
|---|---|---|---|
| GPT-6.3 Astra | 1 | https://developers.openai.com/api/docs/models/gpt-6.3-astra | OpenAI flagship for hardest projects. |
| Claude Fable 5.2 | 1 | https://platform.claude.com/docs/en/models/overview | Anthropic flagship for demanding knowledge work. |
| Gemini 4 Carbon | 1 | https://aistudio.google.com/docs/models/gemini-4-carbon | Google flagship reasoning model. |
| GPT-6.2 Sol | 2 | https://developers.openai.com/api/docs/pricing | Mid-tier conversational model. |
| Claude Sonnet 5.6 | 2 | https://platform.claude.com/docs/en/models/overview | Current Anthropic mid-tier chat model. |
| Gemini 3.8 Flash | 2 | https://aistudio.google.com/docs/models/gemini-3.8-flash | Fast Flash model for production chat. |
| Mistral Large 4 | 2 | https://docs.mistral.ai/models/mistral-large-4-0 | Capable chat model at a low list price. |
| DeepSeek V4 Pro | 2 | https://api-docs.deepseek.com/quick_start/pricing/ | General-purpose assistant at off-peak $0.66/$1.98. |
| Qwen4-Max | 2 | https://www.together.ai/blog/qwen4-max | Open-weight conversational flagship. |
| GPT-6 Luna | 3 | https://developers.openai.com/api/docs/pricing | Small model for simple FAQ/support bots. |
| Claude Haiku 5.5 | 3 | https://platform.claude.com/docs/en/models/haiku-5-5/overview | Fast compact Claude for support chat. |
| Gemini 3.1 Flash-Lite | 3 | https://aistudio.google.com/docs/pricing | High-volume basic chat. |
| Mistral 5 Flash | 3 | https://docs.mistral.ai/inference/pricing | Low-latency straightforward chat. |
| Ministral 3 3B | 3 | https://docs.mistral.ai/inference/pricing | Narrow-domain or scripted chat. |
| DeepSeek Flash | 3 | https://api-docs.deepseek.com/quick_start/pricing/ | High-volume consumer chat. |
| Qwen3.7-Plus | 3 | https://docs.together.ai/docs/serverless/models | Standard support chat. |
| Qwen3.5-9B | 3 | https://docs.together.ai/docs/serverless/models | Lightweight low-stakes chat. |

---

## Code Generation

| Model | Tier | Source | Notes |
|---|---|---|---|
| GPT-6.3 Astra | 1 | https://developers.openai.com/api/docs/models/gpt-6.3-astra | OpenAI flagship for hardest coding projects. |
| Claude Fable 5.2 | 1 | https://platform.claude.com/docs/en/models/overview | Anthropic flagship for long-horizon agentic coding. |
| Gemini 4 Carbon | 1 | https://aistudio.google.com/docs/models/gemini-4-carbon | Built for complex software engineering. |
| GPT-6.2 Sol | 2 | https://developers.openai.com/api/docs/pricing | Mid-tier coding model. |
| Claude Sonnet 5.6 | 2 | https://platform.claude.com/docs/en/models/overview | Current Anthropic mid-tier; Anthropic also recommends starting many workloads on Opus 5.6, which is not in this three-model slice. |
| Gemini 3.8 Flash | 2 | https://aistudio.google.com/docs/models/gemini-3.8-flash | Positioned for long-horizon software engineering. |
| Mistral Large 4 | 2 | https://docs.mistral.ai/models/mistral-large-4-0 | Mistral’s most capable agentic coding model. |
| DeepSeek V4 Pro | 2 | https://api-docs.deepseek.com/news/news260813.md | V4 Pro GA notes agent upgrades. |
| Qwen4-Max | 2 | https://www.together.ai/blog/qwen4-max | Repo-scale coding demo on Together. |
| GPT-6 Luna | 3 | https://developers.openai.com/api/docs/pricing | Small model; weak for non-trivial code. |
| Claude Haiku 5.5 | 3 | https://platform.claude.com/docs/en/models/haiku-5-5/overview | Compact model; not the coding flagship. |
| Gemini 3.1 Flash-Lite | 3 | https://aistudio.google.com/docs/pricing | Simple code transforms only. |
| Mistral 5 Flash | 3 | https://docs.mistral.ai/inference/pricing | Fast, lower-cost coding help. |
| Ministral 3 3B | 3 | https://docs.mistral.ai/inference/pricing | Tiny model; only trivial snippets. |
| DeepSeek Flash | 3 | https://api-docs.deepseek.com/quick_start/pricing/ | Fast, cheaper coding tier. |
| Qwen3.7-Plus | 3 | https://docs.together.ai/docs/serverless/models | Mid-small open-weight coding. |
| Qwen3.5-9B | 3 | https://docs.together.ai/docs/serverless/models | Compact model for simple code tasks. |

---

## RAG / Q&A

| Model | Tier | Source | Notes |
|---|---|---|---|
| GPT-6.3 Astra | 1 | https://developers.openai.com/api/docs/models/gpt-6.3-astra | Flagship long-context Q&A. |
| Claude Fable 5.2 | 1 | https://platform.claude.com/docs/en/models/overview | Flagship with 1M context. |
| Gemini 4 Carbon | 1 | https://aistudio.google.com/docs/models/gemini-4-carbon | High factual accuracy, 1M context. |
| GPT-6.2 Sol | 2 | https://developers.openai.com/api/docs/pricing | Mid-tier RAG. |
| Claude Sonnet 5.6 | 2 | https://platform.claude.com/docs/en/models/overview | Mid-tier 1M context. |
| Gemini 3.8 Flash | 2 | https://aistudio.google.com/docs/models/gemini-3.8-flash | Flash RAG at lower cost. |
| Mistral Large 4 | 2 | https://docs.mistral.ai/models/mistral-large-4-0 | 1M context RAG. |
| DeepSeek V4 Pro | 2 | https://api-docs.deepseek.com/quick_start/pricing/ | 1M context, low price. |
| Qwen4-Max | 2 | https://www.together.ai/blog/qwen4-max | 1M context open-weight RAG. |
| GPT-6 Luna | 3 | https://developers.openai.com/api/docs/pricing | Short-context FAQ over retrieved snippets. |
| Claude Haiku 5.5 | 3 | https://platform.claude.com/docs/en/models/haiku-5-5/overview | Compact RAG for simple lookups. |
| Gemini 3.1 Flash-Lite | 3 | https://aistudio.google.com/docs/pricing | High-volume simple Q&A. |
| Mistral 5 Flash | 3 | https://docs.mistral.ai/inference/pricing | Fast retrieval answers. |
| Ministral 3 3B | 3 | https://docs.mistral.ai/inference/pricing | Only short retrieved passages. |
| DeepSeek Flash | 3 | https://api-docs.deepseek.com/quick_start/pricing/ | Budget RAG. |
| Qwen3.7-Plus | 3 | https://docs.together.ai/docs/serverless/models | Standard retrieved Q&A. |
| Qwen3.5-9B | 3 | https://docs.together.ai/docs/serverless/models | Simple lookup answers. |

---

## Agentic / multi-step

| Model | Tier | Source | Notes |
|---|---|---|---|
| GPT-6.3 Astra | 1 | https://developers.openai.com/api/docs/models/gpt-6.3-astra | Flagship for hardest multi-step projects. |
| Claude Fable 5.2 | 1 | https://platform.claude.com/docs/en/models/overview | Positioned for long-horizon agentic work. |
| Gemini 4 Carbon | 1 | https://aistudio.google.com/docs/models/gemini-4-carbon | Autonomous multi-step agents. |
| GPT-6.2 Sol | 2 | https://developers.openai.com/api/docs/pricing | Mid-tier agents with supervision. |
| Claude Sonnet 5.6 | 2 | https://platform.claude.com/docs/en/models/overview | Mid-tier agent loops. |
| Gemini 3.8 Flash | 2 | https://aistudio.google.com/docs/models/gemini-3.8-flash | Flash model for autonomous agents. |
| Mistral Large 4 | 2 | https://docs.mistral.ai/models/mistral-large-4-0 | Agentic coding and tool use. |
| DeepSeek V4 Pro | 2 | https://api-docs.deepseek.com/news/news260813.md | Agent upgrades in the V4 Pro release notes. |
| Qwen4-Max | 2 | https://www.together.ai/blog/qwen4-max | Long-context agentic coding. |
| GPT-6 Luna | 3 | https://developers.openai.com/api/docs/pricing | Only tightly scoped tool loops. |
| Claude Haiku 5.5 | 3 | https://platform.claude.com/docs/en/models/haiku-5-5/overview | Sub-agent / routing tasks, not the planner. |
| Gemini 3.1 Flash-Lite | 3 | https://aistudio.google.com/docs/pricing | High-volume simple agent steps. |
| Mistral 5 Flash | 3 | https://docs.mistral.ai/inference/pricing | Cheap worker steps. |
| Ministral 3 3B | 3 | https://docs.mistral.ai/inference/pricing | Not suitable as the planner. |
| DeepSeek Flash | 3 | https://api-docs.deepseek.com/quick_start/pricing/ | Cheap worker model. |
| Qwen3.7-Plus | 3 | https://docs.together.ai/docs/serverless/models | Simple tool steps. |
| Qwen3.5-9B | 3 | https://docs.together.ai/docs/serverless/models | Only narrow, well-specified steps. |

---

## Judgment calls

- **Provider docs vs independent leaderboards.** Several placements use the provider’s own model card (flagship / mid / small). That is weaker evidence than a task-specific public benchmark. I used it when a current independent score for that exact model and task was missing.
- **Mistral Large 4, DeepSeek V4 Pro, and Qwen4-Max as Tier 2, not Tier 1.** Their list prices are far below GPT-6.3 Astra, Claude Fable 5.2, and Gemini 4 Carbon. I treated US/Google flagships as the frontier bar for “must stay frontier,” and placed these cheaper flagships in Tier 2 so “good enough” users can still reach them. A team that considers Mistral Large 4 frontier-quality for their task should set the requirement to “good enough” or pick that model as current and keep it.
- **Same tier across tasks.** I did not find a complete public matrix of every catalog model on classification vs RAG vs agentic work. Most models therefore keep one tier across tasks. Haiku 5.5 is the exception in spirit: Anthropic documents it for classification, extraction, and routing, which is why it is Tier 3 even though it can chat.
- **DeepSeek has two current API models, not three.** The official pricing page lists `deepseek-v4-pro` and `deepseek-flash`. I did not invent a third SKU.
- **Anthropic mid-tier is Sonnet 5.6 as of 2026-12-22.** Sonnet 5.5 is still listed, but the models overview presents Sonnet 5.6 as the current mid-tier model.
- **Code and agentic Tier 3 models.** Small models can emit code or call a tool, but they fail more often on multi-step work. If the user selects “must stay frontier,” those models are excluded.
