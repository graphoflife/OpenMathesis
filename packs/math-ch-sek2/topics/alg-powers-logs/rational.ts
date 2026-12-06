/**
 * alg.pow.rational (theory.md sections 3 and 7): five levels.
 * 1. a^(1/n) with a whole result (32^(1/5) = 2).
 * 2. a^(m/n) with a whole result (16^(3/4) = 8), sometimes the exponent asked (8^□ = 4).
 * 3. a negative exponent or a fraction as base (27^(−2/3) = 1/9; (4/9)^(3/2) = 8/27).
 * 4. Roots of x as one power: the exponent asked as a fraction (√x · ³√x = x^□, □ = 5/6).
 * 5. Partial root extraction (√72 = □ · √2), combining (√12 + √27 = □ · √3), and the root of
 *    a sum (√(9 + 16)).
 */
import {
  E,
  R,
  gcd,
  rat,
  type AnswerSpec,
  type AnswerValue,
  type Rational,
  type Rng,
} from '@openmathesis/core'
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
  box,
  bracket,
  chain,
  enterable,
  ex,
  join,
  lit,
  nm,
  numExpr,
  power,
  recip,
  root,
  said,
  type M,
} from './notation.ts'

export type RationalData =
  /** (p/q)^(n) as base, exponent ±m/n: value (p/q)^(±m). q = 1: a whole base. */
  | {
      readonly form: 'power'
      readonly p: number
      readonly q: number
      readonly n: number
      readonly m: number
      readonly neg: boolean
      readonly ask: 'value' | 'exponent'
    }
  /**
   * mul: ⁿ¹√(x^a1) · ⁿ²√(x^a2); div: the quotient; nest: ⁿ²√(ⁿ¹√(x^a1)). `second: 'power'`
   * writes the second factor as x^(a2/n2).
   */
  | {
      readonly form: 'one-power'
      readonly op: 'mul' | 'div' | 'nest'
      readonly n1: number
      readonly a1: number
      readonly n2: number
      readonly a2: number
      readonly second: 'root' | 'power'
    }
  /** √(k²·s) (one k) or √(k1²·s) + √(k2²·s) = □ · √s. */
  | { readonly form: 'partial'; readonly s: number; readonly ks: readonly number[] }
  /** √(p² + q²) for a Pythagorean triple. */
  | { readonly form: 'sum-root'; readonly p: number; readonly q: number }

type Stage = 'unit' | 'whole' | 'reciprocal' | 'one-power' | 'roots'

interface RationalLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly RationalLevel[] = [
  {
    b: -1.2,
    stage: 'unit',
    names: localized(
      'Stammbruch als Hochzahl',
      'Fraction unitaire comme exposant',
      'Frazione unitaria come esponente',
      'Unit fractions as exponents',
      'Fracziun unitara sco exponent',
    ),
  },
  {
    b: -0.5,
    stage: 'whole',
    names: localized(
      'Bruch als Hochzahl, ganzes Ergebnis',
      'Fraction comme exposant, résultat entier',
      'Frazione come esponente, risultato intero',
      'Fractional exponents, whole results',
      'Fracziun sco exponent, resultat entir',
    ),
  },
  {
    b: 0.2,
    stage: 'reciprocal',
    names: localized(
      'Negative Hochzahl, Bruch als Basis',
      'Exposant négatif, fraction comme base',
      'Esponente negativo, frazione come base',
      'Negative exponents and fractions as bases',
      'Exponent negativ, fracziun sco basa',
    ),
  },
  {
    b: 0.8,
    stage: 'one-power',
    names: localized(
      'Wurzeln als eine Potenz',
      'Racines en une seule puissance',
      'Radici come una sola potenza',
      'Roots as one power',
      'Ragischs sco ina potenza',
    ),
  },
  {
    b: 1.3,
    stage: 'roots',
    names: localized(
      'Teilweise Wurzelziehen',
      'Extraire la racine en partie',
      'Estrarre in parte la radice',
      'Simplifying roots',
      'Prender la ragisch per part',
    ),
  },
]

