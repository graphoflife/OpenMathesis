/**
 * alg.log.laws (theory.md sections 3 and 7): five levels.
 * 1. One law with exact values: log₂(4 · 8), log₂(32/4), log₂(8⁵).
 * 2. Two logs to one value: log 25 + log 4 = 2, log₃ 54 − log₃ 2 = 3.
 * 3. Split or combine with x, as a missing number: log₂(8x³) = □ + 3 · log₂ x.
 * 4. Change of base with the calculator, rounded to 2 decimals: log₃ 20 ≈ 2.73.
 * 5. Which law is true (choice among the wrong laws of section 6).
 */
import { E, rat, type AnswerSpec, type Rational, type Rng } from '@openmathesis/core'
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
import { box, chain, ex, join, lg, lit, nm, power, said, times, type M } from './notation.ts'

export type Law = 'product' | 'quotient' | 'power'

export type LogLawsData =
  /** product: log_c(c^i · c^j); quotient: log_c(c^i / c^j); power: log_c((c^i)^j). */
  | {
      readonly form: 'one-law'
      readonly law: Law
      readonly c: number
      readonly i: number
      readonly j: number
    }
  /** add: log_c u + log_c v with u·v a power of c; sub: log_c u − log_c v with u/v one. */
  | {
      readonly form: 'combine'
      readonly op: 'add' | 'sub'
      readonly c: number
      readonly u: number
      readonly v: number
    }
  /**
   * mul: log_c(c^k · x^r) = k + r · log_c x; div: log_c(x^r / c^k) = r · log_c x − k. `ask`
   * names the box: the number k, the factor r, or (mul only, written the other way round) c^k.
   */
  | {
      readonly form: 'expand'
      readonly op: 'mul' | 'div'
      readonly c: number
      readonly k: number
      readonly r: number
      readonly ask: 'const' | 'coef' | 'factor'
    }
  /** log_b a with the calculator, 2 decimals. */
  | { readonly form: 'change'; readonly b: number; readonly a: number }
  /** Which statement is true: the true law, three of the four wrong ones (all but `skip`), rotated. */
  | {
      readonly form: 'which'
      readonly truth: Law
      readonly skip: number
      readonly rot: number
      readonly base: 2 | 10 | 'b'
    }

type Stage = 'one-law' | 'combine' | 'expand' | 'change' | 'which'

interface LogLawsLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly LogLawsLevel[] = [
  {
    b: -1.2,
    stage: 'one-law',
    names: localized(
      'Ein Gesetz, exakte Werte',
      'Une règle, valeurs exactes',
      'Una regola, valori esatti',
      'One law, exact values',
      'Ina lescha, valurs exactas',
    ),
  },
  {
    b: -0.5,
    stage: 'combine',
    names: localized(
      'Zwei Logarithmen zusammenfassen',
      'Regrouper deux logarithmes',
      'Riunire due logaritmi',
      'Combining two logarithms',
      'Cumbinar dus logaritmus',
    ),
  },
  {
    b: 0.2,
    stage: 'expand',
    names: localized(
      'Zerlegen und zusammenfassen mit x',
      'Décomposer et regrouper avec x',
      'Scomporre e riunire con x',
      'Splitting and combining with x',
      'Decumponer e cumbinar cun x',
    ),
  },
  {
    b: 0.8,
    stage: 'change',
    names: localized(
      'Basiswechsel mit dem Taschenrechner',
      'Changement de base avec la calculatrice',
      'Cambiamento di base con la calcolatrice',
      'Change of base with the calculator',
      'Midada da la basa cun il calculatur',
    ),
  },
  {
    b: 1.3,
    stage: 'which',
    names: localized(
      'Welches Gesetz stimmt?',
      'Quelle règle est juste ?',
      'Quale regola è giusta?',
      'Which law is true?',
      'Tge lescha è endretg?',
    ),
  },
]

const TAG = {
  sum: 'alg.log.laws.log-of-sum',
  product: 'alg.log.laws.product-multiplied',
  quotient: 'alg.log.laws.quotient-divided',
  power: 'alg.log.laws.power-outside',
  change: 'alg.log.laws.base-change-inverted',
} as const

