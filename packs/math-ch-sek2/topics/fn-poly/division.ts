/**
 * fn.poly.division (theory.md sections 3, 5 and 7, extended skill): dividing a cubic with three
 * integer zeros by (x − a). Level 1 tests a number by evaluating p(a), level 2 divides by a given
 * (x − a) and asks the quotient x² + bx + c, level 3 picks the zero among divisors of the constant
 * term, level 4 runs the whole chain to all three zeros, level 5 has a missing power (coefficient 0),
 * a nonzero remainder, or a leading coefficient 2 or 3. Levels 1–4 explain with long division,
 * level 5 with Horner's scheme as the shortcut.
 */
import { E, UP, type AnswerValue, type Expr, type Rng } from '@openmathesis/core'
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
import {
  bracketOf,
  coefficientsOf,
  entriesSaid,
  factoredExpr,
  fromRoots,
  horner,
  pEq,
  range,
  sortedSet,
  valueAt,
  x,
  ZERO_UNITS,
} from './poly.ts'
import { ZEROS_TAG } from './zeros.ts'

export const DIVISION_TAG = {
  zeroSign: 'fn.poly.division.zero-sign',
  missingPower: 'fn.poly.division.missing-power',
  divisorsOfLead: 'fn.poly.division.divisors-of-lead',
} as const

export type DivisionAsk =
  'value' | 'quotient' | 'guess' | 'all' | 'missing' | 'remainder' | 'guess-lead'

export interface FnPolyDivisionData {
  readonly ask: DivisionAsk
  /** The leading coefficient (1, or 2 or 3 for 'guess-lead'). */
  readonly lead: number
  /** The three integer zeros, ascending. */
  readonly roots: readonly [number, number, number]
  /** The number tested or divided by: x − a. */
  readonly a: number
  /** Guess: the numbers offered, one of them a zero. */
  readonly options?: readonly number[]
}

type Stage = 1 | 2 | 3 | 4 | 5

interface DivisionLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly DivisionLevel[] = [
  {
    b: -1.2,
    stage: 1,
    names: localized(
      'Eine Nullstelle prüfen',
      'Vérifier un zéro',
      'Verificare uno zero',
      'Testing a zero',
      'Verifitgar in punct zero',
    ),
  },
  {
    b: -0.5,
    stage: 2,
    names: localized(
      'Durch (x − a) dividieren',
      'Diviser par (x − a)',
      'Dividere per (x − a)',
      'Dividing by (x − a)',
      'Divider tras (x − a)',
    ),
  },
  {
    b: 0.2,
    stage: 3,
    names: localized(
      'Eine Nullstelle erraten',
      'Deviner un zéro',
      'Indovinare uno zero',
      'Guessing a zero',
      'Engiavinar in punct zero',
    ),
  },
  {
    b: 0.8,
    stage: 4,
    names: localized(
      'Alle Nullstellen',
      'Tous les zéros',
      'Tutti gli zeri',
      'All the zeros',
      'Tut ils puncts zero',
    ),
  },
  {
    b: 1.3,
    stage: 5,
    names: localized(
      'Fehlende Potenz und Rest',
      'Puissance manquante et reste',
      'Potenza mancante e resto',
      'Missing power and remainder',
      'Potenza mancanta e rest',
    ),
  },
]

const K = 'fn.poly.division'
const POOL = range(-6, 6).filter((r) => r !== 0)

// The mathematics ------------------------------------------------------------------------

export const coeffsOf = (d: FnPolyDivisionData): number[] =>
  coefficientsOf(
    fromRoots(
      d.lead,
      d.roots.map((r) => ({ r, m: 1 })),
    ),
  )

const isRoot = (d: FnPolyDivisionData, v: number) => d.roots.includes(v)

/** The integer divisors of n, positive and negative, by size. */
function divisors(n: number): number[] {
  const m = Math.abs(n)
  const out: number[] = []
  for (let k = 1; k <= m; k++) if (m % k === 0) out.push(k, -k)
  return out
}

/** All ascending triples of different nonzero zeros in −6…6 with a missing power. */
const MISSING: readonly (readonly [number, number, number])[] = (() => {
  const out: [number, number, number][] = []
  for (const r1 of POOL)
    for (const r2 of POOL)
      for (const r3 of POOL) {
        if (!(r1 < r2 && r2 < r3)) continue
        const e2 = r1 * r2 + r1 * r3 + r2 * r3
        if (r1 + r2 + r3 === 0 || e2 === 0) out.push([r1, r2, r3])
      }
  return out
})()

