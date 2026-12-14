/**
 * The candidates of each slot (PLAN.md 8.3): learn (the frontier), mix (due reviews and known
 * skills to interleave), confidence and stretch, each scored for the softmax draw.
 */
import type { Rng } from '@openmathesis/core'
import {
  AHEAD_PENALTY_PER_YEAR,
  MIX_EASIEST_P,
  PUZZLE_SCORE,
  REACHABLE_WEIGHT,
  SECURE_P,
  SPINE_WEIGHT_PER_YEAR,
  STARTED_BONUS,
} from '../config.ts'
import { expectedYear, satisfiedSet, skillTable, type SkillTable } from '../model.ts'
import { dueFactSkills } from '../facts.ts'
import { openedByCards } from '../follows.ts'
import { isDue } from '../review.ts'
import type { Curriculum, EngineContext, LearnerState, SessionState } from '../types.ts'

export interface Scored {
  readonly skill: string
  readonly score: number
}

export function softmaxPick(rng: Rng, items: readonly Scored[], temperature: number): string {
  const max = Math.max(...items.map((i) => i.score))
  return rng.weighted(items.map((i) => [i.skill, Math.exp((i.score - max) / temperature)] as const))
}

/**
 * Due for review: a mastered skill on its ladder, or a fact skill with due facts. `dueFacts` are
 * the skills with a due fact (`dueFactSkills`), computed once by the caller.
 */
export function isReviewDue(
  curriculum: Curriculum,
  learner: LearnerState,
  skill: string,
  ctx: EngineContext,
  dueFacts: ReadonlySet<string>,
): boolean {
  const st = learner.skills[skill]
  if (isDue(st?.review, ctx.day)) return true
  return curriculum.skills.get(skill)?.kind === 'fact' && dueFacts.has(skill)
}

/** What the candidates of one item read: the skills to choose from and the learner's numbers. */
export interface Pools {
  /** The skills that may be served, in curriculum order. */
  readonly allowed: readonly string[]
  readonly allowedSet: ReadonlySet<string>
  readonly satisfied: ReadonlySet<string>
  /**
   * What a prerequisite check reads: the satisfied skills plus decks with a known card that a
   * writing skill follows (follows.ts).
   */
  readonly opens: ReadonlySet<string>
  /** θ and predictions per skill, each computed once for the item. */
  readonly table: SkillTable
}

export function poolsOf(
  curriculum: Curriculum,
  learner: LearnerState,
  ctx: EngineContext,
  allowed: readonly string[],
): Pools {
  const table = skillTable(curriculum, learner, ctx)
  const satisfied = satisfiedSet(curriculum, learner, ctx, table)
  const byCards = openedByCards(curriculum, learner)
  return {
    allowed,
    allowedSet: new Set(allowed),
    satisfied,
    opens: byCards.size ? new Set([...satisfied, ...byCards]) : satisfied,
    table,
  }
}

/** Frontier skills: prerequisites satisfied, skill not mastered and not already known. */
export function learnCandidates(
  curriculum: Curriculum,
  learner: LearnerState,
  ctx: EngineContext,
  pools: Pools,
  target = 0.75,
): Scored[] {
  const found: {
    skill: string
    year: number
    started: boolean
    hardest: number
    easiest: number
    ahead: number
  }[] = []
  for (const id of pools.allowed) {
    const info = curriculum.skills.get(id)!
    const st = learner.skills[id]
    if (st?.review) continue
    const started = (st?.practice ?? 0) > 0
    if (!started && pools.table.pTop(id) >= SECURE_P) continue
    if (!info.prerequisites.every((p) => pools.opens.has(p))) continue
    const hardest = pools.table.hardest(id)
    const easiest = pools.table.easiest(id)
    // A free area (a subject with levels) has no school year to stay close to.
    const year = expectedYear(curriculum, ctx, info.area)
    const ahead = year === undefined ? 0 : info.year - (year + 1)
    found.push({ skill: id, year: info.year, started, hardest, easiest, ahead })
  }
  if (!found.length) return []
  const minYear = Math.min(...found.map((f) => f.year))
  return found.map((f) => ({
    skill: f.skill,
    score:
      -SPINE_WEIGHT_PER_YEAR * (f.year - minYear) +
      (f.started ? STARTED_BONUS : 0) -
      AHEAD_PENALTY_PER_YEAR * Math.max(0, f.ahead) -
      // Prefer skills where the target is reachable: nearly mastered ones (even the hardest
      // level is easy) reach mastery through Mix; too hard ones (even the easiest level is
      // hard) wait until the student is ready.
      REACHABLE_WEIGHT * Math.max(0, f.hardest - target - 0.05) -
      REACHABLE_WEIGHT * Math.max(0, target - 0.05 - f.easiest),
  }))
}

