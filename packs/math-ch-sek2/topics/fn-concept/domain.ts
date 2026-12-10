/**
 * fn.domain.basic (theory.md section 4): domain and range without a set input.
 *
 * L1 the excluded value of k/(x − b); L2 the boundary of √(x − b) (smallest x) or √(b − x) (largest
 * x); L3 the same with a coefficient, √(mx − n) or k/(mx − n); L4 the domain as a choice of four
 * written sets for 1/(x² − s²), 1/√(x − b) and √(x − b)/(x − c); L5 the range: smallest or largest
 * value of (x − h)² + k, −(x − h)² + k, √(x − h) + k, or the range of x² + k, √x + k, 1/x + k as a
 * choice.
 */
import { E, R, rat, type Expr, type Rng, type AnswerSpec } from '@openmathesis/core'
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
import { both, constant, rotate, rotatedIndex, x } from './shared.ts'

const y = E.v('y')

type Form = 'excluded' | 'boundary' | 'choice' | 'range' | 'range-choice'
type Variant =
  'min' | 'max' | 'two' | 'strict' | 'mixed' | 'up' | 'down' | 'root' | 'square' | 'sqrt' | 'recip'

export interface FnDomainData {
  readonly form: Form
  /** excluded/boundary: the form; choice: which rule; range: the shape. */
  readonly variant: Variant
  /** excluded/boundary: m in mx − n; otherwise 1. */
  readonly m: number
  /** excluded/boundary: n in mx − n; choice: s or b; range: h. */
  readonly n: number
  /** excluded: the numerator; choice mixed: c in x − c; range: k. */
  readonly k: number
  /** Rotation of the choice options. */
  readonly rot: number
}

interface DomainLevel extends LevelDef {
  readonly stage: 1 | 2 | 3 | 4 | 5
}

const LEVELS: readonly DomainLevel[] = [
  {
    b: -1.2,
    stage: 1,
    names: localized(
      'Nenner nicht null',
      'Dénominateur non nul',
      'Denominatore diverso da zero',
      'Denominator not zero',
      'Numnader betg nulla',
    ),
  },
  {
    b: -0.6,
    stage: 2,
    names: localized(
      'Radikand nicht negativ',
      'Radicande non négatif',
      'Radicando non negativo',
      'Radicand not negative',
      'Radicand betg negativ',
    ),
  },
  {
    b: 0.1,
    stage: 3,
    names: localized(
      'Mit einem Faktor vor x',
      'Avec un facteur devant x',
      'Con un fattore davanti a x',
      'With a factor in front of x',
      'Cun in factur avant x',
    ),
  },
  {
    b: 0.7,
    stage: 4,
    names: localized(
      'Die Definitionsmenge wählen',
      'Choisir l’ensemble de définition',
      'Scegliere il dominio',
      'Choosing the domain',
      'Tscherner la quantitad da definiziun',
    ),
  },
  {
    b: 1.3,
    stage: 5,
    names: localized(
      'Die Wertemenge',
      'L’ensemble image',
      'L’insieme immagine',
      'The range',
      'La quantitad da valurs',
    ),
  },
]

const TAG = {
  sign: 'fn.domain.sign-flipped',
  coef: 'fn.domain.coefficient-ignored',
  strict: 'fn.domain.strict-weak',
  vertex: 'fn.domain.vertex-x-as-range',
} as const

const nonZero = (rng: Rng, lo: number, hi: number) => {
  const v = rng.int(lo, hi - 1)
  return v >= 0 ? v + 1 : v
}

