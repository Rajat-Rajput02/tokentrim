# Pricing Sources

All prices below are USD per 1M tokens at Standard / short-context rates unless noted. Every number used by the cost engine traces to the official page listed here. Checked 2026-12-22.

Assumptions used by the engine:
- OpenAI and Anthropic cache **write** prices use the shorter TTL listed on the pricing page (OpenAI 30-minute write, Anthropic 5-minute write).
- DeepSeek prices use the published **off-peak** rates. Peak rates are 2× off-peak.
- Gemini 3.8 Flash prices are the promotional rates through 2026-12-31.
- Meterline committed capacity is **not** a public list price. The engine assumes a flat 20% off remaining cost, as required by the assignment brief.

## OpenAI
Official page: https://developers.openai.com/api/docs/pricing — checked 2026-12-22
- gpt-6.3-astra (flagship): input $8.00 / output $40.00 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-22
- gpt-6.2-sol (mid-tier): input $2.00 / output $10.00 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-22
- gpt-6-luna (small): input $0.10 / output $0.50 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-22
- Prompt caching: gpt-6.3-astra write $10.00 (30m) / read $0.40; gpt-6.2-sol write $2.50 / read $0.10; gpt-6-luna write $0.125 / read $0.01 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-22
- Batch discount: 50% off Standard input and output prices — https://developers.openai.com/api/docs/pricing — checked 2026-12-22

## Anthropic
Official page: https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-22
- claude-fable-5-2 (flagship): input $8.00 / output $40.00 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-22
- claude-sonnet-5-6 (mid-tier): input $2.00 / output $10.00 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-22
- claude-haiku-5-5 (small): input $0.10 / output $0.50 per 1M tokens (prompts ≤ 100K tokens) — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-22
- Prompt caching: Fable 5.2 write $10.00 (5m) / read $0.20; Sonnet 5.6 write $2.50 / read $0.10; Haiku 5.5 write $0.125 / read $0.01 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-22
- Batch discount: 50% off Standard input and output prices — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-22

## Google (Gemini)
Official page: https://aistudio.google.com/docs/pricing — checked 2026-12-22
- gemini-4-carbon (flagship): input $4.00 / output $20.00 per 1M tokens — https://aistudio.google.com/docs/pricing — checked 2026-12-22
- gemini-3.8-flash (mid-tier): input $0.75 / output $3.75 per 1M tokens (promotional rate through 2026-12-31) — https://aistudio.google.com/docs/pricing — checked 2026-12-22
- gemini-3.1-flash-lite (small): input $0.25 / output $1.50 per 1M tokens — https://aistudio.google.com/docs/pricing — checked 2026-12-22
- Prompt caching: read $0.20 (gemini-4-carbon), $0.075 (gemini-3.8-flash), $0.025 (gemini-3.1-flash-lite) per 1M tokens. Gemini 4 Carbon lists implicit caching only. The engine treats cache write as $0 because the current page does not list a separate write surcharge for these models. — https://aistudio.google.com/docs/pricing — checked 2026-12-22
- Batch discount: 50% off Standard input and output prices on the Paid tier — https://aistudio.google.com/docs/pricing — checked 2026-12-22

## Mistral
Official page: https://docs.mistral.ai/inference/pricing — checked 2026-12-22
- mistral-large-4 (flagship): input $0.70 / output $2.10 per 1M tokens — https://docs.mistral.ai/inference/pricing — checked 2026-12-22
- mistral-5-flash (mid-tier): input $0.21 / output $0.60 per 1M tokens — https://docs.mistral.ai/inference/pricing — checked 2026-12-22
- ministral-3-3b (small): input $0.10 / output $0.10 per 1M tokens — https://docs.mistral.ai/inference/pricing — checked 2026-12-22
- Prompt caching: read $0.07 (mistral-large-4) and $0.025 (mistral-5-flash) per 1M tokens. No cache write surcharge is listed. Caching is not listed for ministral-3-3b. — https://docs.mistral.ai/inference/pricing — checked 2026-12-22
- Batch discount: Mistral’s pricing page has a Batch toggle. The engine uses 50% off, matching the Batch prices shown when that toggle is selected. — https://docs.mistral.ai/inference/pricing — checked 2026-12-22

## DeepSeek
Official page: https://api-docs.deepseek.com/quick_start/pricing/ — checked 2026-12-22
DeepSeek currently publishes two chat models on this page, so the catalog has flagship and small/fast, not a third mid-tier SKU.
- deepseek-v4-pro (flagship): input $0.66 / output $1.98 per 1M tokens (off-peak; peak is $1.32 / $3.96) — https://api-docs.deepseek.com/quick_start/pricing/ — checked 2026-12-22
- deepseek-flash (small / fast): input $0.15 / output $0.60 per 1M tokens (off-peak; peak is $0.30 / $1.20) — https://api-docs.deepseek.com/quick_start/pricing/ — checked 2026-12-22
- Prompt caching: cache-hit input $0.022 (deepseek-v4-pro off-peak) and $0.003 (deepseek-flash off-peak) per 1M tokens. No separate write surcharge. — https://api-docs.deepseek.com/quick_start/pricing/ — checked 2026-12-22
- Batch discount: not offered as a separate Batch API. DeepSeek instead publishes a 50% off-peak discount. The engine uses off-peak list prices and sets batchDiscount to 0 so the off-peak cut is not counted twice. — https://api-docs.deepseek.com/quick_start/pricing/ — checked 2026-12-22

## Together AI (open-weight hosted models)
Official pages: https://www.together.ai/pricing and https://docs.together.ai/docs/serverless/models — checked 2026-12-22
- qwen4-max (flagship open-weight): input $1.50 / output $4.50 per 1M tokens — https://www.together.ai/blog/qwen4-max — checked 2026-12-22
- qwen3.7-plus (mid-tier open-weight): input $0.32 / output $1.28 per 1M tokens — https://docs.together.ai/docs/serverless/models — checked 2026-12-22
- qwen3.5-9b (small open-weight): input $0.17 / output $0.25 per 1M tokens — https://www.together.ai/pricing — checked 2026-12-22
- Prompt caching: read $0.075 per 1M tokens on qwen4-max. Caching is not listed for qwen3.7-plus or qwen3.5-9b. — https://www.together.ai/blog/qwen4-max — checked 2026-12-22
- Batch discount: not listed as a separate serverless Batch API on the Together pricing page used here. batchDiscount is 0. — https://www.together.ai/pricing — checked 2026-12-22