/** The wrong statements of a which item, in order; `skip` leaves one out. */
const WRONG = ['sum', 'product', 'quotient', 'power'] as const
type Wrong = (typeof WRONG)[number]
const WRONG_TAG: Readonly<Record<Wrong, string>> = {
  sum: TAG.sum,
  product: TAG.product,
  quotient: TAG.quotient,
  power: TAG.power,
}

// Values --------------------------------------------------------------------------------

type OneLaw = Extract<LogLawsData, { form: 'one-law' }>
type Combine = Extract<LogLawsData, { form: 'combine' }>
type Expand = Extract<LogLawsData, { form: 'expand' }>
type Change = Extract<LogLawsData, { form: 'change' }>
type Which = Extract<LogLawsData, { form: 'which' }>

function oneLawValue(d: OneLaw): number {
  switch (d.law) {
    case 'product':
      return d.i + d.j
    case 'quotient':
      return d.i - d.j
    case 'power':
      return d.i * d.j
  }
}

/** k with c^k = n, or undefined. */
function exponentOf(c: number, n: Rational): number | undefined {
  if (n.d !== 1) return undefined
  let x = 1
  for (let k = 0; k <= 12; k++) {
    if (x === n.n) return k
    x *= c
  }
  return undefined
}

const combined = (d: Combine): Rational => (d.op === 'add' ? rat(d.u * d.v) : rat(d.u, d.v))

/** Rounded to 2 decimals, as hundredths. */
const hundredths = (x: number): number => Math.round(x * 100)
const changeValue = (d: Change): number => hundredths(Math.log(d.a) / Math.log(d.b))
const changeInverted = (d: Change): number => hundredths(Math.log(d.b) / Math.log(d.a))

function expandAnswer(d: Expand): number {
  switch (d.ask) {
    case 'const':
      return d.k
    case 'coef':
      return d.r
    case 'factor':
      return d.c ** d.k
  }
}

function answerOf(d: LogLawsData): AnswerSpec {
  switch (d.form) {
    case 'one-law':
      return { kind: 'number', value: rat(oneLawValue(d)) }
    case 'combine':
      return { kind: 'number', value: rat(exponentOf(d.c, combined(d)) ?? 0) }
    case 'expand':
      return { kind: 'number', value: rat(expandAnswer(d)) }
    case 'change':
      return { kind: 'number', value: rat(changeValue(d), 100), places: 2, tolerance: rat(1, 100) }
    case 'which':
      return { kind: 'choice', count: 4, correct: (4 - d.rot) % 4 }
  }
}

/** The statements of a which item before rotation: the true one first. */
function statementsOf(d: Which): ('true' | Wrong)[] {
  return ['true', ...WRONG.filter((_, i) => i !== d.skip)]
}

// Bugs (theory.md section 6) ------------------------------------------------------------

function bugsOf(d: LogLawsData): BugDef[] {
  const spec = answerOf(d)
  if (d.form === 'which') {
    return statementsOf(d).flatMap((s, i) =>
      s === 'true'
        ? []
        : [{ tag: WRONG_TAG[s], answer: { kind: 'choice', index: (i + 4 - d.rot) % 4 } }],
    )
  }
  const value = (spec as { value: Rational }).value
  const bug = (tag: string, v: Rational): BugDef => ({ tag, answer: { kind: 'number', value: v } })
  const out: BugDef[] = []
  switch (d.form) {
    case 'one-law':
      if (d.law === 'product') out.push(bug(TAG.product, rat(d.i * d.j)))
      if (d.law === 'quotient') out.push(bug(TAG.quotient, rat(d.i, d.j)))
      if (d.law === 'power') out.push(bug(TAG.power, rat(d.i ** d.j)))
      break
    case 'change':
      out.push(bug(TAG.change, rat(changeInverted(d), 100)))
      break
    default:
      break
  }
  return distinctBugs({ kind: 'number', value }, out)
}

// Generation ----------------------------------------------------------------------------

const ONE_LAW_BASES = [2, 3, 10] as const
const SUB_BASES = [2, 3, 5, 10] as const
const SUB_DIVISORS = [3, 5, 6, 7] as const

