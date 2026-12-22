import { monthlyCost, type Workload } from "./cost";
import type { ModelEntry, Requirement, TaskType } from "./models";

  export const MAX_TIER_ALLOWED: Record<Requirement, 1 | 2 | 3> = {
  must_stay_frontier: 1,
  good_enough: 2,
  cheapest_that_works: 3,
};

/**
 * Returns the cheapest model that meets the quality requirement for this task.
 * Returns null if no model qualifies.
 */
export function cheapestQualifying(
  models: ModelEntry[],
  task: TaskType,
  requirement: Requirement,
  workload: Workload,
): ModelEntry | null {
  const maxTier = MAX_TIER_ALLOWED[requirement];
  const qualifying = models.filter((m) => m.tier[task] <= maxTier);
  if (qualifying.length === 0) return null;

  return qualifying.reduce((best, m) =>
    monthlyCost(workload, m) < monthlyCost(workload, best) ? m : best,
  );
}