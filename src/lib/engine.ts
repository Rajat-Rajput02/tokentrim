import { monthlyCost, type Workload } from "./cost";
import type { Price } from "./models";

export const COMMITTED_DISCOUNT = 0.2;   // Meterline's flat 20% off list (assumption)
export const ROUTING_EASY_SHARE = 0.6;   // 60% of requests are easy (assumption)
export const CACHE_WRITES_PER_MONTH = 30; // prefix rewritten about once a day (assumption)

export type Usage = Workload & {
  prefixShare: number;  // 0 to 1: share of input tokens that repeat (system prompt)
  batchShare: number;   // 0 to 1: share of requests that can wait 24 hours
  easyShare: number;    // 0 to 1: share of requests a small model can handle
};

export type Lever = "downgrade" | "routing" | "caching" | "batch" | "committed";

export type LeverStep = {
  lever: Lever;
  costBefore: number;
  costAfter: number;
  saving: number;
};

/**
 * Monthly cost on a model with prompt caching.
 * Returns the plain cost if caching would cost more (never invent savings).
 */
export function cachedMonthlyCost(u: Usage, p: Price): number {
  const plain = monthlyCost(u, p);
  if (p.cacheReadPerMillion === null || p.cacheWritePerMillion === null) {
    return plain;
  }


  const totalInputTokens = u.requestsPerMonth * u.inputTokensPerRequest;
  const cachedTokens = totalInputTokens * u.prefixShare;
  const freshTokens = totalInputTokens - cachedTokens;

  const inputCost =
    (freshTokens * p.inputPerMillion + cachedTokens * p.cacheReadPerMillion) / 1_000_000;
  const writeCost =
    (u.inputTokensPerRequest * u.prefixShare * CACHE_WRITES_PER_MONTH * p.cacheWritePerMillion) /
    1_000_000;
  const outputCost =
    (u.requestsPerMonth * u.outputTokensPerRequest * p.outputPerMillion) / 1_000_000;

  return Math.min(plain, inputCost + writeCost + outputCost);
}

/**
 * Runs the levers in a fixed order. Each step works on the cost left after the previous step.
 * `chosen` is the model after downgrade (it can be the current model).
 * `small` is the cheap model that handles easy requests in routing.
 */
export function runLevers(u: Usage, current: Price, chosen: Price, small: Price): LeverStep[] {
  const steps: LeverStep[] = [];
  let remaining = monthlyCost(u, current);

  const record = (lever: Lever, after: number) => {
    const before = remaining;
    remaining = Math.max(0, Math.min(before, after)); // a lever can't add cost
    steps.push({ lever, costBefore: before, costAfter: remaining, saving: before - remaining });
  };

  // 1. Downgrade: move all traffic to the chosen model
  const chosenFull = monthlyCost(u, chosen);

  record("downgrade", chosenFull);

  // 2. Routing: easy requests go to the cheaper of (small, chosen); the rest stay on chosen
  const smallFull = monthlyCost(u, small);
  const easyCost = u.easyShare * Math.min(smallFull, chosenFull);
  const hardCost = (1 - u.easyShare) * chosenFull;
  record("routing", easyCost + hardCost);

  // 3. Caching: use the chosen model's caching factor on what remains
  //    (simplification: assumes caching applies equally to routed traffic)
  const cacheFactor = chosenFull === 0 ? 1 : cachedMonthlyCost(u, chosen) / chosenFull;
  record("caching", remaining * cacheFactor);

  // 4. Batch: discount only the share of traffic that can wait
  record("batch", remaining * (1 - u.batchShare * chosen.batchDiscount));

  // 5. Committed capacity: flat discount on what's left
  record("committed", remaining * (1 - COMMITTED_DISCOUNT));

  return steps;
}