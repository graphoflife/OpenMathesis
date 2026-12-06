/**
 * calc.int.definite (theory.md sections 3 and 7): five levels.
 * 1. F is given: compute F(b) − F(a).
 * 2. Polynomials with whole bounds.
 * 3. sin and cos with bounds in π, eˣ, and 1/x up to e or a whole number: exact values.
 * 4. A linear inner function: ∫₀¹ e^(2x) dx = (e² − 1)/2.
 * 5. Negative results: reversed bounds, the split rule, and a missing upper bound.
 * Values are exact terms (compared by value), so 26/3, −26/3, e² − 1 and 2 ln 3 all fit.
 */
import { E, R, type AnswerSpec, type Rational, type Rng } from '@openmathesis/core'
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
import {
  FExpr,
  FX,
  aOf,
  boundExpr,
  boundFloat,
  bracketTex,
  definiteM,
  eb,
  ex,
  exact,
  exactExpr,
  fExpr,
  fX,
  fnT,
  integralOf,
  isZeroX,
  nb,
  negX,
  num,
  parenTex,
  pib,
  plain,
  powT,
  q,
  ratExpr,
  result,
  said,
  scaleX,
  subX,
  sumAt,
  type Bound,
  type Exact,
  type Term,
} from './notation.ts'

export type DefForm = 'eval' | 'poly' | 'exact' | 'inner' | 'reversed'

export type DefData =
  /** ∫ from lo to hi of the terms (eval: F is given). */
  | {
      readonly form: DefForm
      readonly terms: readonly Term[]
      readonly lo: Bound
      readonly hi: Bound
    }
  /**
   * Split rule: sum: ∫ₐᵐ = p, ∫ₘᵇ = r → ∫ₐᵇ; diff: ∫ₐᵇ = p, ∫ₐᵐ = r → ∫ₘᵇ;
   * flip: ∫ₐᵇ = p → ∫ᵇₐ.
   */
  | {
      readonly form: 'split'
      readonly ask: 'sum' | 'diff' | 'flip'
      readonly a: number
      readonly m: number
      readonly b: number
      readonly p: Rational
      readonly r: Rational
    }
  /** ∫₀ᵇ c·xⁿ dx = value: find b > 0. */
  | { readonly form: 'bound'; readonly c: number; readonly n: number; readonly hi: number }

type Stage = 'eval' | 'poly' | 'exact' | 'inner' | 'negative'

interface DefLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly DefLevel[] = [
  {
    b: -1.2,
    stage: 'eval',
    names: localized(
      'F(b) − F(a) berechnen',
      'Calculer F(b) − F(a)',
      'Calcolare F(b) − F(a)',
      'Computing F(b) − F(a)',
      'Calcular F(b) − F(a)',
    ),
  },
  {
    b: -0.6,
    stage: 'poly',
    names: localized('Polynome', 'Polynômes', 'Polinomi', 'Polynomials', 'Polinoms'),
  },
  {
    b: 0,
    stage: 'exact',
    names: localized(
      'sin, cos, eˣ und 1/x exakt',
      'sin, cos, eˣ et 1/x exactement',
      'sin, cos, eˣ e 1/x esatti',
      'sin, cos, eˣ and 1/x exactly',
      'sin, cos, eˣ e 1/x exactamain',
    ),
  },
  {
    b: 0.6,
    stage: 'inner',
    names: localized(
      'Lineare innere Funktion',
      'Fonction intérieure linéaire',
      'Funzione interna lineare',
      'Linear inner function',
      'Funcziun interna lineara',
    ),
  },
  {
    b: 1.2,
    stage: 'negative',
    names: localized(
      'Negative Werte und Integrationsregeln',
      'Valeurs négatives et règles',
      'Valori negativi e regole',
      'Negative values and rules',
      'Valurs negativas e reglas',
    ),
  },
]

export const DEF_TAG = {
  boundsSwapped: 'calc.int.definite.bounds-swapped',
  upperOnly: 'calc.int.definite.upper-only',
  integrandAtBounds: 'calc.int.definite.integrand-at-bounds',
  noInnerDivision: 'calc.int.definite.no-inner-division',
} as const

