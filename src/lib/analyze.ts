import { monthlyCost, type Workload } from "./cost";
import { cheapestQualifying, MAX_TIER_ALLOWED } from "./downgrade";
import { MODELS, type ModelEntry, type Requirement, type TaskType } from "./models";
import { runLevers, ROUTING_EASY_SHARE, type Lever, type LeverStep, type Usage } from "./engine";
import { formSchema, type LineForm } from "./schema";

export type Line = Workload & {
  id: string;
  modelId: string;
  task: TaskType;
  requirement: Requirement;
  prefixShare: number; // 0 to 1
  batchShare: number;  // 0 to 1
};

export type LineResult = {
  lineId: string;
  current: ModelEntry;
  recommended: ModelEntry;
  currentMonthly: number;
  selfServeMonthly: number;
  optimisedMonthly: number;
  steps: LeverStep[];
  reason: string;
  options: { model: ModelEntry; monthly: number; tradeoff: string }[];
  task: TaskType;
  requestsPerMonth: number;
  inputTokensPerRequest: number;
  outputTokensPerRequest: number;
};

export type Verdict = "meterline" | "standard" | "efficient";

// Convert form values (percent) into engine values (fraction)
export function formToLines(lines: LineForm[]): Line[] {
  return lines.map((l) => ({
    id: l.id,

    modelId: l.modelId,
    task: l.task,
    requirement: l.requirement,
    requestsPerMonth: l.requestsPerMonth,
    inputTokensPerRequest: l.inputTokensPerRequest,
    outputTokensPerRequest: l.outputTokensPerRequest,
    prefixShare: l.prefixPercent / 100,
    batchShare: l.batchPercent / 100,
  }));
}

// Cheapest model in the catalog that is tier 3 (small) for this task
function cheapestSmall(task: TaskType, workload: Workload): ModelEntry | null {
  const smalls = MODELS.filter((m) => m.tier[task] === 3);
  if (smalls.length === 0) return null;
  return smalls.reduce((a, b) => (monthlyCost(workload, a) <= monthlyCost(workload, b) ? a : b));

}

function reasonFor(task: TaskType, current: ModelEntry, recommended: ModelEntry): string {
  if (recommended.id === current.id) {
    return `${current.name} is already the cheapest model that meets your ${task} quality need.`;
  }
  return `${recommended.name} meets your ${task} quality need at a lower price.`;
}

export function analyzeLine(line: Line): LineResult {
  const current = MODELS.find((m) => m.id === line.modelId);
  if (!current) throw new Error(`Unknown model: ${line.modelId}`);

  const workload: Workload = {
    requestsPerMonth: line.requestsPerMonth,
    inputTokensPerRequest: line.inputTokensPerRequest,

    outputTokensPerRequest: line.outputTokensPerRequest,
  };

  // Downgrade: only switch if the new model is actually cheaper
  const candidate = cheapestQualifying(MODELS, line.task, line.requirement, workload) ?? current;
  const chosen =
    monthlyCost(workload, candidate) < monthlyCost(workload, current) ? candidate : current;

  const small = cheapestSmall(line.task, workload) ?? chosen;

  const usage: Usage = {
    ...workload,
    prefixShare: line.prefixShare,
    batchShare: line.batchShare,
    easyShare: ROUTING_EASY_SHARE,
  };


  const steps = runLevers(usage, current, chosen, small);
  const currentMonthly = monthlyCost(workload, current);
  const optimisedMonthly = steps.length ? steps[steps.length - 1].costAfter : currentMonthly;

  // Top 3 qualifying models by list price (before levers)
  const maxTier = MAX_TIER_ALLOWED[line.requirement];
  const options = MODELS.filter((m) => m.tier[line.task] <= maxTier)
    .map((m) => ({
      model: m,
      monthly: monthlyCost(workload, m),
      tradeoff: tradeoffFor(m, line.task),
    }))
    .sort((a, b) => a.monthly - b.monthly)
    .slice(0, 3);

  const batchStep = steps.find((s) => s.lever === "batch");
  const selfServeMonthly = batchStep?.costAfter ?? currentMonthly;

  return {
    lineId: line.id,
    current,
    recommended: chosen,
    task: line.task,
    currentMonthly,
    selfServeMonthly,
    optimisedMonthly,
    steps,
    reason: reasonFor(line.task, current, chosen),
    options,
    requestsPerMonth: line.requestsPerMonth,
    inputTokensPerRequest: line.inputTokensPerRequest,
    outputTokensPerRequest: line.outputTokensPerRequest,
  };
}

function tradeoffFor(model: ModelEntry, task: TaskType): string {
  const tier = model.tier[task];
  if (tier === 1) return "Highest quality for this task; usually the most expensive.";
  if (tier === 2) return "Strong mid-tier quality at a lower list price.";
  return "Cheapest tier that can still handle well-defined work.";
}

export function analyzeWorkload(lines: Line[]) {
  const results = lines.map(analyzeLine);

  const currentTotal = results.reduce((s, r) => s + r.currentMonthly, 0);
  const selfServeTotal = results.reduce((s, r) => s + r.selfServeMonthly, 0);
  const optimisedTotal = results.reduce((s, r) => s + r.optimisedMonthly, 0);
  const monthlySavings = currentTotal - optimisedTotal;
  const selfServeSavings = currentTotal - selfServeTotal;

  // Sum each lever's saving across all lines

  const leverTotals: Record<Lever, number> = {
    downgrade: 0,
    routing: 0,
    caching: 0,
    batch: 0,
    committed: 0,
  };
  for (const r of results) {
    for (const s of r.steps) leverTotals[s.lever] += s.saving;
  }

  return {
    results,
    currentTotal,
    selfServeTotal,
    optimisedTotal,
    monthlySavings,
    selfServeSavings,
    annualSavings: monthlySavings * 12,
    leverTotals,
  };
}

// Honest-message rules from the brief.
// Self-serve savings decide "already efficient". Total savings, including
// Meterline's 20% committed discount, decide whether to surface Meterline.
export function verdictFor(monthlySavings: number, selfServeSavings = monthlySavings): Verdict {
  if (monthlySavings > 1000) return "meterline";
  if (selfServeSavings < 50) return "efficient";
  return "standard";
}

export { formSchema };