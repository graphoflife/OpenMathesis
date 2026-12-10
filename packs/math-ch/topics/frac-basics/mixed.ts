/**
 * Mixed numbers and improper fractions (`frac.mixed`, theory.md section 3): L1 to mixed numbers,
 * with a picture; L2 without a picture; L3 to improper fractions; L4 both ways, whole numbers too.
 */
import { E, gcd, rat } from '@openmathesis/core'
import {
  defineGenerator,
  pickPerson,
  type FractionBarsScene,
  type FractionShapeScene,
  type LevelDef,
  type Person,
  localized,
} from '@openmathesis/pack-sdk'
import { distinctBugs, fractionValue, fracExpr } from '../../src/lib.ts'
import { coprime, factStep, mathSaid, range } from './common.ts'

export type MixedForm = 'to-mixed' | 'to-improper' | 'to-whole' | 'check'

/**
 * The improper fraction n/b and its mixed number. 'to-mixed' and 'to-whole'
 * start from n/b, 'to-improper' from the mixed number; 'check' shows a
 * person's n/b = 1 (n − b)/b and asks what is true about it.
 */
export interface MixedData {
  readonly form: MixedForm
  readonly n: number
  readonly b: number
  readonly picture: boolean
  readonly person: Person | null
}

interface MixedLevel extends LevelDef {
  readonly forms: readonly MixedForm[]
  readonly dens: readonly number[]
  readonly picture: boolean
  readonly maxWholes: number
}

const MIXED_LEVELS: readonly MixedLevel[] = [
  {
    b: -1,
    forms: ['to-mixed'],
    dens: [2, 3, 4, 5, 6, 8],
    picture: true,
    maxWholes: 2,
    names: localized(
      'In gemischte Zahlen, mit Bild',
      'En nombres mixtes, avec une image',
      'In numeri misti, con un’immagine',
      'To mixed numbers, with a picture',
      'En dumbers maschadads, cun in maletg',
    ),
  },
  {
    b: -0.3,
    forms: ['to-mixed'],
    dens: [2, 3, 4, 5, 6, 7, 8, 9, 10],
    picture: false,
    maxWholes: 9,
    names: localized(
      'In gemischte Zahlen, ohne Bild',
      'En nombres mixtes, sans image',
      'In numeri misti, senza immagine',
      'To mixed numbers, without a picture',
      'En dumbers maschadads, senza maletg',
    ),
  },
  {
    b: 0.3,
    forms: ['to-improper'],
    dens: [2, 3, 4, 5, 6, 7, 8, 9, 10],
    picture: false,
    maxWholes: 9,
    names: localized(
      'In unechte Brüche',
      'En fractions impropres',
      'In frazioni improprie',
      'To improper fractions',
      'En fracziuns nunpropras',
    ),
  },
  {
    b: 0.9,
    forms: ['to-mixed', 'to-improper', 'to-whole', 'check'],
    dens: [2, 3, 4, 5, 6, 7, 8, 9, 10],
    picture: false,
    maxWholes: 9,
    names: localized(
      'Beide Richtungen, auch ganze Zahlen',
      'Dans les deux sens, aussi des nombres entiers',
      'In entrambe le direzioni, anche numeri interi',
      'Both ways, whole numbers too',
      'En omaduas direcziuns, era dumbers entirs',
    ),
  },
]

const wholesOf = (d: MixedData) => Math.floor(d.n / d.b)
const restOf = (d: MixedData) => d.n % d.b

/** The options of a 'check' item, rotated by the data so the right one moves. */
function checkOptions(d: MixedData): readonly ('right' | 'not-done' | 'wrong')[] {
  const base = ['right', 'not-done', 'wrong'] as const
  const k = (d.n + d.b) % 3
  return [...base.slice(k), ...base.slice(0, k)]
}

/** n/b as bars of b parts: full bars for the wholes, then the rest. */
function wholeBars(n: number, b: number): FractionBarsScene {
  const bars: FractionBarsScene['bars'][number][] = []
  for (let left = n; left > 0; left -= b) bars.push({ parts: b, shaded: Math.min(left, b) })
  return { type: 'fraction-bars', bars }
}