const TRIPLES: readonly (readonly [number, number])[] = [
  [3, 4],
  [6, 8],
  [5, 12],
  [8, 15],
  [9, 12],
  [12, 16],
  [7, 24],
  [20, 21],
  [15, 20],
  [12, 5],
  [4, 3],
  [8, 6],
]
const SQUARE_FREE = [2, 3, 5, 6, 7] as const

const TAG = {
  factor: 'alg.pow.rational.exp-as-factor',
  swapped: 'alg.pow.rational.root-index-swapped',
  negative: 'alg.pow.rational.negative-sign',
  sum: 'alg.pow.rational.root-of-sum',
  fractionAdd: 'alg.pow.rational.exp-fraction-add',
  multiplied: 'alg.pow.rational.exp-multiplied',
} as const

// Values --------------------------------------------------------------------------------

type PowerData = Extract<RationalData, { form: 'power' }>
type OneData = Extract<RationalData, { form: 'one-power' }>

const baseOf = (d: PowerData): Rational => rat(d.p ** d.n, d.q ** d.n)
const expOf = (d: PowerData): Rational => rat(d.neg ? -d.m : d.m, d.n)
const valueOf = (d: PowerData): Rational => R.pow(rat(d.p, d.q), d.neg ? -d.m : d.m)

/** The exponents of the two factors and of the result. */
function exponents(d: OneData): { e1: Rational; e2: Rational; result: Rational } {
  const e1 = rat(d.a1, d.n1)
  if (d.op === 'nest') return { e1, e2: rat(1, d.n2), result: rat(d.a1, d.n1 * d.n2) }
  const e2 = rat(d.a2, d.n2)
  return { e1, e2, result: d.op === 'mul' ? R.add(e1, e2) : R.sub(e1, e2) }
}

const triple = (p: number, q: number): number => Math.round(Math.sqrt(p * p + q * q))

function partialAnswer(d: Extract<RationalData, { form: 'partial' }>): number {
  return d.ks.reduce((s, k) => s + k, 0)
}

function answerOf(d: RationalData): AnswerSpec {
  switch (d.form) {
    case 'power':
      if (d.ask === 'exponent') return { kind: 'fraction', value: rat(d.m, d.n) }
      return d.q === 1 && !d.neg
        ? { kind: 'number', value: valueOf(d) }
        : { kind: 'fraction', value: valueOf(d), reduced: true }
    case 'one-power':
      return { kind: 'fraction', value: exponents(d).result }
    case 'partial':
      return { kind: 'number', value: rat(partialAnswer(d)) }
    case 'sum-root':
      return { kind: 'number', value: rat(triple(d.p, d.q)) }
  }
}

function asValue(spec: AnswerSpec, value: Rational): AnswerValue {
  return spec.kind === 'fraction' ? { kind: 'fraction', value } : { kind: 'number', value }
}

function correctValue(d: RationalData): AnswerValue {
  const spec = answerOf(d)
  return asValue(spec, (spec as { value: Rational }).value)
}

// Bugs (theory.md section 6) ------------------------------------------------------------

const SAFE = 1e12

