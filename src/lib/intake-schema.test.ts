import { describe, it, expect } from "vitest";
import { intakeSchema } from "./intake-schema";
import { parseModelJson } from "./intake-parse";
import { MODELS } from "./models";

const validLine = {
  modelId: MODELS[0]?.id ?? null,
  task: "chat",
  requirement: "good_enough",
  requestsPerMonth: 40000,
  inputTokensPerRequest: 1200,
  outputTokensPerRequest: 300,
  prefixPercent: 50,
  batchPercent: 0,
  inferred: ["batchPercent"],
};

describe("intake validation", () => {
  it("accepts a valid model output, including a null model", () => {
    expect(intakeSchema.safeParse({ lines: [validLine] }).success).toBe(true);
    expect(intakeSchema.safeParse({ lines: [{ ...validLine, modelId: null }] }).success).toBe(true);
  });

  it("rejects output with an unknown model, a bad task, or a negative count", () => {
    expect(intakeSchema.safeParse({ lines: [{ ...validLine, modelId: "made-up/model" }] }).success).toBe(false);
    expect(intakeSchema.safeParse({ lines: [{ ...validLine, task: "poetry" }] }).success).toBe(false);
    expect(intakeSchema.safeParse({ lines: [{ ...validLine, requestsPerMonth: -1 }] }).success).toBe(false);
  });

  it("removes Markdown fences from the model's reply before parsing", () => {
    const raw = '```json\n{"lines":[]}\n```';
    expect(parseModelJson(raw)).toEqual({ lines: [] });
  });

  it("returns null for a reply that is not JSON, which triggers the fallback", () => {
    expect(parseModelJson("Sure! Here is your workload: ...")).toBeNull();
    expect(intakeSchema.safeParse(parseModelJson("Sure!")).success).toBe(false);
  });
});
