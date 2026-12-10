/**
 * Words inside a session (PLAN.md phase 18 C, engine words.ts): simulated learners meet the cards
 * of one fact skill, each new card shown before it is asked, as in a language pack. A plain memory
 * stands in for the learner: a card shown or answered right gets more likely to be recalled, a
 * missed card drops. Measured: how many missed cards come back in the same session, and whether
 * the new cards stay within the budget per quarter of an hour.
 */
import { createRng } from '@openmathesis/core'
import {
  afterAttempt,
  config,
  introduceFact,
  newLearner,
  nextItem,
  recordAttempt,
  startSession,
  type Attempt,
} from '@openmathesis/engine'
import { CURRICULUM, ctxOf, FIRST_DAY } from './run.ts'

const ITEM_MS = 30_000
const ITEMS = 60
/** Misses this close to the end of the session have no room to come back; they are not counted. */
const TAIL = 8
const QUARTER_MS = 15 * 60_000

export function wordsExperiment(students: number, salt = '') {
  const skill = CURRICULUM.skillOrder.find((id) =>
    CURRICULUM.skills.get(id)!.generators.some((g) => CURRICULUM.generators.get(g)!.facts),
  )!
  let misses = 0
  let returned = 0
  let maxNewPerQuarter = 0
  for (let k = 0; k < students; k++) {
    const rng = createRng(`${salt}words-${k}`)
    const start = FIRST_DAY * 86_400_000 + 9 * 3_600_000
    let learner = newLearner(CURRICULUM, ctxOf(FIRST_DAY, 4, start))
    let session = startSession(
      CURRICULUM,
      learner,
      { mode: 'endless', skills: [skill] },
      ctxOf(FIRST_DAY, 4, start),
    )
    const memory = new Map<string, number>()
    const open = new Map<string, number>()
    const newAt: number[] = []
    let fresh = 0
    let steps = 0
    for (let i = 0; i < ITEMS; steps++) {
      if (steps > ITEMS * 3) break
      const now = start + i * ITEM_MS
      const ctx = ctxOf(FIRST_DAY, 4, now)
      const choice = nextItem(CURRICULUM, learner, session, ctx, rng)
      if (!choice) break
      if (!choice.fact) {
        // An item of the skill without a fact (another generator): answered and moved on.
        i++
        continue
      }
      if (choice.fact.reason === 'new') {
        const fact = `card${fresh++}`
        newAt.push(now)
        session = introduceFact(session, choice, fact)
        memory.set(fact, 0.75)
        continue
      }
      const fact = choice.fact.fact
      if (open.has(fact)) {
        returned++
        open.delete(fact)
      }
      const p = memory.get(fact) ?? 0.3
      const right = rng.chance(p)
      const attempt: Attempt = {
        skill: choice.skill,
        generator: choice.generator,
        level: choice.level,
        at: now,
        day: FIRST_DAY,
        ms: 4000,
        result: right ? 'first' : 'missed',
        hints: 0,
        solution: !right,
        fact,
      }
      const out = recordAttempt(CURRICULUM, learner, attempt, ctx)
      learner = out.learner
      session = afterAttempt(CURRICULUM, session, choice, attempt, out.s).session
      memory.set(fact, right ? Math.min(0.97, p + 0.12) : 0.6)
      if (!right && i < ITEMS - TAIL) {
        misses++
        open.set(fact, i)
      }
      i++
    }
    for (let q = start; q < start + ITEMS * ITEM_MS; q += QUARTER_MS) {
      const inQuarter = newAt.filter((t) => t >= q && t < q + QUARTER_MS).length
      maxNewPerQuarter = Math.max(maxNewPerQuarter, inQuarter)
    }
  }
  return {
    skill,
    misses,
    returned,
    share: misses ? returned / misses : 1,
    maxNewPerQuarter,
    budget: config.NEW_FACTS_PER_QUARTER_HOUR,
  }
}
