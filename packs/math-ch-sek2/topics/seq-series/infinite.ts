/**
 * seq.geom.infinite.basic (theory.md section 4): infinite geometric series.
 *
 * L1 a₁ whole, q = 1/2, 1/3, 1/4; L2 q negative or a decimal (8 − 4 + 2 − …, 9 + 0.9 + 0.09 + …);
 * L3 "converges? If so, to what?" as a choice with the values and "diverges", q in {−2, −1, 1/2, 1,
 * 3/2, −3/4}; L4 repeating decimals as fractions (0.777…, 0.2727…, 0.1666…); L5 a bouncing ball's
 * total distance, a₁ from the sum, and nested squares or triangles (total area).
 */
import {
  E,
  R,
  rat,
  type AnswerSpec,
  type AnswerValue,
  type Expr,
  type Rational,
  type Rng,
} from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  localized,
  mathRich,
  type BugDef,
  type LevelDef,
  type Prompt,
  type Rich,
  type Said,
  type Step,
  type Toolkit,
  rotate,
} from '@openmathesis/pack-sdk'
import { A, fx, m, nx, plusList, rotatedIndex, say } from './shared.ts'

type Form = 'basic' | 'converge' | 'decimal' | 'bounce' | 'first' | 'area'

export interface SeqGeomInfiniteData {
  readonly form: Form
  /** First term (decimal: of the repeating tail; bounce: the drop height; area: the first area). */
  readonly a1: Rational
  readonly q: Rational
  /** decimal: the digit before the period (mixed), or −1. */
  readonly pre: number
  /** decimal: the repeating digits. */
  readonly period: string
  /** area: the figure. */
  readonly shape: 'square' | 'triangle'
  /** converge: rotation of the options. */
  readonly rot: number
}

interface InfiniteLevel extends LevelDef {
  readonly stage: 1 | 2 | 3 | 4 | 5
}

const LEVELS: readonly InfiniteLevel[] = [
  {
    b: -1.2,
    stage: 1,
    names: localized(
      'q = 1/2, 1/3, 1/4',
      'q = 1/2, 1/3, 1/4',
      'q = 1/2, 1/3, 1/4',
      'q = 1/2, 1/3, 1/4',
      'q = 1/2, 1/3, 1/4',
    ),
  },
  {
    b: -0.5,
    stage: 2,
    names: localized(
      'Negatives q, q als Dezimalzahl',
      'q négatif, q en nombre décimal',
      'q negativo, q come numero decimale',
      'Negative q, q as a decimal',
      'q negativ, q sco dumber decimal',
    ),
  },
  {
    b: 0.1,
    stage: 3,
    names: localized(
      'Konvergent oder divergent?',
      'Convergente ou divergente ?',
      'Convergente o divergente?',
      'Convergent or divergent?',
      'Convergenta u divergenta?',
    ),
  },
  {
    b: 0.7,
    stage: 4,
    names: localized(
      'Periodische Dezimalzahlen',
      'Nombres décimaux périodiques',
      'Numeri decimali periodici',
      'Repeating decimals',
      'Dumbers decimals periodics',
    ),
  },
  {
    b: 1.3,
    stage: 5,
    names: localized(
      'Ball, Flächen, a₁ aus der Summe',
      'Balle, aires, a₁ à partir de la somme',
      'Palla, aree, a₁ dalla somma',
      'Ball, areas, a₁ from the sum',
      'Balla, surfatschas, a₁ ord la summa',
    ),
  },
]

const TAG = {
  sign: 'seq.geom.infinite.sign-q',
  diverges: 'seq.geom.infinite.diverges-anyway',
  first: 'seq.geom.infinite.first-term-missed',
  bounce: 'seq.geom.infinite.bounce-down-only',
} as const

const ONE = rat(1)
const base = { pre: -1, period: '', shape: 'square' as const, rot: 0 }

