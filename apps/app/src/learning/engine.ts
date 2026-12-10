/**
 * The app's side of the learning engine (docs/architecture/engine.md): the
 * curriculum of the installed packs from their outlines, the clock and the
 * local day. The problem instance for each of the engine's choices and the
 * attempt the engine learns from need the generators: learning/packContent.ts.
 * The engine itself is pure; time and randomness enter here.
 */
import { createRng, FREE_YEAR, LAST_SCHOOL_YEAR } from '@openmathesis/core'
import {
  curriculumFromOutlines,
  type Curriculum,
  type EngineContext,
  type Result,
} from '@openmathesis/engine'
import type { Instance, PackOutline, SkillDef, TopicDef, UseDef } from '@openmathesis/pack-sdk'
import { subjectById } from '@openmathesis/subjects'
import { contentOutlines, installedPacks } from '../content.ts'

/**
 * The outlines of the installed content packs (areas, topics, skills, the
 * generators' levels): enough for the overview pages and the engine. The
 * generators, lessons and messages load with the screens that use them
 * (learning/packContent.ts).
 */
export const OUTLINES: readonly PackOutline[] = contentOutlines()

const SKILLS: ReadonlyMap<string, SkillDef> = new Map(
  OUTLINES.flatMap((pack) => pack.skills.map((s) => [s.id, s] as const)),
)

/** A skill's definition (names, kind) from the installed packs. */
export function skillDef(id: string): SkillDef | undefined {
  return SKILLS.get(id)
}

/**
 * The cards that suit a school year; when none does, all of them (a teacher,
 * or a topic whose cards are for other years).
 */
export function usesForYear(uses: readonly UseDef[], year: number | undefined): readonly UseDef[] {
  if (year === undefined) return uses
  const suited = uses.filter((u) => u.years[0] <= year && year <= u.years[1])
  return suited.length ? suited : uses
}

const TOPICS: ReadonlyMap<string, TopicDef> = new Map(
  OUTLINES.flatMap((pack) => pack.topics.map((t) => [t.id, t] as const)),
)

/** A topic's definition (names, icon, years) from the installed packs. */
export function topicDef(id: string): TopicDef | undefined {
  return TOPICS.get(id)
}

export type AreaDef = PackOutline['areas'][number]

/**
 * A subject's areas with their topics, in pack order; topics by school year
 * within an area. A pack may add topics to another pack's area (a chapter
 * for mathematics).
 */
export function subjectContent(subject: string): { area: AreaDef; topics: TopicDef[] }[] {
  const packs = OUTLINES.filter((pack) => pack.subject === subject)
  const areas = new Map<string, AreaDef>()
  for (const pack of packs)
    for (const area of pack.areas) if (!areas.has(area.id)) areas.set(area.id, area)
  const topics = packs.flatMap((p) => p.topics)
  return [...areas.values()].map((area) => ({
    area,
    topics: topics
      .filter((t) => t.area === area.id)
      .toSorted((a, b) => a.years[0] - b.years[0] || a.years[1] - b.years[1]),
  }))
}

/** The subject a topic belongs to. */
export function subjectOfTopic(id: string): string | undefined {
  return OUTLINES.find((pack) => pack.topics.some((t) => t.id === id))?.subject
}

let curriculum: Curriculum | undefined

/** Built on first use from the outlines (no generator runs). */
export function getCurriculum(): Curriculum {
  curriculum ??= curriculumFromOutlines(OUTLINES)
  return curriculum
}

const MS_PER_DAY = 86_400_000

/** Days since 1970-01-01 in the device's time zone: a new day starts at local midnight. */
export function localDay(ms: number): number {
  const d = new Date(ms)
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / MS_PER_DAY)
}

/**
 * Areas of subjects with their own levels (CEFR for Dutch): the engine treats them as free of the
 * school year, so a year-5 profile learns Dutch like a profile without a school year (user,
 * 2026-12-07).
 */
let freeAreasCache: { key: string; areas: ReadonlySet<string> } | undefined
function freeAreas(): ReadonlySet<string> {
  const packs = installedPacks()
  const key = packs.map((p) => p.id).join(' ')
  if (freeAreasCache?.key !== key) {
    const areas = new Set(
      packs.filter((p) => subjectById(p.subject)?.levels).flatMap((p) => p.areas.map((a) => a.id)),
    )
    freeAreasCache = { key, areas }
  }
  return freeAreasCache.areas
}

export function engineContext(schoolYear: number, now: number = Date.now()): EngineContext {
  // Without a school year the engine gets the oldest year for fluency and target success.
  if (schoolYear === FREE_YEAR) {
    return { now, day: localDay(now), schoolYear: LAST_SCHOOL_YEAR, free: true }
  }
  return { now, day: localDay(now), schoolYear, freeAreas: freeAreas() }
}

/** The engine's areas of a subject (all installed packs for it). */
export function subjectAreas(subject: string): string[] {
  return [
    ...new Set(
      installedPacks()
        .filter((p) => p.subject === subject)
        .flatMap((p) => p.areas.map((a) => a.id)),
    ),
  ]
}

/** How many recent problems a new one should differ from. */
export const NO_REPEAT = 3

/** What happened on the problem screen, in the terms of `Attempt`. */
export interface ProblemResult {
  readonly result: Result
  /** Hints seen before the problem was over. */
  readonly hints: number
  /** The student opened the worked solution themselves before the problem was over. */
  readonly solution: boolean
  /** Time to the first answer, ms. */
  readonly ms: number
  /** Misconception tag of the first wrong answer. */
  readonly bug?: string
  /** Calibration: ended with "Not learned yet". */
  readonly notLearned?: boolean
  /** Shown as multiple choice. */
  readonly choice?: boolean
}

/** Share of problems shown as multiple choice where that is possible. */
export const CHOICE_SHARE = 0.3

/**
 * Whether a problem is offered as multiple choice instead of the keypad
 * (user feedback 2026-12-05): now and then, decided by the problem's seed so
 * it is the same after a reload. Never for facts (they train recall) and
 * never in calibration (a guess would place the student wrongly).
 */
export function offerChoice(instance: Instance, skill: string, calibration = false): boolean {
  if (calibration || skillDef(skill)?.kind === 'fact') return false
  return createRng(`answer-mode:${instance.seed}`).chance(CHOICE_SHARE)
}

/** The skills of a subject whose generators name facts (words, cards, number facts). */
export function factSkillsOf(subject: string): string[] {
  const curriculum = getCurriculum()
  return curriculum.skillOrder.filter((id) => {
    const info = curriculum.skills.get(id)!
    return (
      subjectOfTopic(info.topic) === subject &&
      info.generators.some((g) => curriculum.generators.get(g)?.facts)
    )
  })
}
