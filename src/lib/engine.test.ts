import { describe, it, expect } from "vitest";
import { runLevers, cachedMonthlyCost, COMMITTED_DISCOUNT, type Usage } from "./engine";
import type { Price } from "./models";

const usage: Usage = {
  requestsPerMonth: 1000,
  inputTokensPerRequest: 1000,
  outputTokensPerRequest: 500,
  prefixShare: 0,
  batchShare: 0,
  easyShare: 0,
};

const noCache: Price = {
  inputPerMillion: 2,
  outputPerMillion: 8,
  cacheReadPerMillion: null,
  cacheWritePerMillion: null,
  batchDiscount: 0,
};

const withCache: Price = {
  inputPerMillion: 2,
  outputPerMillion: 8,
  cacheReadPerMillion: 0.2,
  cacheWritePerMillion: 2.5,
  batchDiscount: 0.5,
};

describe("cost levers", () => {
  it("caching saves money when the model supports cheap cache reads", () => {
    const u = { ...usage, prefixShare: 0.5 };
    const cached = cachedMonthlyCost(u, withCache);
    const plain = cachedMonthlyCost(u, { ...withCache, cacheReadPerMillion: null, cacheWritePerMillion: null });
    expect(cached).toBeLessThan(plain);
  });

  it("caching saves $0 when the chosen model has no cache pricing (no double-counting)", () => {
    // Current model has caching, but the downgrade moved traffic to a model without it
    const u = { ...usage, prefixShare: 0.5 };
    const steps = runLevers(u, withCache, noCache, noCache);
    const caching = steps.find((s) => s.lever === "caching");
    expect(caching?.saving).toBe(0);
  });

  it("total savings equal the starting cost minus the final cost, and never exceed it", () => {
    const u: Usage = { ...usage, prefixShare: 0.4, batchShare: 0.3, easyShare: ROUTING_SHARE_FOR_TEST };
    const steps = runLevers(u, withCache, noCache, noCache);
    const start = steps[0].costBefore;
    const end = steps[steps.length - 1].costAfter;
    const sumOfSavings = steps.reduce((total, s) => total + s.saving, 0);

    expect(sumOfSavings).toBeCloseTo(start - end);
    expect(sumOfSavings).toBeLessThanOrEqual(start);
  });

  it("routing saves $0 when the small model costs more than the chosen model", () => {
    const expensiveSmall: Price = { ...noCache, inputPerMillion: 50, outputPerMillion: 200 };
    const u = { ...usage, easyShare: 0.6 };
    const steps = runLevers(u, noCache, noCache, expensiveSmall);
    const routing = steps.find((s) => s.lever === "routing");
    expect(routing?.saving).toBeCloseTo(0);
  });

  it("committed capacity takes exactly 20% off what remains", () => {
    const steps = runLevers(usage, noCache, noCache, noCache);
    const committed = steps.find((s) => s.lever === "committed");
    expect(committed?.costAfter).toBeCloseTo(committed!.costBefore * (1 - COMMITTED_DISCOUNT));
  });
});

const ROUTING_SHARE_FOR_TEST = 0.6;