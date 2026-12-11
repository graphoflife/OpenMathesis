/**
 * fn.compose.basic (theory.md section 4): composition f(g(x)).
 *
 * L1 f(g(a)) for two linear functions; L2 g(f(a)), f(g(a)) or f(f(a)) with one quadratic function;
 * L3 f(g(x)) or g(f(x)) as a term, both linear; L4 a term where one function is x² or √x
 * ((x + 3)², √(2x + 1)); L5 decomposition: choose the inner function of (px + r)ⁿ, √(x² + c) or
 * √(px + r).
 */
import {
  E,
  rat,
  UP,
  type Expr,
  type Rng,
  type AnswerSpec,
  type AnswerValue,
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
  rotate,
} from '@openmathesis/pack-sdk'
import {
  constant,
  line,
  poly,
  rotatedIndex,
  ruleEq,
  termOf,
  valueNum,
  x,
  type Poly,
  type Rule,
} from './shared.ts'

type Form = 'value' | 'term' | 'decompose'
/** fg: f(g(·)); gf: g(f(·)); ff: f(f(·)). */
type Order = 'fg' | 'gf' | 'ff'
type Outer = 'pow' | 'sqrt-square' | 'sqrt-lin'

export interface FnComposeData {
  readonly form: Form
  readonly f: Rule
  readonly g: Rule
  readonly order: Order
  /** value: the input. */
  readonly a: number
  /** decompose: the shape of h. */
  readonly outer?: Outer
  /** decompose: h(x) = (px + r)ⁿ, √(x² + r) or √(px + r). */
  readonly p: number
  readonly r: number
  readonly n: number
  readonly rot: number
}

interface ComposeLevel extends LevelDef {
  readonly stage: 1 | 2 | 3 | 4 | 5
}

const LEVELS: readonly ComposeLevel[] = [
  {
    b: -1.2,
    stage: 1,
    names: localized(
      'Werte, zwei lineare Funktionen',
      'Valeurs, deux fonctions affines',
      'Valori, due funzioni lineari',
      'Values, two linear functions',
      'Valurs, duas funcziuns linearas',
    ),
  },
  {
    b: -0.5,
    stage: 2,
    names: localized(
      'Werte mit einer Parabel',
      'Valeurs avec une parabole',
      'Valori con una parabola',
      'Values with a parabola',
      'Valurs cun ina parabla',
    ),
  },
  {
    b: 0.2,
    stage: 3,
    names: localized(
      'Terme, zwei lineare Funktionen',
      'Expressions, deux fonctions affines',
      'Espressioni, due funzioni lineari',
      'Terms, two linear functions',
      'Terms, duas funcziuns linearas',
    ),
  },
  {
    b: 0.8,
    stage: 4,
    names: localized(
      'Terme mit x² und √x',
      'Expressions avec x² et √x',
      'Espressioni con x² e √x',
      'Terms with x² and √x',
      'Terms cun x² e √x',
    ),
  },
  {
    b: 1.3,
    stage: 5,
    names: localized(
      'Innere und äussere Funktion',
      'Fonction intérieure et extérieure',
      'Funzione interna ed esterna',
      'Inner and outer function',
      'Funcziun interna ed externa',
    ),
  },
]

const TAG = {
  swapped: 'fn.compose.order-swapped',
  product: 'fn.compose.product',
  termwise: 'fn.compose.square-termwise',
} as const

const nonZero = (rng: Rng, lo: number, hi: number) => {
  const v = rng.int(lo, hi - 1)
  return v >= 0 ? v + 1 : v
}

const BASE = { a: 0, p: 0, r: 0, n: 0, rot: 0 } as const
const SQUARE = poly(0, 0, 1)
const ROOT: Rule = { t: 'root', p: 1, s: 0, k: 0 }