const converges = (q: Rational) => R.compare(R.abs(q), ONE) < 0
/** a₁ / (1 − q). */
const limit = (a1: Rational, q: Rational) => R.div(a1, R.sub(ONE, q))
/** a₁ / (1 + q). */
const signWrong = (a1: Rational, q: Rational) => R.div(a1, R.add(ONE, q))
/** a₁q / (1 − q). */
const firstMissed = (a1: Rational, q: Rational) => R.div(R.mul(a1, q), R.sub(ONE, q))

function candidate(stage: InfiniteLevel['stage'], rng: Rng): SeqGeomInfiniteData {
  switch (stage) {
    case 1: {
      const q = rng.pick([rat(1, 2), rat(1, 3), rat(1, 4)])
      return { ...base, form: 'basic', a1: rat(rng.int(1, 12) * q.d * q.d), q }
    }
    case 2: {
      const pick = rng.pick(['-1/2', '-1/3', '-1/4', '0.1', '0.2', '0.4'] as const)
      const table = {
        '-1/2': [rat(-1, 2), 4],
        '-1/3': [rat(-1, 3), 9],
        '-1/4': [rat(-1, 4), 16],
        '0.1': [rat(1, 10), 9],
        '0.2': [rat(1, 5), 4],
        '0.4': [rat(2, 5), 6],
      } as const
      const [q, unit] = table[pick]
      return { ...base, form: 'basic', a1: rat(rng.int(1, 10) * unit), q }
    }
    case 3: {
      const pick = rng.pick(['-2', '-1', '1/2', '1', '3/2', '-3/4'] as const)
      const table = {
        '-2': [rat(-2), 3],
        '-1': [rat(-1), 2],
        '1/2': [rat(1, 2), 4],
        '1': [rat(1), 3],
        '3/2': [rat(3, 2), 4],
        '-3/4': [rat(-3, 4), 16],
      } as const
      const [q, unit] = table[pick]
      return {
        ...base,
        form: 'converge',
        a1: rat(rng.int(1, 3) * unit),
        q,
        rot: rng.int(0, 3),
      }
    }
    case 4: {
      const family = rng.pick(['one', 'two', 'mixed'] as const)
      if (family === 'one') {
        const dgt = rng.int(1, 8)
        return { ...base, form: 'decimal', a1: rat(dgt, 10), q: rat(1, 10), period: String(dgt) }
      }
      if (family === 'two') {
        const a = rng.int(0, 9)
        const b = rng.int(0, 9)
        const period = `${a}${b}`
        return { ...base, form: 'decimal', a1: rat(10 * a + b, 100), q: rat(1, 100), period }
      }
      const pre = rng.int(1, 9)
      const b = rng.int(1, 9)
      return {
        ...base,
        form: 'decimal',
        a1: rat(b, 100),
        q: rat(1, 10),
        pre,
        period: String(b),
      }
    }
    case 5: {
      const form = rng.pick(['bounce', 'first', 'area'] as const)
      if (form === 'bounce') {
        return {
          ...base,
          form,
          a1: rat(rng.pick([1, 2, 3, 4, 5, 6, 8, 10])),
          q: rng.pick([rat(1, 2), rat(2, 3), rat(3, 4), rat(3, 5), rat(4, 5)]),
        }
      }
      if (form === 'first') {
        return {
          ...base,
          form,
          a1: rat(rng.int(1, 20)),
          q: rng.pick([rat(1, 2), rat(1, 3), rat(1, 4), rat(2, 3), rat(3, 4), rat(1, 5)]),
        }
      }
      if (rng.chance(0.5)) {
        const side = rng.int(2, 10)
        return { ...base, form, a1: rat(side * side), q: rat(1, 2), shape: 'square' }
      }
      return { ...base, form, a1: rat(3 * rng.int(2, 24)), q: rat(1, 4), shape: 'triangle' }
    }
  }
}

const FORMS: Record<InfiniteLevel['stage'], readonly Form[]> = {
  1: ['basic'],
  2: ['basic'],
  3: ['converge'],
  4: ['decimal'],
  5: ['bounce', 'first', 'area'],
}

