/**
 * Multiplication facts (theory.md). `num.mul.facts.basic` derives every fact
 * that is not a core fact from core facts (7 · 8 = 5 · 8 + 2 · 8); its steps
 * expand into `num.mul.core.basic`, a small generator for the core facts (×1,
 * ×2, ×5, ×10 and the squares). Both share the data shape and the
 * explanation, so a step of another topic can expand any fact, also with a
 * missing factor (semi-written division: 15 : 3 → □ · 3 = 15).
 */
import { E, rat, type Expr, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type BaseTenBlocksScene,
  type BugDef,
  type DotFieldScene,
  type LevelDef,
  type NumberLineScene,
  type Said,
  type Step,
  type Toolkit,
  type TwentyFrameScene,
  localized,
  distinctBugs,
  NBSP,
  numberValue,
} from '@openmathesis/pack-sdk'

/** a · b, or a missing factor: □ · b = a · b (missing 'a') or a · □ = a · b (missing 'b'). */
export interface FactData {
  /** First factor: the number of groups. */
  readonly a: number
  /** Second factor: the size of a group. */
  readonly b: number
  readonly missing: 'none' | 'a' | 'b'
}

export const CORE_GENERATOR = 'num.mul.core.basic'
export const FACTS_GENERATOR = 'num.mul.facts.basic'

/** Factors that make a core fact (theory.md section 1); squares are core facts too. */
const ANCHORS: readonly number[] = [1, 2, 5, 10]

export const isCoreFact = (a: number, b: number): boolean =>
  a === b || ANCHORS.includes(a) || ANCHORS.includes(b)

/** The generator that explains a fact: core facts by num.mul.core, the others by num.mul.facts. */
export function factSub(data: FactData): NonNullable<Step['sub']> {
  return isCoreFact(data.a, data.b)
    ? { skill: 'num.mul.core', generator: CORE_GENERATOR, data }
    : { skill: 'num.mul.facts', generator: FACTS_GENERATOR, data }
}

/** A step that can expand into the explanation of a fact. */
export function factStep(said: Said, data: FactData): Step {
  const sub = factSub(data)
  return { ...said, uses: sub.skill, sub }
}
const productOf = (d: FactData) => E.mul(E.num(d.a), E.num(d.b))
const valueOf = (d: FactData) => (d.missing === 'a' ? d.a : d.missing === 'b' ? d.b : d.a * d.b)
const other = (d: FactData, factor: number) => (d.a === factor ? d.b : d.a)
const has = (d: FactData, factor: number) => d.a === factor || d.b === factor

// Deriving a fact from core facts --------------------------------------------------

type SplitKind = 'plus' | 'minus' | 'double'

/**
 * x · y = anchor · y ± r · y, where x is the factor that is split and y the
 * other one (theory.md section 5): ×3 = ×2 + one group, ×4 = double ×2,
 * ×6 = ×5 + one group, ×7 = ×5 + ×2, ×8 = ×10 − ×2, ×9 = ×10 − one group.
 */
interface Split {
  readonly x: number
  readonly y: number
  /** True when x is the first factor, so the parts keep the order of the fact. */
  readonly xFirst: boolean
  readonly anchor: number
  readonly r: number
  readonly kind: SplitKind
}

const SPLITS: Readonly<Record<number, Pick<Split, 'anchor' | 'r' | 'kind'>>> = {
  3: { anchor: 2, r: 1, kind: 'plus' },
  4: { anchor: 2, r: 2, kind: 'double' },
  6: { anchor: 5, r: 1, kind: 'plus' },
  7: { anchor: 5, r: 2, kind: 'plus' },
  8: { anchor: 10, r: 2, kind: 'minus' },
  9: { anchor: 10, r: 1, kind: 'minus' },
}

/** Which factor to split when both could be: the one with the shortest way to a core fact. */
const PREFERENCE: readonly number[] = [9, 3, 4, 6, 7, 8]

/** The split of a fact without a factor 1, 2, 5 or 10 (both factors 3, 4, 6, 7, 8 or 9). */
function splitOf(a: number, b: number): Split {
  const x = PREFERENCE.find((f) => f === a || f === b) ?? a
  const xFirst = a === x
  return { x, y: xFirst ? b : a, xFirst, ...(SPLITS[x] ?? SPLITS[9]!) }
}

