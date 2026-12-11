/**
 * Adding to 100 with crossing ten (`num.add100.cross`, the key skill; theory.md
 * sections 1, 5 and 7, stages 4–6). `explain` picks the way from the numbers:
 * through the ten for a one-digit addend (38 + 7 = 38 + 2 + 5), stepwise for
 * two-digit addends (38 + 20 = 58, 58 + 7 = 65), the auxiliary task for an
 * addend ending in 8 or 9 (38 + 29 = 38 + 30 − 1), and with base-ten blocks
 * tens and ones separately with bundling (8 + 7 = 15 ones: one new ten).
 */
import { E, rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type LevelDef,
  type Scene,
  type Step,
  type Toolkit,
  localized,
  distinctBugs,
  numberValue,
} from '@openmathesis/pack-sdk'
import type { Add20Data, BondData } from '../num-add-sub-20/generators.ts'
import { blocks, onesOf, rechenstrich, stepLabel, tensOf } from '../num-numbers-100/common.ts'
import { tensAsOnes, type Tens100Data } from './tens.ts'

type Sub = NonNullable<Step['sub']>

/**
 * a + b with the ones adding to 10 or more. `line`: a Rechenstrich with the
 * jump; `blocks`: base-ten blocks of both numbers; `story`: a short story
 * without names in place of the bare task.
 */
export interface Add100CrossData {
  readonly a: number
  readonly b: number
  readonly form: 'line' | 'blocks' | 'calc'
  readonly story?: 'pages' | 'savings' | 'bus'
}

type Kind = 'one-digit' | 'two-digit' | 'special' | 'mixed'

interface Add100Level extends LevelDef {
  readonly kind: Kind
}

const LEVELS: readonly Add100Level[] = [
  {
    b: -0.8,
    kind: 'one-digit',
    names: localized(
      'Plus einstellige Zahl: 38 + 7',
      'Plus un nombre à un chiffre : 38 + 7',
      'Più un numero a una cifra: 38 + 7',
      'Plus a one-digit number: 38 + 7',
      'Plus in dumber cun ina cifra: 38 + 7',
    ),
  },
  {
    b: 0,
    kind: 'two-digit',
    names: localized(
      'Plus zweistellige Zahl: 38 + 27',
      'Plus un nombre à deux chiffres : 38 + 27',
      'Più un numero a due cifre: 38 + 27',
      'Plus a two-digit number: 38 + 27',
      'Plus in dumber cun duas cifras: 38 + 27',
    ),
  },
  {
    b: 0.6,
    kind: 'special',
    names: localized(
      'Mit 8 oder 9 am Ende oder bis zum vollen Zehner',
      'Avec 8 ou 9 aux unités, ou jusqu’à une dizaine entière',
      'Con 8 o 9 alle unità, o fino a una decina intera',
      'Ending in 8 or 9, or up to a whole ten',
      'Cun 8 u 9 a la fin u fin ad ina dieschina entira',
    ),
  },
  {
    b: 1.1,
    kind: 'mixed',
    names: localized(
      'Gemischt, mit Geschichten',
      'Mélangé, avec des histoires',
      'Misti, con storie',
      'Mixed, with stories',
      'Maschadà, cun istorgias',
    ),
  },
]

const FORMS: Record<Kind, readonly Add100CrossData['form'][]> = {
  'one-digit': ['line', 'blocks'],
  'two-digit': ['line', 'blocks', 'calc'],
  special: ['calc'],
  mixed: ['calc'],
}

/** The number to start from and the one to add: a one-digit first addend is swapped. */
const sorted = (d: { a: number; b: number }): readonly [number, number] =>
  d.a < 10 ? [d.b, d.a] : [d.a, d.b]

/**
 * A two-digit a and b with the ones v of b, u + v ≥ 11 (or = 10 with `full`),
 * the sum at most 99. Mostly the larger tens come first (38 + 27), the number
 * the stepwise way starts from.
 */