function bugsOf(d: RationalData): BugDef[] {
  const spec = answerOf(d)
  const bug = (tag: string, value: Rational): BugDef => ({ tag, answer: asValue(spec, value) })
  const out: (BugDef | undefined)[] = []
  switch (d.form) {
    case 'power': {
      if (d.ask === 'exponent') {
        out.push(bug(TAG.swapped, rat(d.n, d.m)))
        break
      }
      out.push(bug(TAG.factor, R.mul(baseOf(d), expOf(d))))
      if ((d.n * d.n) % d.m === 0) {
        const k = (d.n * d.n) / d.m
        if (d.p ** k <= SAFE && d.q ** k <= SAFE) {
          const v = R.pow(rat(d.p, d.q), d.neg ? -k : k)
          if (v.d <= 100) out.push(bug(TAG.swapped, v))
        }
      }
      if (d.neg) out.push(bug(TAG.negative, R.neg(R.pow(rat(d.p, d.q), d.m))))
      break
    }
    case 'one-power':
      if (d.op === 'mul') {
        out.push(bug(TAG.fractionAdd, rat(d.a1 + d.a2, d.n1 + d.n2)))
        out.push(bug(TAG.multiplied, rat(d.a1 * d.a2, d.n1 * d.n2)))
      }
      break
    case 'sum-root':
      out.push(bug(TAG.sum, rat(d.p + d.q)))
      break
    case 'partial':
      break
  }
  return distinctBugs(
    correctValue(d),
    out.filter((b) => b && enterable(b.answer.kind, (b.answer as { value: Rational }).value)),
  )
}

// Generation ----------------------------------------------------------------------------

const ALLOWED: Readonly<Record<Stage, readonly RationalData['form'][]>> = {
  unit: ['power'],
  whole: ['power'],
  reciprocal: ['power'],
  'one-power': ['one-power'],
  roots: ['partial', 'sum-root'],
}

function problems(d: RationalData, level: RationalLevel): string[] {
  const out: string[] = []
  if (!ALLOWED[level.stage].includes(d.form)) out.push(`form ${d.form} not at this level`)
  const range = (k: number, lo: number, hi: number, what: string) => {
    if (!Number.isInteger(k) || k < lo || k > hi) out.push(`${what} outside ${lo}–${hi}`)
  }
  switch (d.form) {
    case 'power': {
      range(d.n, 2, 5, 'root index')
      if (d.p ** d.n > 1000 || d.q ** d.n > 1000) out.push('base above 1000')
      if (gcd(d.m, d.n) !== 1) out.push('exponent not reduced')
      if (level.stage === 'unit') {
        range(d.p, 2, 10, 'root value')
        if (d.m !== 1 || d.q !== 1 || d.neg) out.push('not a unit fraction')
        if (d.p === 2 && d.n === 2) out.push('4^(1/2): 4 · 1/2 is also 2')
      } else if (level.stage === 'whole') {
        range(d.p, 2, 5, 'root value')
        range(d.m, 2, 4, 'numerator')
        if (d.q !== 1 || d.neg) out.push('not a whole positive case')
        if (d.p ** d.m > 1000) out.push('result above 1000')
      } else {
        range(d.p, 1, 5, 'numerator of the base')
        range(d.q, 1, 5, 'denominator of the base')
        range(d.m, 1, 3, 'numerator')
        range(d.n, 2, 4, 'root index')
        if (d.ask !== 'value') out.push('exponent asked at level 3')
        if (gcd(d.p, d.q) !== 1 || d.p === d.q) out.push('base fraction not reduced')
        if (d.q === 1 && !d.neg) out.push('neither negative nor a fraction')
        if (d.p === 1 && d.q === 1) out.push('base 1')
      }
      break
    }
    case 'one-power': {
      const { result } = exponents(d)
      range(d.n1, 2, d.op === 'nest' ? 4 : 6, 'first root index')
      range(d.n2, 2, d.op === 'nest' ? 4 : 6, 'second root index')
      range(d.a1, 1, 5, 'first inner exponent')
      if (d.a1 % d.n1 === 0) out.push('first factor is a whole power')
      if (d.op === 'nest') {
        if (d.a2 !== 1 || d.second !== 'root') out.push('nest has one inner power')
      } else {
        range(d.a2, 1, 5, 'second inner exponent')
        if (d.a2 % d.n2 === 0) out.push('second factor is a whole power')
        if (d.second === 'power' && gcd(d.a2, d.n2) !== 1) out.push('written exponent not reduced')
      }
      if (R.isInteger(result) || R.sign(result) <= 0) out.push('result not a positive fraction')
      break
    }
    case 'partial': {
      if (!(SQUARE_FREE as readonly number[]).includes(d.s)) out.push('radicand not square-free')
      if (d.ks.length < 1 || d.ks.length > 2) out.push('one or two roots')
      for (const k of d.ks) {
        range(k, 2, 10, 'square factor root')
        if (k * k * d.s > 300) out.push('radicand above 300')
      }
      if (d.ks.length === 2 && d.ks[0] === d.ks[1]) out.push('equal roots')
      break
    }
    case 'sum-root':
      if (!TRIPLES.some(([p, q]) => p === d.p && q === d.q)) out.push('not a listed triple')
      break
  }
  return out
}