/** The value of a repeating decimal. */
function decimalValue(d: SeqGeomInfiniteData): Rational {
  const tail = limit(d.a1, d.q)
  return d.pre >= 0 ? R.add(rat(d.pre, 10), tail) : tail
}

/** The sum the student is asked for (undefined for a divergent series). */
function answerValue(d: SeqGeomInfiniteData): Rational | undefined {
  switch (d.form) {
    case 'basic':
    case 'area':
      return limit(d.a1, d.q)
    case 'converge':
      return converges(d.q) ? limit(d.a1, d.q) : undefined
    case 'decimal':
      return decimalValue(d)
    case 'bounce':
      return R.add(d.a1, R.mul(rat(2), firstMissed(d.a1, d.q)))
    case 'first':
      return d.a1
  }
}

/** The given sum s in a "first" item. */
const givenSum = (d: SeqGeomInfiniteData) => limit(d.a1, d.q)

function fits(d: SeqGeomInfiniteData, level: InfiniteLevel): string[] {
  const p: string[] = []
  if (!FORMS[level.stage].includes(d.form)) p.push(`form ${d.form} not in the level`)
  if (R.sign(d.a1) <= 0) p.push('a positive first term')
  switch (level.stage) {
    case 1:
      if (!(d.q.n === 1 && d.q.d >= 2 && d.q.d <= 4)) p.push('q = 1/2, 1/3 or 1/4')
      if (!R.isInteger(d.a1)) p.push('a₁ whole')
      break
    case 2:
      if (!(R.sign(d.q) < 0 || R.decimalPlaces(d.q) !== undefined) || !converges(d.q))
        p.push('q negative or a decimal, |q| < 1')
      break
    case 3:
      if (![-2, -1, 0.5, 1, 1.5, -0.75].includes(R.toNumber(d.q))) p.push('q in the L3 list')
      break
    case 4:
      if (d.period === '' || /^(\d)\1*$/.test(d.period) !== (d.period.length === 1))
        p.push('a period of one digit, or two different digits')
      if (d.period === '9' || d.period === '0') p.push('no period 0 or 9')
      if (d.pre >= 0 && String(d.pre) === d.period)
        p.push('the digit before differs from the period')
      break
    case 5:
      if (!converges(d.q) || R.sign(d.q) <= 0) p.push('0 < q < 1')
      break
  }
  const v = answerValue(d)
  if (v !== undefined && (v.d > 100 || R.toNumber(v) > 1000)) p.push('a short value')
  return p
}

/** Answer as a number when whole, as a fraction otherwise. */
const value = (v: Rational): AnswerValue =>
  R.isInteger(v) ? { kind: 'number', value: v } : { kind: 'fraction', value: v }

/** A bug value, left out when it is a negative non-whole fraction (validator round trip). */
const bugValue = (v: Rational): AnswerValue | undefined =>
  R.sign(v) < 0 && !R.isInteger(v) ? undefined : value(v)

const bug = (tag: string, v: Rational | undefined): BugDef | undefined => {
  const answer = v === undefined ? undefined : bugValue(v)
  return answer ? { tag, answer } : undefined
}

interface Option {
  readonly v?: Rational
  readonly tag?: string
}

/** Choice options in their original order (the first is right), with the tag of each. */
function options(d: SeqGeomInfiniteData): Option[] {
  const list: Option[] = []
  const conv = converges(d.q)
  list.push(conv ? { v: limit(d.a1, d.q) } : {})
  if (conv) list.push({})
  if (!conv && !R.eq(d.q, ONE)) list.push({ v: limit(d.a1, d.q), tag: TAG.diverges })
  if (!R.eq(d.q, rat(-1))) list.push({ v: signWrong(d.a1, d.q), tag: TAG.sign })
  if (!R.eq(d.q, ONE)) list.push({ v: firstMissed(d.a1, d.q), tag: TAG.first })
  for (const f of [R.mul(d.a1, rat(2)), d.a1, R.neg(d.a1), R.mul(d.a1, rat(3))]) list.push({ v: f })
  const out: Option[] = []
  for (const o of list) {
    if (
      out.some((p) => (p.v === undefined ? o.v === undefined : o.v !== undefined && R.eq(p.v, o.v)))
    )
      continue
    out.push(o)
    if (out.length === 4) break
  }
  return out
}

