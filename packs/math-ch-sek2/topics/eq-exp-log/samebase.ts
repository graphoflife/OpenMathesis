/**
 * eq.exp.same-base (theory.md sections 3 and 7): five levels, no calculator.
 * 1. bˣ = bᵏ with k = 2–7 (2ˣ = 32).
 * 2. Zero and negative k, or a linear exponent x + q (3ˣ = 1/27, 3ˣ⁺¹ = 81).
 * 3. A common base g of base and value, fractional result (4ˣ = 8 → 3/2, 9ˣ = 1/27 → −3/2).
 * 4. Linear exponents on both sides (2³ˣ⁻¹ = 4ˣ⁺², whole or half solution).
 * 5. Quadratic exponent (5^(x² − x) = 25): choose the solution set.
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
  type BugDef,
  type LevelDef,
  type Prompt,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { fracExpr, ipow, numExpr, sameSet, setSaid, terminating, mth } from './notation.ts'
import { linExpr, quadExpr, timesLin, xIs, X_EXPR } from './terms.ts'

export type SameBaseData =
  /** b^(x + q) = bᵏ: x = k − q. */
  | { readonly form: 'power'; readonly b: number; readonly q: number; readonly k: number }
  /** (gⁱ)ˣ = gʲ: x = j / i. */
  | { readonly form: 'common'; readonly g: number; readonly i: number; readonly j: number }
  /** (g^i1)^(p1 x + q1) = (g^i2)^(p2 x + q2). */
  | {
      readonly form: 'both'
      readonly g: number
      readonly i1: number
      readonly p1: number
      readonly q1: number
      readonly i2: number
      readonly p2: number
      readonly q2: number
    }
  /** b^(x² − (r1 + r2)x + r1·r2 + k) = bᵏ: L = {r1; r2}; options rotated by `rot`. */
  | {
      readonly form: 'quad'
      readonly b: number
      readonly k: number
      readonly r1: number
      readonly r2: number
      readonly rot: number
    }

type Stage = 'power' | 'power-low' | 'common' | 'both' | 'quad'

interface SameBaseLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly SameBaseLevel[] = [
  {
    b: -1.2,
    stage: 'power',
    names: localized(
      'Potenzen der Basis',
      'Puissances de la base',
      'Potenze della base',
      'Powers of the base',
      'Potenzas da la basa',
    ),
  },
  {
    b: -0.6,
    stage: 'power-low',
    names: localized(
      'Negative Hochzahlen und x + q',
      'Exposants négatifs et x + q',
      'Esponenti negativi e x + q',
      'Negative exponents and x + q',
      'Exponents negativs ed x + q',
    ),
  },
  {
    b: 0,
    stage: 'common',
    names: localized(
      'Gemeinsame Basis suchen',
      'Chercher une base commune',
      'Cercare una base comune',
      'Finding a common base',
      'Tschertgar ina basa cuminaivla',
    ),
  },
  {
    b: 0.7,
    stage: 'both',
    names: localized(
      'x in beiden Hochzahlen',
      'x dans les deux exposants',
      'x in entrambi gli esponenti',
      'x in both exponents',
      'x en omadus exponents',
    ),
  },
  {
    b: 1.3,
    stage: 'quad',
    names: localized(
      'Quadratische Hochzahl',
      'Exposant du second degré',
      'Esponente di secondo grado',
      'Quadratic exponent',
      'Exponent quadratic',
    ),
  },
]

const TAG = {
  divide: 'eq.exp.same-base.divide-values',
  valueOnly: 'eq.exp.same-base.exponent-of-value-only',
  bracket: 'eq.exp.same-base.bracket-dropped',
  sign: 'eq.exp.same-base.sign-lost',
} as const

const BASES = [2, 3, 5, 10] as const
/** Level 1 also takes 4, 6 and 7 for a larger pool. */
const FIRST_BASES = [2, 3, 4, 5, 6, 7, 10] as const
/** Common bases g and the largest power gⁱ used as a base (4, 8, 16; 9, 27; 25; 100, 1000). */
const COMMON_TOP: Readonly<Record<number, number>> = { 2: 4, 3: 3, 5: 2, 10: 3 }

