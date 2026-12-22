import { describe, it, expect } from "vitest";
import { analyzeWorkload, verdictFor, type Line } from "./analyze";
import { MODELS } from "./models";

const baseLine: Line = {
  id: "line-1",
  modelId: MODELS[0]?.id ?? "",
  task: "chat",
  requirement: "good_enough",
  requestsPerMonth: 10000,
  inputTokensPerRequest: 1000,
  outputTokensPerRequest: 300,
  prefixShare: 0.3,
  batchShare: 0.1,
};


describe("analysis", () => {
  it("never recommends a result that costs more than the current spend", () => {
    const out = analyzeWorkload([baseLine]);
    expect(out.optimisedTotal).toBeLessThanOrEqual(out.currentTotal);
    expect(out.monthlySavings).toBeGreaterThanOrEqual(0);
  });

  it("gives the Meterline message above $1,000/month and the efficient message below $50", () => {
    expect(verdictFor(1500)).toBe("meterline");
    expect(verdictFor(20, 20)).toBe("efficient");
    expect(verdictFor(300, 300)).toBe("standard");
    expect(verdictFor(80, 20)).toBe("efficient");
  });
});