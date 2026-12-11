/**
 * alg.log.laws (theory.md sections 3 and 7): five levels.
 * 1. One law with exact values: log₂(4 · 8), log₂(32/4), log₂(8⁵).
 * 2. Two logs to one value: log 25 + log 4 = 2, log₃ 54 − log₃ 2 = 3.
 * 3. Split or combine with x, as a missing number: log₂(8x³) = □ + 3 · log₂ x.
 * 4. Change of base with the calculator, rounded to 2 decimals: log₃ 20 ≈ 2.73.
 * 5. Which law is true (choice among the wrong laws of section 6).
 */
import { E, rat, type AnswerSpec, type Expr, type Rational, type Rng } from '@openmathesis/core'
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

const X = E.v('x')
const U = E.v('u')
const V = E.v('v')
const RR = E.v('r')

/** The arguments of a one-law item as written: 4 · 8, 32/4, 8⁵. */
function oneLawArg(d: OneLaw): Expr {
  const [u, v] = [E.num(d.c ** d.i), E.num(d.c ** d.j)]
  switch (d.law) {
    case 'product':
      return E.mul(u, v)
    case 'quotient':
      return E.frac(u, v)
    case 'power':
      return E.pow(u, d.j)
  }
}

const oneLawGiven = (d: OneLaw): Expr => E.log(d.c, oneLawArg(d))

/** a + b or a − b. */
const plusMinus = (op: 'add' | 'sub', a: Expr, b: Expr): Expr =>
  op === 'add' ? E.add(a, b) : E.sub(a, b)

function combineGiven(d: Combine): Expr {
  return plusMinus(d.op, E.log(d.c, E.num(d.u)), E.log(d.c, E.num(d.v)))
}

const xPow = (r: number): Expr => E.pow(X, r)

/** The argument c^k · x^r (8x³) or x^r / c^k; with `factor` the product written with a dot (□ · x³). */
function expandArg(d: Expand, factor?: Expr): Expr {
  if (d.op === 'div') return E.frac(xPow(d.r), d.c ** d.k)
  if (factor) return E.dotted(factor, xPow(d.r))
  return E.mul(E.num(d.c ** d.k), xPow(d.r))
}

/** k + r · log_c x or r · log_c x − k, with an optional box for the asked part. */
function expandSum(d: Expand, boxed: boolean): Expr {
  const k = boxed && d.ask === 'const' ? E.BOX : E.num(d.k)
  const r = boxed && d.ask === 'coef' ? E.BOX : E.num(d.r)
  const rLog = E.dotted(r, E.log(d.c, X))
  return d.op === 'mul' ? E.add(k, rLog) : E.sub(rLog, k)
}

/** The item as an equation with the box. */
function expandEquation(d: Expand, filled: boolean): Expr {
  if (d.ask === 'factor') {
    const f = filled ? E.num(d.c ** d.k) : E.BOX
    return E.chain('=', expandSum(d, false), E.log(d.c, expandArg(d, f)))
  }
  return E.chain('=', E.log(d.c, expandArg(d)), expandSum(d, !filled))
}

const changeGiven = (d: Change): Expr => E.log(d.b, E.num(d.a))
const dec = (hundred: number): Expr => E.num(rat(hundred, 100))
const ln = (arg: Expr): Expr => E.log(E.EULER, arg)

/** A statement with letters; `base` 10 writes log. */
function statement(s: 'true' | Wrong, truth: Law, base: number | string): Expr {
  const L = (arg: Expr) => E.log(typeof base === 'number' ? base : E.v(base), arg)
  const prod = E.dotted(U, V)
  const quot = E.frac(U, V)
  const pw = E.pow(U, RR)
  switch (s) {
    case 'true':
      return truth === 'product'
        ? E.chain('=', L(prod), E.add(L(U), L(V)))
        : truth === 'quotient'
          ? E.chain('=', L(quot), E.sub(L(U), L(V)))
          : E.chain('=', L(pw), E.dotted(RR, L(U)))
    case 'sum':
      return E.chain('=', L(E.add(U, V)), E.add(L(U), L(V)))
    case 'product':
      return E.chain('=', L(prod), E.dotted(L(U), L(V)))
    case 'quotient':
      return E.chain('=', L(quot), E.frac(L(U), L(V)))
    case 'power':
      return E.chain('=', L(pw), E.pow(L(U), RR))
  }
}

