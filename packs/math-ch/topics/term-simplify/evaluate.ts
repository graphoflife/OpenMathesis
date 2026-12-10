/**
 * Evaluating terms (theory.md, skill term.evaluate, year 7): put the number in
 * for the letter, with brackets around a negative number, then calculate in
 * the usual order. The four levels are the four stages of section 3; the top
 * level also compares two terms with a test value ("equivalent or not?"), the
 * check with a number of section 5.
 */
import {
  E,
  evaluate,
  mapChildren,
  R,
  rat,
  toRappen,
  type Expr,
  type Rational,
  type Rng,
} from '@openmathesis/core'
import {
  defineGenerator,
  type BugDef,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
  localized,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import { answerExpr, collectBugs, termExpr, type Summand } from './generators.ts'

// Data ---------------------------------------------------------------------------------

/** Contexts in which a term counts something (section 4: growing patterns, prices). */
export type EvalCtx = 'sticks' | 'tables' | 'tiles' | 'ride'

type Values = Readonly<Record<string, Rational>>

export type EvalData =
  /** Work out the value of a term for the given values. */
  | { readonly form: 'plain'; readonly term: Expr; readonly values: Values }
  /** The same in a context; k and c are the term's numbers (k·n + c). */
  | {
      readonly form: 'context'
      readonly ctx: EvalCtx
      readonly k: number
      readonly c: number
      readonly term: Expr
      readonly values: Values
    }
  /** Which of the options is equivalent to the term? Test with the values. */
  | {
      readonly form: 'compare'
      readonly items: readonly Summand[]
      readonly values: Values
      readonly options: readonly Expr[]
    }

export const EVALUATE_TAG = {
  digitJoined: 'term.evaluate.digit-joined',
  noBrackets: 'term.evaluate.no-brackets',
} as const

const termOf = (d: EvalData): Expr => (d.form === 'compare' ? termExpr(d.items) : d.term)
const valueOf = (d: EvalData): Rational => evaluate(termOf(d), d.values)
const lettersOf = (d: EvalData) => Object.keys(d.values).sort()

/** The term with the numbers put in; a negative number in brackets (section 5). */
export function put(e: Expr, values: Values): Expr {
  switch (e.t) {
    case 'var': {
      const v = values[e.name]
      if (!v) return e
      return v.n < 0 ? E.group(E.num(v)) : E.num(v)
    }
    case 'num':
    case 'mixed':
    case 'const':
      return e
    case 'neg':
    case 'group':
    case 'fn':
      return { ...e, arg: put(e.arg, values) }
    case 'add':
    case 'mul':
      return { ...e, args: e.args.map((a) => put(a, values)) }
    case 'div':
      return { ...e, num: put(e.num, values), den: put(e.den, values) }
    case 'pow':
      return { ...e, base: put(e.base, values), exp: put(e.exp, values) }
    default:
      return mapChildren(e, (child) => put(child, values))
  }
}

// Bugs (theory.md section 6) -------------------------------------------------------------

/** Exact value with one rule replaced: `override` returns a value for a node, or undefined. */
function valueWith(
  e: Expr,
  values: Values,
  override: (node: Expr) => Rational | undefined,
): Rational {
  const own = override(e)
  if (own) return own
  const v = (x: Expr) => valueWith(x, values, override)
  switch (e.t) {
    case 'num':
      return e.v
    case 'var':
      return values[e.name] ?? R.ZERO
    case 'mixed':
      return R.add(rat(e.whole), rat(e.n, e.d))
    case 'neg':
      return R.neg(v(e.arg))
    case 'group':
      return v(e.arg)
    case 'add':
      return e.args.reduce((s, a) => R.add(s, v(a)), R.ZERO)
    case 'mul':
      return e.args.reduce((p, a) => R.mul(p, v(a)), R.ONE)
    case 'div':
      return R.div(v(e.num), v(e.den))
    case 'pow':
      return R.pow(v(e.base), v(e.exp).n)
    default:
      // Terms of this topic have no functions, constants or notation.
      throw new RangeError('not a rational term')
  }
}

/** k·x with a natural number x: the digits written side by side (3x at x = 4 gives 34). */
function joinedProduct(
  node: Expr,
  values: Values,
): { k: number; x: string; v: number } | undefined {
  if (node.t !== 'mul' || node.args.length !== 2) return undefined
  const [k, x] = node.args
  if (k?.t !== 'num' || x?.t !== 'var' || k.v.d !== 1 || k.v.n < 2) return undefined
  const v = values[x.name]
  if (!v || v.d !== 1 || v.n < 1) return undefined
  return { k: k.v.n, x: x.name, v: v.n }
}

function digitJoined(e: Expr, values: Values): Rational | undefined {
  let used = false
  const value = valueWith(e, values, (node) => {
    const j = joinedProduct(node, values)
    if (!j) return undefined
    used = true
    return rat(Number(`${j.k}${j.v}`))
  })
  return used ? value : undefined
}

/** x² at a negative x taken as −3² = −9: the minus outside the power. */
function evenPowerOfNegative(
  node: Expr,
  values: Values,
): { x: string; v: number; p: number } | undefined {
  if (node.t !== 'pow' || node.base.t !== 'var' || node.exp.t !== 'num') return undefined
  const v = values[node.base.name]
  const p = node.exp.v.n
  if (!v || v.n >= 0 || p % 2 !== 0) return undefined
  return { x: node.base.name, v: R.toNumber(v), p }
}

function noBrackets(e: Expr, values: Values): Rational | undefined {
  let used = false
  const value = valueWith(e, values, (node) => {
    const found = evenPowerOfNegative(node, values)
    if (!found) return undefined
    used = true
    return rat(-(Math.abs(found.v) ** found.p))
  })
  return used ? value : undefined
}

/** The first node of a kind, depth first. */
function findNode<T>(e: Expr, test: (node: Expr) => T | undefined): T | undefined {
  const own = test(e)
  if (own !== undefined) return own
  switch (e.t) {
    case 'neg':
    case 'group':
      return findNode(e.arg, test)
    case 'add':
    case 'mul':
      for (const a of e.args) {
        const found = findNode(a, test)
        if (found !== undefined) return found
      }
      return undefined
    case 'div':
      return findNode(e.num, test) ?? findNode(e.den, test)
    case 'pow':
      return findNode(e.base, test) ?? findNode(e.exp, test)
    default:
      return undefined
  }
}

const sameValue = (a: Expr, b: Expr, values: Values) =>
  R.eq(evaluate(a, values), evaluate(b, values))

/** Index of the option that is the collected form of the term. */
function correctIndex(d: EvalData & { form: 'compare' }): number {
  const right = answerExpr({ items: d.items })
  return d.options.findIndex((o) => JSON.stringify(o) === JSON.stringify(right))
}

function evalBugs(d: EvalData): BugDef[] {
  if (d.form === 'compare') {
    const correct = correctIndex(d)
    return distinctBugs(
      { kind: 'choice', index: correct },
      collectBugs({ items: d.items }).map((bug) => {
        if (bug.answer.kind !== 'expression') return undefined
        const value = bug.answer.value
        const index = d.options.findIndex((o) => JSON.stringify(o) === JSON.stringify(value))
        return index >= 0 ? { tag: bug.tag, answer: { kind: 'choice', index } } : undefined
      }),
    )
  }
  const term = termOf(d)
  const joined = digitJoined(term, d.values)
  const minus = noBrackets(term, d.values)
  return distinctBugs(numberValue(valueOf(d)), [
    joined && { tag: EVALUATE_TAG.digitJoined, answer: numberValue(joined) },
    minus && { tag: EVALUATE_TAG.noBrackets, answer: numberValue(minus) },
  ])
}

// Levels and generation ------------------------------------------------------------------

type Stage = 1 | 2 | 3 | 4

interface EvalLevel extends LevelDef {
  readonly stage: Stage
}

const EVAL_LEVELS: readonly EvalLevel[] = [
  {
    b: -1.1,
    stage: 1,
    names: localized(
      'Einfache Terme, natürliche Zahlen',
      'Expressions simples, nombres naturels',
      'Espressioni semplici, numeri naturali',
      'Simple terms, whole numbers',
      'Terms simpels, dumbers natirals',
    ),
  },
  {
    b: -0.4,
    stage: 2,
    names: localized(
      'Klammern und Quadrate',
      'Parenthèses et carrés',
      'Parentesi e quadrati',
      'Brackets and squares',
      'Parantesas e quadrats',
    ),
  },
  {
    b: 0.4,
    stage: 3,
    names: localized(
      'Negative Zahlen und Dezimalzahlen',
      'Nombres négatifs et décimaux',
      'Numeri negativi e decimali',
      'Negative numbers and decimals',
      'Dumbers negativs e decimals',
    ),
  },
  {
    b: 1.1,
    stage: 4,
    names: localized(
      'Zwei Variablen, Terme vergleichen',
      'Deux variables, comparer des expressions',
      'Due variabili, confrontare espressioni',
      'Two variables, comparing terms',
      'Duas variablas, cumparar terms',
    ),
  },
]

const LETTERS = ['x', 'a', 'b', 'm', 'n', 'y'] as const
const PAIRS = [
  ['x', 'y'],
  ['a', 'b'],
  ['m', 'n'],
] as const

const kx = (k: number, x: Expr): Expr => (k === 1 ? x : E.mul(E.num(k), x))
const sq = (x: Expr): Expr => E.pow(x, 2)
const plus = (a: Expr, c: number): Expr => E.add(a, E.num(c))

function plain(term: Expr, values: Record<string, number | Rational>): EvalData {
  const out: Record<string, Rational> = {}
  for (const [k, v] of Object.entries(values)) out[k] = typeof v === 'number' ? R.fromNumber(v) : v
  return { form: 'plain', term, values: out }
}

const CONTEXTS: Record<EvalCtx, (rng: Rng) => { k: number; c: number }> = {
  sticks: () => ({ k: 3, c: 1 }),
  tables: () => ({ k: 2, c: 2 }),
  tiles: () => ({ k: 4, c: 4 }),
  ride: (rng) => ({ k: rng.int(2, 5), c: rng.int(4, 8) }),
}

function context(rng: Rng): EvalData {
  const ctx = rng.pick(['sticks', 'tables', 'tiles', 'ride'] as const)
  const { k, c } = CONTEXTS[ctx](rng)
  const n = E.v('n')
  const term = ctx === 'ride' ? E.add(E.num(c), kx(k, n)) : plus(kx(k, n), c)
  return { form: 'context', ctx, k, c, term, values: { n: rat(rng.int(4, 12)) } }
}

function stage1(rng: Rng): EvalData {
  if (rng.chance(0.3)) return context(rng)
  const letter = rng.pick(LETTERS)
  const x = E.v(letter)
  const v = rng.int(2, 10)
  const k = rng.int(2, 9)
  switch (rng.pick(['kx+c', 'kx-c', 'c+kx', 'c-kx'] as const)) {
    case 'kx+c':
      return plain(plus(kx(k, x), rng.int(1, 20)), { [letter]: v })
    case 'kx-c':
      return plain(plus(kx(k, x), -rng.int(1, Math.min(20, k * v - 1))), { [letter]: v })
    case 'c+kx':
      return plain(E.add(E.num(rng.int(1, 20)), kx(k, x)), { [letter]: v })
    case 'c-kx':
      return plain(E.add(E.num(k * v + rng.int(1, 20)), E.neg(kx(k, x))), { [letter]: v })
  }
}

function stage2(rng: Rng): EvalData {
  if (rng.chance(0.2)) return context(rng)
  const letter = rng.pick(LETTERS)
  const x = E.v(letter)
  const v = rng.int(2, 10)
  const k = rng.int(2, 6)
  const values = { [letter]: v }
  switch (
    rng.pick(['k(x+c)', 'k(x-c)', 'x2+c', 'x2-c', 'kx2', 'x2+kx', 'x2-x', '(x+c)2'] as const)
  ) {
    case 'k(x+c)':
      return plain(E.mul(E.num(k), E.group(plus(x, rng.int(1, 9)))), values)
    case 'k(x-c)':
      return plain(E.mul(E.num(k), E.group(plus(x, -rng.int(1, v - 1)))), values)
    case 'x2+c':
      return plain(plus(sq(x), rng.int(1, 20)), values)
    case 'x2-c':
      return plain(plus(sq(x), -rng.int(1, v * v - 1)), values)
    case 'kx2': {
      const w = rng.int(2, 6)
      return plain(kx(k, sq(x)), { [letter]: w })
    }
    case 'x2+kx':
      return plain(E.add(sq(x), kx(k, x)), values)
    case 'x2-x':
      return plain(E.add(sq(x), E.neg(x)), values)
    case '(x+c)2': {
      const w = rng.int(2, 6)
      return plain(E.pow(E.group(plus(x, rng.int(1, 6))), 2), { [letter]: w })
    }
  }
}

const DECIMALS = [rat(1, 2), rat(3, 2), rat(5, 2), rat(7, 2), rat(1, 5), rat(2, 5), rat(1, 10)]
const HALVES = [rat(1, 2), rat(3, 2), rat(5, 2)]

function stage3(rng: Rng): EvalData {
  const letter = rng.pick(LETTERS)
  const x = E.v(letter)
  const k = rng.int(2, 9)
  if (rng.chance(0.4)) {
    // Halves and simple decimals; the value stays positive (decimal keypad).
    switch (rng.pick(['kx+c', 'x2+c', 'k(x+c)'] as const)) {
      case 'kx+c':
        return plain(plus(kx(k, x), rng.int(1, 10)), { [letter]: rng.pick(DECIMALS) })
      case 'x2+c':
        return plain(plus(sq(x), rng.int(1, 10)), { [letter]: rng.pick(HALVES) })
      case 'k(x+c)':
        return plain(E.mul(E.num(rng.int(2, 6)), E.group(plus(x, rng.int(1, 9)))), {
          [letter]: rng.pick(HALVES),
        })
    }
  }
  const v = -rng.int(1, 5)
  const values = { [letter]: v }
  switch (rng.pick(['kx+c', 'x2-x', 'x2+kx', 'kx2+c', '-x+c', 'k(x+c)'] as const)) {
    case 'kx+c':
      return plain(plus(kx(k, x), (rng.chance(0.5) ? -1 : 1) * rng.int(1, 10)), values)
    case 'x2-x':
      return plain(E.add(sq(x), E.neg(x)), values)
    case 'x2+kx':
      return plain(E.add(sq(x), kx(rng.int(2, 5), x)), values)
    case 'kx2+c':
      return plain(plus(kx(rng.int(2, 4), sq(x)), -rng.int(1, 10)), values)
    case '-x+c':
      return plain(E.add(E.neg(x), E.num(rng.int(1, 10))), values)
    case 'k(x+c)':
      return plain(
        E.mul(E.num(rng.int(2, 6)), E.group(plus(x, (rng.chance(0.5) ? -1 : 1) * rng.int(1, 9)))),
        values,
      )
  }
}

const plainSummand = (c: number, v: string): Summand => ({
  s: c < 0 ? -1 : 1,
  f: [{ c: Math.abs(c), v }],
})

/** A term with an invisible 1, so it has at least two of the collect bugs (section 6). */
function compareItems(rng: Rng): Summand[] {
  const variant = rng.pick(['number', 'two', 'minus'] as const)
  if (variant === 'number') {
    const v = rng.pick(['x', 'a', 'y'] as const)
    return rng
      .shuffle([plainSummand(rng.int(2, 6), v), plainSummand(rng.int(1, 9), '')])
      .concat(
        rng.shuffle([plainSummand(1, v), plainSummand(rng.int(2, 5), v)]).slice(0, rng.int(1, 2)),
      )
  }
  if (variant === 'two') {
    const [p, q] = rng.pick(PAIRS)
    return [
      plainSummand(rng.int(2, 6), p),
      plainSummand(rng.int(2, 6), q),
      plainSummand(1, p),
      ...(rng.chance(0.5) ? [plainSummand(rng.int(1, 9), '')] : []),
    ]
  }
  const v = rng.pick(['a', 'b', 'm', 'y'] as const)
  const big = rng.int(5, 9)
  return [plainSummand(big, v), plainSummand(-rng.int(2, big - 2), v), plainSummand(1, v)]
}

/** Test values: not 0, 1 or 2 (section 5). */
const TEST = [3, 5] as const

function compare(rng: Rng): EvalData | undefined {
  const items = compareItems(rng)
  const letters = [...new Set(items.flatMap((sm) => sm.f.map((f) => f.v)))].filter((v) => v).sort()
  const values: Record<string, Rational> = {}
  letters.forEach((l, i) => {
    values[l] = rat(TEST[i] ?? 3)
  })
  const right = answerExpr({ items })
  const wrong = collectBugs({ items })
    .map((b) => (b.answer.kind === 'expression' ? b.answer.value : undefined))
    .filter((e): e is Expr => e !== undefined)
    .slice(0, 3)
  if (wrong.length < 2) return undefined
  const options = rng.shuffle([right, ...wrong])
  return { form: 'compare', items, values, options }
}

function stage4(rng: Rng): EvalData | undefined {
  if (rng.chance(0.3)) return compare(rng)
  const [p, q] = rng.pick(PAIRS)
  const a = E.v(p)
  const b = E.v(q)
  const value = () => (rng.chance(0.5) ? -1 : 1) * rng.int(1, 5)
  const values = { [p]: value(), [q]: value() }
  const k = rng.int(2, 9)
  const l = rng.int(2, 9)
  switch (rng.pick(['kp+lq', 'kp-lq+c', 'kpq', 'pq-kp', 'p2+q', 'p2-kq'] as const)) {
    case 'kp+lq':
      return plain(E.add(kx(k, a), kx(l, b)), values)
    case 'kp-lq+c':
      return plain(E.add(kx(k, a), E.neg(kx(l, b)), E.num(rng.int(1, 12))), values)
    case 'kpq':
      return plain(E.mul(E.num(rng.int(2, 5)), a, b), values)
    case 'pq-kp':
      return plain(E.add(E.mul(a, b), E.neg(kx(rng.int(2, 5), a))), values)
    case 'p2+q':
      return plain(E.add(sq(a), kx(rng.int(1, 4), b)), values)
    case 'p2-kq':
      return plain(E.add(sq(a), E.neg(kx(rng.int(2, 5), b))), values)
  }
}

const STAGES: Record<Stage, (rng: Rng) => EvalData | undefined> = {
  1: stage1,
  2: stage2,
  3: stage3,
  4: stage4,
}

const FALLBACK: Record<Stage, EvalData> = {
  1: plain(plus(kx(3, E.v('x')), 2), { x: 4 }),
  2: plain(E.mul(E.num(2), E.group(plus(E.v('x'), 3))), { x: 4 }),
  3: plain(E.add(sq(E.v('x')), E.neg(E.v('x'))), { x: -3 }),
  4: plain(E.add(kx(2, E.v('a')), kx(3, E.v('b'))), { a: 4, b: -1 }),
}

const isWhole = (v: Rational) => v.d === 1

function evalFits(d: EvalData, level: EvalLevel): string[] {
  const problems: string[] = []
  const values = Object.values(d.values)
  const value = valueOf(d)
  if (R.decimalPlaces(value) === undefined) problems.push('a terminating value')
  if (Math.abs(R.toNumber(value)) > 400) problems.push('value up to 400')
  const negative = values.some((v) => v.n < 0)
  const decimal = values.some((v) => !isWhole(v))
  if (negative && !isWhole(value)) problems.push('a negative value gives a whole result')
  if (decimal && value.n < 0) problems.push('a decimal value gives a positive result')
  if (d.form === 'compare') {
    const correct = correctIndex(d)
    if (correct < 0) problems.push('the collected form is an option')
    if (d.options.length < 3 || d.options.length > 4) problems.push('3–4 options')
    const term = termOf(d)
    d.options.forEach((o, i) => {
      if (i !== correct && sameValue(o, term, d.values))
        problems.push('the test tells the options apart')
    })
    if (level.stage !== 4) problems.push('compare only at the top level')
    return problems
  }
  switch (level.stage) {
    case 1:
    case 2:
      if (negative || decimal) problems.push('natural numbers')
      if (value.n < 0) problems.push('a natural value')
      if (values.length !== 1) problems.push('one variable')
      break
    case 3:
      if (!negative && !decimal) problems.push('a negative number or a decimal')
      if (values.length !== 1) problems.push('one variable')
      break
    case 4:
      if (values.length !== 2) problems.push('two variables')
      if (values.some((v) => v.n === 0)) problems.push('no zero')
      break
  }
  return problems
}

function generateEval(level: EvalLevel, rng: Rng): EvalData {
  for (let attempt = 0; attempt < 200; attempt++) {
    const d = STAGES[level.stage](rng)
    if (d && evalFits(d, level).length === 0) return d
  }
  return FALLBACK[level.stage]
}

// Explanation ----------------------------------------------------------------------------

/** The values as a phrase: "x = 4" or "a = 4 und b = −1". */
function valuesSaid(d: EvalData, t: Toolkit): Said {
  const eqs = lettersOf(d).map((l) => E.eq(E.v(l), E.num(d.values[l]!)))
  return eqs.length === 1
    ? { text: t.math(eqs[0]!), spoken: t.speak(eqs[0]!) }
    : t.say('term.evaluate.values-two', { a: eqs[0]!, b: eqs[1]! })
}

/** One calculation step: products, powers and brackets worked out, sums still open. */
function partial(e: Expr): Expr | undefined {
  const num = (x: Expr) => E.num(evaluate(x))
  if (e.t === 'add') {
    if (e.args.every((a) => a.t === 'num')) return undefined
    return E.add(...e.args.map(num))
  }
  if (e.t === 'mul' && e.args.some((a) => a.t === 'group' && a.arg.t !== 'num')) {
    return E.mul(
      ...e.args.map((a) => {
        if (a.t !== 'group' || a.arg.t === 'num') return a
        const v = evaluate(a)
        return v.n < 0 ? E.group(E.num(v)) : E.num(v)
      }),
    )
  }
  if (e.t === 'pow' && e.base.t === 'group' && e.base.arg.t !== 'num') {
    const v = evaluate(e.base)
    return E.pow(v.n < 0 ? E.group(E.num(v)) : E.num(v), e.exp)
  }
  return undefined
}

function calcStep(d: EvalData, t: Toolkit): Step {
  const written = put(termOf(d), d.values)
  const chain = [written]
  const middle = partial(written)
  if (middle) chain.push(middle)
  chain.push(E.num(valueOf(d)))
  const negative = Object.values(d.values).some((v) => v.n < 0)
  return {
    ...t.say('term.evaluate.step.calc'),
    math: chain.map((e) => t.latex(e)).join(' = '),
    ...(negative ? { uses: 'int.muldiv' } : {}),
  }
}

function explainEval(d: EvalData, t: Toolkit): Step[] {
  if (d.form === 'compare') return explainCompare(d, t)
  const negative = Object.values(d.values).some((v) => v.n < 0)
  const steps: Step[] = [
    t.say(negative ? 'term.evaluate.step.substitute-negative' : 'term.evaluate.step.substitute', {
      values: valuesSaid(d, t),
      expr: put(termOf(d), d.values),
    }),
    calcStep(d, t),
  ]
  const value = valueOf(d)
  if (d.form === 'context') {
    steps.push(
      t.say(`term.evaluate.step.ctx.${d.ctx}`, {
        count: R.toNumber(d.values['n']!),
        value: d.ctx === 'ride' ? t.money(toRappen(value)) : value,
      }),
    )
  } else {
    steps.push(t.say('term.evaluate.step.value', { values: valuesSaid(d, t), value }))
  }
  return steps
}

function explainCompare(d: EvalData & { form: 'compare' }, t: Toolkit): Step[] {
  const term = termOf(d)
  const value = E.num(valueOf(d))
  const correct = correctIndex(d)
  const steps: Step[] = [
    t.say('term.evaluate.step.compare-term', {
      values: valuesSaid(d, t),
      eq: E.eq(put(term, d.values), value),
    }),
  ]
  for (const option of d.options) {
    const written = put(option, d.values)
    const result = E.num(evaluate(option, d.values))
    steps.push(
      t.say('term.evaluate.step.compare-option', {
        option,
        eq: written.t === 'num' ? result : E.eq(written, result),
        same: sameValue(option, term, d.values) ? 'yes' : 'no',
      }),
    )
  }
  steps.push({
    ...t.say('term.evaluate.step.compare-proof', { eq: E.eq(term, d.options[correct]!) }),
    sub: { skill: 'term.collect', generator: 'term.collect.basic', data: { items: d.items } },
  })
  return steps
}

function hintsEval(d: EvalData, t: Toolkit): Said[] {
  if (d.form === 'compare') {
    return [
      t.say('term.evaluate.hint.compare', { values: valuesSaid(d, t) }),
      t.say('term.evaluate.hint.compare-value', {
        values: valuesSaid(d, t),
        value: valueOf(d),
      }),
    ]
  }
  const negative = Object.values(d.values).some((v) => v.n < 0)
  return [
    t.say(negative ? 'term.evaluate.hint.brackets' : 'term.evaluate.hint.substitute'),
    t.say('term.evaluate.hint.written', { expr: put(termOf(d), d.values) }),
  ]
}

function feedbackEval(tag: string, d: EvalData, t: Toolkit): Said | undefined {
  if (d.form === 'compare') {
    const bug = evalBugs(d).find((b) => b.tag === tag)
    if (!bug || bug.answer.kind !== 'choice') return undefined
    const option = d.options[bug.answer.index]!
    return t.say('term.evaluate.feedback.compare', {
      values: valuesSaid(d, t),
      term: termOf(d),
      a: valueOf(d),
      option,
      b: evaluate(option, d.values),
    })
  }
  const term = termOf(d)
  switch (tag) {
    case EVALUATE_TAG.digitJoined: {
      const j = findNode(term, (node) => joinedProduct(node, d.values))
      if (!j) return undefined
      return t.say('term.evaluate.feedback.digit-joined', {
        term: E.mul(E.num(j.k), E.v(j.x)),
        eq: E.eq(E.mul(E.num(j.k), E.num(j.v)), E.num(j.k * j.v)),
        wrong: Number(`${j.k}${j.v}`),
      })
    }
    case EVALUATE_TAG.noBrackets: {
      const found = findNode(term, (node) => evenPowerOfNegative(node, d.values))
      if (!found) return undefined
      const power = Math.abs(found.v) ** found.p
      return t.say('term.evaluate.feedback.no-brackets', {
        right: E.eq(E.pow(E.group(E.num(found.v)), found.p), E.num(power)),
        wrong: E.eq(E.neg(E.pow(E.num(Math.abs(found.v)), found.p)), E.num(-power)),
      })
    }
    default:
      return undefined
  }
}

function keypadOf(d: EvalData): 'digits' | 'decimal' | 'signed' {
  const values = Object.values(d.values)
  if (values.some((v) => v.d !== 1)) return 'decimal'
  if (values.some((v) => v.n < 0)) return 'signed'
  return 'digits'
}

function renderEval(d: EvalData, t: Toolkit) {
  if (d.form === 'compare') {
    return {
      ...t.say('term.evaluate.prompt.compare', { term: termOf(d), values: valuesSaid(d, t) }),
      input: { kind: 'choice' as const, options: d.options.map((o) => t.math(o)) },
    }
  }
  const input = { kind: 'number' as const, keypad: keypadOf(d) }
  if (d.form === 'context') {
    return {
      ...t.say(`term.evaluate.prompt.ctx.${d.ctx}`, {
        n: E.v('n'),
        term: d.term,
        count: R.toNumber(d.values['n']!),
        k: d.ctx === 'ride' ? t.money(toRappen(d.k)) : d.k,
        c: d.ctx === 'ride' ? t.money(toRappen(d.c)) : d.c,
      }),
      input,
    }
  }
  return {
    ...t.say('term.evaluate.prompt', { term: d.term, values: valuesSaid(d, t) }),
    input,
  }
}

export const evaluateGenerator = defineGenerator({
  id: 'term.evaluate.basic',
  skill: 'term.evaluate',
  levels: EVAL_LEVELS,
  generate: (level, rng): EvalData => generateEval(level, rng),
  check: (d, level) => evalFits(d, level),
  answer: (d) =>
    d.form === 'compare'
      ? { kind: 'choice', count: d.options.length, correct: correctIndex(d) }
      : { kind: 'number', value: valueOf(d) },
  bugs: evalBugs,
  render: renderEval,
  explain: explainEval,
  hints: hintsEval,
  feedback: feedbackEval,
})