function pair(rng: Rng, v: number, full: boolean, oneDigit: boolean): [number, number] | undefined {
  const u = full ? 10 - v : rng.int(11 - v, 9)
  if (u < 1 || u > 9) return undefined
  if (oneDigit) return [10 * rng.int(1, 8) + u, v]
  const x = rng.int(1, 7)
  const y = rng.int(1, 8 - x)
  const [at, bt] = rng.chance(0.7)
    ? [Math.max(x, y), Math.min(x, y)]
    : [Math.min(x, y), Math.max(x, y)]
  return [10 * at + u, 10 * bt + v]
}

function pickTask(level: Add100Level, rng: Rng): Omit<Add100CrossData, 'form'> | undefined {
  switch (level.kind) {
    case 'one-digit': {
      const p = pair(rng, rng.int(3, 9), false, true)
      return p && { a: p[0], b: p[1] }
    }
    case 'two-digit': {
      const p = pair(rng, rng.int(2, 7), false, false)
      return p && { a: p[0], b: p[1] }
    }
    case 'special': {
      if (rng.chance(0.55)) {
        const p = pair(rng, rng.pick([8, 9]), false, false)
        return p && { a: p[0], b: p[1] }
      }
      // The sum is a full ten, now and then 100.
      if (rng.chance(0.3)) {
        const u = rng.int(1, 9)
        const at = rng.int(1, 8)
        return { a: 10 * at + u, b: 100 - 10 * at - u }
      }
      const p = pair(rng, rng.int(2, 8), true, false)
      return p && { a: p[0], b: p[1] }
    }
    case 'mixed': {
      const oneDigit = rng.chance(0.3)
      const p = pair(rng, rng.int(oneDigit ? 3 : 2, 9), false, oneDigit)
      if (!p) return undefined
      const story = rng.chance(0.25) ? rng.pick(['pages', 'savings', 'bus'] as const) : undefined
      const swap = oneDigit && !story && rng.chance(0.5)
      const task = swap ? { a: p[1], b: p[0] } : { a: p[0], b: p[1] }
      return story ? { ...task, story } : task
    }
  }
}

/** Reversed digits only now and then (theory.md section 7, "Avoid"). */
function tooPretty(d: { a: number; b: number }, rng: Rng): boolean {
  const rev = (x: number) => 10 * onesOf(x) + tensOf(x)
  return d.b >= 10 && (rev(d.a) === d.b || rev(d.a + d.b) === d.a) && rng.chance(0.75)
}

function pick(level: Add100Level, rng: Rng): Add100CrossData | undefined {
  const forms = FORMS[level.kind]
  for (let i = 0; i < 100; i++) {
    const task = pickTask(level, rng)
    if (!task || tooPretty(task, rng)) continue
    const form =
      forms.length === 1
        ? forms[0]!
        : rng.weighted<Add100CrossData['form']>(
            forms.length === 2
              ? [
                  ['line', 1],
                  ['blocks', 1],
                ]
              : [
                  ['line', 4],
                  ['blocks', 3],
                  ['calc', 3],
                ],
          )
    const d: Add100CrossData = { ...task, form }
    if (problemsOf(d, level).length === 0) return d
  }
  return undefined
}

function problemsOf(d: Add100CrossData, level: Add100Level): string[] {
  const problems: string[] = []
  const [big, small] = sorted(d)
  const u = onesOf(big)
  const v = onesOf(small)
  const sum = d.a + d.b
  if (!FORMS[level.kind].includes(d.form)) problems.push(`form ${d.form} not in the level`)
  if (big < 11 || u === 0 || v === 0 || u + v < 10) problems.push('the ones must cross ten')
  if (sum > 100) problems.push('sum at most 100')
  if (d.a < 10 && level.kind !== 'mixed') problems.push('a one-digit number first only when mixed')
  if (d.story && level.kind !== 'mixed') problems.push('stories only at the mixed level')
  if (d.story && d.a < 10) problems.push('stories keep the order')
  switch (level.kind) {
    case 'one-digit':
      if (small > 9 || u + v === 10) problems.push('two-digit + one-digit')
      break
    case 'two-digit':
      if (small < 10 || v > 7 || u + v === 10) problems.push('two-digit + two-digit')
      break
    case 'special':
      if (small < 10 || (v < 8 && u + v !== 10)) problems.push('ending in 8 or 9, or a full ten')
      break
    case 'mixed':
      if (u + v === 10) problems.push('mixed items cross into the ones')
      break
  }
  return problems
}

