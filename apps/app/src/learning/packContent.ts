/**
 * The content of the installed packs: generators, lessons, summaries, "Wozu?"
 * cards, decks and messages. Only the screens that show them import this module
 * (practice, topic, summary, uses, cards, world, teacher), so the mathematics pack
 * loads with the first of them and not with the app's shell; App.tsx starts
 * loading it in the background after the first screen is shown.
 * docs/architecture/app.md, "Content loading".
 */
import { mathPack } from '@openmathesis/pack-math-ch'
import { sek2Pack } from '@openmathesis/pack-math-ch-sek2'
import { nmgPack } from '@openmathesis/pack-nmg-ch'
import { LOCALES, type Locale } from '@openmathesis/core'
import {
  config,
  pickFact,
  type Attempt,
  type Choice,
  type EngineContext,
  type LearnerState,
} from '@openmathesis/engine'
import {
  createToolkit,
  generateInstance,
  generatorIndex,
  type AnyGenerator,
  type DeckDef,
  type Instance,
  type LessonDef,
  type Messages,
  type PackDef,
  type SummaryDef,
  type Toolkit,
  type UseDef,
} from '@openmathesis/pack-sdk'
import { importedContentPacks } from '../content.ts'
import { NO_REPEAT, type ProblemResult } from './engine.ts'

/**
 * Content packs with their generators: the built-in ones and the imported ones
 * (registered before this module loads, see packs/startup.ts).
 */
export const CONTENT_PACKS: readonly PackDef[] = [
  mathPack,
  sek2Pack,
  nmgPack,
  ...importedContentPacks(),
]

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

/** The deck of cards (Lernkarten) of a topic, if it has one. */
export function deckFor(topic: string): DeckDef | undefined {
  for (const pack of CONTENT_PACKS) {
    const deck = pack.decks?.find((d) => d.topic === topic)
    if (deck) return deck
  }
  return undefined
}

/** Every "Wozu?" card of a subject, for "Where maths is used". */
export function subjectUses(subject: string): UseDef[] {
  return CONTENT_PACKS.filter((pack) => pack.subject === subject).flatMap((pack) => pack.uses ?? [])
}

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