function powerCandidate(stage: Stage, rng: Rng): PowerData {
  switch (stage) {
    case 'unit': {
      const n = rng.weighted([
        [2, 3],
        [3, 3],
        [4, 2],
        [5, 1.5],
      ] as const)
      const top = Math.floor(1000 ** (1 / n) + 1e-9)
      return {
        form: 'power',
        p: rng.int(2, Math.min(10, top)),
        q: 1,
        n,
        m: 1,
        neg: false,
        ask: rng.chance(0.3) ? 'exponent' : 'value',
      }
    }
    case 'whole': {
      const n = rng.int(2, 5)
      const m = rng.int(2, 4)
      return {
        form: 'power',
        p: rng.int(2, 5),
        q: 1,
        n,
        m,
        neg: false,
        ask: rng.chance(0.3) ? 'exponent' : 'value',
      }
    }
    default: {
      const fraction = rng.chance(0.5)
      return {
        form: 'power',
        p: fraction ? rng.int(1, 5) : rng.int(2, 5),
        q: fraction ? rng.int(2, 5) : 1,
        n: rng.int(2, 4),
        m: rng.int(1, 3),
        neg: fraction ? rng.chance(0.5) : true,
        ask: 'value',
      }
    }
  }
}

function candidate(level: RationalLevel, rng: Rng): RationalData {
  switch (level.stage) {
    case 'unit':
    case 'whole':
    case 'reciprocal':
      return powerCandidate(level.stage, rng)
    case 'one-power': {
      const op = rng.weighted([
        ['mul', 3],
        ['div', 2],
        ['nest', 1],
      ] as const)
      if (op === 'nest')
        return {
          form: 'one-power',
          op,
          n1: rng.int(2, 4),
          a1: rng.int(1, 3),
          n2: rng.int(2, 4),
          a2: 1,
          second: 'root',
        }
      return {
        form: 'one-power',
        op,
        n1: rng.int(2, 6),
        a1: rng.int(1, 5),
        n2: rng.int(2, 6),
        a2: rng.int(1, 5),
        second: rng.chance(0.3) ? 'power' : 'root',
      }
    }
    case 'roots': {
      if (rng.chance(0.25)) {
        const [p, q] = rng.pick(TRIPLES)
        return { form: 'sum-root', p, q }
      }
      const s = rng.pick(SQUARE_FREE)
      const top = Math.min(10, Math.floor(Math.sqrt(300 / s)))
      const k1 = rng.int(2, top)
      if (rng.chance(0.5)) return { form: 'partial', s, ks: [k1] }
      return { form: 'partial', s, ks: [k1, rng.int(2, top)] }
    }
  }
}

const FALLBACK: Readonly<Record<Stage, RationalData>> = {
  unit: { form: 'power', p: 2, q: 1, n: 5, m: 1, neg: false, ask: 'value' },
  whole: { form: 'power', p: 2, q: 1, n: 4, m: 3, neg: false, ask: 'value' },
  reciprocal: { form: 'power', p: 3, q: 1, n: 3, m: 2, neg: true, ask: 'value' },
  'one-power': { form: 'one-power', op: 'mul', n1: 2, a1: 1, n2: 3, a2: 1, second: 'root' },
  roots: { form: 'partial', s: 2, ks: [6] },
}