const K = 'calc.int.definite'

type Integral = Extract<DefData, { terms: readonly Term[] }>
const isIntegral = (d: DefData): d is Integral => 'terms' in d

// Values -----------------------------------------------------------------------------------

const valueOf = (d: Integral): Exact => integralOf(d.terms, d.lo, d.hi) ?? {}

function splitValue(d: Extract<DefData, { form: 'split' }>): Rational {
  switch (d.ask) {
    case 'sum':
      return R.add(d.p, d.r)
    case 'diff':
      return R.sub(d.p, d.r)
    case 'flip':
      return R.neg(d.p)
  }
}

/** ∫₀ᵇ c·xⁿ dx = c·bⁿ⁺¹/(n + 1). */
const boundValue = (d: Extract<DefData, { form: 'bound' }>): Rational =>
  q(d.c * d.hi ** (d.n + 1), d.n + 1)

function answerOf(d: DefData): AnswerSpec {
  if (isIntegral(d)) return { kind: 'expression', value: exactExpr(valueOf(d)) }
  if (d.form === 'split') return { kind: 'expression', value: ratExpr(splitValue(d)) }
  return { kind: 'number', value: q(d.hi) }
}

const usesE = (v: Exact): boolean => Object.keys(v).some((k) => k.startsWith('e:'))

const xv = (v: Exact) => ({ kind: 'expression' as const, value: exactExpr(v) })

function bugsOf(d: DefData): BugDef[] {
  if (d.form === 'bound') return []
  if (d.form === 'split') {
    const correct = ratExpr(splitValue(d))
    return d.ask === 'flip'
      ? distinctBugs({ kind: 'expression', value: correct }, [
          { tag: DEF_TAG.boundsSwapped, answer: { kind: 'expression', value: ratExpr(d.p) } },
        ])
      : []
  }
  const v = valueOf(d)
  const Flo = sumAt(d.terms, d.lo, 'F')
  const Fhi = sumAt(d.terms, d.hi, 'F')
  const flo = sumAt(d.terms, d.lo, 'f')
  const fhi = sumAt(d.terms, d.hi, 'f')
  const inner = d.terms.find((s) => !plain(s))
  return distinctBugs(xv(v), [
    inner && !R.eq(R.abs(aOf(inner)), R.ONE)
      ? { tag: DEF_TAG.noInnerDivision, answer: xv(scaleX(aOf(inner), v)) }
      : undefined,
    isZeroX(v) ? undefined : { tag: DEF_TAG.boundsSwapped, answer: xv(negX(v)) },
    Fhi && Flo && !isZeroX(Flo) ? { tag: DEF_TAG.upperOnly, answer: xv(Fhi) } : undefined,
    // A typed e only means Euler's number when the answer has one (1/x up to e: no bug).
    fhi && flo && (usesE(v) || !usesE(subX(fhi, flo)))
      ? { tag: DEF_TAG.integrandAtBounds, answer: xv(subX(fhi, flo)) }
      : undefined,
  ])
}

// Generation -------------------------------------------------------------------------------

const nz = (rng: Rng, max: number): number => rng.int(1, max) * (rng.chance(0.5) ? 1 : -1)

/** Two different whole bounds lo < hi in [min, max] with hi − lo ≤ span. */
function wholeBounds(rng: Rng, min: number, max: number, span: number): [number, number] {
  const lo = rng.int(min, max - 1)
  const hi = rng.int(lo + 1, Math.min(max, lo + span))
  return [lo, hi]
}

function polyTermsOf(rng: Rng, count: number, maxN: number, maxC: number): Term[] {
  const ns = rng
    .shuffle(Array.from({ length: maxN + 1 }, (_, i) => i))
    .slice(0, count)
    .sort((a, b) => b - a)
  return ns.map((n) => powT(nz(rng, maxC), n))
}

