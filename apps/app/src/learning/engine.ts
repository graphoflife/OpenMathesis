/**
 * The app's side of the learning engine (docs/architecture/engine.md): the
 * curriculum of the installed packs, the clock and the local day, the problem
 * instance for each of the engine's choices, and the attempt the engine
 * learns from. The engine itself is pure; time and randomness enter here.
 */
import { createRng, FREE_YEAR, LAST_SCHOOL_YEAR, LOCALES, type Locale } from '@openmathesis/core'
import {
  config,
  curriculumFromPacks,
  pickFact,
  type Attempt,
  type Choice,
  type Curriculum,
  type EngineContext,
  type LearnerState,
  type Result,
} from '@openmathesis/engine'
import {
  createToolkit,
  generateInstance,
  generatorIndex,
  type AnyGenerator,
  type Instance,
  type LessonDef,
  type Messages,
  type PackDef,
  type SkillDef,
  type SummaryDef,
  type Toolkit,
  type TopicDef,
  type UseDef,
} from '@openmathesis/pack-sdk'
import { contentPacks, installedPacks } from '../content.ts'

/**
 * Content packs with their generators: the built-in ones and the imported ones
 * (registered before this module loads, see packs/startup.ts).
 */
export const CONTENT_PACKS: readonly PackDef[] = contentPacks()

/**
 * The messages of every installed pack in one catalog per locale. Packs keep
 * their keys apart by prefix; if two packs define the same key, the one
 * loaded first (the built-in pack) wins.
 */
const MESSAGES: Messages = Object.fromEntries(
  LOCALES.map((l) => [
    l,
    Object.assign({}, ...[...CONTENT_PACKS].reverse().map((p) => p.messages[l] ?? {})) as Record<
      string,
      string
    >,
  ]),
) as unknown as Messages

/** The merged messages of every installed content pack (the world adds its own to these). */
export const contentMessages = (): Messages => MESSAGES

const toolkits = new Map<Locale, Toolkit>()

/** The toolkit that formats texts of every installed pack (screens use it for prompts, hints, cards). */
export function contentToolkit(locale: Locale): Toolkit {
  let t = toolkits.get(locale)
  if (!t) toolkits.set(locale, (t = createToolkit(locale, MESSAGES)))
  return t
}

export const GENERATORS: ReadonlyMap<string, AnyGenerator> = new Map(
  CONTENT_PACKS.flatMap((pack) => [...generatorIndex(pack)]),
)

const SKILLS: ReadonlyMap<string, SkillDef> = new Map(
  CONTENT_PACKS.flatMap((pack) => pack.skills.map((s) => [s.id, s] as const)),
)

/** A skill's definition (names, kind) from the installed packs. */
export function skillDef(id: string): SkillDef | undefined {
  return SKILLS.get(id)
}

/** The lesson of a skill, if a pack has one. */
export function lessonFor(skill: string): LessonDef | undefined {
  for (const pack of CONTENT_PACKS) {
    const lesson = pack.lessons.find((l) => l.skill === skill)
    if (lesson) return lesson
  }
  return undefined
}

/** Every lesson of the given skills, in that order: the topic page's theory to look at. */
export function lessonsFor(skills: readonly string[]): LessonDef[] {
  const lessons = CONTENT_PACKS.flatMap((pack) => pack.lessons)
  return skills.flatMap((skill) => lessons.filter((l) => l.skill === skill))
}

/** A topic's summary, its theory to look at (PLAN.md section 12). */
export function summaryFor(topic: string): SummaryDef | undefined {
  for (const pack of CONTENT_PACKS) {
    const summary = pack.summaries?.find((s) => s.topic === topic)
    if (summary) return summary
  }
  return undefined
}

/** The "Wozu?" cards of a topic, in pack order. */
export function usesFor(topic: string): UseDef[] {
  return CONTENT_PACKS.flatMap((pack) => pack.uses ?? []).filter((u) => u.topic === topic)
}

