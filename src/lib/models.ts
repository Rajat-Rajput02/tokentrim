import type { ModelPrice } from "./cost";

export type TaskType =
  | "classification"
  | "summarisation"
  | "chat"
  | "code"
  | "rag"
  | "agentic";

// The brief's three quality requirements
export type Requirement =
  | "must_stay_frontier"
  | "good_enough"
  | "cheapest_that_works";

// 1 = frontier, 2 = strong mid-tier, 3 = small/cheap
export type QualityTier = 1 | 2 | 3;

export type Price = ModelPrice & {
  cacheReadPerMillion: number | null;  // null = provider has no caching
  cacheWritePerMillion: number | null;
  batchDiscount: number;               // 0.5 means 50% off; 0 means no batch price
};

export type ModelEntry = Price & {
  id: string;        // e.g. "openai/gpt-4o-mini"
  name: string;
  provider: string;
  tier: Record<TaskType, QualityTier>;
  source: string;    // URL of the benchmark or provider doc behind the tiers
};


// Fill this with your 18 models. Every number must match PRICING_SOURCES.md.
export const MODELS: ModelEntry[] = [
  // Example shape only. Replace with real values from PRICING_SOURCES.md.
  // {
  //   id: "openai/example-mini",
  //   name: "Example Mini",
  //   provider: "OpenAI",
  //   inputPerMillion: 0.0,
  //   outputPerMillion: 0.0,
  //   cacheReadPerMillion: 0.0,
  //   cacheWritePerMillion: null,
  //   batchDiscount: 0.5,
  //   tier: { classification: 2, summarisation: 2, chat: 2, code: 3, rag: 2, agentic: 3 },
  //   source: "https://...",
  // },
  // --- OpenAI (https://openai.com) ---
  {
    id: "openai/gpt-6.3-astra",
    name: "GPT-6.3 Astra",
    provider: "OpenAI",
    inputPerMillion: 8.0,
    outputPerMillion: 40.0,
    cacheReadPerMillion: 0.4,
    cacheWritePerMillion: 10.0,
    batchDiscount: 0.5,
    tier: { classification: 1, summarisation: 1, chat: 1, code: 1, rag: 1, agentic: 1 },
    source: "https://openai.com",
  },
  {
    id: "openai/gpt-6.2-sol",
    name: "GPT-6.2 Sol",
    provider: "OpenAI",
    inputPerMillion: 2.0,
    outputPerMillion: 10.0,
    cacheReadPerMillion: 0.1,
    cacheWritePerMillion: 2.5,
    batchDiscount: 0.5,
    tier: { classification: 2, summarisation: 2, chat: 2, code: 2, rag: 2, agentic: 2 },
    source: "https://openai.com",
  },
  {
    id: "openai/gpt-6-luna",
    name: "GPT-6 Luna",
    provider: "OpenAI",
    inputPerMillion: 0.1,
    outputPerMillion: 0.5,
    cacheReadPerMillion: 0.01,
    cacheWritePerMillion: 0.125,
    batchDiscount: 0.5,
    tier: { classification: 3, summarisation: 3, chat: 3, code: 3, rag: 3, agentic: 3 },
    source: "https://openai.com",
  },

  // --- Anthropic (https://claude.com) ---
  {
    id: "anthropic/claude-fable-5-2",
    name: "Claude Fable 5.2",
    provider: "Anthropic",
    inputPerMillion: 8.0,
    outputPerMillion: 40.0,
    cacheReadPerMillion: 0.2,
    cacheWritePerMillion: 10.0,
    batchDiscount: 0.5,
    tier: { classification: 1, summarisation: 1, chat: 1, code: 1, rag: 1, agentic: 1 },
    source: "https://claude.com",
  },
  {
    id: "anthropic/claude-sonnet-5-5",
    name: "Claude Sonnet 5.5",
    provider: "Anthropic",
    inputPerMillion: 2.0,
    outputPerMillion: 10.0,
    cacheReadPerMillion: 0.1,
    cacheWritePerMillion: 2.5,
    batchDiscount: 0.5,
    tier: { classification: 2, summarisation: 2, chat: 2, code: 2, rag: 2, agentic: 2 },
    source: "https://claude.com",
  },
  {
    id: "anthropic/claude-haiku-5-5",
    name: "Claude Haiku 5.5",
    provider: "Anthropic",
    inputPerMillion: 0.1,
    outputPerMillion: 0.5,
    cacheReadPerMillion: 0.01,
    cacheWritePerMillion: 0.125,
    batchDiscount: 0.5,
    tier: { classification: 3, summarisation: 3, chat: 3, code: 3, rag: 3, agentic: 3 },
    source: "https://claude.com",
  },

  // --- Google (Gemini) (https://ai.google.dev/gemini-api/docs/pricing) ---
  {
    id: "google/gemini-4-carbon",
    name: "Gemini 4 Carbon",
    provider: "Google",
    inputPerMillion: 4.0,
    outputPerMillion: 20.0,
    cacheReadPerMillion: 0.2,
    cacheWritePerMillion: 0,
    batchDiscount: 0.5,
    tier: { classification: 1, summarisation: 1, chat: 1, code: 1, rag: 1, agentic: 1 },
    source: "https://ai.google.dev/gemini-api/docs/pricing",
  },
  {
    id: "google/gemini-3.8-flash",
    name: "Gemini 3.8 Flash",
    provider: "Google",
    inputPerMillion: 0.75,
    outputPerMillion: 3.75,
    cacheReadPerMillion: 0.075,
    cacheWritePerMillion: 0,
    batchDiscount: 0.5,
    tier: { classification: 2, summarisation: 2, chat: 2, code: 2, rag: 2, agentic: 2 },
    source: "https://ai.google.dev/gemini-api/docs/pricing",
  },
  {
    id: "google/gemini-3.1-flash-lite",
    name: "Gemini 3.1 Flash-Lite",
    provider: "Google",
    inputPerMillion: 0.25,
    outputPerMillion: 1.5,
    cacheReadPerMillion: 0.025,
    cacheWritePerMillion: 0,
    batchDiscount: 0.5,
    tier: { classification: 3, summarisation: 3, chat: 3, code: 3, rag: 3, agentic: 3 },
    source: "https://ai.google.dev/gemini-api/docs/pricing",
  },

  // --- Mistral (https://mistral.ai) ---
  {
    id: "mistral/mistral-large-4",
    name: "Mistral Large 4",
    provider: "Mistral",
    inputPerMillion: 0.7,
    outputPerMillion: 2.1,
    cacheReadPerMillion: 0.07,
    cacheWritePerMillion: 0,
    batchDiscount: 0.5,
    tier: { classification: 2, summarisation: 2, chat: 2, code: 2, rag: 2, agentic: 2 },
    source: "https://mistral.ai",
  },
  {
    id: "mistral/mistral-5-flash",
    name: "Mistral 5 Flash",
    provider: "Mistral",
    inputPerMillion: 0.21,
    outputPerMillion: 0.6,
    cacheReadPerMillion: 0.025,
    cacheWritePerMillion: 0,
    batchDiscount: 0.5,
    tier: { classification: 3, summarisation: 3, chat: 3, code: 3, rag: 3, agentic: 3 },
    source: "https://mistral.ai",
  },
  {
    id: "mistral/ministral-3-3b",
    name: "Ministral 3 3B",
    provider: "Mistral",
    inputPerMillion: 0.1,
    outputPerMillion: 0.1,
    cacheReadPerMillion: null,
    cacheWritePerMillion: null,
    batchDiscount: 0.5,
    tier: { classification: 3, summarisation: 3, chat: 3, code: 3, rag: 3, agentic: 3 },
    source: "https://mistral.ai",
  },

  // --- DeepSeek (https://deepseek.com) ---
  {
    id: "deepseek/deepseek-v4-pro",
    name: "DeepSeek V4 Pro",
    provider: "DeepSeek",
    inputPerMillion: 0.66,
    outputPerMillion: 1.98,
    cacheReadPerMillion: 0.022,
    cacheWritePerMillion: 0,
    batchDiscount: 0,
    tier: { classification: 2, summarisation: 2, chat: 2, code: 2, rag: 2, agentic: 2 },
    source: "https://deepseek.com",
  },
  {
    id: "deepseek/deepseek-flash",
    name: "DeepSeek Flash",
    provider: "DeepSeek",
    inputPerMillion: 0.15,
    outputPerMillion: 0.6,
    cacheReadPerMillion: 0.003,
    cacheWritePerMillion: 0,
    batchDiscount: 0,
    tier: { classification: 3, summarisation: 3, chat: 3, code: 3, rag: 3, agentic: 3 },
    source: "https://deepseek.com",
  },
  {
    id: "deepseek/deepseek-v4-flash-base",
    name: "DeepSeek V4 Flash Base",
    provider: "DeepSeek",
    inputPerMillion: 0.14,
    outputPerMillion: 0.28,
    cacheReadPerMillion: null,
    cacheWritePerMillion: null,
    batchDiscount: 0,
    tier: { classification: 3, summarisation: 3, chat: 3, code: 3, rag: 3, agentic: 3 },
    source: "https://deepseek.com",
  },

  // --- Together AI (https://together.ai) ---
  {
    id: "together/qwen4-max",
    name: "Qwen4-Max",
    provider: "Together AI",
    inputPerMillion: 1.5,
    outputPerMillion: 4.5,
    cacheReadPerMillion: 0.075,
    cacheWritePerMillion: 0,
    batchDiscount: 0,
    tier: { classification: 2, summarisation: 2, chat: 2, code: 2, rag: 2, agentic: 2 },
    source: "https://together.ai",
  },
  {
    id: "together/qwen3.7-plus",
    name: "Qwen3.7-Plus",
    provider: "Together AI",
    inputPerMillion: 0.32,
    outputPerMillion: 1.28,
    cacheReadPerMillion: null,
    cacheWritePerMillion: null,
    batchDiscount: 0,
    tier: { classification: 3, summarisation: 3, chat: 3, code: 3, rag: 3, agentic: 3 },
    source: "https://together.ai",
  },
  {
    id: "together/qwen3.5-9b",
    name: "Qwen3.5-9B",
    provider: "Together AI",
    inputPerMillion: 0.17,
    outputPerMillion: 0.25,
    cacheReadPerMillion: null,
    cacheWritePerMillion: null,
    batchDiscount: 0,
    tier: { classification: 3, summarisation: 3, chat: 3, code: 3, rag: 3, agentic: 3 },
    source: "https://together.ai",
  },
];
