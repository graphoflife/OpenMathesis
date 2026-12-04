/**
 * Choosing among generated instances of a fact skill: the caller draws a few
 * candidates (FACT_CANDIDATES) and the engine picks the one whose fact is
 * weakest, so 7 · 8 comes back until it sits and 2 · 5 rarely does.
 */
import { factKey, factRecall, NEW_FACT_RECALL } from './facts.ts'
import type { LearnerState } from './types.ts'

/** Index of the candidate to ask; candidates without a fact key count as new. */
export function pickFact(
  learner: LearnerState,
  skill: string,
  facts: readonly (string | undefined)[],
  at: number,
): number {
  let best = 0
  let bestRecall = Infinity
  facts.forEach((fact, i) => {
    const recall =
      (fact ? factRecall(learner.facts[factKey(skill, fact)], at) : undefined) ?? NEW_FACT_RECALL
    if (recall < bestRecall) {
      best = i
      bestRecall = recall
    }
  })
  return best
}