const FALLBACK: readonly Add100CrossData[] = [
  { a: 38, b: 7, form: 'line' },
  { a: 38, b: 27, form: 'line' },
  { a: 38, b: 29, form: 'calc' },
  { a: 46, b: 37, form: 'calc' },
]

type Path = 'through-ten' | 'stepwise' | 'auxiliary' | 'bundle'

/** The way `explain` and `hints` take (theory.md section 5). */
function pathOf(d: Add100CrossData): Path {
  if (d.form === 'blocks') return 'bundle'
  const [big, small] = sorted(d)
  if (small < 10) return 'through-ten'
  const v = onesOf(small)
  if (v >= 8 && big + small + (10 - v) <= 100) return 'auxiliary'
  return 'stepwise'
}

const sumExpr = (d: { a: number; b: number }) => E.add(E.num(d.a), E.num(d.b))

/** The Rechenstrich of the task: start, the jump, "?" at the end. */
function picture(d: Add100CrossData): Scene {
  const [big, small] = sorted(d)
  return rechenstrich(
    [
      { at: big, tone: 'a' },
      { at: big + small, label: '?' },
    ],
    [{ from: big, to: big + small, label: stepLabel(small) }],
    true,
  )
}

/** A one-digit step from `from`: to the next ten, then the rest (38 + 7 = 38 + 2 + 5). */
function throughTen(from: number, k: number, t: Toolkit): Step[] {
  const u = onesOf(from)
  const fill = 10 - u
  const ten = from + fill
  const rest = k - fill
  const fillBond: BondData = { whole: 10, part: u }
  const splitBond: BondData = { whole: k, part: fill }
  return [
    {
      ...t.say('num.add100.cross.step.fill', { from, fill, ten }),
      uses: 'num.bonds10',
      sub: { skill: 'num.bonds10', generator: 'num.bonds10.basic', data: fillBond },
    },
    {
      ...t.say('num.sub100.cross.step.split-ones', { s: k, u: fill, rest, ten }),
      uses: 'num.bonds10',
      sub: { skill: 'num.bonds10', generator: 'num.bonds10.basic', data: splitBond },
    },
    {
      ...t.say('num.sub100.cross.step.via-ten', {
        first: E.eq(E.add(E.num(from), E.num(fill)), E.num(ten)),
        second: E.eq(E.add(E.num(ten), E.num(rest)), E.num(ten + rest)),
      }),
      scene: rechenstrich(
        [
          { at: from, tone: 'a' },
          { at: ten, tone: 'b' },
          { at: ten + rest, tone: 'c' },
        ],
        [
          { from, to: ten, label: stepLabel(fill) },
          { from: ten, to: ten + rest, label: stepLabel(rest) },
        ],
      ),
    },
  ]
}

function stepwiseSteps(big: number, small: number, t: Toolkit): Step[] {
  const tens = 10 * tensOf(small)
  const v = onesOf(small)
  const mid = big + tens
  const sum = big + small
  const tensData: Tens100Data = { a: big, b: tens, op: 'add', form: 'calc' }
  const full = onesOf(sum) === 0
  const ones: Sub = full
    ? {
        skill: 'num.addsub100.tens',
        generator: 'num.addsub100.tens.basic',
        data: { a: mid, b: v, op: 'add', form: 'calc' } satisfies Tens100Data,
      }
    : {
        skill: 'num.add100.cross',
        generator: 'num.add100.cross.basic',
        data: { a: mid, b: v, form: 'calc' } satisfies Add100CrossData,
      }
  const ten = mid + 10 - onesOf(mid)
  return [
    {
      ...t.say('num.add100.nocross.step.tens', {
        b: small,
        tens,
        v,
        eq: E.eq(E.add(E.num(big), E.num(tens)), E.num(mid)),
      }),
      uses: 'num.addsub100.tens',
      sub: { skill: 'num.addsub100.tens', generator: 'num.addsub100.tens.basic', data: tensData },
    },
    {
      ...t.say('num.sub100.cross.step.add-ones', {
        eq: E.eq(E.add(E.num(mid), E.num(v)), E.num(sum)),
      }),
      scene: rechenstrich(
        [
          { at: big, tone: 'a' },
          { at: mid, tone: 'b' },
          ...(full ? [] : [{ at: ten, tone: 'b' as const }]),
          { at: sum, tone: 'c' },
        ],
        [
          { from: big, to: mid, label: stepLabel(tens) },
          ...(full
            ? [{ from: mid, to: sum, label: stepLabel(v) }]
            : [
                { from: mid, to: ten, label: stepLabel(ten - mid) },
                { from: ten, to: sum, label: stepLabel(sum - ten) },
              ]),
        ],
      ),
      uses: full ? 'num.addsub100.tens' : 'num.add100.cross',
      sub: ones,
    },
  ]
}