type Power = Extract<SameBaseData, { form: 'power' }>
type Common = Extract<SameBaseData, { form: 'common' }>
type Both = Extract<SameBaseData, { form: 'both' }>
type Quad = Extract<SameBaseData, { form: 'quad' }>

// Values --------------------------------------------------------------------------------

/** bᵏ as written: a whole number, a decimal for base 10 below one, else a fraction. */
export function valueExpr(b: number, k: number): Expr {
  const v = ipow(b, k)
  return b === 10 ? numExpr(v) : fracExpr(v)
}

/** The exponents as linear terms in x after writing both sides to base g: a·x + c. */
const sides = (d: Both) => ({
  a1: d.i1 * d.p1,
  c1: d.i1 * d.q1,
  a2: d.i2 * d.p2,
  c2: d.i2 * d.q2,
})

function bothSolution(d: Both): Rational | undefined {
  const s = sides(d)
  if (s.a1 === s.a2) return undefined
  return R.div(rat(s.c2 - s.c1), rat(s.a1 - s.a2))
}

/** With the bracket dropped: g^(i·p·x + q) instead of g^(i(p x + q)). */
function bracketDropped(d: Both): Rational | undefined {
  const a = d.i1 * d.p1 - d.i2 * d.p2
  if (a === 0) return undefined
  return R.div(rat(d.q2 - d.q1), rat(a))
}

/** The polynomial in the exponent of a quad item: x² + p x + c0. */
const quadCoeffs = (d: Quad) => ({ p: -(d.r1 + d.r2), c0: d.r1 * d.r2 + d.k })

/** The four option sets of a quad item before rotation: correct, one root, empty, a wrong pair. */
function quadSets(d: Quad): Rational[][] {
  const hi = Math.max(d.r1, d.r2)
  const correct = [rat(d.r1), rat(d.r2)]
  let wrong = [rat(-d.r1), rat(-d.r2)]
  if (sameSet(wrong, correct)) wrong = [rat(d.r1 - 1), rat(d.r2 + 1)]
  return [correct, [rat(hi)], [], wrong]
}

const solutionOf = (d: Power | Common | Both): Rational => {
  switch (d.form) {
    case 'power':
      return rat(d.k - d.q)
    case 'common':
      return rat(d.j, d.i)
    case 'both':
      return bothSolution(d) ?? rat(0)
  }
}

function answerOf(d: SameBaseData): AnswerSpec {
  if (d.form === 'quad') return { kind: 'choice', count: 4, correct: (4 - d.rot) % 4 }
  const v = solutionOf(d)
  if (d.form === 'common') {
    return v.n > 0 ? { kind: 'fraction', value: v } : { kind: 'expression', value: fracExpr(v) }
  }
  return { kind: 'number', value: v }
}

function valueAs(spec: AnswerSpec, v: Rational): AnswerValue {
  if (spec.kind === 'fraction') return { kind: 'fraction', value: v }
  if (spec.kind === 'expression') return { kind: 'expression', value: fracExpr(v) }
  return { kind: 'number', value: v }
}

// Bugs (theory.md section 6) ------------------------------------------------------------

function bugsOf(d: SameBaseData): BugDef[] {
  const spec = answerOf(d)
  if (d.form === 'quad') return []
  const correct = solutionOf(d)
  const out: BugDef[] = []
  const bug = (tag: string, v: Rational | undefined) => {
    if (!v) return
    if (spec.kind === 'number' && !terminating(v)) return
    if (spec.kind === 'fraction' && v.n < 0 && v.d !== 1) return
    out.push({ tag, answer: valueAs(spec, v) })
  }
  switch (d.form) {
    case 'power':
      if (d.q === 0 && d.k >= 1) bug(TAG.divide, ipow(d.b, d.k - 1))
      if (d.k < 0) bug(TAG.sign, R.neg(correct))
      break
    case 'common':
      if (d.j > d.i) bug(TAG.divide, ipow(d.g, d.j - d.i))
      bug(TAG.valueOnly, rat(d.j))
      if (d.j < 0) bug(TAG.sign, R.neg(correct))
      break
    case 'both':
      bug(TAG.bracket, bracketDropped(d))
      break
  }
  return distinctBugs(valueAs(spec, correct), out)
}