function isPowerOf(c: number, n: number): boolean {
  return exponentOf(c, rat(n)) !== undefined
}

function problems(d: LogLawsData, level: LogLawsLevel): string[] {
  const out: string[] = []
  if (d.form !== level.stage) out.push(`form ${d.form} not at this level`)
  const range = (k: number, lo: number, hi: number, what: string) => {
    if (!Number.isInteger(k) || k < lo || k > hi) out.push(`${what} outside ${lo}–${hi}`)
  }
  switch (d.form) {
    case 'one-law':
      if (!(ONE_LAW_BASES as readonly number[]).includes(d.c)) out.push('base not in the list')
      if (d.law === 'power') {
        range(d.i, 2, 4, 'exponent of the base power')
        range(d.j, 2, 5, 'outer exponent')
        if (d.i === 2 && d.j === 2) out.push('log(4²): the bug is also 4')
        if (d.c ** d.i > 1000) out.push('power above 1000')
      } else {
        range(d.i, 1, 6, 'first exponent')
        range(d.j, 1, 6, 'second exponent')
        if (d.c ** d.i > 1000 || d.c ** d.j > 1000) out.push('number above 1000')
        if (d.law === 'product' && d.i === d.j && d.i <= 2)
          out.push('u = v = 2 or 4 (sum equals product)')
        if (d.law === 'quotient' && d.i <= d.j) out.push('quotient below 2')
      }
      break
    case 'combine': {
      const k = exponentOf(d.c, combined(d))
      if (k === undefined || k < 1 || k > 4)
        out.push('result not a power of the base with exponent 1–4')
      if (isPowerOf(d.c, d.u) && isPowerOf(d.c, d.v))
        out.push('both numbers are powers of the base')
      if (d.u > 1000 || d.v > 1000 || d.u < 2 || d.v < 2) out.push('numbers outside 2–1000')
      if (d.op === 'add' && d.c !== 10) out.push('sums only with base 10')
      if (d.op === 'add' && d.u === d.v) out.push('equal numbers')
      if (d.op === 'sub' && !(SUB_BASES as readonly number[]).includes(d.c))
        out.push('base not in the list')
      break
    }
    case 'expand':
      if (!(ONE_LAW_BASES as readonly number[]).includes(d.c)) out.push('base not in the list')
      range(d.k, 1, 3, 'exponent of the number')
      range(d.r, 2, 5, 'exponent of x')
      if (d.ask === 'factor' && d.op !== 'mul') out.push('factor only for a product')
      if (d.ask === 'coef' && d.r === d.k) out.push('coefficient equals the number')
      break
    case 'change': {
      range(d.b, 2, 9, 'base')
      range(d.a, 2, 500, 'Numerus')
      if (d.a <= d.b) out.push('result below 1')
      if (isPowerOf(d.b, d.a)) out.push('Numerus is a power of the base')
      const v = changeValue(d)
      if (v % 10 === 0) out.push('rounded value ends in 0')
      if (
        Math.abs(
          (Math.log(d.a) / Math.log(d.b)) * 100 -
            Math.floor((Math.log(d.a) / Math.log(d.b)) * 100) -
            0.5,
        ) < 0.02
      )
        out.push('too close to a rounding boundary')
      break
    }
    case 'which':
      range(d.skip, 0, 3, 'skipped statement')
      range(d.rot, 0, 3, 'rotation')
      break
  }
  return out
}