// Math pieces ---------------------------------------------------------------------------

const X = (t: Toolkit): M => ex(t, E.v('x'))
/** a/n as written (not reduced). */
const fr = (t: Toolkit, a: number, n: number): M => ex(t, E.frac(E.num(a), E.num(n)))
/** A signed rational exponent, reduced. */
const expM = (t: Toolkit, e: Rational): M => ex(t, numExpr(e))
/** x^a (a = 1: x). */
const xPow = (t: Toolkit, a: number): M => (a === 1 ? X(t) : ex(t, E.pow(E.v('x'), a)))

function baseM(t: Toolkit, d: PowerData): M {
  return nm(t, baseOf(d))
}

function givenPower(t: Toolkit, d: PowerData, exp?: M): M {
  return power(t, baseM(t, d), exp ?? expM(t, expOf(d)), d.q !== 1)
}

/** ⁿ√B written for the base of `d`. */
const rootOfBase = (t: Toolkit, d: PowerData): M => root(t, d.n, baseM(t, d))

/** B^(m/n) = (ⁿ√B)^m, or ⁿ√B for m = 1. */
function meaning(t: Toolkit, d: PowerData): M {
  const positive = power(t, baseM(t, d), expM(t, rat(d.m, d.n)), d.q !== 1)
  const r = rootOfBase(t, d)
  return chain(t, positive, d.m === 1 ? r : power(t, r, nm(t, d.m), true))
}

/** The first factor as written: ⁿ¹√(x^a1). */
const first = (t: Toolkit, d: OneData): M => root(t, d.n1, xPow(t, d.a1))

function secondM(t: Toolkit, d: OneData): M {
  return d.second === 'power' ? power(t, X(t), fr(t, d.a2, d.n2)) : root(t, d.n2, xPow(t, d.a2))
}

function givenOne(t: Toolkit, d: OneData): M {
  if (d.op === 'nest') return root(t, d.n2, first(t, d))
  return join(t, d.op === 'mul' ? 'mul' : 'div', first(t, d), secondM(t, d))
}

const xTo = (t: Toolkit, e: M): M => power(t, X(t), e)

/** √(k²s) as written with the radicand computed. */
const sqrtOf = (t: Toolkit, r: number): M => root(t, 2, nm(t, r))
/** k√s. */
const kRoot = (t: Toolkit, k: number, s: number): M => {
  const r = sqrtOf(t, s)
  return { tex: `${t.num(k)}${r.tex}`, sp: `${t.speak(k)} ${r.sp}` }
}

function partialGiven(t: Toolkit, d: Extract<RationalData, { form: 'partial' }>): M {
  return join(t, 'add', ...d.ks.map((k) => sqrtOf(t, k * k * d.s)))
}

function sumRootGiven(t: Toolkit, d: Extract<RationalData, { form: 'sum-root' }>): M {
  return root(t, 2, join(t, 'add', nm(t, d.p * d.p), nm(t, d.q * d.q)))
}

/** a1/n1 ± a2/n2 = c1/L ± c2/L = result. */
function fractionSum(t: Toolkit, d: OneData): M {
  const l = (d.n1 * d.n2) / gcd(d.n1, d.n2)
  const op = d.op === 'div' ? 'sub' : 'add'
  const { result } = exponents(d)
  const parts = [
    join(t, op, fr(t, d.a1, d.n1), fr(t, d.a2, d.n2)),
    join(t, op, fr(t, (d.a1 * l) / d.n1, l), fr(t, (d.a2 * l) / d.n2, l)),
    expM(t, result),
  ]
  // Drop the middle when the denominators are already equal, and repeated pieces.
  const out: M[] = []
  for (const p of parts) if (!out.some((o) => o.tex === p.tex)) out.push(p)
  return chain(t, ...out)
}

// Texts ---------------------------------------------------------------------------------

