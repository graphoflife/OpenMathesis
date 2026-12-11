/**
 * num.ops.order (theory.md sections 1, 3 stages 1–4, 5 and 6): dot before
 * dash, same rank left to right, long mixed terms, a missing number, and the
 * term that fits a story.
 */
import { E, rat, type AnswerValue, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
  localized,
  distinctBugs,
  numberValue,
} from '@openmathesis/pack-sdk'
import {
  apply,
  depthOf,
  evaluate,
  exprOf,
  fine,
  opExpr,
  reduce,
  reduceSteps,
  seq,
  type Item,
  type Op,
  type Seq,
} from './term.ts'

export const ORDER_GENERATOR = 'num.ops.order.basic'

/** Contexts of theory.md section 7: a bill as products and a sum. */
export type Story = 'pool' | 'eggs' | 'camp' | 'bike' | 'chocolate'

export type OrderData =
  | { readonly form: 'calc'; readonly term: Seq }
  /** Which operation comes first? One option per operation. */
  | { readonly form: 'first'; readonly term: Seq }
  /** a + □ · c = r or a − □ · c = r; the box is asked. */
  | {
      readonly form: 'missing'
      readonly a: number
      readonly op: '+' | '−'
      readonly b: number
      readonly c: number
    }
  /** Which term fits the story? `nums` fill the story, `options` are the terms. */
  | {
      readonly form: 'story'
      readonly story: Story
      readonly nums: readonly number[]
      readonly options: readonly Seq[]
    }

type OrderStage = 'two' | 'more' | 'same' | 'long'

interface OrderLevel extends LevelDef {
  readonly stage: OrderStage
}

const ORDER_LEVELS: readonly OrderLevel[] = [
  {
    b: -1,
    stage: 'two',
    names: localized(
      'Punkt vor Strich mit zwei Rechnungen',
      'Multiplier ou diviser d’abord, deux opérations',
      'Prima moltiplicare o dividere, due operazioni',
      'Dot before dash with two operations',
      'Punct avant strich cun duas operaziuns',
    ),
  },
  {
    b: -0.3,
    stage: 'more',
    names: localized(
      'Drei oder vier Rechnungen',
      'Trois ou quatre opérations',
      'Tre o quattro operazioni',
      'Three or four operations',
      'Trais u quatter operaziuns',
    ),
  },
  {
    b: 0.4,
    stage: 'same',
    names: localized(
      'Gleiche Stufe: von links nach rechts',
      'Même niveau : de gauche à droite',
      'Stesso livello: da sinistra a destra',
      'Same rank: left to right',
      'Medem stgalim: da sanestra a dretga',
    ),
  },
  {
    b: 1.1,
    stage: 'long',
    names: localized(
      'Lange Terme, Lücken und Geschichten',
      'Longues expressions, nombres manquants et histoires',
      'Espressioni lunghe, numeri mancanti e storie',
      'Long terms, gaps and stories',
      'Terms lungs, largias ed istorgias',
    ),
  },
]

const isDot = (op: Op) => op === '·' || op === ':'

/** A product or an exact quotient from the times tables: [x, op, y]. */
function dotPart(rng: Rng): [number, Op, number] {
  const x = rng.int(2, 10)
  const y = rng.int(2, 10)
  return rng.chance(0.6) ? [x, '·', y] : [x * y, ':', y]
}

/** A dash chain of `terms` parts, each a number or a dot part; `dots` of them dot parts. */
function mixedTerm(rng: Rng, terms: number, dots: number): Seq {
  const isDotTerm = rng.shuffle(Array.from({ length: terms }, (_, i) => i < dots))
  const parts: (Item | Op)[] = []
  isDotTerm.forEach((d, i) => {
    if (i > 0) parts.push(rng.chance(0.55) ? '+' : '−')
    if (d) parts.push(...dotPart(rng))
    else parts.push(rng.int(2, i === 0 ? 90 : 30))
  })
  return seq(...parts)
}

/** The value under the level's main mistake differs from the correct value (theory.md section 7). */
function orderMatters(s: Seq, stage: OrderStage): boolean {
  const correct = evaluate(s)
  if (stage === 'same') {
    // The same-rank mistake must give a natural value, so that it can be met with feedback.
    const wrong = evaluate(s, () => (s.ops.some(isDot) ? 'timesFirst' : 'plusFirst'))
    return wrong !== undefined && wrong !== correct
  }
  return evaluate(s, () => 'ltr') !== correct
}

