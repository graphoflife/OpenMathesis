import { describe, expect, it } from 'vitest'
import { E, rat } from '@openmathesis/core'
import { defineGenerator, definePack } from './define.ts'
import {
  inputFor,
  checkProblem,
  expandStep,
  generateInstance,
  generatorIndex,
  isPlainJson,
  packToolkit,
  problemOf,
} from './instance.ts'
import type { Messages } from './types.ts'

const names = { 'de-CH': 'x', 'fr-CH': 'x', 'it-CH': 'x', en: 'x', rm: 'x' }
const text = (s: string) => ({ 'de-CH': s, 'fr-CH': s, 'it-CH': s, en: s, rm: s })

const lcm = defineGenerator({
  id: 'test.lcm',
  skill: 'num.lcm',
  levels: [{ b: 0, names }],
  generate: (_level, rng) => ({ a: rng.pick([4, 6]), b: 10 }),
  answer: (d) => ({ kind: 'number', value: rat(d.a === 4 ? 20 : 30) }),
  render: (d, t) => ({ ...t.say('lcm', { a: d.a, b: d.b }), input: { kind: 'number' } }),
  explain: (d, t) => [t.say('lcm', { a: d.a, b: d.b })],
})

const add = defineGenerator({
  id: 'test.add',
  skill: 'num.add',
  levels: [
    { b: -1, names, max: 10 },
    { b: 1, names, max: 100 },
  ],
  generate: (level, rng) => ({ a: rng.int(1, level.max), b: rng.int(1, level.max) }),
  answer: (d) => ({ kind: 'number', value: rat(d.a + d.b) }),
  bugs: (d) => [
    { tag: 'num.add.off-by-one', answer: { kind: 'number', value: rat(d.a + d.b + 1) } },
  ],
  render: (d, t) => ({
    ...t.say('add', { expr: E.add(E.num(d.a), E.num(d.b)) }),
    input: { kind: 'number' },
  }),
  explain: (d, t) => [
    {
      ...t.say('add', { expr: E.add(E.num(d.a), E.num(d.b)) }),
      sub: { skill: 'num.lcm', generator: 'test.lcm', data: { a: 4, b: 10 } },
    },
  ],
})

const messages: Messages = {
  'de-CH': { add: 'Rechne {expr}.', lcm: 'kgV von {a} und {b}' },
  'fr-CH': { add: 'Calcule {expr}.', lcm: 'ppmc de {a} et {b}' },
  'it-CH': { add: 'Calcola {expr}.', lcm: 'mcm di {a} e {b}' },
  en: { add: 'Work out {expr}.', lcm: 'lcm of {a} and {b}' },
  rm: { add: 'Quinta {expr}.', lcm: 'mcm da {a} e {b}' },
}

const pack = definePack({
  id: 'test',
  version: '0.0.0',
  kind: 'content',
  subject: 'math',
  names: text('Test'),
  areas: [],
  topics: [],
  skills: [],
  generators: [add, lcm],
  lessons: [],
  messages,
})

describe('instances', () => {
  it('are deterministic in (generator, level, seed)', () => {
    const a = generateInstance(add, 1, 'seed-1')
    expect(generateInstance(add, 1, 'seed-1')).toEqual(a)
    const others = ['seed-2', 'seed-3', 'seed-4'].map((s) => generateInstance(add, 1, s).data)
    expect(others.some((d) => JSON.stringify(d) !== JSON.stringify(a.data))).toBe(true)
    expect(() => generateInstance(add, 2, 'x')).toThrow(RangeError)
  })

  it('render, check and expand', () => {
    const t = packToolkit(pack, 'de-CH')
    const instance = generateInstance(add, 0, 'abc')
    const problem = problemOf(add, instance, t)
    const { a, b } = instance.data as { a: number; b: number }
    expect(problem.prompt.text).toBe(`Rechne $${a} + ${b}$.`)
    expect(checkProblem(problem, { kind: 'text', text: String(a + b) })).toEqual({
      verdict: 'correct',
    })
    expect(checkProblem(problem, { kind: 'text', text: String(a + b + 1) })).toEqual({
      verdict: 'bug',
      tag: 'num.add.off-by-one',
    })
    const [step] = add.explain({ a, b }, t)
    expect(expandStep(generatorIndex(pack), step!, t)).toEqual([
      { text: 'kgV von 4 und 10', spoken: 'kgV von 4 und 10' },
    ])
  })
})

describe('isPlainJson', () => {
  it('accepts JSON and rejects everything else', () => {
    expect(isPlainJson({ a: [1, 'x', null, { b: true }] })).toBe(true)
    for (const bad of [
      new Map(),
      { a: undefined },
      Number.NaN,
      () => 1,
      new Date(0),
      -0,
      [Infinity],
    ]) {
      expect(isPlainJson(bad)).toBe(false)
    }
  })
})

describe('inputFor', () => {
  const n = (v: number, d = 1) => ({ kind: 'number' as const, value: rat(v, d) })
  it('adds the keys the answer needs to the keypad the generator chose', () => {
    expect(inputFor({ kind: 'number' }, n(12))).toEqual({ kind: 'number' })
    expect(inputFor({ kind: 'number' }, n(1413, 10))).toEqual({ kind: 'number', keypad: 'decimal' })
    expect(inputFor({ kind: 'number' }, n(-4))).toEqual({ kind: 'number', keypad: 'signed' })
    expect(inputFor({ kind: 'number' }, n(-5, 2))).toEqual({
      kind: 'number',
      keypad: 'signedDecimal',
    })
    expect(inputFor({ kind: 'number' }, { ...n(3), tolerance: rat(1, 100) })).toEqual({
      kind: 'number',
      keypad: 'decimal',
    })
    expect(inputFor({ kind: 'number', keypad: 'signed' }, n(5, 2))).toEqual({
      kind: 'number',
      keypad: 'signedDecimal',
    })
    expect(inputFor({ kind: 'number', keypad: 'signed' }, n(4))).toEqual({
      kind: 'number',
      keypad: 'signed',
    })
  })
  it('marks a compound with a negative part as signed', () => {
    const answer = {
      kind: 'compound' as const,
      parts: [
        { value: -2, unit: 'a' },
        { value: 3, unit: 'b' },
      ],
    }
    expect(inputFor({ kind: 'compound', units: ['a', 'b'] }, answer)).toEqual({
      kind: 'compound',
      units: ['a', 'b'],
      signed: true,
    })
  })
})