function candidate(stage: DomainLevel['stage'], rng: Rng): FnDomainData {
  const rot = rng.int(0, 3)
  switch (stage) {
    case 1:
      return {
        form: 'excluded',
        variant: 'min',
        m: 1,
        n: nonZero(rng, -9, 9),
        k: nonZero(rng, -9, 9),
        rot,
      }
    case 2:
      return {
        form: 'boundary',
        variant: rng.chance(0.6) ? 'min' : 'max',
        m: 1,
        n: nonZero(rng, -9, 9),
        k: 1,
        rot,
      }
    case 3: {
      const m = rng.int(2, 5)
      const n = m * nonZero(rng, -6, 6)
      return rng.chance(0.4)
        ? { form: 'excluded', variant: 'min', m, n, k: nonZero(rng, -9, 9), rot }
        : { form: 'boundary', variant: rng.chance(0.7) ? 'min' : 'max', m, n, k: 1, rot }
    }
    case 4: {
      const variant = rng.pick(['two', 'strict', 'mixed'] as const)
      if (variant === 'two') return { form: 'choice', variant, m: 1, n: rng.int(2, 9), k: 0, rot }
      const b = nonZero(rng, -9, 9)
      return {
        form: 'choice',
        variant,
        m: 1,
        n: b,
        k: variant === 'mixed' ? b + rng.int(1, 8) : 0,
        rot,
      }
    }
    case 5: {
      if (rng.chance(0.65)) {
        const variant = rng.pick(['up', 'down', 'root'] as const)
        return { form: 'range', variant, m: 1, n: nonZero(rng, -9, 9), k: rng.int(-9, 9), rot }
      }
      const variant = rng.pick(['square', 'sqrt', 'recip'] as const)
      return { form: 'range-choice', variant, m: 1, n: 0, k: nonZero(rng, -9, 9), rot }
    }
  }
}

/** The excluded value or the boundary: n / m. */
const boundary = (d: FnDomainData) => rat(d.n, d.m)

/** m·x − n. */
const linear = (d: FnDomainData): Expr => E.sum([E.term(d.m, x), constant(-d.n)])

/** The rule's term. */
function termOf(d: FnDomainData): Expr {
  const shifted = (h: number) => E.group(E.sum([x, constant(-h)]))
  switch (d.form) {
    case 'excluded':
      return E.frac(E.num(d.k), linear(d))
    case 'boundary':
      return E.fn('sqrt', d.variant === 'min' ? linear(d) : E.sum([E.num(d.n), E.term(-d.m, x)]))
    case 'choice':
      switch (d.variant) {
        case 'two':
          return E.frac(E.num(1), E.sum([E.pow(x, 2), constant(-d.n * d.n)]))
        case 'strict':
          return E.frac(E.num(1), E.fn('sqrt', E.sum([x, constant(-d.n)])))
        default:
          return E.frac(E.fn('sqrt', E.sum([x, constant(-d.n)])), E.sum([x, constant(-d.k)]))
      }
    case 'range':
      switch (d.variant) {
        case 'up':
          return E.sum([E.pow(shifted(d.n), 2), constant(d.k)])
        case 'down':
          return E.sum([E.neg(E.pow(shifted(d.n), 2)), constant(d.k)])
        default:
          return E.sum([E.fn('sqrt', E.sum([x, constant(-d.n)])), constant(d.k)])
      }
    case 'range-choice':
      switch (d.variant) {
        case 'square':
          return E.sum([E.pow(x, 2), constant(d.k)])
        case 'sqrt':
          return E.sum([E.fn('sqrt', x), constant(d.k)])
        default:
          return E.sum([E.frac(E.num(1), x), constant(d.k)])
      }
  }
}

const ruleEq = (d: FnDomainData) => E.eq(E.apply('f', x), termOf(d))

/** The four options in their original order (the first is right) with the tag of each wrong one. */
function options(d: FnDomainData, t: Toolkit): { said: Said; tag?: string }[] {
  const b = d.n
  if (d.form === 'choice') {
    switch (d.variant) {
      case 'two':
        return [
          { said: both(t, E.rel(x, '≠', E.num(-b)), E.rel(x, '≠', E.num(b))) },
          { said: t.mathSaid(E.rel(x, '≠', E.num(b))) },
          { said: t.mathSaid(E.rel(x, '>', E.num(b))) },
          { said: t.say('fn.concept.all-real') },
        ]
      case 'strict':
        return [
          { said: t.mathSaid(E.rel(x, '>', E.num(b))) },
          { said: t.mathSaid(E.rel(x, '≥', E.num(b))), tag: TAG.strict },
          { said: t.mathSaid(E.rel(x, '>', E.num(-b))), tag: TAG.sign },
          { said: t.mathSaid(E.rel(x, '≠', E.num(b))) },
        ]
      default:
        return [
          { said: both(t, E.rel(x, '≥', E.num(b)), E.rel(x, '≠', E.num(d.k))) },
          { said: t.mathSaid(E.rel(x, '≥', E.num(b))) },
          { said: both(t, E.rel(x, '>', E.num(b)), E.rel(x, '≠', E.num(d.k))), tag: TAG.strict },
          { said: both(t, E.rel(x, '≥', E.num(-b)), E.rel(x, '≠', E.num(d.k))), tag: TAG.sign },
        ]
    }
  }
  if (d.variant === 'recip') {
    return [
      { said: t.mathSaid(E.rel(y, '≠', E.num(d.k))) },
      { said: t.mathSaid(E.rel(y, '>', E.num(d.k))) },
      { said: t.mathSaid(E.rel(y, '≠', E.num(0))) },
      { said: t.say('fn.concept.all-real') },
    ]
  }
  return [
    { said: t.mathSaid(E.rel(y, '≥', E.num(d.k))) },
    { said: t.mathSaid(E.rel(y, '≥', E.num(0))) },
    { said: t.mathSaid(E.rel(y, '>', E.num(d.k))), tag: TAG.strict },
    { said: t.say('fn.concept.all-real') },
  ]
}