/** n/b as circles of b pieces (a Wähe for each whole). */
function wholeCircles(n: number, b: number): FractionShapeScene[] {
  const out: FractionShapeScene[] = []
  for (let left = n; left > 0; left -= b)
    out.push({
      type: 'fraction-shape',
      shape: 'circle',
      parts: b,
      shaded: range(Math.min(left, b)),
      conceal: true,
    })
  return out
}

export const mixedGenerator = defineGenerator({
  id: 'frac.mixed.basic',
  skill: 'frac.mixed',
  levels: MIXED_LEVELS,
  generate(level, rng): MixedData {
    const form = rng.pick(level.forms)
    const b = rng.pick(level.dens)
    const minWholes = form === 'check' || form === 'to-whole' ? 2 : 1
    const q = rng.int(minWholes, form === 'check' ? Math.min(4, level.maxWholes) : level.maxWholes)
    const r = form === 'to-whole' ? 0 : rng.pick(coprime(b))
    return {
      form,
      n: q * b + r,
      b,
      picture: level.picture,
      person: form === 'check' ? pickPerson(rng) : null,
    }
  },
  check(d, level) {
    const problems: string[] = []
    const q = wholesOf(d)
    const r = restOf(d)
    if (!level.forms.includes(d.form) || !level.dens.includes(d.b) || d.picture !== level.picture)
      problems.push('does not fit the level')
    if (q < 1 || q > level.maxWholes) problems.push('number of wholes out of range')
    if (d.form === 'to-whole' ? r !== 0 : r === 0 || gcd(r, d.b) !== 1)
      problems.push('the rest must be reduced, or zero for whole numbers')
    if (d.form === 'check' && q < 2) problems.push('a check item needs two wholes or more')
    if ((d.form === 'check') !== (d.person !== null)) problems.push('a check item has a person')
    return problems
  },
  answer(d) {
    switch (d.form) {
      case 'to-mixed':
        return { kind: 'fraction', value: rat(d.n, d.b), mixed: 'require' }
      case 'to-improper':
        return { kind: 'fraction', value: rat(d.n, d.b), mixed: 'forbid' }
      case 'to-whole':
        return { kind: 'number', value: rat(wholesOf(d)) }
      case 'check':
        return { kind: 'choice', count: 3, correct: checkOptions(d).indexOf('not-done') }
    }
  },
  bugs(d) {
    const q = wholesOf(d)
    const r = restOf(d)
    if (d.form === 'check')
      return [
        {
          tag: 'frac.mixed.one-whole-only',
          answer: { kind: 'choice', index: checkOptions(d).indexOf('right') },
        },
      ]
    if (d.form !== 'to-improper') return []
    return distinctBugs(fractionValue(d.n, d.b), [
      { tag: 'frac.mixed.whole-added-to-num', answer: fractionValue(q + r, d.b) },
      { tag: 'frac.mixed.whole-times-num', answer: fractionValue(q * r, d.b) },
    ])
  },
  render(d, t) {
    const f = fracExpr(d.n, d.b)
    switch (d.form) {
      case 'to-mixed':
        return {
          ...t.say('frac.mixed.prompt.to-mixed', { f }),
          ...(d.picture ? { scenes: wholeCircles(d.n, d.b) } : {}),
          input: { kind: 'fraction', mixed: true },
        }
      case 'to-improper':
        return {
          ...t.say('frac.mixed.prompt.to-improper', {
            m: mathSaid(t, E.mixed(wholesOf(d), restOf(d), d.b)),
          }),
          input: { kind: 'fraction' },
        }
      case 'to-whole':
        return { ...t.say('frac.mixed.prompt.to-whole', { f }), input: { kind: 'number' } }
      case 'check': {
        const rest = fracExpr(d.n - d.b, d.b)
        return {
          ...t.say('frac.mixed.prompt.check', {
            name: d.person!.name,
            eq: E.eq(f, E.mixed(1, d.n - d.b, d.b)),
          }),
          input: {
            kind: 'choice',
            options: checkOptions(d).map((o) => t.msg(`frac.mixed.option.${o}`, { rest })),
          },
        }
      }
    }
  },
  explain(d, t) {
    const q = wholesOf(d)
    const r = restOf(d)
    const f = fracExpr(d.n, d.b)
    const one = t.say('frac.mixed.step.whole', { b: d.b, eq: E.eq(fracExpr(d.b, d.b), E.num(1)) })
    switch (d.form) {
      case 'to-mixed':
        return [
          { ...one, scene: wholeBars(d.n, d.b) },
          {
            ...t.say('frac.mixed.step.divide', {
              f,
              r,
              eq: E.eq(E.divide(E.num(d.n), E.num(d.b)), E.num(q)),
            }),
            uses: 'num.div1.remainder',
          },
          t.say('frac.mixed.step.to-mixed', {
            q,
            rest: fracExpr(r, d.b),
            eq: E.eq(f, E.mixed(q, r, d.b)),
          }),
        ]
      case 'to-improper':
        return [
          { ...one, scene: wholeBars(d.n, d.b) },
          factStep(
            t.say('frac.mixed.step.wholes-to-parts', {
              q,
              qb: q * d.b,
              eq: E.eq(E.mul(E.num(q), E.num(d.b)), E.num(q * d.b)),
            }),
            'num.mul.facts',
            { a: q, b: d.b, missing: 'none' },
          ),
          t.say('frac.mixed.step.add-rest', {
            rest: fracExpr(r, d.b),
            eq: E.eq(E.add(fracExpr(q * d.b, d.b), fracExpr(r, d.b)), f),
          }),
          t.say('common.result', { result: E.eq(E.mixed(q, r, d.b), f) }),
        ]
      case 'to-whole':
        return [
          { ...one, scene: wholeBars(d.n, d.b) },
          {
            ...t.say('frac.mixed.step.to-whole', {
              eq: E.eq(E.divide(E.num(d.n), E.num(d.b)), E.num(q)),
              result: E.eq(f, E.num(q)),
            }),
            uses: 'num.div.facts',
          },
        ]
      case 'check': {
        const rest = rat(d.n - d.b, d.b)
        return [
          {
            ...t.say('frac.mixed.step.still-more', {
              rest: fracExpr(d.n - d.b, d.b),
              eq: E.eq(fracExpr(d.n - d.b, d.b), E.mixedExpr(rest)),
            }),
            scene: wholeBars(d.n, d.b),
          },
          t.say('frac.mixed.step.done', {
            eq: E.eq(f, E.mixed(q, r, d.b)),
            name: d.person!.name,
          }),
          t.say('frac.mixed.step.answer', {
            option: t.say('frac.mixed.option.not-done', { rest: fracExpr(d.n - d.b, d.b) }),
          }),
        ]
      }
    }
  },
  hints(d, t) {
    const wholes = t.say('frac.mixed.hint.wholes', {
      b: d.b,
      eq: E.eq(fracExpr(d.b, d.b), E.num(1)),
    })
    switch (d.form) {
      case 'to-improper':
        return [
          t.say('frac.mixed.hint.parts', { b: d.b }),
          t.say('frac.mixed.hint.count', { q: wholesOf(d), rest: fracExpr(restOf(d), d.b) }),
        ]
      case 'check':
        return [t.say('frac.mixed.hint.check', { rest: fracExpr(d.n - d.b, d.b) }), wholes]
      case 'to-whole':
        return [
          wholes,
          t.say('frac.mixed.hint.divide-whole', { expr: E.divide(E.num(d.n), E.num(d.b)) }),
        ]
      default:
        return [wholes, t.say('frac.mixed.hint.divide', { expr: E.divide(E.num(d.n), E.num(d.b)) })]
    }
  },
  feedback(tag, d, t) {
    const q = wholesOf(d)
    const r = restOf(d)
    if (tag === 'frac.mixed.whole-added-to-num')
      return t.say('frac.mixed.feedback.whole-added-to-num', {
        q,
        b: d.b,
        eq: E.eq(E.num(q), fracExpr(q * d.b, d.b)),
      })
    if (tag === 'frac.mixed.whole-times-num')
      return t.say('frac.mixed.feedback.whole-times-num', {
        eq: E.eq(E.mixed(q, r, d.b), E.add(E.num(q), fracExpr(r, d.b))),
      })
    if (tag === 'frac.mixed.one-whole-only')
      return t.say('frac.mixed.feedback.one-whole-only', { rest: fracExpr(d.n - d.b, d.b) })
    return undefined
  },
})
