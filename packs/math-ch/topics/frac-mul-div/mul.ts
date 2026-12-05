/**
 * Fraction times fraction (frac.mul, theory.md): the rectangle model first
 * (section 8 B), then "numerator times numerator, denominator times
 * denominator" with reducing crosswise before multiplying, mixed numbers as
 * improper fractions (section 5). Levels of section 3, bug rules of section 6;
 * the size check ("more or less than?") is a choice item.
 */
import { E, gcd, lcm, R, rat, type Expr, type Rational, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  pickPerson,
  type BugDef,
  type LevelDef,
  type Person,
  type Said,
  type Step,
  type Toolkit,
  localized,
} from '@openmathesis/pack-sdk'
import { distinctBugs, fracExpr } from '../../src/lib.ts'
import { relation } from '../frac-equivalent/generators.ts'
import {
  answerFor,
  answerStep,
  cellGrid,
  DENS,
  firstCancel,
  fraction,
  improperOf,
  improperStep,
  inputFor,
  isMixed,
  isProper,
  mixedNumber,
  productSteps,
  qExpr,
  rectScene,
  resultStep,
  validOrder,
  valueExpr,
  valueOf,
  type Frac,
  type Q,
} from './shared.ts'

export type MulForm = 'bare' | 'of' | 'missing' | 'estimate' | 'word'
export type MulStory = 'recipe' | 'chocolate' | 'garden' | 'hike'

/**
 * 'bare': the product of two (or three) factors. 'of': "x of y".
 * 'missing': □ · y = the product as computed, (a·c)/(b·d); the answer is x.
 * 'estimate': is x · y more or less than y? Options in `order`: 0 less,
 * 1 more, 2 the same. 'word': a story with x and y.
 */
export interface MulData {
  readonly form: MulForm
  readonly factors: readonly Q[]
  readonly story: MulStory | null
  readonly person: Person | null
  readonly order: readonly number[]
}

type Stage = 'unit' | 'proper' | 'cancel' | 'mixed' | 'three'

interface MulLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly MulLevel[] = [
  {
    b: -1.2,
    stage: 'unit',
    names: localized(
      'Stammbrüche im Rechteck',
      'Fractions unitaires dans le rectangle',
      'Frazioni unitarie nel rettangolo',
      'Unit fractions in the rectangle',
      'Fracziuns unitaras en il rectangul',
    ),
  },
  {
    b: -0.5,
    stage: 'proper',
    names: localized(
      'Echte Brüche, nichts zu kürzen',
      'Fractions propres, rien à simplifier',
      'Frazioni proprie, niente da semplificare',
      'Proper fractions, nothing to reduce',
      'Fracziuns propras, nagut da scursanir',
    ),
  },
  {
    b: 0.3,
    stage: 'cancel',
    names: localized(
      'Vor dem Ausrechnen kürzen',
      'Simplifier avant de calculer',
      'Semplificare prima di calcolare',
      'Reducing before multiplying',
      'Scursanir avant che quintar',
    ),
  },
  {
    b: 1,
    stage: 'mixed',
    names: localized(
      'Gemischte Zahlen und unechte Brüche',
      'Nombres mixtes et fractions impropres',
      'Numeri misti e frazioni improprie',
      'Mixed numbers and improper fractions',
      'Dumbers maschadads e fracziuns nunpropras',
    ),
  },
  {
    b: 1.5,
    stage: 'three',
    extended: true,
    names: localized(
      'Drei Faktoren und Textaufgaben',
      'Trois facteurs et problèmes',
      'Tre fattori e problemi',
      'Three factors and word problems',
      'Trais facturs e problems cun text',
    ),
  },
]

