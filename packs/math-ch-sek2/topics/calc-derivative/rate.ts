/**
 * calc.diff.rate (theory.md sections 3 and 7): six levels.
 * 1. Average rate from a table (a bike's distance, a tank's volume) with its unit.
 * 2. Average rate of a term c·xⁿ + p·x on [a, b].
 * 3. The difference quotient of c·x² + p·x at a as a term in h.
 * 4. Its limit for h → 0: the derivative f'(a).
 * 5. The difference quotient of x² or x³ for a small h (0.1, 0.01): the numbers settle.
 * 6. What f'(a) = m means in a context (choice of four).
 */
import { E, R, rat, type AnswerSpec, type Expr, type Rational, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  localized,
  type BugDef,
  type LevelDef,
  type Prompt,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import {
  exprBug,
  fx,
  h,
  nonzero,
  num,
  numberBugs,
  put,
  rotate,
  shownIndex,
  x,
  xPow,
} from './notation.ts'

export type RateCtx = 'bike' | 'tank'
export type MeaningCtx = 'position' | 'tank' | 'temperature'

export type RateData =
  /** Table x: 0, t1, t2 and y: 0, s1, s2; the rate on [t1, t2]. */
  | {
      readonly form: 'table'
      readonly ctx: RateCtx
      readonly t1: number
      readonly t2: number
      readonly s1: number
      readonly s2: number
    }
  /** f(x) = c·xⁿ + p·x on [a, b]. */
  | {
      readonly form: 'term'
      readonly c: number
      readonly n: 2 | 3
      readonly p: number
      readonly a: number
      readonly b: number
    }
  /** f(x) = c·x² + p·x: the difference quotient at a as a term in h, or its limit. */
  | {
      readonly form: 'quotient' | 'limit'
      readonly c: number
      readonly p: number
      readonly a: number
    }
  /** f(x) = xⁿ: the difference quotient at a for h = 1/10 or 1/100. */
  | { readonly form: 'small'; readonly n: 2 | 3; readonly a: number; readonly hd: 10 | 100 }
  /** f'(at) = m in a context; four statements. */
  | {
      readonly form: 'meaning'
      readonly ctx: MeaningCtx
      readonly at: number
      readonly m: number
      readonly rot: number
    }

type Stage = RateData['form']

interface RateLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly RateLevel[] = [
  {
    b: -1.2,
    stage: 'table',
    names: localized(
      'Mittlere Änderungsrate aus einer Tabelle',
      'Taux de variation moyen d’un tableau',
      'Tasso di variazione medio da una tabella',
      'Average rate from a table',
      'Rata da midada media d’ina tabella',
    ),
  },
  {
    b: -0.6,
    stage: 'term',
    names: localized(
      'Mittlere Änderungsrate eines Terms',
      'Taux de variation moyen d’une fonction',
      'Tasso di variazione medio di una funzione',
      'Average rate of a function',
      'Rata da midada media d’ina funcziun',
    ),
  },
  {
    b: -0.1,
    stage: 'quotient',
    names: localized(
      'Der Differenzenquotient mit h',
      'Le taux d’accroissement avec h',
      'Il rapporto incrementale con h',
      'The difference quotient with h',
      'Il quozient da differenza cun h',
    ),
  },
  {
    b: 0.4,
    stage: 'limit',
    names: localized(
      'Der Grenzwert für h → 0',
      'La limite pour h → 0',
      'Il limite per h → 0',
      'The limit for h → 0',
      'Il limit per h → 0',
    ),
  },
  {
    b: 0.8,
    stage: 'small',
    names: localized(
      'Kleine Werte von h',
      'Petites valeurs de h',
      'Valori piccoli di h',
      'Small values of h',
      'Valurs pitschnas da h',
    ),
  },
  {
    b: 1.3,
    stage: 'meaning',
    names: localized(
      'Was die Ableitung bedeutet',
      'Ce que signifie la dérivée',
      'Che cosa significa la derivata',
      'What the derivative means',
      'Tge che la derivaziun munta',
    ),
  },
]

export const RATE_TAG = {
  noDivision: 'calc.diff.rate.no-division',
  reversed: 'calc.diff.rate.reversed',
  average: 'calc.diff.rate.average-of-values',
} as const

const K = 'calc.diff.rate'

export const RATE_UNIT: Readonly<Record<RateCtx, string>> = { bike: 'm/s', tank: 'l/min' }

// Mathematics ----------------------------------------------------------------------------

type Term = Extract<RateData, { form: 'term' }>
type Quad = Extract<RateData, { form: 'quotient' | 'limit' }>
type Small = Extract<RateData, { form: 'small' }>

const termValue = (d: Term, v: number): number => d.c * v ** d.n + d.p * v
const termExpr = (d: Term): Expr => E.sum([E.term(d.c, xPow(d.n)), E.term(d.p, x)])
const termRate = (d: Term): Rational => rat(termValue(d, d.b) - termValue(d, d.a), d.b - d.a)

const quadExpr = (d: Quad): Expr => E.sum([E.term(d.c, xPow(2)), E.term(d.p, x)])
const quadValue = (d: Quad, v: number) => d.c * v * v + d.p * v
/** The slope 2ca + p. */
const quadSlope = (d: Quad) => 2 * d.c * d.a + d.p
/** The polynomial in h with coefficients c0 + c1·h + c2·h². */
const inH = (c0: number, c1: number, c2: number): Expr =>
  E.sum([E.term(c0), E.term(c1, h), E.term(c2, E.pow(h, E.num(2)))])
/** (f(a + h) − f(a))/h = 2ca + p + c·h. */
const quotientExpr = (d: Quad): Expr => inH(quadSlope(d), d.c, 0)

const hOf = (d: Small): Rational => rat(1, d.hd)
const smallValue = (d: Small, v: Rational): Rational => R.pow(v, d.n)
/** (f(a + h) − f(a))/h for the small h. */
function smallRate(d: Small): Rational {
  const hh = hOf(d)
  const a = rat(d.a)
  return R.div(R.sub(smallValue(d, R.add(a, hh)), smallValue(d, a)), hh)
}

function answerOf(d: RateData): AnswerSpec {
  switch (d.form) {
    case 'table':
      return { kind: 'number', value: rat(d.s2 - d.s1, d.t2 - d.t1) }
    case 'term':
      return { kind: 'number', value: termRate(d) }
    case 'quotient':
      return { kind: 'expression', value: quotientExpr(d) }
    case 'limit':
      return { kind: 'number', value: rat(quadSlope(d)) }
    case 'small':
      return { kind: 'number', value: smallRate(d) }
    case 'meaning':
      return { kind: 'choice', count: 4, correct: shownIndex(0, d.rot, 4) }
  }
}

// Bugs (theory.md section 6) -------------------------------------------------------------

function rateBugs(fa: Rational, fb: Rational, rate: Rational): BugDef[] {
  return numberBugs(rate, undefined, [
    { tag: RATE_TAG.noDivision, value: R.sub(fb, fa) },
    { tag: RATE_TAG.reversed, value: R.neg(rate) },
    { tag: RATE_TAG.average, value: R.div(R.add(fa, fb), rat(2)) },
  ])
}

function bugsOf(d: RateData): BugDef[] {
  switch (d.form) {
    case 'table':
      return rateBugs(rat(d.s1), rat(d.s2), rat(d.s2 - d.s1, d.t2 - d.t1))
    case 'term':
      return rateBugs(rat(termValue(d, d.a)), rat(termValue(d, d.b)), termRate(d))
    case 'quotient': {
      const q = quotientExpr(d)
      return distinctBugs({ kind: 'expression', value: q }, [
        exprBug(RATE_TAG.noDivision, inH(0, quadSlope(d), d.c)),
        exprBug(RATE_TAG.reversed, inH(-quadSlope(d), -d.c, 0)),
      ])
    }
    case 'limit':
      return []
    case 'small': {
      const hh = hOf(d)
      const a = rat(d.a)
      const fa = smallValue(d, a)
      const fb = smallValue(d, R.add(a, hh))
      return numberBugs(smallRate(d), undefined, [
        { tag: RATE_TAG.noDivision, value: R.sub(fb, fa) },
        { tag: RATE_TAG.reversed, value: R.neg(smallRate(d)) },
      ])
    }
    case 'meaning':
      return []
  }
}

// Generation -----------------------------------------------------------------------------

function candidate(level: RateLevel, rng: Rng): RateData {
  switch (level.stage) {
    case 'table': {
      const ctx: RateCtx = rng.chance(0.5) ? 'bike' : 'tank'
      const t1 = rng.int(1, 4) * (ctx === 'bike' ? 5 : 1)
      const dt = rng.int(1, 4) * (ctx === 'bike' ? 5 : 1)
      const r0 = rng.int(2, 6)
      const r = r0 + rng.int(1, 4)
      const s1 = r0 * t1
      return { form: 'table', ctx, t1, t2: t1 + dt, s1, s2: s1 + r * dt }
    }
    case 'term': {
      const n = rng.chance(0.6) ? 2 : 3
      const a = rng.int(-2, 4)
      const b = a + rng.int(1, n === 2 ? 4 : 3)
      return {
        form: 'term',
        c: n === 2 ? nonzero(rng, 3) : rng.pick([1, -1]),
        n,
        p: rng.int(-5, 5),
        a,
        b,
      }
    }
    case 'quotient':
    case 'limit':
      return {
        form: level.stage,
        c: rng.chance(0.5) ? 1 : nonzero(rng, 3),
        p: rng.chance(0.4) ? 0 : nonzero(rng, 6),
        a: rng.int(1, 5),
      }
    case 'small':
      return {
        form: 'small',
        n: rng.chance(0.5) ? 2 : 3,
        a: rng.pick([-4, -3, -2, -1, 1, 2, 3, 4, 5]),
        hd: rng.chance(0.6) ? 10 : 100,
      }
    case 'meaning': {
      const ctx = rng.pick(['position', 'tank', 'temperature'] as const)
      return {
        form: 'meaning',
        ctx,
        at: rng.int(2, 9),
        m: ctx === 'temperature' ? rng.int(1, 4) : rng.int(2, 9),
        rot: rng.int(0, 3),
      }
    }
  }
}

function problems(d: RateData, level: RateLevel): string[] {
  const out: string[] = []
  if (d.form !== level.stage) out.push(`form ${d.form} not at this level`)
  switch (d.form) {
    case 'table':
      if (!(0 < d.t1 && d.t1 < d.t2 && 0 < d.s1 && d.s1 < d.s2)) out.push('increasing table')
      if ((d.s2 - d.s1) % (d.t2 - d.t1) !== 0) out.push('a whole rate')
      break
    case 'term':
      if (d.a >= d.b || d.a < -2 || d.b > 7) out.push('a < b within −2…7')
      if (termValue(d, d.a) === termValue(d, d.b)) out.push('f(a) ≠ f(b)')
      break
    case 'quotient':
    case 'limit':
      if (d.a < 1 || d.a > 5 || d.c === 0) out.push('a from 1 to 5, c ≠ 0')
      if (quadSlope(d) === 0) out.push('slope not 0')
      break
    case 'small':
      if (d.a === 0 || d.a < -4 || d.a > 5) out.push('a from −4 to 5, not 0')
      break
    case 'meaning':
      if (d.at === d.m) out.push('at ≠ m')
      if (d.rot < 0 || d.rot > 3) out.push('rotation 0–3')
      break
  }
  return out
}

const FALLBACK: Readonly<Record<Stage, RateData>> = {
  table: { form: 'table', ctx: 'bike', t1: 10, t2: 15, s1: 50, s2: 90 },
  term: { form: 'term', c: 1, n: 2, p: 0, a: 1, b: 3 },
  quotient: { form: 'quotient', c: 1, p: 0, a: 1 },
  limit: { form: 'limit', c: 1, p: 0, a: 1 },
  small: { form: 'small', n: 2, a: 1, hd: 10 },
  meaning: { form: 'meaning', ctx: 'position', at: 3, m: 2, rot: 1 },
}

// Texts ----------------------------------------------------------------------------------

const fEq = (e: Expr) => E.chain('=', fx, e)
const fAt = (at: Expr) => E.apply('f', at)

/** f(a + h) − f(a) with the number a. */
const differenceSymbol = (a: number): Expr => E.add(fAt(E.add(E.num(a), h)), E.neg(fAt(E.num(a))))

/** (f(a + h) − f(a))/h with the number a. */
const quotientSymbol = (a: number): Expr => E.frac(differenceSymbol(a), h)

/** (f(b) − f(a))/(b − a) with numbers: (f(3) − f(1))/(3 − 1). */
function secantSymbol(a: number, b: number): Expr {
  const bracket = (v: number) => (v < 0 ? E.group(E.num(v)) : E.num(v))
  return E.frac(E.add(fAt(E.num(b)), E.neg(fAt(E.num(a)))), E.add(E.num(b), E.neg(bracket(a))))
}

const MEANING_OPTIONS = ['rate', 'value', 'average', 'swapped'] as const
const MEANING_LETTER: Readonly<Record<MeaningCtx, string>> = {
  position: 's',
  tank: 'V',
  temperature: 'T',
}

function render(d: RateData, t: Toolkit): Prompt {
  switch (d.form) {
    case 'table':
      return {
        ...t.say(`${K}.prompt.table.${d.ctx}`, { t1: d.t1, t2: d.t2 }),
        scenes: [
          {
            type: 'table',
            rows: [
              [t.msg(`${K}.table.${d.ctx}.x`), 0, d.t1, d.t2],
              [t.msg(`${K}.table.${d.ctx}.y`), 0, d.s1, d.s2],
            ],
            firstColumnHeader: true,
          },
        ],
        input: { kind: 'number', keypad: 'signed', unit: { text: RATE_UNIT[d.ctx] } },
      }
    case 'term':
      return {
        ...t.say(`${K}.prompt.term`, {
          f: fEq(termExpr(d)),
          a: d.a,
          b: d.b,
        }),
        input: { kind: 'number', keypad: 'signed' },
      }
    case 'quotient':
      return {
        ...t.say(`${K}.prompt.quotient`, { f: fEq(quadExpr(d)), a: d.a }),
        details: t.say(`${K}.details.quotient`),
        input: {
          kind: 'expression',
          variables: ['h'],
          before: `$${t.latex(quotientSymbol(d.a))} =$`,
        },
      }
    case 'limit':
      return {
        ...t.say(`${K}.prompt.limit`, { f: fEq(quadExpr(d)), a: d.a }),
        input: {
          kind: 'number',
          keypad: 'signed',
          before: `$${t.latex(E.apply('f', E.num(d.a), { primes: 1 }))} =$`,
        },
      }
    case 'small':
      return {
        ...t.say(`${K}.prompt.small`, {
          f: fEq(xPow(d.n)!),
          a: d.a,
          h: hOf(d),
        }),
        input: { kind: 'number', keypad: 'decimal' },
      }
    case 'meaning': {
      const options = MEANING_OPTIONS.map((o) =>
        t.msg(`${K}.option.${d.ctx}`, { o, at: d.at, m: d.m }),
      )
      const fp = E.apply(MEANING_LETTER[d.ctx], E.num(d.at), { primes: 1 })
      return {
        ...t.say(`${K}.prompt.meaning.${d.ctx}`, { d: E.chain('=', fp, E.num(d.m)) }),
        input: { kind: 'choice', options: rotate(options, d.rot) },
      }
    }
  }
}

function explain(d: RateData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'table': {
      const r = (d.s2 - d.s1) / (d.t2 - d.t1)
      return [
        t.say(`${K}.step.table-rule.${d.ctx}`),
        {
          ...t.say(`${K}.step.table-calc`),
          math: t.latex(
            E.chain(
              '=',
              E.frac(E.sub(E.num(d.s2), E.num(d.s1)), E.sub(E.num(d.t2), E.num(d.t1))),
              E.frac(E.num(d.s2 - d.s1), E.num(d.t2 - d.t1)),
              E.num(r),
            ),
          ),
        },
        t.say(`${K}.step.table-result.${d.ctx}`, { t1: d.t1, t2: d.t2, r }),
      ]
    }
    case 'term': {
      const f = termExpr(d)
      const fa = termValue(d, d.a)
      const fb = termValue(d, d.b)
      return [
        {
          ...t.say(`${K}.step.values`),
          math: `${t.latex(E.chain('=', fAt(E.num(d.a)), put(f, E.num(d.a)), E.num(fa)))}, \\quad ${t.latex(
            E.chain('=', fAt(E.num(d.b)), put(f, E.num(d.b)), E.num(fb)),
          )}`,
        },
        {
          ...t.say(`${K}.step.secant`),
          math: t.latex(
            E.chain(
              '=',
              secantSymbol(d.a, d.b),
              E.frac(E.num(fb - fa), E.num(d.b - d.a)),
              num(termRate(d)),
            ),
          ),
        },
      ]
    }
    case 'quotient':
    case 'limit': {
      const fah = put(quadExpr(d), E.add(E.num(d.a), h))
      const expanded = inH(quadValue(d, d.a), quadSlope(d), d.c)
      const steps: Step[] = [
        {
          ...t.say(`${K}.step.insert-h`, { a: d.a }),
          math: t.latex(E.chain('=', fAt(E.add(E.num(d.a), h)), fah, expanded)),
        },
        {
          ...t.say(`${K}.step.subtract`, { fa: quadValue(d, d.a) }),
          math: t.latex(E.chain('=', differenceSymbol(d.a), inH(0, quadSlope(d), d.c))),
        },
        {
          ...t.say(`${K}.step.divide-h`),
          math: t.latex(E.chain('=', quotientSymbol(d.a), quotientExpr(d))),
        },
      ]
      if (d.form === 'limit') {
        steps.push({
          ...t.say(`${K}.step.limit`),
          math: t.latex(E.chain('=', E.apply('f', E.num(d.a), { primes: 1 }), E.num(quadSlope(d)))),
        })
      }
      return steps
    }
    case 'small': {
      const hh = hOf(d)
      const a = rat(d.a)
      const ah = R.add(a, hh)
      const fa = smallValue(d, a)
      const fb = smallValue(d, ah)
      return [
        {
          ...t.say(`${K}.step.small-values`),
          math: `${t.latex(E.chain('=', fAt(E.num(ah)), E.num(fb)))}, \\quad ${t.latex(
            E.chain('=', fAt(E.num(a)), E.num(fa)),
          )}`,
        },
        {
          ...t.say(`${K}.step.small-divide`),
          math: t.latex(E.chain('=', E.frac(E.num(R.sub(fb, fa)), E.num(hh)), E.num(smallRate(d)))),
        },
        t.say(`${K}.step.small-near`, { r: smallRate(d), slope: d.n * d.a ** (d.n - 1) }),
      ]
    }
    case 'meaning':
      return [
        t.say(`${K}.step.meaning-rate.${d.ctx}`),
        t.say('common.result', {
          result: t.msg(`${K}.option.${d.ctx}`, { o: 'rate', at: d.at, m: d.m }),
        }),
      ]
  }
}