const isChoice = (d: FnDomainData) => d.form === 'choice' || d.form === 'range-choice'

function fits(d: FnDomainData, level: DomainLevel): string[] {
  const problems: string[] = []
  if (d.rot < 0 || d.rot > 3) problems.push('rotation 0–3')
  switch (level.stage) {
    case 1:
      if (d.form !== 'excluded' || d.m !== 1) problems.push('k/(x − b)')
      if (d.n === 0 || Math.abs(d.n) > 9 || d.k === 0) problems.push('b in −9…9 without 0')
      break
    case 2:
      if (d.form !== 'boundary' || d.m !== 1) problems.push('√(x − b) or √(b − x)')
      if (d.n === 0 || Math.abs(d.n) > 9) problems.push('b in −9…9 without 0')
      break
    case 3:
      if ((d.form !== 'excluded' && d.form !== 'boundary') || d.m < 2 || d.m > 5)
        problems.push('m in 2…5')
      if (d.n === 0 || d.n % d.m !== 0 || Math.abs(d.n / d.m) > 12)
        problems.push('n a multiple of m')
      break
    case 4:
      if (d.form !== 'choice') problems.push('a domain choice')
      if (d.variant === 'two' && (d.n < 2 || d.n > 9)) problems.push('s in 2…9')
      if (d.variant !== 'two' && d.n === 0) problems.push('b ≠ 0')
      if (d.variant === 'mixed' && (d.k <= d.n || d.k === 0 || d.k > 12))
        problems.push('c > b, c ≠ 0')
      break
    case 5:
      if (d.form === 'range') {
        if (d.n === 0 || d.n === d.k) problems.push('h ≠ 0 and h ≠ k')
      } else if (d.form !== 'range-choice' || d.k === 0) problems.push('a range')
      break
  }
  return problems
}

const FALLBACK: Record<DomainLevel['stage'], FnDomainData> = {
  1: { form: 'excluded', variant: 'min', m: 1, n: -2, k: 1, rot: 0 },
  2: { form: 'boundary', variant: 'min', m: 1, n: 3, k: 1, rot: 0 },
  3: { form: 'boundary', variant: 'min', m: 2, n: 6, k: 1, rot: 0 },
  4: { form: 'choice', variant: 'strict', m: 1, n: 4, k: 0, rot: 1 },
  5: { form: 'range', variant: 'up', m: 1, n: 2, k: 3, rot: 0 },
}

function answer(d: FnDomainData): AnswerSpec {
  if (isChoice(d)) return { kind: 'choice', count: 4, correct: rotatedIndex(0, 4, d.rot) }
  return { kind: 'number', value: d.form === 'range' ? rat(d.k) : boundary(d) }
}

/** Tags of the wrong options, by original index (the toolkit is not needed for tags). */
function optionTags(d: FnDomainData): (string | undefined)[] {
  if (d.form === 'choice') {
    if (d.variant === 'strict') return [undefined, TAG.strict, TAG.sign, undefined]
    if (d.variant === 'mixed') return [undefined, undefined, TAG.strict, TAG.sign]
    return [undefined, undefined, undefined, undefined]
  }
  return d.variant === 'recip'
    ? [undefined, undefined, undefined, undefined]
    : [undefined, undefined, TAG.strict, undefined]
}

