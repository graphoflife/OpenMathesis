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
import { nlPack } from '@openmathesis/pack-nl-de'
import { LOCALES, type Locale } from '@openmathesis/core'
import {
  config,
  factKey,
  pickFact,
  type Attempt,
  type Choice,
  type EngineContext,
  type LearnerState,
  type SessionState,
} from '@openmathesis/engine'
import {
  createToolkit,
  deckGeneratorId,
  generateInstance,
  generatorIndex,
  packLocale,
  usableLevel,
  type AnyGenerator,
  type DeckDef,
  type Instance,
  type LessonDef,
  type Messages,
  type PackDef,
  type PackLanguage,
  type SummaryDef,
  type Toolkit,
  type UseDef,
} from '@openmathesis/pack-sdk'
import { BUILT_IN_PACKS, importedContentPacks } from '../content.ts'
import { NO_REPEAT, type ProblemResult } from './engine.ts'

/**
 * Content packs with their generators: the built-in ones and the imported ones
 * (registered before this module loads, see packs/startup.ts).
 */
const FULL = new Map([mathPack, sek2Pack, nmgPack, nlPack].map((p) => [p.id, p]))
export const CONTENT_PACKS: readonly PackDef[] = [
  ...BUILT_IN_PACKS.map((b) => FULL.get(b.outline.id)!),
  ...importedContentPacks(),
]

/**
 * The messages of every installed pack in one catalog per locale. Packs keep
 * their keys apart by prefix; if two packs define the same key, the one
 * loaded first (the built-in pack) wins. A pack written in fewer locales
 * fills the other catalogs with its first locale's messages (`packLocale`).
 */
const MESSAGES: Messages = Object.fromEntries(
  LOCALES.map((l) => [
    l,
    Object.assign(
      {},
      ...[...CONTENT_PACKS].reverse().map((p) => p.messages[packLocale(p, l)] ?? {}),
    ) as Record<string, string>,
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

const PACK_OF_GENERATOR: ReadonlyMap<string, PackDef> = new Map(
  CONTENT_PACKS.flatMap((pack) => pack.generators.map((g) => [g.id, pack] as const)),
)

/** The pack a generator belongs to. */
export const packOfGenerator = (id: string): PackDef | undefined => PACK_OF_GENERATOR.get(id)

/**
 * The toolkit for a generator's texts: the app's locale, or the pack's own
 * when the pack is not written in it (a German-only Dutch course shows German
 * in every app language). Its `locale` is the language of the texts.
 */
export function toolkitFor(generator: string, locale: Locale): Toolkit {
  const pack = packOfGenerator(generator)
  return contentToolkit(pack ? packLocale(pack, locale) : locale)
}

/** The language a generator's pack teaches, if it is a language pack (`PackDef.language`). */
export const languageOf = (generator: string): PackLanguage | undefined =>
  packOfGenerator(generator)?.language

const DECK_GENERATORS: ReadonlySet<string> = new Set(
  CONTENT_PACKS.flatMap((pack) => (pack.decks ?? []).map(deckGeneratorId)),
)

/**
 * Whether a new fact of this generator is shown before it is asked ("Neues Wort", PLAN.md phase
 * 18 C): words of a language pack and the cards of a deck. Number facts are asked at once.
 */
export const introducesFacts = (generator: string): boolean =>
  languageOf(generator) !== undefined || DECK_GENERATORS.has(generator)

/**
 * The generator and level to ask for an engine choice on this device: the
 * choice itself, or, when its level needs something the device lacks (a voice
 * for listening items), the nearest usable level of the same generator, else
 * of another generator of the skill. Unchanged when nothing works.
 */
export function usableChoice<C extends Pick<Choice, 'skill' | 'generator' | 'level'>>(
  choice: C,
  hasVoice: (lang: string) => boolean,
): C {
  const gen = GENERATORS.get(choice.generator)
  if (!gen) return choice
  const level = usableLevel(gen, choice.level, hasVoice)
  if (level !== undefined) return level === choice.level ? choice : { ...choice, level }
  for (const other of GENERATORS.values()) {
    if (other.skill !== choice.skill || other === gen) continue
    const at = usableLevel(other, Math.min(choice.level, other.levels.length - 1), hasVoice)
    if (at !== undefined) return { ...choice, generator: other.id, level: at }
  }
  return choice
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
 * The problem for an engine choice. For a fact the engine named (a due or
 * relearned word, words.ts), the instance that asks it; for a new fact, one
 * the learner has not met; else, as a fallback, the weakest of a dozen drawn
 * (PLAN.md 8.2). Otherwise a fresh instance that differs from the recent ones.
 */
export function instanceFor(
  choice: Pick<Choice, 'skill' | 'generator' | 'level' | 'fact'>,
  learner: LearnerState | undefined,
  recent: readonly Instance[],
  newSeed: () => string,
  at: number,
  session?: Pick<SessionState, 'relearn'>,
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
  const wanted = choice.fact?.fact
  if (wanted !== undefined) {
    for (let i = 0; i < config.FACT_SEARCH; i++) {
      const instance = generateInstance(gen, choice.level, newSeed())
      if (gen.fact(instance.data) === wanted) return instance
    }
  }
  const candidates = Array.from({ length: config.FACT_CANDIDATES }, fresh)
  const facts = candidates.map((c) => gen.fact?.(c.data))
  if (choice.fact?.reason === 'new') {
    const i = facts.findIndex(
      (f) => f !== undefined && isNewFact(choice.skill, f, learner, session),
    )
    if (i >= 0) return candidates[i]!
  }
  return candidates[pickFact(learner, choice.skill, facts, at)]!
}

/** A fact the learner has never answered and the session is not relearning. */
export function isNewFact(
  skill: string,
  fact: string,
  learner: LearnerState,
  session?: Pick<SessionState, 'relearn'>,
): boolean {
  return (
    learner.facts[factKey(skill, fact)] === undefined &&
    !(session?.relearn ?? []).some((r) => r.skill === skill && r.fact === fact)
  )
}

/** The fact a new-fact instance should introduce first, if it does (`introducesFacts`). */
export function factToIntroduce(
  choice: Pick<Choice, 'skill' | 'generator' | 'fact'>,
  instance: Instance,
  learner: LearnerState,
  session: Pick<SessionState, 'relearn'>,
): string | undefined {
  if (choice.fact?.reason !== 'new' || !introducesFacts(instance.generator)) return undefined
  const fact = GENERATORS.get(instance.generator)?.fact?.(instance.data)
  return fact !== undefined && isNewFact(choice.skill, fact, learner, session) ? fact : undefined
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
