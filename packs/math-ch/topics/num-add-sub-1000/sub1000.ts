/**
 * Semi-written subtraction to 1000 (num.sub1000.semi, theory.md sections 5–8).
 * `explain` takes away in parts by default (643 − 200 − 70 − 5), each step a
 * mental step of `num.addsub1000.mental`; it compensates for a subtrahend 1–5
 * below a full hundred (643 − 300 + 2) and counts up for close numbers and a
 * missing subtrahend. Four levels: no exchange, one, two, special numbers.
 */
import { E, rat, type Rng } from '@openmathesis/core'
import { defineGenerator, type LevelDef, type Step, type Toolkit } from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import { countUpJumps, rechenstrich, type Jump } from '../num-add-sub-100/generators.ts'
import { boxed } from '../num-add-sub-20/generators.ts'
import type { Mental1000Data } from './mental.ts'

const same = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

const n = (value: number) => E.num(value)

/** m − s = r; `missing` says which number the student finds. */
export interface Sub1000Data {
  readonly m: number
  readonly s: number
  readonly missing: 'diff' | 's'
}

interface Sub1000Level extends LevelDef {
  readonly kind: 'no-exchange' | 'one-exchange' | 'two-exchanges' | 'special'
}

const SUB1000_LEVELS: readonly Sub1000Level[] = [
  {
    b: -0.8,
    kind: 'no-exchange',
    names: same('Ohne Entbündeln', 'Sans échange', 'Senza cambio', 'No exchanging', 'Senza barat'),
  },
  {
    b: -0.1,
    kind: 'one-exchange',
    names: same('Einmal entbündeln', 'Un échange', 'Un cambio', 'Exchanging once', 'In barat'),
  },
  {
    b: 0.5,
    kind: 'two-exchanges',
    names: same(
      'Zweimal entbündeln',
      'Deux échanges',
      'Due cambi',
      'Exchanging twice',
      'Dus barats',
    ),
  },
  {
    b: 1.1,
    kind: 'special',
    names: same(
      'Nullen, fast volle Hunderter, nahe Zahlen, fehlende Zahl',
      'Zéros, presque une centaine entière, nombres proches, nombre manquant',
      'Zeri, quasi un centinaio intero, numeri vicini, numero mancante',
      'Zeros, almost a full hundred, close numbers, missing number',
      'Nullas, quasi ina tschientaina entira, dumbers vischins, dumber mancant',
    ),
  },
]

const digits = (x: number) => [Math.floor(x / 100), Math.floor(x / 10) % 10, x % 10] as const
const fromDigits = (h: number, t: number, u: number) => 100 * h + 10 * t + u
const diffOf = (d: Sub1000Data) => d.m - d.s
const answerOf = (d: Sub1000Data) => (d.missing === 's' ? d.s : diffOf(d))

/** Exchanges in the ones and in the tens of m − s. */
function exchanges(m: number, s: number): { ones: boolean; tens: boolean } {
  const [, tm, um] = digits(m)
  const [, ts, us] = digits(s)
  const ones = um < us
  return { ones, tens: tm - (ones ? 1 : 0) < ts }
}

/** How far x lies below a full hundred, when that is 1 to 5. */
function belowHundred(x: number): number | undefined {
  const rest = x % 100
  return rest >= 95 ? 100 - rest : undefined
}

const CLOSE = 40
const sameDigits = (x: number) => new Set(digits(x)).size === 1