function auxiliarySteps(big: number, small: number, t: Toolkit): Step[] {
  const k = 10 - onesOf(small)
  const round = small + k
  const x = big + round
  const sum = big + small
  const tensData: Tens100Data = {
    a: big,
    b: round,
    op: 'add',
    form: 'calc',
  }
  return [
    {
      ...t.say('num.add100.cross.step.almost', {
        b: small,
        round,
        eq: E.eq(E.add(E.num(big), E.num(round)), E.num(x)),
      }),
      uses: 'num.addsub100.tens',
      sub: { skill: 'num.addsub100.tens', generator: 'num.addsub100.tens.basic', data: tensData },
    },
    {
      ...t.say('num.add100.cross.step.take-back', {
        k,
        eq: E.eq(E.sub(E.num(x), E.num(k)), E.num(sum)),
      }),
      scene: rechenstrich(
        [
          { at: big, tone: 'a' },
          { at: x, tone: 'b' },
          { at: sum, tone: 'c' },
        ],
        [
          { from: big, to: x, label: stepLabel(round) },
          { from: x, to: sum, label: stepLabel(-k) },
        ],
      ),
    },
  ]
}

/** Tens and ones separately: the ones make a new ten (8 + 7 = 15 = 10 + 5). */
function bundleSteps(big: number, small: number, t: Toolkit): Step[] {
  const u = onesOf(big)
  const v = onesOf(small)
  const ka = tensOf(big)
  const kb = tensOf(small)
  const ones = u + v
  const rest = ones - 10
  const kx = ka + kb + 1
  const onesData: Add20Data = { a: u, b: v, missing: 'sum' }
  return [
    {
      ...t.say('num.add100.cross.step.ones-first', {
        eq: E.eq(E.add(E.num(u), E.num(v)), E.num(ones)),
      }),
      uses: 'num.add20.cross',
      sub: { skill: 'num.add20.cross', generator: 'num.add20.cross.basic', data: onesData },
      scene: blocks([[ka + kb, ones]]),
    },
    {
      ...t.say('num.add100.cross.step.bundle', { ones, rest }),
      scene: blocks([
        [ka + kb, 0],
        [1, rest, 'b'],
      ]),
    },
    {
      ...t.say('num.add100.cross.step.count-tens', { ka, kb, kx, rest }),
      scene: blocks([[kx, rest]]),
    },
  ]
}