/** The amounts of each story (section 7): recipe, chocolate bar, garden bed, hike. */
const STORY_X: Readonly<Record<MulStory, readonly Q[]>> = {
  recipe: [fraction(1, 2), fraction(1, 3), fraction(2, 3), fraction(3, 4), fraction(1, 4)],
  chocolate: [fraction(1, 2), fraction(1, 3), fraction(2, 3), fraction(3, 4), fraction(1, 4)],
  garden: [
    fraction(3, 4),
    fraction(2, 3),
    fraction(4, 5),
    mixedNumber(1, 1, 2),
    mixedNumber(2, 1, 2),
  ],
  hike: [
    fraction(1, 3),
    fraction(2, 3),
    fraction(1, 2),
    fraction(2, 5),
    fraction(3, 4),
    fraction(1, 4),
  ],
}
const STORY_Y: Readonly<Record<MulStory, readonly Q[]>> = {
  recipe: [
    fraction(3, 4),
    fraction(1, 2),
    mixedNumber(1, 1, 2),
    mixedNumber(1, 1, 4),
    fraction(3, 5),
  ],
  chocolate: [fraction(3, 4), fraction(1, 2), fraction(2, 3), fraction(5, 6), fraction(3, 8)],
  garden: [fraction(2, 3), fraction(1, 2), fraction(3, 5), fraction(5, 6), mixedNumber(1, 1, 3)],
  hike: [
    mixedNumber(1, 1, 2),
    mixedNumber(2, 1, 2),
    mixedNumber(3, 1, 3),
    mixedNumber(2, 1, 4),
    mixedNumber(3, 1, 2),
  ],
}
const STORIES: readonly MulStory[] = ['recipe', 'chocolate', 'garden', 'hike']
const WITH_PERSON: readonly MulStory[] = ['recipe', 'chocolate']

const sameQ = (a: Q, b: Q) => a.w === b.w && a.n === b.n && a.d === b.d
const resultOf = (d: MulData): Rational =>
  d.factors.map(valueOf).reduce((p, v) => R.mul(p, v), R.ONE)
const lhsOf = (d: MulData): Expr => E.mul(...d.factors.map(qExpr))
const isUnit = (q: Q) => q.w === 0 && q.n === 1
/** A factor as written for this skill: proper or improper reduced fraction, or a mixed number. */
function factorOk(q: Q): boolean {
  if (!DENS.includes(q.d) || q.n < 1 || gcd(q.n, q.d) !== 1) return false
  if (q.w === 0) return q.n !== q.d && q.n <= 4 * q.d
  return q.w >= 1 && q.w <= 4 && q.n < q.d
}

/** The product's whole-number work after reducing crosswise: both parts within 100. */
function workOk(fs: readonly Frac[]): boolean {
  const cn = fs.map((f) => f.n)
  const cd = fs.map((f) => f.d)
  for (let i = 0; i < cn.length; i++)
    for (let j = 0; j < cd.length; j++) {
      if (i === j) continue
      const g = gcd(cn[i]!, cd[j]!)
      cn[i] = cn[i]! / g
      cd[j] = cd[j]! / g
    }
  return cn.reduce((p, v) => p * v, 1) <= 100 && cd.reduce((p, v) => p * v, 1) <= 100
}