function bugList(d: SeqGeomInfiniteData): BugDef[] {
  switch (d.form) {
    case 'converge':
      return options(d).flatMap((o, i) =>
        o.tag
          ? [{ tag: o.tag, answer: { kind: 'choice' as const, index: rotatedIndex(i, 4, d.rot) } }]
          : [],
      )
    case 'basic':
    case 'area': {
      const v = limit(d.a1, d.q)
      return distinctBugs(value(v), [
        bug(TAG.sign, signWrong(d.a1, d.q)),
        bug(TAG.first, firstMissed(d.a1, d.q)),
      ])
    }
    case 'decimal': {
      const pre = d.pre >= 0 ? rat(d.pre, 10) : rat(0)
      return distinctBugs(value(decimalValue(d)), [
        bug(TAG.first, R.add(pre, firstMissed(d.a1, d.q))),
        bug(TAG.sign, R.add(pre, signWrong(d.a1, d.q))),
      ])
    }
    case 'bounce':
      return distinctBugs(value(answerValue(d) ?? ONE), [bug(TAG.bounce, limit(d.a1, d.q))])
    case 'first': {
      const s = givenSum(d)
      return distinctBugs(value(d.a1), [
        bug(TAG.first, R.div(R.mul(s, R.sub(ONE, d.q)), d.q)),
        bug(TAG.sign, R.mul(s, R.add(ONE, d.q))),
      ])
    }
  }
}

const shownTerms = (d: SeqGeomInfiniteData, count = 3) =>
  Array.from({ length: count }, (_, i) => R.mul(d.a1, R.pow(d.q, i)))

/** 0.7777… or 0.16666… in the locale's notation. */
function repeating(d: SeqGeomInfiniteData, t: Toolkit): Said {
  const digits = (d.pre >= 0 ? String(d.pre) : '') + d.period.repeat(d.period.length === 1 ? 5 : 3)
  const sep = t.notation.decimal === ',' ? '{,}' : '.'
  return {
    text: mathRich(`0${sep}${digits}\\ldots`),
    spoken: [
      t.speak(0),
      t.msg('seq.series.w.point'),
      ...digits.split('').map((c) => t.speak(Number(c))),
      t.msg('seq.series.w.etc'),
    ].join(' '),
  }
}

/** q as written: a decimal for 0.1, 0.2, 0.4, a fraction otherwise. */
const qx = (q: Rational): Expr => (q.d === 5 || q.d === 10 ? nx(q) : E.fractionExpr(q))
/** 1 − q, a negative q in brackets. */
const one = (q: Rational) => E.add(E.num(1), E.neg(q.n < 0 ? E.group(qx(q)) : qx(q)))
/** The first term of a repeating decimal's series as digits over 10 or 100 (not reduced). */
const rawA1 = (d: SeqGeomInfiniteData): Expr =>
  E.frac(Number(d.period), E.num(d.pre < 0 && d.period.length === 1 ? 10 : 100))
const limitEq = (a1: Rational, q: Rational) => E.eq(E.v('s'), E.frac(nx(a1), one(q)))

function limitSteps(t: Toolkit, a1: Rational, q: Rational): Step[] {
  return [
    say(t, 'seq.geom.infinite.step.check', { q: m(t, E.eq(E.v('q'), qx(q))) }),
    say(t, 'seq.geom.infinite.step.formula', {
      eq: m(t, limitEq(a1, q)),
      v: m(t, E.fractionExpr(limit(a1, q))),
    }),
  ]
}

