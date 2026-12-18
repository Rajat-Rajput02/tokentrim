export type ModelPrice = {
  inputPerMillion: number;  // USD per 1M input tokens
  outputPerMillion: number; // USD per 1M output tokens
};

export type Workload = {
  requestsPerMonth: number;
  inputTokensPerRequest: number;
  outputTokensPerRequest: number;
};

export function monthlyCost(workload: Workload, price: ModelPrice): number {
  const inputTokens = workload.requestsPerMonth * workload.inputTokensPerRequest;
  const outputTokens = workload.requestsPerMonth * workload.outputTokensPerRequest;

  const inputCost = (inputTokens * price.inputPerMillion) / 1_000_000;

  const outputCost = (outputTokens * price.outputPerMillion) / 1_000_000;

  return inputCost + outputCost;
}