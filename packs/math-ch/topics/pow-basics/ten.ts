/**
 * Powers of ten (theory.md): `pow.ten` stages 1–3 of section 3, the bug rules of
 * section 6, the place-value table of section 4 and the explanations E and F of
 * section 8; and the helpers it shares with `pow.sci` (sci.ts) and pow-laws.
 * A missing exponent is a number field (48'000'000 = 4.8 · 10^□); a whole
 * notation is typed only where the factor is a single digit (3 · 10⁸), since
 * the term keypad has no decimal point.
 */
import {
  E,
  R,
  rat,
  type AnswerSpec,
  type Equation,
  type Expr,
  type Rational,
  type Rng,
} from '@openmathesis/core'
import {
  defineGenerator,
  type BugDef,
  type LevelDef,
  type PlaceValueTableScene,
  type Prompt,
  type Said,
  type Step,
  type Toolkit,
  localized,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'

// Shared helpers ----------------------------------------------------------------------

export const TEN = rat(10)

/** m · 10ⁿ; just 10ⁿ for m = 1. */
export function sciExpr(m: Rational, n: number | Expr): Expr {
  const power = E.pow(E.num(10), n)
  return R.eq(m, R.ONE) ? power : E.mul(E.num(m), power)
}

export const sciValue = (m: Rational, n: number): Rational => R.mul(m, R.pow(TEN, n))

/** The box of a missing number in math, written □ in the tree. */
export const BOX = E.v('□')

/** Math with a box: drawn as an empty square, read as "Kästchen". */
export function boxed(t: Toolkit, e: Expr | Equation): Said {
  return {
    text: t.math(e).replaceAll('□', '\\square'),
    spoken: t.speak(e).replaceAll('□', t.msg('pow.box')),
  }
}

/** Places after the point (0 for whole numbers). */
export const placesOf = (v: Rational): number => R.decimalPlaces(v) ?? 0

/** The digits of v without point and sign: 2.05 → "205", 0.4 → "4". */
export function digitString(v: Rational): string {
  return String(Math.abs(R.mul(v, R.pow(TEN, placesOf(v))).n))
}

/** Significant digits: 2.05 → 3, 48'000'000 → 2. */
export const significant = (v: Rational): number => digitString(v).replace(/0+$/, '').length

/** Digits by place, with zeros from the ones place to the first digit: 0.04 → {0: 0, −1: 0, −2: 4}. */
function digitsByPlace(v: Rational): Map<number, number> {
  const s = digitString(v)
  const places = placesOf(v)
  const out = new Map<number, number>()
  for (let i = 0; i < s.length; i++) out.set(s.length - 1 - i - places, Number(s[i]))
  const keys = [...out.keys()]
  for (let p = Math.max(...keys, 0); p >= Math.min(...keys, 0); p--) if (!out.has(p)) out.set(p, 0)
  return out
}

/** Place-value table: `from` in the first row, `to` in the result row (the digits move). */
export function shiftScene(from: Rational, to: Rational): PlaceValueTableScene {
  const a = digitsByPlace(from)
  const b = digitsByPlace(to)
  const keys = [...a.keys(), ...b.keys()]
  const hi = Math.max(...keys)
  const lo = Math.min(...keys)
  const places = Array.from({ length: hi - lo + 1 }, (_, i) => hi - i)
  return {
    type: 'place-value-table',
    places,
    rows: [
      { digits: places.map((p) => a.get(p) ?? null) },
      { digits: places.map((p) => b.get(p) ?? null), op: '=' },
    ],
  }
}

/** Exponent of the scientific notation of v > 0: 320'000 → 5, 125.5 → 2. */
export function exponentOf(v: Rational): number {
  let n = 0
  let x = v
  while (R.compare(x, TEN) >= 0) {
    x = R.div(x, TEN)
    n++
  }
  while (R.compare(x, R.ONE) < 0) {
    x = R.mul(x, TEN)
    n--
  }
  return n
}

/** Digits before the point of a number ≥ 1. */
export const digitsBefore = (v: Rational): number => String(Math.floor(R.toNumber(v))).length

export const DIGITS: Readonly<{ keypad: 'digits' }> = { keypad: 'digits' }

// ===================================================================================
// pow.ten
// ===================================================================================

/**
 * - value: m · 10ⁿ as a number (m = 1: 10ⁿ).
 * - exponent: the number, find n in m · 10^□.
 * - name: hundred, thousand, a million, a Milliarde as 10^□.
 */
export type PowTenData =
  | { readonly form: 'value'; readonly m: Rational; readonly n: number }
  | { readonly form: 'exponent'; readonly m: Rational; readonly n: number }
  | { readonly form: 'name'; readonly n: number }

type TenStage = 'million' | 'milliard' | 'whole' | 'decimal'

interface TenLevel extends LevelDef {
  readonly stage: TenStage
}

const TEN_LEVELS: readonly TenLevel[] = [
  {
    b: -1.2,
    stage: 'million',
    names: localized(
      'Zehnerpotenzen bis zur Million',
      'Puissances de dix jusqu’au million',
      'Potenze di dieci fino al milione',
      'Powers of ten up to a million',
      'Potenzas da diesch fin al milliun',
    ),
  },
  {
    b: -0.5,
    stage: 'milliard',
    names: localized(
      'Zehnerpotenzen bis zur Milliarde',
      'Puissances de dix jusqu’au milliard',
      'Potenze di dieci fino al miliardo',
      'Powers of ten up to a billion',
      'Potenzas da diesch fin a la milliarda',
    ),
  },
  {
    b: 0.3,
    stage: 'whole',
    names: localized(
      'Vielfache von Zehnerpotenzen',
      'Multiples de puissances de dix',
      'Multipli di potenze di dieci',
      'Multiples of powers of ten',
      'Multiplas da potenzas da diesch',
    ),
  },
  {
    b: 1,
    stage: 'decimal',
    names: localized(
      'Dezimalzahl mal Zehnerpotenz',
      'Nombre décimal fois puissance de dix',
      'Numero decimale per potenza di dieci',
      'Decimal times a power of ten',
      'Dumber decimal giada potenza da diesch',
    ),
  },
]

const NAMES: Readonly<Record<number, string>> = {
  2: 'hundred',
  3: 'thousand',
  6: 'million',
  9: 'milliard',
}

const NAMED: Readonly<Record<'million' | 'milliard', readonly number[]>> = {
  million: [2, 3, 6],
  milliard: [3, 6, 9],
}

function tenProblems(d: PowTenData, level: TenLevel): string[] {
  const out: string[] = []
  if (d.form === 'name') {
    if (level.stage !== 'million' && level.stage !== 'milliard') out.push('no names at this level')
    else if (!NAMED[level.stage].includes(d.n)) out.push(`no name for 10^${d.n} at this level`)
    return out
  }
  const value = sciValue(d.m, d.n)
  if (!R.isInteger(value) || R.compare(value, rat(10 ** 10)) >= 0)
    out.push('value is not a whole number below 10^10')
  switch (level.stage) {
    case 'million':
    case 'milliard': {
      const [lo, hi] = level.stage === 'million' ? [1, 6] : [4, 9]
      if (!R.eq(d.m, R.ONE)) out.push('factor must be 1')
      if (d.n < lo || d.n > hi) out.push(`exponent outside ${lo}–${hi}`)
      break
    }
    case 'whole':
      if (!R.isInteger(d.m) || d.m.n < 2 || d.m.n > 999 || d.m.n % 10 === 0)
        out.push('factor must be whole, 2–999, without a zero at the end')
      if (d.n < 1) out.push('exponent below 1')
      break
    case 'decimal': {
      const p = placesOf(d.m)
      if (p < 1 || p > 2) out.push('factor needs one or two decimal places')
      if (significant(d.m) > 3) out.push('factor has more than three significant digits')
      if (d.n < Math.max(2, p)) out.push('exponent below 2 or below the decimal places')
      break
    }
  }
  return out
}

/** A whole number 10^(k−1)…10^k − 1 without a zero at the end. */
export function noTrailingZero(rng: Rng, k: number): number {
  const x = rng.int(10 ** (k - 1), 10 ** k - 1)
  return x % 10 === 0 ? x + rng.int(1, 9) : x
}

function tenCandidate(level: TenLevel, rng: Rng): PowTenData {
  switch (level.stage) {
    case 'million':
    case 'milliard': {
      const form = rng.weighted([
        ['value', 2],
        ['exponent', 2],
        ['name', 1],
      ] as const)
      if (form === 'name') return { form, n: rng.pick(NAMED[level.stage]) }
      const n = level.stage === 'million' ? rng.int(1, 6) : rng.int(4, 9)
      return { form, m: R.ONE, n }
    }
    case 'whole': {
      const k = rng.weighted([
        [1, 5],
        [2, 4],
        [3, 2],
      ] as const)
      const m = k === 1 ? rng.int(2, 9) : noTrailingZero(rng, k)
      return { form: rng.chance(0.55) ? 'value' : 'exponent', m: rat(m), n: rng.int(1, 10 - k) }
    }
    case 'decimal': {
      const kind = rng.weighted([
        ['tenths', 2],
        ['two', 3],
        ['three', 2],
      ] as const)
      let m: Rational
      if (kind === 'tenths') m = rat(rng.int(1, 9), 10)
      else if (kind === 'two') m = rat(noTrailingZero(rng, 2), 10)
      else m = rat(noTrailingZero(rng, 3), rng.chance(0.5) ? 10 : 100)
      const hiPlace = digitsBefore(m) - 1
      const n = rng.int(Math.max(2, placesOf(m)), 9 - Math.max(hiPlace, 0))
      return { form: rng.chance(0.6) ? 'value' : 'exponent', m, n }
    }
  }
}

const TEN_FALLBACK: Readonly<Record<TenStage, PowTenData>> = {
  million: { form: 'value', m: R.ONE, n: 4 },
  milliard: { form: 'exponent', m: R.ONE, n: 9 },
  whole: { form: 'value', m: rat(7), n: 5 },
  decimal: { form: 'value', m: rat(5, 2), n: 3 },
}

const tenValue = (d: PowTenData): Rational =>
  d.form === 'name' ? R.pow(TEN, d.n) : sciValue(d.m, d.n)

function tenAnswer(d: PowTenData): Rational {
  return d.form === 'value' ? tenValue(d) : rat(d.n)
}

function tenBugs(d: PowTenData): BugDef[] {
  const list: (BugDef | undefined)[] = []
  if (d.form === 'value') {
    list.push({
      tag: 'pow.ten.exponent-is-digit-count',
      answer: numberValue(sciValue(d.m, d.n - 1)),
    })
    const p = placesOf(d.m)
    if (p >= 1)
      list.push({
        tag: 'pow.ten.zeros-appended',
        answer: numberValue(R.mul(tenValue(d), R.pow(TEN, p))),
      })
  } else {
    list.push({ tag: 'pow.ten.exponent-is-digit-count', answer: numberValue(d.n + 1) })
  }
  return distinctBugs(numberValue(tenAnswer(d)), list)
}

/** "10⁶ = 10 · 10 · 10 · 10 · 10 · 10". */
function tenFactors(n: number): Equation {
  return E.eq(
    E.pow(E.num(10), n),
    n === 1 ? E.num(10) : E.mul(...Array.from({ length: n }, () => E.num(10))),
  )
}

function renderTen(d: PowTenData, t: Toolkit): Prompt {
  switch (d.form) {
    case 'value':
      return {
        ...t.say('pow.ten.prompt.value', { expr: sciExpr(d.m, d.n) }),
        input: { kind: 'number', ...DIGITS },
      }
    case 'exponent':
      return {
        ...t.say('pow.ten.prompt.exponent', {
          eq: boxed(t, E.eq(E.num(tenValue(d)), sciExpr(d.m, BOX))),
        }),
        input: { kind: 'number', ...DIGITS },
      }
    case 'name':
      return {
        ...t.say('pow.ten.prompt.name', {
          name: NAMES[d.n]!,
          eq: boxed(t, E.pow(E.num(10), BOX)),
        }),
        input: { kind: 'number', ...DIGITS },
      }
  }
}

function explainTen(d: PowTenData, t: Toolkit): Step[] {
  const value = tenValue(d)
  if (d.form === 'name') {
    return [
      t.say('pow.ten.step.name', { name: NAMES[d.n]!, x: value, n: d.n }),
      t.say('common.result', { result: E.eq(E.num(value), E.pow(E.num(10), d.n)) }),
    ]
  }
  const power = sciExpr(d.m, d.n)
  const result =
    d.form === 'value'
      ? t.say('common.result', { result: E.eq(power, E.num(value)) })
      : t.say('common.result', { result: E.eq(E.num(value), power) })
  if (R.eq(d.m, R.ONE)) {
    return [
      t.say('pow.ten.step.factors', { eq: tenFactors(d.n), n: d.n }),
      t.say('pow.ten.step.zeros', { n: d.n, x: value }),
      result,
    ]
  }
  const shift: Step = {
    ...t.say(d.form === 'value' ? 'pow.ten.step.shift' : 'pow.ten.step.count-shift', {
      m: d.m,
      x: value,
      n: d.n,
      p: E.pow(E.num(10), d.n),
    }),
    scene: shiftScene(d.m, value),
    uses: 'dec.pow10',
  }
  const steps: Step[] = [shift]
  if (d.form === 'value' && d.n > placesOf(d.m)) steps.push(t.say('pow.ten.step.fill'))
  steps.push(result)
  return steps
}

function hintsTen(d: PowTenData, t: Toolkit): Said[] {
  if (d.form === 'name') return [t.say('pow.ten.hint.name'), t.say('pow.ten.hint.count-zeros')]
  if (R.eq(d.m, R.ONE)) {
    return d.form === 'value'
      ? [t.say('pow.ten.hint.factors', { p: E.pow(E.num(10), d.n) }), t.say('pow.ten.hint.zeros')]
      : [t.say('pow.ten.hint.factors-back'), t.say('pow.ten.hint.count-zeros')]
  }
  return [
    t.say('pow.ten.hint.table'),
    d.form === 'value'
      ? t.say('pow.ten.hint.shift', { n: d.n })
      : t.say('pow.ten.hint.count-shift', { m: d.m }),
  ]
}

function feedbackTen(tag: string, d: PowTenData, t: Toolkit): Said | undefined {
  switch (tag) {
    case 'pow.ten.exponent-is-digit-count':
      return t.say('pow.ten.feedback.digit-count', {
        eq: E.eq(E.pow(E.num(10), d.n), E.num(R.pow(TEN, d.n))),
        n: d.n,
      })
    case 'pow.ten.zeros-appended':
      return d.form === 'value'
        ? t.say('pow.ten.feedback.zeros-appended', { m: d.m, n: d.n })
        : undefined
    default:
      return undefined
  }
}

export const powTenGenerator = defineGenerator({
  id: 'pow.ten.basic',
  skill: 'pow.ten',
  levels: TEN_LEVELS,
  candidate: tenCandidate,
  fallback: (level) => TEN_FALLBACK[level.stage],
  check: tenProblems,
  answer: (d): AnswerSpec => ({ kind: 'number', value: tenAnswer(d) }),
  bugs: tenBugs,
  render: renderTen,
  explain: explainTen,
  hints: hintsTen,
  feedback: feedbackTen,
})
