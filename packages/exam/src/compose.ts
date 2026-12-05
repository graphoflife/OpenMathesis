/**
 * Composing an exam (PLAN.md 10.2): entries (a topic or a skill, a difficulty,
 * a number of problems, points each) become numbered slots, each with a skill,
 * a generator and a level. Variants A, B, C share the slots and differ only in
 * the numbers. Everything follows from the spec and its seed, so the same seed
 * and pack version reproduce the exam on any device.
 */
import { createRng, seedOf } from '@openmathesis/core'
import {
  generateInstance,
  type AnyGenerator,
  type Instance,
  type PackDef,
} from '@openmathesis/pack-sdk'

export type ExamDifficulty = 'easy' | 'medium' | 'hard'
export const EXAM_DIFFICULTIES: readonly ExamDifficulty[] = ['easy', 'medium', 'hard']

export interface ExamEntry {
  /** A topic id or a skill id. */
  readonly id: string
  readonly difficulty: ExamDifficulty
  /** Problems, 1–20. */
  readonly count: number
  /** Points per problem, 1–10. */
  readonly points: number
}

export const EXAM_VARIANT_LABELS = ['A', 'B', 'C'] as const
export type ExamVariantLabel = (typeof EXAM_VARIANT_LABELS)[number]

export interface ExamSpec {
  readonly title: string
  /** 32-bit seed; printed in the footer as `seedText`. */
  readonly seed: number
  /** 1–3. */
  readonly variants: number
  readonly entries: readonly ExamEntry[]
}

/** What the composer needs from the curriculum and the packs. */
export interface ExamCatalog {
  /** The skills with problems of a topic, or the skill itself. */
  skillsOf(id: string): readonly string[]
  /** The generators of a skill. */
  generatorsOf(skill: string): readonly string[]
  readonly generators: ReadonlyMap<string, AnyGenerator>
}

export interface ExamSlot {
  /** Problem number, from 1. */
  readonly n: number
  readonly entry: number
  readonly skill: string
  readonly generator: string
  readonly level: number
  readonly points: number
}

export interface ExamVariant {
  readonly label: ExamVariantLabel
  /** One instance per slot, in slot order. */
  readonly instances: readonly Instance[]
}

export interface Exam {
  readonly spec: ExamSpec
  readonly slots: readonly ExamSlot[]
  readonly variants: readonly ExamVariant[]
}

/** The level a difficulty stands for in a generator with `levels` levels. */
export function levelFor(difficulty: ExamDifficulty, levels: number): number {
  if (difficulty === 'easy') return 0
  if (difficulty === 'hard') return levels - 1
  return Math.floor((levels - 1) / 2)
}

/** The generators of a skill that can be printed. */
export function printableGenerators(catalog: ExamCatalog, skill: string): string[] {
  return catalog.generatorsOf(skill).filter((id) => catalog.generators.get(id)?.printable !== false)
}

/** Tries per problem to avoid the same problem twice in one variant. */
const DISTINCT_TRIES = 8

export function composeExam(spec: ExamSpec, catalog: ExamCatalog): Exam {
  const slots: ExamSlot[] = []
  spec.entries.forEach((entry, index) => {
    const skills = catalog.skillsOf(entry.id).filter((s) => printableGenerators(catalog, s).length)
    if (!skills.length) return
    const rng = createRng(seedOf('exam', spec.seed, index))
    // Skills in turn, from a shuffled start, so a topic's skills are all asked.
    const order = rng.shuffle(skills)
    for (let i = 0; i < entry.count; i++) {
      const skill = order[i % order.length]!
      const generator = rng.pick(printableGenerators(catalog, skill))
      const levels = catalog.generators.get(generator)!.levels.length
      slots.push({
        n: slots.length + 1,
        entry: index,
        skill,
        generator,
        level: levelFor(entry.difficulty, levels),
        points: entry.points,
      })
    }
  })
  const count = Math.min(Math.max(spec.variants, 1), EXAM_VARIANT_LABELS.length)
  const variants = EXAM_VARIANT_LABELS.slice(0, count).map((label) => {
    const seen = new Set<string>()
    const instances = slots.map((slot) => {
      const gen = catalog.generators.get(slot.generator)!
      let instance = generateInstance(gen, slot.level, seedOf('exam', spec.seed, label, slot.n))
      for (let k = 1; k < DISTINCT_TRIES && seen.has(key(instance)); k++) {
        instance = generateInstance(gen, slot.level, seedOf('exam', spec.seed, label, slot.n, k))
      }
      seen.add(key(instance))
      return instance
    })
    return { label, instances }
  })
  return { spec, slots, variants }
}

const key = (instance: Instance) => `${instance.generator}:${JSON.stringify(instance.data)}`

/** Total points of the exam. */
export function examPoints(exam: Exam): number {
  return exam.slots.reduce((sum, s) => sum + s.points, 0)
}

const CROCKFORD = '0123456789ABCDEFGHJKMNPQRSTVWXYZ'

/** The seed as printed in the footer: seven Crockford Base32 characters, e.g. 3KQ-7M2X. */
export function seedText(seed: number): string {
  let v = seed >>> 0
  let out = ''
  for (let i = 0; i < 7; i++) {
    out = CROCKFORD[v % 32]! + out
    v = Math.floor(v / 32)
  }
  return `${out.slice(0, 3)}-${out.slice(3)}`
}

/** Reads a printed seed (case, dashes and the look-alikes O, I, L do not matter). */
export function parseSeedText(text: string): number | undefined {
  const clean = text.toUpperCase().replace(/[\s-]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1')
  if (!/^[0-9A-Z]{7}$/.test(clean)) return undefined
  let v = 0
  for (const c of clean) {
    const d = CROCKFORD.indexOf(c)
    if (d < 0) return undefined
    v = v * 32 + d
  }
  return v <= 0xffffffff ? v : undefined
}

/** The catalog of one or more content packs. */
export function packCatalog(packs: readonly PackDef[]): ExamCatalog {
  const topics = new Map(packs.flatMap((p) => p.topics.map((t) => [t.id, t.skills] as const)))
  const generators = new Map(packs.flatMap((p) => p.generators.map((g) => [g.id, g] as const)))
  const bySkill = new Map<string, string[]>()
  for (const g of generators.values()) bySkill.set(g.skill, [...(bySkill.get(g.skill) ?? []), g.id])
  return {
    skillsOf: (id) => (topics.get(id) ?? [id]).filter((s) => bySkill.has(s)),
    generatorsOf: (skill) => bySkill.get(skill) ?? [],
    generators,
  }
}
