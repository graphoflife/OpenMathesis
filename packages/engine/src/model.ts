/**
 * The learner model (PLAN.md 8.1): ability per skill θ in logits, a global
 * ability G per area in school years as the prior, predictions, scores,
 * mastery and the display levels.
 */
import { yearFraction } from './calendar.ts'
import { isPracticable } from './curriculum.ts'
import { factKey } from './facts.ts'
import {
  FREE_PRIOR_G,
  BREAK_HALF_LIFE_DAYS,
  FLUENT_MS_BY_YEAR,
  GETTING_THERE_P,
  GUESS_MS,
  CHOICE_WEIGHT,
  GUESS_WEIGHT,
  MASTERY_CARD_STABILITY_DAYS,
  MASTERY_DECK_SHARE,
  MASTERY_LAST_CORRECT,
  MASTERY_P,
  MASTERY_TOP_ATTEMPTS,
  PRIOR_SLOPE,
  SCORE_FIRST,
  SCORE_HELPED,
  SCORE_MISSED,
  SECURE_P,
  SLIP,
  U_DECAY,
} from './config.ts'
import type {
  Attempt,
  Curriculum,
  EngineContext,
  LearnerState,
  Level,
  SkillInfo,
  SkillState,
  SkillStatus,
} from './types.ts'

export const sigmoid = (x: number): number => 1 / (1 + Math.exp(-x))
export const logit = (p: number): number => Math.log(p / (1 - p))

/** Step size after n scored attempts. */
export const stepSize = (n: number): number => 1 / (1 + U_DECAY * n)

/** Attempt count used for the step size: it fades during breaks, so the model re-calibrates quickly. */
export function effectiveCount(n: number, lastDay: number | undefined, day: number): number {
  if (lastDay === undefined) return n
  const days = Math.max(0, day - lastDay)
  return n * 0.5 ** (days / BREAK_HALF_LIFE_DAYS)
}

export const EMPTY_SKILL: SkillState = {
  n: 0,
  practice: 0,
  recent: [],
  top: 0,
  attempts: 0,
  firstTry: 0,
  hints: 0,
  solutions: 0,
  skims: 0,
  guesses: 0,
  parked: 0,
  expanded: 0,
  bugs: {},
  times: [],
}

export function skillState(learner: LearnerState, skill: string): SkillState {
  return learner.skills[skill] ?? EMPTY_SKILL
}

/**
 * The school year an area's skills are expected by (PLAN.md 18 D): the profile's year when the area
 * is `anchored`; undefined without a year or for a subject with its own levels (CEFR). The one rule
 * for "does this area follow the school year"; the app asks it too.
 */
export function expectedYear(
  curriculum: Curriculum,
  ctx: EngineContext,
  area: string,
): number | undefined {
  return curriculum.areas.get(area)?.anchored === false ? undefined : ctx.schoolYear
}

/**
 * Whether the overall progress counts a skill: every skill without a school year; with one, the
 * skills of anchored areas up to it (a subject with its own levels is not expected by a year).
 */
export function isExpected(curriculum: Curriculum, ctx: EngineContext, skill: SkillInfo): boolean {
  if (ctx.schoolYear === undefined) return true
  const year = expectedYear(curriculum, ctx, skill.area)
  return year !== undefined && skill.year < year + 1
}

/** The area ability G; the expected year (or the middle of the scale) when not seen yet. */
export function areaAbility(
  curriculum: Curriculum,
  learner: LearnerState,
  area: string,
  ctx: EngineContext,
): number {
  return learner.areas[area]?.g ?? expectedYear(curriculum, ctx, area) ?? FREE_PRIOR_G
}

/** G before any answer: the student's place in the expected year, or `FREE_PRIOR_G` without one. */
export function priorAbility(curriculum: Curriculum, ctx: EngineContext, area: string): number {
  const year = expectedYear(curriculum, ctx, area)
  return year === undefined ? FREE_PRIOR_G : year + yearFraction(ctx.day)
}

/** θ from the prior alone: c · (G − year). */
export function priorTheta(g: number, info: SkillInfo): number {
  return PRIOR_SLOPE * (g - info.year)
}

export type ThetaSource = 'own' | 'inferred' | 'prior'

/**
 * Current θ of a skill: the own estimate once the student has answered an
 * item of it; otherwise the prior from G, held inside the bounds inferred by
 * calibration.
 */
export function thetaOf(
  curriculum: Curriculum,
  learner: LearnerState,
  skill: string,
  ctx: EngineContext,
): { theta: number; source: ThetaSource } {
  const info = curriculum.skills.get(skill)
  const st = learner.skills[skill]
  if (st?.theta !== undefined) return { theta: st.theta, source: 'own' }
  if (!info) return { theta: 0, source: 'prior' }
  let theta = priorTheta(areaAbility(curriculum, learner, info.area, ctx), info)
  let source: ThetaSource =
    learner.areas[info.area]?.calibrated !== undefined ? 'inferred' : 'prior'
  if (st?.floor !== undefined && theta < st.floor) {
    theta = st.floor
    source = 'inferred'
  }
  if (st?.ceil !== undefined && theta > st.ceil) {
    theta = st.ceil
    source = 'inferred'
  }
  return { theta, source }
}