// Generation ----------------------------------------------------------------------------

function problems(d: SameBaseData, level: SameBaseLevel): string[] {
  const out: string[] = []
  const range = (k: number, lo: number, hi: number, what: string) => {
    if (!Number.isInteger(k) || k < lo || k > hi) out.push(`${what} outside ${lo}–${hi}`)
  }
  const form: Readonly<Record<Stage, SameBaseData['form']>> = {
    power: 'power',
    'power-low': 'power',
    common: 'common',
    both: 'both',
    quad: 'quad',
  }
  if (form[level.stage] !== d.form) out.push(`form ${d.form} not at this level`)
  switch (d.form) {
    case 'power':
      if (!((level.stage === 'power' ? FIRST_BASES : BASES) as readonly number[]).includes(d.b))
        out.push('base not in the list')
      if (level.stage === 'power') {
        if (d.q !== 0) out.push('linear exponent at level 1')
        range(d.k, 2, 7, 'exponent')
        if (d.b === 2 && d.k === 2) out.push('2ˣ = 4: the divide bug is also 2')
        if (d.b ** d.k > 1_000_000) out.push('value above a million')
      } else {
        range(d.q, -3, 3, 'shift')
        range(d.k, d.q === 0 ? -4 : -3, d.q === 0 ? 0 : 5, 'exponent')
        if (d.b ** Math.abs(d.k) > (d.k < 0 ? 1000 : 100_000)) out.push('value too large')
        if (d.q !== 0 && d.k === d.q) out.push('solution 0 with shift')
      }
      break
    case 'common': {
      const top = COMMON_TOP[d.g]
      if (top === undefined) out.push('common base not in the list')
      else range(d.i, 2, top, 'power of the base')
      range(d.j, -6, 6, 'exponent of the value')
      if (d.j % d.i === 0) out.push('whole result: no common base needed')
      if (d.g ** Math.abs(d.j) > (d.g === 10 ? 1_000_000 : 1000)) out.push('value too large')
      break
    }
    case 'both': {
      for (const [i, what] of [
        [d.i1, 'left'],
        [d.i2, 'right'],
      ] as const) {
        const top = COMMON_TOP[d.g]
        if (top === undefined) out.push('common base not in the list')
        else range(i, 1, Math.min(top, 3), `power of the ${what} base`)
      }
      if (d.i1 === d.i2) out.push('same base on both sides')
      range(d.p1, 1, 5, 'left factor')
      range(d.p2, 1, 5, 'right factor')
      range(d.q1, -5, 5, 'left constant')
      range(d.q2, -5, 5, 'right constant')
      const x = bothSolution(d)
      if (!x) out.push('no single solution')
      else {
        if (x.d > 2) out.push('solution neither whole nor half')
        if (Math.abs(R.toNumber(x)) > 10) out.push('solution outside −10–10')
      }
      if ((d.i1 === 1 || d.q1 === 0) && (d.i2 === 1 || d.q2 === 0)) out.push('no bracket to expand')
      break
    }
    case 'quad': {
      if (!(BASES as readonly number[]).includes(d.b)) out.push('base not in the list')
      range(d.k, 0, 3, 'exponent of the value')
      range(d.r1, -5, 5, 'first root')
      range(d.r2, -5, 5, 'second root')
      range(d.rot, 0, 3, 'rotation')
      if (d.r1 >= d.r2) out.push('roots not distinct and ordered')
      if (d.b ** d.k > 1000) out.push('value above 1000')
      const { p, c0 } = quadCoeffs(d)
      if (p === 0 && c0 === 0) out.push('exponent x² only')
      if (Math.abs(c0) > 12) out.push('constant in the exponent too large')
      break
    }
  }
  return out
}

