/**
 * Adding and subtracting negative numbers (theory.md): stages 2–6 of section 3
 * as five levels, the bug rules of section 6, moves on the number line
 * (sections 4, 5 and 8 A) and "subtracting is adding the opposite".
 */
import { E, rat, type Equation, type Expr, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type BugDef,
  type LevelDef,
  type NumberLineScene,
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