function candidate(level: LogLawsLevel, rng: Rng): LogLawsData {
  switch (level.stage) {
    case 'one-law': {
      const law = rng.pick(['product', 'quotient', 'power'] as const)
      const c = rng.pick(ONE_LAW_BASES)
      const top = c === 2 ? 6 : 3
      if (law === 'power')
        return { form: 'one-law', law, c, i: rng.int(2, c === 2 ? 4 : 3), j: rng.int(2, 5) }
      if (law === 'quotient') {
        const i = rng.int(2, top)
        return { form: 'one-law', law, c, i, j: rng.int(1, i - 1) }
      }
      return { form: 'one-law', law, c, i: rng.int(1, top), j: rng.int(1, top) }
    }
    case 'combine': {
      if (rng.chance(0.45)) {
        const k = rng.int(1, 3)
        const a = rng.int(0, k)
        const b = rng.int(0, k)
        return {
          form: 'combine',
          op: 'add',
          c: 10,
          u: 2 ** a * 5 ** b,
          v: 2 ** (k - a) * 5 ** (k - b),
        }
      }
      const c = rng.pick(SUB_BASES)
      const v = rng.pick(SUB_DIVISORS)
      const k = rng.int(1, c === 2 ? 4 : c === 3 ? 3 : 2)
      return { form: 'combine', op: 'sub', c, u: c ** k * v, v }
    }
    case 'expand': {
      const op = rng.chance(0.6) ? 'mul' : 'div'
      const ask =
        op === 'mul'
          ? rng.pick(['const', 'coef', 'factor'] as const)
          : rng.pick(['const', 'coef'] as const)
      return {
        form: 'expand',
        op,
        c: rng.pick(ONE_LAW_BASES),
        k: rng.int(1, 3),
        r: rng.int(2, 5),
        ask,
      }
    }
    case 'change':
      return { form: 'change', b: rng.int(2, 9), a: rng.int(3, 500) }
    case 'which':
      return {
        form: 'which',
        truth: rng.pick(['product', 'quotient', 'power'] as const),
        skip: rng.int(0, 3),
        rot: rng.int(0, 3),
        base: rng.pick([2, 10, 'b'] as const),
      }
  }
}

const FALLBACK: Readonly<Record<Stage, LogLawsData>> = {
  'one-law': { form: 'one-law', law: 'product', c: 2, i: 2, j: 3 },
  combine: { form: 'combine', op: 'add', c: 10, u: 25, v: 4 },
  expand: { form: 'expand', op: 'mul', c: 2, k: 3, r: 3, ask: 'const' },
  change: { form: 'change', b: 3, a: 20 },
  which: { form: 'which', truth: 'product', skip: 0, rot: 1, base: 2 },
}

// Math pieces ---------------------------------------------------------------------------

const X: M = lit('x', 'x')
const U: M = lit('u', 'u')
const V: M = lit('v', 'v')
const RR: M = lit('r', 'r')

/** The arguments of a one-law item as written: 4 · 8, 32/4, 8⁵. */
function oneLawArg(t: Toolkit, d: OneLaw): M {
  const [u, v] = [nm(t, d.c ** d.i), nm(t, d.c ** d.j)]
  switch (d.law) {
    case 'product':
      return join(t, 'mul', u, v)
    case 'quotient':
      return ex(t, E.frac(E.num(d.c ** d.i), E.num(d.c ** d.j)))
    case 'power':
      return power(t, u, nm(t, d.j))
  }
}

const oneLawGiven = (t: Toolkit, d: OneLaw): M => lg(t, d.c, oneLawArg(t, d))

function combineGiven(t: Toolkit, d: Combine): M {
  return join(t, d.op === 'add' ? 'add' : 'sub', lg(t, d.c, nm(t, d.u)), lg(t, d.c, nm(t, d.v)))
}

const xPow = (t: Toolkit, r: number): M => ex(t, E.pow(E.v('x'), r))

/** The argument c^k · x^r (8x³) or x^r / c^k. */
function expandArg(t: Toolkit, d: Expand, factor?: M): M {
  if (d.op === 'div') return ex(t, E.frac(E.pow(E.v('x'), d.r), E.num(d.c ** d.k)))
  if (factor) return join(t, 'mul', factor, xPow(t, d.r))
  return ex(t, E.mul(E.num(d.c ** d.k), E.pow(E.v('x'), d.r)))
}

/** k + r · log_c x or r · log_c x − k, with an optional box for the asked part. */
function expandSum(t: Toolkit, d: Expand, boxed: boolean): M {
  const k = boxed && d.ask === 'const' ? box(t) : nm(t, d.k)
  const r = boxed && d.ask === 'coef' ? box(t) : nm(t, d.r)
  const logx = lg(t, d.c, X)
  return d.op === 'mul'
    ? join(t, 'add', k, times(t, r, logx))
    : join(t, 'sub', times(t, r, logx), k)
}