function sameRankTerm(rng: Rng): Seq {
  if (rng.chance(0.5)) {
    // a − b + c (− d), or a + b − c + d.
    const shape = rng.pick(['a-b+c', 'a-b+c-d', 'a+b-c+d'] as const)
    const v = () => rng.int(3, 60)
    if (shape === 'a-b+c') return seq(rng.int(20, 99), '−', v(), '+', v())
    if (shape === 'a-b+c-d') return seq(rng.int(40, 99), '−', v(), '+', v(), '−', v())
    return seq(rng.int(10, 60), '+', v(), '−', v(), '+', v())
  }
  if (rng.chance(0.5)) {
    // a : b · c with a : b a division fact and a = b · c · m, so that a : (b · c) is whole too.
    const b = rng.int(2, 9)
    const c = rng.int(2, 5)
    const m = rng.int(1, Math.floor(10 / c))
    return seq(b * c * m, ':', b, '·', c)
  }
  // a · b : c · d with c · d dividing a · b, so that a · b : (c · d) is whole too.
  const c = rng.int(2, 6)
  const d = rng.int(2, 5)
  const p = c * d * rng.int(1, 4)
  const factors = [2, 3, 4, 5, 6, 7, 8, 9, 10].filter(
    (x) => p % x === 0 && p / x >= 2 && p / x <= 10,
  )
  if (factors.length === 0) return seq(24, ':', 4, '·', 2)
  const a = rng.pick(factors)
  return seq(a, '·', p / a, ':', c, '·', d)
}

function termFor(rng: Rng, stage: OrderStage): Seq {
  for (let i = 0; i < 200; i++) {
    let s: Seq
    switch (stage) {
      case 'two': {
        const [x, op, y] = dotPart(rng)
        s = seq(rng.int(2, 60), rng.chance(0.5) ? '+' : '−', x, op, y)
        break
      }
      case 'more':
        s = mixedTerm(rng, rng.chance(0.5) ? 2 : 3, rng.chance(0.5) ? 2 : 1)
        break
      case 'same':
        s = sameRankTerm(rng)
        break
      case 'long':
        s = mixedTerm(rng, rng.chance(0.5) ? 3 : 4, rng.chance(0.5) ? 2 : 3)
        break
    }
    if (fine(s) && orderMatters(s, stage) && opsFit(s, stage)) return s
  }
  return seq(3, '+', 4, '·', 5)
}

const OPS: Readonly<Record<OrderStage, readonly [number, number]>> = {
  two: [2, 2],
  more: [3, 4],
  same: [2, 3],
  long: [4, 5],
}

const opsFit = (s: Seq, stage: OrderStage) => {
  const [lo, hi] = OPS[stage]
  return s.ops.length >= lo && s.ops.length <= hi
}

/** The options of "what comes first?" differ from each other and can each be worked out. */
const distinctParts = (s: Seq) =>
  new Set(s.ops.map((op, i) => JSON.stringify([s.items[i], op, s.items[i + 1]]))).size ===
    s.ops.length &&
  s.ops.every((op, i) => apply(s.items[i] as number, op, s.items[i + 1] as number) !== undefined)

/** A term with exactly one dot part, for "what comes first?". */
function firstTerm(rng: Rng, stage: OrderStage): Seq {
  for (let i = 0; i < 200; i++) {
    const [x, op, y] = dotPart(rng)
    const dash = (): Op => (rng.chance(0.5) ? '+' : '−')
    const s =
      stage === 'two'
        ? rng.chance(0.5)
          ? seq(rng.int(2, 60), dash(), x, op, y)
          : seq(x, op, y, dash(), rng.int(2, 30))
        : rng.pick([
            () => seq(rng.int(30, 90), dash(), x, op, y, dash(), rng.int(2, 30)),
            () => seq(x, op, y, dash(), rng.int(2, 30), dash(), rng.int(2, 30)),
            () => seq(rng.int(30, 90), dash(), rng.int(2, 30), dash(), x, op, y),
          ])()
    if (fine(s) && s.ops.filter(isDot).length === 1 && distinctParts(s)) return s
  }
  return seq(3, '+', 4, '·', 5)
}