function exactItem(rng: Rng): Integral {
  const family = rng.pick(['trig', 'exp', 'inv'] as const)
  if (family === 'trig') {
    const terms = rng.chance(0.3)
      ? [fnT('sin', nz(rng, 4)), fnT('cos', nz(rng, 4))]
      : [fnT(rng.pick(['sin', 'cos'] as const), nz(rng, 6))]
    const halves = rng
      .shuffle([0, 1, 2, 3, 4])
      .slice(0, 2)
      .sort((a, b) => a - b)
    return { form: 'exact', terms, lo: pib(halves[0]!, 2), hi: pib(halves[1]!, 2) }
  }
  if (family === 'exp') {
    const terms: Term[] = [fnT('exp', rng.int(1, 5))]
    if (rng.chance(0.3)) terms.push(powT(2 * rng.int(1, 3), 1))
    const [lo, hi] = wholeBounds(rng, 0, 3, 3)
    return { form: 'exact', terms, lo: nb(lo), hi: nb(hi) }
  }
  const c = rng.int(1, 6)
  if (rng.chance(0.5)) {
    const k = rng.int(1, 3)
    const lo = rng.chance(0.7) ? 0 : 1
    return { form: 'exact', terms: [fnT('inv', c)], lo: lo === 0 ? nb(1) : eb(lo), hi: eb(lo + k) }
  }
  return { form: 'exact', terms: [fnT('inv', c)], lo: nb(1), hi: nb(rng.int(2, 7)) }
}

function innerItem(rng: Rng): Integral {
  const family = rng.pick(['pow', 'exp', 'trig'] as const)
  if (family === 'pow') {
    const a = rng.pick([2, 3, -2, -1])
    const b = rng.int(-3, 3)
    const [lo, hi] = wholeBounds(rng, -2, 3, 2)
    const s: Term = { ...powT(rng.pick([1, 2, 3, 4, 6]), rng.int(2, 3)), a: q(a), b: q(b) }
    return { form: 'inner', terms: [s], lo: nb(lo), hi: nb(hi) }
  }
  if (family === 'exp') {
    const a = rng.pick([2, 3, -1, -2])
    const [lo, hi] = wholeBounds(rng, 0, 2, 2)
    const s: Term = { ...fnT('exp', rng.pick([1, 2, 3, 4, 6])), a: q(a), b: q(0) }
    return { form: 'inner', terms: [s], lo: nb(lo), hi: nb(hi) }
  }
  const a = rng.pick([2, 3])
  const j = rng.int(1, 3)
  const s: Term = {
    ...fnT(rng.pick(['sin', 'cos'] as const), rng.pick([1, 2, 3, 4, 6])),
    a: q(a),
    b: q(0),
  }
  return { form: 'inner', terms: [s], lo: pib(0), hi: pib(j, 2 * a) }
}

function negativeItem(rng: Rng): DefData {
  const kind = rng.weighted([
    ['reversed', 1],
    ['split', 1],
    ['bound', 0.7],
  ] as const)
  if (kind === 'reversed') {
    const terms = polyTermsOf(rng, rng.int(1, 2), 3, 5)
    const [lo, hi] = wholeBounds(rng, -2, 4, 3)
    return { form: 'reversed', terms, lo: nb(hi), hi: nb(lo) }
  }
  if (kind === 'split') {
    const a = rng.int(-2, 1)
    const m = a + rng.int(1, 3)
    const b = m + rng.int(1, 3)
    const val = (): Rational => q(nz(rng, 24), rng.pick([1, 1, 2, 3]))
    return {
      form: 'split',
      ask: rng.pick(['sum', 'diff', 'flip'] as const),
      a,
      m,
      b,
      p: val(),
      r: val(),
    }
  }
  const n = rng.int(1, 3)
  const hi = rng.int(2, n === 3 ? 4 : 6)
  return { form: 'bound', c: (n + 1) * rng.int(1, 2), n, hi }
}