function render(d: RationalData, t: Toolkit): Prompt {
  switch (d.form) {
    case 'power':
      if (d.ask === 'exponent')
        return {
          ...t.say('alg.pow.rational.prompt.exponent', {
            eq: said(chain(t, givenPower(t, d, box(t)), nm(t, valueOf(d)))),
          }),
          input: { kind: 'fraction' },
        }
      return {
        ...t.say('alg.pow.rational.prompt.value', { expr: said(givenPower(t, d)) }),
        input:
          answerOf(d).kind === 'number'
            ? { kind: 'number', keypad: 'digits' }
            : { kind: 'fraction' },
      }
    case 'one-power':
      return {
        ...t.say('alg.pow.rational.prompt.one-power', {
          eq: said(chain(t, givenOne(t, d), xTo(t, box(t)))),
        }),
        input: { kind: 'fraction' },
      }
    case 'partial':
      return {
        ...t.say('alg.pow.rational.prompt.partial', {
          eq: said(chain(t, partialGiven(t, d), join(t, 'mul', box(t), sqrtOf(t, d.s)))),
        }),
        input: { kind: 'number', keypad: 'digits' },
      }
    case 'sum-root':
      return {
        ...t.say('alg.pow.rational.prompt.value', { expr: said(sumRootGiven(t, d)) }),
        input: { kind: 'number', keypad: 'digits' },
      }
  }
}

/** A chain without repeated pieces (1/5 = 1/5). */
function dedupe(t: Toolkit, parts: readonly M[]): M {
  const out: M[] = []
  for (const p of parts) if (!out.some((o) => o.tex === p.tex)) out.push(p)
  return chain(t, ...out)
}

const result = (t: Toolkit, m: M): Step => t.say('common.result', { result: said(m) })

function explainPower(d: PowerData, t: Toolkit): Step[] {
  const steps: Step[] = []
  const v = valueOf(d)
  if (d.ask === 'exponent') {
    const pv = rat(d.p)
    steps.push(
      t.say('alg.pow.rational.step.same-base', {
        p: d.p,
        eq1: said(chain(t, baseM(t, d), power(t, nm(t, pv), nm(t, d.n)))),
        eq2: said(chain(t, nm(t, v), power(t, nm(t, pv), nm(t, d.m)))),
      }),
    )
    steps.push(
      t.say('alg.pow.rational.step.compare', {
        n: d.n,
        m: d.m,
        eq: said(chain(t, box(t), fr(t, d.m, d.n))),
      }),
    )
    steps.push(result(t, chain(t, givenPower(t, d, expM(t, rat(d.m, d.n))), nm(t, v))))
    return steps
  }
  const positive = power(t, baseM(t, d), expM(t, rat(d.m, d.n)), d.q !== 1)
  const base = rat(d.p, d.q)
  const up = R.pow(base, d.m)
  if (d.neg)
    steps.push(
      t.say('alg.pow.rational.step.negative', {
        eq: said(chain(t, givenPower(t, d), recip(t, positive))),
      }),
    )
  steps.push(
    t.say(d.m === 1 ? 'alg.pow.rational.step.meaning-root' : 'alg.pow.rational.step.meaning', {
      n: d.n,
      m: d.m,
      eq: said(meaning(t, d)),
    }),
  )
  steps.push(
    t.say('alg.pow.rational.step.root', {
      eq: said(chain(t, rootOfBase(t, d), nm(t, base))),
      check: said(chain(t, power(t, nm(t, base), nm(t, d.n), d.q !== 1), baseM(t, d))),
    }),
  )
  if (d.m > 1)
    steps.push(
      t.say('alg.pow.rational.step.then', {
        eq: said(chain(t, power(t, nm(t, base), nm(t, d.m), d.q !== 1), nm(t, up))),
      }),
    )
  if (d.neg)
    steps.push(
      t.say('alg.pow.rational.step.reciprocal', {
        eq: said(dedupe(t, [recip(t, positive), recip(t, nm(t, up)), nm(t, v)])),
      }),
    )
  steps.push(result(t, chain(t, givenPower(t, d), nm(t, v))))
  return steps
}