/** The item as an equation with the box. */
function expandEquation(t: Toolkit, d: Expand, filled: boolean): M {
  if (d.ask === 'factor') {
    const f = filled ? nm(t, d.c ** d.k) : box(t)
    return chain(t, expandSum(t, d, false), lg(t, d.c, expandArg(t, d, f)))
  }
  return chain(t, lg(t, d.c, expandArg(t, d)), expandSum(t, d, !filled))
}

const changeGiven = (t: Toolkit, d: Change): M => lg(t, d.b, nm(t, d.a))
const dec = (t: Toolkit, hundred: number): M => ex(t, E.num(rat(hundred, 100)))

/** Statements with letters, as text; `base` 10 writes log. */
function statement(t: Toolkit, s: 'true' | Wrong, truth: Law, base: number | string): M {
  const L = (arg: M) => lg(t, base, arg)
  const prod = join(t, 'mul', U, V)
  const quot = lit('\\frac{u}{v}', t.say('alg.powers-logs.sp.over-uv').spoken)
  const pw = power(t, U, RR)
  switch (s) {
    case 'true':
      return truth === 'product'
        ? chain(t, L(prod), join(t, 'add', L(U), L(V)))
        : truth === 'quotient'
          ? chain(t, L(quot), join(t, 'sub', L(U), L(V)))
          : chain(t, L(pw), times(t, RR, L(U)))
    case 'sum':
      return chain(t, L(join(t, 'add', U, V)), join(t, 'add', L(U), L(V)))
    case 'product':
      return chain(t, L(prod), join(t, 'mul', L(U), L(V)))
    case 'quotient':
      return chain(t, L(quot), {
        tex: `\\frac{${L(U).tex}}{${L(V).tex}}`,
        sp: t.say('alg.powers-logs.sp.fraction', { a: L(U).sp, b: L(V).sp }).spoken,
      })
    case 'power':
      return chain(t, L(pw), power(t, L(U), RR, true))
  }
}

/** A worked check of a law with base 2: log₂(4 · 8) = log₂ 32 = 5 = 2 + 3, and its wrong twin. */
function checkWith(t: Toolkit, law: Law | 'sum'): { right: M; wrong: M } {
  const l2 = (arg: M) => lg(t, 2, arg)
  const n = (v: number) => nm(t, v)
  switch (law) {
    case 'product':
      return {
        right: chain(
          t,
          l2(join(t, 'mul', n(4), n(8))),
          l2(n(32)),
          n(5),
          join(t, 'add', n(2), n(3)),
        ),
        wrong: chain(t, join(t, 'mul', l2(n(4)), l2(n(8))), join(t, 'mul', n(2), n(3)), n(6)),
      }
    case 'quotient':
      return {
        right: chain(
          t,
          l2(ex(t, E.frac(E.num(32), E.num(4)))),
          l2(n(8)),
          n(3),
          join(t, 'sub', n(5), n(2)),
        ),
        wrong: chain(
          t,
          {
            tex: `\\frac{${l2(n(32)).tex}}{${l2(n(4)).tex}}`,
            sp: t.say('alg.powers-logs.sp.fraction', { a: l2(n(32)).sp, b: l2(n(4)).sp }).spoken,
          },
          ex(t, E.frac(E.num(5), E.num(2))),
        ),
      }
    case 'power':
      return {
        right: chain(t, l2(power(t, n(8), n(2))), l2(n(64)), n(6), join(t, 'mul', n(2), n(3))),
        wrong: chain(t, power(t, l2(n(8)), n(2), true), power(t, n(3), n(2)), n(9)),
      }
    case 'sum': {
      const l10 = (arg: M) => lg(t, 10, arg)
      return {
        right: join(
          t,
          'approx',
          chain(t, l10(join(t, 'add', n(100), n(1000))), l10(n(1100))),
          ex(t, E.num(rat(304, 100))),
        ),
        wrong: chain(
          t,
          join(t, 'add', l10(n(100)), l10(n(1000))),
          join(t, 'add', n(2), n(3)),
          n(5),
        ),
      }
    }
  }
}

