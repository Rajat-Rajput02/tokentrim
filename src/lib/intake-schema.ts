import { z } from "zod";
import { MODELS } from "./models";
import { TASKS, REQUIREMENTS } from "./schema";

const modelIds = MODELS.map((m) => m.id) as [string, ...string[]];

// Field names the UI can mark as "inferred"
const FIELDS = [
  "modelId",
  "task",
  "requirement",
  "requestsPerMonth",
  "inputTokensPerRequest",
  "outputTokensPerRequest",
  "prefixPercent",
  "batchPercent",
] as const;

export const intakeLine = z.object({
  modelId: z.enum(modelIds).nullable(),
  task: z.enum(TASKS),
  requirement: z.enum(REQUIREMENTS),
  requestsPerMonth: z.number().int().min(0),
  inputTokensPerRequest: z.number().int().min(1),
  outputTokensPerRequest: z.number().int().min(1),
  prefixPercent: z.number().min(0).max(100),
  batchPercent: z.number().min(0).max(100),
  inferred: z.array(z.enum(FIELDS)),
});

export const intakeSchema = z.object({
  lines: z.array(intakeLine).min(1).max(10),

});

export type IntakeLine = z.infer<typeof intakeLine>;