/** c · y in the order of the fact. */
const timesY = (s: Split, c: number): Expr =>
  s.xFirst ? E.mul(E.num(c), E.num(s.y)) : E.mul(E.num(s.y), E.num(c))
const factOf = (s: Split, c: number): FactData =>
  s.xFirst ? { a: c, b: s.y, missing: 'none' } : { a: s.y, b: c, missing: 'none' }

/** 7 · 8 → 5 · 8 + 2 · 8; 9 · 7 → 10 · 7 − 7; 4 · 7 → 2 · 7 + 2 · 7. */
function decomposition(s: Split): Expr {
  const extra = s.r === 1 ? E.num(s.y) : timesY(s, s.r)
  return s.kind === 'minus' ? E.sub(timesY(s, s.anchor), extra) : E.add(timesY(s, s.anchor), extra)
}

/** Jumps of y on a number line: first to the core fact, then on (or back) to the product. */
function jumpScene(
  t: Toolkit,
  y: number,
  stop: number,
  end: number,
  first: Expr,
  second: Expr,
): NumberLineScene {
  return {
    type: 'number-line',
    min: 0,
    max: Math.max(stop, end),
    tick: y,
    labelEvery: 1,
    marks: [
      { at: stop, tone: 'a' },
      { at: end, tone: 'c' },
    ],
    jumps: [
      { from: 0, to: stop, label: t.plain(first) },
      { from: stop, to: end, label: t.plain(second) },
    ],
  }
}

/**
 * The split in a dot field (theory.md section 8 A): x rows of y dots, cut
 * after the core fact's rows. 7 · 8: 5 rows and 2 rows; 9 · 7: 10 rows with
 * the last one empty; 4 · 6: 2 rows and 2 rows.
 */
function splitScene(s: Split): DotFieldScene {
  if (s.kind === 'minus') {
    return {
      type: 'dot-field',
      rows: s.anchor,
      cols: s.y,
      splitRow: s.x,
      fill: [{ count: s.x * s.y, tone: 'a' }],
    }
  }
  return {
    type: 'dot-field',
    rows: s.x,
    cols: s.y,
    splitRow: s.anchor,
    fill: [
      { count: s.anchor * s.y, tone: 'a' },
      { count: s.r * s.y, tone: 'b' },
    ],
  }
}

const tensScene = (k: number): BaseTenBlocksScene => ({
  type: 'base-ten-blocks',
  groups: [{ hundreds: 0, tens: k, ones: 0 }],
})

const doubleScene = (k: number): TwentyFrameScene => ({
  type: 'twenty-frame',
  counters: [
    { count: k, tone: 'a' },
    { count: k, tone: 'b' },
  ],
})

// Explanation, hints, feedback (shared by both generators) --------------------------

function explainProduct(d: FactData, t: Toolkit): Step[] {
  const p = d.a * d.b
  const fact = productOf(d)
  const result = t.say('common.result', { result: E.eq(fact, E.num(p)) })
  if (has(d, 1)) return [t.say('num.mul.step.one', { a: d.a, b: d.b, p }), result]
  if (has(d, 10)) {
    const k = other(d, 10)
    return [{ ...t.say('num.mul.step.ten', { k, p }), scene: tensScene(k) }, result]
  }
  if (has(d, 2)) {
    const k = other(d, 2)
    return [
      {
        ...t.say('num.mul.step.twice', { fact, k, eq: E.eq(E.add(E.num(k), E.num(k)), E.num(p)) }),
        scene: doubleScene(k),
      },
      result,
    ]
  }
  if (has(d, 5)) {
    const k = other(d, 5)
    const ten = d.a === 5 ? E.mul(E.num(10), E.num(k)) : E.mul(E.num(k), E.num(10))
    return [
      {
        ...t.say('num.mul.step.half', { fact, ten, tenEq: E.eq(ten, E.num(10 * k)), p }),
        scene: jumpScene(t, k, p, 10 * k, fact, fact),
      },
      result,
    ]
  }

  const s = splitOf(d.a, d.b)
  const stop = s.anchor * s.y
  const extra = s.r * s.y
  const steps: Step[] = []
  if (s.kind === 'double') {
    steps.push(
      {
        ...t.say('num.mul.step.split-double', { fact, half: timesY(s, 2) }),
        scene: splitScene(s),
      },
      factStep(t.say('num.mul.step.core', { eq: E.eq(timesY(s, 2), E.num(stop)) }), factOf(s, 2)),
      t.say('num.mul.step.double', { eq: E.eq(E.add(E.num(stop), E.num(stop)), E.num(p)) }),
    )
  } else {
    steps.push(
      {
        ...t.say('num.mul.step.split', { eq: E.eq(fact, decomposition(s)) }),
        scene: splitScene(s),
      },
      factStep(
        t.say('num.mul.step.core', { eq: E.eq(timesY(s, s.anchor), E.num(stop)) }),
        factOf(s, s.anchor),
      ),
    )
    if (s.r > 1) {
      steps.push(
        factStep(
          t.say('num.mul.step.core', { eq: E.eq(timesY(s, s.r), E.num(extra)) }),
          factOf(s, s.r),
        ),
      )
    }
    steps.push(
      s.kind === 'plus'
        ? t.say('num.mul.step.add', { eq: E.eq(E.add(E.num(stop), E.num(extra)), E.num(p)) })
        : t.say('num.mul.step.subtract', { eq: E.eq(E.sub(E.num(stop), E.num(extra)), E.num(p)) }),
    )
  }
  steps.push(result)
  return steps
}

