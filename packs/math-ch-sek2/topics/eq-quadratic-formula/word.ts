/**
 * eq.quad.word (theory.md sections 4 and 7): set up a quadratic equation, solve it and keep the
 * solution that fits. Level 1: number riddles (consecutive numbers, a square and a multiple).
 * 2: a rectangle with sides x and x + d; width or length. 3: a path of constant width around a
 * lawn. 4: a vertical throw, landing time rounded. 5: ticket price and revenue, two prices.
 */
import { E, R, rat, toRappen, type Equation, type Expr, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  localized,
  moneyInput,
  numberValue,
  type BugDef,
  type InputSpec,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { formulaSteps } from './formula.ts'
import { TAG, coeffs, poly, polyExpr, round2, solve, surdValue, x, type Q } from './quad.ts'

export type WordForm = 'consecutive' | 'square' | 'rectangle' | 'frame' | 'throw' | 'tickets'

export interface WordData {
  readonly stage: 1 | 2 | 3 | 4 | 5
  readonly form: WordForm
  /**
   * consecutive: n (the smaller number). square: n (the number), m (the other root is −m).
   * rectangle: n (width), m (difference d). frame: n, m (lawn length and width), w (path width).
   * throw: n (h₀ in m), m (v₀ in m/s). tickets: n, m (the two prices), k (fewer tickets per franc).
   */
  readonly n: number
  readonly m: number
  readonly w?: number
  readonly k?: number
  /** What is asked: the unknown itself or a quantity derived from it. */
  readonly ask: 'unknown' | 'derived' | 'lower' | 'higher'
}

interface WordLevel extends LevelDef {
  readonly stage: WordData['stage']
}

const WORD_LEVELS: readonly WordLevel[] = [
  {
    b: -1,
    stage: 1,
    names: localized(
      'Zahlenrätsel',
      'Devinettes de nombres',
      'Indovinelli numerici',
      'Number riddles',
      'Enigmas da dumbers',
    ),
  },
  {
    b: -0.4,
    stage: 2,
    names: localized('Rechtecke', 'Rectangles', 'Rettangoli', 'Rectangles', 'Rectanguls'),
  },
  {
    b: 0.2,
    stage: 3,
    names: localized(
      'Weg um einen Rasen',
      'Chemin autour d’une pelouse',
      'Sentiero attorno a un prato',
      'A path around a lawn',
      'Senda enturn in tschispet',
    ),
  },
  {
    b: 0.8,
    stage: 4,
    names: localized(
      'Senkrechter Wurf',
      'Lancer vertical',
      'Lancio verticale',
      'Throwing upwards',
      'Bittar vertical',
    ),
  },
  {
    b: 1.3,
    stage: 5,
    names: localized(
      'Preis und Einnahmen',
      'Prix et recette',
      'Prezzo e incasso',
      'Price and revenue',
      'Pretsch ed entradas',
    ),
  },
]

// The equation ---------------------------------------------------------------------------

/** The normal form a·x² + b·x + c = 0 of the item (whole coefficients, a > 0). */
function normalCoeffs(d: WordData): [number, number, number] {
  switch (d.form) {
    case 'consecutive':
      return [1, 1, -d.n * (d.n + 1)]
    case 'square':
      return [1, -(d.n - d.m), -d.n * d.m]
    case 'rectangle':
      return [1, d.m, -d.n * (d.n + d.m)]
    case 'frame': {
      // (L + 2x)(W + 2x) − L·W = P, times 1 (P is whole): 4x² + 2(L + W)x − P = 0.
      return [4, 2 * (d.n + d.m), -pathArea(d)]
    }
    case 'throw':
      // h₀ + v₀·t − 5t² = 0, times −1.
      return [5, -d.m, -d.n]
    case 'tickets': {
      const k = d.k!
      return [k, -k * (d.n + d.m), k * d.n * d.m]
    }
  }
}

const pathArea = (d: WordData) => {
  const w = d.w!
  return (d.n + 2 * w) * (d.m + 2 * w) - d.n * d.m
}

const solutionsOf = (d: WordData) => {
  const [a, b, c] = normalCoeffs(d)
  return solve(coeffs(a, b, c)).map(surdValue)
}

/** The value of the asked quantity for a solution s of the equation. */
function quantity(d: WordData, s: number): number {
  switch (d.form) {
    case 'consecutive':
      return d.ask === 'derived' ? s + 1 : s
    case 'rectangle':
      return d.ask === 'derived' ? s + d.m : s
    case 'frame':
      return d.ask === 'derived' ? d.n + 2 * s : s
    case 'tickets':
      return d.ask === 'derived' ? d.k! * (d.n + d.m) - d.k! * s : s
    default:
      return s
  }
}

/** The solution of the equation that answers the question. */
function chosen(d: WordData): number {
  const [s1, s2] = solutionsOf(d) as [number, number]
  if (d.form === 'tickets') return d.ask === 'lower' ? s1 : s2
  return s2
}

const exact = (v: number): Q => R.fromNumber(Math.round(v * 1000) / 1000)

function answerValue(d: WordData): Q {
  const v = quantity(d, chosen(d))
  return d.form === 'throw' ? round2(v) : exact(v)
}

// Generating -----------------------------------------------------------------------------

const W_STEPS = [0.5, 1, 1.5, 2, 2.5, 3] as const

function bodyOf(stage: WordData['stage'], rng: Rng): WordData {
  switch (stage) {
    case 1: {
      if (rng.chance(0.5)) {
        const n = rng.int(5, 20)
        return { stage, form: 'consecutive', n, m: 0, ask: rng.chance(0.5) ? 'unknown' : 'derived' }
      }
      const n = rng.int(5, 20)
      const m = rng.int(1, n - 2)
      return { stage, form: 'square', n, m, ask: 'unknown' }
    }
    case 2: {
      const m = rng.int(1, 8)
      const n = rng.int(2, 20 - m)
      return { stage, form: 'rectangle', n, m, ask: rng.chance(0.5) ? 'unknown' : 'derived' }
    }
    case 3: {
      const m = rng.int(3, 10)
      const n = rng.int(m + 1, 15)
      const w = rng.pick(W_STEPS)
      return { stage, form: 'frame', n, m, w, ask: rng.chance(0.6) ? 'unknown' : 'derived' }
    }
    case 4: {
      return { stage, form: 'throw', n: rng.int(1, 20), m: rng.int(5, 25), ask: 'unknown' }
    }
    case 5: {
      const k = rng.pick([2, 4, 5, 10])
      const n = rng.int(4, 20)
      const m = rng.int(n + 2, 40)
      const ask = rng.pick(['lower', 'higher', 'derived'] as const)
      return { stage, form: 'tickets', n, m, k, ask }
    }
  }
}

function wordFits(d: WordData, level: WordLevel): string[] {
  const problems: string[] = []
  if (d.stage !== level.stage) problems.push(`stage ${level.stage}`)
  const sols = solutionsOf(d)
  if (sols.length !== 2) problems.push('two solutions')
  switch (level.stage) {
    case 1:
      if (d.form !== 'consecutive' && d.form !== 'square') problems.push('number riddle')
      if (d.n < 5 || d.n > 20) problems.push('solutions 5 to 20')
      break
    case 2:
      if (d.form !== 'rectangle' || d.m < 1 || d.m > 8 || d.n + d.m > 20)
        problems.push('d 1 to 8, sides up to 20 m')
      break
    case 3:
      if (d.form !== 'frame' || !W_STEPS.includes(d.w as (typeof W_STEPS)[number]))
        problems.push('widths 0.5 to 3 m')
      break
    case 4:
      if (d.form !== 'throw' || d.n < 1 || d.n > 20 || d.m < 5 || d.m > 25)
        problems.push('h₀ 1 to 20 m, v₀ 5 to 25 m/s')
      break
    case 5:
      if (d.form !== 'tickets' || d.n >= d.m) problems.push('two prices')
      break
  }
  return problems
}

// Answers --------------------------------------------------------------------------------

const TOLERANCE = rat(1, 100)

function wordAnswer(d: WordData) {
  return d.form === 'throw'
    ? { kind: 'number' as const, value: answerValue(d), tolerance: TOLERANCE }
    : { kind: 'number' as const, value: answerValue(d) }
}

function wordBugs(d: WordData): BugDef[] {
  const [s1] = solutionsOf(d) as [number, number]
  const value = (v: number) => (d.form === 'throw' ? round2(v) : exact(v))
  const bugs: (BugDef | undefined)[] = []
  if (d.form !== 'tickets') {
    // The negative solution kept, as the asked quantity.
    bugs.push({ tag: TAG.negativeKept, answer: numberValue(value(quantity(d, s1))) })
  }
  if (d.ask === 'derived') {
    bugs.push({ tag: TAG.otherQuantity, answer: numberValue(value(chosen(d))) })
  }
  return distinctBugs(numberValue(answerValue(d)), bugs)
}

// Rendering ------------------------------------------------------------------------------

const UNIT: Record<WordForm, string | undefined> = {
  consecutive: undefined,
  square: undefined,
  rectangle: 'm',
  frame: 'm',
  throw: 's',
  tickets: undefined,
}

function inputOf(d: WordData, t: Toolkit): InputSpec {
  if (d.form === 'tickets')
    return d.ask === 'derived' ? { kind: 'number', keypad: 'digits' } : moneyInput(t, 'digits')
  const unit = UNIT[d.form]
  return unit ? { kind: 'number', unit: { text: unit } } : { kind: 'number', keypad: 'digits' }
}

const tVar = E.v('t')

function promptOf(d: WordData, t: Toolkit): Said {
  switch (d.form) {
    case 'consecutive':
      return t.say('eq.quad.word.prompt.consecutive', {
        product: d.n * (d.n + 1),
        ask: d.ask,
      })
    case 'square':
      return t.say('eq.quad.word.prompt.square', { more: d.n * d.m, k: d.n - d.m })
    case 'rectangle':
      return t.say('eq.quad.word.prompt.rectangle', {
        d: d.m,
        area: d.n * (d.n + d.m),
        ask: d.ask,
      })
    case 'frame':
      return t.say('eq.quad.word.prompt.frame', {
        l: d.n,
        w: d.m,
        area: pathArea(d),
        ask: d.ask,
      })
    case 'throw':
      return t.say('eq.quad.word.prompt.throw', {
        h: d.n,
        v: d.m,
        eq: E.eq(
          E.v('h'),
          E.add(E.num(d.n), E.mul(E.num(d.m), tVar), E.neg(E.mul(E.num(5), E.pow(tVar, 2)))),
        ),
      })
    case 'tickets': {
      const k = d.k!
      const total = k * (d.n + d.m)
      return t.say('eq.quad.word.prompt.tickets', {
        total,
        k,
        revenue: t.money(toRappen(k * d.n * d.m)),
        ask: d.ask,
      })
    }
  }
}

// Explaining -----------------------------------------------------------------------------

/** The equation as first set up from the text. */
function setUpEq(d: WordData): Equation {
  switch (d.form) {
    case 'consecutive':
      return E.eq(E.mul(x, E.group(E.add(x, E.num(1)))), E.num(d.n * (d.n + 1)))
    case 'square':
      return E.eq(E.pow(x, 2), E.add(E.mul(E.num(d.n - d.m), x), E.num(d.n * d.m)))
    case 'rectangle':
      return E.eq(E.mul(x, E.group(E.add(x, E.num(d.m)))), E.num(d.n * (d.n + d.m)))
    case 'frame': {
      const side = (s: number) => E.group(E.add(E.num(s), E.mul(E.num(2), x)))
      return E.eq(
        E.sub(E.mul(side(d.n), side(d.m)), E.mul(E.num(d.n), E.num(d.m))),
        E.num(pathArea(d)),
      )
    }
    case 'throw':
      return E.eq(
        E.add(E.num(d.n), E.mul(E.num(d.m), tVar), E.neg(E.mul(E.num(5), E.pow(tVar, 2)))),
        E.num(0),
      )
    case 'tickets': {
      const k = d.k!
      return E.eq(
        E.mul(x, E.group(E.sub(E.num(k * (d.n + d.m)), E.mul(E.num(k), x)))),
        E.num(k * d.n * d.m),
      )
    }
  }
}

function normalExpr(d: WordData): Expr {
  const [a, b, c] = normalCoeffs(d)
  const p = polyExpr(poly(a, b, c))
  return d.form === 'throw' ? substituteT(p) : p
}

/** x → t in a polynomial expression (the throw uses t). */
function substituteT(e: Expr): Expr {
  switch (e.t) {
    case 'var':
      return e.name === 'x' ? tVar : e
    case 'add':
      return E.add(...e.args.map(substituteT))
    case 'mul':
      return E.mul(...e.args.map(substituteT))
    case 'neg':
      return E.neg(substituteT(e.arg))
    case 'pow':
      return E.pow(substituteT(e.base), substituteT(e.exp))
    case 'div':
      return E.frac(substituteT(e.num), substituteT(e.den))
    default:
      return e
  }
}

function explainWord(d: WordData, t: Toolkit): Step[] {
  const steps: Step[] = []
  const name = d.form === 'throw' ? 't' : 'x'
  const v = E.v(name)
  steps.push(t.say('eq.quad.word.step.unknown', { x: v, form: d.form, d: d.m }))
  steps.push(t.say('eq.quad.word.step.equation', { eq: setUpEq(d) }))
  steps.push(
    t.say(d.form === 'throw' ? 'eq.quad.word.step.normal-negate' : 'eq.quad.word.step.normal', {
      eq: E.eq(normalExpr(d), E.num(0)),
    }),
  )
  let [a, b, c] = normalCoeffs(d)
  if (d.form === 'tickets') {
    // Divide by k first: x² − (p₁ + p₂)x + p₁·p₂ = 0.
    ;[a, b, c] = [1, -(d.n + d.m), d.n * d.m]
    steps.push(
      t.say('eq.quad.formula.step.divide', {
        k: d.k!,
        eq: E.eq(polyExpr(poly(a, b, c)), E.num(0)),
      }),
    )
  }
  steps.push(...formulaSteps(t, coeffs(a, b, c), { rounded: d.form === 'throw', name }))
  const [s1] = solutionsOf(d) as [number, number]
  if (d.form === 'tickets') steps.push(t.say('eq.quad.word.step.both', { ask: d.ask }))
  else
    steps.push(
      t.say('eq.quad.word.step.drop', {
        x: v,
        neg: d.form === 'throw' ? round2(s1) : exact(s1),
        form: d.form,
      }),
    )
  steps.push(
    t.say('eq.quad.word.step.answer', {
      form: d.form,
      ask: d.ask,
      v:
        d.form === 'tickets' && d.ask !== 'derived'
          ? t.money(toRappen(answerValue(d)))
          : answerValue(d),
      x: E.eq(v, E.num(d.form === 'throw' ? round2(chosen(d)) : exact(chosen(d)))),
    }),
  )
  return steps
}

function wordHints(d: WordData, t: Toolkit): Said[] {
  return [
    t.say('eq.quad.word.hint.setup', { form: d.form }),
    t.say('eq.quad.word.hint.equation', { eq: E.eq(normalExpr(d), E.num(0)) }),
  ]
}

function wordFeedback(tag: string, d: WordData, t: Toolkit): Said | undefined {
  switch (tag) {
    case TAG.negativeKept:
      return t.say('eq.quad.word.feedback.negative-kept', { form: d.form })
    case TAG.otherQuantity:
      return t.say('eq.quad.word.feedback.other-quantity', {
        form: d.form,
        x: E.eq(x, E.num(exact(chosen(d)))),
      })
    default:
      return undefined
  }
}

// Generator ------------------------------------------------------------------------------

/** One checked problem per stage, for when sampling finds none. */
const FALLBACK: Readonly<Record<(typeof WORD_LEVELS)[number]['stage'], WordData>> = {
  1: { stage: 1, form: 'consecutive', n: 7, m: 0, ask: 'derived' },
  2: { stage: 2, form: 'rectangle', n: 3, m: 3, ask: 'unknown' },
  3: { stage: 3, form: 'frame', n: 11, m: 8, w: 1.5, ask: 'derived' },
  4: { stage: 4, form: 'throw', n: 7, m: 7, ask: 'unknown' },
  5: { stage: 5, form: 'tickets', n: 13, m: 32, k: 5, ask: 'lower' },
}

export const wordGenerator = defineGenerator({
  id: 'eq.quad.word.basic',
  skill: 'eq.quad.word',
  levels: WORD_LEVELS,
  candidate: (level, rng): WordData => bodyOf(level.stage, rng),
  fallback: (level) => FALLBACK[level.stage],
  attempts: 100,
  check: (d, level) => wordFits(d, level),
  answer: wordAnswer,
  bugs: wordBugs,
  render: (d, t) => ({ ...promptOf(d, t), input: inputOf(d, t) }),
  explain: explainWord,
  hints: wordHints,
  feedback: wordFeedback,
})
