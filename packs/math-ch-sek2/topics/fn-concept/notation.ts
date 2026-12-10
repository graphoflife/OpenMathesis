/**
 * fn.notation.basic (theory.md section 4): function values f(a).
 *
 * L1 f(a) for f(x) = mx + q; L2 f(a) for a quadratic rule, mostly with a negative input; L3 f(p) + f(n)
 * for a quadratic rule, or f(a) for 12/(x + 1)-type and √(x + 5)-type rules with a whole value;
 * L4 f(a + c), f(kx) or f(−x) as a term; L5 solve f(x) = c (linear: the solution; x² + c: the larger
 * of the two solutions, since there is no input for two numbers).
 */
import {
  E,
  R,
  rat,
  UP,
  type Expr,
  type Rational,
  type Rng,
  type AnswerSpec,
} from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  localized,
  numberValue,
  type BugDef,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import {
  input,
  poly,
  ruleEq,
  termOf,
  valueAt,
  valueNum,
  x,
  type Poly,
  type Rule,
} from './shared.ts'

type Form = 'value' | 'sum' | 'term' | 'solve'

export interface FnNotationData {
  readonly form: Form
  readonly rule: Rule
  /** value: the input; sum: the positive input; term: p in f(p·v + r); solve: the target c. */
  readonly a: number
  /** sum: the negative input; term: r in f(p·v + r); otherwise 0. */
  readonly b: number
  /** term: the letter of the input. */
  readonly v?: 'a' | 'x'
}

interface NotationLevel extends LevelDef {
  readonly stage: 1 | 2 | 3 | 4 | 5
}

const LEVELS: readonly NotationLevel[] = [
  {
    b: -1.2,
    stage: 1,
    names: localized(
      'Lineare Funktionen',
      'Fonctions affines',
      'Funzioni lineari',
      'Linear functions',
      'Funcziuns linearas',
    ),
  },
  {
    b: -0.6,
    stage: 2,
    names: localized(
      'Quadratische Funktionen',
      'Fonctions du second degré',
      'Funzioni quadratiche',
      'Quadratic functions',
      'Funcziuns quadraticas',
    ),
  },
  {
    b: 0.1,
    stage: 3,
    names: localized(
      'Summen, Brüche, Wurzeln',
      'Sommes, fractions, racines',
      'Somme, frazioni, radici',
      'Sums, fractions, roots',
      'Summas, fracziuns, ragischs',
    ),
  },
  {
    b: 0.7,
    stage: 4,
    names: localized(
      'Ein Term als Eingabe',
      'Une expression comme entrée',
      'Un’espressione come argomento',
      'A term as input',
      'In term sco entrada',
    ),
  },
  {
    b: 1.3,
    stage: 5,
    names: localized(
      'Gleichungen f(x) = c',
      'Équations f(x) = c',
      'Equazioni f(x) = c',
      'Equations f(x) = c',
      'Equaziuns f(x) = c',
    ),
  },
]

const TAG = {
  negSquare: 'fn.notation.neg-square',
  shift: 'fn.notation.shift-outside',
  scale: 'fn.notation.scale-outside',
} as const

const nonZero = (rng: Rng, lo: number, hi: number) => {
  const v = rng.int(lo, hi - 1)
  return v >= 0 ? v + 1 : v
}