function candidate(level: DefLevel, rng: Rng): DefData {
  switch (level.stage) {
    case 'eval': {
      const terms = [powT(rng.int(1, 4) * 3, rng.int(1, 2))]
      if (rng.chance(0.4)) terms.push(powT(nz(rng, 6), 0))
      const [lo, hi] = wholeBounds(rng, 0, 4, 3)
      return { form: 'eval', terms, lo: nb(lo), hi: nb(hi) }
    }
    case 'poly': {
      const [lo, hi] = wholeBounds(rng, -3, 5, 4)
      return { form: 'poly', terms: polyTermsOf(rng, rng.int(1, 3), 3, 6), lo: nb(lo), hi: nb(hi) }
    }
    case 'exact':
      return exactItem(rng)
    case 'inner':
      return innerItem(rng)
    case 'negative':
      return negativeItem(rng)
  }
}

const FORMS: Readonly<Record<Stage, readonly DefData['form'][]>> = {
  eval: ['eval'],
  poly: ['poly'],
  exact: ['exact'],
  inner: ['inner'],
  negative: ['reversed', 'split', 'bound'],
}

function problems(d: DefData, level: DefLevel): string[] {
  const out: string[] = []
  if (!FORMS[level.stage].includes(d.form)) out.push(`form ${d.form} not at this level`)
  if (isIntegral(d)) {
    const v = integralOf(d.terms, d.lo, d.hi)
    if (!v) out.push('no exact value')
    if (d.terms.some((s) => s.c.n === 0)) out.push('a zero coefficient')
    const a = boundFloat(d.lo)
    const b = boundFloat(d.hi)
    if (d.form === 'reversed' ? a <= b : a >= b) out.push('bounds in the wrong order')
    if (d.form === 'reversed' && v && isZeroX(v)) out.push('a reversed integral that is not 0')
    if (d.terms.some((s) => s.k === 'inv') && Math.min(a, b) <= 0) out.push('1/x across 0')
    if (v) {
      const r = v['one']
      if (r && (r.d > 12 || Math.abs(R.toNumber(r)) > 300)) out.push('value too large or odd')
      if (d.form !== 'exact' && d.form !== 'inner' && Object.keys(v).some((k) => k !== 'one'))
        out.push('rational value expected')
    }
  }
  if (d.form === 'split') {
    if (!(d.a < d.m && d.m < d.b)) out.push('a < m < b')
    if (isZeroX(exact(splitValue(d)))) out.push('zero result')
  }
  if (d.form === 'bound') {
    if (d.hi < 2 || d.c % (d.n + 1) !== 0) out.push('b ≥ 2 and a whole value')
  }
  return out
}

const FALLBACK: Readonly<Record<Stage, DefData>> = {
  eval: { form: 'eval', terms: [powT(3, 2)], lo: nb(1), hi: nb(3) },
  poly: { form: 'poly', terms: [powT(1, 3), powT(-1, 1)], lo: nb(0), hi: nb(2) },
  exact: { form: 'exact', terms: [fnT('sin', 1)], lo: pib(0), hi: pib(1) },
  inner: { form: 'inner', terms: [{ ...fnT('exp', 1), a: q(2), b: q(0) }], lo: nb(0), hi: nb(1) },
  negative: { form: 'reversed', terms: [powT(1, 2)], lo: nb(3), hi: nb(1) },
}

// Texts ------------------------------------------------------------------------------------

/** F(bound) in LaTeX. */
const FAt = (t: Toolkit, b: Bound): string => `F\\left(${t.latex(boundExpr(b))}\\right)`

const intOf = (t: Toolkit, a: number, b: number): string => definiteM(t, fX, nb(a), nb(b)).tex