// Texts ---------------------------------------------------------------------------------

function render(d: LogLawsData, t: Toolkit): Prompt {
  switch (d.form) {
    case 'one-law':
      return {
        ...t.say('alg.log.laws.prompt.value', { expr: said(oneLawGiven(t, d)) }),
        input: { kind: 'number', keypad: 'digits' },
      }
    case 'combine':
      return {
        ...t.say('alg.log.laws.prompt.value', { expr: said(combineGiven(t, d)) }),
        input: { kind: 'number', keypad: 'digits' },
      }
    case 'expand':
      return {
        ...t.say('alg.log.laws.prompt.box', { eq: said(expandEquation(t, d, false)) }),
        input: { kind: 'number', keypad: 'digits' },
      }
    case 'change':
      return {
        ...t.say('alg.log.laws.prompt.change', { expr: said(changeGiven(t, d)) }),
        input: { kind: 'number', keypad: 'decimal' },
      }
    case 'which': {
      const list = statementsOf(d).map((s) => said(statement(t, s, d.truth, d.base)).text)
      return {
        ...t.say('alg.log.laws.prompt.which'),
        input: { kind: 'choice', options: list.map((_, i) => list[(i + d.rot) % 4]!) },
      }
    }
  }
}

const result = (t: Toolkit, m: M): Step => t.say('common.result', { result: said(m) })

/** The general law with letters for base c (10: log). */
function lawM(t: Toolkit, law: Law, c: number | string): M {
  return statement(t, 'true', law, c)
}

function explainOneLaw(d: OneLaw, t: Toolkit): Step[] {
  const given = oneLawGiven(t, d)
  const [u, v] = [nm(t, d.c ** d.i), nm(t, d.c ** d.j)]
  const value = oneLawValue(d)
  const L = (arg: M) => lg(t, d.c, arg)
  const steps: Step[] = []
  if (d.law === 'power') {
    steps.push(
      t.say('alg.log.laws.step.law-power', {
        eq: said(chain(t, given, times(t, d.j, L(u)))),
      }),
    )
    steps.push(
      t.say('alg.log.laws.step.known', {
        eq: said(chain(t, L(u), nm(t, d.i))),
        why: said(chain(t, power(t, nm(t, d.c), nm(t, d.i)), u)),
      }),
    )
    steps.push(
      t.say('alg.log.laws.step.then', {
        eq: said(chain(t, join(t, 'mul', nm(t, d.j), nm(t, d.i)), nm(t, value))),
      }),
    )
  } else {
    const op = d.law === 'product' ? 'add' : 'sub'
    steps.push(
      t.say(
        d.law === 'product' ? 'alg.log.laws.step.law-product' : 'alg.log.laws.step.law-quotient',
        {
          eq: said(chain(t, given, join(t, op, L(u), L(v)))),
        },
      ),
    )
    steps.push(
      t.say('alg.log.laws.step.both', {
        eq1: said(chain(t, L(u), nm(t, d.i))),
        eq2: said(chain(t, L(v), nm(t, d.j))),
      }),
    )
    steps.push(
      t.say('alg.log.laws.step.then', {
        eq: said(chain(t, join(t, op, nm(t, d.i), nm(t, d.j)), nm(t, value))),
      }),
    )
  }
  steps.push(result(t, chain(t, given, nm(t, value))))
  return steps
}

function explainCombine(d: Combine, t: Toolkit): Step[] {
  const k = exponentOf(d.c, combined(d)) ?? 0
  const given = combineGiven(t, d)
  const inner =
    d.op === 'add' ? join(t, 'mul', nm(t, d.u), nm(t, d.v)) : ex(t, E.frac(E.num(d.u), E.num(d.v)))
  const p = d.c ** k
  return [
    t.say(d.op === 'add' ? 'alg.log.laws.step.back-product' : 'alg.log.laws.step.back-quotient', {
      eq: said(chain(t, given, lg(t, d.c, inner), lg(t, d.c, nm(t, p)))),
    }),
    t.say('alg.log.laws.step.known', {
      eq: said(chain(t, lg(t, d.c, nm(t, p)), nm(t, k))),
      why: said(chain(t, power(t, nm(t, d.c), nm(t, k)), nm(t, p))),
    }),
    result(t, chain(t, given, nm(t, k))),
  ]
}

