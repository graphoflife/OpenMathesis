/**
 * Subtracting to 100 with crossing ten (theory.md sections 5–7). `explain`
 * picks the strategy from the numbers (section 5): through the ten for a
 * one-digit subtrahend, counting up for close numbers, the auxiliary task for
 * a subtrahend ending in 8 or 9, otherwise stepwise, tens first. The ones step
 * of the stepwise way expands into this generator's own first level, and the
 * way through the ten into `num.bonds10.basic`.
 */
import { E, rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type LevelDef,
  type NumberLineScene,
  type Step,
  type Toolkit,
  localized,
  distinctBugs,
  numberValue,
} from '@openmathesis/pack-sdk'
import { boxed, MINUS, type BondData } from '../num-add-sub-20/generators.ts'

/** m − s = r; `missing` says which number the student finds. */
export interface Sub100Data {
  /** Minuend. */
  readonly m: number
  /** Subtrahend. */
  readonly s: number
  readonly missing: 'diff' | 's' | 'm'
}

interface Sub100Level extends LevelDef {
  readonly kind: 'one-digit' | 'two-digit' | 'special' | 'mixed'
}

const SUB100_LEVELS: readonly Sub100Level[] = [
  {
    b: -1,
    kind: 'one-digit',
    names: localized(
      'Minus einstellige Zahl',
      'Moins un nombre à un chiffre',
      'Meno un numero a una cifra',
      'Minus a one-digit number',
      'Minus in dumber cun ina cifra',
    ),
  },
  {
    b: -0.2,
    kind: 'two-digit',
    names: localized(
      'Minus zweistellige Zahl',
      'Moins un nombre à deux chiffres',
      'Meno un numero a due cifre',
      'Minus a two-digit number',
      'Minus in dumber cun duas cifras',
    ),
  },
  {
    b: 0.4,
    kind: 'special',
    names: localized(
      'Mit 8 oder 9 am Ende oder vom vollen Zehner',
      'Avec 8 ou 9 aux unités, ou depuis une dizaine entière',
      'Con 8 o 9 alle unità, o da una decina intera',
      'Ending in 8 or 9, or from a whole ten',
      'Cun 8 u 9 a la fin u d’ina dieschina entira',
    ),
  },
  {
    b: 1,
    kind: 'mixed',
    names: localized(
      'Nahe Zahlen und fehlende Zahlen',
      'Nombres proches et nombres manquants',
      'Numeri vicini e numeri mancanti',
      'Close numbers and missing numbers',
      'Dumbers vischins e dumbers mancants',
    ),
  },
]

const tensOf = (x: number) => Math.floor(x / 10)
const onesOf = (x: number) => x % 10
const reversed = (x: number) => 10 * onesOf(x) + tensOf(x)

/** Tens digit of the result and of the subtrahend for a two-digit task. */
function twoDigit(
  rng: Rng,
  v: number,
  ru: number,
  rMin: number,
  rMax: number,
): Sub100Data | undefined {
  const rt = rng.int(Math.max(1, tensOf(rMin)), tensOf(rMax))
  const r = 10 * rt + ru
  if (r < rMin || r > rMax) return undefined
  const s = 10 * rng.int(1, 9) + v
  if (r + s > 99) return undefined
  return { m: r + s, s, missing: 'diff' }
}

/** Reversed digits now and then only (theory.md section 7, "Avoid"). */
function tooPretty(d: Sub100Data, rng: Rng): boolean {
  const r = d.m - d.s
  return (reversed(d.m) === d.s || reversed(r) === d.m || reversed(r) === d.s) && rng.chance(0.75)
}

function pickSub100(level: Sub100Level, rng: Rng): Sub100Data | undefined {
  for (let i = 0; i < 100; i++) {
    let d: Sub100Data | undefined
    switch (level.kind) {
      case 'one-digit': {
        // Result first: the ones of r and s add to 11 or more (crossing, minuend not a full ten).
        const s = rng.int(3, 9)
        const r = 10 * rng.int(1, 8) + rng.int(11 - s, 9)
        d = { m: r + s, s, missing: 'diff' }
        break
      }
      case 'two-digit': {
        const v = rng.int(2, 7)
        d = twoDigit(rng, v, rng.int(11 - v, 9), 11, 69)
        break
      }
      case 'special': {
        if (rng.chance(0.5)) {
          const v = rng.pick([8, 9])
          d = twoDigit(rng, v, rng.int(10 - v, 9), 11, 69)
        } else {
          // Minuend a full ten: the ones of r and s add to exactly 10.
          const v = rng.int(2, 7)
          d = twoDigit(rng, v, 10 - v, 11, 69)
        }
        break
      }
      case 'mixed': {
        const kind = rng.weighted<'close' | 's' | 'm'>([
          ['close', 2],
          ['s', 1],
          ['m', 1],
        ])
        if (kind === 'close') {
          const r = rng.int(2, 9)
          const v = rng.int(Math.max(2, 10 - r), 9)
          const s = 10 * rng.int(1, 8) + v
          d = s + r <= 99 ? { m: s + r, s, missing: 'diff' } : undefined
        } else {
          const v = rng.int(2, 9)
          const task = twoDigit(rng, v, rng.int(11 - v, 9), 11, 69)
          d = task ? { ...task, missing: kind } : undefined
        }
        break
      }
    }
    if (d && sub100Problems(d, level).length === 0 && !tooPretty(d, rng)) return d
  }
  return undefined
}