const hasZeroCoefficient = (c: readonly number[]) => c.slice(1, -1).includes(0)

// Generating -----------------------------------------------------------------------------

function triple(rng: Rng): [number, number, number] {
  return rng
    .shuffle([...POOL])
    .slice(0, 3)
    .sort((p, s) => p - s) as [number, number, number]
}

function stage1(rng: Rng): FnPolyDivisionData {
  const roots = triple(rng)
  const c = coefficientsOf(
    fromRoots(
      1,
      roots.map((r) => ({ r, m: 1 })),
    ),
  )
  const others = divisors(c[3]!).filter((v) => Math.abs(v) <= 4 && !roots.includes(v))
  const a = rng.chance(0.5) || others.length === 0 ? rng.pick(roots) : rng.pick(others)
  return { ask: 'value', lead: 1, roots, a }
}

function stage2(rng: Rng): FnPolyDivisionData {
  const roots = triple(rng)
  return { ask: 'quotient', lead: 1, roots, a: rng.pick(roots) }
}

function guessOptions(rng: Rng, roots: readonly number[], a0: number, root: number): number[] {
  const wrong = rng
    .shuffle(divisors(a0).filter((v) => !roots.includes(v) && Math.abs(v) <= 9))
    .slice(0, 3)
  return rng.shuffle([root, ...wrong])
}

function stage3(rng: Rng): FnPolyDivisionData {
  const roots = triple(rng)
  const a = rng.pick(roots)
  const a0 = -roots[0] * roots[1] * roots[2]
  return { ask: 'guess', lead: 1, roots, a, options: guessOptions(rng, roots, a0, a) }
}

function stage4(rng: Rng): FnPolyDivisionData {
  const roots = triple(rng)
  return { ask: 'all', lead: 1, roots, a: roots[0] }
}

function stage5(rng: Rng): FnPolyDivisionData {
  const kind = rng.pick(['missing', 'missing', 'remainder', 'guess-lead'] as const)
  if (kind === 'missing') {
    const roots = rng.pick(MISSING)
    return { ask: 'missing', lead: 1, roots, a: rng.pick(roots) }
  }
  const roots = triple(rng)
  if (kind === 'remainder') {
    const others = range(-3, 3).filter((v) => v !== 0 && !roots.includes(v))
    return { ask: 'remainder', lead: 1, roots, a: rng.pick(others) }
  }
  const lead = rng.pick([2, 3])
  const a = rng.pick(roots)
  const leadDivs = divisors(lead).filter((v) => Math.abs(v) > 1 && !roots.includes(v))
  const a0 = -lead * roots[0] * roots[1] * roots[2]
  const fill = rng.shuffle(
    divisors(a0).filter(
      (v) => !roots.includes(v) && !leadDivs.includes(v) && Math.abs(v) > 1 && Math.abs(v) <= 9,
    ),
  )
  const options = rng.shuffle([a, ...leadDivs.slice(0, 2), ...fill].slice(0, 4))
  return { ask: 'guess-lead', lead, roots, a, options }
}

const GENERATE: Record<Stage, (rng: Rng) => FnPolyDivisionData> = {
  1: stage1,
  2: stage2,
  3: stage3,
  4: stage4,
  5: stage5,
}

function fits(d: FnPolyDivisionData, level: DivisionLevel): string[] {
  const problems: string[] = []
  const c = coeffsOf(d)
  const expected: Record<Stage, readonly DivisionAsk[]> = {
    1: ['value'],
    2: ['quotient'],
    3: ['guess'],
    4: ['all'],
    5: ['missing', 'remainder', 'guess-lead'],
  }
  if (!expected[level.stage].includes(d.ask)) problems.push(`ask ${d.ask} at this level`)
  if (new Set(d.roots).size !== 3 || d.roots.some((r) => r === 0 || Math.abs(r) > 6))
    problems.push('three different nonzero zeros in −6…6')
  if (c.some((k) => Math.abs(k) > 300)) problems.push('coefficients at most 300')
  if (d.ask === 'missing' && !hasZeroCoefficient(c)) problems.push('a missing power')
  if (d.ask !== 'missing' && level.stage < 5 && hasZeroCoefficient(c))
    problems.push('no missing power before level 5')
  if (d.ask === 'remainder' && isRoot(d, d.a)) problems.push('a is no zero')
  if (d.ask === 'guess' || d.ask === 'guess-lead') {
    const options = d.options ?? []
    if (options.length !== 4 || new Set(options).size !== 4) problems.push('four options')
    if (options.filter((v) => isRoot(d, v)).length !== 1) problems.push('exactly one zero offered')
  }
  if (d.ask === 'guess-lead') {
    if (d.lead === 1) problems.push('leading coefficient 2 or 3')
    if (!(d.options ?? []).some((v) => !isRoot(d, v) && d.lead % v === 0 && Math.abs(v) > 1))
      problems.push('a divisor of the leading coefficient offered')
  } else if (d.lead !== 1) problems.push('monic before level 5')
  return problems
}