/** Every "Wozu?" card of a subject, for "Where maths is used". */
export function subjectUses(subject: string): UseDef[] {
  return CONTENT_PACKS.filter((pack) => pack.subject === subject).flatMap((pack) => pack.uses ?? [])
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
  CONTENT_PACKS.flatMap((pack) => pack.topics.map((t) => [t.id, t] as const)),
)

/** A topic's definition (names, icon, years) from the installed packs. */
export function topicDef(id: string): TopicDef | undefined {
  return TOPICS.get(id)
}

export type AreaDef = PackDef['areas'][number]

/**
 * A subject's areas with their topics, in pack order; topics by school year
 * within an area. A pack may add topics to another pack's area (a chapter
 * for mathematics).
 */
export function subjectContent(subject: string): { area: AreaDef; topics: TopicDef[] }[] {
  const packs = CONTENT_PACKS.filter((pack) => pack.subject === subject)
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
  return CONTENT_PACKS.find((pack) => pack.topics.some((t) => t.id === id))?.subject
}

let curriculum: Curriculum | undefined

/** Built on first use: it renders one sample per generator to learn its input format. */
export function getCurriculum(): Curriculum {
  curriculum ??= curriculumFromPacks(CONTENT_PACKS)
  return curriculum
}

const MS_PER_DAY = 86_400_000

/** Days since 1970-01-01 in the device's time zone: a new day starts at local midnight. */
export function localDay(ms: number): number {
  const d = new Date(ms)
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / MS_PER_DAY)
}

export function engineContext(schoolYear: number, now: number = Date.now()): EngineContext {
  // Without a school year the engine gets the oldest year for fluency and target success.
  if (schoolYear === FREE_YEAR) {
    return { now, day: localDay(now), schoolYear: LAST_SCHOOL_YEAR, free: true }
  }
  return { now, day: localDay(now), schoolYear }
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

/**
 * The problem for an engine choice. For a skill of facts, a dozen candidates
 * are drawn and the weakest fact is asked (PLAN.md 8.2); otherwise a fresh
 * instance that differs from the recent ones. `seed` makes it reproducible
 * (a teacher's fixed seed); without it, `newSeed` draws.
 */
export function instanceFor(
  choice: Pick<Choice, 'skill' | 'generator' | 'level'>,
  learner: LearnerState | undefined,
  recent: readonly Instance[],
  newSeed: () => string,
  at: number,
): Instance {
  const gen = GENERATORS.get(choice.generator)
  if (!gen) throw new Error(`Unknown generator ${choice.generator}`)
  const seen = new Set(recent.slice(-NO_REPEAT).map((i) => JSON.stringify(i.data)))
  const fresh = () => {
    let instance = generateInstance(gen, choice.level, newSeed())
    for (let i = 0; i < 8 && seen.has(JSON.stringify(instance.data)); i++) {
      instance = generateInstance(gen, choice.level, newSeed())
    }
    return instance
  }
  if (!gen.fact || !learner) return fresh()
  const candidates = Array.from({ length: config.FACT_CANDIDATES }, fresh)
  const facts = candidates.map((c) => gen.fact?.(c.data))
  return candidates[pickFact(learner, choice.skill, facts, at)]!
}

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

export function attemptOf(
  instance: Instance,
  skill: string,
  outcome: ProblemResult,
  ctx: EngineContext,
): Attempt {
  const gen = GENERATORS.get(instance.generator)
  const fact = gen?.fact?.(instance.data)
  return {
    skill,
    generator: instance.generator,
    level: instance.level,
    at: ctx.now,
    day: ctx.day,
    ms: outcome.ms,
    result: outcome.result,
    hints: outcome.hints,
    solution: outcome.solution,
    ...(outcome.bug ? { bug: outcome.bug } : {}),
    ...(fact ? { fact } : {}),
    ...(outcome.notLearned ? { notLearned: true } : {}),
    ...(outcome.choice ? { format: 'choice' } : {}),
  }
}