function sub1000Problems(d: Sub1000Data, level: Sub1000Level): string[] {
  const problems: string[] = []
  const r = diffOf(d)
  const x = exchanges(d.m, d.s)
  if (d.m < 101 || d.m > 999 || d.s < 101 || d.s > 999 || r < 1)
    problems.push('three-digit numbers, minuend larger')
  if (d.s % 100 === 0 || sameDigits(d.m) || sameDigits(d.s))
    problems.push('no whole hundreds or repeated digits')
  if (level.kind !== 'special') {
    if ([...digits(d.m), ...digits(d.s)].includes(0) || r < 101 || d.missing !== 'diff')
      problems.push('digits 1–9, difference at least 101')
    if (r % 100 === 0 || belowHundred(d.s) !== undefined)
      problems.push('no full-hundred result, no subtrahend just below a full hundred')
  }
  switch (level.kind) {
    case 'no-exchange':
      if (x.ones || x.tens) problems.push('no exchange')
      break
    case 'one-exchange':
      if (x.ones === x.tens) problems.push('exactly one exchange')
      break
    case 'two-exchanges':
      if (!x.ones || !x.tens) problems.push('exchange in the ones and the tens')
      break
    case 'special': {
      const zero = digits(d.m).includes(0)
      const near = belowHundred(d.s) !== undefined
      const close = r <= CLOSE && Math.floor(d.m / 100) !== Math.floor(d.s / 100)
      if (d.missing === 's') {
        if (!x.ones || !x.tens || r < 101) problems.push('missing: two exchanges')
      } else if (!zero && !near && !close) problems.push('a zero, a near hundred or close numbers')
      if (!x.ones && !x.tens) problems.push('at least one exchange')
      if (d.m % 100 === 0 && !close) problems.push('not from a full hundred')
      break
    }
  }
  return problems
}

/** Digit pairs of s and r for the exchange pattern (an exchange in m − s is a carry in s + r). */
function pattern(rng: Rng, onesCarry: boolean, tensCarry: boolean): Sub1000Data | undefined {
  const pair = (carry: boolean, plusOne: number): [number, number] => {
    for (;;) {
      const x = rng.int(1, 9)
      const y = rng.int(1, 9)
      const sum = x + y + plusOne
      if (carry ? sum >= 11 : sum <= 9) return [x, y]
    }
  }
  const [us, ur] = pair(onesCarry, 0)
  const [ts, tr] = pair(tensCarry, onesCarry ? 1 : 0)
  const [hs, hr] = pair(false, tensCarry ? 1 : 0)
  const s = fromDigits(hs, ts, us)
  const r = fromDigits(hr, tr, ur)
  return { m: s + r, s, missing: 'diff' }
}

function special(rng: Rng): Sub1000Data | undefined {
  switch (
    rng.weighted<'zero' | 'near' | 'close' | 'missing'>([
      ['zero', 3],
      ['near', 3],
      ['close', 2],
      ['missing', 2],
    ])
  ) {
    case 'zero': {
      const h = rng.int(2, 9)
      const digit = rng.int(1, 9)
      const m = rng.chance(0.6) ? fromDigits(h, 0, digit) : fromDigits(h, digit, 0)
      const s = fromDigits(rng.int(1, h - 1), rng.int(1, 9), rng.int(1, 9))
      return { m, s, missing: 'diff' }
    }
    case 'near': {
      const s = 100 * rng.int(2, 8) - rng.int(1, 5)
      const m = fromDigits(rng.int(Math.floor(s / 100) + 1, 9), rng.int(1, 9), rng.int(1, 9))
      return { m, s, missing: 'diff' }
    }
    case 'close': {
      const s = fromDigits(rng.int(1, 8), rng.int(6, 9), rng.int(1, 9))
      return { m: s + rng.int(11, CLOSE), s, missing: 'diff' }
    }
    case 'missing': {
      const d = pattern(rng, true, true)
      return d && { ...d, missing: 's' }
    }
  }
}

function pickSub1000(level: Sub1000Level, rng: Rng): Sub1000Data | undefined {
  for (let i = 0; i < 200; i++) {
    let d: Sub1000Data | undefined
    switch (level.kind) {
      case 'no-exchange':
        d = pattern(rng, false, false)
        break
      case 'one-exchange': {
        const onesFirst = rng.chance(0.5)
        d = pattern(rng, onesFirst, !onesFirst)
        break
      }
      case 'two-exchanges':
        d = pattern(rng, true, true)
        break
      case 'special':
        d = special(rng)
        break
    }
    if (d && sub1000Problems(d, level).length === 0) return d
  }
  return undefined
}

const SUB1000_FALLBACK: readonly Sub1000Data[] = [
  { m: 687, s: 254, missing: 'diff' },
  { m: 643, s: 218, missing: 'diff' },
  { m: 643, s: 275, missing: 'diff' },
  { m: 643, s: 298, missing: 'diff' },
]

type Path = 'stepwise' | 'compensate' | 'count-up' | 'missing'

function pathOf(d: Sub1000Data): Path {
  if (d.missing === 's') return 'missing'
  if (diffOf(d) <= CLOSE) return 'count-up'
  if (belowHundred(d.s) !== undefined) return 'compensate'
  return 'stepwise'
}

