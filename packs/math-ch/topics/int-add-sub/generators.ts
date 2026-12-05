/**
 * Ordering, adding and subtracting negative numbers (theory.md). `int.order`:
 * the three steps of section 3 as three levels (a negative number against 0 or
 * a positive one, two negative numbers, ordering five numbers and reading the
 * number line). `int.addsub`: stages 2–6 of section 3 as five levels, the bug
 * rules of section 6, moves on the number line (sections 4, 5 and 8 A) and
 * "subtracting is adding the opposite".
 */
import { E, rat, type Equation, type Expr, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type BugDef,
  type LevelDef,
  type NumberLineScene,
  type Prompt,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'

const same = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

/** "+ n" or "− n"; a negative n is written in brackets. */
export interface IntMove {
  readonly op: 'add' | 'sub'
  readonly n: number
}

/** first, then one move (two terms) or two or three moves (a chain). */
export interface IntAddSubData {
  readonly first: number
  readonly moves: readonly IntMove[]
}

type Stage = 'cross' | 'below' | 'add-neg' | 'sub-neg' | 'chain'

interface IntLevel extends LevelDef {
  readonly stage: Stage
  /** Largest absolute value of a term. */
  readonly maxTerm: number
  /** Largest absolute value of the result and of every intermediate result. */
  readonly max: number
}

const LEVELS: readonly IntLevel[] = [
  {
    b: -1,
    stage: 'cross',
    maxTerm: 20,
    max: 20,
    names: same(
      'Über die Null hinaus',
      'Passer par zéro',
      'Passare per lo zero',
      'Crossing zero',
      'Passar sur nulla',
    ),
  },
  {
    b: -0.5,
    stage: 'below',
    maxTerm: 20,
    max: 20,
    names: same(
      'Unter null starten',
      'Partir au-dessous de zéro',
      'Partire sotto zero',
      'Starting below zero',
      'Cumenzar sut nulla',
    ),
  },
  {
    b: 0.1,
    stage: 'add-neg',
    maxTerm: 20,
    max: 20,
    names: same(
      'Eine negative Zahl addieren',
      'Additionner un nombre négatif',
      'Addizionare un numero negativo',
      'Adding a negative number',
      'Addir in dumber negativ',
    ),
  },
  {
    b: 0.6,
    stage: 'sub-neg',
    maxTerm: 20,
    max: 20,
    names: same(
      'Eine negative Zahl subtrahieren',
      'Soustraire un nombre négatif',
      'Sottrarre un numero negativo',
      'Subtracting a negative number',
      'Subtrahar in dumber negativ',
    ),
  },
  {
    b: 1.2,
    stage: 'chain',
    maxTerm: 50,
    max: 100,
    names: same(
      'Ketten mit drei oder vier Zahlen',
      'Suites de trois ou quatre nombres',
      'Catene di tre o quattro numeri',
      'Chains of three or four numbers',
      'Chadainas cun trais u quatter dumbers',
    ),
  },
]

// Values and expressions --------------------------------------------------------------

/** The signed move a term makes on the number line. */
const stepOf = (m: IntMove): number => (m.op === 'add' ? m.n : -m.n)

/** first, the intermediate results and the result. */
function partials(d: IntAddSubData): number[] {
  const out = [d.first]
  for (const m of d.moves) out.push(out.at(-1)! + stepOf(m))
  return out
}

const resultOf = (d: IntAddSubData): number => partials(d).at(-1)!

/** A term after an operation sign: negative numbers in brackets. */
const termExpr = (n: number): Expr => (n < 0 ? E.group(E.num(n)) : E.num(n))

/** "+ v" or "− |v|" as the next summand of a sum. */
const signedExpr = (v: number): Expr => (v < 0 ? E.neg(E.num(-v)) : E.num(v))

export function exprOf(d: IntAddSubData): Expr {
  return E.add(
    E.num(d.first),
    ...d.moves.map((m) => (m.op === 'add' ? termExpr(m.n) : E.neg(termExpr(m.n)))),
  )
}

/** The same calculation with the signs simplified: 4 − (−3) + (−6) → 4 + 3 − 6. */
function simplifiedExpr(d: IntAddSubData): Expr {
  return E.add(E.num(d.first), ...d.moves.map((m) => signedExpr(stepOf(m))))
}

const hasBracket = (d: IntAddSubData): boolean => d.moves.some((m) => m.n < 0)

// Bugs (theory.md section 6) ----------------------------------------------------------

function bugsOf(d: IntAddSubData): BugDef[] {
  const r = resultOf(d)
  const list: (BugDef | undefined)[] = [
    { tag: 'int.addsub.sign-of-result', answer: numberValue(-r) },
  ]
  if (d.moves.length === 1) {
    const a = d.first
    const { op, n } = d.moves[0]!
    if (op === 'add' && Math.sign(a) !== Math.sign(n)) {
      list.push({
        tag: 'int.addsub.add-magnitudes',
        answer: numberValue(-(Math.abs(a) + Math.abs(n))),
      })
    }
    if (op === 'sub' && a < 0 && n > 0 && -a > n) {
      list.push({ tag: 'int.addsub.toward-zero', answer: numberValue(a + n) })
    }
  }
  if (hasBracket(d)) {
    const ignored = d.moves.reduce((s, m) => s + stepOf({ op: m.op, n: Math.abs(m.n) }), d.first)
    list.push({ tag: 'int.addsub.second-sign-ignored', answer: numberValue(ignored) })
  }
  return distinctBugs(numberValue(r), list)
}

// Levels --------------------------------------------------------------------------------

function problems(d: IntAddSubData, level: IntLevel): string[] {
  const out: string[] = []
  const terms = [d.first, ...d.moves.map((m) => m.n)]
  if (terms.some((x) => !Number.isInteger(x) || x === 0)) return ['a term is 0 or not an integer']
  if (terms.some((x) => Math.abs(x) > level.maxTerm)) out.push('a term is out of range')
  if (new Set(terms.map(Math.abs)).size !== terms.length) out.push('the same number twice')
  if (partials(d).some((x) => Math.abs(x) > level.max)) out.push('a result is out of range')
  if (resultOf(d) === 0) out.push('the result is 0')
  if (level.stage === 'chain') {
    if (d.moves.length < 2 || d.moves.length > 3) out.push('a chain has three or four terms')
    if (!hasBracket(d)) out.push('a chain needs a negative number in brackets')
    return out
  }
  if (d.moves.length !== 1) return [...out, 'two terms expected']
  const a = d.first
  const { op, n } = d.moves[0]!
  const fits = {
    cross: n > 0 && ((a > 0 && op === 'sub' && n > a) || (a < 0 && op === 'add' && n > -a)),
    below: a < 0 && n > 0 && (op === 'sub' || n < -a),
    'add-neg': op === 'add' && n < 0,
    'sub-neg': op === 'sub' && n < 0,
  }[level.stage]
  if (!fits) out.push(`does not fit the level ${level.stage}`)
  return out
}

/** A nonzero integer in [−max, max]. */
function nonzero(rng: Rng, max: number): number {
  const v = rng.int(1, max)
  return rng.chance(0.5) ? v : -v
}

function candidate(level: IntLevel, rng: Rng): IntAddSubData {
  const max = level.maxTerm
  switch (level.stage) {
    case 'cross': {
      if (rng.chance(0.5)) {
        const a = rng.int(1, max - 1)
        return { first: a, moves: [{ op: 'sub', n: rng.int(a + 1, max) }] }
      }
      const a = -rng.int(1, max - 1)
      return { first: a, moves: [{ op: 'add', n: rng.int(-a + 1, max) }] }
    }
    case 'below': {
      const a = -rng.int(2, max)
      return rng.chance(0.5)
        ? { first: a, moves: [{ op: 'add', n: rng.int(1, -a - 1) }] }
        : { first: a, moves: [{ op: 'sub', n: rng.int(1, max) }] }
    }
    case 'add-neg':
      return { first: nonzero(rng, max), moves: [{ op: 'add', n: -rng.int(1, max) }] }
    case 'sub-neg':
      return { first: nonzero(rng, max), moves: [{ op: 'sub', n: -rng.int(1, max) }] }
    case 'chain': {
      const count = rng.chance(0.6) ? 2 : 3
      const moves: IntMove[] = []
      for (let i = 0; i < count; i++) {
        moves.push({ op: rng.chance(0.5) ? 'add' : 'sub', n: nonzero(rng, max) })
      }
      return { first: nonzero(rng, max), moves }
    }
  }
}

const FALLBACK: Readonly<Record<Stage, IntAddSubData>> = {
  cross: { first: 3, moves: [{ op: 'sub', n: 5 }] },
  below: { first: -7, moves: [{ op: 'add', n: 3 }] },
  'add-neg': { first: 6, moves: [{ op: 'add', n: -9 }] },
  'sub-neg': { first: -5, moves: [{ op: 'sub', n: -8 }] },
  chain: {
    first: 4,
    moves: [
      { op: 'sub', n: -3 },
      { op: 'add', n: -6 },
    ],
  },
}

// Pictures and texts --------------------------------------------------------------------

const jumpLabel = (t: Toolkit, v: number): string => (v > 0 ? `+${t.num(v)}` : t.num(v))

/** Number line with the move from a by s, split at 0 when it crosses 0. */
export function moveScene(t: Toolkit, a: number, s: number): NumberLineScene {
  const r = a + s
  const min = Math.floor((Math.min(a, r, 0) - 1) / 5) * 5
  const max = Math.ceil((Math.max(a, r, 0) + 1) / 5) * 5
  const crosses = r !== 0 && Math.sign(a) !== Math.sign(r)
  return {
    type: 'number-line',
    min,
    max,
    tick: 1,
    labelEvery: 5,
    marks: [
      { at: a, tone: 'a' },
      { at: r, tone: 'c' },
    ],
    jumps: crosses
      ? [
          { from: a, to: 0, label: jumpLabel(t, -a) },
          { from: 0, to: r, label: jumpLabel(t, r) },
        ]
      : [{ from: a, to: r, label: jumpLabel(t, s) }],
  }
}

/** Empty number line (Rechenstrich) with one jump per move. */
function chainScene(t: Toolkit, d: IntAddSubData): NumberLineScene {
  const ps = partials(d)
  return {
    type: 'number-line',
    min: Math.min(...ps),
    max: Math.max(...ps),
    tick: 1,
    labelEvery: 1,
    empty: true,
    marks: [
      { at: d.first, tone: 'a' },
      { at: ps.at(-1)!, tone: 'c' },
    ],
    jumps: d.moves.map((m, i) => ({
      from: ps[i]!,
      to: ps[i + 1]!,
      label: jumpLabel(t, stepOf(m)),
    })),
  }
}

const direction = (s: number): string => (s > 0 ? 'right' : 'left')

/** Equations joined by commas: "4 + 3 = 7, 7 − 6 = 1". */
function listSaid(t: Toolkit, items: readonly Equation[]): Said {
  return {
    text: items.map((e) => t.math(e)).join(', '),
    spoken: items.map((e) => t.speak(e)).join(', '),
  }
}

function explainTwo(d: IntAddSubData, t: Toolkit): Step[] {
  const a = d.first
  const move = d.moves[0]!
  const s = stepOf(move)
  const r = a + s
  const steps: Step[] = []
  if (move.n < 0) {
    steps.push(
      t.say(move.op === 'add' ? 'int.addsub.step.add-neg' : 'int.addsub.step.sub-neg', {
        eq: E.eq(exprOf(d), simplifiedExpr(d)),
      }),
    )
  }
  steps.push({
    ...t.say('int.addsub.step.move', { a, m: Math.abs(s), dir: direction(s) }),
    scene: moveScene(t, a, s),
  })
  if (Math.sign(a) !== Math.sign(r)) {
    steps.push(
      t.say('int.addsub.step.split', {
        eq: E.eq(E.add(E.num(a), signedExpr(-a), signedExpr(r)), E.num(r)),
      }),
    )
  } else if (r < 0) {
    // Below zero all the way: work with the distances from 0 (absolute values).
    steps.push(
      t.say('int.addsub.step.below', {
        eq: E.eq(E.add(E.num(-a), signedExpr(-s)), E.num(-r)),
        r,
      }),
    )
  }
  steps.push(t.say('common.result', { result: E.eq(exprOf(d), E.num(r)) }))
  return steps
}

function explainChain(d: IntAddSubData, t: Toolkit): Step[] {
  const ps = partials(d)
  const steps: Step[] = [
    t.say('int.addsub.step.simplify', { eq: E.eq(exprOf(d), simplifiedExpr(d)) }),
  ]
  const eqs = d.moves.map((m, i) =>
    E.eq(E.add(E.num(ps[i]!), signedExpr(stepOf(m))), E.num(ps[i + 1]!)),
  )
  steps.push({
    ...t.say('int.addsub.step.left-to-right', { list: listSaid(t, eqs) }),
    scene: chainScene(t, d),
  })
  steps.push(t.say('common.result', { result: E.eq(exprOf(d), E.num(resultOf(d))) }))
  return steps
}

export const intAddSubGenerator = defineGenerator({
  id: 'int.addsub.basic',
  skill: 'int.addsub',
  levels: LEVELS,
  generate(level, rng): IntAddSubData {
    for (let i = 0; i < 300; i++) {
      const data = candidate(level, rng)
      if (problems(data, level).length === 0) return data
    }
    return FALLBACK[level.stage]
  },
  check: problems,
  answer: (d) => ({ kind: 'number', value: rat(resultOf(d)) }),
  bugs: bugsOf,
  render: (d, t) => ({
    ...t.say('common.calculate', { expr: exprOf(d) }),
    input: { kind: 'number', keypad: 'signed' },
  }),
  explain: (d, t) => (d.moves.length === 1 ? explainTwo(d, t) : explainChain(d, t)),
  hints(d, t) {
    if (d.moves.length > 1) {
      return [
        t.say('int.addsub.hint.chain'),
        t.say('int.addsub.hint.simplified', { expr: simplifiedExpr(d) }),
      ]
    }
    const s = stepOf(d.moves[0]!)
    return [
      t.say(hasBracket(d) ? 'int.addsub.hint.brackets' : 'int.addsub.hint.line'),
      t.say('int.addsub.step.move', { a: d.first, m: Math.abs(s), dir: direction(s) }),
    ]
  },
  feedback(tag, d, t) {
    const move = d.moves[0]!
    switch (tag) {
      case 'int.addsub.sign-of-result':
        return d.moves.length > 1
          ? t.say('int.addsub.feedback.sign-of-result-chain')
          : t.say('int.addsub.feedback.sign-of-result', { a: d.first })
      case 'int.addsub.add-magnitudes':
        return t.say('int.addsub.feedback.add-magnitudes', {
          a: d.first,
          m: Math.abs(move.n),
          dir: direction(move.n),
        })
      case 'int.addsub.toward-zero':
        return t.say('int.addsub.feedback.toward-zero', { a: d.first, m: move.n })
      case 'int.addsub.second-sign-ignored': {
        const eq = E.eq(exprOf(d), simplifiedExpr(d))
        if (d.moves.length > 1) return t.say('int.addsub.feedback.second-sign-chain', { eq })
        return t.say(
          move.op === 'add'
            ? 'int.addsub.feedback.second-sign-add'
            : 'int.addsub.feedback.second-sign-sub',
          { b: move.n, eq },
        )
      }
      default:
        return undefined
    }
  },
})

// Ordering (int.order) ------------------------------------------------------------------

/**
 * - `extreme`: the largest or smallest of three numbers (choice; as temperatures with `temp`).
 * - `neighbour`: the whole number right after (`next`) or right before (`prev`) n.
 * - `rank`: five numbers ordered; the k-th from the smallest or from the largest.
 * - `read`: the number at the asked mark of a number line.
 */
export type IntOrderData =
  | {
      readonly form: 'extreme'
      readonly nums: readonly number[]
      readonly ask: 'max' | 'min'
      readonly temp: boolean
    }
  | { readonly form: 'neighbour'; readonly n: number; readonly dir: 'next' | 'prev' }
  | {
      readonly form: 'rank'
      readonly nums: readonly number[]
      readonly k: number
      readonly from: 'small' | 'large'
    }
  | {
      readonly form: 'read'
      readonly min: number
      readonly max: number
      readonly tick: number
      readonly labelEvery: number
      readonly at: number
    }

type OrderStage = 'zero' | 'negatives' | 'order'

interface OrderLevel extends LevelDef {
  readonly stage: OrderStage
  /** Largest absolute value of a number. */
  readonly max: number
}

const ORDER_LEVELS: readonly OrderLevel[] = [
  {
    b: -1.1,
    stage: 'zero',
    max: 20,
    names: same(
      'Negativ, null oder positiv',
      'Négatif, zéro ou positif',
      'Negativo, zero o positivo',
      'Negative, zero or positive',
      'Negativ, nulla u positiv',
    ),
  },
  {
    b: -0.2,
    stage: 'negatives',
    max: 20,
    names: same(
      'Zwei negative Zahlen',
      'Deux nombres négatifs',
      'Due numeri negativi',
      'Two negative numbers',
      'Dus dumbers negativs',
    ),
  },
  {
    b: 0.8,
    stage: 'order',
    max: 100,
    names: same(
      'Ordnen und ablesen',
      'Ordonner et lire',
      'Ordinare e leggere',
      'Ordering and reading',
      'Ordinar e leger',
    ),
  },
]

const byValue = (a: number, b: number): number => a - b

/** Index of the correct option of an extreme item. */
function extremeIndex(nums: readonly number[], ask: 'max' | 'min'): number {
  const target = ask === 'max' ? Math.max(...nums) : Math.min(...nums)
  return nums.indexOf(target)
}

/** Index of the option chosen when comparing by absolute value. */
function magnitudeIndex(nums: readonly number[], ask: 'max' | 'min'): number {
  const mags = nums.map(Math.abs)
  const target = ask === 'max' ? Math.max(...mags) : Math.min(...mags)
  return mags.indexOf(target)
}

/** The numbers ordered as the item asks: from the smallest or from the largest. */
function ordered(nums: readonly number[], from: 'small' | 'large'): number[] {
  const up = [...nums].sort(byValue)
  return from === 'small' ? up : up.reverse()
}

function orderedByMagnitude(nums: readonly number[], from: 'small' | 'large'): number[] {
  const up = [...nums].sort((a, b) => Math.abs(a) - Math.abs(b))
  return from === 'small' ? up : up.reverse()
}

function orderAnswer(d: IntOrderData): number {
  switch (d.form) {
    case 'extreme':
      return extremeIndex(d.nums, d.ask)
    case 'neighbour':
      return d.dir === 'next' ? d.n + 1 : d.n - 1
    case 'rank':
      return ordered(d.nums, d.from)[d.k - 1]!
    case 'read':
      return d.at
  }
}

function orderProblems(d: IntOrderData, level: OrderLevel): string[] {
  const out: string[] = []
  const nums = d.form === 'extreme' || d.form === 'rank' ? d.nums : []
  if (nums.some((n) => !Number.isInteger(n) || Math.abs(n) > level.max))
    out.push('a number is out of range')
  if (new Set(nums.map(Math.abs)).size !== nums.length) out.push('two numbers of the same size')
  switch (d.form) {
    case 'extreme':
      if (d.nums.length !== 3) out.push('three numbers expected')
      if (level.stage === 'zero') {
        if (d.nums.filter((n) => n < 0).length !== 1) out.push('exactly one negative number')
      } else if (d.nums.some((n) => n >= 0)) out.push('only negative numbers')
      if (level.stage === 'order') out.push('no extreme items at this level')
      break
    case 'neighbour':
      if (level.stage !== 'negatives') out.push('neighbour items belong to level 1')
      if (d.n > -2 || d.n < -level.max) out.push('n must be negative and below −1')
      break
    case 'rank':
      if (level.stage !== 'order') out.push('rank items belong to level 2')
      if (d.nums.length !== 5) out.push('five numbers expected')
      if (d.nums.filter((n) => n < 0).length < 2) out.push('at least two negative numbers')
      if (d.k < 2 || d.k > 4) out.push('k must be 2–4')
      break
    case 'read': {
      const step = d.tick * d.labelEvery
      if (d.at >= 0) out.push('the asked mark must be negative')
      if (d.at < d.min || d.at > d.max) out.push('mark outside the line')
      if (d.at % d.tick !== 0 || d.at % step === 0) out.push('the mark must be an unlabelled tick')
      if (level.stage === 'negatives') out.push('no read items at this level')
      if (level.stage === 'zero' && d.tick !== 1) out.push('ticks of 1 at level 0')
      if (Math.abs(d.min) > level.max || Math.abs(d.max) > level.max) out.push('line out of range')
      break
    }
  }
  return out
}

function orderBugs(d: IntOrderData): BugDef[] {
  const tag = 'int.order.by-magnitude'
  switch (d.form) {
    case 'extreme':
      return distinctBugs({ kind: 'choice', index: extremeIndex(d.nums, d.ask) }, [
        { tag, answer: { kind: 'choice', index: magnitudeIndex(d.nums, d.ask) } },
      ])
    case 'neighbour':
      return distinctBugs(numberValue(orderAnswer(d)), [
        { tag, answer: numberValue(d.dir === 'next' ? d.n - 1 : d.n + 1) },
      ])
    case 'rank':
      return distinctBugs(numberValue(orderAnswer(d)), [
        { tag, answer: numberValue(orderedByMagnitude(d.nums, d.from)[d.k - 1]!) },
      ])
    case 'read':
      return []
  }
}

/** n distinct absolute values from 1..max. */
function magnitudes(rng: Rng, n: number, max: number): number[] {
  return rng.sample(
    Array.from({ length: max }, (_, i) => i + 1),
    n,
  )
}

function orderCandidate(level: OrderLevel, rng: Rng): IntOrderData {
  switch (level.stage) {
    case 'zero': {
      if (rng.chance(0.3)) {
        const min = rng.pick([-20, -15, -10])
        const max = min + rng.pick([20, 25])
        const options: number[] = []
        for (let x = min + 1; x < 0; x++) if (x % 5 !== 0) options.push(x)
        return { form: 'read', min, max, tick: 1, labelEvery: 5, at: rng.pick(options) }
      }
      // One negative number; the others are 0 or positive.
      const [m1, m2, m3] = magnitudes(rng, 3, 15) as [number, number, number]
      const nums = rng.shuffle(rng.chance(0.35) ? [-m1, 0, m2] : [-m1, m2, m3])
      return { form: 'extreme', nums, ask: rng.chance(0.5) ? 'max' : 'min', temp: rng.chance(0.4) }
    }
    case 'negatives': {
      if (rng.chance(0.35)) {
        return {
          form: 'neighbour',
          n: -rng.int(2, level.max - 1),
          dir: rng.chance(0.5) ? 'next' : 'prev',
        }
      }
      const nums = magnitudes(rng, 3, level.max).map((m) => -m)
      return { form: 'extreme', nums, ask: rng.chance(0.5) ? 'max' : 'min', temp: rng.chance(0.4) }
    }
    case 'order': {
      if (rng.chance(0.35)) {
        const [tick, labelEvery] = rng.pick([
          [2, 5],
          [5, 2],
          [10, 5],
        ] as const)
        const step = tick * labelEvery
        const min = tick === 10 ? -100 : -50
        const max = rng.pick([0, step, 2 * step])
        const options: number[] = []
        for (let x = min + tick; x < 0; x += tick) if (x % step !== 0) options.push(x)
        return { form: 'read', min, max, tick, labelEvery, at: rng.pick(options) }
      }
      const negatives = rng.int(2, 4)
      const mags = magnitudes(rng, 5, rng.chance(0.5) ? 20 : 60)
      const nums = rng.shuffle(mags.map((m, i) => (i < negatives ? -m : m)))
      return { form: 'rank', nums, k: rng.int(2, 4), from: rng.chance(0.6) ? 'small' : 'large' }
    }
  }
}

const ORDER_FALLBACK: Readonly<Record<OrderStage, IntOrderData>> = {
  zero: { form: 'extreme', nums: [-9, 0, 4], ask: 'max', temp: false },
  negatives: { form: 'extreme', nums: [-3, -8, -5], ask: 'max', temp: true },
  order: { form: 'rank', nums: [-3, 5, -8, 1, 2], k: 3, from: 'small' },
}

/** A number line around 0 and the given numbers, all of them marked. */
export function placeScene(nums: readonly number[]): NumberLineScene {
  const lo = Math.min(0, ...nums)
  const hi = Math.max(0, ...nums)
  const big = hi - lo > 40
  const unit = big ? 10 : 5
  return {
    type: 'number-line',
    min: Math.floor((lo - 1) / unit) * unit,
    max: Math.ceil((hi + 1) / unit) * unit,
    tick: big ? 5 : 1,
    labelEvery: big ? 2 : 5,
    marks: nums.map((at) => ({ at, tone: 'a' as const })),
  }
}

type ReadData = Extract<IntOrderData, { form: 'read' }>

function readScene(d: ReadData, asked: boolean): NumberLineScene {
  return {
    type: 'number-line',
    min: d.min,
    max: d.max,
    tick: d.tick,
    labelEvery: d.labelEvery,
    marks: [{ at: d.at, tone: 'a', ...(asked ? { label: '?' } : {}) }],
    ...(asked ? { conceal: true } : {}),
  }
}

/** "−8 < −3 < 0" as text and as speech. */
function chainSaid(t: Toolkit, nums: readonly number[], from: 'small' | 'large'): Said {
  const sign = from === 'small' ? '<' : '>'
  const word = t.msg(from === 'small' ? 'int.order.word.less' : 'int.order.word.greater')
  return {
    text: nums.map((n) => t.num(n)).join(` ${sign} `),
    spoken: nums.map((n) => t.speak(n)).join(` ${word} `),
  }
}

/** A list of numbers as text and as speech. */
function listOf(t: Toolkit, nums: readonly number[]): Said {
  return {
    text: nums.map((n) => t.num(n)).join(', '),
    spoken: nums.map((n) => t.speak(n)).join(', '),
  }
}

function renderOrder(d: IntOrderData, t: Toolkit): Prompt {
  switch (d.form) {
    case 'extreme': {
      const key = d.temp
        ? d.ask === 'max'
          ? 'int.order.prompt.warmest'
          : 'int.order.prompt.coldest'
        : d.ask === 'max'
          ? 'int.order.prompt.largest'
          : 'int.order.prompt.smallest'
      return {
        ...t.say(key),
        input: {
          kind: 'choice',
          options: d.nums.map((n) => (d.temp ? t.msg('int.order.degrees', { n }) : t.num(n))),
        },
      }
    }
    case 'neighbour':
      return {
        ...t.say(d.dir === 'next' ? 'int.order.prompt.next' : 'int.order.prompt.prev', {
          n: d.n,
        }),
        input: { kind: 'number', keypad: 'signed' },
      }
    case 'rank':
      return {
        ...t.say(
          d.from === 'small' ? 'int.order.prompt.rank-small' : 'int.order.prompt.rank-large',
          { list: listOf(t, d.nums), k: String(d.k) },
        ),
        input: { kind: 'number', keypad: 'signed' },
      }
    case 'read':
      return {
        ...t.say('int.order.prompt.read'),
        scenes: [readScene(d, true)],
        input: { kind: 'number', keypad: 'signed' },
      }
  }
}

function explainOrder(d: IntOrderData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'extreme': {
      const r = d.nums[extremeIndex(d.nums, d.ask)]!
      return [
        { ...t.say('int.order.step.place'), scene: placeScene(d.nums) },
        t.say('int.order.step.left-right', {
          chain: chainSaid(t, ordered(d.nums, 'small'), 'small'),
        }),
        t.say(d.ask === 'max' ? 'int.order.step.largest' : 'int.order.step.smallest', {
          r: d.temp ? t.say('int.order.degrees', { n: r }) : E.num(r),
          kind: d.temp ? 'temp' : 'num',
        }),
      ]
    }
    case 'neighbour':
      return [
        {
          ...t.say(d.dir === 'next' ? 'int.order.step.next' : 'int.order.step.prev', { n: d.n }),
          scene: placeScene([d.n]),
        },
        t.say('common.result', { result: E.num(orderAnswer(d)) }),
      ]
    case 'rank': {
      const list = ordered(d.nums, d.from)
      return [
        { ...t.say('int.order.step.place'), scene: placeScene(d.nums) },
        t.say(d.from === 'small' ? 'int.order.step.chain-small' : 'int.order.step.chain-large', {
          chain: chainSaid(t, list, d.from),
        }),
        t.say('int.order.step.kth', { k: String(d.k), r: E.num(list[d.k - 1]!) }),
      ]
    }
    case 'read': {
      const step = d.tick * d.labelEvery
      // The nearest labelled tick; from there count the ticks to the mark.
      const label = Math.round(d.at / step) * step + 0
      return [
        t.say('int.order.step.tick', { tick: d.tick, step }),
        {
          ...t.say('int.order.step.count', {
            label,
            ticks: Math.abs(label - d.at) / d.tick,
            dir: label > d.at ? 'left' : 'right',
          }),
          scene: readScene(d, false),
        },
        t.say('common.result', { result: E.num(d.at) }),
      ]
    }
  }
}