/** The story's correct term and three wrong ones (theory.md section 7, surface forms). */
function storyTerms(story: Story, v: readonly number[]): Seq[] {
  const [p, q, r, s] = v as [number, number, number, number]
  switch (story) {
    case 'pool':
    case 'eggs':
      return [
        seq(p, '·', q, '+', r, '·', s),
        seq({ br: seq(p, '+', r) }, '·', { br: seq(q, '+', s) }),
        seq(p, '+', q, '·', r, '+', s),
        seq(p, '·', q, '·', r, '·', s),
      ]
    case 'camp':
    case 'bike':
      return [
        seq(p, '·', q, '+', r),
        seq(p, '·', { br: seq(q, '+', r) }),
        seq(p, '+', q, '·', r),
        seq({ br: seq(p, '+', q) }, '·', r),
      ]
    case 'chocolate':
      return [
        seq(p, '·', q, '−', r),
        seq(p, '·', { br: seq(q, '−', r) }),
        seq(p, '·', q, '+', r),
        seq(p, '+', q, '−', r),
      ]
  }
}

function storyNumbers(rng: Rng, story: Story): number[] {
  switch (story) {
    case 'pool':
      return [rng.int(2, 5), rng.int(3, 6), rng.int(2, 3), rng.int(7, 12)]
    case 'eggs':
      return [rng.int(2, 6), 6, rng.int(2, 5), 10]
    case 'camp':
      return [rng.int(3, 6), rng.int(4, 8), rng.int(2, 3)]
    case 'bike':
      return [rng.int(2, 4), 5 * rng.int(6, 12), 5 * rng.int(3, 8)]
    case 'chocolate':
      return [rng.int(2, 4), 24, rng.int(5, 15)]
  }
}

const sameSeq = (a: Seq, b: Seq) => JSON.stringify(a) === JSON.stringify(b)

function orderProblems(d: OrderData, level: OrderLevel): string[] {
  const problems: string[] = []
  const forms: Record<OrderStage, readonly OrderData['form'][]> = {
    two: ['calc', 'first'],
    more: ['calc', 'first'],
    same: ['calc'],
    long: ['calc', 'missing', 'story'],
  }
  if (!forms[level.stage].includes(d.form)) problems.push(`form ${d.form} is not in the level`)
  switch (d.form) {
    case 'calc':
      if (depthOf(d.term) > 0) problems.push('no brackets')
      if (!fine(d.term)) problems.push('natural intermediate results up to 1000')
      if (!opsFit(d.term, level.stage)) problems.push('number of operations')
      if (!orderMatters(d.term, level.stage)) problems.push('the order must matter')
      break
    case 'first':
      if (!fine(d.term) || d.term.ops.filter(isDot).length !== 1 || !distinctParts(d.term))
        problems.push('one dot part')
      break
    case 'missing': {
      const r = apply(d.a, d.op, d.b * d.c)
      if (r === undefined || r > 1000) problems.push('a natural result')
      break
    }
    case 'story': {
      const correct = storyTerms(d.story, d.nums)[0]!
      if (d.options.filter((o) => sameSeq(o, correct)).length !== 1)
        problems.push('one fitting term')
      if (new Set(d.options.map((o) => JSON.stringify(o))).size !== 4) problems.push('four terms')
      if (!fine(correct)) problems.push('the bill is natural')
      break
    }
  }
  return problems
}

const missingResult = (d: Extract<OrderData, { form: 'missing' }>) => apply(d.a, d.op, d.b * d.c)!

const correctIndex = (d: OrderData): number => {
  if (d.form === 'first') return d.term.ops.findIndex(isDot)
  if (d.form === 'story')
    return d.options.findIndex((o) => sameSeq(o, storyTerms(d.story, d.nums)[0]!))
  return -1
}

/** The part a b of operation i. */
const partExpr = (s: Seq, i: number) =>
  opExpr(s.items[i] as number, s.ops[i]!, s.items[i + 1] as number)

/** The first operation in the agreed order, as "4 · 5". */
function firstCalc(s: Seq) {
  const r = reduce(s)
  return r ? opExpr(r.a, r.op, r.b) : exprOf(s)
}

/**
 * The dot part that working left to right does too late: the first · or :
 * after a + or − (9 · 8 in 10 · 4 + 9 · 8).
 */
function skippedPart(s: Seq) {
  const dash = s.ops.findIndex((o) => !isDot(o))
  const i = dash < 0 ? -1 : s.ops.findIndex((o, k) => k > dash && isDot(o))
  return i >= 0 ? partExpr(s, i) : firstCalc(s)
}