function candidate(stage: ComposeLevel['stage'], rng: Rng): FnComposeData {
  const rot = rng.int(0, 3)
  switch (stage) {
    case 1:
      return {
        ...BASE,
        form: 'value',
        f: line(nonZero(rng, -5, 5), rng.int(-5, 5)),
        g: line(nonZero(rng, -5, 5), rng.int(-5, 5)),
        order: 'fg',
        a: rng.int(-5, 5),
        rot,
      }
    case 2: {
      const quad = poly(rng.int(-5, 5), rng.int(-3, 3), 1)
      const lin = line(nonZero(rng, -5, 5), rng.int(-5, 5))
      const quadFirst = rng.chance(0.5)
      return {
        ...BASE,
        form: 'value',
        f: quadFirst ? quad : lin,
        g: quadFirst ? lin : quad,
        order: rng.pick(['fg', 'gf', 'ff'] as const),
        a: rng.int(-5, 5),
        rot,
      }
    }
    case 3:
      return {
        ...BASE,
        form: 'term',
        f: line(nonZero(rng, -5, 5), rng.int(-9, 9)),
        g: line(nonZero(rng, -5, 5), rng.int(-9, 9)),
        order: rng.chance(0.6) ? 'fg' : 'gf',
        rot,
      }
    case 4: {
      const kind = rng.pick(['sq-outer', 'sq-outer', 'sq-inner', 'sqrt-outer'] as const)
      const lin = line(rng.int(1, 4), nonZero(rng, -6, 6))
      // √(px + r) with r > 0, so that the answer can be checked at enough points.
      if (kind === 'sqrt-outer')
        return {
          ...BASE,
          form: 'term',
          f: ROOT,
          g: line(rng.int(1, 4), rng.int(1, 6)),
          order: 'fg',
          rot,
        }
      return {
        ...BASE,
        form: 'term',
        f: SQUARE,
        g: lin,
        order: kind === 'sq-outer' ? 'fg' : 'gf',
        rot,
      }
    }
    case 5: {
      const outer = rng.pick(['pow', 'pow', 'sqrt-square', 'sqrt-lin'] as const)
      return {
        ...BASE,
        form: 'decompose',
        f: SQUARE,
        g: SQUARE,
        order: 'fg',
        outer,
        p: outer === 'sqrt-square' ? 1 : rng.int(2, 5),
        r: outer === 'sqrt-square' ? rng.int(1, 9) : nonZero(rng, -9, 9),
        n: outer === 'pow' ? rng.int(2, 5) : 0,
        rot,
      }
    }
  }
}

/** Names and rules of the outer and the inner function. */
function parts(d: FnComposeData) {
  switch (d.order) {
    case 'fg':
      return { outer: 'f', inner: 'g', o: d.f, i: d.g }
    case 'gf':
      return { outer: 'g', inner: 'f', o: d.g, i: d.f }
    case 'ff':
      return { outer: 'f', inner: 'f', o: d.f, i: d.f }
  }
}

const compose = (outer: Rule, inner: Rule, v: Expr = x) => termOf(outer, termOf(inner, v))

/** outer(inner(x)) collected, when both are polynomials of total degree ≤ 2. */
function composePoly(outer: Rule, inner: Rule): Poly | undefined {
  if (outer.t !== 'poly' || inner.t !== 'poly') return undefined
  const [a0, a1, a2] = outer.c
  const [b0, b1, b2] = inner.c
  if (a2 !== 0 && b2 !== 0) return undefined
  // a2 (b1 x + b0)² + a1 (b2 x² + b1 x + b0) + a0
  return [a2 * b0 * b0 + a1 * b0 + a0, 2 * a2 * b1 * b0 + a1 * b1, a2 * b1 * b1 + a1 * b2]
}

/** The term as the answer: collected where possible, else the nested term. */
function resultTerm(outer: Rule, inner: Rule): Expr {
  const c = composePoly(outer, inner)
  return c ? UP.toExpr(UP.of(...c)) : compose(outer, inner)
}

const isLine = (r: Rule) => r.t === 'poly' && r.c[2] === 0