function candidate(stage: NotationLevel['stage'], rng: Rng): FnNotationData {
  switch (stage) {
    case 1:
      return {
        form: 'value',
        rule: poly(rng.int(-9, 9), nonZero(rng, -9, 9)),
        a: rng.int(-10, 10),
        b: 0,
      }
    case 2:
      return {
        form: 'value',
        rule: poly(rng.int(-5, 5), rng.int(-5, 5), nonZero(rng, -5, 5)),
        a: rng.chance(0.75) ? -rng.int(1, 6) : rng.int(1, 6),
        b: 0,
      }
    case 3: {
      const kind = rng.pick(['sum', 'frac', 'root'] as const)
      if (kind === 'sum') {
        return {
          form: 'sum',
          rule: poly(rng.int(-5, 5), rng.int(-5, 5), nonZero(rng, -3, 3)),
          a: rng.int(1, 4),
          b: -rng.int(1, 4),
        }
      }
      if (kind === 'frac') {
        const k = rng.pick([6, 12, 18, 24])
        const divisors = [1, 2, 3, 4, 6, 8, 12].filter((d) => k % d === 0)
        const den = (rng.chance(0.5) ? -1 : 1) * rng.pick(divisors)
        const s = nonZero(rng, -6, 6)
        return { form: 'value', rule: { t: 'frac', k, m: 1, n: -s }, a: den - s, b: 0 }
      }
      const s = nonZero(rng, -6, 9)
      const r = rng.int(1, 6)
      const k = rng.chance(0.4) ? nonZero(rng, -5, 5) : 0
      return { form: 'value', rule: { t: 'root', p: 1, s, k }, a: r * r - s, b: 0 }
    }
    case 4: {
      const rule = poly(rng.int(-5, 5), rng.int(-5, 5), rng.pick([1, 1, -1, 2]))
      const kind = rng.pick(['shift', 'shift', 'scale', 'neg'] as const)
      if (kind === 'shift') return { form: 'term', rule, a: 1, b: nonZero(rng, -4, 4), v: 'a' }
      if (kind === 'scale') return { form: 'term', rule, a: rng.int(2, 4), b: 0, v: 'x' }
      return { form: 'term', rule, a: -1, b: 0, v: 'x' }
    }
    case 5: {
      if (rng.chance(0.55)) {
        const m = nonZero(rng, -9, 9)
        const q = rng.int(-12, 12)
        const x0 = rng.int(-10, 10)
        return { form: 'solve', rule: poly(q, m), a: m * x0 + q, b: 0 }
      }
      const c0 = nonZero(rng, -9, 9)
      const r = rng.int(1, 9)
      return { form: 'solve', rule: poly(c0, 0, 1), a: r * r + c0, b: 0 }
    }
  }
}

const coeffs = (rule: Rule): Poly => (rule.t === 'poly' ? rule.c : [0, 0, 0])
const isLinear = (rule: Rule) => rule.t === 'poly' && rule.c[2] === 0
const isQuadratic = (rule: Rule) => rule.t === 'poly' && rule.c[2] !== 0

/** The term's input p·v + r. */
const argOf = (d: FnNotationData) => {
  const v = E.v(d.v ?? 'x')
  const pv = E.term(d.a, v) ?? E.num(0)
  return d.b === 0 ? pv : E.add(pv, E.num(d.b))
}

/** c2·v² + c1·v + c0 in the item's letter v. */
const termIn = (d: FnNotationData, c: Poly): Expr =>
  UP.toExpr(UP.of(...c), { variable: d.v ?? 'x' })

/** f(p·v + r) collected: c2(pv + r)² + c1(pv + r) + c0. */
function expanded(d: FnNotationData): Poly {
  const [c0, c1, c2] = coeffs(d.rule)
  const p = d.a
  const r = d.b
  return [c2 * r * r + c1 * r + c0, 2 * c2 * p * r + c1 * p, c2 * p * p]
}

/** The solution of f(x) = c (linear) or the larger one (x² + c0). */
function solution(d: FnNotationData): Rational {
  const [c0, c1] = coeffs(d.rule)
  if (isLinear(d.rule)) return rat(d.a - c0, c1)
  return rat(Math.round(Math.sqrt(d.a - c0)))
}

function answerValue(d: FnNotationData): Rational {
  switch (d.form) {
    case 'value':
      return valueAt(d.rule, d.a) ?? rat(0)
    case 'sum':
      return R.add(valueAt(d.rule, d.a) ?? rat(0), valueAt(d.rule, d.b) ?? rat(0))
    case 'solve':
      return solution(d)
    case 'term':
      return rat(0)
  }
}

/** The value with x² read as −(a²) for a negative input a. */
function negSquareValue(rule: Rule, a: number): number {
  const [c0, c1, c2] = coeffs(rule)
  return -c2 * a * a + c1 * a + c0
}