function sub100Problems(d: Sub100Data, level: Sub100Level): string[] {
  const problems: string[] = []
  const r = d.m - d.s
  const u = onesOf(d.m)
  const v = onesOf(d.s)
  if (d.m > 99 || d.s < 1 || r < 1) problems.push('numbers out of range')
  if (v === 0 || v <= u) problems.push('must cross ten')
  switch (level.kind) {
    case 'one-digit':
      if (d.s < 3 || d.s > 9 || u === 0 || r < 11 || d.missing !== 'diff')
        problems.push('must be two-digit minus one-digit')
      break
    case 'two-digit':
      if (d.s < 10 || v < 2 || v > 7 || u === 0 || r < 11 || r > 69 || d.missing !== 'diff')
        problems.push('must be two-digit minus two-digit')
      break
    case 'special':
      if (d.s < 10 || (v < 8 && u !== 0) || r < 11 || r > 69 || d.missing !== 'diff')
        problems.push('must end in 8 or 9 or start from a full ten')
      break
    case 'mixed':
      if (d.s < 10) problems.push('subtrahend must be two-digit')
      if (d.missing === 'diff' ? r > 9 : r < 11 || r > 69 || u === 0)
        problems.push('must be close numbers or a missing number')
      break
  }
  return problems
}

const SUB100_FALLBACK: readonly Sub100Data[] = [
  { m: 43, s: 7, missing: 'diff' },
  { m: 63, s: 27, missing: 'diff' },
  { m: 72, s: 39, missing: 'diff' },
  { m: 72, s: 68, missing: 'diff' },
]

const answerOf = (d: Sub100Data) => (d.missing === 's' ? d.s : d.missing === 'm' ? d.m : d.m - d.s)

type Path = 'through-ten' | 'stepwise' | 'auxiliary' | 'count-up' | 'missing-s' | 'missing-m'

/** The strategy `explain` and `hints` use (theory.md section 5). */
function pathOf(d: Sub100Data): Path {
  if (d.missing === 's') return 'missing-s'
  if (d.missing === 'm') return 'missing-m'
  if (d.s < 10) return 'through-ten'
  if (d.m - d.s <= 10) return 'count-up'
  if (onesOf(d.s) >= 8) return 'auxiliary'
  return 'stepwise'
}

/** A jump on the Rechenstrich, from → to. */
export type Jump = readonly [number, number]

/** Rechenstrich with labelled jumps; the first stop is marked as start, the last as result. */
export function rechenstrich(jumps: readonly Jump[]): NumberLineScene {
  const stops = [jumps[0]![0], ...jumps.map((j) => j[1])]
  const label = (from: number, to: number) => (to > from ? `+${to - from}` : `${MINUS}${from - to}`)
  return {
    type: 'number-line',
    min: Math.min(...stops),
    max: Math.max(...stops),
    tick: 1,
    labelEvery: 1,
    empty: true,
    marks: stops.map((at, i) => ({
      at,
      tone: i === 0 ? 'a' : i === stops.length - 1 ? 'c' : 'b',
    })),
    jumps: jumps.map(([from, to]) => ({ from, to, label: label(from, to) })),
  }
}

/**
 * Counting up from `from` to `to`: to the next full ten (or hundred, with
 * `unit` 100), then whole tens (hundreds), then the rest.
 */
export function countUpJumps(from: number, to: number, unit = 10): Jump[] {
  const jumps: Jump[] = []
  let at = from
  const nextTen = Math.ceil(from / unit) * unit
  if (nextTen > at && nextTen <= to) {
    jumps.push([at, nextTen])
    at = nextTen
  }
  const lastTen = Math.floor(to / unit) * unit
  if (lastTen > at) {
    jumps.push([at, lastTen])
    at = lastTen
  }
  if (to > at) jumps.push([at, to])
  return jumps
}