/** P(first-try success) at a generator level for a given θ; single choice adds the guessing floor. */
export function predictAt(
  curriculum: Curriculum,
  theta: number,
  generator: string,
  level: number,
  slip: number = SLIP,
): number {
  const gen = curriculum.generators.get(generator)
  const b = gen?.levels[level]?.b ?? 0
  const p = sigmoid(theta - b)
  const k = gen?.choices
  const floor = k && k > 1 ? 1 / k : 0
  return floor + (1 - floor - slip) * p
}

export function predict(
  curriculum: Curriculum,
  learner: LearnerState,
  generator: string,
  level: number,
  ctx: EngineContext,
): number {
  const skill = curriculum.generators.get(generator)?.skill ?? ''
  return predictAt(curriculum, thetaOf(curriculum, learner, skill, ctx).theta, generator, level)
}

/** P(success) at the top core level: the number behind mastery and the display levels. */
export function pTop(
  curriculum: Curriculum,
  learner: LearnerState,
  skill: string,
  ctx: EngineContext,
): number {
  const info = curriculum.skills.get(skill)
  return sigmoid(thetaOf(curriculum, learner, skill, ctx).theta - (info?.bTop ?? 0))
}

/**
 * θ, P(top) and the predictions at a skill's easiest and hardest level, for one learner state and
 * context. The scheduler reads them for every allowed skill several times while it picks one item;
 * the table computes each at most once (filled lazily, the same numbers as `thetaOf`, `pTop` and
 * `predictAt`).
 */
export interface SkillTable {
  theta(skill: string): { readonly theta: number; readonly source: ThetaSource }
  pTop(skill: string): number
  /** The best P(first try) at level 0 over the skill's generators. */
  easiest(skill: string): number
  /** The worst P(first try) at the top level over the skill's generators. */
  hardest(skill: string): number
}

export function skillTable(
  curriculum: Curriculum,
  learner: LearnerState,
  ctx: EngineContext,
): SkillTable {
  const thetas = new Map<string, { theta: number; source: ThetaSource }>()
  const tops = new Map<string, number>()
  const easiest = new Map<string, number>()
  const hardest = new Map<string, number>()
  const theta = (skill: string) => {
    let t = thetas.get(skill)
    if (!t) thetas.set(skill, (t = thetaOf(curriculum, learner, skill, ctx)))
    return t
  }
  const generators = (skill: string) => curriculum.skills.get(skill)!.generators
  return {
    theta,
    pTop(skill) {
      let p = tops.get(skill)
      if (p === undefined) {
        p = sigmoid(theta(skill).theta - (curriculum.skills.get(skill)?.bTop ?? 0))
        tops.set(skill, p)
      }
      return p
    },
    easiest(skill) {
      let p = easiest.get(skill)
      if (p === undefined) {
        const t = theta(skill).theta
        p = Math.max(...generators(skill).map((g) => predictAt(curriculum, t, g, 0)))
        easiest.set(skill, p)
      }
      return p
    },
    hardest(skill) {
      let p = hardest.get(skill)
      if (p === undefined) {
        const t = theta(skill).theta
        p = Math.min(
          ...generators(skill).map((g) =>
            predictAt(curriculum, t, g, curriculum.generators.get(g)!.levels.length - 1),
          ),
        )
        hardest.set(skill, p)
      }
      return p
    },
  }
}

/** Score and weight of an attempt (8.1). */
export function scoreOf(attempt: Attempt): { s: number; weight: number; guess: boolean } {
  let s: number
  if (attempt.notLearned || attempt.solution || attempt.result === 'missed') s = SCORE_MISSED
  else if (attempt.result === 'first' && attempt.hints === 0) s = SCORE_FIRST
  else s = SCORE_HELPED
  const guess =
    s < SCORE_FIRST && attempt.result !== 'first' && attempt.ms < GUESS_MS && !attempt.notLearned
  const weight = (guess ? GUESS_WEIGHT : 1) * (attempt.format === 'choice' ? CHOICE_WEIGHT : 1)
  return { s, weight, guess }
}

/** Fluency threshold for facts in a school year. */
export function fluentMs(schoolYear: number | undefined): number {
  // Without a school year: the oldest year's times.
  if (schoolYear === undefined) return FLUENT_MS_BY_YEAR.at(-1)!
  const i = Math.min(FLUENT_MS_BY_YEAR.length - 1, Math.max(0, Math.round(schoolYear) - 1))
  return FLUENT_MS_BY_YEAR[i]!
}

function median(values: readonly number[]): number {
  const sorted = [...values].sort((a, b) => a - b)
  const mid = sorted.length >> 1
  return sorted.length % 2 ? sorted[mid]! : (sorted[mid - 1]! + sorted[mid]!) / 2
}