/** The missing factor x, the known factor y and the product p. */
function missingParts(d: FactData) {
  return d.missing === 'a' ? { x: d.a, y: d.b, p: d.a * d.b } : { x: d.b, y: d.a, p: d.a * d.b }
}

/** For a missing factor: start at 5 · y (x up to 7) or 10 · y, then one or two groups on. */
const anchorFor = (x: number) => (x <= 2 ? x : x <= 7 ? 5 : 10)

function anchorFact(d: FactData, anchor: number): FactData {
  const { y } = missingParts(d)
  return d.missing === 'a'
    ? { a: anchor, b: y, missing: 'none' }
    : { a: y, b: anchor, missing: 'none' }
}

function explainMissing(d: FactData, t: Toolkit): Step[] {
  const { x, y, p } = missingParts(d)
  const result = t.say('num.mul.step.missing-result', { eq: E.eq(productOf(d), E.num(p)), x })
  if (x === 1 || y === 1) return [t.say('num.mul.step.one', { a: d.a, b: d.b, p }), result]
  if (y === 10) {
    return [{ ...t.say('num.mul.step.tens-missing', { p, x }), scene: tensScene(x) }, result]
  }
  if (y === 2) {
    return [
      {
        ...t.say('num.mul.step.halve', { p, x, eq: E.eq(E.add(E.num(x), E.num(x)), E.num(p)) }),
        scene: doubleScene(x),
      },
      result,
    ]
  }
  const anchor = anchorFor(x)
  if (anchor === x) {
    // The missing factor is 2, 5 or 10 itself: the core fact's own reasoning finds it.
    return [...explainProduct({ a: d.a, b: d.b, missing: 'none' }, t).slice(0, -1), result]
  }
  const start = anchorFact(d, anchor)
  const stop = anchor * y
  const steps: Step[] = [
    factStep(t.say('num.mul.step.try', { eq: E.eq(productOf(start), E.num(stop)) }), start),
  ]
  const r = Math.abs(x - anchor)
  if (r > 0) {
    const more = p > stop
    const groups =
      r === 1 ? E.num(y) : d.missing === 'a' ? E.mul(E.num(r), E.num(y)) : E.mul(E.num(y), E.num(r))
    steps.push({
      ...t.say(more ? 'num.mul.step.more' : 'num.mul.step.less', {
        p,
        P: stop,
        r,
        y,
        eq: E.eq(more ? E.sub(E.num(p), E.num(stop)) : E.sub(E.num(stop), E.num(p)), E.num(r * y)),
      }),
      scene: jumpScene(t, y, stop, p, productOf(start), groups),
    })
  }
  steps.push(result)
  return steps
}

function explainFact(d: FactData, t: Toolkit): Step[] {
  return d.missing === 'none' ? explainProduct(d, t) : explainMissing(d, t)
}

/** "□ · 8 = 56" with the locale's multiplication sign, as rich text. */
function boxed(d: FactData, t: Toolkit): Said {
  const left = t.latex(E.num(d.a))
  const right = t.latex(E.num(d.b))
  const whole = t.latex(productOf(d))
  const op = whole.slice(left.length, whole.length - right.length)
  const l = d.missing === 'a' ? '\\square' : left
  const r = d.missing === 'b' ? '\\square' : right
  return { text: `$${l}${op}${r} = ${t.latex(E.num(d.a * d.b))}$`, spoken: '' }
}

