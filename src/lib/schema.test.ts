import { describe, it, expect } from "vitest";
import { formSchema } from "./schema";

const validLine = {
  id: "line-1",
  modelId: "openai/example-mini",
  task: "chat" as const,
  requirement: "good_enough" as const,
  requestsPerMonth: 40000,
  inputTokensPerRequest: 1200,
  outputTokensPerRequest: 300,
  prefixPercent: 50,
  batchPercent: 10,
};

describe("form validation", () => {

  it("accepts a valid workload", () => {
    const result = formSchema.safeParse({ lines: [validLine] });
    expect(result.success).toBe(true);
  });

  it("rejects negative request counts and shares above 100%", () => {
    const bad = formSchema.safeParse({
      lines: [{ ...validLine, requestsPerMonth: -5, prefixPercent: 150 }],
    });
    expect(bad.success).toBe(false);
    if (!bad.success) {
      const paths = bad.error.issues.map((i) => i.path.join("."));
      expect(paths).toContain("lines.0.requestsPerMonth");
      expect(paths).toContain("lines.0.prefixPercent");
    }
  });


  it("rejects an empty list of workload lines", () => {
    expect(formSchema.safeParse({ lines: [] }).success).toBe(false);
  });
});