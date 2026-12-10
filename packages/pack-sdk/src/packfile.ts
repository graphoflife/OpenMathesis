/**
 * The content pack file (PLAN.md section 13, spec: docs/specs/pack-format.md).
 *
 * A built content pack is one JSON document: the curriculum (areas, topics,
 * skills), the generators' metadata, messages, and lessons, summaries and
 * "Wozu?" cards already rendered for every locale (they are pure functions of
 * the locale, so they become data at build time). The generators' code is one
 * script (`code`) that runs in a sandbox (`@openmathesis/pack-host`), or is
 * replaced by pre-generated instances (`pregen`) where code may not run.
 *
 * Here: the format, `packFileOf` (build time) and the guest side of the
 * sandbox (`guestDispatch`, which the pack's script carries). Reading a file
 * back, pre-generating and checking are the host's: `@openmathesis/pack-host/file`.
 */
import { LOCALES, type Locale, type LocalizedText } from '@openmathesis/core'
import { generateInstance, generatorIndex } from './instance.ts'
import { packLocale } from './language.ts'
import { createToolkit, type Toolkit } from './toolkit.ts'
import type {
  LessonCard,
  LessonDef,
  LevelDef,
  Messages,
  PackDef,
  SummaryBlock,
  SummaryDef,
  UseCard,
  UseDef,
} from './types.ts'

export const PACK_FORMAT = 'openmathesis-pack'
export const PACK_FORMAT_VERSION = 1
/** Version of the generator interface a pack's code is written against. */
export const ENGINE_API = 1

export const PACK_LIMITS = {
  /** The whole file, as text. */
  fileBytes: 12 * 1024 * 1024,
  codeBytes: 4 * 1024 * 1024,
  skills: 2000,
  generators: 2000,
} as const

/** Optional generator functions; the file says which ones a generator has. */
export const OPTIONAL_METHODS = ['bugs', 'hints', 'feedback', 'fact', 'check'] as const
export type OptionalMethod = (typeof OPTIONAL_METHODS)[number]
export type RemoteMethod = 'answer' | 'render' | 'explain' | OptionalMethod

export interface GeneratorMeta {
  readonly id: string
  readonly skill: string
  readonly levels: readonly LevelDef[]
  readonly printable?: boolean
  readonly has: readonly OptionalMethod[]
}

/** Pre-generated instances of one generator (for devices that run no pack code). */
export interface PregenTable {
  /** Per level: the data of each instance. */
  readonly instances: readonly (readonly unknown[])[]
  /** Results by `stableKey(data)`: one entry per instance, plus sub-step data of other generators. */
  readonly views: Readonly<Record<string, PregenView>>
}

export interface PregenView {
  readonly answer: unknown
  readonly bugs?: unknown
  readonly fact?: unknown
  readonly render: Readonly<Partial<Record<Locale, unknown>>>
  readonly explain: Readonly<Partial<Record<Locale, unknown>>>
  readonly hints?: Readonly<Partial<Record<Locale, unknown>>>
  /** Feedback by bug tag, per locale. */
  readonly feedback?: Readonly<Record<string, Readonly<Partial<Record<Locale, unknown>>>>>
}

/** The fields of a pack that are plain data already: they go into the file and back as they are. */
type PackData = Omit<PackDef, 'generators' | 'lessons' | 'summaries' | 'uses'>

/** Lessons, summaries and uses with their texts rendered for every locale. */
type Rendered<Def, Fn extends keyof Def, Field extends string, T> = Omit<Def, Fn> & {
  readonly [K in Field]: Readonly<Record<Locale, T>>
}

export interface PackFile extends PackData {
  readonly format: typeof PACK_FORMAT
  readonly formatVersion: 1
  readonly engineApi: 1
  readonly license: string
  readonly author?: string
  readonly description?: LocalizedText
  /** Packs this one builds on (areas, prerequisites): id and lowest version. */
  readonly requires?: readonly { readonly id: string; readonly version: string }[]
  readonly generators: readonly GeneratorMeta[]
  readonly lessons: readonly Rendered<LessonDef, 'cards', 'cards', readonly LessonCard[]>[]
  readonly summaries: readonly Rendered<SummaryDef, 'blocks', 'blocks', readonly SummaryBlock[]>[]
  readonly uses: readonly Rendered<UseDef, 'card', 'cards', UseCard>[]
  /** Theory notes by topic folder (PLAN.md 7.8), Markdown. */
  readonly theory?: Readonly<Record<string, string>>
  /** The generators as one script for the sandbox (see `serveGenerators`). */
  readonly code?: string
  readonly pregen?: Readonly<Record<string, PregenTable>>
}

