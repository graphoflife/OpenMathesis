/**
 * The host's side of a pack file (PLAN.md section 13, spec:
 * docs/specs/pack-format.md): reading a file back into a `PackDef` whose
 * generators run elsewhere (the sandbox in `./index.ts`, or the pregen
 * tables), pre-generating instances at build time, and checking a file before
 * it is stored. No QuickJS here: the app imports this module eagerly and
 * loads the sandbox only for packs that carry code.
 */
import { createRng, LOCALES, type Locale } from '@openmathesis/core'
import {
  compareVersions,
  createToolkit,
  ENGINE_API,
  generateInstance,
  generatorIndex,
  isPlainJson,
  PACK_FORMAT,
  PACK_FORMAT_VERSION,
  PACK_ID,
  PACK_LICENSES,
  PACK_LIMITS,
  PACK_VERSION,
  packLocale,
  stableKey,
  type AnyGenerator,
  type CardDef,
  type DeckDef,
  type GeneratorMeta,
  type HostedGenerator,
  type LevelDef,
  type PackDef,
  type PackFile,
  type PregenTable,
  type PregenView,
  type RemoteMethod,
  type Toolkit,
} from '@openmathesis/pack-sdk'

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
function remoteGenerator(meta: GeneratorMeta, runtime: GeneratorRuntime): HostedGenerator {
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
  } as HostedGenerator
}

/** A `PackDef` for a pack file; generators run in `runtime`. */
export function packFromFile(file: PackFile, runtime: GeneratorRuntime): PackDef {
  // The file has every locale (`checkPackFile`); the toolkit's locale is one of them.
  const from =
    <T>(byLocale: Readonly<Record<Locale, T>>) =>
    (t: Toolkit) =>
      byLocale[t.locale]
  const {
    format: _format,
    formatVersion: _formatVersion,
    engineApi: _engineApi,
    license: _license,
    author: _author,
    description: _description,
    requires: _requires,
    theory: _theory,
    code: _code,
    pregen: _pregen,
    generators,
    lessons,
    summaries,
    uses,
    ...data
  } = file
  return {
    ...data,
    generators: generators.map((g) => remoteGenerator(g, runtime)),
    lessons: lessons.map(({ cards, ...l }) => ({ ...l, cards: from(cards) })),
    summaries: summaries.map(({ blocks, ...s }) => ({ ...s, blocks: from(blocks) })),
    uses: uses.map(({ cards, ...u }) => ({ ...u, card: from(cards) })),
  }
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
    const levels = gen.levels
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
  if (typeof f.id !== 'string' || !PACK_ID.test(f.id))
    error('id', 'lowercase letters, digits and hyphens, 2–40 characters')
  if (typeof f.version !== 'string' || !PACK_VERSION.test(f.version))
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