function problems(d: MulData, level: MulLevel): string[] {
  const out: string[] = []
  const fs = d.factors
  if (fs.length !== (d.form === 'bare' && level.stage === 'three' ? 3 : 2))
    out.push('number of factors')
  if (!fs.every(factorOk))
    out.push('a factor is not a reduced fraction or mixed number from the list')
  if (out.length > 0) return out
  const F = fs.map(improperOf)
  const v = resultOf(d)
  if (R.eq(v, R.ONE)) out.push('reciprocal pair')
  if (R.compare(v, rat(10)) > 0 || v.d > 100) out.push('result too large')
  if (!workOk(F)) out.push('whole-number work beyond the times tables')
  const hasStory = d.form === 'word'
  if ((d.story !== null) !== hasStory) out.push('only word problems have a story')
  if ((d.person !== null) !== (d.story !== null && WITH_PERSON.includes(d.story)))
    out.push('person')
  if (d.form === 'estimate' ? !validOrder(d.order, 3) : d.order.length > 0) out.push('options')
  if (d.story) {
    if (
      !STORY_X[d.story].some((q) => sameQ(q, fs[0]!)) ||
      !STORY_Y[d.story].some((q) => sameQ(q, fs[1]!))
    )
      out.push('amounts not in the story')
  }
  const [x, y] = fs as [Q, Q]
  const crosswise = firstCancel(F) !== undefined
  const proper = fs.every(isProper)
  switch (level.stage) {
    case 'unit':
      if (!['bare', 'of'].includes(d.form) || !fs.every(isUnit)) out.push('not two unit fractions')
      if (x.d * y.d > 60) out.push('more than 60 cells')
      break
    case 'proper':
      if (!['bare', 'of', 'missing', 'estimate'].includes(d.form)) out.push('form')
      if (!proper || fs.every(isUnit) || crosswise) out.push('not proper or something to reduce')
      if (x.d * y.d > 60) out.push('more than 60 cells')
      break
    case 'cancel':
      if (!['bare', 'of'].includes(d.form)) out.push('form')
      if (!proper || !crosswise) out.push('nothing to reduce crosswise')
      break
    case 'mixed':
      if (!['bare', 'estimate'].includes(d.form)) out.push('form')
      if (proper) out.push('no mixed number or improper fraction')
      if (d.form === 'estimate' && R.compare(valueOf(x), R.ONE) < 0 && !isMixed(y))
        out.push('estimate')
      break
    case 'three':
      if (!['bare', 'word'].includes(d.form)) out.push('form')
      if (d.form === 'bare' && (!proper || !crosswise)) out.push('three proper factors to reduce')
      break
  }
  return out
}

function properFraction(rng: Rng, dens: readonly number[] = DENS): Q {
  const b = rng.pick(dens)
  const options: number[] = []
  for (let a = 1; a < b; a++) if (gcd(a, b) === 1) options.push(a)
  return fraction(rng.pick(options), b)
}

/** A mixed number (wholes 1–`max`) or an improper fraction. */
function aboveOne(rng: Rng, max: number): Q {
  const p = properFraction(rng, [2, 3, 4, 5, 6, 8])
  const w = rng.int(1, max)
  return rng.chance(0.75) ? mixedNumber(w, p.n, p.d) : fraction(w * p.d + p.n, p.d)
}

function candidate(level: MulLevel, rng: Rng): MulData {
  const base = { story: null, person: null, order: [] as number[] }
  const two = (x: Q, y: Q) => [x, y]
  switch (level.stage) {
    case 'unit': {
      const factors = two(fraction(1, rng.pick(DENS)), fraction(1, rng.pick(DENS)))
      return { ...base, form: rng.chance(0.65) ? 'bare' : 'of', factors }
    }
    case 'proper': {
      const factors = two(properFraction(rng), properFraction(rng))
      const r = rng.next()
      if (r < 0.15) return { ...base, form: 'estimate', factors, order: rng.shuffle([0, 1, 2]) }
      return { ...base, form: r < 0.3 ? 'missing' : r < 0.5 ? 'of' : 'bare', factors }
    }
    case 'cancel':
      return {
        ...base,
        form: rng.chance(0.75) ? 'bare' : 'of',
        factors: two(properFraction(rng), properFraction(rng)),
      }
    case 'mixed': {
      const x = aboveOne(rng, 3)
      const r = rng.next()
      if (r < 0.2) {
        // More or less than y? x above 1 makes it more; a proper x of a mixed y makes it less.
        const flip = rng.chance(0.4)
        return {
          ...base,
          form: 'estimate',
          factors: flip
            ? two(properFraction(rng), mixedNumber(rng.int(1, 3), 1, rng.pick([2, 3, 4])))
            : two(x, properFraction(rng)),
          order: rng.shuffle([0, 1, 2]),
        }
      }
      const y = rng.chance(0.35) ? aboveOne(rng, 2) : properFraction(rng)
      return { ...base, form: 'bare', factors: rng.chance(0.25) ? two(y, x) : two(x, y) }
    }
    case 'three': {
      if (rng.chance(0.5)) {
        const story = rng.pick(STORIES)
        return {
          form: 'word',
          factors: two(rng.pick(STORY_X[story]), rng.pick(STORY_Y[story])),
          story,
          person: WITH_PERSON.includes(story) ? pickPerson(rng) : null,
          order: [],
        }
      }
      return {
        ...base,
        form: 'bare',
        factors: [properFraction(rng), properFraction(rng), properFraction(rng)],
      }
    }
  }
}