function renderFact(d: FactData, t: Toolkit) {
  if (d.missing === 'none') {
    return {
      ...t.say('common.calculate', { expr: productOf(d) }),
      input: { kind: 'number' } as const,
    }
  }
  return {
    ...t.say('num.mul.prompt.missing', {
      eq: boxed(d, t),
      missing: d.missing,
      a: d.a,
      b: d.b,
      p: d.a * d.b,
    }),
    input: { kind: 'number' } as const,
  }
}

/** Hints for a fact or a missing factor; division facts reuse them for □ · d = a. */
export function hintsFact(d: FactData, t: Toolkit): Said[] {
  const fact = productOf(d)
  if (d.missing !== 'none') {
    const { x, y, p } = missingParts(d)
    const row = t.say('num.mul.hint.row', { y, p })
    if (x === 1 || y === 1) return [row]
    if (y === 10) return [row, t.say('num.mul.hint.tens-missing', { p })]
    if (y === 2) return [row, t.say('num.mul.hint.halve', { p })]
    // When x itself is 2, 5 or 10, the starting fact would give the answer away.
    if (anchorFor(x) === x) return [row, t.say('num.mul.hint.derive')]
    const start = anchorFact(d, anchorFor(x))
    return [
      row,
      t.say('num.mul.hint.start', { eq: E.eq(productOf(start), E.num(start.a * start.b)) }),
    ]
  }
  const groups = t.say('num.mul.hint.groups', { fact, a: d.a, b: d.b })
  if (has(d, 1)) return [groups]
  if (has(d, 10)) return [groups, t.say('num.mul.hint.ten', { k: other(d, 10) })]
  if (has(d, 2)) return [groups, t.say('num.mul.hint.twice', { k: other(d, 2) })]
  if (has(d, 5)) {
    const k = other(d, 5)
    return [
      groups,
      t.say('num.mul.hint.half', {
        ten: d.a === 5 ? E.mul(E.num(10), E.num(k)) : E.mul(E.num(k), E.num(10)),
      }),
    ]
  }
  const s = splitOf(d.a, d.b)
  const start = s.kind === 'double' ? 2 : s.anchor
  return [
    t.say('num.mul.hint.derive'),
    t.say('num.mul.hint.start', { eq: E.eq(timesY(s, start), E.num(start * s.y)) }),
  ]
}

function feedbackFact(tag: string, d: FactData, t: Toolkit): Said | undefined {
  const fact = productOf(d)
  switch (tag) {
    case 'num.mul.facts.neighbour-product': {
      const s = splitOf(d.a, d.b)
      return t.say('num.mul.feedback.neighbour', { eq: E.eq(fact, decomposition(s)) })
    }
    case 'num.mul.facts.added':
      return t.say('num.mul.feedback.added', { fact, a: d.a, b: d.b })
    case 'num.div.facts.off-by-one': {
      const { y, p } = missingParts(d)
      return t.say('num.mul.feedback.off-by-one', { y, p })
    }
    case 'num.mul.core.count-off-by-one': {
      const s = steppedFactor(d)
      if (s === undefined) return undefined
      return t.say('num.mul.feedback.count', { fact, k: (d.a * d.b) / s, s })
    }
    default:
      return undefined
  }
}

/** For a missing factor x: one fact too few or too many (theory: num.div.facts.off-by-one). */
function missingBugs(d: FactData): BugDef[] {
  const { x } = missingParts(d)
  return distinctBugs(numberValue(x), [
    x > 1 ? { tag: 'num.div.facts.off-by-one', answer: numberValue(x - 1) } : undefined,
    { tag: 'num.div.facts.off-by-one', answer: numberValue(x + 1) },
  ])
}

/** The factor counted in steps: 2, 5 or 10 (the second factor first), or n for n · n. */
function steppedFactor(d: FactData): number | undefined {
  for (const s of [2, 5, 10]) if (d.b === s) return s
  for (const s of [2, 5, 10]) if (d.a === s) return s
  return d.a === d.b && d.a > 1 ? d.a : undefined
}