function explain(d: SeqGeomInfiniteData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'basic':
      return [
        say(t, 'seq.geom.infinite.step.read', {
          a1: m(t, E.eq(A(1), nx(d.a1))),
          q: m(t, E.eq(E.v('q'), E.divide(fx(R.mul(d.a1, d.q)), fx(d.a1)))),
          v: m(t, qx(d.q)),
        }),
        ...limitSteps(t, d.a1, d.q),
      ]
    case 'converge':
      return converges(d.q)
        ? [
            say(t, 'seq.geom.infinite.step.read-q', { q: m(t, E.eq(E.v('q'), qx(d.q))) }),
            ...limitSteps(t, d.a1, d.q),
          ]
        : [
            say(t, 'seq.geom.infinite.step.read-q', { q: m(t, E.eq(E.v('q'), qx(d.q))) }),
            say(
              t,
              R.eq(d.q, ONE)
                ? 'seq.geom.infinite.step.diverges-one'
                : R.eq(d.q, rat(-1))
                  ? 'seq.geom.infinite.step.diverges-minus-one'
                  : 'seq.geom.infinite.step.diverges',
              { a1: m(t, nx(d.a1)) },
            ),
          ]
    case 'decimal': {
      const tail = plusList(t, shownTerms(d), undefined, shownTerms(d, 4)[3])
      const steps: Step[] = []
      if (d.pre >= 0) {
        steps.push(
          say(t, 'seq.geom.infinite.step.decimal-split', {
            x: repeating(d, t),
            pre: m(t, nx(rat(d.pre, 10))),
            tail,
          }),
        )
      } else {
        steps.push(say(t, 'seq.geom.infinite.step.decimal-sum', { x: repeating(d, t), tail }))
      }
      steps.push(
        say(t, 'seq.geom.infinite.step.decimal-a1q', {
          a1: m(t, E.eq(A(1), rawA1(d))),
          q: m(t, E.eq(E.v('q'), E.fractionExpr(d.q))),
        }),
        say(t, 'seq.geom.infinite.step.formula', {
          eq: m(t, E.eq(E.v('s'), E.frac(rawA1(d), one(d.q)))),
          v: m(t, E.fractionExpr(limit(d.a1, d.q))),
        }),
      )
      if (d.pre >= 0)
        steps.push(
          say(t, 'seq.geom.infinite.step.decimal-add', {
            eq: m(
              t,
              E.eq(
                E.add(E.fractionExpr(rat(d.pre, 10)), E.fractionExpr(limit(d.a1, d.q))),
                E.fractionExpr(decimalValue(d)),
              ),
            ),
          }),
        )
      return steps
    }
    case 'bounce': {
      const up = R.mul(R.mul(rat(2), d.a1), d.q)
      return [
        say(t, 'seq.geom.infinite.step.bounce-split', {
          h: d.a1,
          up: m(t, nx(up)),
          q: m(t, qx(d.q)),
        }),
        say(t, 'seq.geom.infinite.step.formula', {
          eq: m(t, E.eq(E.v('s'), E.frac(nx(up), one(d.q)))),
          v: m(t, nx(firstMissed(R.mul(rat(2), d.a1), d.q))),
        }),
        say(t, 'seq.geom.infinite.step.bounce-total', {
          eq: m(t, E.add(nx(d.a1), nx(R.mul(rat(2), firstMissed(d.a1, d.q))))),
          v: m(t, nx(answerValue(d) ?? ONE)),
        }),
      ]
    }
    case 'first':
      return [
        say(t, 'seq.geom.infinite.step.first-eq', {
          eq: m(t, E.eq(nx(givenSum(d)), E.frac(A(1), one(d.q)))),
        }),
        say(t, 'seq.geom.infinite.step.first-solve', {
          eq: m(t, E.eq(A(1), E.mul(fx(givenSum(d)), E.group(one(d.q))))),
          v: m(t, nx(d.a1)),
        }),
      ]
    case 'area':
      return [
        say(t, `seq.geom.infinite.step.area-${d.shape}`, { a: d.a1, q: m(t, qx(d.q)) }),
        say(t, 'seq.geom.infinite.step.area-sum', {
          sum: plusList(t, shownTerms(d), undefined, shownTerms(d, 4)[3]),
        }),
        say(t, 'seq.geom.infinite.step.formula', {
          eq: m(t, E.eq(E.v('s'), E.frac(nx(d.a1), one(d.q)))),
          v: m(t, nx(limit(d.a1, d.q))),
        }),
      ]
  }
}