const FALLBACK: Readonly<Record<Stage, MulData>> = {
  unit: {
    form: 'bare',
    factors: [fraction(1, 2), fraction(1, 3)],
    story: null,
    person: null,
    order: [],
  },
  proper: {
    form: 'bare',
    factors: [fraction(2, 3), fraction(4, 5)],
    story: null,
    person: null,
    order: [],
  },
  cancel: {
    form: 'bare',
    factors: [fraction(3, 4), fraction(2, 3)],
    story: null,
    person: null,
    order: [],
  },
  mixed: {
    form: 'bare',
    factors: [mixedNumber(2, 1, 2), mixedNumber(1, 1, 5)],
    story: null,
    person: null,
    order: [],
  },
  three: {
    form: 'bare',
    factors: [fraction(2, 3), fraction(3, 4), fraction(4, 5)],
    story: null,
    person: null,
    order: [],
  },
}

/** Whether x · y is less (0), more (1) or as much (2) as y. */
const estimateAnswer = (d: MulData): number => {
  const c = R.compare(valueOf(d.factors[0]!), R.ONE)
  return c < 0 ? 0 : c > 0 ? 1 : 2
}

const ESTIMATE_OPTIONS = ['less', 'more', 'same'] as const

function estimateOption(t: Toolkit, d: MulData, base: number): Said {
  return t.say(`frac.mul.option.${ESTIMATE_OPTIONS[base]!}`, { y: qExpr(d.factors[1]!) })
}

function bugsOf(d: MulData): BugDef[] {
  if (d.form === 'estimate') {
    return estimateAnswer(d) === 0
      ? [{ tag: 'frac.mul.makes-bigger', answer: { kind: 'choice', index: d.order.indexOf(1) } }]
      : []
  }
  if (d.form === 'missing' || d.factors.length !== 2) return []
  const [x, y] = d.factors as [Q, Q]
  const [X, Y] = [improperOf(x), improperOf(y)]
  const L = lcm(X.d, Y.d)
  const parts = rat(x.n * y.n, x.d * y.d)
  let separate: Rational | undefined
  if (isMixed(x) && isMixed(y)) separate = R.add(rat(x.w * y.w), parts)
  else if (isMixed(x) && isProper(y)) separate = R.add(rat(x.w), parts)
  else if (isMixed(y) && isProper(x)) separate = R.add(rat(y.w), parts)
  return distinctBugs({ kind: 'fraction', value: resultOf(d) }, [
    {
      tag: 'frac.mul.common-den-kept',
      answer: { kind: 'fraction', value: rat(((X.n * L) / X.d) * ((Y.n * L) / Y.d), L) },
    },
    { tag: 'frac.mul.inverted', answer: { kind: 'fraction', value: rat(X.n * Y.d, X.d * Y.n) } },
    separate
      ? { tag: 'frac.mul.mixed-separately', answer: { kind: 'fraction', value: separate } }
      : undefined,
  ])
}

/** □ · y = p as math, p the product as computed: (a·c)/(b·d). */
function missingSaid(t: Toolkit, d: MulData): Said {
  const [x, y] = d.factors as [Q, Q]
  const one = t.latex(E.num(1))
  const right = t.latex(qExpr(y))
  const whole = t.latex(E.mul(E.num(1), qExpr(y)))
  const times = whole.slice(one.length, whole.length - right.length)
  return {
    text: `$\\square${times}${right} = ${t.latex(fracExpr(x.n * y.n, x.d * y.d))}$`,
    spoken: '',
  }
}