const minus = (a: number, b: number) => E.sub(n(a), n(b))
const minusEq = (a: number, b: number) => E.eq(minus(a, b), n(a - b))

/** The parts of s: 275 → [200, 70, 5], without zeros. */
const partsOf = (s: number): number[] =>
  digits(s)
    .map((digit, i) => digit * 10 ** (2 - i))
    .filter((p) => p > 0)

/** The result with its check by addition (num.add1000.semi). */
function resultStep(d: Sub1000Data, t: Toolkit): Step {
  const r = diffOf(d)
  return {
    ...t.say('num.sub1000.semi.step.result', {
      result: minusEq(d.m, d.s),
      check: E.eq(E.add(n(r), n(d.s)), n(d.m)),
    }),
    uses: 'num.add1000.semi',
  }
}

/** One part taken away; across a ten or a hundred it expands into the mental step. */
function partStep(from: number, part: number, t: Toolkit): Step {
  const said = t.say('num.sub1000.semi.step.part', {
    place: part >= 100 ? 'h' : part >= 10 ? 't' : 'u',
    eq: minusEq(from, part),
  })
  const crosses = part < 10 ? from % 10 < part : part < 100 && from % 100 < part
  if (!crosses) return { ...said, uses: 'num.addsub1000.mental' }
  const data: Mental1000Data = { a: from, op: 'sub', b: part, missing: 'result' }
  return {
    ...said,
    uses: 'num.addsub1000.mental',
    sub: { skill: 'num.addsub1000.mental', generator: 'num.addsub1000.mental.basic', data },
  }
}

function stepwiseSteps(d: Sub1000Data, t: Toolkit): Step[] {
  const parts = partsOf(d.s)
  const steps: Step[] = [
    t.say('num.sub1000.semi.step.split', { s: d.s, eq: E.eq(n(d.s), E.add(...parts.map(n))) }),
  ]
  const jumps: Jump[] = []
  let at = d.m
  for (const part of parts) {
    steps.push(partStep(at, part, t))
    jumps.push([at, at - part])
    at -= part
  }
  const last = steps.length - 1
  steps[last] = { ...steps[last]!, scene: rechenstrich(jumps) }
  steps.push(resultStep(d, t))
  return steps
}

function compensateSteps(d: Sub1000Data, t: Toolkit): Step[] {
  const below = belowHundred(d.s)!
  const round = d.s + below
  const x = d.m - round
  return [
    t.say('num.sub1000.semi.step.almost', { s: d.s, round, eq: E.eq(n(d.s), minus(round, below)) }),
    t.say('num.sub1000.semi.step.round', { round, eq: minusEq(d.m, round) }),
    {
      ...t.say('num.sub1000.semi.step.give-back', {
        d: below,
        eq: E.eq(E.add(n(x), n(below)), n(diffOf(d))),
      }),
      scene: rechenstrich([
        [d.m, x],
        [x, diffOf(d)],
      ]),
    },
    resultStep(d, t),
  ]
}

/** Counting up from `from` to `to`: to the next hundred, whole hundreds, the rest. */
function countUpSteps(d: Sub1000Data, from: number, t: Toolkit): Step[] {
  const jumps = countUpJumps(from, d.m, 100)
  const total = d.m - from
  const steps: Step[] = [
    {
      ...t.say('num.sub1000.semi.step.count-up', { from, to: d.m }),
      scene: rechenstrich(jumps),
    },
    ...jumps.map(([a, b]) => ({
      ...t.say('num.sub1000.semi.step.jump', {
        from: a,
        to: b,
        eq: E.eq(E.add(n(a), n(b - a)), n(b)),
      }),
      uses: 'num.addsub1000.mental',
    })),
  ]
  if (jumps.length > 1) {
    steps.push(
      t.say('num.sub1000.semi.step.together', {
        eq: E.eq(E.add(...jumps.map(([a, b]) => n(b - a))), n(total)),
      }),
    )
  }
  steps.push(
    d.missing === 's'
      ? t.say('num.sub1000.semi.step.missing', { s: d.s, eq: minusEq(d.m, d.s) })
      : t.say('common.result', { result: minusEq(d.m, d.s) }),
  )
  return steps
}