function fits(d: FnNotationData, level: NotationLevel): string[] {
  const problems: string[] = []
  const r = d.rule
  switch (level.stage) {
    case 1: {
      const [q, m] = coeffs(r)
      if (d.form !== 'value' || !isLinear(r) || m === 0) problems.push('a linear rule')
      if (Math.abs(m) > 9 || Math.abs(q) > 9 || Math.abs(d.a) > 10)
        problems.push('numbers to 9 / 10')
      break
    }
    case 2: {
      const [c0, c1, c2] = coeffs(r)
      if (d.form !== 'value' || !isQuadratic(r)) problems.push('a quadratic rule')
      if ([c0, c1, c2].some((c) => Math.abs(c) > 5) || Math.abs(d.a) > 6)
        problems.push('coefficients to 5, input to 6')
      break
    }
    case 3:
      if (d.form === 'sum') {
        if (!isQuadratic(r) || d.a <= 0 || d.b >= 0) problems.push('f(p) + f(n), quadratic')
      } else if (d.form !== 'value' || r.t === 'poly') problems.push('a fraction or a root')
      if (d.form === 'value' && valueAt(r, d.a)?.d !== 1) problems.push('a whole value')
      if (Math.abs(d.a) > 10) problems.push('input to 10')
      break
    case 4:
      if (d.form !== 'term' || !isQuadratic(r)) problems.push('a term put into a quadratic')
      if (!((d.a === 1 && d.b !== 0) || (d.a !== 1 && d.b === 0)))
        problems.push('f(a + c), f(kx), f(−x)')
      break
    case 5:
      if (d.form !== 'solve') problems.push('solve f(x) = c')
      else if (isLinear(r)) {
        const s = solution(d)
        if (s.d !== 1 || Math.abs(R.toNumber(s)) > 10) problems.push('a whole solution to 10')
      } else if (!(isQuadratic(r) && coeffs(r)[1] === 0 && coeffs(r)[2] === 1))
        problems.push('x² + c')
      else if (solution(d).n * solution(d).n !== d.a - coeffs(r)[0] || solution(d).n < 1)
        problems.push('a square')
      break
  }
  if (d.form !== 'term' && Math.abs(R.toNumber(answerValue(d))) >= 1000) problems.push('below 1000')
  return problems
}

const FALLBACK: Record<NotationLevel['stage'], FnNotationData> = {
  1: { form: 'value', rule: poly(1, 2), a: -3, b: 0 },
  2: { form: 'value', rule: poly(0, -2, 1), a: -3, b: 0 },
  3: { form: 'value', rule: { t: 'frac', k: 12, m: 1, n: -1 }, a: 2, b: 0 },
  4: { form: 'term', rule: poly(0, 0, 1), a: 1, b: 1, v: 'a' },
  5: { form: 'solve', rule: poly(-6, 3), a: 9, b: 0 },
}

function bugList(d: FnNotationData): BugDef[] {
  if (d.form === 'term') {
    const [c0, c1, c2] = coeffs(d.rule)
    const term = (c: Poly) => ({ kind: 'expression' as const, value: termIn(d, c) })
    const value = term(expanded(d))
    return distinctBugs(value, [
      d.a === 1 ? { tag: TAG.shift, answer: term([c0 + d.b, c1, c2]) } : undefined,
      d.a > 1 ? { tag: TAG.scale, answer: term([d.a * c0, d.a * c1, d.a * c2]) } : undefined,
      d.a === -1 ? { tag: TAG.negSquare, answer: term([c0, -c1, -c2]) } : undefined,
    ])
  }
  const correct = numberValue(answerValue(d))
  if (d.form === 'value' && isQuadratic(d.rule) && d.a < 0) {
    return distinctBugs(correct, [
      { tag: TAG.negSquare, answer: numberValue(negSquareValue(d.rule, d.a)) },
    ])
  }
  if (d.form === 'sum') {
    return distinctBugs(correct, [
      {
        tag: TAG.negSquare,
        answer: numberValue(valueNum(d.rule, d.a) + negSquareValue(d.rule, d.b)),
      },
    ])
  }
  return []
}

