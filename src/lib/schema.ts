import { z } from "zod";

export const TASKS = [
  "classification",
  "summarisation",
  "chat",
  "code",
  "rag",
  "agentic",
] as const;

export const REQUIREMENTS = [
  "must_stay_frontier",
  "good_enough",
  "cheapest_that_works",
] as const;


// Shares are typed as percentages (0–100) because that's what users see.
// analyze.ts converts them to fractions (0–1) before calculating.
export const lineSchema = z.object({
  id: z.string(),
  modelId: z.string().min(1, "Choose a model"),
  task: z.enum(TASKS),
  requirement: z.enum(REQUIREMENTS),
  requestsPerMonth: z.number({ error: "Enter a number." }).int().min(0, "Must be 0 or more"),
  inputTokensPerRequest: z.number({ error: "Enter a number." }).int().min(1, "Must be at least 1"),
  outputTokensPerRequest: z.number({ error: "Enter a number." }).int().min(1, "Must be at least 1"),
  prefixPercent: z.number({ error: "Enter a number." }).min(0, "Must be 0 to 100").max(100, "Must be 0 to 100"),
  batchPercent: z.number({ error: "Enter a number." }).min(0, "Must be 0 to 100").max(100, "Must be 0 to 100"),
});

export const formSchema = z.object({

  lines: z.array(lineSchema).min(1, "Add at least one workload").max(10, "Maximum 10 lines"),
});

export type LineForm = z.infer<typeof lineSchema>;
export type FormValues = z.infer<typeof formSchema>;

export const STORAGE_KEY = "tokentrim:workload";