function render(d: DefData, t: Toolkit): Prompt {
  const input = { kind: 'expression' as const, variables: [] }
  switch (d.form) {
    case 'eval':
      return {
        ...t.say(`${K}.prompt.eval`, {
          F: said(ex(t, E.eq(FX, FExpr(d.terms)))),
          f: said(ex(t, E.eq(fX, fExpr(d.terms)))),
          int: said(definiteM(t, fExpr(d.terms), d.lo, d.hi)),
        }),
        input,
      }
    case 'split': {
      const given =
        d.ask === 'sum'
          ? [definiteM(t, fX, nb(d.a), nb(d.m)), definiteM(t, fX, nb(d.m), nb(d.b))]
          : d.ask === 'diff'
            ? [definiteM(t, fX, nb(d.a), nb(d.b)), definiteM(t, fX, nb(d.a), nb(d.m))]
            : [definiteM(t, fX, nb(d.a), nb(d.b))]
      const values = d.ask === 'flip' ? [d.p] : [d.p, d.r]
      const asked =
        d.ask === 'sum'
          ? definiteM(t, fX, nb(d.a), nb(d.b))
          : d.ask === 'diff'
            ? definiteM(t, fX, nb(d.m), nb(d.b))
            : definiteM(t, fX, nb(d.b), nb(d.a))
      const facts = given.map((g, i) =>
        said({
          tex: `${g.tex} = ${t.latex(ratExpr(values[i]!))}`,
          sp: `${g.sp} = ${t.speak(values[i]!)}`,
        }),
      )
      return {
        ...t.say(`${K}.prompt.split`, {
          count: facts.length,
          g1: facts[0]!,
          g2: facts[1] ?? facts[0]!,
          int: said(asked),
        }),
        input,
      }
    }
    case 'bound': {
      const f = E.mul(num(d.c), E.pow(E.v('x'), d.n))
      return {
        ...t.say(`${K}.prompt.bound`, {
          eq: said({
            tex: `\\int_{0}^{b} ${t.latex(f)} \\, \\mathrm{d}x = ${t.latex(num(boundValue(d)))}`,
            sp: `${t.say(`${K}.sp.bound`, { f: t.speak(f) }).spoken} = ${t.speak(boundValue(d))}`,
          }),
        }),
        input: { kind: 'number', keypad: 'digits', before: `${t.math(E.v('b'))} =` },
      }
    }
    default:
      return {
        ...t.say(`${K}.prompt.compute`, { int: said(definiteM(t, fExpr(d.terms), d.lo, d.hi)) }),
        ...(d.form === 'exact' ? { details: t.say(`${K}.details.exact`) } : {}),
        input,
      }
  }
}

/** The step [F]ₐᵇ = F(b) − F(a) = … = value. */
function insertStep(d: Integral, t: Toolkit): Step {
  const F = FExpr(d.terms)
  const hi = sumAt(d.terms, d.hi, 'F')!
  const lo = sumAt(d.terms, d.lo, 'F')!
  return {
    ...t.say(`${K}.step.insert`),
    math: `${bracketTex(t, F, d.lo, d.hi)} = ${FAt(t, d.hi)} - ${FAt(t, d.lo)} = ${t.latex(exactExpr(hi))} - ${parenTex(t, exactExpr(lo))} = ${t.latex(exactExpr(valueOf(d)))}`,
  }
}