export const sub1000SemiGenerator = defineGenerator({
  id: 'num.sub1000.semi.basic',
  skill: 'num.sub1000.semi',
  levels: SUB1000_LEVELS,
  generate(level, rng): Sub1000Data {
    return (
      pickSub1000(level, rng) ??
      SUB1000_FALLBACK[SUB1000_LEVELS.indexOf(level)] ??
      SUB1000_FALLBACK[0]!
    )
  },
  check: sub1000Problems,
  answer: (d) => ({ kind: 'number', value: rat(answerOf(d)) }),
  bugs(d) {
    if (d.missing !== 'diff') return []
    const [hm, tm, um] = digits(d.m)
    const [hs, ts, us] = digits(d.s)
    const below = belowHundred(d.s)
    return distinctBugs(numberValue(diffOf(d)), [
      {
        tag: 'num.sub1000.semi.smaller-from-larger',
        answer: numberValue(fromDigits(Math.abs(hm - hs), Math.abs(tm - ts), Math.abs(um - us))),
      },
      below === undefined || diffOf(d) <= 2 * below
        ? undefined
        : {
            tag: 'num.sub1000.semi.compensate-wrong-way',
            answer: numberValue(diffOf(d) - 2 * below),
          },
    ])
  },
  render(d, t) {
    if (d.missing === 's') {
      return {
        ...t.say('num.sub1000.semi.prompt.missing', {
          eq: boxed(t, [d.m, '-', null, '=', diffOf(d)]),
          m: d.m,
          r: diffOf(d),
        }),
        input: { kind: 'number' },
      }
    }
    return { ...t.say('common.calculate', { expr: minus(d.m, d.s) }), input: { kind: 'number' } }
  },
  explain(d, t) {
    switch (pathOf(d)) {
      case 'missing':
        return countUpSteps(d, diffOf(d), t)
      case 'count-up':
        return countUpSteps(d, d.s, t)
      case 'compensate':
        return compensateSteps(d, t)
      case 'stepwise':
        return stepwiseSteps(d, t)
    }
  },
  hints(d, t) {
    switch (pathOf(d)) {
      case 'missing':
        return [
          t.say('num.sub1000.semi.hint.missing', { m: d.m, r: diffOf(d) }),
          t.say('num.sub1000.semi.hint.next-hundred', {
            from: diffOf(d),
            next: Math.ceil(diffOf(d) / 100) * 100,
          }),
        ]
      case 'count-up':
        return [
          t.say('num.sub1000.semi.hint.close', { m: d.m, s: d.s }),
          t.say('num.sub1000.semi.hint.next-hundred', {
            from: d.s,
            next: Math.ceil(d.s / 100) * 100,
          }),
        ]
      case 'compensate': {
        const round = d.s + belowHundred(d.s)!
        return [
          t.say('num.sub1000.semi.hint.almost', { s: d.s, round }),
          t.say('num.sub1000.semi.hint.round', { expr: minus(d.m, round) }),
        ]
      }
      case 'stepwise': {
        const parts = partsOf(d.s)
        return [
          t.say('num.sub1000.semi.hint.split', { s: d.s }),
          t.say('num.sub1000.semi.hint.hundreds', { expr: minus(d.m, parts[0]!) }),
        ]
      }
    }
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'num.sub1000.semi.smaller-from-larger': {
        // The lowest place where the digit on top is the smaller one: 771 − 246, ones 1 − 6.
        const top = digits(d.m)
        const bottom = digits(d.s)
        const i = [2, 1].find((j) => top[j]! < bottom[j]!) ?? 2
        const h = Math.floor(d.s / 100) * 100
        return t.say('num.sub1000.semi.feedback.smaller-from-larger', {
          place: i === 1 ? 't' : 'u',
          wrong: minus(bottom[i]!, top[i]!),
          right: minus(top[i]!, bottom[i]!),
          task: minus(d.m, d.s),
          eq: minusEq(d.m, h),
        })
      }
      case 'num.sub1000.semi.compensate-wrong-way': {
        const below = belowHundred(d.s)!
        return t.say('num.sub1000.semi.feedback.compensate', {
          s: d.s,
          round: d.s + below,
          d: below,
        })
      }
      default:
        return undefined
    }
  },
})