function explainExpand(d: Expand, t: Toolkit): Step[] {
  const L = (arg: M) => lg(t, d.c, arg)
  const ck = nm(t, d.c ** d.k)
  const known = t.say('alg.log.laws.step.known', {
    eq: said(chain(t, L(ck), nm(t, d.k))),
    why: said(chain(t, power(t, nm(t, d.c), nm(t, d.k)), ck)),
  })
  const powerLaw = t.say('alg.log.laws.step.law-power', {
    eq: said(chain(t, L(xPow(t, d.r)), times(t, d.r, L(X)))),
  })
  const steps: Step[] = []
  if (d.ask === 'factor') {
    steps.push(known)
    steps.push(powerLaw)
    steps.push(
      t.say('alg.log.laws.step.back-product', {
        eq: said(chain(t, join(t, 'add', L(ck), L(xPow(t, d.r))), L(expandArg(t, d, ck)))),
      }),
    )
  } else {
    const op = d.op === 'mul' ? 'add' : 'sub'
    const parts = d.op === 'mul' ? [L(ck), L(xPow(t, d.r))] : [L(xPow(t, d.r)), L(ck)]
    steps.push(
      t.say(d.op === 'mul' ? 'alg.log.laws.step.law-product' : 'alg.log.laws.step.law-quotient', {
        eq: said(chain(t, L(expandArg(t, d)), join(t, op, ...parts))),
      }),
    )
    steps.push(known)
    steps.push(powerLaw)
  }
  steps.push(result(t, expandEquation(t, d, true)))
  return steps
}

function explainChange(d: Change, t: Toolkit): Step[] {
  const lnA = Math.round(Math.log(d.a) * 10000)
  const lnB = Math.round(Math.log(d.b) * 10000)
  const v = changeValue(d)
  const frac = ex(t, E.frac(E.fn('ln', E.num(d.a)), E.fn('ln', E.num(d.b))))
  const back = Math.round(d.b ** (v / 100) * 10)
  return [
    t.say('alg.log.laws.step.change-rule', { eq: said(chain(t, changeGiven(t, d), frac)) }),
    t.say('alg.log.laws.step.calculate', {
      eq: said(
        join(
          t,
          'approx',
          frac,
          ex(t, E.frac(E.num(rat(lnA, 10000)), E.num(rat(lnB, 10000)))),
          dec(t, v),
        ),
      ),
    }),
    t.say('alg.log.laws.step.check', {
      eq: said(join(t, 'approx', power(t, nm(t, d.b), dec(t, v)), ex(t, E.num(rat(back, 10))))),
      a: d.a,
    }),
    result(t, join(t, 'approx', changeGiven(t, d), dec(t, v))),
  ]
}

function explainWhich(d: Which, t: Toolkit): Step[] {
  const check = checkWith(t, d.truth)
  return [
    t.say('alg.log.laws.step.which-true', {
      law: d.truth,
      eq: said(statement(t, 'true', d.truth, d.base)),
    }),
    t.say('alg.log.laws.step.which-check', { right: said(check.right), wrong: said(check.wrong) }),
    t.say('alg.log.laws.step.which-sum'),
  ]
}

function explain(d: LogLawsData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'one-law':
      return explainOneLaw(d, t)
    case 'combine':
      return explainCombine(d, t)
    case 'expand':
      return explainExpand(d, t)
    case 'change':
      return explainChange(d, t)
    case 'which':
      return explainWhich(d, t)
  }
}