function candidate(level: SameBaseLevel, rng: Rng): SameBaseData {
  switch (level.stage) {
    case 'power':
      return { form: 'power', b: rng.pick(FIRST_BASES), q: 0, k: rng.int(2, 7) }
    case 'power-low':
      if (rng.chance(0.5))
        return {
          form: 'power',
          b: rng.pick(BASES),
          q: 0,
          k: rng.weighted([
            [0, 0.5],
            [-1, 1],
            [-2, 1],
            [-3, 1],
            [-4, 0.6],
          ] as const),
        }
      return {
        form: 'power',
        b: rng.pick(BASES),
        q: rng.pick([-3, -2, -1, 1, 2, 3] as const),
        k: rng.int(-3, 5),
      }
    case 'common': {
      const g = rng.pick([2, 2, 3, 3, 5, 10] as const)
      return { form: 'common', g, i: rng.int(2, COMMON_TOP[g]!), j: rng.int(-6, 6) }
    }
    case 'both': {
      const g = rng.pick([2, 2, 3, 5] as const)
      const top = Math.min(COMMON_TOP[g]!, 3)
      return {
        form: 'both',
        g,
        i1: rng.int(1, top),
        p1: rng.int(1, 5),
        q1: rng.int(-5, 5),
        i2: rng.int(1, top),
        p2: rng.int(1, 5),
        q2: rng.int(-5, 5),
      }
    }
    case 'quad': {
      const r1 = rng.int(-5, 4)
      return {
        form: 'quad',
        b: rng.pick(BASES),
        k: rng.int(0, 3),
        r1,
        r2: rng.int(r1 + 1, 5),
        rot: rng.int(0, 3),
      }
    }
  }
}

const FALLBACK: Readonly<Record<Stage, SameBaseData>> = {
  power: { form: 'power', b: 2, q: 0, k: 5 },
  'power-low': { form: 'power', b: 3, q: 0, k: -3 },
  common: { form: 'common', g: 2, i: 2, j: 3 },
  both: { form: 'both', g: 2, i1: 1, p1: 3, q1: -1, i2: 2, p2: 1, q2: 2 },
  quad: { form: 'quad', b: 5, k: 2, r1: -1, r2: 2, rot: 1 },
}

// Math pieces ---------------------------------------------------------------------------

const num = (n: number) => E.num(n)

/** The given equation. */
function given(d: SameBaseData): ReturnType<typeof E.eq> {
  switch (d.form) {
    case 'power':
      return E.eq(E.pow(num(d.b), linExpr(1, d.q)), valueExpr(d.b, d.k))
    case 'common':
      return E.eq(E.pow(num(d.g ** d.i), X_EXPR), valueExpr(d.g, d.j))
    case 'both':
      return E.eq(
        E.pow(num(d.g ** d.i1), linExpr(d.p1, d.q1)),
        E.pow(num(d.g ** d.i2), linExpr(d.p2, d.q2)),
      )
    case 'quad': {
      const { p, c0 } = quadCoeffs(d)
      return E.eq(E.pow(num(d.b), quadExpr(1, p, c0)), num(d.b ** d.k))
    }
  }
}

// Texts ---------------------------------------------------------------------------------

function render(d: SameBaseData, t: Toolkit): Prompt {
  const eq = mth(t, given(d))
  const before = `${t.math(X_EXPR)} =`
  switch (d.form) {
    case 'power':
      return {
        ...t.say('eq.exp.same-base.prompt.solve', { eq }),
        input: { kind: 'number', keypad: d.k - d.q < 0 ? 'signed' : 'digits', before },
      }
    case 'common':
      return {
        ...t.say('eq.exp.same-base.prompt.fraction', { eq }),
        input:
          d.j > 0 ? { kind: 'fraction', before } : { kind: 'expression', variables: [], before },
      }
    case 'both':
      return {
        ...t.say('eq.exp.same-base.prompt.solve', { eq }),
        input: { kind: 'number', keypad: 'signed', before },
      }
    case 'quad': {
      const sets = quadSets(d).map((s) => setSaid(t, s).text)
      return {
        ...t.say('eq.exp.same-base.prompt.set', { eq }),
        input: { kind: 'choice', options: sets.map((_, i) => sets[(i + d.rot) % 4]!) },
      }
    }
  }
}