// Answers and bugs -----------------------------------------------------------------------

const compound = (values: readonly number[]): AnswerValue => ({ kind: 'compound', values })

/** The quotient's coefficients b, c of x² + bx + c (monic). */
const quotient = (c: readonly number[], a: number): number[] => horner(c, a).slice(1, 3)

function answerOf(d: FnPolyDivisionData): AnswerValue {
  const c = coeffsOf(d)
  switch (d.ask) {
    case 'value':
    case 'remainder':
      return numberValue(valueAt(c, d.a))
    case 'quotient':
    case 'missing':
      return compound(quotient(c, d.a))
    case 'guess':
    case 'guess-lead':
      return { kind: 'choice', index: (d.options ?? []).findIndex((v) => isRoot(d, v)) }
    case 'all':
      return compound(d.roots)
  }
}

function divisionBugs(d: FnPolyDivisionData): BugDef[] {
  const correct = answerOf(d)
  const c = coeffsOf(d)
  const bugs: (BugDef | undefined)[] = []
  switch (d.ask) {
    case 'quotient':
    case 'missing': {
      bugs.push({ tag: DIVISION_TAG.zeroSign, answer: compound(quotient(c, -d.a)) })
      if (d.ask === 'missing') {
        const dropped = [c[0]!, ...c.slice(1, -1).filter((k) => k !== 0), c[c.length - 1]!]
        bugs.push({ tag: DIVISION_TAG.missingPower, answer: compound(quotient(dropped, d.a)) })
      }
      break
    }
    case 'remainder':
      bugs.push({ tag: DIVISION_TAG.zeroSign, answer: numberValue(valueAt(c, -d.a)) })
      break
    case 'all':
      bugs.push({
        tag: ZEROS_TAG.factorSign,
        answer: compound(sortedSet(d.roots.map((r) => -r))),
      })
      break
    case 'guess-lead':
      ;(d.options ?? []).forEach((v, index) => {
        if (!isRoot(d, v) && Math.abs(v) > 1 && d.lead % v === 0)
          bugs.push({ tag: DIVISION_TAG.divisorsOfLead, answer: { kind: 'choice', index } })
      })
      break
    default:
      break
  }
  return distinctBugs(correct, bugs)
}

// Writing --------------------------------------------------------------------------------

const pExpr = (d: FnPolyDivisionData) => UP.toExpr(UP.fromHighest(coeffsOf(d)))

/** p(a) with the number put in, = value, as LaTeX. */
function valueMath(t: Toolkit, c: readonly number[], a: number): string {
  const p = UP.fromHighest(c)
  return t.latex(E.chain('=', E.apply('p', E.num(a)), UP.atExpr(p, a), E.num(UP.at(p, a))))
}

/** Long division, one step per term of the quotient. */
function longDivision(t: Toolkit, c: readonly number[], a: number): Step[] {
  const row = horner(c, a)
  const n = c.length - 1
  const divisor = E.group(bracketOf(a))
  const steps: Step[] = [t.say(`${K}.step.long`, { p: UP.toExpr(UP.fromHighest(c)), divisor })]
  for (let i = 0; i < n; i++) {
    const k = row[i]!
    const deg = n - i
    if (k === 0) continue
    const product = UP.toExpr(UP.fromHighest([k, -a * k, ...new Array<number>(deg - 1).fill(0)]))
    const rest = UP.toExpr(UP.fromHighest([row[i + 1]!, ...c.slice(i + 2)]))
    steps.push(
      t.say(`${K}.step.round`, {
        lead: E.term(k, UP.xPow(deg))!,
        q: deg === 1 ? E.num(k) : E.term(k, UP.xPow(deg - 1))!,
        prod: product,
        rest,
        divisor,
      }),
    )
  }
  return steps
}