const difference = (m: number, s: number) => E.sub(E.num(m), E.num(s))

/** The result with its check by the inverse task (uses num.add100.cross). */
function resultStep(d: Sub100Data, t: Toolkit): Step {
  const r = d.m - d.s
  return {
    ...t.say('num.sub100.cross.step.result', {
      result: E.eq(difference(d.m, d.s), E.num(r)),
      check: E.eq(E.add(E.num(r), E.num(d.s)), E.num(d.m)),
    }),
    uses: 'num.add100.cross',
  }
}

/** Counting-up steps: one per jump, the first to a full ten expanding into a bond to 10. */
function jumpSteps(from: number, to: number, t: Toolkit): Step[] {
  return countUpJumps(from, to).map(([a, b], i) => {
    const step = t.say('num.sub100.cross.step.jump', {
      from: a,
      to: b,
      eq: E.eq(E.add(E.num(a), E.num(b - a)), E.num(b)),
    })
    if (i > 0 || onesOf(a) === 0 || onesOf(b) !== 0) return step
    const bond: BondData = { whole: 10, part: onesOf(a) }
    return {
      ...step,
      uses: 'num.bonds10',
      sub: { skill: 'num.bonds10', generator: 'num.bonds10.basic', data: bond },
    }
  })
}

/** The jumps added up, when there is more than one. */
function togetherStep(jumps: readonly Jump[], total: number, t: Toolkit): Step[] {
  if (jumps.length < 2) return []
  return [
    t.say('num.sub100.cross.step.together', {
      eq: E.eq(E.add(...jumps.map(([a, b]) => E.num(b - a))), E.num(total)),
    }),
  ]
}

function throughTenSteps(d: Sub100Data, t: Toolkit): Step[] {
  const r = d.m - d.s
  const u = onesOf(d.m)
  if (u === 0) {
    const bond: BondData = { whole: 10, part: d.s }
    return [
      {
        ...t.say('num.sub100.cross.step.from-ten', {
          fact: E.eq(difference(10, d.s), E.num(10 - d.s)),
          eq: E.eq(difference(d.m, d.s), E.num(r)),
        }),
        scene: rechenstrich([[d.m, r]]),
        uses: 'num.bonds10',
        sub: { skill: 'num.bonds10', generator: 'num.bonds10.basic', data: bond },
      },
      resultStep(d, t),
    ]
  }
  const ten = d.m - u
  const bond: BondData = { whole: d.s, part: u }
  return [
    {
      ...t.say('num.sub100.cross.step.split-ones', { s: d.s, u, rest: d.s - u, ten }),
      uses: 'num.bonds10',
      sub: { skill: 'num.bonds10', generator: 'num.bonds10.basic', data: bond },
    },
    {
      ...t.say('num.sub100.cross.step.via-ten', {
        first: E.eq(difference(d.m, u), E.num(ten)),
        second: E.eq(difference(ten, d.s - u), E.num(r)),
      }),
      scene: rechenstrich([
        [d.m, ten],
        [ten, r],
      ]),
    },
    resultStep(d, t),
  ]
}

function stepwiseSteps(d: Sub100Data, t: Toolkit): Step[] {
  const r = d.m - d.s
  const tens = 10 * tensOf(d.s)
  const v = onesOf(d.s)
  const mid = d.m - tens
  const u = onesOf(mid)
  const jumps: Jump[] =
    u === 0
      ? [[mid, r]]
      : [
          [mid, mid - u],
          [mid - u, r],
        ]
  const ones: Step =
    u === 0
      ? {
          ...t.say('num.sub100.cross.step.from-ten', {
            fact: E.eq(difference(10, v), E.num(10 - v)),
            eq: E.eq(difference(mid, v), E.num(r)),
          }),
          uses: 'num.bonds10',
          sub: {
            skill: 'num.bonds10',
            generator: 'num.bonds10.basic',
            data: { whole: 10, part: v } satisfies BondData,
          },
        }
      : {
          ...t.say('num.sub100.cross.step.ones', { eq: E.eq(difference(mid, v), E.num(r)) }),
          uses: 'num.sub100.cross',
          sub: {
            skill: 'num.sub100.cross',
            generator: 'num.sub100.cross.basic',
            data: { m: mid, s: v, missing: 'diff' } satisfies Sub100Data,
          },
        }
  return [
    {
      ...t.say('num.sub100.cross.step.tens', {
        s: d.s,
        tens,
        v,
        eq: E.eq(difference(d.m, tens), E.num(mid)),
      }),
      uses: 'num.addsub100.tens',
    },
    { ...ones, scene: rechenstrich([[d.m, mid], ...jumps]) },
    resultStep(d, t),
  ]
}