/** JSON with object keys sorted: the same value always gives the same string. */
export function stableKey(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(stableKey).join(',')}]`
  if (value !== null && typeof value === 'object') {
    const entries = Object.entries(value as Record<string, unknown>)
      .filter(([, v]) => v !== undefined)
      .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
    return `{${entries.map(([k, v]) => `${JSON.stringify(k)}:${stableKey(v)}`).join(',')}}`
  }
  return JSON.stringify(value)
}

/** Rendered once per locale; a pack written in fewer locales renders those in its first one. */
const perLocale = <T>(f: (t: Toolkit) => T, pack: PackDef): Record<Locale, T> =>
  Object.fromEntries(
    LOCALES.map((l) => [l, f(createToolkit(packLocale(pack, l), pack.messages))]),
  ) as Record<Locale, T>

export interface PackFileOptions {
  readonly license: string
  readonly author?: string
  readonly description?: LocalizedText
  readonly requires?: PackFile['requires']
  readonly theory?: Readonly<Record<string, string>>
  readonly code?: string
  readonly pregen?: Readonly<Record<string, PregenTable>>
}

const json = <T>(x: T): T => JSON.parse(JSON.stringify(x)) as T

/**
 * The file for a pack: everything that is a function of the locale is rendered
 * here; every other field of the pack is copied as it is, so a new plain field
 * reaches the file without a change here.
 */
export function packFileOf(pack: PackDef, options: PackFileOptions): PackFile {
  const { generators, lessons, summaries = [], uses = [], decks, ...data } = pack
  const { requires, ...rest } = options
  return {
    format: PACK_FORMAT,
    formatVersion: 1,
    engineApi: 1,
    ...json(data),
    ...rest,
    ...(requires?.length ? { requires } : {}),
    ...(decks?.length ? { decks: json(decks) } : {}),
    generators: generators.map((g) => ({
      id: g.id,
      skill: g.skill,
      levels: json(g.levels),
      ...(g.printable === false ? { printable: false } : {}),
      has: OPTIONAL_METHODS.filter((m) => typeof g[m] === 'function'),
    })),
    // `json` drops the functions; their output per locale takes their place.
    lessons: lessons.map((l) => ({ ...json(l), cards: json(perLocale((t) => l.cards(t), pack)) })),
    summaries: summaries.map((s) => ({
      ...json(s),
      blocks: json(perLocale((t) => s.blocks(t), pack)),
    })),
    uses: uses.map((u) => ({ ...json(u), cards: json(perLocale((t) => u.card(t), pack)) })),
  }
}

// Inside the sandbox ------------------------------------------------------------------

export interface GuestRequest {
  readonly generator: string
  /** `generate` or one of the generator's functions. */
  readonly method: 'generate' | RemoteMethod
  readonly level?: number
  readonly seed?: string
  readonly data?: unknown
  readonly locale?: Locale
  readonly arg?: unknown
}

export type GuestReply = { readonly ok: unknown } | { readonly error: string }

/**
 * The function a pack's script exposes to its host: one JSON request in, one
 * JSON reply out. Built into the pack script by `omp pack build`; it uses the
 * same `generateInstance` and toolkit as the app, so a sandboxed generator
 * gives exactly the instances it gives when imported directly.
 *
 * The message catalogs are not in the script (`omp pack build` leaves the
 * pack's `messages*.ts` modules out): the host passes the file's `messages`
 * one locale at a time as `globalThis.__ompMessages[locale]` before the first
 * request in that locale. Without them the pack's own messages are used.
 */
export function guestDispatch(pack: PackDef): (request: string) => string {
  const generators = generatorIndex(pack)
  const toolkits = new Map<Locale, Toolkit>()
  const toolkit = (locale: Locale = 'en') => {
    let t = toolkits.get(locale)
    if (!t) {
      const host = (globalThis as { __ompMessages?: Messages }).__ompMessages
      const shown = packLocale(pack, locale)
      t = createToolkit(shown, host?.[shown] ? host : pack.messages)
      toolkits.set(locale, t)
    }
    return t
  }
  const run = (r: GuestRequest): unknown => {
    const gen = generators.get(r.generator)
    if (!gen) throw new Error(`unknown generator ${r.generator}`)
    let t: Toolkit | undefined
    const say = () => (t ??= toolkit(r.locale))
    switch (r.method) {
      case 'generate':
        return generateInstance(gen, r.level ?? 0, r.seed ?? '').data
      case 'answer':
        return gen.answer(r.data)
      case 'render':
        return gen.render(r.data, say())
      case 'explain':
        return gen.explain(r.data, say())
      case 'bugs':
        return gen.bugs?.(r.data) ?? []
      case 'hints':
        return gen.hints?.(r.data, say()) ?? []
      case 'fact':
        return gen.fact?.(r.data) ?? null
      case 'feedback':
        return gen.feedback?.(String(r.arg), r.data, say()) ?? null
      case 'check': {
        const level = gen.levels[Number(r.arg)]
        return level ? (gen.check?.(r.data, level) ?? []) : ['unknown level']
      }
    }
  }
  return (request) => {
    try {
      const value = run(JSON.parse(request) as GuestRequest)
      return JSON.stringify({ ok: value ?? null })
    } catch (e) {
      return JSON.stringify({ error: e instanceof Error ? e.message : String(e) })
    }
  }
}

/** Reads a guest reply; throws the guest's error. */
export function readGuestReply(reply: string): unknown {
  const r = JSON.parse(reply) as GuestReply
  if ('error' in r) throw new Error(r.error)
  // `null` stands for "no value" (no fact, no feedback).
  return r.ok === null ? undefined : r.ok
}