function prompt(d: SeqGeomInfiniteData, t: Toolkit): Said {
  switch (d.form) {
    case 'basic':
      return say(t, 'seq.geom.infinite.prompt.basic', {
        sum: plusList(t, shownTerms(d), undefined, shownTerms(d, 4)[3]),
      })
    case 'converge':
      return say(t, 'seq.geom.infinite.prompt.converge', {
        sum: plusList(t, shownTerms(d), undefined, shownTerms(d, 4)[3]),
      })
    case 'decimal':
      return say(t, 'seq.geom.infinite.prompt.decimal', { x: repeating(d, t) })
    case 'bounce':
      return say(t, 'seq.geom.infinite.prompt.bounce', { h: d.a1, q: m(t, qx(d.q)) })
    case 'first':
      return say(t, 'seq.geom.infinite.prompt.first', {
        q: m(t, E.eq(E.v('q'), qx(d.q))),
        s: m(t, nx(givenSum(d))),
        a1: m(t, A(1)),
      })
    case 'area':
      return say(t, `seq.geom.infinite.prompt.area-${d.shape}`, { a: d.a1 })
  }
}

function hints(d: SeqGeomInfiniteData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'basic':
    case 'converge':
      return [
        say(t, 'seq.geom.infinite.hint.q'),
        say(t, 'seq.geom.infinite.hint.formula', {
          eq: m(t, E.eq(E.v('s'), E.frac(A(1), E.add(E.num(1), E.neg(E.v('q')))))),
        }),
      ]
    case 'decimal':
      return [
        say(
          t,
          d.pre >= 0 ? 'seq.geom.infinite.hint.decimal-split' : 'seq.geom.infinite.hint.decimal',
          {
            tail: plusList(t, shownTerms(d), undefined, shownTerms(d, 4)[3]),
          },
        ),
        say(t, 'seq.geom.infinite.hint.decimal-q', { q: m(t, E.fractionExpr(d.q)) }),
      ]
    case 'bounce':
      return [
        say(t, 'seq.geom.infinite.hint.bounce'),
        say(t, 'seq.geom.infinite.hint.bounce-up', { up: m(t, nx(R.mul(d.a1, d.q))) }),
      ]
    case 'first':
      return [
        say(t, 'seq.geom.infinite.hint.formula', {
          eq: m(t, E.eq(E.v('s'), E.frac(A(1), E.add(E.num(1), E.neg(E.v('q')))))),
        }),
        say(t, 'seq.geom.infinite.hint.first'),
      ]
    case 'area':
      return [
        say(t, `seq.geom.infinite.hint.area-${d.shape}`),
        say(t, 'seq.geom.infinite.hint.formula', {
          eq: m(t, E.eq(E.v('s'), E.frac(A(1), E.add(E.num(1), E.neg(E.v('q')))))),
        }),
      ]
  }
}

function optionText(o: Option, t: Toolkit): Rich {
  return o.v === undefined ? t.msg('seq.geom.infinite.option.diverges') : t.math(nx(o.v))
}

