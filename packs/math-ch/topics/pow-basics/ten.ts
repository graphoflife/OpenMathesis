/**
 * Powers of ten and scientific notation (theory.md): `pow.ten` stages 1–3 and
 * `pow.sci` stages 1–5 of section 3, the bug rules of section 6, the
 * place-value table of section 4 and the explanations E and F of section 8.
 * A missing exponent is a number field (48'000'000 = 4.8 · 10^□); a whole
 * notation is typed only where the factor is a single digit (3 · 10⁸), since
 * the term keypad has no decimal point.
 */
import {
  answerValueOf,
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
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'

const same = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

// Shared helpers ----------------------------------------------------------------------

const TEN = rat(10)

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
const placesOf = (v: Rational): number => R.decimalPlaces(v) ?? 0

/** The digits of v without point and sign: 2.05 → "205", 0.4 → "4". */
function digitString(v: Rational): string {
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
const digitsBefore = (v: Rational): number => String(Math.floor(R.toNumber(v))).length

const DIGITS: Readonly<{ keypad: 'digits' }> = { keypad: 'digits' }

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
    names: same(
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
    names: same(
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
    names: same(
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
    names: same(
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
function noTrailingZero(rng: Rng, k: number): number {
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
  generate(level, rng): PowTenData {
    for (let i = 0; i < 200; i++) {
      const data = tenCandidate(level, rng)
      if (tenProblems(data, level).length === 0) return data
    }
    return TEN_FALLBACK[level.stage]
  },
  check: tenProblems,
  answer: (d): AnswerSpec => ({ kind: 'number', value: tenAnswer(d) }),
  bugs: tenBugs,
  render: renderTen,
  explain: explainTen,
  hints: hintsTen,
  feedback: feedbackTen,
})

// ===================================================================================
// pow.sci
// ===================================================================================

/** A number in a comparison: m · 10ⁿ, or written out (`plain`). */
export interface SciItem {
  readonly m: Rational
  readonly n: number
  readonly plain: boolean
}

/**
 * - to-number: m · 10ⁿ as a number. display: the same from a calculator display (mEn).
 * - to-exponent: the number given, find n in m · 10^□.
 * - write: a round number in scientific notation, typed whole (m is one digit).
 * - is-sci: is a · 10ⁿ in scientific notation? (choice)
 * - normalise: a · 10ⁿ with a outside 1…10 as b · 10^□.
 * - compare: <, = or > (choice). largest: the largest of three (choice).
 * - round: x ≈ □ · 10ⁿ with one decimal place.
 */
export type PowSciData =
  | { readonly form: 'to-number'; readonly m: Rational; readonly n: number }
  | { readonly form: 'display'; readonly m: Rational; readonly n: number }
  | { readonly form: 'to-exponent'; readonly m: Rational; readonly n: number }
  | { readonly form: 'write'; readonly m: Rational; readonly n: number }
  | { readonly form: 'is-sci'; readonly a: Rational; readonly n: number }
  | { readonly form: 'normalise'; readonly a: Rational; readonly n: number }
  | { readonly form: 'compare'; readonly left: SciItem; readonly right: SciItem }
  | { readonly form: 'largest'; readonly items: readonly SciItem[] }
  | { readonly form: 'round'; readonly x: number; readonly n: number }

type SciStage = 'to-number' | 'to-notation' | 'normalise' | 'compare' | 'data'

interface SciLevel extends LevelDef {
  readonly stage: SciStage
}

const SCI_LEVELS: readonly SciLevel[] = [
  {
    b: -1.2,
    stage: 'to-number',
    names: same(
      'Von der Schreibweise zur Zahl',
      'De la notation au nombre',
      'Dalla notazione al numero',
      'From the notation to the number',
      'Da la notaziun al dumber',
    ),
  },
  {
    b: -0.5,
    stage: 'to-notation',
    names: same(
      'Von der Zahl zur Schreibweise',
      'Du nombre à la notation',
      'Dal numero alla notazione',
      'From the number to the notation',
      'Dal dumber a la notaziun',
    ),
  },
  {
    b: 0.2,
    stage: 'normalise',
    names: same(
      'Mehr Ziffern, Faktor anpassen',
      'Plus de chiffres, ajuster le facteur',
      'Più cifre, adattare il fattore',
      'More digits, adjusting the factor',
      'Dapli cifras, adattar il factur',
    ),
  },
  {
    b: 0.8,
    stage: 'compare',
    names: same('Vergleichen', 'Comparer', 'Confrontare', 'Comparing', 'Cumparegliar'),
  },
  {
    b: 1.3,
    stage: 'data',
    names: same(
      'Runden und Taschenrechner',
      'Arrondir et calculatrice',
      'Arrotondare e calcolatrice',
      'Rounding and the calculator',
      'Arrundar e maschina da quintar',
    ),
  },
]

const isFactor = (m: Rational): boolean => R.compare(m, R.ONE) >= 0 && R.compare(m, TEN) < 0

const itemValue = (x: SciItem): Rational => sciValue(x.m, x.n)

function sciProblems(d: PowSciData, level: SciLevel): string[] {
  const out: string[] = []
  const factorOk = (m: Rational, maxSig: number) => {
    if (!isFactor(m)) out.push('factor not between 1 and 10')
    else if (R.eq(m, R.ONE)) out.push('factor 1 is pow.ten')
    if (significant(m) > maxSig) out.push(`factor has more than ${maxSig} significant digits`)
  }
  const exponentOk = (n: number, hi: number) => {
    if (n < 2 || n > hi) out.push(`exponent outside 2–${hi}`)
  }
  const allowed: Readonly<Record<SciStage, readonly PowSciData['form'][]>> = {
    'to-number': ['to-number'],
    'to-notation': ['to-exponent', 'write', 'is-sci'],
    normalise: ['to-exponent', 'normalise'],
    compare: ['compare', 'largest'],
    data: ['round', 'display'],
  }
  if (!allowed[level.stage].includes(d.form)) out.push(`form ${d.form} not at this level`)
  switch (d.form) {
    case 'to-number':
    case 'display':
      factorOk(d.m, 3)
      exponentOk(d.n, 9)
      if (d.n < placesOf(d.m)) out.push('value is not whole')
      break
    case 'to-exponent':
      factorOk(d.m, level.stage === 'normalise' ? 4 : 2)
      exponentOk(d.n, 9)
      if (level.stage === 'normalise' && significant(d.m) < 3)
        out.push('needs three or four significant digits at this level')
      break
    case 'write':
      factorOk(d.m, 1)
      exponentOk(d.n, 9)
      break
    case 'is-sci':
      if (significant(d.a) > 2) out.push('more than two significant digits')
      exponentOk(d.n, 9)
      break
    case 'normalise': {
      if (isFactor(d.a)) out.push('already in scientific notation')
      if (significant(d.a) > 3) out.push('more than three significant digits')
      const n = d.n + exponentOf(d.a)
      exponentOk(n, 9)
      if (d.n < 1) out.push('exponent below 1')
      break
    }
    case 'compare': {
      for (const x of [d.left, d.right]) {
        factorOk(x.m, 3)
        exponentOk(x.n, 12)
        if (x.plain && x.n > 9) out.push('written-out number above 10^9')
      }
      if (d.left.plain && d.right.plain) out.push('both written out')
      break
    }
    case 'largest': {
      if (d.items.length !== 3) out.push('needs three numbers')
      for (const x of d.items) {
        factorOk(x.m, 3)
        exponentOk(x.n, 12)
      }
      const values = d.items.map(itemValue)
      if (new Set(values.map(R.ratToString)).size !== values.length) out.push('equal numbers')
      break
    }
    case 'round': {
      const m = R.div(rat(d.x), R.pow(TEN, d.n))
      if (!isFactor(m)) out.push('number does not fit the exponent')
      else if (!isFactor(roundedFactor(d.x, d.n))) out.push('rounds up to 10')
      else if (R.isInteger(roundedFactor(d.x, d.n))) out.push('rounds to a whole factor (x.0)')
      if (significant(rat(d.x)) < 4 || significant(rat(d.x)) > 5)
        out.push('needs four or five significant digits')
      exponentOk(d.n, 9)
      break
    }
  }
  return out
}

/** A factor 1…10 with `sig` significant digits (the last one not 0). */
function factor(rng: Rng, sig: number): Rational {
  if (sig === 1) return rat(rng.int(2, 9))
  return rat(noTrailingZero(rng, sig), 10 ** (sig - 1))
}

function sciItem(rng: Rng, n: number, plain = false): SciItem {
  return { m: factor(rng, rng.int(1, 2)), n, plain }
}

function sciCandidate(level: SciLevel, rng: Rng): PowSciData {
  switch (level.stage) {
    case 'to-number': {
      const m = factor(
        rng,
        rng.weighted([
          [1, 1],
          [2, 5],
          [3, 3],
        ] as const),
      )
      return { form: 'to-number', m, n: rng.int(Math.max(2, placesOf(m)), 9) }
    }
    case 'to-notation': {
      const form = rng.weighted([
        ['to-exponent', 3],
        ['write', 2],
        ['is-sci', 1],
      ] as const)
      if (form === 'to-exponent') return { form, m: factor(rng, 2), n: rng.int(2, 9) }
      if (form === 'write') return { form, m: factor(rng, 1), n: rng.int(2, 9) }
      const kind = rng.weighted([
        ['yes', 1],
        ['big', 1],
        ['small', 1],
      ] as const)
      const a =
        kind === 'yes'
          ? factor(rng, 2)
          : kind === 'big'
            ? rat(noTrailingZero(rng, 2))
            : rat(rng.int(1, 9), 10)
      return { form, a, n: rng.int(2, 9) }
    }
    case 'normalise': {
      if (rng.chance(0.4)) {
        const m = factor(rng, rng.int(3, 4))
        return { form: 'to-exponent', m, n: rng.int(2, 9) }
      }
      const k = rng.weighted([
        [1, 4],
        [2, 2],
        [-1, 2],
      ] as const)
      const b = factor(rng, rng.int(1, 2))
      const a = R.mul(b, R.pow(TEN, k))
      return { form: 'normalise', a, n: rng.int(Math.max(1, 2 - k), 9 - k) }
    }
    case 'compare': {
      if (rng.chance(0.6)) {
        const kind = rng.weighted([
          ['apart', 6],
          ['equal-exp', 2],
          ['same-number', 1],
        ] as const)
        const n = rng.int(3, 10)
        const plain = rng.chance(0.3)
        let pair: [SciItem, SciItem]
        if (kind === 'same-number') {
          const x = sciItem(rng, Math.min(n, 9))
          pair = [{ ...x, plain: true }, x]
        } else if (kind === 'equal-exp') {
          pair = [sciItem(rng, n), sciItem(rng, n)]
        } else {
          // The larger exponent mostly gets the smaller factor (theory.md section 6).
          const big = sciItem(
            rng,
            n +
              rng.weighted([
                [1, 3],
                [2, 1],
              ] as const),
          )
          let small = sciItem(rng, n)
          for (let i = 0; i < 20 && rng.chance(0.85) && R.compare(small.m, big.m) <= 0; i++)
            small = sciItem(rng, n)
          pair = [big, small]
        }
        const [l, r] = rng.chance(0.5) ? pair : [pair[1], pair[0]]
        // A written-out number on one side now and then (to 10⁹ only).
        const left = plain && !r.plain && l.n <= 9 ? { ...l, plain: true } : l
        return { form: 'compare', left, right: r }
      }
      const n = rng.int(4, 8)
      const items: SciItem[] = [
        sciItem(rng, n + 1),
        { m: rat(rng.int(85, 99), 10), n, plain: false },
        sciItem(rng, n - 1),
      ]
      const plainAt = rng.chance(0.4) ? rng.int(0, 2) : -1
      return {
        form: 'largest',
        items: rng.shuffle(items.map((x, i) => (i === plainAt ? { ...x, plain: true } : x))),
      }
    }
    case 'data': {
      if (rng.chance(0.5)) {
        const m = factor(rng, rng.int(2, 3))
        return { form: 'display', m, n: rng.int(Math.max(3, placesOf(m)), 9) }
      }
      const sig = rng.int(4, 5)
      const n = rng.int(sig - 1, 9)
      const digits = noTrailingZero(rng, sig)
      return { form: 'round', x: digits * 10 ** (n - sig + 1), n }
    }
  }
}

const SCI_FALLBACK: Readonly<Record<SciStage, PowSciData>> = {
  'to-number': { form: 'to-number', m: rat(32, 10), n: 5 },
  'to-notation': { form: 'to-exponent', m: rat(48, 10), n: 7 },
  normalise: { form: 'normalise', a: rat(25), n: 6 },
  compare: {
    form: 'compare',
    left: { m: rat(3), n: 8, plain: false },
    right: { m: rat(9), n: 7, plain: false },
  },
  data: { form: 'round', x: 8962000, n: 6 },
}

const RELATIONS = ['<', '=', '>'] as const
const RELATION_WORDS = { '<': 'less', '=': 'equal', '>': 'greater' } as const

/** Index of <, = or > for a against b. */
const relationIndex = (a: Rational, b: Rational): number => R.compare(a, b) + 1

/** The factor of x · 10⁻ⁿ rounded to one decimal place (half up, exact). */
function roundedFactor(x: number, n: number): Rational {
  const scale = 10 ** (n - 1)
  return rat(R.floor(R.div(rat(x + scale / 2), rat(scale))), 10)
}

function largestIndex(values: readonly Rational[]): number {
  let best = 0
  values.forEach((v, i) => {
    if (R.compare(v, values[best]!) > 0) best = i
  })
  return best
}

function sciAnswer(d: PowSciData): AnswerSpec {
  switch (d.form) {
    case 'to-number':
    case 'display':
      return { kind: 'number', value: sciValue(d.m, d.n) }
    case 'to-exponent':
      return { kind: 'number', value: rat(d.n) }
    case 'write':
      return { kind: 'expression', value: sciExpr(d.m, d.n), scientific: true }
    case 'is-sci':
      return { kind: 'choice', count: 2, correct: isFactor(d.a) ? 0 : 1 }
    case 'normalise':
      return { kind: 'number', value: rat(d.n + exponentOf(d.a)) }
    case 'compare':
      return {
        kind: 'choice',
        count: 3,
        correct: relationIndex(itemValue(d.left), itemValue(d.right)),
      }
    case 'largest':
      return { kind: 'choice', count: 3, correct: largestIndex(d.items.map(itemValue)) }
    case 'round':
      return { kind: 'number', value: roundedFactor(d.x, d.n) }
  }
}

/** Zeros at the end of a whole number. */
function trailingZeros(v: Rational): number {
  if (!R.isInteger(v) || v.n === 0) return 0
  let k = 0
  let x = v.n
  while (x % 10 === 0) {
    x /= 10
    k++
  }
  return k
}

function sciBugs(d: PowSciData): BugDef[] {
  const correct = sciAnswer(d)
  const list: (BugDef | undefined)[] = []
  switch (d.form) {
    case 'to-number':
    case 'display': {
      const value = sciValue(d.m, d.n)
      const p = placesOf(d.m)
      if (p >= 1)
        list.push({
          tag: 'pow.ten.zeros-appended',
          answer: numberValue(R.mul(value, R.pow(TEN, p))),
        })
      list.push({ tag: 'pow.sci.digits-counted', answer: numberValue(R.div(value, TEN)) })
      break
    }
    case 'to-exponent': {
      list.push({ tag: 'pow.sci.digits-counted', answer: numberValue(d.n + 1) })
      const value = sciValue(d.m, d.n)
      if (significant(d.m) >= 2 && R.isInteger(value))
        list.push({ tag: 'pow.sci.zeros-counted', answer: numberValue(trailingZeros(value)) })
      break
    }
    case 'write':
      list.push({
        tag: 'pow.sci.digits-counted',
        answer: { kind: 'expression', value: sciExpr(d.m, d.n + 1) },
      })
      break
    case 'normalise':
      list.push({
        tag: 'pow.sci.exponent-wrong-way',
        answer: numberValue(d.n - exponentOf(d.a)),
      })
      break
    case 'compare':
      if (d.left.n !== d.right.n)
        list.push({
          tag: 'pow.sci.compare-by-factor',
          answer: { kind: 'choice', index: relationIndex(d.left.m, d.right.m) },
        })
      break
    case 'largest': {
      const byFactor = largestIndex(d.items.map((x) => x.m))
      const ties = d.items.filter((x) => R.eq(x.m, d.items[byFactor]!.m)).length
      if (ties === 1)
        list.push({ tag: 'pow.sci.compare-by-factor', answer: { kind: 'choice', index: byFactor } })
      break
    }
    default:
      break
  }
  return distinctBugs(answerValueOf(correct), list)
}

/** The item as math: m · 10ⁿ or the number written out. */
function itemExpr(x: SciItem): Expr {
  return x.plain ? E.num(itemValue(x)) : sciExpr(x.m, x.n)
}

/** "1.5E8" as a calculator shows it (always with a point). */
function displaySaid(t: Toolkit, m: Rational, n: number): Said {
  const digits = digitString(m)
  const p = placesOf(m)
  const shown = p === 0 ? digits : `${digits.slice(0, -p)}.${digits.slice(-p)}`
  return { text: `$\\mathtt{${shown}E${n}}$`, spoken: `${t.speak(m)} E ${t.speak(n)}` }
}

function renderSci(d: PowSciData, t: Toolkit): Prompt {
  switch (d.form) {
    case 'to-number':
      return {
        ...t.say('pow.sci.prompt.to-number', { expr: sciExpr(d.m, d.n) }),
        input: { kind: 'number', ...DIGITS },
      }
    case 'display':
      return {
        ...t.say('pow.sci.prompt.display', { display: displaySaid(t, d.m, d.n) }),
        input: { kind: 'number', ...DIGITS },
      }
    case 'to-exponent':
      return {
        ...t.say('pow.sci.prompt.to-exponent', {
          eq: boxed(t, E.eq(E.num(sciValue(d.m, d.n)), sciExpr(d.m, BOX))),
        }),
        input: { kind: 'number', ...DIGITS },
      }
    case 'write':
      return {
        ...t.say('pow.sci.prompt.write', { x: E.num(sciValue(d.m, d.n)) }),
        input: { kind: 'expression', variables: [] },
      }
    case 'is-sci':
      return {
        ...t.say('pow.sci.prompt.is-sci', { expr: sciExpr(d.a, d.n) }),
        input: {
          kind: 'choice',
          options: [t.msg('pow.sci.option.yes'), t.msg('pow.sci.option.no')],
        },
      }
    case 'normalise': {
      const b = R.div(d.a, R.pow(TEN, exponentOf(d.a)))
      return {
        ...t.say('pow.sci.prompt.normalise', {
          eq: boxed(t, E.eq(sciExpr(d.a, d.n), sciExpr(b, BOX))),
        }),
        input: { kind: 'number', ...DIGITS },
      }
    }
    case 'compare':
      return {
        ...t.say('pow.sci.prompt.compare', {
          pair: {
            text: `$${t.latex(itemExpr(d.left))} \\quad \\square \\quad ${t.latex(itemExpr(d.right))}$`,
            spoken: `${t.speak(itemExpr(d.left))}, ${t.speak(itemExpr(d.right))}`,
          },
        }),
        input: { kind: 'choice', options: RELATIONS.map((r) => `$${r}$`) },
      }
    case 'largest':
      return {
        ...t.say('pow.sci.prompt.largest'),
        input: { kind: 'choice', options: d.items.map((x) => t.math(itemExpr(x))) },
      }
    case 'round':
      return {
        ...t.say('pow.sci.prompt.round', {
          eq: boxed(t, E.eq(E.num(d.x), E.mul(BOX, E.pow(E.num(10), d.n)))),
        }),
        input: { kind: 'number', keypad: 'decimal' },
      }
  }
}

/** The steps from a number to its notation: point after the first digit, count the jumps. */
function notationSteps(t: Toolkit, m: Rational, n: number): Step[] {
  const value = sciValue(m, n)
  return [
    t.say('pow.sci.step.point', { m }),
    { ...t.say('pow.sci.step.jumps', { x: value, m, n }), scene: shiftScene(m, value) },
    t.say('pow.sci.step.check', {
      x: value,
      k: digitsBefore(value),
      eq: E.eq(E.sub(E.num(digitsBefore(value)), E.num(1)), E.num(n)),
    }),
  ]
}

/** One item of a comparison in scientific notation (a written-out number is converted first). */
function compareSteps(t: Toolkit, items: readonly SciItem[]): Step[] {
  return items
    .filter((x) => x.plain)
    .map((x) => t.say('pow.sci.step.convert', { eq: E.eq(E.num(itemValue(x)), sciExpr(x.m, x.n)) }))
}

function explainSci(d: PowSciData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'to-number':
    case 'display': {
      const value = sciValue(d.m, d.n)
      const steps: Step[] = []
      if (d.form === 'display')
        steps.push(
          t.say('pow.sci.step.display', {
            display: displaySaid(t, d.m, d.n),
            expr: sciExpr(d.m, d.n),
          }),
        )
      steps.push({
        ...t.say('pow.sci.step.shift', { m: d.m, n: d.n, p: E.pow(E.num(10), d.n) }),
        scene: shiftScene(d.m, value),
        uses: 'dec.pow10',
      })
      steps.push(t.say('pow.sci.step.digits', { n: d.n, k: d.n + 1 }))
      steps.push(t.say('common.result', { result: E.eq(sciExpr(d.m, d.n), E.num(value)) }))
      return steps
    }
    case 'to-exponent':
    case 'write':
      return [
        ...notationSteps(t, d.m, d.n),
        t.say('common.result', { result: E.eq(E.num(sciValue(d.m, d.n)), sciExpr(d.m, d.n)) }),
      ]
    case 'is-sci': {
      const ok = isFactor(d.a)
      const k = exponentOf(d.a)
      const b = R.div(d.a, R.pow(TEN, k))
      return [
        t.say('pow.sci.step.rule'),
        ok
          ? t.say('pow.sci.step.is-sci-yes', { a: d.a, expr: sciExpr(d.a, d.n) })
          : t.say('pow.sci.step.is-sci-no', {
              a: d.a,
              side: k > 0 ? 'big' : 'small',
              eq: E.eq(sciExpr(d.a, d.n), sciExpr(b, d.n + k)),
            }),
      ]
    }
    case 'normalise': {
      const k = exponentOf(d.a)
      const b = R.div(d.a, R.pow(TEN, k))
      const n = d.n + k
      // 25 = 2.5 · 10, 340 = 3.4 · 10², 0.4 = 4 : 10 (no negative exponents in pow.sci).
      const split =
        k === 1
          ? E.mul(E.num(b), E.num(10))
          : k > 1
            ? sciExpr(b, k)
            : E.divide(E.num(b), E.num(R.pow(TEN, -k)))
      return [
        t.say('pow.sci.step.split', { eq: E.eq(E.num(d.a), split) }),
        t.say(k > 0 ? 'pow.sci.step.normalise-up' : 'pow.sci.step.normalise-down', {
          count: Math.abs(k),
          f: R.pow(TEN, Math.abs(k)),
          n: d.n,
          k: n,
        }),
        t.say('common.result', { result: E.eq(sciExpr(d.a, d.n), sciExpr(b, n)) }),
      ]
    }
    case 'compare': {
      const [l, r] = [d.left, d.right]
      const rel = RELATIONS[relationIndex(itemValue(l), itemValue(r))]!
      const steps = compareSteps(t, [l, r])
      steps.push(
        l.n === r.n
          ? t.say('pow.sci.step.same-rung', { n: l.n, a: l.m, b: r.m })
          : t.say('pow.sci.step.rung', { a: l.n, b: r.n }),
      )
      steps.push(
        t.say('pow.sci.step.relation', {
          pair: {
            text: `$${t.latex(itemExpr(l))} ${rel} ${t.latex(itemExpr(r))}$`,
            spoken: `${t.speak(itemExpr(l))}, ${t.msg(`pow.sci.word.${RELATION_WORDS[rel]}`)}, ${t.speak(itemExpr(r))}`,
          },
        }),
      )
      return steps
    }
    case 'largest': {
      const best = d.items[largestIndex(d.items.map(itemValue))]!
      const maxN = Math.max(...d.items.map((x) => x.n))
      const top = d.items.filter((x) => x.n === maxN)
      return [
        ...compareSteps(t, d.items),
        t.say('pow.sci.step.largest-rung', { n: maxN, count: top.length }),
        t.say('pow.sci.step.largest', { x: itemExpr(best) }),
      ]
    }
    case 'round': {
      const exact = R.div(rat(d.x), R.pow(TEN, d.n))
      const rounded = roundedFactor(d.x, d.n)
      return [
        t.say('pow.sci.step.exact', { eq: E.eq(E.num(d.x), sciExpr(exact, d.n)) }),
        {
          ...t.say('pow.sci.step.round', { a: exact, b: rounded }),
          uses: 'num.round.large',
        },
        t.say('common.result', {
          result: E.eq(E.num(d.x), sciExpr(rounded, d.n)),
        }),
      ]
    }
  }
}

function hintsSci(d: PowSciData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'to-number':
    case 'display':
      return [t.say('pow.ten.hint.table'), t.say('pow.ten.hint.shift', { n: d.n })]
    case 'to-exponent':
    case 'write':
      return [t.say('pow.sci.hint.point'), t.say('pow.sci.hint.count')]
    case 'is-sci':
      return [t.say('pow.sci.hint.rule')]
    case 'normalise':
      return [
        t.say('pow.sci.hint.normalise'),
        t.say('pow.sci.hint.split', { a: d.a, b: R.div(d.a, R.pow(TEN, exponentOf(d.a))) }),
      ]
    case 'compare':
    case 'largest':
      return [t.say('pow.sci.hint.rung'), t.say('pow.sci.hint.same-rung')]
    case 'round':
      return [
        t.say('pow.sci.hint.exact', { p: E.pow(E.num(10), d.n) }),
        t.say('pow.sci.hint.round'),
      ]
  }
}

function feedbackSci(tag: string, d: PowSciData, t: Toolkit): Said | undefined {
  switch (tag) {
    case 'pow.ten.zeros-appended':
      return d.form === 'to-number' || d.form === 'display'
        ? t.say('pow.ten.feedback.zeros-appended', { m: d.m, n: d.n })
        : undefined
    case 'pow.sci.digits-counted': {
      if (
        d.form !== 'to-number' &&
        d.form !== 'display' &&
        d.form !== 'to-exponent' &&
        d.form !== 'write'
      )
        return undefined
      return t.say('pow.sci.feedback.digits-counted', {
        eq: E.eq(E.pow(E.num(10), d.n), E.num(R.pow(TEN, d.n))),
        n: d.n,
        k: d.n + 1,
      })
    }
    case 'pow.sci.zeros-counted':
      return d.form === 'to-exponent'
        ? t.say('pow.sci.feedback.zeros-counted', { m: d.m, x: sciValue(d.m, d.n) })
        : undefined
    case 'pow.sci.exponent-wrong-way':
      return d.form === 'normalise'
        ? t.say('pow.sci.feedback.wrong-way', {
            side: exponentOf(d.a) > 0 ? 'big' : 'small',
            x: sciValue(d.a, d.n),
          })
        : undefined
    case 'pow.sci.compare-by-factor':
      return t.say('pow.sci.feedback.compare-by-factor')
    default:
      return undefined
  }
}

export const powSciGenerator = defineGenerator({
  id: 'pow.sci.basic',
  skill: 'pow.sci',
  levels: SCI_LEVELS,
  generate(level, rng): PowSciData {
    for (let i = 0; i < 200; i++) {
      const data = sciCandidate(level, rng)
      if (sciProblems(data, level).length === 0) return data
    }
    return SCI_FALLBACK[level.stage]
  },
  check: sciProblems,
  answer: sciAnswer,
  bugs: sciBugs,
  render: renderSci,
  explain: explainSci,
  hints: hintsSci,
  feedback: feedbackSci,
})