/** h(x) of a decomposition item, its inner and its outer term. */
function decomposition(d: FnComposeData) {
  const inner =
    d.outer === 'sqrt-square'
      ? E.sum([E.pow(x, 2), constant(d.r)])
      : E.sum([E.mul(E.num(d.p), x), constant(d.r)])
  if (d.outer === 'pow') {
    return { h: E.pow(E.group(inner), d.n), inner, outer: E.pow(x, d.n) }
  }
  return { h: E.fn('sqrt', inner), inner, outer: E.fn('sqrt', x) }
}

/** The four options of a decomposition (the first is right, the second is the outer function). */
function decompositionOptions(d: FnComposeData): Expr[] {
  const { inner, outer } = decomposition(d)
  if (d.outer === 'pow') {
    const px = E.mul(E.num(d.p), x)
    return [inner, outer, px, E.pow(E.group(px), d.n)]
  }
  if (d.outer === 'sqrt-square') return [inner, outer, E.pow(x, 2), E.sum([x, constant(d.r)])]
  return [inner, outer, E.mul(E.num(d.p), x), E.fn('sqrt', E.mul(E.num(d.p), x))]
}

function valueOf(d: FnComposeData): number {
  const { o, i } = parts(d)
  return valueNum(o, valueNum(i, d.a))
}

function fits(d: FnComposeData, level: ComposeLevel): string[] {
  const problems: string[] = []
  switch (level.stage) {
    case 1:
      if (d.form !== 'value' || d.order !== 'fg' || !isLine(d.f) || !isLine(d.g))
        problems.push('f(g(a)), both linear')
      if (Math.abs(d.a) > 5) problems.push('a in −5…5')
      if (valueOf(d) === valueNum(d.g, valueNum(d.f, d.a))) problems.push('the order matters')
      break
    case 2: {
      if (d.form !== 'value') problems.push('a value')
      if (isLine(d.f) === isLine(d.g)) problems.push('one function quadratic')
      if (d.order === 'ff' && isLine(d.f)) problems.push('f(f(a)) with the quadratic f')
      const v = valueOf(d)
      if (!Number.isFinite(v) || Math.abs(v) >= 1000) problems.push('below 1000')
      break
    }
    case 3:
      if (d.form !== 'term' || !isLine(d.f) || !isLine(d.g) || d.order === 'ff')
        problems.push('a term, both linear')
      if (d.f.t === 'poly' && d.g.t === 'poly' && (d.f.c[0] === 0 || d.g.c[0] === 0))
        problems.push('both with a constant')
      break
    case 4:
      if (d.form !== 'term') problems.push('a term')
      if (!(isLine(d.g) && (d.f.t === 'root' || (d.f.t === 'poly' && d.f.c[2] === 1))))
        problems.push('x² or √x with a linear g')
      if (d.f.t === 'root' && d.g.t === 'poly' && d.g.c[0] <= 0) problems.push('√(px + r), r > 0')
      break
    case 5:
      if (d.form !== 'decompose' || !d.outer) problems.push('a decomposition')
      if (d.outer === 'pow' && (d.n < 2 || d.n > 5 || d.p < 2)) problems.push('(px + r)ⁿ')
      if (d.r === 0) problems.push('r ≠ 0')
      break
  }
  if (d.rot < 0 || d.rot > 3) problems.push('rotation 0–3')
  return problems
}

const FALLBACK: Record<ComposeLevel['stage'], FnComposeData> = {
  1: { ...BASE, form: 'value', f: line(2, 1), g: line(3, -1), order: 'fg', a: 2 },
  2: { ...BASE, form: 'value', f: line(2, 1), g: SQUARE, order: 'fg', a: 3 },
  3: { ...BASE, form: 'term', f: line(2, 1), g: line(3, -4), order: 'fg' },
  4: { ...BASE, form: 'term', f: SQUARE, g: line(1, 3), order: 'fg' },
  5: {
    ...BASE,
    form: 'decompose',
    f: SQUARE,
    g: SQUARE,
    order: 'fg',
    outer: 'pow',
    p: 3,
    r: -1,
    n: 4,
  },
}