export const intOrderGenerator = defineGenerator({
  id: 'int.order.basic',
  skill: 'int.order',
  levels: ORDER_LEVELS,
  generate(level, rng): IntOrderData {
    for (let i = 0; i < 200; i++) {
      const data = orderCandidate(level, rng)
      if (orderProblems(data, level).length === 0) return data
    }
    return ORDER_FALLBACK[level.stage]
  },
  check: orderProblems,
  answer(d) {
    const r = orderAnswer(d)
    return d.form === 'extreme'
      ? { kind: 'choice', count: d.nums.length, correct: r }
      : { kind: 'number', value: rat(r) }
  },
  bugs: orderBugs,
  render: renderOrder,
  explain: explainOrder,
  hints(d, t) {
    switch (d.form) {
      case 'extreme':
        return [
          t.say(d.temp ? 'int.order.hint.thermometer' : 'int.order.hint.line'),
          t.say('int.order.hint.negative-small'),
        ]
      case 'neighbour':
        return [t.say('int.order.hint.line'), t.say('int.order.hint.neighbour', { n: d.n })]
      case 'rank':
        return [
          t.say('int.order.hint.negative-small'),
          t.say(d.from === 'small' ? 'int.order.hint.first-small' : 'int.order.hint.first-large', {
            n: ordered(d.nums, d.from)[0]!,
          }),
        ]
      case 'read':
        return [
          t.say('int.order.hint.read-label'),
          t.say('int.order.hint.read-tick', { tick: d.tick }),
        ]
    }
  },
  feedback(tag, d, t) {
    if (tag !== 'int.order.by-magnitude') return undefined
    switch (d.form) {
      case 'extreme': {
        const right = d.nums[extremeIndex(d.nums, d.ask)]!
        const wrong = d.nums[magnitudeIndex(d.nums, d.ask)]!
        const a = Math.min(right, wrong)
        const b = Math.max(right, wrong)
        return t.say(
          b < 0 ? 'int.order.feedback.both-negative' : 'int.order.feedback.by-magnitude',
          {
            a,
            b,
            ineq: chainSaid(t, [a, b], 'small'),
          },
        )
      }
      case 'neighbour':
        return t.say(
          d.dir === 'next'
            ? 'int.order.feedback.neighbour-next'
            : 'int.order.feedback.neighbour-prev',
          { n: d.n, r: orderAnswer(d) },
        )
      case 'rank':
        return t.say('int.order.feedback.rank')
      case 'read':
        return undefined
    }
  },
})