/** Horner's scheme as a LaTeX array. */
function hornerMath(t: Toolkit, c: readonly number[], a: number): string {
  const row = horner(c, a)
  const n = (v: number) => t.latex(E.num(v))
  const top = c.map(n).join(' & ')
  const middle = ['', ...row.slice(0, -1).map((v) => n(v * a))].join(' & ')
  const bottom = row.map(n).join(' & ')
  return `\\begin{array}{c|${'r'.repeat(c.length)}} & ${top} \\\\ ${n(a)} & ${middle} \\\\ \\hline & ${bottom} \\end{array}`
}

function quotientExpr(c: readonly number[], a: number): Expr {
  return UP.toExpr(UP.fromHighest(horner(c, a).slice(0, -1)))
}

function explainDivision(d: FnPolyDivisionData, t: Toolkit): Step[] {
  const c = coeffsOf(d)
  const steps: Step[] = []
  const quad = (a: number) => {
    const others = d.roots.filter((r) => r !== a)
    return t.say(`${K}.step.quad`, {
      eq: E.eq(
        quotientExpr(c, a),
        factoredExpr(
          d.lead,
          others.map((r) => ({ r, m: 1 })),
        ),
      ),
      a: E.eq(x, E.num(others[0]!)),
      b: E.eq(x, E.num(others[1]!)),
    })
  }
  switch (d.ask) {
    case 'value': {
      const v = valueAt(c, d.a)
      steps.push({ ...t.say(`${K}.step.insert`, { a: d.a }), math: valueMath(t, c, d.a) })
      steps.push(t.say(`${K}.step.test`, { a: d.a, v, zero: v === 0 ? 'yes' : 'no' }))
      return steps
    }
    case 'quotient': {
      steps.push(...longDivision(t, c, d.a))
      steps.push(t.say(`${K}.step.quotient`, { eq: E.eq(E.apply('q', x), quotientExpr(c, d.a)) }))
      steps.push(entriesSaid(t, quotient(c, d.a), ['b', 'c']))
      return steps
    }
    case 'guess': {
      steps.push(t.say(`${K}.step.divisors`, { a0: c[3]! }))
      for (const v of d.options ?? []) {
        const pv = valueAt(c, v)
        steps.push({
          ...t.say(`${K}.step.try`, { a: v, zero: pv === 0 ? 'yes' : 'no' }),
          math: valueMath(t, c, v),
        })
      }
      return steps
    }
    case 'all': {
      steps.push(t.say(`${K}.step.divisors`, { a0: c[3]! }))
      steps.push({ ...t.say(`${K}.step.found`, { a: d.a }), math: valueMath(t, c, d.a) })
      steps.push(...longDivision(t, c, d.a))
      steps.push(quad(d.a))
      steps.push(
        t.say(`${K}.step.all`, {
          a: E.num(d.roots[0]),
          b: E.num(d.roots[1]),
          c: E.num(d.roots[2]),
        }),
      )
      steps.push(entriesSaid(t, d.roots, ZERO_UNITS))
      return steps
    }
    case 'missing': {
      steps.push(t.say(`${K}.step.zero-coefficient`, { list: c.map((v) => t.num(v)).join('; ') }))
      steps.push({ ...t.say(`${K}.step.horner`, { a: d.a }), math: hornerMath(t, c, d.a) })
      steps.push(t.say(`${K}.step.quotient`, { eq: E.eq(E.apply('q', x), quotientExpr(c, d.a)) }))
      steps.push(entriesSaid(t, quotient(c, d.a), ['b', 'c']))
      return steps
    }
    case 'remainder': {
      steps.push(t.say(`${K}.step.remainder-rule`, { a: d.a, divisor: E.group(bracketOf(d.a)) }))
      steps.push({ ...t.say(`${K}.step.horner`, { a: d.a }), math: hornerMath(t, c, d.a) })
      steps.push(t.say(`${K}.step.remainder`, { r: valueAt(c, d.a) }))
      return steps
    }
    case 'guess-lead': {
      steps.push(t.say(`${K}.step.divisors`, { a0: c[3]! }))
      for (const v of d.options ?? []) {
        const pv = valueAt(c, v)
        steps.push({
          ...t.say(`${K}.step.try`, { a: v, zero: pv === 0 ? 'yes' : 'no' }),
          math: valueMath(t, c, v),
        })
      }
      return steps
    }
  }
}