const result = (t: Toolkit, e: Expr): Step => t.say('common.result', { result: mth(t, xIs(e)) })

function explainPower(d: Power, t: Toolkit): Step[] {
  const steps: Step[] = []
  const pow = E.pow(num(d.b), num(d.k))
  steps.push(
    t.say(
      d.k < 0 ? 'eq.exp.same-base.step.as-power-reciprocal' : 'eq.exp.same-base.step.as-power',
      {
        b: d.b,
        eq: mth(t, E.eq(valueExpr(d.b, d.k), pow)),
      },
    ),
  )
  steps.push(
    t.say('eq.exp.same-base.step.compare', {
      eq: mth(t, E.eq(E.pow(num(d.b), linExpr(1, d.q)), pow)),
      lin: mth(t, E.eq(linExpr(1, d.q), num(d.k))),
    }),
  )
  if (d.q !== 0)
    steps.push(
      t.say('eq.exp.same-base.step.solve', {
        eq: mth(t, xIs(d.q > 0 ? E.sub(num(d.k), num(d.q)) : E.add(num(d.k), num(-d.q)))),
      }),
    )
  steps.push(result(t, num(d.k - d.q)))
  return steps
}

function explainCommon(d: Common, t: Toolkit): Step[] {
  const g = num(d.g)
  const v = rat(d.j, d.i)
  return [
    t.say('eq.exp.same-base.step.common-base', {
      g: d.g,
      eq1: mth(t, E.eq(num(d.g ** d.i), E.pow(g, d.i))),
      eq2: mth(t, E.eq(valueExpr(d.g, d.j), E.pow(g, d.j))),
    }),
    t.say('eq.exp.same-base.step.power-of-power', {
      eq: mth(t, E.eq(E.pow(E.group(E.pow(g, d.i)), X_EXPR), E.pow(g, E.mul(num(d.i), X_EXPR)))),
    }),
    t.say('eq.exp.same-base.step.compare', {
      eq: mth(t, E.eq(E.pow(g, E.mul(num(d.i), X_EXPR)), E.pow(g, d.j))),
      lin: mth(t, E.eq(E.mul(num(d.i), X_EXPR), num(d.j))),
    }),
    result(t, fracExpr(v)),
  ]
}

function explainBoth(d: Both, t: Toolkit): Step[] {
  const g = num(d.g)
  const s = sides(d)
  const x = bothSolution(d) ?? rat(0)
  const side = (i: number, p: number, q: number) =>
    i === 1 ? E.pow(g, linExpr(p, q)) : E.pow(g, timesLin(i, p, q))
  const steps: Step[] = [
    t.say('eq.exp.same-base.step.both-base', {
      g: d.g,
      eq: mth(t, E.eq(side(d.i1, d.p1, d.q1), side(d.i2, d.p2, d.q2))),
    }),
    t.say('eq.exp.same-base.step.brackets', {
      eq: mth(t, E.eq(linExpr(s.a1, s.c1), linExpr(s.a2, s.c2))),
    }),
    t.say('eq.exp.same-base.step.collect', {
      eq: mth(t, E.eq(linExpr(s.a1 - s.a2, 0), num(s.c2 - s.c1))),
    }),
    result(t, numExpr(x)),
  ]
  return steps
}