/** One checked problem per stage, for when sampling finds none. */
const FALLBACK: Readonly<Record<(typeof LEVELS)[number]['stage'], SeqGeomInfiniteData>> = {
  1: {
    pre: -1,
    period: '',
    shape: 'square',
    rot: 0,
    form: 'basic',
    a1: { n: 36, d: 1 },
    q: { n: 1, d: 3 },
  },
  2: {
    pre: -1,
    period: '',
    shape: 'square',
    rot: 0,
    form: 'basic',
    a1: { n: 48, d: 1 },
    q: { n: -1, d: 4 },
  },
  3: {
    pre: -1,
    period: '',
    shape: 'square',
    rot: 1,
    form: 'converge',
    a1: { n: 9, d: 1 },
    q: { n: 1, d: 1 },
  },
  4: {
    pre: 5,
    period: '6',
    shape: 'square',
    rot: 0,
    form: 'decimal',
    a1: { n: 3, d: 50 },
    q: { n: 1, d: 10 },
  },
  5: {
    pre: -1,
    period: '',
    shape: 'square',
    rot: 0,
    form: 'first',
    a1: { n: 13, d: 1 },
    q: { n: 1, d: 5 },
  },
}

export const seqGeomInfiniteGenerator = defineGenerator({
  id: 'seq.geom.infinite.basic',
  skill: 'seq.geom.infinite',
  levels: LEVELS,
  candidate: (level, rng): SeqGeomInfiniteData => candidate(level.stage, rng),
  fallback: (level) => FALLBACK[level.stage],
  attempts: 300,
  check: (d: SeqGeomInfiniteData, level) => fits(d, level),
  answer: (d): AnswerSpec => {
    if (d.form === 'converge')
      return { kind: 'choice', count: 4, correct: rotatedIndex(0, 4, d.rot) }
    const v = answerValue(d) ?? ONE
    if (d.form === 'decimal') return { kind: 'fraction', value: v, reduced: true, mixed: 'forbid' }
    return R.isInteger(v)
      ? { kind: 'number', value: v }
      : { kind: 'fraction', value: v, mixed: 'allow' }
  },
  bugs: bugList,
  render(d, t): Prompt {
    if (d.form === 'converge') {
      return {
        ...prompt(d, t),
        input: { kind: 'choice', options: rotate(options(d), d.rot).map((o) => optionText(o, t)) },
      }
    }
    const v = answerValue(d) ?? ONE
    const unit =
      d.form === 'bounce' ? { text: 'm' } : d.form === 'area' ? { text: 'cm²' } : undefined
    const before = d.form === 'first' ? `${t.math(A(1))} =` : `${t.math(E.v('s'))} =`
    if (d.form === 'decimal') return { ...prompt(d, t), input: { kind: 'fraction' } }
    if (R.isInteger(v))
      return { ...prompt(d, t), input: { kind: 'number', before, ...(unit ? { unit } : {}) } }
    return { ...prompt(d, t), input: { kind: 'fraction', before, ...(unit ? { unit } : {}) } }
  },
  explain,
  hints,
  feedback(tag, d, t) {
    switch (tag) {
      case TAG.sign:
        if (d.form === 'converge' && !converges(d.q))
          return say(t, 'seq.geom.infinite.feedback.diverges-anyway', {
            q: m(t, E.eq(E.v('q'), qx(d.q))),
          })
        return say(t, 'seq.geom.infinite.feedback.sign-q', {
          q: m(t, E.eq(E.v('q'), qx(d.q))),
          eq: m(t, E.eq(one(d.q), nx(R.sub(ONE, d.q)))),
        })
      case TAG.diverges:
        return say(t, 'seq.geom.infinite.feedback.diverges-anyway', {
          q: m(t, E.eq(E.v('q'), qx(d.q))),
        })
      case TAG.first:
        if (d.form === 'converge' && !converges(d.q))
          return say(t, 'seq.geom.infinite.feedback.diverges-anyway', {
            q: m(t, E.eq(E.v('q'), qx(d.q))),
          })
        return say(t, 'seq.geom.infinite.feedback.first-term-missed')
      case TAG.bounce:
        return say(t, 'seq.geom.infinite.feedback.bounce-down-only')
      default:
        return undefined
    }
  },
})