function explainOne(d: OneData, t: Toolkit): Step[] {
  const { result: r } = exponents(d)
  const steps: Step[] = []
  if (d.op === 'nest') {
    steps.push(
      t.say('alg.pow.rational.step.as-powers', {
        list: said(chain(t, first(t, d), xTo(t, fr(t, d.a1, d.n1)))),
      }),
    )
    steps.push(
      t.say('alg.pow.rational.step.nest', {
        eq: said(
          chain(
            t,
            power(t, xTo(t, fr(t, d.a1, d.n1)), fr(t, 1, d.n2), true),
            xTo(t, join(t, 'mul', fr(t, d.a1, d.n1), fr(t, 1, d.n2))),
            xTo(t, expM(t, r)),
          ),
        ),
      }),
    )
  } else {
    const rows = [chain(t, first(t, d), xTo(t, fr(t, d.a1, d.n1)))]
    if (d.second === 'root') rows.push(chain(t, secondM(t, d), xTo(t, fr(t, d.a2, d.n2))))
    steps.push(
      t.say('alg.pow.rational.step.as-powers', {
        list: {
          text: rows.map((m) => said(m).text).join(', '),
          spoken: rows.map((m) => m.sp).join(', '),
        },
      }),
    )
    steps.push(
      t.say(d.op === 'mul' ? 'alg.pow.rational.step.add' : 'alg.pow.rational.step.subtract', {
        eq: said(fractionSum(t, d)),
      }),
    )
  }
  steps.push(result(t, chain(t, givenOne(t, d), xTo(t, expM(t, r)))))
  return steps
}

function explainPartial(d: Extract<RationalData, { form: 'partial' }>, t: Toolkit): Step[] {
  const steps: Step[] = d.ks.map((k) =>
    t.say('alg.pow.rational.step.square-factor', {
      r: k * k * d.s,
      sq: k * k,
      eq: said(
        chain(
          t,
          sqrtOf(t, k * k * d.s),
          join(t, 'mul', sqrtOf(t, k * k), sqrtOf(t, d.s)),
          kRoot(t, k, d.s),
        ),
      ),
    }),
  )
  const total = partialAnswer(d)
  if (d.ks.length === 2)
    steps.push(
      t.say('alg.pow.rational.step.collect', {
        eq: said(
          chain(t, join(t, 'add', ...d.ks.map((k) => kRoot(t, k, d.s))), kRoot(t, total, d.s)),
        ),
      }),
    )
  steps.push(result(t, chain(t, partialGiven(t, d), kRoot(t, total, d.s))))
  return steps
}

function explainSumRoot(d: Extract<RationalData, { form: 'sum-root' }>, t: Toolkit): Step[] {
  const s = d.p * d.p + d.q * d.q
  const c = triple(d.p, d.q)
  return [
    t.say('alg.pow.rational.step.add-first', {
      eq: said(chain(t, join(t, 'add', nm(t, d.p * d.p), nm(t, d.q * d.q)), nm(t, s))),
    }),
    t.say('alg.pow.rational.step.then', { eq: said(chain(t, sqrtOf(t, s), nm(t, c))) }),
    result(t, chain(t, sumRootGiven(t, d), nm(t, c))),
  ]
}

function explain(d: RationalData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'power':
      return explainPower(d, t)
    case 'one-power':
      return explainOne(d, t)
    case 'partial':
      return explainPartial(d, t)
    case 'sum-root':
      return explainSumRoot(d, t)
  }
}

/** ⁿ√(x^a) = x^(a/n) with letters. */
const rootRule = (t: Toolkit): M =>
  lit('\\sqrt[n]{x^{a}} = x^{\\frac{a}{n}}', t.msg('alg.pow.rational.sp.root-rule'))