const answerOf = (d: FactData) => ({ kind: 'number' as const, value: rat(valueOf(d)) })

/** 7 · 8, 8 · 7 and the missing-number forms are one fact to the student. */
const factKeyOf = (d: FactData) => `${Math.min(d.a, d.b)}x${Math.max(d.a, d.b)}`

function orderedPair(rng: Rng, x: number, y: number): [number, number] {
  return rng.chance(0.5) ? [x, y] : [y, x]
}

function missingSide(rng: Rng, allow: boolean): FactData['missing'] {
  if (!allow || rng.chance(0.5)) return 'none'
  return rng.chance(0.5) ? 'a' : 'b'
}

// num.mul.core ----------------------------------------------------------------------

interface CoreLevel extends LevelDef {
  readonly kind: 'two-ten' | 'five-one' | 'squares' | 'mixed'
}

const CORE_LEVELS: readonly CoreLevel[] = [
  {
    b: -1,
    kind: 'two-ten',
    names: localized(
      'Mal 2 und mal 10',
      'Fois 2 et fois 10',
      'Per 2 e per 10',
      'Times 2 and times 10',
      'Giadas 2 e giadas 10',
    ),
  },
  {
    b: -0.4,
    kind: 'five-one',
    names: localized(
      'Mal 5 und mal 1',
      'Fois 5 et fois 1',
      'Per 5 e per 1',
      'Times 5 and times 1',
      'Giadas 5 e giadas 1',
    ),
  },
  {
    b: 0.2,
    kind: 'squares',
    names: localized(
      'Quadratzahlen',
      'Nombres carrés',
      'Numeri quadrati',
      'Square numbers',
      'Dumbers quadrats',
    ),
  },
  {
    b: 0.8,
    kind: 'mixed',
    names: localized(
      'Alle Kernaufgaben gemischt, auch mit fehlender Zahl',
      'Tous les calculs de base mélangés, aussi avec un nombre manquant',
      'Tutti i calcoli di base misti, anche con un numero mancante',
      'All core facts mixed, also with a missing number',
      'Tut ils quints da basa maschadads, era cun in dumber che manca',
    ),
  },
]

function coreFits(d: FactData, level: CoreLevel): boolean {
  const { a, b } = d
  const inRange = a >= 1 && a <= 10 && b >= 1 && b <= 10
  if (!inRange || !isCoreFact(a, b)) return false
  switch (level.kind) {
    case 'two-ten':
      return (has(d, 2) || has(d, 10)) && !has(d, 1) && d.missing === 'none'
    case 'five-one':
      return (has(d, 5) || has(d, 1)) && !has(d, 2) && !has(d, 10) && d.missing === 'none'
    case 'squares':
      return a === b && a >= 3 && a <= 9 && a !== 5 && d.missing === 'none'
    case 'mixed':
      return !has(d, 1)
  }
}

export const coreGenerator = defineGenerator({
  id: CORE_GENERATOR,
  skill: 'num.mul.core',
  levels: CORE_LEVELS,
  generate(level, rng): FactData {
    switch (level.kind) {
      case 'two-ten': {
        const [a, b] = orderedPair(rng, rng.pick([2, 10]), rng.int(2, 10))
        return { a, b, missing: 'none' }
      }
      case 'five-one': {
        const [a, b] = orderedPair(rng, rng.chance(0.85) ? 5 : 1, rng.pick([3, 4, 5, 6, 7, 8, 9]))
        return { a, b, missing: 'none' }
      }
      case 'squares': {
        const k = rng.pick([3, 4, 6, 7, 8, 9])
        return { a: k, b: k, missing: 'none' }
      }
      case 'mixed': {
        const kind = rng.pick(['2', '5', '10', 'square'])
        const k = rng.int(2, 10)
        const [a, b] = kind === 'square' ? [k, k] : orderedPair(rng, Number(kind), k)
        return { a, b, missing: missingSide(rng, true) }
      }
    }
  },
  check: (d, level) => (coreFits(d, level) ? [] : ['does not fit the level']),
  fact: factKeyOf,
  answer: answerOf,
  bugs(d) {
    if (d.missing !== 'none') return missingBugs(d)
    const s = steppedFactor(d)
    if (s === undefined) return []
    const p = d.a * d.b
    return distinctBugs(numberValue(p), [
      { tag: 'num.mul.core.count-off-by-one', answer: numberValue(p - s) },
      { tag: 'num.mul.core.count-off-by-one', answer: numberValue(p + s) },
    ])
  },
  render: renderFact,
  explain: explainFact,
  hints: hintsFact,
  feedback: feedbackFact,
})