/** The first operation `op` in the agreed order (where the same-rank mistakes go wrong). */
function firstWith(s: Seq, op: Op) {
  let cur: Seq | number = s
  while (typeof cur !== 'number') {
    const r = reduce(cur)
    if (!r) return undefined
    if (r.op === op) return r
    cur = r.next
  }
  return undefined
}

/** "a + □ · c = r" in the locale's notation. */
function missingSaid(t: Toolkit, d: Extract<OrderData, { form: 'missing' }>): Said {
  const GAP = 7777
  const lhs =
    d.op === '+'
      ? E.add(E.num(d.a), E.mul(E.num(GAP), E.num(d.c)))
      : E.sub(E.num(d.a), E.mul(E.num(GAP), E.num(d.c)))
  const latex = t.latex(E.eq(lhs, E.num(missingResult(d)))).replace(t.latex(E.num(GAP)), '\\square')
  return {
    text: `$${latex}$`,
    spoken: t.say('num.ops.order.read-missing', {
      a: d.a,
      op: d.op === '+' ? 'plus' : 'minus',
      c: d.c,
      r: missingResult(d),
    }).spoken,
  }
}

/** The box read left to right: (a ± □) · c = r. */
function missingLtr(d: Extract<OrderData, { form: 'missing' }>): number | undefined {
  const r = missingResult(d)
  if (r % d.c !== 0) return undefined
  const x = d.op === '+' ? r / d.c - d.a : d.a - r / d.c
  return x >= 0 ? x : undefined
}