function auxiliarySteps(d: Sub100Data, t: Toolkit): Step[] {
  const r = d.m - d.s
  const k = 10 - onesOf(d.s)
  const round = d.s + k
  const x = d.m - round
  return [
    {
      ...t.say('num.sub100.cross.step.almost', {
        s: d.s,
        round,
        eq: E.eq(difference(d.m, round), E.num(x)),
      }),
      uses: 'num.addsub100.tens',
    },
    {
      ...t.say('num.sub100.cross.step.give-back', {
        k,
        eq: E.eq(E.add(E.num(x), E.num(k)), E.num(r)),
      }),
      scene: rechenstrich([
        [d.m, x],
        [x, r],
      ]),
    },
    resultStep(d, t),
  ]
}

function countUpSteps(d: Sub100Data, t: Toolkit): Step[] {
  const r = d.m - d.s
  const jumps = countUpJumps(d.s, d.m)
  return [
    {
      ...t.say('num.sub100.cross.step.close', { s: d.s, m: d.m }),
      scene: rechenstrich(jumps),
    },
    ...jumpSteps(d.s, d.m, t),
    ...togetherStep(jumps, r, t),
    resultStep(d, t),
  ]
}

function missingSubtrahendSteps(d: Sub100Data, t: Toolkit): Step[] {
  const r = d.m - d.s
  const jumps = countUpJumps(r, d.m)
  return [
    {
      ...t.say('num.sub100.cross.step.distance', { r, m: d.m }),
      scene: rechenstrich(jumps),
    },
    ...jumpSteps(r, d.m, t),
    ...togetherStep(jumps, d.s, t),
    t.say('common.result', { result: E.eq(difference(d.m, d.s), E.num(r)) }),
  ]
}

function missingMinuendSteps(d: Sub100Data, t: Toolkit): Step[] {
  const r = d.m - d.s
  const tens = 10 * tensOf(d.s)
  const v = onesOf(d.s)
  const mid = r + tens
  return [
    t.say('num.sub100.cross.step.inverse', {
      task: boxed(t, [null, '-', d.s, '=', r]),
      inverse: boxed(t, [r, '+', d.s, '=', null]),
    }),
    {
      ...t.say('num.sub100.cross.step.add-tens', {
        eq: E.eq(E.add(E.num(r), E.num(tens)), E.num(mid)),
      }),
      uses: 'num.addsub100.tens',
    },
    {
      ...t.say('num.sub100.cross.step.add-ones', {
        eq: E.eq(E.add(E.num(mid), E.num(v)), E.num(d.m)),
      }),
      scene: rechenstrich([
        [r, mid],
        [mid, d.m],
      ]),
      uses: 'num.add100.cross',
    },
    t.say('common.result', { result: E.eq(difference(d.m, d.s), E.num(r)) }),
  ]
}