function answer(d: FnComposeData): AnswerSpec {
  if (d.form === 'decompose')
    return { kind: 'choice', count: 4, correct: rotatedIndex(0, 4, d.rot) }
  if (d.form === 'value') return { kind: 'number', value: rat(valueOf(d)) }
  const { o, i } = parts(d)
  return { kind: 'expression', value: resultTerm(o, i) }
}

const expr = (value: Expr): AnswerValue => ({ kind: 'expression', value })

function bugList(d: FnComposeData): BugDef[] {
  if (d.form === 'decompose') {
    return [{ tag: TAG.swapped, answer: { kind: 'choice', index: rotatedIndex(1, 4, d.rot) } }]
  }
  const { o, i } = parts(d)
  if (d.form === 'value') {
    return distinctBugs(numberValue(valueOf(d)), [
      d.order !== 'ff'
        ? { tag: TAG.swapped, answer: numberValue(valueNum(i, valueNum(o, d.a))) }
        : undefined,
      { tag: TAG.product, answer: numberValue(valueNum(o, d.a) * valueNum(i, d.a)) },
    ])
  }
  const termwise =
    o.t === 'poly' && o.c[2] === 1 && i.t === 'poly' && i.c[2] === 0
      ? expr(UP.toExpr(UP.of(i.c[0] * i.c[0], 0, i.c[1] * i.c[1])))
      : undefined
  return distinctBugs(expr(resultTerm(o, i)), [
    termwise ? { tag: TAG.termwise, answer: termwise } : undefined,
    { tag: TAG.swapped, answer: expr(resultTerm(i, o)) },
    { tag: TAG.product, answer: expr(E.mul(E.group(termOf(o)), E.group(termOf(i)))) },
  ])
}

const both = (d: FnComposeData) => ({ f: ruleEq('f', d.f), g: ruleEq('g', d.g) })

/** outer(inner(v)) as written: f(g(x)). */
const chain = (d: FnComposeData, v: Expr) => {
  const { outer, inner } = parts(d)
  return E.apply(outer, E.apply(inner, v))
}

function explain(d: FnComposeData, t: Toolkit): Step[] {
  const { outer, inner, o, i } = parts(d)
  if (d.form === 'value') {
    const vi = valueNum(i, d.a)
    return [
      t.say('fn.compose.step.inner-value', {
        eq: E.eq(E.apply(inner, E.num(d.a)), E.num(vi)),
        rule: ruleEq(inner, i),
      }),
      t.say('fn.compose.step.outer-value', {
        eq: E.eq(E.apply(outer, E.num(vi)), E.num(valueOf(d))),
        rule: ruleEq(outer, o),
        detail: E.eq(E.apply(outer, E.num(vi)), termOf(o, E.num(vi))),
      }),
      t.say('fn.compose.step.value-result', { eq: E.eq(chain(d, E.num(d.a)), E.num(valueOf(d))) }),
    ]
  }
  if (d.form === 'term') {
    const steps: Step[] = [
      t.say('fn.compose.step.insert', {
        inner: termOf(i),
        outer: ruleEq(outer, o),
        eq: E.eq(chain(d, x), compose(o, i)),
      }),
    ]
    const c = composePoly(o, i)
    if (c)
      steps.push(
        t.say('fn.compose.step.collect', { eq: E.eq(chain(d, x), UP.toExpr(UP.of(...c))) }),
      )
    return steps
  }
  const { h, inner: gi, outer: fo } = decomposition(d)
  return [
    t.say(`fn.compose.step.last-${d.outer === 'pow' ? 'pow' : 'sqrt'}`, {
      n: d.n,
      eq: E.eq(E.apply('f', x), fo),
    }),
    t.say('fn.compose.step.inner', { eq: E.eq(E.apply('g', x), gi) }),
    t.say('fn.compose.step.decompose-check', { eq: E.eq(E.apply('f', E.apply('g', x)), h) }),
  ]
}