const storyArgs = (d: MulData) => ({
  ...(d.person ? { name: d.person.name, gender: d.person.gender } : {}),
  x: qExpr(d.factors[0]!),
  y: qExpr(d.factors[1]!),
})

/** The rectangle steps (levels 1 and 2): shade, then count the cells. */
function rectSteps(t: Toolkit, x: Frac, y: Frac, lhs: Expr): Step[] {
  const grid = cellGrid(x, y)
  return [
    {
      ...t.say('frac.mul.step.rect', { x: fracExpr(x.n, x.d), y: fracExpr(y.n, y.d) }),
      scene: rectScene(x, y, null),
    },
    {
      ...t.say('frac.mul.step.cells', {
        b: x.d,
        d: y.d,
        cells: x.d * y.d,
        both: x.n * y.n,
        eq: E.eq(lhs, fracExpr(x.n * y.n, x.d * y.d)),
      }),
      scene: grid ?? rectScene(x, y, `${x.n * y.n}/${x.d * y.d}`),
    },
  ]
}

export const mulGenerator = defineGenerator({
  id: 'frac.mul.basic',
  skill: 'frac.mul',
  levels: LEVELS,
  generate(level, rng): MulData {
    for (let i = 0; i < 400; i++) {
      const data = candidate(level, rng)
      if (problems(data, level).length === 0) return data
    }
    return FALLBACK[level.stage]
  },
  check: problems,
  answer(d) {
    if (d.form === 'estimate')
      return { kind: 'choice', count: 3, correct: d.order.indexOf(estimateAnswer(d)) }
    if (d.form === 'missing') return answerFor(valueOf(d.factors[0]!))
    return answerFor(resultOf(d))
  },
  bugs: bugsOf,
  render(d, t) {
    const v = resultOf(d)
    const [x, y] = d.factors as [Q, Q]
    const unit = d.factors.every(isUnit) && d.factors.length === 2
    const scenes = unit ? { scenes: [rectScene(improperOf(x), improperOf(y), '?')] } : {}
    switch (d.form) {
      case 'estimate':
        return {
          ...t.say('frac.mul.prompt.estimate', { expr: lhsOf(d), y: qExpr(y) }),
          input: { kind: 'choice', options: d.order.map((b) => estimateOption(t, d, b).text) },
        }
      case 'missing':
        return {
          ...t.say('frac.mul.prompt.missing', {
            eq: missingSaid(t, d),
            y: qExpr(y),
            p: fracExpr(x.n * y.n, x.d * y.d),
          }),
          input: inputFor(valueOf(x)),
        }
      case 'of':
        return {
          ...t.say('frac.mul.prompt.of', { x: qExpr(x), y: qExpr(y) }),
          ...scenes,
          input: inputFor(v),
        }
      case 'word':
        return { ...t.say(`frac.mul.prompt.${d.story!}`, storyArgs(d)), input: inputFor(v) }
      default:
        return { ...t.say('common.calculate', { expr: lhsOf(d) }), ...scenes, input: inputFor(v) }
    }
  },
  explain(d, t) {
    const v = resultOf(d)
    const lhs = lhsOf(d)
    const [x, y] = d.factors as [Q, Q]
    const steps: Step[] = []
    if (d.form === 'missing') {
      const p = { n: x.n * y.n, d: x.d * y.d }
      steps.push(
        t.say('frac.mul.step.missing', {
          c: y.n,
          p: p.n,
          d: y.d,
          q: p.d,
          num: E.eq(E.divide(E.num(p.n), E.num(y.n)), E.num(x.n)),
          den: E.eq(E.divide(E.num(p.d), E.num(y.d)), E.num(x.d)),
        }),
        t.say('frac.mul-div.step.check', { eq: E.eq(lhs, fracExpr(p.n, p.d)) }),
        t.say('frac.mul.step.missing-result', { x: qExpr(x) }),
      )
      return steps
    }
    if (d.form === 'estimate') {
      const less = estimateAnswer(d) === 0
      steps.push(
        t.say(less ? 'frac.mul.step.estimate-less' : 'frac.mul.step.estimate-more', {
          x: qExpr(x),
          y: qExpr(y),
          rel: relation(t, lhs, less ? 'lt' : 'gt', qExpr(y)),
        }),
        t.say('frac.mul.step.estimate-exact', { eq: E.eq(lhs, valueExpr(v)) }),
        answerStep(t, estimateOption(t, d, estimateAnswer(d))),
      )
      return steps
    }
    if (d.form === 'word') {
      steps.push(
        d.story === 'garden'
          ? t.say('frac.mul.step.word-area', { expr: lhs })
          : t.say('frac.mul.step.word-of', { x: qExpr(x), y: qExpr(y), expr: lhs }),
      )
    }
    if (d.form === 'of')
      steps.push(t.say('frac.mul.step.of', { x: qExpr(x), y: qExpr(y), expr: lhs }))
    for (const q of d.factors) if (isMixed(q)) steps.push(improperStep(t, q))
    const F = d.factors.map(improperOf)
    const shown = E.mul(...F.map((f) => fracExpr(f.n, f.d)))
    const rect =
      d.factors.length === 2 &&
      d.factors.every(isProper) &&
      x.d * y.d <= 60 &&
      firstCancel(F) === undefined
    if (rect) {
      steps.push(...rectSteps(t, F[0]!, F[1]!, lhs))
    } else {
      steps.push(...productSteps(t, F, shown).steps)
    }
    steps.push(resultStep(t, lhs, v))
    return steps
  },
  hints(d, t) {
    const [x, y] = d.factors as [Q, Q]
    const F = d.factors.map(improperOf)
    const rule = t.say('frac.mul.hint.rule', {
      expr: E.frac(E.mul(...F.map((f) => E.num(f.n))), E.mul(...F.map((f) => E.num(f.d)))),
    })
    if (d.form === 'estimate') {
      return [
        t.say('frac.mul.hint.estimate', { x: qExpr(x) }),
        t.say('frac.mul.hint.of', { x: qExpr(x), y: qExpr(y) }),
      ]
    }
    if (d.form === 'missing') {
      return [
        t.say('frac.mul.hint.missing'),
        t.say('frac.mul.hint.missing-num', { c: y.n, p: x.n * y.n }),
      ]
    }
    const mixed = d.factors.find(isMixed)
    if (mixed) return [t.say('frac.mul-div.hint.improper', { m: qExpr(mixed) }), rule]
    const cancel = firstCancel(F)
    if (cancel) {
      return [
        t.say('frac.mul.hint.cancel'),
        t.say('frac.mul.hint.cancel-pair', { p: cancel[0], q: cancel[1], g: cancel[2] }),
      ]
    }
    return [t.say('frac.mul.hint.of', { x: qExpr(x), y: qExpr(y) }), rule]
  },
  feedback(tag, d, t) {
    const [x, y] = d.factors as [Q, Q]
    const F = d.factors.map(improperOf)
    const shown = E.mul(...F.map((f) => fracExpr(f.n, f.d)))
    const rule = E.eq(
      shown,
      E.frac(E.mul(...F.map((f) => E.num(f.n))), E.mul(...F.map((f) => E.num(f.d)))),
    )
    switch (tag) {
      case 'frac.mul.common-den-kept':
        return t.say('frac.mul.feedback.common-den-kept', { eq: rule })
      case 'frac.mul.inverted':
        return t.say('frac.mul.feedback.inverted', { y: fracExpr(F[1]!.n, F[1]!.d), eq: rule })
      case 'frac.mul.mixed-separately':
        return t.say('frac.mul.feedback.mixed-separately', { eq: E.eq(lhsOf(d), shown) })
      case 'frac.mul.makes-bigger':
        return t.say('frac.mul.feedback.makes-bigger', { x: qExpr(x), y: qExpr(y) })
      default:
        return undefined
    }
  },
})