/** One checked problem per stage, for when sampling finds none. */
const FALLBACK: Readonly<Record<(typeof LEVELS)[number]['stage'], FnPolyDivisionData>> = {
  1: { ask: 'value', lead: 1, roots: [-6, -5, 1], a: -6 },
  2: { ask: 'quotient', lead: 1, roots: [-1, 1, 3], a: 3 },
  3: { ask: 'guess', lead: 1, roots: [-5, -4, 4], a: -5, options: [-2, 8, -5, 2] },
  4: { ask: 'all', lead: 1, roots: [-6, -4, -1], a: -6 },
  5: { ask: 'missing', lead: 1, roots: [-3, 1, 2], a: -3 },
}

export const fnPolyDivisionGenerator = defineGenerator({
  id: 'fn.poly.division.basic',
  skill: 'fn.poly.division',
  levels: LEVELS,
  candidate: (level, rng): FnPolyDivisionData => GENERATE[level.stage](rng),
  fallback: (level) => FALLBACK[level.stage],
  check: (d, level) => fits(d, level),
  answer(d) {
    const value = answerOf(d)
    switch (value.kind) {
      case 'compound':
        return {
          kind: 'compound',
          parts: value.values.map((v, i) => ({
            value: v,
            unit: d.ask === 'all' ? ZERO_UNITS[i]! : (['b', 'c'] as const)[i]!,
          })),
        }
      case 'choice':
        return { kind: 'choice', count: (d.options ?? []).length, correct: value.index }
      case 'number':
        return { kind: 'number', value: value.value }
      default:
        throw new Error('unexpected answer')
    }
  },
  bugs: divisionBugs,
  render(d, t) {
    const p = pEq(pExpr(d))
    const divisor = E.group(bracketOf(d.a))
    switch (d.ask) {
      case 'value':
        return {
          ...t.say(`${K}.prompt.value`, { p, a: d.a, at: E.apply('p', E.num(d.a)) }),
          input: {
            kind: 'number',
            keypad: 'signed',
            before: `${t.math(E.apply('p', E.num(d.a)))} =`,
          },
        }
      case 'quotient':
      case 'missing':
        return {
          ...t.say(`${K}.prompt.quotient`, {
            p,
            divisor,
            q: E.eq(E.apply('q', x), qTemplate()),
          }),
          input: { kind: 'compound', signed: true, units: ['b', 'c'] },
        }
      case 'guess':
      case 'guess-lead':
        return {
          ...t.say(`${K}.prompt.guess`, { p }),
          input: {
            kind: 'choice',
            options: (d.options ?? []).map((v) => t.math(E.eq(x, E.num(v)))),
          },
        }
      case 'all':
        return {
          ...t.say(`${K}.prompt.all`, { p }),
          input: { kind: 'compound', signed: true, units: [...ZERO_UNITS] },
        }
      case 'remainder':
        return {
          ...t.say(`${K}.prompt.remainder`, { p, divisor }),
          input: { kind: 'number', keypad: 'signed', before: `$r =$` },
        }
    }
  },
  explain: explainDivision,
  hints(d, t) {
    switch (d.ask) {
      case 'value':
        return [t.say(`${K}.hint.insert`), t.say(`${K}.hint.zero`)]
      case 'quotient':
        return [t.say(`${K}.hint.long`), t.say(`${K}.hint.sign`, { a: d.a })]
      case 'missing':
        return [t.say(`${K}.hint.missing`), t.say(`${K}.hint.sign`, { a: d.a })]
      case 'guess':
      case 'guess-lead':
        return [t.say(`${K}.hint.divisors`), t.say(`${K}.hint.try`)]
      case 'all':
        return [t.say(`${K}.hint.divisors`), t.say(`${K}.hint.chain`)]
      case 'remainder':
        return [t.say(`${K}.hint.remainder`), t.say(`${K}.hint.sign`, { a: d.a })]
    }
  },
  feedback(tag, d, t) {
    switch (tag) {
      case DIVISION_TAG.zeroSign:
        return t.say(`${K}.feedback.zero-sign`, { eq: E.eq(bracketOf(d.a), E.num(0)), a: d.a })
      case DIVISION_TAG.missingPower:
        return t.say(`${K}.feedback.missing-power`)
      case DIVISION_TAG.divisorsOfLead:
        return t.say(`${K}.feedback.divisors-of-lead`)
      case ZEROS_TAG.factorSign:
        return t.say(`${K}.feedback.factor-sign`)
      default:
        return undefined
    }
  },
})

/** x² + bx + c with the letters b and c. */
function qTemplate(): Expr {
  return E.add(E.pow(x, 2), E.mul(E.v('b'), x), E.v('c'))
}