function bugList(d: FnDomainData): BugDef[] {
  if (isChoice(d)) {
    return optionTags(d).flatMap((tag, i) =>
      tag ? [{ tag, answer: { kind: 'choice' as const, index: rotatedIndex(i, 4, d.rot) } }] : [],
    )
  }
  if (d.form === 'range') {
    return distinctBugs(numberValue(d.k), [{ tag: TAG.vertex, answer: numberValue(d.n) }])
  }
  const v = boundary(d)
  return distinctBugs(numberValue(v), [
    v.n !== 0 ? { tag: TAG.sign, answer: numberValue(R.neg(v)) } : undefined,
    d.m !== 1 ? { tag: TAG.coef, answer: numberValue(d.n) } : undefined,
  ])
}

/** m·x = n, then x = n/m (or x = n directly). */
function solveLinear(d: FnDomainData, t: Toolkit, op: '≠' | '≥' | '≤'): Said {
  const v = boundary(d)
  if (d.m === 1) return t.say('fn.domain.step.so', { r: E.rel(x, op, E.fractionExpr(v)) })
  return t.say('fn.domain.step.divide', {
    r1: E.rel(E.term(d.m, x) ?? x, op, E.num(d.n)),
    m: d.m,
    r2: E.rel(x, op, E.fractionExpr(v)),
  })
}

function explain(d: FnDomainData, t: Toolkit): Step[] {
  const f = ruleEq(d)
  switch (d.form) {
    case 'excluded':
      return [
        t.say('fn.domain.step.den-zero', { r: E.rel(linear(d), '≠', E.num(0)) }),
        solveLinear(d, t, '≠'),
        t.say('fn.domain.step.excluded', { v: boundary(d) }),
      ]
    case 'boundary': {
      const min = d.variant === 'min'
      const rad = min ? linear(d) : E.sum([E.num(d.n), E.term(-d.m, x)])
      return [
        t.say('fn.domain.step.radicand', { r: E.rel(rad, '≥', E.num(0)) }),
        min
          ? solveLinear(d, t, '≥')
          : d.m === 1
            ? t.say('fn.domain.step.so', { r: E.rel(x, '≤', E.fractionExpr(boundary(d))) })
            : t.say('fn.domain.step.divide', {
                r1: E.rel(E.num(d.n), '≥', E.term(d.m, x) ?? x),
                m: d.m,
                r2: E.rel(x, '≤', E.fractionExpr(boundary(d))),
              }),
        t.say(min ? 'fn.domain.step.smallest' : 'fn.domain.step.largest', { v: boundary(d) }),
      ]
    }
    case 'choice': {
      const right = options(d, t)[0]!.said
      switch (d.variant) {
        case 'two':
          return [
            t.say('fn.domain.step.two', {
              eq: E.eq(E.sum([E.pow(x, 2), constant(-d.n * d.n)]), E.num(0)),
              a: -d.n,
              b: d.n,
            }),
            t.say('fn.domain.step.domain', { r: right }),
          ]
        case 'strict':
          return [
            t.say('fn.domain.step.radicand', {
              r: E.rel(E.sum([x, constant(-d.n)]), '≥', E.num(0)),
            }),
            t.say('fn.domain.step.strict', { b: d.n }),
            t.say('fn.domain.step.domain', { r: right }),
          ]
        default:
          return [
            t.say('fn.domain.step.radicand', {
              r: E.rel(E.sum([x, constant(-d.n)]), '≥', E.num(0)),
            }),
            t.say('fn.domain.step.den-zero', {
              r: E.rel(E.sum([x, constant(-d.k)]), '≠', E.num(0)),
            }),
            t.say('fn.domain.step.domain', { r: right }),
          ]
      }
    }
    case 'range': {
      const part =
        d.variant === 'root'
          ? E.fn('sqrt', E.sum([x, constant(-d.n)]))
          : E.pow(E.group(E.sum([x, constant(-d.n)])), 2)
      const value = E.eq(E.apply('f', E.num(d.n)), E.num(d.k))
      return [
        t.say(`fn.domain.step.range-${d.variant}`, { part, h: d.n }),
        t.say(
          d.variant === 'down' ? 'fn.domain.step.largest-value' : 'fn.domain.step.smallest-value',
          {
            eq: value,
          },
        ),
      ]
    }
    case 'range-choice': {
      const right = options(d, t)[0]!.said
      return [
        t.say(`fn.domain.step.rc-${d.variant}`, { k: d.k, f }),
        t.say('fn.domain.step.range', { r: right }),
      ]
    }
  }
}