function hints(d: RateData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'table':
    case 'term':
      return [t.say(`${K}.hint.secant`), t.say(`${K}.hint.order`)]
    case 'quotient':
    case 'limit':
      return [
        t.say(`${K}.hint.insert-h`),
        t.say(d.form === 'quotient' ? `${K}.hint.divide-h` : `${K}.hint.limit`),
      ]
    case 'small':
      return [t.say(`${K}.hint.small`), t.say(`${K}.hint.divide-small`)]
    case 'meaning':
      return [t.say(`${K}.hint.meaning`), t.say(`${K}.hint.meaning-unit`)]
  }
}

function feedback(tag: string, d: RateData, t: Toolkit): Said | undefined {
  switch (tag) {
    case RATE_TAG.noDivision:
      return d.form === 'quotient' || d.form === 'small'
        ? t.say(`${K}.feedback.no-division-h`)
        : t.say(`${K}.feedback.no-division`)
    case RATE_TAG.reversed:
      return t.say(`${K}.feedback.reversed`)
    case RATE_TAG.average:
      return t.say(`${K}.feedback.average`)
    default:
      return undefined
  }
}

export const calcDiffRateGenerator = defineGenerator({
  id: 'calc.diff.rate.basic',
  skill: 'calc.diff.rate',
  levels: LEVELS,
  candidate,
  fallback: (level) => FALLBACK[level.stage],
  check: problems,
  answer: answerOf,
  bugs: bugsOf,
  render,
  explain,
  hints,
  feedback,
})

/** Classic examples for lessons and the summary. */
export const TABLE_BIKE: RateData = FALLBACK.table
export const SQUARE_SECANT: RateData = FALLBACK.term
export const SQUARE_QUOTIENT: RateData = FALLBACK.quotient
export const SQUARE_LIMIT: RateData = FALLBACK.limit
export const SQUARE_SMALL: RateData = { form: 'small', n: 2, a: 1, hd: 100 }
