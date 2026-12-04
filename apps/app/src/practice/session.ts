/**
 * Practice logic of phase 1, before the learning engine (phase 2) exists:
 * which generator serves a skill, a simple level staircase, and a per-skill
 * record of results that decides which sub-steps of an explanation open by
 * themselves (PLAN.md 7.3). Phase 2 replaces the record and the staircase
 * with the learner model and the scheduler; the screen only uses the
 * functions below.
 */
import {
  generateInstance,
  type AnyGenerator,
  type Instance,
  type PackDef,
} from '@openmathesis/pack-sdk'

/** The generator that serves a skill: the first one in the pack for it. */
export function generatorFor(pack: PackDef, skill: string): AnyGenerator | undefined {
  return pack.generators.find((g) => g.skill === skill)
}

/** Skills that have a generator, in curriculum order. */
export function practicableSkills(pack: PackDef): string[] {
  const served = new Set(pack.generators.map((g) => g.skill))
  return pack.skills.filter((s) => served.has(s.id)).map((s) => s.id)
}

/** How many recent problems a new one should differ from. */
export const NO_REPEAT = 3

/**
 * A new problem whose data differs from the recent ones. Small pools (the
 * times tables at level 0) cannot always avoid a repeat; after eight tries
 * the last draw is taken.
 */
export function nextInstance(
  gen: AnyGenerator,
  level: number,
  newSeed: () => string,
  recent: readonly Instance[],
): Instance {
  const seen = new Set(recent.slice(-NO_REPEAT).map((i) => JSON.stringify(i.data)))
  let instance = generateInstance(gen, level, newSeed())
  for (let i = 0; i < 8 && seen.has(JSON.stringify(instance.data)); i++) {
    instance = generateInstance(gen, level, newSeed())
  }
  return instance
}

/** Outcome of one problem: right at the first try, right at the second, or not solved. */
export type Outcome = 'first' | 'second' | 'missed'

/**
 * Next level: up after three first-try successes in a row, down after a
 * missed problem, else the same. Never below 0 or above the last level.
 */
export function nextLevel(level: number, levels: number, recent: readonly Outcome[]): number {
  const last = recent.at(-1)
  if (last === 'missed') return Math.max(0, level - 1)
  const streak = recent.slice(-3)
  if (streak.length === 3 && streak.every((o) => o === 'first'))
    return Math.min(levels - 1, level + 1)
  return level
}

/** What phase 1 knows about a skill: results of whole problems and of explanations. */
export interface SkillRecord {
  readonly firstTry: number
  readonly problems: number
  readonly lastFailed: boolean
  /** Times a student opened this skill's sub-step although it counted as known (PLAN.md 7.3: review signal). */
  readonly expandedWhileKnown: number
}

const EMPTY: SkillRecord = { firstTry: 0, problems: 0, lastFailed: false, expandedWhileKnown: 0 }

/** A skill counts as known after three first-try successes and no failure since. */
export function isKnown(record: SkillRecord | undefined): boolean {
  return record !== undefined && record.firstTry >= 3 && !record.lastFailed
}

/**
 * A sub-step opens by itself unless its skill counts as known, and only on the
 * first level: deeper sub-steps wait for a tap, or a new student would get
 * every step of every sub-skill at once. The student can always toggle them.
 */
export function opensByItself(record: SkillRecord | undefined, depth = 0): boolean {
  return depth === 0 && !isKnown(record)
}

export function recordOutcome(record: SkillRecord | undefined, outcome: Outcome): SkillRecord {
  const r = record ?? EMPTY
  return {
    ...r,
    problems: r.problems + 1,
    firstTry: r.firstTry + (outcome === 'first' ? 1 : 0),
    lastFailed: outcome === 'missed',
  }
}

export function recordExpansion(record: SkillRecord | undefined): SkillRecord {
  const r = record ?? EMPTY
  return isKnown(r) ? { ...r, expandedWhileKnown: r.expandedWhileKnown + 1 } : r
}

/**
 * Records of the running app session, per profile and skill. Kept in memory
 * only: phase 2 stores the learner model in the profile.
 */
export function createSkillRecords() {
  const records = new Map<string, SkillRecord>()
  const listeners = new Set<() => void>()
  let version = 0
  const key = (profile: string, skill: string) => `${profile} ${skill}`
  const set = (profile: string, skill: string, record: SkillRecord) => {
    records.set(key(profile, skill), record)
    version++
    listeners.forEach((l) => l())
  }
  return {
    get: (profile: string, skill: string) => records.get(key(profile, skill)),
    outcome: (profile: string, skill: string, outcome: Outcome) =>
      set(profile, skill, recordOutcome(records.get(key(profile, skill)), outcome)),
    expanded: (profile: string, skill: string) => {
      const record = records.get(key(profile, skill))
      if (isKnown(record)) set(profile, skill, recordExpansion(record))
    },
    subscribe: (listener: () => void) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    version: () => version,
  }
}

export type SkillRecords = ReturnType<typeof createSkillRecords>

export const skillRecords: SkillRecords = createSkillRecords()

/** Problems per round; the ring shows progress through it. */
export const ROUND = 10
