# Tests

Run from the repo root (`tokentrim/`):

```
npm test
```

CI also runs `npm test` on every push to `main`.

| File | What it covers | How to run |
|---|---|---|
| `src/lib/cost.test.ts` | Base monthly cost formula: simple workload, zero requests, linear scaling (3 tests) | `npm test` |
| `src/lib/engine.test.ts` | Caching savings, **no double-counting after a downgrade**, savings add up, routing does not save if the small model is more expensive, committed capacity is exactly 20% (5 tests) | `npm test` |
| `src/lib/schema.test.ts` | Form validation: valid input, negative counts / shares above 100%, blank numeric fields, zero values, empty lines (5 tests) | `npm test` |
| `src/lib/analyze.test.ts` | Never recommends a costlier result; Meterline / efficient / standard verdicts, including self-serve savings under $50 (2 tests) | `npm test` |
| `src/lib/intake-schema.test.ts` | LLM output validation: valid JSON including null model, unknown model / bad task / negative count, Markdown fence stripping, non-JSON fallback (4 tests) | `npm test` |

**Total: 19 tests.** The brief asks for at least 8, including 5 on the cost engine and 2 on LLM output validation. The engine tests live in `cost.test.ts` and `engine.test.ts` (8 tests). The double-counting proof is `caching saves $0 when the chosen model has no cache pricing`.