function explainQuad(d: Quad, t: Toolkit): Step[] {
  const { p, c0 } = quadCoeffs(d)
  const b = num(d.b)
  return [
    t.say('eq.exp.same-base.step.as-power', {
      b: d.b,
      eq: mth(t, E.eq(num(d.b ** d.k), E.pow(b, d.k))),
    }),
    t.say('eq.exp.same-base.step.compare', {
      eq: mth(t, E.eq(E.pow(b, quadExpr(1, p, c0)), E.pow(b, d.k))),
      lin: mth(t, E.eq(quadExpr(1, p, c0), num(d.k))),
    }),
    t.say('eq.exp.same-base.step.quadratic', {
      eq: mth(t, E.eq(quadExpr(1, p, c0 - d.k), num(0))),
      factored: mth(
        t,
        E.eq(
          E.mul(
            ...[d.r1, d.r2]
              .map((r) => (r === 0 ? X_EXPR : E.group(linExpr(1, -r))))
              .sort((a, b) => (a === X_EXPR ? -1 : b === X_EXPR ? 1 : 0)),
          ),
          num(0),
        ),
      ),
      a: d.r1,
      b: d.r2,
    }),
    t.say('eq.exp-log.step.set', { set: setSaid(t, [rat(d.r1), rat(d.r2)]) }),
  ]
}

function explain(d: SameBaseData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'power':
      return explainPower(d, t)
    case 'common':
      return explainCommon(d, t)
    case 'both':
      return explainBoth(d, t)
    case 'quad':
      return explainQuad(d, t)
  }
}

function hints(d: SameBaseData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'power':
      return [
        t.say('eq.exp.same-base.hint.idea'),
        t.say(d.k < 0 ? 'eq.exp.same-base.hint.reciprocal' : 'eq.exp.same-base.hint.count', {
          b: d.b,
        }),
      ]
    case 'common':
      return [
        t.say('eq.exp.same-base.hint.common', { b: d.g ** d.i, g: d.g }),
        t.say('eq.exp.same-base.hint.power-of-power'),
      ]
    case 'both':
      return [
        t.say('eq.exp.same-base.hint.common-both', { g: d.g }),
        t.say('eq.exp.same-base.hint.brackets'),
      ]
    case 'quad':
      return [t.say('eq.exp.same-base.hint.idea'), t.say('eq.exp.same-base.hint.quadratic')]
  }
}

function feedback(tag: string, d: SameBaseData, t: Toolkit): Said | undefined {
  switch (tag) {
    case TAG.divide:
      if (d.form === 'power') return t.say('eq.exp.same-base.feedback.divide-values', { b: d.b })
      if (d.form === 'common')
        return t.say('eq.exp.same-base.feedback.divide-values', { b: d.g ** d.i })
      return undefined
    case TAG.valueOnly:
      if (d.form !== 'common') return undefined
      return t.say('eq.exp.same-base.feedback.exponent-of-value-only', {
        b: d.g ** d.i,
        g: d.g,
        eq: mth(t, E.eq(num(d.g ** d.i), E.pow(num(d.g), d.i))),
      })
    case TAG.bracket:
      return t.say('eq.exp.same-base.feedback.bracket-dropped')
    case TAG.sign:
      return t.say('eq.exp.same-base.feedback.sign-lost')
    default:
      return undefined
  }
}

export const eqExpSameBaseGenerator = defineGenerator({
  id: 'eq.exp.same-base.basic',
  skill: 'eq.exp.same-base',
  levels: LEVELS,
  generate(level, rng): SameBaseData {
    for (let i = 0; i < 300; i++) {
      const data = candidate(level, rng)
      if (problems(data, level).length === 0) return data
    }
    return FALLBACK[level.stage]
  },
  check: problems,
  answer: answerOf,
  bugs: bugsOf,
  render,
  explain,
  hints,
  feedback,
})

/** Classic examples for lessons and the summary. */
export const TWO_X_32: SameBaseData = { form: 'power', b: 2, q: 0, k: 5 }
export const FOUR_X_8: SameBaseData = { form: 'common', g: 2, i: 2, j: 3 }
export const TWO_3X_FOUR: SameBaseData = FALLBACK.both