const fA = (a: number) => E.apply('f', E.num(a))

/** Insert the input and compute, for one value. */
function valueSteps(t: Toolkit, rule: Rule, a: number): Step[] {
  const steps: Step[] = [
    t.say('fn.notation.step.insert', { a, eq: E.eq(fA(a), termOf(rule, E.num(a))) }),
  ]
  if (rule.t === 'poly' && rule.c[2] !== 0 && a < 0) {
    steps.push(t.say('fn.notation.step.square', { eq: E.eq(E.pow(input(a), 2), E.num(a * a)) }))
  }
  if (rule.t === 'frac') {
    steps.push(
      t.say('fn.notation.step.den', {
        eq: E.eq(fA(a), E.frac(E.num(rule.k), E.num(rule.m * a - rule.n))),
      }),
    )
  }
  if (rule.t === 'root') {
    const rad = rule.p * a + rule.s
    const root = E.fn('sqrt', E.num(rad))
    steps.push(
      t.say('fn.notation.step.rad', {
        eq: E.eq(fA(a), rule.k === 0 ? root : E.add(root, E.num(rule.k))),
      }),
    )
  }
  steps.push(
    t.say('fn.notation.step.result', {
      eq: E.eq(fA(a), E.fractionExpr(valueAt(rule, a) ?? rat(0))),
    }),
  )
  return steps
}

function explain(d: FnNotationData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'value':
      return valueSteps(t, d.rule, d.a)
    case 'sum': {
      const fa = valueNum(d.rule, d.a)
      const fb = valueNum(d.rule, d.b)
      return [
        ...valueSteps(t, d.rule, d.a),
        ...valueSteps(t, d.rule, d.b),
        t.say('fn.notation.step.add', {
          eq: E.eq(E.add(fA(d.a), fA(d.b)), E.add(E.num(fa), input(fb))),
          result: E.num(fa + fb),
        }),
      ]
    }
    case 'term': {
      const arg = argOf(d)
      const f = E.apply('f', arg)
      return [
        t.say('fn.notation.step.insert-term', { arg, eq: E.eq(f, termOf(d.rule, arg)) }),
        t.say('fn.notation.step.expand', { eq: E.eq(f, termIn(d, expanded(d))) }),
      ]
    }
    case 'solve': {
      const [c0, c1] = coeffs(d.rule)
      const s = solution(d)
      if (isLinear(d.rule)) {
        return [
          t.say('fn.notation.step.solve-eq', { eq: E.eq(termOf(d.rule), E.num(d.a)) }),
          t.say('fn.notation.step.solve-lin', {
            eq1: E.eq(E.term(c1, x) ?? x, E.num(d.a - c0)),
            eq2: E.eq(x, E.fractionExpr(s)),
          }),
          t.say('fn.notation.step.check', {
            eq: E.eq(E.apply('f', E.fractionExpr(s)), E.num(d.a)),
          }),
        ]
      }
      return [
        t.say('fn.notation.step.solve-eq', { eq: E.eq(termOf(d.rule), E.num(d.a)) }),
        t.say('fn.notation.step.solve-square', {
          eq: E.eq(E.pow(x, 2), E.num(d.a - c0)),
          pos: s,
          neg: R.neg(s),
        }),
        t.say('fn.notation.step.larger', { eq: E.eq(x, E.num(s.n)) }),
      ]
    }
  }
}

function prompt(d: FnNotationData, t: Toolkit): Said {
  const rule = ruleEq('f', d.rule)
  switch (d.form) {
    case 'value':
      return t.say('fn.notation.prompt.value', { rule, expr: fA(d.a) })
    case 'sum':
      return t.say('fn.notation.prompt.value', { rule, expr: E.add(fA(d.a), fA(d.b)) })
    case 'term':
      return t.say('fn.notation.prompt.term', { rule, expr: E.apply('f', argOf(d)) })
    case 'solve':
      return isLinear(d.rule)
        ? t.say('fn.notation.prompt.solve', { rule, eq: E.eq(E.apply('f', x), E.num(d.a)) })
        : t.say('fn.notation.prompt.solve-larger', { rule, eq: E.eq(E.apply('f', x), E.num(d.a)) })
  }
}

