/**
 * The state every check of `validatePack` shares: the issue collector, the
 * pack's skills, topics and generators (its base packs' included), the
 * locales and toolkits, and what the generator checks record for the
 * coverage and theory checks (message keys read, bug and article tags).
 */
import { LOCALES, type Locale } from '@openmathesis/core'
import {
  createToolkit,
  packLocales,
  type AnyGenerator,
  type Messages,
  type PackDef,
  type SkillDef,
  type Toolkit,
  type TopicDef,
} from '@openmathesis/pack-sdk'
import type { Issue, IssueLevel, LevelStats, ValidateOptions } from './types.ts'

const MAX_DISTINCT_ISSUES_PER_GENERATOR = 25

/** The tail of a bug, article or card tag after its skill id: kebab-case words. */
export const TAG_TAIL = /^[a-z0-9]+(-[a-z0-9]+)*$/

export class Collector {
  readonly issues: Issue[] = []
  private readonly byKey = new Map<string, Issue>()
  private readonly perGenerator = new Map<string, number>()

  add(
    level: IssueLevel,
    where: string,
    message: string,
    key = `${where}|${message}`,
    group = '',
    kind: Issue['kind'] = 'content',
  ) {
    const existing = this.byKey.get(key)
    if (existing) {
      existing.count++
      return
    }
    if (group) {
      const n = (this.perGenerator.get(group) ?? 0) + 1
      this.perGenerator.set(group, n)
      if (n > MAX_DISTINCT_ISSUES_PER_GENERATOR) {
        if (n === MAX_DISTINCT_ISSUES_PER_GENERATOR + 1) {
          this.issues.push({
            level: 'error',
            where: group,
            message: 'too many problems, stopped listing',
            kind: 'content',
            count: 1,
          })
        }
        return
      }
    }
    const issue: Issue = { level, where, message, kind, count: 1 }
    this.byKey.set(key, issue)
    this.issues.push(issue)
  }

  error(where: string, message: string) {
    this.add('error', where, message)
  }

  warn(where: string, message: string) {
    this.add('warning', where, message)
  }

  /** Something the pack does not have or use yet (`Issue.kind` coverage). */
  missing(level: IssueLevel, where: string, message: string) {
    this.add(level, where, message, undefined, '', 'coverage')
  }
}

export interface Ctx {
  readonly pack: PackDef
  readonly options: ValidateOptions
  readonly c: Collector
  /** Seeds per level. */
  readonly seeds: number
  /** The pack's own locales: names and catalogs must have these. */
  readonly declared: readonly Locale[]
  /** The locales checked (asked for and declared; at least one). */
  readonly locales: readonly Locale[]
  /** Only these generators (`ValidateOptions.generators`). */
  readonly only: ReadonlySet<string> | undefined
  readonly toolkits: ReadonlyMap<Locale, Toolkit>
  readonly base: readonly PackDef[]
  /** The pack's skills and those of its base packs. */
  readonly skills: ReadonlyMap<string, SkillDef>
  readonly topics: ReadonlyMap<string, TopicDef>
  /** The pack's generators (the last of a duplicate id) and those of its base packs. */
  readonly generators: ReadonlyMap<string, AnyGenerator>
  /** Message keys read so far (through the tracked catalogs of the toolkits). */
  readonly usedMessages: Set<string>
  /** Bug and article tags the generators produced. */
  readonly codeTags: Set<string>
  readonly stats: LevelStats[]
  /** Instances generated. */
  instances: number
}

/** Records which message keys are read, by wrapping each catalog in a proxy. */
function trackMessages(messages: Messages, used: Set<string>): Messages {
  const out: Partial<Record<Locale, Readonly<Record<string, string>>>> = {}
  for (const locale of LOCALES) {
    out[locale] = new Proxy(messages[locale], {
      get(target, key, receiver) {
        if (typeof key === 'string' && Object.hasOwn(target, key)) used.add(key)
        return Reflect.get(target, key, receiver) as unknown
      },
    })
  }
  return out as Messages
}

export function createContext(pack: PackDef, options: ValidateOptions): Ctx {
  // A pack written in fewer locales is checked in those only (docs/specs/pack-format.md).
  const declared = packLocales(pack)
  const asked = (options.locales ?? LOCALES).filter((l) => declared.includes(l))
  const locales = asked.length > 0 ? asked : declared.slice(0, 1)
  const usedMessages = new Set<string>()
  const messages = trackMessages(pack.messages, usedMessages)
  const base = options.base ?? []
  const generators = new Map<string, AnyGenerator>()
  for (const gen of pack.generators) generators.set(gen.id, gen)
  for (const gen of base.flatMap((b) => b.generators)) {
    if (!generators.has(gen.id)) generators.set(gen.id, gen)
  }
  return {
    pack,
    options,
    c: new Collector(),
    seeds: options.seeds ?? 500,
    declared,
    locales,
    only: options.generators ? new Set(options.generators) : undefined,
    toolkits: new Map(locales.map((l) => [l, createToolkit(l, messages)])),
    base,
    skills: new Map([...base.flatMap((b) => b.skills), ...pack.skills].map((s) => [s.id, s])),
    topics: new Map(pack.topics.map((t) => [t.id, t])),
    generators,
    usedMessages,
    codeTags: new Set<string>(),
    stats: [],
    instances: 0,
  }
}

/** The skill a tag belongs to: the longest skill id it starts with (then a dot). */
export function skillFromTag(ctx: Ctx, tag: string): string | undefined {
  let best: string | undefined
  for (const id of ctx.skills.keys()) {
    if (tag.startsWith(`${id}.`) && (!best || id.length > best.length)) best = id
  }
  return best
}

export function describeError(error: unknown): string {
  return error instanceof Error ? error.message : String(error)
}