function hints(d: RationalData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'power':
      if (d.ask === 'exponent')
        return [
          t.say('alg.pow.rational.hint.same-base', {
            b: said(baseM(t, d)),
            v: said(nm(t, valueOf(d))),
          }),
          t.say('alg.pow.rational.hint.denominator'),
        ]
      return [
        d.neg
          ? t.say('alg.pow.rational.hint.negative')
          : t.say('alg.pow.rational.hint.denominator'),
        t.say('alg.pow.rational.hint.which', { n: d.n, b: said(baseM(t, d)) }),
      ]
    case 'one-power':
      return [
        t.say('alg.pow.rational.hint.as-power', { rule: said(rootRule(t)) }),
        t.say(`alg.pow.rational.hint.${d.op}`),
      ]
    case 'partial':
      return [
        t.say('alg.pow.rational.hint.square', { r: d.ks[0]! * d.ks[0]! * d.s }),
        t.say('alg.pow.rational.hint.pull'),
      ]
    case 'sum-root':
      return [t.say('alg.pow.rational.hint.sum'), t.say('alg.pow.rational.hint.no-law')]
  }
}

function feedback(tag: string, d: RationalData, t: Toolkit): Said | undefined {
  switch (tag) {
    case TAG.factor:
      if (d.form !== 'power') return undefined
      return t.say('alg.pow.rational.feedback.exp-as-factor', {
        prod: said(
          join(t, 'mul', baseM(t, d), d.neg ? bracket(t, expM(t, expOf(d))) : expM(t, expOf(d))),
        ),
        eq: said(meaning(t, d)),
      })
    case TAG.swapped:
      if (d.form !== 'power') return undefined
      return t.say('alg.pow.rational.feedback.root-index-swapped', {
        n: d.n,
        m: d.m,
        eq: said(meaning(t, d)),
      })
    case TAG.negative:
      if (d.form !== 'power') return undefined
      return t.say('alg.pow.rational.feedback.negative-sign', {
        eq: said(chain(t, power(t, nm(t, 2), nm(t, -1)), fr(t, 1, 2))),
      })
    case TAG.sum:
      if (d.form !== 'sum-root') return undefined
      return t.say('alg.pow.rational.feedback.root-of-sum', {
        eq: said(
          chain(
            t,
            join(t, 'add', nm(t, d.p * d.p), nm(t, d.q * d.q)),
            nm(t, d.p * d.p + d.q * d.q),
          ),
        ),
      })
    case TAG.fractionAdd:
      if (d.form !== 'one-power') return undefined
      return t.say('alg.pow.rational.feedback.exp-fraction-add', { eq: said(fractionSum(t, d)) })
    case TAG.multiplied:
      if (d.form !== 'one-power') return undefined
      return t.say('alg.pow.rational.feedback.exp-multiplied', { eq: said(fractionSum(t, d)) })
    default:
      return undefined
  }
}

export const algPowRationalGenerator = defineGenerator({
  id: 'alg.pow.rational.basic',
  skill: 'alg.pow.rational',
  levels: LEVELS,
  generate(level, rng): RationalData {
    for (let i = 0; i < 200; i++) {
      const data = candidate(level, rng)
      if (problems(data, level).length === 0) return data
    }
    return FALLBACK[level.stage]
  },
  check: problems,
  answer: answerOf,
  bugs: bugsOf,
  render,
  explain,
  hints,
  feedback,
})

/** Classic examples for lessons and the summary. */
export const EIGHT_TWO_THIRDS: RationalData = {
  form: 'power',
  p: 2,
  q: 1,
  n: 3,
  m: 2,
  neg: false,
  ask: 'value',
}
export const SQRT_TIMES_CBRT: RationalData = {
  form: 'one-power',
  op: 'mul',
  n1: 2,
  a1: 1,
  n2: 3,
  a2: 1,
  second: 'root',
}
export const SQRT_72: RationalData = { form: 'partial', s: 2, ks: [6] }