function hints(d: FnNotationData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'value':
    case 'sum': {
      const neg = d.form === 'sum' ? d.b : d.a
      const first =
        d.form === 'sum'
          ? t.say('fn.notation.hint.sum', { a: fA(d.a), b: fA(d.b) })
          : t.say('fn.notation.hint.brackets', { a: input(d.a) })
      if (d.rule.t === 'frac')
        return [first, t.say('fn.notation.hint.den', { den: E.add(input(d.a), E.num(-d.rule.n)) })]
      if (d.rule.t === 'root')
        return [first, t.say('fn.notation.hint.rad', { rad: E.add(input(d.a), E.num(d.rule.s)) })]
      if (isQuadratic(d.rule) && neg < 0)
        return [
          first,
          t.say('fn.notation.hint.neg-square', {
            eq: E.eq(E.pow(input(neg), 2), E.num(neg * neg)),
          }),
        ]
      return [first, t.say('fn.notation.hint.order')]
    }
    case 'term': {
      const arg = argOf(d)
      return [
        t.say('fn.notation.hint.machine', { arg }),
        t.say('fn.notation.hint.term-insert', { eq: E.eq(E.apply('f', arg), termOf(d.rule, arg)) }),
      ]
    }
    case 'solve': {
      const [c0] = coeffs(d.rule)
      return [
        t.say('fn.notation.hint.solve', { c: d.a }),
        isLinear(d.rule)
          ? t.say('fn.notation.hint.solve-eq', { eq: E.eq(termOf(d.rule), E.num(d.a)) })
          : t.say('fn.notation.hint.solve-square', { eq: E.eq(E.pow(x, 2), E.num(d.a - c0)) }),
      ]
    }
  }
}

export const fnNotationGenerator = defineGenerator({
  id: 'fn.notation.basic',
  skill: 'fn.notation',
  levels: LEVELS,
  generate(level, rng): FnNotationData {
    for (let attempt = 0; attempt < 300; attempt++) {
      const d = candidate(level.stage, rng)
      if (fits(d, level).length === 0) return d
    }
    return FALLBACK[level.stage]
  },
  check: (d: FnNotationData, level) => fits(d, level),
  answer: (d): AnswerSpec =>
    d.form === 'term'
      ? { kind: 'expression', value: termIn(d, expanded(d)) }
      : { kind: 'number', value: answerValue(d) },
  bugs: bugList,
  render(d, t) {
    if (d.form === 'term') {
      return {
        ...prompt(d, t),
        input: {
          kind: 'expression',
          variables: [d.v ?? 'x'],
          before: `${t.math(E.apply('f', argOf(d)))} =`,
        },
      }
    }
    return {
      ...prompt(d, t),
      input: {
        kind: 'number',
        keypad: 'signed',
        ...(d.form === 'solve' ? { before: `${t.math(x)} =` } : {}),
      },
    }
  },
  explain,
  hints,
  feedback(tag, d, t) {
    switch (tag) {
      case TAG.negSquare: {
        if (d.form === 'term') return t.say('fn.notation.feedback.neg-square-term')
        const a = d.form === 'sum' ? d.b : d.a
        return t.say('fn.notation.feedback.neg-square', {
          right: E.eq(E.pow(input(a), 2), E.num(a * a)),
          wrong: E.eq(E.neg(E.pow(E.num(-a), 2)), E.num(-a * a)),
        })
      }
      case TAG.shift:
        return t.say('fn.notation.feedback.shift-outside', {
          c: d.b,
          expr: E.apply('f', argOf(d)),
          arg: argOf(d),
        })
      case TAG.scale:
        return t.say('fn.notation.feedback.scale-outside', {
          k: d.a,
          expr: E.apply('f', argOf(d)),
          arg: argOf(d),
        })
      default:
        return undefined
    }
  },
})
