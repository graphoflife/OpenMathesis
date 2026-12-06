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
 * On the device, `packFromFile` turns the file back into a `PackDef` whose
 * generators call a `GeneratorRuntime` (the sandbox or the pregen tables), so
 * the engine, the app and the validator treat imported packs like built-in ones.
 */
import {
  createRng,
  LOCALES,
  type AreaDef,
  type Locale,
  type LocalizedText,
} from '@openmathesis/core'
import { generateInstance, generatorIndex, isPlainJson } from './instance.ts'
import { packLocale } from './language.ts'
import { createToolkit, type Toolkit } from './toolkit.ts'
import type {
  AnyGenerator,
  CardDef,
  DeckDef,
  LessonCard,
  LevelDef,
  Messages,
  PackDef,
  PackLanguage,
  SkillDef,
  SummaryBlock,
  TopicDef,
  UseCard,
  UseField,
  UsePerspective,
} from './types.ts'

export const PACK_FORMAT = 'openmathesis-pack'
export const PACK_FORMAT_VERSION = 1
/** Version of the generator interface a pack's code is written against. */
export const ENGINE_API = 1

/** Licences a content pack may carry (permissive only, PLAN.md principle 9). */
export const PACK_LICENSES = [
  'MIT',
  'Apache-2.0',
  'BSD-2-Clause',
  'BSD-3-Clause',
  'ISC',
  '0BSD',
  'CC0-1.0',
  'CC-BY-4.0',
  'Unlicense',
] as const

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