/** The mastery rule of 8.1. */
export function meetsMastery(
  curriculum: Curriculum,
  learner: LearnerState,
  skill: string,
  ctx: EngineContext,
): boolean {
  const st = learner.skills[skill]
  const info = curriculum.skills.get(skill)
  if (!st || !info || st.theta === undefined) return false
  if (pTop(curriculum, learner, skill, ctx) < MASTERY_P) return false
  if (st.top < MASTERY_TOP_ATTEMPTS) return false
  const last = st.recent.slice(-MASTERY_LAST_CORRECT)
  if (last.length < MASTERY_LAST_CORRECT || last.some((s) => s < SCORE_FIRST)) return false
  if (info.kind === 'fact') {
    const times = st.times.slice(-MASTERY_LAST_CORRECT)
    if (times.length < MASTERY_LAST_CORRECT || median(times) > fluentMs(ctx.schoolYear))
      return false
    const coverage = cardCoverage(curriculum, learner, skill)
    if (coverage !== undefined && coverage < MASTERY_DECK_SHARE) return false
  }
  return true
}

/**
 * The cards a fact skill is made of: its decks' cards and the facts its generators name for their
 * core levels (`LevelInfo.facts`). Empty when the pack lists none (number facts, drawn at random).
 */
export function skillCards(curriculum: Curriculum, skill: string): ReadonlySet<string> {
  const cards = new Set<string>()
  for (const deck of curriculum.decks.values()) {
    if (deck.skill === skill) for (const c of deck.cards) cards.add(c)
  }
  for (const id of curriculum.skills.get(skill)?.generators ?? []) {
    for (const level of curriculum.generators.get(id)?.levels ?? []) {
      if (!level.extended) for (const f of level.facts ?? []) cards.add(f)
    }
  }
  return cards
}

/**
 * Share of a fact skill's cards that are known for the long run (FSRS stability of at least
 * MASTERY_CARD_STABILITY_DAYS); undefined when the skill lists no cards. A word list is mastered
 * only when most of its cards are, not after a handful of answers (PLAN.md phase 18 C).
 */
export function cardCoverage(
  curriculum: Curriculum,
  learner: LearnerState,
  skill: string,
): number | undefined {
  const cards = skillCards(curriculum, skill)
  if (cards.size === 0) return undefined
  let known = 0
  for (const c of cards) {
    const state = learner.facts[factKey(skill, c)]
    if (state && state.card.stability >= MASTERY_CARD_STABILITY_DAYS) known++
  }
  return known / cards.size
}

export const LEVELS: readonly Level[] = [
  'notStarted',
  'started',
  'gettingThere',
  'secure',
  'mastered',
]
export const levelRank = (level: Level): number => LEVELS.indexOf(level)

export interface SkillLevel {
  readonly level: Level
  /** The level rests only on calibration inference, not on the student's own attempts. */
  readonly inferred: boolean
  readonly p: number
}

/** Display level of a skill (8.1). */
export function skillLevel(
  curriculum: Curriculum,
  learner: LearnerState,
  skill: string,
  ctx: EngineContext,
): SkillLevel {
  const st = learner.skills[skill]
  const p = pTop(curriculum, learner, skill, ctx)
  const own = (st?.attempts ?? 0) > 0
  if (st?.review && !st.shaky) return { level: 'mastered', inferred: false, p }
  if (own) {
    const level: Level =
      p >= SECURE_P ? 'secure' : p >= GETTING_THERE_P ? 'gettingThere' : 'started'
    return { level, inferred: false, p }
  }
  const { source } = thetaOf(curriculum, learner, skill, ctx)
  if (source === 'inferred') {
    const level: Level =
      p >= SECURE_P ? 'secure' : p >= GETTING_THERE_P ? 'gettingThere' : 'notStarted'
    return { level, inferred: level !== 'notStarted', p }
  }
  return { level: 'notStarted', inferred: false, p }
}

/**
 * A prerequisite is satisfied when it is mastered or at least secure (own or
 * inferred). Skills without generators cannot be practised, so they are
 * transparent: satisfied when their own prerequisites are. `table` shares θ with the caller.
 */
export function satisfiedSet(
  curriculum: Curriculum,
  learner: LearnerState,
  ctx: EngineContext,
  table: SkillTable = skillTable(curriculum, learner, ctx),
): Set<string> {
  const result = new Set<string>()
  for (const id of curriculum.skillOrder) {
    const info = curriculum.skills.get(id)!
    const st = learner.skills[id]
    const prereqsOk = info.prerequisites.every((p) => result.has(p))
    if (
      st?.review !== undefined ||
      table.pTop(id) >= SECURE_P ||
      (!isPracticable(curriculum, id) && prereqsOk)
    ) {
      result.add(id)
    }
  }
  return result
}

/** Locked, ready, learning, mastered or shaky (8.1). */
export function skillStatus(
  curriculum: Curriculum,
  learner: LearnerState,
  skill: string,
  satisfied: ReadonlySet<string>,
): SkillStatus {
  const st = learner.skills[skill]
  if (st?.review) return st.shaky ? 'shaky' : 'mastered'
  if ((st?.practice ?? 0) > 0) return 'learning'
  const info = curriculum.skills.get(skill)
  return info?.prerequisites.every((p) => satisfied.has(p)) ? 'ready' : 'locked'
}