function prompt(d: FnDomainData, t: Toolkit): Said {
  const rule = ruleEq(d)
  switch (d.form) {
    case 'excluded':
      return t.say('fn.domain.prompt.excluded', { rule })
    case 'boundary':
      return t.say(`fn.domain.prompt.${d.variant === 'min' ? 'min' : 'max'}`, { rule })
    case 'choice':
      return t.say('fn.domain.prompt.choice', { rule })
    case 'range':
      return t.say(
        d.variant === 'down' ? 'fn.domain.prompt.range-max' : 'fn.domain.prompt.range-min',
        {
          rule,
        },
      )
    case 'range-choice':
      return t.say('fn.domain.prompt.range-choice', { rule })
  }
}

function hints(d: FnDomainData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'excluded':
      return [
        t.say('fn.domain.hint.den'),
        t.say('fn.domain.hint.solve', { eq: E.eq(linear(d), E.num(0)) }),
      ]
    case 'boundary': {
      const rad = d.variant === 'min' ? linear(d) : E.sum([E.num(d.n), E.term(-d.m, x)])
      return [
        t.say('fn.domain.hint.rad'),
        t.say('fn.domain.hint.solve-rel', { r: E.rel(rad, '≥', E.num(0)) }),
      ]
    }
    case 'choice':
      return [
        t.say('fn.domain.hint.dangers'),
        d.variant === 'two'
          ? t.say('fn.domain.hint.two', {
              eq: E.eq(E.sum([E.pow(x, 2), constant(-d.n * d.n)]), E.num(0)),
            })
          : t.say(`fn.domain.hint.${d.variant}`),
      ]
    case 'range':
      return [
        t.say(d.variant === 'root' ? 'fn.domain.hint.root' : 'fn.domain.hint.square'),
        t.say('fn.domain.hint.vertex', {
          part:
            d.variant === 'root'
              ? E.fn('sqrt', E.sum([x, constant(-d.n)]))
              : E.pow(E.group(E.sum([x, constant(-d.n)])), 2),
        }),
      ]
    case 'range-choice':
      return [
        t.say(
          d.variant === 'square'
            ? 'fn.domain.hint.square'
            : d.variant === 'sqrt'
              ? 'fn.domain.hint.root'
              : 'fn.domain.hint.recip',
        ),
        t.say('fn.domain.hint.add', { k: d.k }),
      ]
  }
}

export const fnDomainGenerator = defineGenerator({
  id: 'fn.domain.basic',
  skill: 'fn.domain',
  levels: LEVELS,
  generate(level, rng): FnDomainData {
    for (let attempt = 0; attempt < 300; attempt++) {
      const d = candidate(level.stage, rng)
      if (fits(d, level).length === 0) return d
    }
    return FALLBACK[level.stage]
  },
  check: (d: FnDomainData, level) => fits(d, level),
  answer,
  bugs: bugList,
  render(d, t) {
    if (isChoice(d)) {
      return {
        ...prompt(d, t),
        input: { kind: 'choice', options: rotate(options(d, t), d.rot).map((o) => o.said.text) },
      }
    }
    return {
      ...prompt(d, t),
      input: { kind: 'number', keypad: 'signed', before: `${t.math(x)} =` },
    }
  },
  explain,
  hints,
  feedback(tag, d, t) {
    switch (tag) {
      case TAG.sign: {
        const expr =
          d.form === 'choice'
            ? E.sum([x, constant(-d.n)])
            : d.variant === 'max'
              ? E.sum([E.num(d.n), E.term(-d.m, x)])
              : linear(d)
        return t.say('fn.domain.feedback.sign-flipped', { eq: E.eq(expr, E.num(0)) })
      }
      case TAG.coef:
        return t.say('fn.domain.feedback.coefficient-ignored', {
          m: d.m,
          eq: E.eq(x, E.frac(E.num(d.n), E.num(d.m))),
          v: boundary(d),
        })
      case TAG.strict:
        if (d.form === 'range-choice')
          return t.say('fn.domain.feedback.strict-weak-range', { k: d.k })
        return d.variant === 'strict'
          ? t.say('fn.domain.feedback.strict-weak-den', { b: d.n })
          : t.say('fn.domain.feedback.strict-weak-root', { b: d.n })
      case TAG.vertex:
        return t.say('fn.domain.feedback.vertex-x', {
          h: d.n,
          eq: E.eq(E.apply('f', E.num(d.n)), E.num(d.k)),
        })
      default:
        return undefined
    }
  },
})
