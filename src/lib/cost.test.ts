import { describe, it, expect } from "vitest";
import { monthlyCost } from "./cost";

describe("monthlyCost", () => {
  it("calculates cost for a simple workload", () => {
    // 1,000 requests, 1,000 input tokens, 500 output tokens each
    // Input: 1,000,000 tokens × $2 per 1M = $2
    // Output: 500,000 tokens × $8 per 1M = $4
    const cost = monthlyCost(
      { requestsPerMonth: 1000, inputTokensPerRequest: 1000, outputTokensPerRequest: 500 },
      { inputPerMillion: 2, outputPerMillion: 8 },
    );
    expect(cost).toBeCloseTo(6);
  });

  it("returns zero when there are no requests", () => {
    const cost = monthlyCost(
      { requestsPerMonth: 0, inputTokensPerRequest: 1000, outputTokensPerRequest: 500 },
      { inputPerMillion: 2, outputPerMillion: 8 },
    );
    expect(cost).toBe(0);
  });

  it("scales linearly with request volume", () => {
    const price = { inputPerMillion: 2, outputPerMillion: 8 };
    const base = monthlyCost({ requestsPerMonth: 1000, inputTokensPerRequest: 1000, outputTokensPerRequest: 500 }, price);
    const double = monthlyCost({ requestsPerMonth: 2000, inputTokensPerRequest: 1000, outputTokensPerRequest: 500 }, price);
    expect(double).toBeCloseTo(base * 2);
  });
});