function hints(d: LogLawsData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'one-law':
      return [
        t.say('alg.log.laws.hint.powers', { c: d.c }),
        t.say('alg.log.laws.hint.law', { law: d.law, eq: said(lawM(t, d.law, d.c)) }),
      ]
    case 'combine':
      return [
        t.say('alg.log.laws.hint.combine', {
          law: d.op === 'add' ? 'product' : 'quotient',
          eq: said(lawM(t, d.op === 'add' ? 'product' : 'quotient', d.c)),
        }),
        t.say('alg.log.laws.hint.powers', { c: d.c }),
      ]
    case 'expand':
      return [
        t.say('alg.log.laws.hint.split'),
        t.say('alg.log.laws.hint.known', {
          eq: said(chain(t, lg(t, d.c, power(t, nm(t, d.c), lit('k', 'k'))), lit('k', 'k'))),
        }),
      ]
    case 'change':
      return [
        t.say('alg.log.laws.hint.change', {
          eq: said(
            chain(
              t,
              lg(t, 'b', lit('a', 'a')),
              lit(
                '\\frac{\\ln a}{\\ln b}',
                t.say('alg.powers-logs.sp.fraction', {
                  a: t.speak(E.fn('ln', E.v('a'))),
                  b: t.speak(E.fn('ln', E.v('b'))),
                }).spoken,
              ),
            ),
          ),
        }),
        t.say('alg.log.laws.hint.round'),
      ]
    case 'which':
      return [t.say('alg.log.laws.hint.test'), t.say('alg.log.laws.hint.no-sum')]
  }
}

function feedbackOne(t: Toolkit, d: OneLaw): Said {
  const L = (arg: M) => lg(t, d.c, arg)
  const [u, v] = [nm(t, d.c ** d.i), nm(t, d.c ** d.j)]
  const value = nm(t, oneLawValue(d))
  switch (d.law) {
    case 'product':
      return t.say('alg.log.laws.feedback.product-multiplied', {
        eq: said(
          chain(
            t,
            oneLawGiven(t, d),
            join(t, 'add', L(u), L(v)),
            join(t, 'add', nm(t, d.i), nm(t, d.j)),
            value,
          ),
        ),
      })
    case 'quotient':
      return t.say('alg.log.laws.feedback.quotient-divided', {
        eq: said(
          chain(
            t,
            oneLawGiven(t, d),
            join(t, 'sub', L(u), L(v)),
            join(t, 'sub', nm(t, d.i), nm(t, d.j)),
            value,
          ),
        ),
      })
    case 'power':
      return t.say('alg.log.laws.feedback.power-outside', {
        eq: said(
          chain(
            t,
            oneLawGiven(t, d),
            times(t, d.j, L(u)),
            join(t, 'mul', nm(t, d.j), nm(t, d.i)),
            value,
          ),
        ),
      })
  }
}

function feedback(tag: string, d: LogLawsData, t: Toolkit): Said | undefined {
  if (tag === TAG.change) {
    if (d.form !== 'change') return undefined
    const w = changeInverted(d)
    return t.say('alg.log.laws.feedback.base-change-inverted', {
      eq: said(
        join(
          t,
          'approx',
          power(t, nm(t, d.b), dec(t, w)),
          ex(t, E.num(rat(Math.round(d.b ** (w / 100) * 100), 100))),
        ),
      ),
      a: d.a,
    })
  }
  if (d.form === 'one-law') return feedbackOne(t, d)
  const law: Law | 'sum' | undefined =
    tag === TAG.sum
      ? 'sum'
      : tag === TAG.product
        ? 'product'
        : tag === TAG.quotient
          ? 'quotient'
          : tag === TAG.power
            ? 'power'
            : undefined
  if (!law) return undefined
  const check = checkWith(t, law)
  const key = Object.entries(WRONG_TAG).find(([, v]) => v === tag)![0]
  return t.say(`alg.log.laws.feedback.which-${key}`, {
    right: said(check.right),
    wrong: said(check.wrong),
  })
}

export const algLogLawsGenerator = defineGenerator({
  id: 'alg.log.laws.basic',
  skill: 'alg.log.laws',
  levels: LEVELS,
  generate(level, rng): LogLawsData {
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
export const LOG2_4_TIMES_8: LogLawsData = { form: 'one-law', law: 'product', c: 2, i: 2, j: 3 }
export const LOG25_PLUS_LOG4: LogLawsData = { form: 'combine', op: 'add', c: 10, u: 25, v: 4 }
export const LOG3_20: LogLawsData = { form: 'change', b: 3, a: 20 }
