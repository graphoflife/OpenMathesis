/**
 * A content pack's outline: what the engine and the overview pages need
 * without running a generator (areas, topics, skills, and per generator its
 * levels and answer format). The app starts from the outlines and loads the
 * generators, lessons and messages only when a screen needs them
 * (docs/architecture/app.md, "Content loading"). A pack can ship its outline
 * precomputed (`omp outline`); `outlineOf` computes it from the pack.
 */
import { deckOutline, type DeckOutline } from './deck.ts'
import { generateInstance } from './instance.ts'
import { packLocale } from './language.ts'
import { createToolkit, type Toolkit } from './toolkit.ts'
import type { AnyGenerator, LevelDef, PackDef } from './types.ts'

export interface GeneratorOutline {
  readonly id: string
  readonly skill: string
  /** Difficulty offset per level, and whether the level is beyond the core requirement. */
  readonly levels: readonly { readonly b: number; readonly extended: boolean }[]
  /** Input kind of its problems (`number`, `fraction`, `choice`, …), read from a sample problem. */
  readonly format: string
  /** Number of options when the answer is a single choice. */
  readonly choices?: number
  /** True when instances name a fact (`GeneratorDef.fact`). */
  readonly facts: boolean
}

export interface PackOutline extends Pick<
  PackDef,
  'id' | 'version' | 'subject' | 'names' | 'areas' | 'topics' | 'skills'
> {
  readonly generators: readonly GeneratorOutline[]
  /** The decks' card ids by skill and topic, for the overview pages (cards collected). */
  readonly decks?: readonly DeckOutline[]
  /** The skills that have a lesson: the engine shows it before their first item (PLAN.md 18 B). */
  readonly lessons?: readonly string[]
}

/** One generator's outline; the input kind is read from a sample at its first level. */
export function generatorOutline(gen: AnyGenerator, t: Toolkit): GeneratorOutline {
  const sample = generateInstance(gen, 0, `format:${gen.id}`)
  const input = gen.render(sample.data, t).input
  return {
    id: gen.id,
    skill: gen.skill,
    levels: (gen.levels as readonly LevelDef[]).map((l) => ({
      b: l.b,
      extended: l.extended === true,
    })),
    format: input.kind,
    ...(input.kind === 'choice' ? { choices: input.options.length } : {}),
    facts: typeof gen.fact === 'function',
  }
}

export function outlineOf(pack: PackDef): PackOutline {
  const t = createToolkit(packLocale(pack, 'en'), pack.messages)
  return {
    id: pack.id,
    version: pack.version,
    subject: pack.subject,
    names: pack.names,
    areas: pack.areas,
    topics: pack.topics,
    skills: pack.skills,
    generators: pack.generators.map((gen) => generatorOutline(gen, t)),
    ...(pack.decks?.length ? { decks: pack.decks.map(deckOutline) } : {}),
    ...(pack.lessons.length ? { lessons: [...new Set(pack.lessons.map((l) => l.skill))] } : {}),
  }
}