function prompt(d: FnComposeData, t: Toolkit): Said {
  if (d.form === 'decompose') {
    return t.say('fn.compose.prompt.decompose', {
      h: E.eq(E.apply('h', x), decomposition(d).h),
      fg: E.apply('f', E.apply('g', x)),
    })
  }
  if (d.form === 'value') {
    return d.order === 'ff'
      ? t.say('fn.compose.prompt.value-one', { f: ruleEq('f', d.f), expr: chain(d, E.num(d.a)) })
      : t.say('fn.compose.prompt.value', { ...both(d), expr: chain(d, E.num(d.a)) })
  }
  return t.say('fn.compose.prompt.term', { ...both(d), expr: chain(d, x) })
}

function hints(d: FnComposeData, t: Toolkit): Said[] {
  const { outer, inner, o, i } = parts(d)
  if (d.form === 'value') {
    return [
      t.say('fn.compose.hint.inside', { inner: E.apply(inner, E.num(d.a)) }),
      t.say('fn.compose.hint.then', { outer: E.v(outer) }),
    ]
  }
  if (d.form === 'term') {
    const second =
      o.t === 'poly' && o.c[2] === 1 && isLine(i)
        ? t.say('fn.compose.hint.binomial', { sq: E.pow(E.group(termOf(i)), 2) })
        : t.say('fn.compose.hint.start', { eq: E.eq(chain(d, x), compose(o, i)) })
    return [t.say('fn.compose.hint.term', { outer: ruleEq(outer, o), inner: termOf(i) }), second]
  }
  return [t.say('fn.compose.hint.last', { h: decomposition(d).h }), t.say('fn.compose.hint.inner')]
}

export const fnComposeGenerator = defineGenerator({
  id: 'fn.compose.basic',
  skill: 'fn.compose',
  levels: LEVELS,
  generate(level, rng): FnComposeData {
    for (let attempt = 0; attempt < 300; attempt++) {
      const d = candidate(level.stage, rng)
      if (fits(d, level).length === 0) return d
    }
    return FALLBACK[level.stage]
  },
  check: (d: FnComposeData, level) => fits(d, level),
  answer,
  bugs: bugList,
  render(d, t) {
    if (d.form === 'decompose') {
      return {
        ...prompt(d, t),
        input: {
          kind: 'choice',
          options: rotate(decompositionOptions(d), d.rot).map((e) =>
            t.math(E.eq(E.apply('g', x), e)),
          ),
        },
      }
    }
    if (d.form === 'value') return { ...prompt(d, t), input: { kind: 'number', keypad: 'signed' } }
    return {
      ...prompt(d, t),
      input: { kind: 'expression', variables: ['x'], before: `${t.math(chain(d, x))} =` },
    }
  },
  explain,
  hints,
  feedback(tag, d, t) {
    const { outer, inner, o, i } = parts(d)
    switch (tag) {
      case TAG.swapped:
        if (d.form === 'decompose') return t.say('fn.compose.feedback.outer-chosen')
        return t.say('fn.compose.feedback.order-swapped', {
          first: E.v(outer),
          inner: E.v(inner),
          expr: chain(d, d.form === 'value' ? E.num(d.a) : x),
        })
      case TAG.product:
        return t.say('fn.compose.feedback.product')
      case TAG.termwise: {
        const sq = E.pow(E.group(termOf(i)), 2)
        const c = composePoly(o, i)
        return t.say('fn.compose.feedback.square-termwise', {
          eq: E.eq(sq, c ? UP.toExpr(UP.of(...c)) : sq),
        })
      }
      default:
        return undefined
    }
  },
})

/** For the lessons: f(x) = 2x + 1 and g(x) = x² (theory.md section 1). */
export const LESSON_PAIR: FnComposeData = {
  ...BASE,
  form: 'value',
  f: line(2, 1),
  g: SQUARE,
  order: 'fg',
  a: 3,
}

/** The swapped order of the lesson pair, g(f(3)). */
export const LESSON_PAIR_SWAPPED: FnComposeData = { ...LESSON_PAIR, order: 'gf' }