export function mixCandidates(
  curriculum: Curriculum,
  learner: LearnerState,
  ctx: EngineContext,
  pools: Pools,
  exclude: ReadonlySet<string>,
  target: number,
): { due: Scored[]; other: Scored[] } {
  const due: Scored[] = []
  const other: Scored[] = []
  const dueFacts = dueFactSkills(learner.facts, ctx.now)
  for (const id of pools.allowed) {
    if (exclude.has(id)) continue
    const st = learner.skills[id]
    if (!st || (st.practice === 0 && !st.review)) continue
    const idle = Math.max(0, ctx.day - (st.lastDay ?? ctx.day))
    if (isReviewDue(curriculum, learner, id, ctx, dueFacts)) {
      const overdue = st.review ? Math.max(0, ctx.day - st.review.due) : 0
      due.push({ skill: id, score: Math.log1p(overdue) + (st.shaky ? 1 : 0) })
    } else {
      // Interleave skills the student has met and can mostly do; weak ones belong in Learn.
      const easiest = pools.table.easiest(id)
      const hardest = pools.table.hardest(id)
      other.push({
        skill: id,
        score:
          (st.shaky ? 1.5 : 0) +
          0.5 * Math.log1p(idle) -
          4 * Math.max(0, MIX_EASIEST_P - easiest) -
          (REACHABLE_WEIGHT / 2) * Math.max(0, hardest - target - 0.05),
      })
    }
  }
  return { due, other }
}

export function confidenceCandidates(
  curriculum: Curriculum,
  learner: LearnerState,
  ctx: EngineContext,
  pools: Pools,
  session: SessionState,
): Scored[] {
  const inSession = new Set(session.items.map((i) => i.skill))
  const found: Scored[] = []
  for (const id of pools.allowed) {
    const easiest = pools.table.easiest(id)
    if (!pools.satisfied.has(id) && easiest < 0.85) continue
    const st = learner.skills[id]
    // Prefer what the student has shown recently over what calibration only inferred.
    const shown =
      st && st.recent.length ? st.recent.reduce((a, b) => a + b, 0) / st.recent.length : 0
    found.push({
      skill: id,
      score: (inSession.has(id) ? 0.5 : 0) + 2 * shown + easiest,
    })
  }
  return found
}

export function stretchCandidates(
  curriculum: Curriculum,
  learner: LearnerState,
  ctx: EngineContext,
  pools: Pools,
  learn: ReadonlySet<string>,
  served: ReadonlySet<string>,
): Scored[] {
  const found: Scored[] = []
  for (const id of pools.allowed) {
    const info = curriculum.skills.get(id)!
    // A puzzle whose prerequisites are there, once per session, also when it is known.
    if (info.puzzle) {
      if (!served.has(id) && info.prerequisites.every((x) => pools.opens.has(x))) {
        found.push({ skill: id, score: PUZZLE_SCORE })
        continue
      }
    }
    if (learn.has(id)) continue
    const st = learner.skills[id]
    const p = pools.table.pTop(id)
    const { source } = pools.table.theta(id)
    // Probe what calibration only inferred.
    if ((st?.attempts ?? 0) === 0 && source === 'inferred' && p >= 0.3 && p <= 0.92) {
      found.push({ skill: id, score: 0 })
      continue
    }
    // A look at something new: half of the prerequisites are there.
    if (st?.review || pools.satisfied.has(id)) continue
    const pre = info.prerequisites
    const ok = pre.filter((x) => pools.satisfied.has(x)).length
    if (
      pre.length > 0 &&
      ok * 2 >= pre.length &&
      info.year <= (expectedYear(curriculum, ctx, info.area) ?? Infinity) + 1.5
    ) {
      found.push({ skill: id, score: -0.5 })
    }
  }
  return found
}