export const add100CrossGenerator = defineGenerator({
  id: 'num.add100.cross.basic',
  skill: 'num.add100.cross',
  levels: LEVELS,
  generate(level, rng): Add100CrossData {
    return pick(level, rng) ?? FALLBACK[LEVELS.indexOf(level)] ?? FALLBACK[0]!
  },
  check: problemsOf,
  answer: (d) => ({ kind: 'number', value: rat(d.a + d.b) }),
  bugs(d) {
    const sum = d.a + d.b
    const [big, small] = sorted(d)
    return distinctBugs(numberValue(sum), [
      { tag: 'num.add100.cross.ten-not-carried', answer: numberValue(sum - 10) },
      small >= 10
        ? {
            tag: 'num.addsub100.tens.tens-as-ones',
            answer: numberValue(big + tensOf(small) + onesOf(small)),
          }
        : undefined,
      small < 10
        ? { tag: 'num.add20.cross.count-on-includes-start', answer: numberValue(sum - 1) }
        : undefined,
    ])
  },
  render(d, t) {
    const input = { kind: 'number' } as const
    if (d.story) {
      const v = (n: number) => (d.story === 'savings' ? t.money(n * 100) : n)
      return { ...t.say(`num.add100.cross.story.${d.story}`, { a: v(d.a), b: v(d.b) }), input }
    }
    const [big, small] = sorted(d)
    const scene =
      d.form === 'line'
        ? picture(d)
        : d.form === 'blocks'
          ? blocks(
              [
                [tensOf(big), onesOf(big), 'a'],
                [tensOf(small), onesOf(small), 'b'],
              ],
              true,
            )
          : undefined
    return {
      ...t.say('common.calculate', { expr: sumExpr(d) }),
      ...(scene ? { scenes: [scene] } : {}),
      input,
    }
  },
  explain(d, t) {
    const sum = d.a + d.b
    const [big, small] = sorted(d)
    const steps: Step[] = []
    if (d.story) steps.push(t.say('common.calculate', { expr: sumExpr(d) }))
    if (d.a < 10) {
      steps.push(
        t.say('num.addsub10.step.swap', {
          eq: E.eq(sumExpr(d), E.add(E.num(big), E.num(small))),
        }),
      )
    }
    switch (pathOf(d)) {
      case 'through-ten':
        steps.push(...throughTen(big, small, t))
        break
      case 'stepwise':
        steps.push(...stepwiseSteps(big, small, t))
        break
      case 'auxiliary':
        steps.push(...auxiliarySteps(big, small, t))
        break
      case 'bundle':
        steps.push(...bundleSteps(big, small, t))
        break
    }
    steps.push(t.say('common.result', { result: E.eq(sumExpr(d), E.num(sum)) }))
    return steps
  },
  hints(d, t) {
    const [big, small] = sorted(d)
    const story = d.story ? [t.say('num.add100.cross.hint.story')] : []
    switch (pathOf(d)) {
      case 'through-ten': {
        const fill = 10 - onesOf(big)
        return [
          ...story,
          t.say('num.add100.cross.hint.to-ten', { a: big }),
          t.say('num.add100.cross.hint.rest', {
            eq: E.eq(E.add(E.num(big), E.num(fill)), E.num(big + fill)),
          }),
        ]
      }
      case 'auxiliary': {
        const round = small + 10 - onesOf(small)
        return [
          ...story,
          t.say('num.sub100.cross.hint.almost', { s: small, round }),
          t.say('num.add100.cross.hint.too-much', { expr: E.add(E.num(big), E.num(round)) }),
        ]
      }
      case 'bundle':
        return [t.say('num.add100.cross.hint.ones-first'), t.say('num.add100.cross.hint.bundle')]
      case 'stepwise':
      default: {
        const tens = 10 * tensOf(small)
        const mid = big + tens
        const v = onesOf(small)
        return [
          ...story,
          t.say('num.add100.cross.hint.tens-first', { b: small, tens }),
          t.say('num.sub100.cross.hint.tens', { expr: E.add(E.num(big), E.num(tens)) }),
          t.say('num.add100.cross.hint.ones', {
            expr: E.add(E.num(mid), E.num(v)),
            ten: mid + 10 - onesOf(mid),
          }),
        ]
      }
    }
  },
  feedback(tag, d, t) {
    const [big, small] = sorted(d)
    switch (tag) {
      case 'num.add100.cross.ten-not-carried': {
        const ones = onesOf(big) + onesOf(small)
        return t.say('num.add100.cross.feedback.ten-not-carried', {
          eq: E.eq(E.add(E.num(onesOf(big)), E.num(onesOf(small))), E.num(ones)),
          rest: ones - 10,
        })
      }
      case 'num.addsub100.tens.tens-as-ones':
        return tensAsOnes(small, t)
      case 'num.add20.cross.count-on-includes-start':
        return t.say('num.addsub10.feedback.count-on')
      default:
        return undefined
    }
  },
})
