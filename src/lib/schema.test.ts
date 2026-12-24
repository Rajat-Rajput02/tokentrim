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

  it("reports blank numeric fields without exposing NaN validation errors", () => {
    const result = formSchema.safeParse({
      lines: [
        {
          ...validLine,
          requestsPerMonth: Number.NaN,
          inputTokensPerRequest: Number.NaN,
          outputTokensPerRequest: Number.NaN,
          prefixPercent: Number.NaN,
          batchPercent: Number.NaN,
        },
      ],
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.map((issue) => issue.message)).toEqual([
        "Enter a number.",
        "Enter a number.",
        "Enter a number.",
        "Enter a number.",
        "Enter a number.",
      ]);
      expect(result.error.issues.some((issue) => issue.message.includes("NaN"))).toBe(false);
    }
  });

  it("accepts zero requests and zero percentages when token counts are valid", () => {
    const result = formSchema.safeParse({
      lines: [
        {
          ...validLine,
          requestsPerMonth: 0,
          inputTokensPerRequest: 1,
          outputTokensPerRequest: 1,
          prefixPercent: 0,
          batchPercent: 0,
        },
      ],
    });

    expect(result.success).toBe(true);
  });


  it("rejects an empty list of workload lines", () => {
    expect(formSchema.safeParse({ lines: [] }).success).toBe(false);
  });
});