/** A worked check of a law with base 2: log₂(4 · 8) = log₂ 32 = 5 = 2 + 3, and its wrong twin. */
function checkWith(law: Law | 'sum'): { right: Expr; wrong: Expr } {
  const l2 = (arg: Expr) => E.log(2, arg)
  switch (law) {
    case 'product':
      return {
        right: E.chain(
          '=',
          l2(E.mul(E.num(4), E.num(8))),
          l2(E.num(32)),
          E.num(5),
          E.add(E.num(2), E.num(3)),
        ),
        wrong: E.chain(
          '=',
          E.dotted(l2(E.num(4)), l2(E.num(8))),
          E.mul(E.num(2), E.num(3)),
          E.num(6),
        ),
      }
    case 'quotient':
      return {
        right: E.chain('=', l2(E.frac(32, 4)), l2(E.num(8)), E.num(3), E.sub(E.num(5), E.num(2))),
        wrong: E.chain('=', E.frac(l2(E.num(32)), l2(E.num(4))), E.frac(5, 2)),
      }
    case 'power':
      return {
        right: E.chain(
          '=',
          l2(E.pow(E.num(8), 2)),
          l2(E.num(64)),
          E.num(6),
          E.mul(E.num(2), E.num(3)),
        ),
        wrong: E.chain('=', E.pow(l2(E.num(8)), 2), E.pow(E.num(3), 2), E.num(9)),
      }
    case 'sum': {
      const l10 = (arg: Expr) => E.log(10, arg)
      return {
        right: E.rel(
          l10(E.add(E.num(100), E.num(1000))),
          '=',
          l10(E.num(1100)),
          '≈',
          E.num(rat(304, 100)),
        ),
        wrong: E.chain(
          '=',
          E.add(l10(E.num(100)), l10(E.num(1000))),
          E.add(E.num(2), E.num(3)),
          E.num(5),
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
        ...t.say('alg.log.laws.prompt.value', { expr: oneLawGiven(d) }),
        input: { kind: 'number', keypad: 'digits' },
      }
    case 'combine':
      return {
        ...t.say('alg.log.laws.prompt.value', { expr: combineGiven(d) }),
        input: { kind: 'number', keypad: 'digits' },
      }
    case 'expand':
      return {
        ...t.say('alg.log.laws.prompt.box', { eq: expandEquation(d, false) }),
        input: { kind: 'number', keypad: 'digits' },
      }
    case 'change':
      return {
        ...t.say('alg.log.laws.prompt.change', { expr: changeGiven(d) }),
        input: { kind: 'number', keypad: 'decimal' },
      }
    case 'which': {
      const list = statementsOf(d).map((s) => t.math(statement(s, d.truth, d.base)))
      return {
        ...t.say('alg.log.laws.prompt.which'),
        input: { kind: 'choice', options: list.map((_, i) => list[(i + d.rot) % 4]!) },
      }
    }
  }
}

const result = (t: Toolkit, e: Expr): Step => t.say('common.result', { result: e })

/** The general law with letters for base c (10: log). */
const lawOf = (law: Law, c: number | string): Expr => statement('true', law, c)

function explainOneLaw(d: OneLaw, t: Toolkit): Step[] {
  const given = oneLawGiven(d)
  const [u, v] = [E.num(d.c ** d.i), E.num(d.c ** d.j)]
  const value = oneLawValue(d)
  const L = (arg: Expr) => E.log(d.c, arg)
  const steps: Step[] = []
  if (d.law === 'power') {
    steps.push(
      t.say('alg.log.laws.step.law-power', {
        eq: E.chain('=', given, E.dotted(E.num(d.j), L(u))),
      }),
    )
    steps.push(
      t.say('alg.log.laws.step.known', {
        eq: E.chain('=', L(u), E.num(d.i)),
        why: E.chain('=', E.pow(E.num(d.c), d.i), u),
      }),
    )
    steps.push(
      t.say('alg.log.laws.step.then', {
        eq: E.chain('=', E.mul(E.num(d.j), E.num(d.i)), E.num(value)),
      }),
    )
  } else {
    const op = d.law === 'product' ? 'add' : 'sub'
    steps.push(
      t.say(
        d.law === 'product' ? 'alg.log.laws.step.law-product' : 'alg.log.laws.step.law-quotient',
        { eq: E.chain('=', given, plusMinus(op, L(u), L(v))) },
      ),
    )
    steps.push(
      t.say('alg.log.laws.step.both', {
        eq1: E.chain('=', L(u), E.num(d.i)),
        eq2: E.chain('=', L(v), E.num(d.j)),
      }),
    )
    steps.push(
      t.say('alg.log.laws.step.then', {
        eq: E.chain('=', plusMinus(op, E.num(d.i), E.num(d.j)), E.num(value)),
      }),
    )
  }
  steps.push(result(t, E.chain('=', given, E.num(value))))
  return steps
}

function explainCombine(d: Combine, t: Toolkit): Step[] {
  const k = exponentOf(d.c, combined(d)) ?? 0
  const given = combineGiven(d)
  const inner = d.op === 'add' ? E.mul(E.num(d.u), E.num(d.v)) : E.frac(d.u, d.v)
  const p = d.c ** k
  return [
    t.say(d.op === 'add' ? 'alg.log.laws.step.back-product' : 'alg.log.laws.step.back-quotient', {
      eq: E.chain('=', given, E.log(d.c, inner), E.log(d.c, E.num(p))),
    }),
    t.say('alg.log.laws.step.known', {
      eq: E.chain('=', E.log(d.c, E.num(p)), E.num(k)),
      why: E.chain('=', E.pow(E.num(d.c), k), E.num(p)),
    }),
    result(t, E.chain('=', given, E.num(k))),
  ]
}

function explainExpand(d: Expand, t: Toolkit): Step[] {
  const L = (arg: Expr) => E.log(d.c, arg)
  const ck = E.num(d.c ** d.k)
  const known = t.say('alg.log.laws.step.known', {
    eq: E.chain('=', L(ck), E.num(d.k)),
    why: E.chain('=', E.pow(E.num(d.c), d.k), ck),
  })
  const powerLaw = t.say('alg.log.laws.step.law-power', {
    eq: E.chain('=', L(xPow(d.r)), E.dotted(E.num(d.r), L(X))),
  })
  const steps: Step[] = []
  if (d.ask === 'factor') {
    steps.push(known)
    steps.push(powerLaw)
    steps.push(
      t.say('alg.log.laws.step.back-product', {
        eq: E.chain('=', E.add(L(ck), L(xPow(d.r))), L(expandArg(d, ck))),
      }),
    )
  } else {
    const sum = d.op === 'mul' ? E.add(L(ck), L(xPow(d.r))) : E.sub(L(xPow(d.r)), L(ck))
    steps.push(
      t.say(d.op === 'mul' ? 'alg.log.laws.step.law-product' : 'alg.log.laws.step.law-quotient', {
        eq: E.chain('=', L(expandArg(d)), sum),
      }),
    )
    steps.push(known)
    steps.push(powerLaw)
  }
  steps.push(result(t, expandEquation(d, true)))
  return steps
}

function explainChange(d: Change, t: Toolkit): Step[] {
  const lnA = Math.round(Math.log(d.a) * 10000)
  const lnB = Math.round(Math.log(d.b) * 10000)
  const v = changeValue(d)
  const frac = E.frac(ln(E.num(d.a)), ln(E.num(d.b)))
  const back = Math.round(d.b ** (v / 100) * 10)
  return [
    t.say('alg.log.laws.step.change-rule', { eq: E.chain('=', changeGiven(d), frac) }),
    t.say('alg.log.laws.step.calculate', {
      eq: E.chain('≈', frac, E.frac(E.num(rat(lnA, 10000)), E.num(rat(lnB, 10000))), dec(v)),
    }),
    t.say('alg.log.laws.step.check', {
      eq: E.rel(E.pow(E.num(d.b), dec(v)), '≈', E.num(rat(back, 10))),
      a: d.a,
    }),
    result(t, E.rel(changeGiven(d), '≈', dec(v))),
  ]
}

function explainWhich(d: Which, t: Toolkit): Step[] {
  const check = checkWith(d.truth)
  return [
    t.say('alg.log.laws.step.which-true', {
      law: d.truth,
      eq: statement('true', d.truth, d.base),
    }),
    t.say('alg.log.laws.step.which-check', { right: check.right, wrong: check.wrong }),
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
        t.say('alg.log.laws.hint.law', { law: d.law, eq: lawOf(d.law, d.c) }),
      ]
    case 'combine': {
      const law = d.op === 'add' ? 'product' : 'quotient'
      return [
        t.say('alg.log.laws.hint.combine', { law, eq: lawOf(law, d.c) }),
        t.say('alg.log.laws.hint.powers', { c: d.c }),
      ]
    }
    case 'expand': {
      const k = E.v('k')
      return [
        t.say('alg.log.laws.hint.split'),
        t.say('alg.log.laws.hint.known', {
          eq: E.chain('=', E.log(d.c, E.pow(E.num(d.c), k)), k),
        }),
      ]
    }
    case 'change': {
      const [a, b] = [E.v('a'), E.v('b')]
      return [
        t.say('alg.log.laws.hint.change', {
          eq: E.chain('=', E.log(b, a), E.frac(ln(a), ln(b))),
        }),
        t.say('alg.log.laws.hint.round'),
      ]
    }
    case 'which':
      return [t.say('alg.log.laws.hint.test'), t.say('alg.log.laws.hint.no-sum')]
  }
}

function feedbackOne(t: Toolkit, d: OneLaw): Said {
  const L = (arg: Expr) => E.log(d.c, arg)
  const [u, v] = [E.num(d.c ** d.i), E.num(d.c ** d.j)]
  const value = E.num(oneLawValue(d))
  switch (d.law) {
    case 'product':
      return t.say('alg.log.laws.feedback.product-multiplied', {
        eq: E.chain('=', oneLawGiven(d), E.add(L(u), L(v)), E.add(E.num(d.i), E.num(d.j)), value),
      })
    case 'quotient':
      return t.say('alg.log.laws.feedback.quotient-divided', {
        eq: E.chain('=', oneLawGiven(d), E.sub(L(u), L(v)), E.sub(E.num(d.i), E.num(d.j)), value),
      })
    case 'power':
      return t.say('alg.log.laws.feedback.power-outside', {
        eq: E.chain(
          '=',
          oneLawGiven(d),
          E.dotted(E.num(d.j), L(u)),
          E.mul(E.num(d.j), E.num(d.i)),
          value,
        ),
      })
  }
}

function feedback(tag: string, d: LogLawsData, t: Toolkit): Said | undefined {
  if (tag === TAG.change) {
    if (d.form !== 'change') return undefined
    const w = changeInverted(d)
    return t.say('alg.log.laws.feedback.base-change-inverted', {
      eq: E.rel(
        E.pow(E.num(d.b), dec(w)),
        '≈',
        E.num(rat(Math.round(d.b ** (w / 100) * 100), 100)),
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
  const check = checkWith(law)
  const key = Object.entries(WRONG_TAG).find(([, v]) => v === tag)![0]
  return t.say(`alg.log.laws.feedback.which-${key}`, { right: check.right, wrong: check.wrong })
}

export const algLogLawsGenerator = defineGenerator({
  id: 'alg.log.laws.basic',
  skill: 'alg.log.laws',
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
export const LOG2_4_TIMES_8: LogLawsData = { form: 'one-law', law: 'product', c: 2, i: 2, j: 3 }
export const LOG25_PLUS_LOG4: LogLawsData = { form: 'combine', op: 'add', c: 10, u: 25, v: 4 }
export const LOG3_20: LogLawsData = { form: 'change', b: 3, a: 20 }
