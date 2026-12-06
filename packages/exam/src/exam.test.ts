import { describe, expect, it } from 'vitest'
import { LOCALES } from '@openmathesis/core'
import { mathPack } from '@openmathesis/pack-math-ch'
import { packToolkit } from '@openmathesis/pack-sdk'
import {
  composeExam,
  examPoints,
  levelFor,
  packCatalog,
  parseSeedText,
  seedText,
  type ExamSpec,
} from './compose.ts'
import { answerRich, examDocument } from './document.ts'

const catalog = packCatalog([mathPack])

const SPEC: ExamSpec = {
  title: 'Brüche',
  seed: 0x5eed1234,
  variants: 3,
  entries: [
    { id: 'frac.add-sub', difficulty: 'medium', count: 4, points: 2 },
    { id: 'frac.number-line', difficulty: 'easy', count: 2, points: 1 },
    { id: 'eq.linear', difficulty: 'hard', count: 2, points: 3 },
  ],
}

describe('composeExam', () => {
  it('numbers the slots and keeps the structure across variants', () => {
    const exam = composeExam(SPEC, catalog)
    expect(exam.slots.map((s) => s.n)).toEqual([1, 2, 3, 4, 5, 6, 7, 8])
    expect(exam.variants.map((v) => v.label)).toEqual(['A', 'B', 'C'])
    for (const v of exam.variants) {
      expect(v.instances.map((i) => i.generator)).toEqual(exam.slots.map((s) => s.generator))
      expect(v.instances.map((i) => i.level)).toEqual(exam.slots.map((s) => s.level))
    }
    expect(examPoints(exam)).toBe(4 * 2 + 2 + 2 * 3)
  })

  it('gives the variants different numbers', () => {
    const [a, b] = composeExam(SPEC, catalog).variants
    const data = (v: typeof a) => v!.instances.map((i) => JSON.stringify(i.data))
    expect(data(a).filter((d, i) => d === data(b)[i]).length).toBeLessThan(2)
  })

  it('is reproducible from the seed, and another seed gives another exam', () => {
    const one = composeExam(SPEC, catalog)
    expect(composeExam(SPEC, catalog)).toEqual(one)
    expect(composeExam({ ...SPEC, seed: 7 }, catalog)).not.toEqual(one)
  })

  it('asks every skill of a topic before repeating one', () => {
    const exam = composeExam(
      { ...SPEC, entries: [{ id: 'frac.add-sub', difficulty: 'easy', count: 3, points: 1 }] },
      catalog,
    )
    const skills = catalog.skillsOf('frac.add-sub')
    expect(new Set(exam.slots.map((s) => s.skill)).size).toBe(Math.min(3, skills.length))
  })

  it('maps the difficulty to a level', () => {
    expect([levelFor('easy', 5), levelFor('medium', 5), levelFor('hard', 5)]).toEqual([0, 2, 4])
    expect(levelFor('medium', 4)).toBe(1)
  })

  it('leaves out entries without printable problems', () => {
    const exam = composeExam(
      { ...SPEC, entries: [{ id: 'nothing', difficulty: 'easy', count: 2, points: 1 }] },
      catalog,
    )
    expect(exam.slots).toEqual([])
  })
})

describe('seedText', () => {
  it('round-trips and forgives look-alikes', () => {
    for (const seed of [0, 1, 0x5eed1234, 0xffffffff]) {
      expect(parseSeedText(seedText(seed))).toBe(seed)
      expect(parseSeedText(seedText(seed).toLowerCase().replace('-', ''))).toBe(seed)
    }
    expect(seedText(0x5eed1234)).toMatch(/^[0-9A-Z]{3}-[0-9A-Z]{4}$/)
    expect(parseSeedText('1O0-0000')).toBe(parseSeedText('100-0000'))
    expect(parseSeedText('nope')).toBeUndefined()
  })
})

describe('examDocument', () => {
  it.each(LOCALES)('builds every variant with a key in %s', (locale) => {
    const exam = composeExam(SPEC, catalog)
    const doc = examDocument(exam, catalog, packToolkit(mathPack, locale), { steps: true })
    expect(doc.points).toBe(16)
    expect(doc.labelled).toBe(true)
    for (const v of doc.variants) {
      expect(v.problems).toHaveLength(8)
      expect(v.solutions).toHaveLength(8)
      for (const p of v.problems) expect(p.lead || p.math).toBeTruthy()
      for (const s of v.solutions) {
        expect(s.answer).not.toBe('')
        expect(s.steps.length).toBeGreaterThan(0)
      }
    }
    // Plain JSON across the boundary.
    expect(JSON.parse(JSON.stringify(doc))).toEqual(doc)
  })

  it('prints the key without steps unless asked', () => {
    const exam = composeExam(SPEC, catalog)
    const doc = examDocument(exam, catalog, packToolkit(mathPack, 'de-CH'), { steps: false })
    expect(doc.variants[0]!.solutions.every((s) => s.steps.length === 0)).toBe(true)
  })
})

describe('answerRich for sort and order', () => {
  it('names the groups with their items and the order with places', () => {
    const items = [{ label: 'Karotte' }, { label: 'Apfel' }, { label: 'Kartoffel' }]
    const sort = answerRich(
      { kind: 'sort', groups: [0, 1, 0] },
      { kind: 'sort', items, groups: [{ label: 'Boden' }, { label: 'Baum' }] },
      'de-CH',
    )
    expect(sort).toBe('A (Boden): Karotte, Kartoffel; B (Baum): Apfel')
    const order = answerRich({ kind: 'order', order: [2, 0, 1] }, { kind: 'order', items }, 'de-CH')
    expect(order).toBe('1. Kartoffel, 2. Karotte, 3. Apfel')
  })
})