export const sub100CrossGenerator = defineGenerator({
  id: 'num.sub100.cross.basic',
  skill: 'num.sub100.cross',
  levels: SUB100_LEVELS,
  generate(level, rng): Sub100Data {
    return (
      pickSub100(level, rng) ?? SUB100_FALLBACK[SUB100_LEVELS.indexOf(level)] ?? SUB100_FALLBACK[0]!
    )
  },
  check: sub100Problems,
  answer: (d) => ({ kind: 'number', value: rat(answerOf(d)) }),
  bugs(d) {
    if (d.missing !== 'diff') return []
    const r = d.m - d.s
    const u = onesOf(d.m)
    const v = onesOf(d.s)
    const k = 10 - v
    return distinctBugs(numberValue(r), [
      {
        tag: 'num.sub100.cross.smaller-from-larger',
        answer: numberValue(10 * (tensOf(d.m) - tensOf(d.s)) + (v - u)),
      },
      { tag: 'num.sub100.cross.ten-not-reduced', answer: numberValue(r + 10) },
      { tag: 'num.sub100.cross.count-back-includes-start', answer: numberValue(r + 1) },
      v >= 8 && r - 2 * k >= 0
        ? { tag: 'num.sub100.cross.compensate-wrong-way', answer: numberValue(r - 2 * k) }
        : undefined,
    ])
  },
  render(d, t) {
    const r = d.m - d.s
    if (d.missing === 's') {
      return {
        ...t.say('num.sub100.cross.prompt.missing-second', {
          eq: boxed(t, [d.m, '-', null, '=', r]),
          m: d.m,
          r,
        }),
        input: { kind: 'number' },
      }
    }
    if (d.missing === 'm') {
      return {
        ...t.say('num.sub100.cross.prompt.missing-first', {
          eq: boxed(t, [null, '-', d.s, '=', r]),
          s: d.s,
          r,
        }),
        input: { kind: 'number' },
      }
    }
    return {
      ...t.say('common.calculate', { expr: difference(d.m, d.s) }),
      input: { kind: 'number' },
    }
  },
  explain(d, t) {
    switch (pathOf(d)) {
      case 'through-ten':
        return throughTenSteps(d, t)
      case 'stepwise':
        return stepwiseSteps(d, t)
      case 'auxiliary':
        return auxiliarySteps(d, t)
      case 'count-up':
        return countUpSteps(d, t)
      case 'missing-s':
        return missingSubtrahendSteps(d, t)
      case 'missing-m':
        return missingMinuendSteps(d, t)
    }
  },
  hints(d, t) {
    const r = d.m - d.s
    const v = onesOf(d.s)
    switch (pathOf(d)) {
      case 'through-ten': {
        const u = onesOf(d.m)
        return [
          t.say('num.sub100.cross.hint.to-ten'),
          u === 0
            ? t.say('num.sub100.cross.hint.from-ten', { fact: difference(10, d.s) })
            : t.say('num.sub100.cross.hint.rest', { eq: E.eq(difference(d.m, u), E.num(d.m - u)) }),
        ]
      }
      case 'stepwise': {
        const tens = 10 * tensOf(d.s)
        const mid = d.m - tens
        return [
          t.say('num.sub100.cross.hint.tens-first'),
          t.say('num.sub100.cross.hint.tens', { expr: difference(d.m, tens) }),
          onesOf(mid) === 0
            ? t.say('num.sub100.cross.hint.from-ten', { fact: difference(10, v) })
            : t.say('num.sub100.cross.hint.ones', {
                expr: difference(mid, v),
                ten: mid - onesOf(mid),
              }),
        ]
      }
      case 'auxiliary': {
        const round = d.s + 10 - v
        return [
          t.say('num.sub100.cross.hint.almost', { s: d.s, round }),
          t.say('num.sub100.cross.hint.too-much', { expr: difference(d.m, round) }),
        ]
      }
      case 'count-up':
      case 'missing-s': {
        const from = d.missing === 's' ? r : d.s
        const next = countUpJumps(from, d.m)[0]![1]
        return [
          t.say('num.sub100.cross.hint.count-up', { from, to: d.m }),
          next === d.m
            ? t.say('num.sub100.cross.hint.from-ten', {
                fact: boxed(t, [onesOf(from), '+', null, '=', 10]),
              })
            : t.say('num.sub100.cross.hint.count-up-rest', {
                from,
                next,
                jump: next - from,
                to: d.m,
              }),
        ]
      }
      case 'missing-m':
        return [
          t.say('num.sub100.cross.hint.inverse', { task: boxed(t, [null, '-', d.s, '=', r]) }),
          t.say('num.sub100.cross.hint.add', { expr: E.add(E.num(r), E.num(d.s)) }),
        ]
    }
  },
  feedback(tag, d, t) {
    const u = onesOf(d.m)
    const v = onesOf(d.s)
    switch (tag) {
      case 'num.sub100.cross.smaller-from-larger': {
        const part = d.s < 10 ? u : 10 * tensOf(d.s)
        return t.say('num.sub100.cross.feedback.smaller-from-larger', {
          ones: difference(u, v),
          turned: difference(v, u),
          task: difference(d.m, d.s),
          eq: E.eq(difference(d.m, part), E.num(d.m - part)),
        })
      }
      case 'num.sub100.cross.ten-not-reduced':
        return t.say('num.sub100.cross.feedback.ten-not-reduced', {
          eq: E.eq(E.num(d.m), E.add(E.num(d.m - u - 10), E.num(u + 10))),
          tens: tensOf(d.m) - 1,
        })
      case 'num.sub100.cross.count-back-includes-start':
        return t.say('num.sub100.cross.feedback.count-back')
      case 'num.sub100.cross.compensate-wrong-way':
        return t.say('num.sub100.cross.feedback.compensate', {
          round: d.s + 10 - v,
          k: 10 - v,
          s: d.s,
        })
      default:
        return undefined
    }
  },
})