export const orderGenerator = defineGenerator({
  id: ORDER_GENERATOR,
  skill: 'num.ops.order',
  levels: ORDER_LEVELS,
  generate(level, rng): OrderData {
    switch (level.stage) {
      case 'two':
      case 'more':
        if (rng.chance(0.25)) return { form: 'first', term: firstTerm(rng, level.stage) }
        return { form: 'calc', term: termFor(rng, level.stage) }
      case 'same':
        return { form: 'calc', term: termFor(rng, 'same') }
      case 'long': {
        const kind = rng.weighted([
          ['calc', 5],
          ['missing', 3],
          ['story', 2],
        ] as const)
        if (kind === 'calc') return { form: 'calc', term: termFor(rng, 'long') }
        if (kind === 'missing') {
          const op = rng.chance(0.6) ? '+' : '−'
          const b = rng.int(2, 10)
          const c = rng.int(2, 10)
          const a = op === '+' ? rng.int(2, 60) : b * c + rng.int(2, 40)
          return { form: 'missing', a, op, b, c }
        }
        const story = rng.pick(['pool', 'eggs', 'camp', 'bike', 'chocolate'] as const)
        const nums = storyNumbers(rng, story)
        return { form: 'story', story, nums, options: rng.shuffle(storyTerms(story, nums)) }
      }
    }
  },
  check: orderProblems,
  answer(d) {
    switch (d.form) {
      case 'calc':
        return { kind: 'number', value: rat(evaluate(d.term)!) }
      case 'missing':
        return { kind: 'number', value: rat(d.b) }
      case 'first':
        return { kind: 'choice', count: d.term.ops.length, correct: correctIndex(d) }
      case 'story':
        return { kind: 'choice', count: 4, correct: correctIndex(d) }
    }
  },
  bugs(d) {
    switch (d.form) {
      case 'calc': {
        const at = (mode: 'ltr' | 'plusFirst' | 'timesFirst') => {
          const v = evaluate(d.term, () => mode)
          return v === undefined ? undefined : numberValue(v)
        }
        const ltr = at('ltr')
        const plus = at('plusFirst')
        const times = at('timesFirst')
        return distinctBugs(numberValue(evaluate(d.term)!), [
          ltr ? { tag: 'num.ops.order.left-to-right', answer: ltr } : undefined,
          plus ? { tag: 'num.ops.order.plus-before-minus', answer: plus } : undefined,
          times ? { tag: 'num.ops.order.times-before-divide', answer: times } : undefined,
        ])
      }
      case 'first': {
        const correct: AnswerValue = { kind: 'choice', index: correctIndex(d) }
        return distinctBugs(correct, [
          { tag: 'num.ops.order.left-to-right', answer: { kind: 'choice', index: 0 } },
        ])
      }
      case 'missing': {
        const x = missingLtr(d)
        return distinctBugs(numberValue(d.b), [
          x !== undefined
            ? { tag: 'num.ops.order.left-to-right', answer: numberValue(x) }
            : undefined,
        ])
      }
      case 'story':
        return []
    }
  },
  render(d, t) {
    switch (d.form) {
      case 'calc':
        return {
          ...t.say('num.ops.order.prompt.calc', { term: exprOf(d.term) }),
          input: { kind: 'number' },
        }
      case 'first':
        return {
          ...t.say('num.ops.order.prompt.first', { term: exprOf(d.term) }),
          input: { kind: 'choice', options: d.term.ops.map((_, i) => t.math(partExpr(d.term, i))) },
        }
      case 'missing':
        return {
          ...t.say('num.ops.order.prompt.missing', { task: missingSaid(t, d) }),
          input: { kind: 'number' },
        }
      case 'story': {
        const [p, q, r, s] = d.nums
        return {
          ...t.say(`num.ops.order.story.${d.story}`, {
            p: p!,
            q: d.story === 'pool' ? t.money(q! * 100) : q!,
            r: r!,
            ...(s !== undefined ? { s: d.story === 'pool' ? t.money(s * 100) : s } : {}),
          }),
          input: { kind: 'choice', options: d.options.map((o) => t.math(exprOf(o))) },
        }
      }
    }
  },
  explain(d, t): Step[] {
    switch (d.form) {
      case 'calc':
        return reduceSteps(t, d.term)
      case 'first':
        return [
          t.say('num.ops.order.step.first', { part: firstCalc(d.term) }),
          ...reduceSteps(t, d.term, false),
        ]
      case 'missing': {
        const r = missingResult(d)
        const part = d.b * d.c
        return [
          t.say('num.ops.order.step.missing-part', {
            op: d.op === '+' ? 'plus' : 'minus',
            a: d.a,
            r,
            eq:
              d.op === '+'
                ? E.eq(E.sub(E.num(r), E.num(d.a)), E.num(part))
                : E.eq(E.sub(E.num(d.a), E.num(r)), E.num(part)),
          }),
          t.say('num.ops.order.step.missing-box', {
            c: d.c,
            part,
            eq: E.eq(E.divide(E.num(part), E.num(d.c)), E.num(d.b)),
          }),
        ]
      }
      case 'story': {
        const correct = storyTerms(d.story, d.nums)[0]!
        return [
          t.say(`num.ops.order.step.story-${d.story === 'chocolate' ? 'minus' : 'plus'}`, {
            term: exprOf(correct),
          }),
          ...reduceSteps(t, correct, false),
        ]
      }
    }
  },
  hints(d, t): Said[] {
    switch (d.form) {
      case 'calc': {
        const mixed = d.term.ops.some(isDot) && d.term.ops.some((o) => !isDot(o))
        return [
          t.say(mixed ? 'num.ops.order.hint.mark' : 'num.ops.order.hint.same'),
          t.say('num.ops.order.hint.first', { part: firstCalc(d.term) }),
        ]
      }
      case 'first':
        return [t.say('num.ops.order.hint.mark'), t.say('num.ops.order.hint.rule')]
      case 'missing':
        return [
          t.say('num.ops.order.hint.missing-part', {
            op: d.op === '+' ? 'plus' : 'minus',
            a: d.a,
            r: missingResult(d),
          }),
          t.say('num.ops.order.hint.missing-box', { c: d.c }),
        ]
      case 'story':
        return [t.say('num.ops.order.hint.story'), t.say('num.ops.order.hint.rule')]
    }
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'num.ops.order.left-to-right':
        if (d.form === 'missing') return t.say('num.ops.order.feedback.missing-ltr', { c: d.c })
        if (d.form === 'calc' || d.form === 'first')
          return t.say('num.ops.order.feedback.ltr', { part: skippedPart(d.term) })
        return undefined
      case 'num.ops.order.plus-before-minus':
      case 'num.ops.order.times-before-divide': {
        if (d.form !== 'calc') return undefined
        const r = firstWith(d.term, tag === 'num.ops.order.plus-before-minus' ? '−' : ':')
        if (!r) return undefined
        return t.say(
          tag === 'num.ops.order.plus-before-minus'
            ? 'num.ops.order.feedback.plus-first'
            : 'num.ops.order.feedback.times-first',
          { calc: E.eq(opExpr(r.a, r.op, r.b), E.num(r.result)) },
        )
      }
      default:
        return undefined
    }
  },
})