// num.mul.facts ---------------------------------------------------------------------

type Pair = readonly [number, number]

interface FactsLevel extends LevelDef {
  readonly pairs: readonly Pair[]
  readonly missing: boolean
}

const ONE_STEP: readonly Pair[] = [
  [3, 4],
  [3, 6],
  [4, 6],
  [3, 9],
  [4, 9],
]
const THREE_FOUR: readonly Pair[] = [
  [3, 7],
  [3, 8],
  [4, 7],
  [4, 8],
]
const HARDEST: readonly Pair[] = [
  [6, 7],
  [6, 8],
  [6, 9],
  [7, 8],
  [7, 9],
  [8, 9],
]

const FACTS_LEVELS: readonly FactsLevel[] = [
  {
    b: -1,
    pairs: ONE_STEP,
    missing: false,
    names: localized(
      'Mit 3, 4 und 9: ein Schritt von einer Kernaufgabe',
      `Avec 3, 4 et 9${NBSP}: à un pas d’un calcul de base`,
      'Con 3, 4 e 9: a un passo da un calcolo di base',
      'With 3, 4 and 9: one step from a core fact',
      'Cun 3, 4 e 9: in pass davent d’in quint da basa',
    ),
  },
  {
    b: -0.4,
    pairs: THREE_FOUR,
    missing: false,
    names: localized(
      'Mal 3 und mal 4 mit 7 und 8',
      'Fois 3 et fois 4 avec 7 et 8',
      'Per 3 e per 4 con 7 e 8',
      'Times 3 and times 4 with 7 and 8',
      'Giadas 3 e giadas 4 cun 7 ed 8',
    ),
  },
  {
    b: 0.3,
    pairs: HARDEST,
    missing: false,
    names: localized(
      'Die schwierigsten: 6, 7, 8 und 9 untereinander',
      `Les plus difficiles${NBSP}: 6, 7, 8 et 9 entre eux`,
      'I più difficili: 6, 7, 8 e 9 tra loro',
      'The hardest: 6, 7, 8 and 9 with each other',
      'Ils pli difficils: 6, 7, 8 e 9 tranter els',
    ),
  },
  {
    b: 0.8,
    pairs: [...ONE_STEP, ...THREE_FOUR, ...HARDEST],
    missing: true,
    names: localized(
      'Alle gemischt, auch mit fehlender Zahl',
      'Tout mélangé, aussi avec un nombre manquant',
      'Tutto misto, anche con un numero mancante',
      'All mixed, also with a missing number',
      'Tut maschadà, era cun in dumber che manca',
    ),
  },
]

function factsFit(d: FactData, level: FactsLevel): boolean {
  const inLevel = level.pairs.some(([x, y]) => (d.a === x && d.b === y) || (d.a === y && d.b === x))
  return inLevel && (level.missing || d.missing === 'none')
}

export const factsGenerator = defineGenerator({
  id: FACTS_GENERATOR,
  skill: 'num.mul.facts',
  levels: FACTS_LEVELS,
  generate(level, rng): FactData {
    const [x, y] = rng.pick(level.pairs)
    const [a, b] = orderedPair(rng, x, y)
    return { a, b, missing: missingSide(rng, level.missing) }
  },
  check: (d, level) => (factsFit(d, level) ? [] : ['does not fit the level']),
  fact: factKeyOf,
  answer: answerOf,
  bugs(d) {
    if (d.missing !== 'none') return missingBugs(d)
    const p = d.a * d.b
    const neighbours: Pair[] = [
      [d.a - 1, d.b],
      [d.a + 1, d.b],
      [d.a, d.b - 1],
      [d.a, d.b + 1],
    ]
    return distinctBugs(numberValue(p), [
      ...neighbours.map(([x, y]) => ({
        tag: 'num.mul.facts.neighbour-product',
        answer: numberValue(x * y),
      })),
      { tag: 'num.mul.facts.added', answer: numberValue(d.a + d.b) },
    ])
  },
  render: renderFact,
  explain: explainFact,
  hints: hintsFact,
  feedback: feedbackFact,
})