export interface PackFile {
  readonly format: typeof PACK_FORMAT
  readonly formatVersion: 1
  readonly engineApi: 1
  readonly kind: 'content'
  readonly id: string
  readonly version: string
  readonly subject: string
  readonly names: LocalizedText
  /** The locales the pack is written in (`PackDef.locales`); all five when absent. */
  readonly locales?: readonly Locale[]
  /** For a language pack: the language it teaches (`PackDef.language`). */
  readonly language?: PackLanguage
  readonly license: string
  readonly author?: string
  readonly description?: LocalizedText
  /** Packs this one builds on (areas, prerequisites): id and lowest version. */
  readonly requires?: readonly { readonly id: string; readonly version: string }[]
  readonly areas: readonly AreaDef[]
  readonly topics: readonly TopicDef[]
  readonly skills: readonly SkillDef[]
  readonly generators: readonly GeneratorMeta[]
  readonly messages: Messages
  readonly lessons: readonly {
    readonly id: string
    readonly skill: string
    readonly names: LocalizedText
    readonly cards: Readonly<Record<Locale, readonly LessonCard[]>>
  }[]
  readonly summaries: readonly {
    readonly topic: string
    readonly blocks: Readonly<Record<Locale, readonly SummaryBlock[]>>
  }[]
  readonly uses: readonly {
    readonly id: string
    readonly topic: string
    readonly years: readonly [number, number]
    readonly perspective: UsePerspective
    readonly field: UseField
    readonly cards: Readonly<Record<Locale, UseCard>>
  }[]
  /** Decks of cards (plain data already; their generators are in `generators`). */
  readonly decks?: readonly DeckDef[]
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

/** The file for a pack: everything that is a function of the locale is rendered here. */
export function packFileOf(pack: PackDef, options: PackFileOptions): PackFile {
  const json = <T>(x: T): T => JSON.parse(JSON.stringify(x)) as T
  return {
    format: PACK_FORMAT,
    formatVersion: 1,
    engineApi: 1,
    kind: 'content',
    id: pack.id,
    version: pack.version,
    subject: pack.subject,
    names: pack.names,
    ...(pack.locales ? { locales: pack.locales } : {}),
    ...(pack.language ? { language: pack.language } : {}),
    license: options.license,
    ...(options.author ? { author: options.author } : {}),
    ...(options.description ? { description: options.description } : {}),
    ...(options.requires?.length ? { requires: options.requires } : {}),
    areas: json(pack.areas),
    topics: json(pack.topics),
    skills: json(pack.skills),
    generators: pack.generators.map((g) => ({
      id: g.id,
      skill: g.skill,
      levels: json(g.levels as readonly LevelDef[]),
      ...(g.printable === false ? { printable: false } : {}),
      has: OPTIONAL_METHODS.filter((m) => typeof g[m] === 'function'),
    })),
    messages: pack.messages,
    lessons: pack.lessons.map((l) => ({
      id: l.id,
      skill: l.skill,
      names: l.names,
      cards: json(perLocale((t) => l.cards(t), pack)),
    })),
    summaries: (pack.summaries ?? []).map((s) => ({
      topic: s.topic,
      blocks: json(perLocale((t) => s.blocks(t), pack)),
    })),
    uses: (pack.uses ?? []).map((u) => ({
      id: u.id,
      topic: u.topic,
      years: u.years,
      perspective: u.perspective,
      field: u.field,
      cards: json(perLocale((t) => u.card(t), pack)),
    })),
    ...(pack.decks?.length ? { decks: json(pack.decks) } : {}),
    ...(options.theory ? { theory: options.theory } : {}),
    ...(options.code ? { code: options.code } : {}),
    ...(options.pregen ? { pregen: options.pregen } : {}),
  }
}

// Running generators that live elsewhere --------------------------------------------

/** Where an imported pack's generators run: the sandbox, or the pregen tables. */
export interface GeneratorRuntime {
  generate(generator: string, level: number, seed: string): unknown
  call(
    generator: string,
    method: RemoteMethod,
    data: unknown,
    locale: Locale,
    arg?: unknown,
  ): unknown
}

/**
 * A generator whose work happens in a runtime. `generateInstance` calls
 * `seeded` instead of `generate`, so the sandbox seeds its own RNG exactly as
 * the app would (the same instance on every device).
 */
function remoteGenerator(meta: GeneratorMeta, runtime: GeneratorRuntime): AnyGenerator {
  const has = new Set(meta.has)
  const call =
    (method: RemoteMethod) =>
    (data: unknown, t?: Toolkit): unknown =>
      runtime.call(meta.id, method, data, t?.locale ?? 'en')
  return {
    id: meta.id,
    skill: meta.skill,
    levels: meta.levels,
    ...(meta.printable === false ? { printable: false } : {}),
    seeded: (level: number, seed: string) => runtime.generate(meta.id, level, seed),
    generate: () => {
      throw new Error(`${meta.id} runs in a sandbox; use generateInstance`)
    },
    answer: call('answer'),
    render: call('render'),
    explain: call('explain'),
    ...(has.has('bugs') ? { bugs: call('bugs') } : {}),
    ...(has.has('hints') ? { hints: call('hints') } : {}),
    ...(has.has('fact') ? { fact: call('fact') } : {}),
    ...(has.has('check')
      ? {
          check: (data: unknown, level: LevelDef) =>
            runtime.call(meta.id, 'check', data, 'en', meta.levels.indexOf(level)),
        }
      : {}),
    ...(has.has('feedback')
      ? {
          feedback: (tag: string, data: unknown, t: Toolkit) =>
            runtime.call(meta.id, 'feedback', data, t.locale, tag),
        }
      : {}),
  } as AnyGenerator
}

/** A `PackDef` for a pack file; generators run in `runtime`. */
export function packFromFile(file: PackFile, runtime: GeneratorRuntime): PackDef {
  const from =
    <T>(byLocale: Readonly<Record<Locale, T>>) =>
    (t: Toolkit) =>
      byLocale[t.locale] ?? byLocale['de-CH']
  return {
    id: file.id,
    version: file.version,
    kind: 'content',
    subject: file.subject,
    names: file.names,
    ...(file.locales ? { locales: file.locales } : {}),
    ...(file.language ? { language: file.language } : {}),
    areas: file.areas,
    topics: file.topics,
    skills: file.skills,
    generators: file.generators.map((g) => remoteGenerator(g, runtime)),
    lessons: file.lessons.map((l) => ({
      id: l.id,
      skill: l.skill,
      names: l.names,
      cards: from(l.cards),
    })),
    summaries: file.summaries.map((s) => ({ topic: s.topic, blocks: from(s.blocks) })),
    uses: file.uses.map((u) => ({
      id: u.id,
      topic: u.topic,
      years: u.years,
      perspective: u.perspective,
      field: u.field,
      card: from(u.cards),
    })),
    ...(file.decks ? { decks: file.decks } : {}),
    messages: file.messages,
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
        const level = (gen.levels as readonly LevelDef[])[Number(r.arg)]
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

// Pre-generated instances ---------------------------------------------------------------

/**
 * Pre-generates `count` instances per level of every generator, with all
 * their views in every locale, including the sub-steps their explanations
 * expand (PLAN.md 13, "pregen"). Runs at build time with the real generators.
 */
export function pregenerate(
  pack: PackDef,
  count: number,
  locales: readonly Locale[] = LOCALES,
): Record<string, PregenTable> {
  const generators = generatorIndex(pack)
  const tables: Record<string, { instances: unknown[][]; views: Record<string, PregenView> }> = {}
  const table = (id: string) => (tables[id] ??= { instances: [], views: {} })
  const toolkits = new Map(
    locales.map((l) => [l, createToolkit(packLocale(pack, l), pack.messages)]),
  )

  const addView = (gen: AnyGenerator, data: unknown, depth: number) => {
    const key = stableKey(data)
    const views = table(gen.id).views
    if (views[key]) return
    const bugs = gen.bugs?.(data)
    const view: {
      answer: unknown
      bugs?: unknown
      fact?: unknown
      render: Partial<Record<Locale, unknown>>
      explain: Partial<Record<Locale, unknown>>
      hints?: Partial<Record<Locale, unknown>>
      feedback?: Record<string, Partial<Record<Locale, unknown>>>
    } = { answer: gen.answer(data), render: {}, explain: {} }
    if (bugs) view.bugs = bugs
    if (gen.fact) view.fact = gen.fact(data)
    views[key] = view
    for (const [locale, t] of toolkits) {
      view.render[locale] = gen.render(data, t)
      const steps = gen.explain(data, t)
      view.explain[locale] = steps
      if (gen.hints) (view.hints ??= {})[locale] = gen.hints(data, t)
      if (gen.feedback && bugs) {
        for (const bug of bugs) {
          const said = gen.feedback(bug.tag, data, t)
          if (said) ((view.feedback ??= {})[bug.tag] ??= {})[locale] = said
        }
      }
      if (depth < 4) {
        for (const step of steps) {
          const sub = step.sub && generators.get(step.sub.generator)
          if (sub && step.sub) addView(sub, step.sub.data, depth + 1)
        }
      }
    }
  }

  for (const gen of pack.generators) {
    const levels = gen.levels as readonly LevelDef[]
    const t = table(gen.id)
    levels.forEach((_, level) => {
      const seen = new Set<string>()
      const list: unknown[] = []
      for (let i = 0; i < count * 3 && list.length < count; i++) {
        const { data } = generateInstance(gen, level, `pregen:${i}`)
        const key = stableKey(data)
        if (seen.has(key)) continue
        seen.add(key)
        list.push(data)
        addView(gen, data, 0)
      }
      t.instances[level] = list
    })
  }
  return tables
}

/** A runtime that serves pre-generated instances: no pack code runs. */
export function pregenRuntime(pregen: Readonly<Record<string, PregenTable>>): GeneratorRuntime {
  const view = (generator: string, data: unknown): PregenView => {
    const v = pregen[generator]?.views[stableKey(data)]
    if (!v) throw new Error(`${generator}: this instance was not pre-generated`)
    return v
  }
  const localized = (byLocale: Readonly<Partial<Record<Locale, unknown>>> | undefined, l: Locale) =>
    byLocale?.[l] ?? byLocale?.['de-CH'] ?? byLocale?.en
  return {
    generate(generator, level, seed) {
      const list = pregen[generator]?.instances[level]
      if (!list?.length) throw new Error(`${generator} has no pre-generated level ${level}`)
      const rng = createRng(`${generator}|${level}|${seed}`)
      return list[rng.int(0, list.length - 1)]
    },
    call(generator, method, data, locale, arg) {
      const v = view(generator, data)
      switch (method) {
        case 'answer':
          return v.answer
        case 'bugs':
          return v.bugs ?? []
        case 'fact':
          return v.fact
        case 'render':
          return localized(v.render, locale)
        case 'explain':
          return localized(v.explain, locale)
        case 'hints':
          return localized(v.hints, locale) ?? []
        case 'feedback':
          return localized(v.feedback?.[String(arg)], locale)
        case 'check':
          return []
      }
    },
  }
}

// Checking a file before it is stored ----------------------------------------------------

export interface PackFileIssue {
  readonly level: 'error' | 'warning'
  readonly where: string
  readonly message: string
}

const isObject = (x: unknown): x is Record<string, unknown> =>
  typeof x === 'object' && x !== null && !Array.isArray(x)

/**
 * The structure of a pack file: format, ids, versions, licence, sizes, every
 * locale present for every rendered card, references inside the pack and to
 * the packs it requires. Behaviour (instances, answers) is checked by running
 * the generators: `omp validate`, and the app's smoke test on import.
 */
export function checkPackFile(
  value: unknown,
  installed: readonly Pick<PackDef, 'id' | 'version' | 'areas' | 'skills'>[] = [],
  textLength?: number,
): PackFileIssue[] {
  const issues: PackFileIssue[] = []
  const error = (where: string, message: string) => issues.push({ level: 'error', where, message })
  const warn = (where: string, message: string) => issues.push({ level: 'warning', where, message })
  if (!isObject(value) || value['format'] !== PACK_FORMAT) {
    error('file', `not an OpenMathesis pack (format must be "${PACK_FORMAT}")`)
    return issues
  }
  if (value['formatVersion'] !== PACK_FORMAT_VERSION)
    error('file', `format version ${String(value['formatVersion'])} is not supported`)
  if (value['engineApi'] !== ENGINE_API)
    error('file', `engine API ${String(value['engineApi'])} is not supported`)
  if (textLength !== undefined && textLength > PACK_LIMITS.fileBytes)
    error('file', `larger than ${PACK_LIMITS.fileBytes / 1024 / 1024} MB`)
  if (!isPlainJson(value)) error('file', 'not plain JSON')
  const f = value as unknown as PackFile
  if (f.kind !== 'content') error('file', 'kind must be "content"')
  if (typeof f.id !== 'string' || !/^[a-z][a-z0-9-]{1,39}$/.test(f.id))
    error('id', 'lowercase letters, digits and hyphens, 2–40 characters')
  if (typeof f.version !== 'string' || !/^\d+\.\d+\.\d+$/.test(f.version))
    error('version', 'must be x.y.z')
  if (typeof f.subject !== 'string') error('subject', 'missing')
  if (!(PACK_LICENSES as readonly string[]).includes(f.license))
    error('license', `must be one of ${PACK_LICENSES.join(', ')}`)
  if (!isObject(f.names) || !LOCALES.some((l) => typeof f.names[l] === 'string'))
    error('names', 'a name in at least one language')
  for (const key of ['areas', 'topics', 'skills', 'generators', 'lessons', 'summaries', 'uses'])
    if (!Array.isArray(value[key])) error(key, 'must be a list')
  if (!isObject(f.messages)) error('messages', 'missing')
  if (issues.some((i) => i.level === 'error')) return issues

  if (f.code !== undefined && (typeof f.code !== 'string' || f.code.length > PACK_LIMITS.codeBytes))
    error('code', `a script of at most ${PACK_LIMITS.codeBytes / 1024 / 1024} MB`)
  if (!f.code && !f.pregen && f.generators.length > 0)
    error('generators', 'the pack has generators but neither code nor pre-generated instances')
  if (f.skills.length > PACK_LIMITS.skills) error('skills', 'too many')
  if (f.generators.length > PACK_LIMITS.generators) error('generators', 'too many')

  // References: inside the pack, or to a required pack that is installed.
  const required = new Map((f.requires ?? []).map((r) => [r.id, r.version]))
  const bases = installed.filter((p) => required.has(p.id) && p.id !== f.id)
  for (const [id, version] of required) {
    const base = installed.find((p) => p.id === id)
    if (!base) error('requires', `needs the pack ${id} ${version}, which is not installed`)
    else if (compareVersions(base.version, version) < 0)
      error('requires', `needs ${id} ${version} or newer (installed: ${base.version})`)
  }
  const areas = new Set([...f.areas, ...bases.flatMap((b) => b.areas)].map((a) => a.id))
  const skills = new Set(f.skills.map((s) => s.id))
  const baseSkills = new Set(bases.flatMap((b) => b.skills.map((s) => s.id)))
  const others = installed.filter((p) => p.id !== f.id)
  const taken = new Set(others.flatMap((p) => p.skills.map((s) => s.id)))
  for (const s of f.skills) {
    if (taken.has(s.id)) error(`skill ${s.id}`, 'id is already used by an installed pack')
    for (const p of s.prerequisites)
      if (!skills.has(p) && !baseSkills.has(p)) error(`skill ${s.id}`, `unknown prerequisite ${p}`)
  }
  const topics = new Set(f.topics.map((t) => t.id))
  for (const t of f.topics) if (!areas.has(t.area)) error(`topic ${t.id}`, `unknown area ${t.area}`)
  for (const s of f.skills)
    if (!topics.has(s.topic)) error(`skill ${s.id}`, `unknown topic ${s.topic}`)
  for (const g of f.generators) {
    if (!skills.has(g.skill)) error(`generator ${g.id}`, `unknown skill ${g.skill}`)
    if (!Array.isArray(g.levels) || g.levels.length < 1 || g.levels.length > 6)
      error(`generator ${g.id}`, '1–6 levels')
    if (f.pregen && !f.code && !f.pregen[g.id]?.instances.every((l) => l.length > 0))
      error(`generator ${g.id}`, 'no pre-generated instances for some level')
  }
  const byLocale = (where: string, x: unknown) => {
    if (!isObject(x) || LOCALES.some((l) => x[l] === undefined))
      error(where, `needs every language (${LOCALES.join(', ')})`)
  }
  for (const l of f.lessons) {
    byLocale(`lesson ${l.id}`, l.cards)
    if (!skills.has(l.skill)) error(`lesson ${l.id}`, `unknown skill ${l.skill}`)
  }
  for (const s of f.summaries) byLocale(`summary ${s.topic}`, s.blocks)
  for (const u of f.uses) byLocale(`use ${u.id}`, u.cards)
  if (f.decks !== undefined && !Array.isArray(f.decks)) error('decks', 'must be a list')
  const decks: readonly DeckDef[] = Array.isArray(f.decks) ? f.decks : []
  for (const d of decks) {
    if (!topics.has(d.topic)) error(`deck ${d.id}`, `unknown topic ${d.topic}`)
    if (!skills.has(d.skill)) error(`deck ${d.id}`, `unknown skill ${d.skill}`)
    const cards: readonly CardDef[] | undefined = Array.isArray(d.cards) ? d.cards : undefined
    if (!cards) error(`deck ${d.id}`, 'cards must be a list')
    else for (const c of cards) byLocale(`card ${c.id}`, c.names)
  }
  for (const l of LOCALES) if (!isObject(f.messages[l])) warn('messages', `no messages for ${l}`)
  if (!f.theory || Object.keys(f.theory).length === 0)
    warn('theory', 'no theory notes (PLAN.md 7.8): recommended for every topic')
  return issues
}

/** Compares `x.y.z` versions numerically. */
export function compareVersions(a: string, b: string): number {
  const pa = a.split('.').map(Number)
  const pb = b.split('.').map(Number)
  for (let i = 0; i < 3; i++) {
    const d = (pa[i] ?? 0) - (pb[i] ?? 0)
    if (d !== 0) return d
  }
  return 0
}
