/**
 * fn.power (theory.md sections 3, 5 and 7): power functions f(x) = xⁿ with an integer n.
 * Level 1 asks a value (negative bases, negative exponents as a fraction), level 2 which point lies
 * on the graph (choice), level 3 the value at −a from the symmetry, level 4 the behaviour for
 * x → ±∞ or near 0 (choice), level 5 the term that fits a description in words (choice).
 * There is no plot to read from: graph facts are given in words.
 */
import { E, R, rat, type AnswerValue, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  localized,
  numberValue,
  type BugDef,
  type LevelDef,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { num, pointMath, pointSaid, q, toNumber, valueOf, x, type Q } from './poly.ts'

export const POWER_TAG = {
  negativeExponent: 'fn.power.negative-exponent-negative',
  oddEvenSign: 'fn.power.odd-even-sign',
  symmetry: 'fn.power.symmetry-wrong',
} as const

export type PowerAsk = 'value' | 'point' | 'symmetry' | 'limit' | 'match'
export type Toward = 'plus' | 'minus' | 'zero' | 'zero-right' | 'zero-left'
export type PowerClass = 'even-pos' | 'odd-pos' | 'even-neg' | 'odd-neg'

export interface PowerOption {
  readonly x: Q
  readonly y: Q
  readonly tag?: string
}

export interface FnPowerData {
  readonly ask: PowerAsk
  /** The exponent (value, point, limit; symmetry with the form 'power'). */
  readonly n: number
  /** The input (value), the x of the asked point (point), or a (symmetry). */
  readonly a: number
  /** Point: the four points, the correct one among them. */
  readonly points?: readonly PowerOption[]
  /** Symmetry: f(a), how the symmetry is given. */
  readonly fa?: Q
  readonly given?: 'words' | 'power'
  /** Limit: where x goes. */
  readonly toward?: Toward
  /** Limit: the factor k of f(x) = k·xⁿ (1 if absent). */
  readonly k?: number
  /** Match: the four exponents in option order, the class described, and how. */
  readonly exps?: readonly number[]
  readonly cls?: PowerClass
  readonly describe?: 'shape' | 'limits'
}

type Stage = 1 | 2 | 3 | 4 | 5

interface PowerLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly PowerLevel[] = [
  {
    b: -1.2,
    stage: 1,
    names: localized(
      'Funktionswerte',
      'Valeurs de la fonction',
      'Valori della funzione',
      'Function values',
      'Valurs da la funcziun',
    ),
  },
  {
    b: -0.5,
    stage: 2,
    names: localized(
      'Punkte auf dem Graphen',
      'Points du graphe',
      'Punti del grafico',
      'Points on the graph',
      'Puncts sin il grafic',
    ),
  },
  {
    b: 0.2,
    stage: 3,
    names: localized('Symmetrie', 'Symétrie', 'Simmetria', 'Symmetry', 'Simmetria'),
  },
  {
    b: 0.8,
    stage: 4,
    names: localized(
      'Verhalten im Unendlichen und bei 0',
      'Comportement à l’infini et près de 0',
      'Comportamento all’infinito e vicino a 0',
      'Behaviour at infinity and near 0',
      'Cumportament a l’infinit e datiers da 0',
    ),
  },
  {
    b: 1.3,
    stage: 5,
    names: localized(
      'Term und Beschreibung',
      'Terme et description',
      'Termine e descrizione',
      'Term and description',
      'Term e descripziun',
    ),
  },
]

const K = 'fn.power'
const LIMITS = ['plus', 'minus', 'zero'] as const
const CLASSES: readonly PowerClass[] = ['even-pos', 'odd-pos', 'even-neg', 'odd-neg']

// The mathematics ------------------------------------------------------------------------

/** aⁿ exactly, for an integer n and a ≠ 0 when n < 0. */
export const powQ = (a: Q | number, n: number): Q => {
  const base = typeof a === 'number' ? rat(a) : a
  let out = R.ONE
  for (let i = 0; i < Math.abs(n); i++) out = R.mul(out, base)
  return n < 0 ? R.div(R.ONE, out) : out
}

/** True if the point lies on y = xⁿ (never at x = 0 for n < 0). */
const isOn = (o: PowerOption, n: number): boolean =>
  !(R.sign(o.x) === 0 && n < 0) && R.eq(o.y, powQ(o.x, n))

const classOf = (n: number): PowerClass =>
  `${n % 2 === 0 ? 'even' : 'odd'}-${n > 0 ? 'pos' : 'neg'}` as PowerClass

const isEven = (n: number) => n % 2 === 0

/** A negative factor k turns +∞ into −∞ and back; 0 stays. */
const withK = (d: FnPowerData, index: number): number =>
  (d.k ?? 1) < 0 && index < 2 ? 1 - index : index

/** Limit: the index of the right option (0: +∞, 1: −∞, 2: 0). */
function limitIndex(n: number, toward: Toward): number {
  if (n > 0) return toward === 'plus' || isEven(n) ? 0 : 1
  if (toward === 'plus' || toward === 'minus') return 2
  if (toward === 'zero-left' && !isEven(n)) return 1
  return 0
}

// Generating -----------------------------------------------------------------------------

function stage1(rng: Rng): FnPowerData {
  const n = rng.pick([-4, -3, -2, -1, -2, -3, 2, 3, 4, 5, 6, 3, 4])
  if (n < 0) {
    const abs = rng.int(2, n === -4 ? 3 : 4)
    const a = isEven(n) && rng.chance(0.5) ? -abs : abs
    return { ask: 'value', n, a }
  }
  const max = n <= 3 ? 5 : n === 4 ? 4 : 3
  const abs = rng.int(2, max)
  return { ask: 'value', n, a: rng.chance(0.6) ? -abs : abs }
}

function stage2(rng: Rng): FnPowerData {
  const n = rng.pick([-3, -2, -1, 2, 3, 4, 5])
  const a = rng.pick(n === 5 ? [-1, 2, -2] : [-2, -1, 2, -2])
  const correct = { x: q(a), y: powQ(a, n) }
  const onGraph = (o: PowerOption) => isOn(o, n)
  const candidates: PowerOption[] = [
    {
      x: q(a),
      y: R.neg(powQ(a, n)),
      ...(n > 0 && isEven(n) && a < 0 ? { tag: POWER_TAG.oddEvenSign } : {}),
    },
    ...(n < 0 ? [{ x: q(a), y: R.neg(powQ(a, -n)), tag: POWER_TAG.negativeExponent }] : []),
    ...(!isEven(n) ? [{ x: q(-a), y: powQ(a, n), tag: POWER_TAG.symmetry }] : []),
    { x: q(a), y: q(n * a) },
    { x: q(a), y: powQ(a, n + (n > 0 ? 1 : -1)) },
    { x: q(a + 1), y: powQ(a, n) },
    { x: q(a), y: R.add(powQ(a, n), R.ONE) },
  ]
  const options: PowerOption[] = [correct]
  for (const c of candidates) {
    if (options.length === 4) break
    if (onGraph(c) || options.some((o) => R.eq(o.x, c.x) && R.eq(o.y, c.y))) continue
    options.push(c)
  }
  return { ask: 'point', n, a, points: rng.shuffle(options) }
}

function stage3(rng: Rng): FnPowerData {
  const a = rng.int(1, 6)
  const fa = rng.chance(0.5) ? q(rng.int(-19, 19), 2) : q(rng.int(-12, 12))
  const nz = R.sign(fa) === 0 ? q(7, 2) : fa
  if (rng.chance(0.5)) return { ask: 'symmetry', n: rng.pick([2, 4]), a, fa: nz, given: 'words' }
  return { ask: 'symmetry', n: rng.pick([-3, -2, -1, 2, 3, 4, 5]), a, fa: nz, given: 'power' }
}

function stage4(rng: Rng): FnPowerData {
  const n = rng.pick([-4, -3, -2, -1, 2, 3, 4, 5, 6])
  let toward: Toward
  if (n > 0) toward = rng.chance(0.7) ? 'minus' : 'plus'
  else if (rng.chance(0.3)) toward = rng.chance(0.5) ? 'plus' : 'minus'
  else if (isEven(n)) toward = 'zero'
  else toward = rng.chance(0.5) ? 'zero-left' : 'zero-right'
  const k = rng.pick([1, 1, 1, 2, 3, -1, -2])
  return { ask: 'limit', n, a: 0, toward, ...(k === 1 ? {} : { k }) }
}

function stage5(rng: Rng): FnPowerData {
  const exps = rng.shuffle([
    rng.pick([2, 4, 6]),
    rng.pick([3, 5]),
    rng.pick([-2, -4]),
    rng.pick([-1, -3]),
  ])
  return {
    ask: 'match',
    n: 0,
    a: 0,
    exps,
    cls: rng.pick(CLASSES),
    describe: rng.chance(0.5) ? 'shape' : 'limits',
  }
}

const GENERATE: Record<Stage, (rng: Rng) => FnPowerData> = {
  1: stage1,
  2: stage2,
  3: stage3,
  4: stage4,
  5: stage5,
}

function fits(d: FnPowerData, level: PowerLevel): string[] {
  const problems: string[] = []
  const expected: Record<Stage, PowerAsk> = {
    1: 'value',
    2: 'point',
    3: 'symmetry',
    4: 'limit',
    5: 'match',
  }
  if (d.ask !== expected[level.stage]) problems.push(`ask ${d.ask} at this level`)
  if (d.ask !== 'match' && (d.n === 0 || d.n === 1 || d.n < -5 || d.n > 6))
    problems.push('n in −5…6, not 0 or 1')
  if (d.ask === 'value') {
    if (Math.abs(d.a) < 2 || Math.abs(d.a) > 5) problems.push('|x| in 2…5')
    if (d.n < 0 && !isEven(d.n) && d.a < 0) problems.push('no negative non-whole fraction')
    if (Math.abs(toNumber(powQ(d.a, Math.abs(d.n)))) > 1024) problems.push('|xⁿ| at most 1024')
  }
  if (d.ask === 'point') {
    const pts = d.points ?? []
    const right = pts.filter((o) => isOn(o, d.n))
    if (pts.length !== 4 || right.length !== 1) problems.push('four points, one on the graph')
  }
  if (d.ask === 'symmetry' && (!d.fa || R.sign(d.fa) === 0)) problems.push('f(a) not 0')
  if (d.ask === 'match' && (d.exps ?? []).length !== 4) problems.push('four terms')
  return problems
}

// Answers and bugs -----------------------------------------------------------------------

const valueOfPower = (d: FnPowerData): Q => powQ(d.a, d.n)

const symmetryValue = (d: FnPowerData): Q => (isEven(d.n) ? d.fa! : R.neg(d.fa!))

function answerOf(d: FnPowerData): AnswerValue {
  switch (d.ask) {
    case 'value':
      return d.n < 0 ? { kind: 'fraction', value: valueOfPower(d) } : numberValue(valueOfPower(d))
    case 'point':
      return {
        kind: 'choice',
        index: (d.points ?? []).findIndex((o) => isOn(o, d.n)),
      }
    case 'symmetry':
      return numberValue(symmetryValue(d))
    case 'limit':
      return { kind: 'choice', index: withK(d, limitIndex(d.n, d.toward!)) }
    case 'match':
      return { kind: 'choice', index: (d.exps ?? []).findIndex((n) => classOf(n) === d.cls) }
  }
}

function powerBugs(d: FnPowerData): BugDef[] {
  const correct = answerOf(d)
  const choice = (tag: string, index: number): BugDef | undefined =>
    index >= 0 ? { tag, answer: { kind: 'choice', index } } : undefined
  switch (d.ask) {
    case 'value': {
      const bugs: (BugDef | undefined)[] = []
      if (d.n < 0)
        bugs.push({
          tag: POWER_TAG.negativeExponent,
          answer: { kind: 'fraction', value: R.neg(powQ(d.a, -d.n)) },
        })
      if (d.n > 0 && isEven(d.n) && d.a < 0)
        bugs.push({ tag: POWER_TAG.oddEvenSign, answer: numberValue(R.neg(valueOfPower(d))) })
      return distinctBugs(correct, bugs)
    }
    case 'point':
      return distinctBugs(
        correct,
        (d.points ?? []).map((o, i) => (o.tag ? choice(o.tag, i) : undefined)),
      )
    case 'symmetry':
      return distinctBugs(correct, [
        { tag: POWER_TAG.symmetry, answer: numberValue(R.neg(symmetryValue(d))) },
      ])
    case 'limit': {
      const t = d.toward!
      const bugs: (BugDef | undefined)[] = []
      const wrong = (tag: string, index: number) => choice(tag, withK(d, index))
      if (d.n > 0 && t === 'minus')
        bugs.push(
          wrong(isEven(d.n) ? POWER_TAG.oddEvenSign : POWER_TAG.symmetry, isEven(d.n) ? 1 : 0),
        )
      if (d.n < 0 && t === 'plus') bugs.push(wrong(POWER_TAG.negativeExponent, 1))
      if (d.n < 0 && t === 'zero-left') bugs.push(wrong(POWER_TAG.symmetry, 0))
      return distinctBugs(correct, bugs)
    }
    case 'match': {
      const target = d.cls!
      const flipped =
        (target.startsWith('even') ? 'odd' : 'even') + target.slice(target.indexOf('-'))
      return distinctBugs(correct, [
        choice(
          POWER_TAG.symmetry,
          (d.exps ?? []).findIndex((n) => classOf(n) === flipped),
        ),
      ])
    }
  }
}

// Writing --------------------------------------------------------------------------------

const fEq = (n: number, k = 1) => E.eq(E.apply('f', x), E.term(k, E.pow(x, n))!)

/** aⁿ = 1/aⁿ = value as LaTeX. */
function valueChain(t: Toolkit, d: FnPowerData): string {
  const parts = [E.apply('f', E.num(d.a)), E.pow(valueOf(d.a), d.n)]
  if (d.n < 0) parts.push(E.frac(1, E.pow(valueOf(d.a), -d.n)))
  parts.push(num(valueOfPower(d)))
  return t.latex(E.chain('=', ...parts))
}

function explainPower(d: FnPowerData, t: Toolkit): Step[] {
  switch (d.ask) {
    case 'value': {
      const steps: Step[] = [t.say(`${K}.step.insert`, { a: d.a, f: fEq(d.n) })]
      if (d.n < 0) steps.push(t.say(`${K}.step.negative`))
      if (d.a < 0 && d.n > 0)
        steps.push(t.say(`${K}.step.sign`, { parity: isEven(d.n) ? 'even' : 'odd' }))
      steps.push({
        ...t.say(`${K}.step.value`, { value: num(valueOfPower(d)) }),
        math: valueChain(t, d),
      })
      return steps
    }
    case 'point': {
      const right = (d.points ?? []).find((o) => isOn(o, d.n))!
      return [
        t.say(`${K}.step.check`),
        {
          ...t.say(`${K}.step.on-graph`, { p: pointSaid(t, right.x, right.y) }),
          math: t.latex(E.eq(E.pow(valueOf(right.x), d.n), num(right.y))),
        },
      ]
    }
    case 'symmetry': {
      const parity = isEven(d.n) ? 'even' : 'odd'
      const steps: Step[] = []
      if (d.given === 'power') steps.push(t.say(`${K}.step.parity`, { n: d.n, parity }))
      steps.push(t.say(`${K}.step.mirror`, { parity }))
      steps.push(
        t.say(`${K}.step.symmetry-result`, {
          eq: E.eq(E.apply('f', E.num(-d.a)), E.num(symmetryValue(d).n, symmetryValue(d).d)),
        }),
      )
      return steps
    }
    case 'limit': {
      const idx = withK(d, limitIndex(d.n, d.toward!))
      const k = d.k ?? 1
      const parity = isEven(d.n) ? 'even' : 'odd'
      const near0 = d.toward !== 'plus' && d.toward !== 'minus'
      const args = {
        n: d.n,
        pow: E.pow(x, d.n),
        den: E.pow(x, Math.abs(d.n)),
        parity,
        toward: d.toward!,
      }
      return [
        t.say(d.n > 0 ? `${K}.step.limit-pos` : `${K}.step.limit-neg`, args),
        ...(d.n < 0 && near0 ? [t.say(`${K}.step.limit-parity`, args)] : []),
        ...(k === 1 ? [] : [t.say(`${K}.step.limit-k`, { k, sign: k > 0 ? 'pos' : 'neg' })]),
        t.say(`${K}.step.limit-result`, { toward: d.toward!, to: LIMITS[idx]! }),
      ]
    }
    case 'match': {
      const n = (d.exps ?? []).find((e) => classOf(e) === d.cls)!
      return [
        t.say(`${K}.step.match-parity`, { cls: d.cls! }),
        t.say(`${K}.step.match-sign`, { cls: d.cls! }),
        t.say(`${K}.step.match-result`, { f: fEq(n) }),
      ]
    }
  }
}

/** One checked problem per stage, for when sampling finds none. */
const FALLBACK: Readonly<Record<(typeof LEVELS)[number]['stage'], FnPowerData>> = {
  1: { ask: 'value', n: 4, a: -3 },
  2: {
    ask: 'point',
    n: 3,
    a: -2,
    points: [
      { x: { n: 2, d: 1 }, y: { n: -8, d: 1 }, tag: 'fn.power.symmetry-wrong' },
      { x: { n: -2, d: 1 }, y: { n: -6, d: 1 } },
      { x: { n: -2, d: 1 }, y: { n: 8, d: 1 } },
      { x: { n: -2, d: 1 }, y: { n: -8, d: 1 } },
    ],
  },
  3: { ask: 'symmetry', n: 2, a: 1, fa: { n: -5, d: 1 }, given: 'words' },
  4: { ask: 'limit', n: -3, a: 0, toward: 'plus', k: 2 },
  5: { ask: 'match', n: 0, a: 0, exps: [-1, 5, -4, 4], cls: 'odd-pos', describe: 'shape' },
}

export const fnPowerGenerator = defineGenerator({
  id: 'fn.power.basic',
  skill: 'fn.power',
  levels: LEVELS,
  candidate: (level, rng): FnPowerData => GENERATE[level.stage](rng),
  fallback: (level) => FALLBACK[level.stage],
  attempts: 100,
  check: (d, level) => fits(d, level),
  answer(d) {
    const value = answerOf(d)
    switch (value.kind) {
      case 'choice':
        return { kind: 'choice', count: d.ask === 'limit' ? 3 : 4, correct: value.index }
      case 'fraction':
        return { kind: 'fraction', value: value.value }
      default:
        return { kind: 'number', value: d.ask === 'symmetry' ? symmetryValue(d) : valueOfPower(d) }
    }
  },
  bugs: powerBugs,
  render(d, t) {
    switch (d.ask) {
      case 'value':
        return {
          ...t.say(`${K}.prompt.value`, { f: fEq(d.n), at: E.apply('f', E.num(d.a)) }),
          input:
            d.n < 0
              ? { kind: 'fraction', before: `${t.math(E.apply('f', E.num(d.a)))} =` }
              : {
                  kind: 'number',
                  keypad: 'signed',
                  before: `${t.math(E.apply('f', E.num(d.a)))} =`,
                },
        }
      case 'point':
        return {
          ...t.say(`${K}.prompt.point`, { f: E.eq(E.v('y'), E.pow(x, d.n)) }),
          input: { kind: 'choice', options: (d.points ?? []).map((o) => pointMath(t, o.x, o.y)) },
        }
      case 'symmetry': {
        const args = { a: d.a, fa: d.fa!, at: E.apply('f', E.num(-d.a)) }
        return {
          ...(d.given === 'words'
            ? t.say(`${K}.prompt.symmetry-words`, {
                ...args,
                parity: isEven(d.n) ? 'even' : 'odd',
              })
            : t.say(`${K}.prompt.symmetry-power`, {
                ...args,
                f: E.eq(E.apply('f', x), E.mul(E.v('k'), E.pow(x, d.n))),
              })),
          input: {
            kind: 'number',
            keypad: 'signedDecimal',
            before: `${t.math(E.apply('f', E.num(-d.a)))} =`,
          },
        }
      }
      case 'limit':
        return {
          ...t.say(`${K}.prompt.limit`, { f: fEq(d.n, d.k), toward: d.toward! }),
          input: {
            kind: 'choice',
            options: LIMITS.map((to) => t.msg(`${K}.option.limit`, { to })),
          },
        }
      case 'match':
        return {
          ...t.say(`${K}.prompt.match`, {
            text: t.say(`${K}.describe.${d.describe!}`, { cls: d.cls! }),
          }),
          input: {
            kind: 'choice',
            options: (d.exps ?? []).map((n) => t.math(fEq(n))),
          },
        }
    }
  },
  explain: explainPower,
  hints(d, t) {
    switch (d.ask) {
      case 'value':
        return d.n < 0
          ? [t.say(`${K}.hint.negative`), t.say(`${K}.hint.fraction`)]
          : [t.say(`${K}.hint.insert`), t.say(`${K}.hint.sign`)]
      case 'point':
        return [t.say(`${K}.hint.check`), t.say(`${K}.hint.sign`)]
      case 'symmetry':
        return [t.say(`${K}.hint.parity`), t.say(`${K}.hint.mirror`)]
      case 'limit':
        return [t.say(`${K}.hint.limit`), t.say(`${K}.hint.try`)]
      case 'match':
        return [t.say(`${K}.hint.match-parity`), t.say(`${K}.hint.match-sign`)]
    }
  },
  feedback(tag, d, t) {
    switch (tag) {
      case POWER_TAG.negativeExponent:
        return t.say(`${K}.feedback.negative-exponent-negative`)
      case POWER_TAG.oddEvenSign:
        return t.say(`${K}.feedback.odd-even-sign`)
      case POWER_TAG.symmetry:
        return t.say(`${K}.feedback.symmetry-wrong`)
      default:
        return undefined
    }
  },
})