function explain(d: DefData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'split': {
      const v = splitValue(d)
      const ruleMath =
        d.ask === 'flip'
          ? `${intOf(t, d.b, d.a)} = -${intOf(t, d.a, d.b)}`
          : `${intOf(t, d.a, d.m)} + ${intOf(t, d.m, d.b)} = ${intOf(t, d.a, d.b)}`
      const calc =
        d.ask === 'sum'
          ? `${t.latex(ratExpr(d.p))} + ${parenTex(t, ratExpr(d.r))} = ${t.latex(ratExpr(v))}`
          : d.ask === 'diff'
            ? `${t.latex(ratExpr(d.p))} - ${parenTex(t, ratExpr(d.r))} = ${t.latex(ratExpr(v))}`
            : `-${parenTex(t, ratExpr(d.p))} = ${t.latex(ratExpr(v))}`
      return [
        { ...t.say(`${K}.step.split.${d.ask}`), math: ruleMath },
        { ...t.say(`${K}.step.split.calc`), math: calc },
        result(t, ratExpr(v)),
      ]
    }
    case 'bound': {
      const f = E.mul(num(d.c), E.pow(E.v('x'), d.n))
      const Fb = E.mul(num(q(d.c, d.n + 1)), E.pow(E.v('b'), d.n + 1))
      const pw = d.hi ** (d.n + 1)
      return [
        {
          ...t.say(`${K}.step.bound.anti`),
          math: `F(x) = ${t.latex(E.mul(num(q(d.c, d.n + 1)), E.pow(E.v('x'), d.n + 1)))}, \\quad \\int_{0}^{b} ${t.latex(f)} \\, \\mathrm{d}x = ${t.latex(Fb)} - 0`,
        },
        {
          ...t.say(`${K}.step.bound.solve`, { n: d.n + 1 }),
          math: `${t.latex(Fb)} = ${t.latex(num(boundValue(d)))} \\quad\\Rightarrow\\quad b^{${d.n + 1}} = ${pw} \\quad\\Rightarrow\\quad b = ${d.hi}`,
        },
        result(t, E.eq(E.v('b'), num(d.hi))),
      ]
    }
    default: {
      const steps: Step[] = []
      if (d.form === 'eval') steps.push(t.say(`${K}.step.given`))
      else
        steps.push({
          ...t.say(d.form === 'inner' ? `${K}.step.anti-inner` : `${K}.step.anti`, {
            a: aOf(d.terms[0]!),
          }),
          math: `${t.latex(FX)} = ${t.latex(FExpr(d.terms))}`,
        })
      if (d.form === 'reversed') steps.push(t.say(`${K}.step.reversed`))
      steps.push(insertStep(d, t))
      if (d.form === 'exact' || d.form === 'inner') {
        const kind = d.terms.some((s) => s.k === 'sin' || s.k === 'cos')
          ? 'trig'
          : d.terms.some((s) => s.k === 'inv')
            ? 'ln'
            : d.terms.some((s) => s.k === 'exp')
              ? 'exp'
              : undefined
        if (kind) steps.push(t.say(`${K}.step.values.${kind}`))
      }
      steps.push(result(t, exactExpr(valueOf(d))))
      return steps
    }
  }
}

function hints(d: DefData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'eval':
      return [t.say(`${K}.hint.theorem`), t.say(`${K}.hint.upper-first`)]
    case 'split':
      return [
        t.say(`${K}.hint.split`),
        t.say(`${K}.hint.split-${d.ask === 'flip' ? 'flip' : 'add'}`),
      ]
    case 'bound':
      return [t.say(`${K}.hint.bound`), t.say(`${K}.hint.bound-solve`)]
    case 'inner':
      return [t.say(`${K}.hint.anti`), t.say(`${K}.hint.inner`, { a: aOf(d.terms[0]!) })]
    case 'reversed':
      return [t.say(`${K}.hint.anti`), t.say(`${K}.hint.reversed`)]
    default:
      return [t.say(`${K}.hint.anti`), t.say(`${K}.hint.upper-first`)]
  }
}

function feedback(tag: string, d: DefData, t: Toolkit): Said | undefined {
  switch (tag) {
    case DEF_TAG.boundsSwapped:
      return d.form === 'split'
        ? t.say(`${K}.feedback.flip`)
        : t.say(`${K}.feedback.bounds-swapped`)
    case DEF_TAG.upperOnly:
      return t.say(`${K}.feedback.upper-only`)
    case DEF_TAG.integrandAtBounds:
      return t.say(`${K}.feedback.integrand-at-bounds`)
    case DEF_TAG.noInnerDivision:
      return isIntegral(d)
        ? t.say(`${K}.feedback.no-inner-division`, { a: aOf(d.terms[0]!) })
        : undefined
    default:
      return undefined
  }
}

export const calcIntDefiniteGenerator = defineGenerator({
  id: 'calc.int.definite.basic',
  skill: 'calc.int.definite',
  levels: LEVELS,
  generate(level, rng): DefData {
    for (let i = 0; i < 200; i++) {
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

/** Examples for lessons and the summary. */
export const X2_1_3: DefData = { form: 'poly', terms: [powT(1, 2)], lo: nb(1), hi: nb(3) }
export const SIN_0_PI: DefData = { form: 'exact', terms: [fnT('sin', 1)], lo: pib(0), hi: pib(1) }
export const E2X_0_1: DefData = FALLBACK.inner
