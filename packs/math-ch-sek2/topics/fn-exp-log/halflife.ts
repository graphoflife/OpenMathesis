/**
 * fn.exp.halflife (theory.md sections 3 and 7): five levels, each with halving
 * (a radioactive substance, a drug in the body) or doubling (a bacteria culture,
 * a growing amount).
 * 1. Whole numbers of half-lives or doubling times (80 g, T = 5 y, after 15 y: 10 g).
 * 2. The doubling time or half-life from p % or the factor b (5 % → 14.21).
 * 3. The amount at any time with a·(1/2)^(t/T) or a·2^(t/T).
 * 4. The rate per unit from T (T½ = 30 y → 2.28 % per year).
 * 5. The time until a share is left or a multiple is reached (10 % of 30 y → 99.66 y).
 */
import { E, rat, type AnswerSpec, type Expr, type Rational, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  localized,
  type BugDef,
  type LevelDef,
  type Prompt,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { APPROX, numberBugs, rounded } from './notation.ts'

export type Mode = 'half' | 'double'
/** Halving: a substance in g over years, a drug in mg over hours; doubling: bacteria over minutes. */
export type HalfContext = 'substance' | 'drug' | 'bacteria'
export type Unit = 'years' | 'hours' | 'minutes'

export type HalflifeData =
  /** t = k·T. */
  | {
      readonly form: 'whole'
      readonly ctx: HalfContext
      readonly a: number
      readonly T: number
      readonly k: number
    }
  /** T from p % per year (`given` rate) or from f(t) = a·bᵗ (`given` factor); p = p10/10. */
  | {
      readonly form: 'time'
      readonly mode: Mode
      readonly given: 'rate' | 'factor'
      readonly a: number
      readonly p10: number
    }
  /** a·(1/2)^(t/T) or a·2^(t/T), t/T not whole. */
  | {
      readonly form: 'amount'
      readonly ctx: HalfContext
      readonly a: number
      readonly T: number
      readonly t: number
    }
  /** The change in % per unit from T. */
  | { readonly form: 'rate'; readonly ctx: HalfContext; readonly T: number }
  /** Time until q % is left (halving) or the amount is q times as large (doubling). */
  | { readonly form: 'until'; readonly ctx: HalfContext; readonly T: number; readonly q: number }

type Stage = 'whole' | 'time' | 'amount' | 'rate' | 'until'

interface HalfLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly HalfLevel[] = [
  {
    b: -1.2,
    stage: 'whole',
    names: localized(
      'Ganze Halbwertszeiten',
      'Demi-vies entières',
      'Tempi di dimezzamento interi',
      'Whole half-lives',
      'Temps da mesa valur entirs',
    ),
  },
  {
    b: -0.5,
    stage: 'time',
    names: localized(
      'Verdoppelungs- und Halbwertszeit berechnen',
      'Calculer le temps de doublement et la demi-vie',
      'Calcolare tempo di raddoppio e tempo di dimezzamento',
      'Working out doubling time and half-life',
      'Calcular temp da dublaziun e temp da mesa valur',
    ),
  },
  {
    b: 0.1,
    stage: 'amount',
    names: localized(
      'Menge zu jeder Zeit',
      'La quantité à tout moment',
      'La quantità in ogni momento',
      'Amount at any time',
      'La quantitad a mintga temp',
    ),
  },
  {
    b: 0.7,
    stage: 'rate',
    names: localized(
      'Prozent pro Zeiteinheit',
      'Pourcentage par unité de temps',
      'Percentuale per unità di tempo',
      'Percent per time unit',
      'Procent per unitad da temp',
    ),
  },
  {
    b: 1.3,
    stage: 'until',
    names: localized(
      'Wie lange dauert es?',
      'Combien de temps cela dure-t-il ?',
      'Quanto tempo ci vuole?',
      'How long does it take?',
      'Quant ditg dura quai?',
    ),
  },
]

export const HALF_TAG = {
  linearHalving: 'fn.exp.halflife.linear-halving',
  timeNotScaled: 'fn.exp.halflife.time-not-scaled',
  hundredOverRate: 'fn.exp.halflife.hundred-over-rate',
  lnInverted: 'fn.exp.halflife.ln-inverted',
  rateLinear: 'fn.exp.halflife.rate-linear',
} as const

const K = 'fn.exp.halflife'
const CENT = rat(1, 100)

const modeOf = (ctx: HalfContext): Mode => (ctx === 'bacteria' ? 'double' : 'half')
const unitOf = (ctx: HalfContext): Unit =>
  ctx === 'substance' ? 'years' : ctx === 'drug' ? 'hours' : 'minutes'
/** The factor per T: 1/2 or 2. */
const perT = (mode: Mode): number => (mode === 'half' ? 0.5 : 2)

/** T lists per context. */
const T_LIST: Readonly<Record<HalfContext, readonly number[]>> = {
  substance: [2, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50],
  drug: [2, 3, 4, 5, 6, 8, 10, 12],
  bacteria: [10, 15, 20, 25, 30, 40, 45, 60],
}

const RATE_T = [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 25, 30, 40, 50, 60, 75, 80, 100]
/** Shares left (halving, in %), not powers of 1/2. */
const SHARES = [1, 2, 5, 10, 15, 20, 30, 35, 40, 60, 70, 75, 80, 90]
/** Multiples reached (doubling), not powers of 2. */
const MULTIPLES = [3, 5, 6, 10, 20, 50, 100, 1000]

/** The base b of the 'time' items. */
const factorOf = (d: Extract<HalflifeData, { form: 'time' }>): number =>
  (1000 + (d.mode === 'double' ? d.p10 : -d.p10)) / 1000

const timeValue = (d: Extract<HalflifeData, { form: 'time' }>): number =>
  Math.log(perT(d.mode)) / Math.log(factorOf(d))

const amountValue = (d: Extract<HalflifeData, { form: 'amount' }>): number =>
  d.a * perT(modeOf(d.ctx)) ** (d.t / d.T)

const rateValue = (d: Extract<HalflifeData, { form: 'rate' }>): number =>
  modeOf(d.ctx) === 'half' ? 100 * (1 - 0.5 ** (1 / d.T)) : 100 * (2 ** (1 / d.T) - 1)

/** ln of the share left or the multiple reached. */
const untilLn = (d: Extract<HalflifeData, { form: 'until' }>): number =>
  modeOf(d.ctx) === 'half' ? Math.log(d.q / 100) : Math.log(d.q)

const untilValue = (d: Extract<HalflifeData, { form: 'until' }>): number =>
  (d.T * untilLn(d)) / Math.log(perT(modeOf(d.ctx)))

function wholeValue(d: Extract<HalflifeData, { form: 'whole' }>): Rational {
  return modeOf(d.ctx) === 'half' ? rat(d.a, 2 ** d.k) : rat(d.a * 2 ** d.k)
}

function valueOf(d: HalflifeData): Rational {
  switch (d.form) {
    case 'whole':
      return wholeValue(d)
    case 'time':
      return rounded(timeValue(d))
    case 'amount':
      return rounded(amountValue(d), modeOf(d.ctx) === 'double' ? 0 : 2)
    case 'rate':
      return rounded(rateValue(d))
    case 'until':
      return rounded(untilValue(d))
  }
}

function answerOf(d: HalflifeData): AnswerSpec {
  const value = valueOf(d)
  if (d.form === 'whole') return { kind: 'number', value }
  if (d.form === 'amount' && modeOf(d.ctx) === 'double')
    return { kind: 'number', value, tolerance: rat(1) }
  return { kind: 'number', value, tolerance: CENT }
}

// Bugs (theory.md section 6) -------------------------------------------------------------

function bugsOf(d: HalflifeData): BugDef[] {
  const spec = answerOf(d)
  if (spec.kind !== 'number') return []
  const tol = spec.tolerance
  switch (d.form) {
    case 'whole': {
      const t = d.k * d.T
      if (modeOf(d.ctx) === 'half')
        return numberBugs(spec.value, tol, [
          { tag: HALF_TAG.linearHalving, value: d.k >= 2 ? rounded(d.a / (2 * d.k)) : undefined },
          { tag: HALF_TAG.timeNotScaled, value: rounded(d.a * 0.5 ** t) },
        ])
      const big = d.a * 2 ** t
      return numberBugs(spec.value, tol, [
        { tag: HALF_TAG.timeNotScaled, value: big < 1e9 ? rat(big) : undefined },
      ])
    }
    case 'time': {
      const b = factorOf(d)
      return numberBugs(spec.value, tol, [
        {
          tag: HALF_TAG.hundredOverRate,
          value: d.mode === 'double' ? rounded(1000 / d.p10) : undefined,
        },
        { tag: HALF_TAG.lnInverted, value: rounded(Math.log(b) / Math.log(perT(d.mode))) },
      ])
    }
    case 'amount': {
      const places = modeOf(d.ctx) === 'double' ? 0 : 2
      const raw = d.a * perT(modeOf(d.ctx)) ** d.t
      return numberBugs(spec.value, tol, [
        { tag: HALF_TAG.timeNotScaled, value: raw < 1e9 ? rounded(raw, places) : undefined },
      ])
    }
    case 'rate':
      return numberBugs(spec.value, tol, [
        {
          tag: HALF_TAG.rateLinear,
          value: rounded((modeOf(d.ctx) === 'half' ? 50 : 100) / d.T),
        },
      ])
    case 'until': {
      const base = Math.log(perT(modeOf(d.ctx)))
      return numberBugs(spec.value, tol, [
        { tag: HALF_TAG.timeNotScaled, value: rounded(untilLn(d) / base) },
        { tag: HALF_TAG.lnInverted, value: rounded((d.T * base) / untilLn(d)) },
      ])
    }
  }
}

// Generation -----------------------------------------------------------------------------

const pickCtx = (rng: Rng, pHalf = 0.65): HalfContext =>
  rng.chance(pHalf) ? (rng.chance(0.55) ? 'substance' : 'drug') : 'bacteria'

function candidate(level: HalfLevel, rng: Rng): HalflifeData {
  switch (level.stage) {
    case 'whole': {
      const ctx = pickCtx(rng)
      const k = rng.weighted([
        [1, 0.4],
        [2, 1],
        [3, 1.2],
        [4, 1],
        [5, 0.6],
        [6, 0.4],
      ] as const)
      const a =
        modeOf(ctx) === 'half'
          ? 2 ** k * rng.int(1, Math.max(2, Math.floor((ctx === 'drug' ? 1000 : 1600) / 2 ** k)))
          : rng.pick([10, 20, 25, 50, 100, 150, 200, 250, 400, 500, 1000])
      return { form: 'whole', ctx, a, T: rng.pick(T_LIST[ctx]), k }
    }
    case 'time': {
      const mode: Mode = rng.chance(0.55) ? 'double' : 'half'
      const p10 = rng.chance(0.8)
        ? 10 * rng.int(1, mode === 'double' ? 20 : 49)
        : 10 * rng.int(0, 9) + 5
      return {
        form: 'time',
        mode,
        given: rng.chance(0.6) ? 'rate' : 'factor',
        a: rng.pick([50, 100, 200, 300, 500, 800, 1000, 2000]),
        p10,
      }
    }
    case 'amount': {
      const ctx = pickCtx(rng)
      const T = rng.pick(T_LIST[ctx])
      let t = rng.int(Math.max(1, Math.ceil(0.2 * T)), 6 * T)
      if (t % T === 0) t += 1
      const a =
        modeOf(ctx) === 'half'
          ? rng.pick([5, 10, 20, 40, 50, 80, 100, 120, 200, 250, 400, 500])
          : rng.pick([10, 20, 50, 100, 200, 500, 1000])
      return { form: 'amount', ctx, a, T, t }
    }
    case 'rate': {
      const ctx = rng.pick(['substance', 'drug', 'bacteria'] as const)
      return { form: 'rate', ctx, T: rng.pick(RATE_T) }
    }
    case 'until': {
      const ctx = pickCtx(rng, 0.6)
      return {
        form: 'until',
        ctx,
        T: rng.pick(T_LIST[ctx]),
        q: modeOf(ctx) === 'half' ? rng.pick(SHARES) : rng.pick(MULTIPLES),
      }
    }
  }
}

const FORMS: Readonly<Record<Stage, HalflifeData['form']>> = {
  whole: 'whole',
  time: 'time',
  amount: 'amount',
  rate: 'rate',
  until: 'until',
}

function problems(d: HalflifeData, level: HalfLevel): string[] {
  const out: string[] = []
  if (FORMS[level.stage] !== d.form) out.push(`form ${d.form} not at this level`)
  const inRange = (v: number, lo: number, hi: number, what: string) => {
    if (!Number.isInteger(v) || v < lo || v > hi) out.push(`${what} outside ${lo}–${hi}`)
  }
  switch (d.form) {
    case 'whole':
      inRange(d.k, 1, 6, 'k')
      if (!T_LIST[d.ctx].includes(d.T)) out.push('T not in the list')
      if (modeOf(d.ctx) === 'half' && d.a % 2 ** d.k !== 0) out.push('a a multiple of 2^k')
      break
    case 'time':
      inRange(d.p10, 5, d.mode === 'double' ? 200 : 490, 'p (tenths)')
      if (d.p10 % 5 !== 0) out.push('p with one decimal, 0 or 5')
      break
    case 'amount': {
      if (!T_LIST[d.ctx].includes(d.T)) out.push('T not in the list')
      const r = d.t / d.T
      if (Number.isInteger(r) || r < 0.2 || r > 6.2) out.push('t/T not whole, 0.2–6')
      break
    }
    case 'rate':
      if (!RATE_T.includes(d.T)) out.push('T not in the list')
      break
    case 'until':
      if (!T_LIST[d.ctx].includes(d.T)) out.push('T not in the list')
      if (!(modeOf(d.ctx) === 'half' ? SHARES : MULTIPLES).includes(d.q))
        out.push('q not in the list')
      break
  }
  return out
}

const FALLBACK: Readonly<Record<Stage, HalflifeData>> = {
  whole: { form: 'whole', ctx: 'substance', a: 80, T: 5, k: 3 },
  time: { form: 'time', mode: 'double', given: 'rate', a: 100, p10: 50 },
  amount: { form: 'amount', ctx: 'substance', a: 80, T: 5, t: 7 },
  rate: { form: 'rate', ctx: 'substance', T: 30 },
  until: { form: 'until', ctx: 'substance', T: 30, q: 10 },
}

// Texts ----------------------------------------------------------------------------------

const tVar = E.v('t')
const num = (v: number | Rational): Expr => E.num(typeof v === 'number' ? rat(v) : v)
const half = E.group(E.frac(E.num(1), E.num(2)))
const baseOfMode = (mode: Mode): Expr => (mode === 'half' ? half : E.num(2))

function unitInput(ctx: HalfContext): { text: string } | undefined {
  return ctx === 'substance' ? { text: 'g' } : ctx === 'drug' ? { text: 'mg' } : undefined
}

function render(d: HalflifeData, t: Toolkit): Prompt {
  switch (d.form) {
    case 'whole':
    case 'amount': {
      const time = d.form === 'whole' ? d.k * d.T : d.t
      const unit = unitInput(d.ctx)
      return {
        ...t.say(`${K}.prompt.amount.${d.ctx}`, { a: d.a, T: d.T, t: time }),
        ...(d.form === 'amount' ? { details: t.say(`${K}.details.round`, { ctx: d.ctx }) } : {}),
        input: {
          kind: 'number',
          keypad: d.form === 'whole' || d.ctx === 'bacteria' ? 'digits' : 'decimal',
          ...(unit ? { unit } : {}),
        },
      }
    }
    case 'time': {
      const b = num(rat(1000 + (d.mode === 'double' ? d.p10 : -d.p10), 1000))
      const term = E.eq(E.mul(E.v('f'), E.group(tVar)), E.mul(E.num(d.a), E.pow(b, tVar)))
      return {
        ...(d.given === 'rate'
          ? t.say(`${K}.prompt.time.rate`, { mode: d.mode, p: rat(d.p10, 10) })
          : t.say(`${K}.prompt.time.factor`, { mode: d.mode, f: term })),
        details: t.say(`${K}.details.two-places`),
        input: { kind: 'number', keypad: 'decimal', unit: { text: t.msg(`${K}.unit.years`) } },
      }
    }
    case 'rate':
      return {
        ...t.say(`${K}.prompt.rate.${d.ctx}`, { T: d.T }),
        details: t.say(`${K}.details.two-places`),
        input: { kind: 'number', keypad: 'decimal', unit: { text: '%' } },
      }
    case 'until':
      return {
        ...t.say(`${K}.prompt.until.${d.ctx}`, { T: d.T, q: d.q }),
        details: t.say(`${K}.details.two-places`),
        input: {
          kind: 'number',
          keypad: 'decimal',
          unit: { text: t.msg(`${K}.unit.${unitOf(d.ctx)}`) },
        },
      }
  }
}

/** a·(1/2)^(t/T) or a·2^(t/T) with numbers. */
const modelExpr = (mode: Mode, a: number, t: number, T: number): Expr =>
  E.mul(E.num(a), E.pow(baseOfMode(mode), E.frac(E.num(t), E.num(T))))

const approx = (t: Toolkit, v: Rational): string => `${APPROX}${t.latex(E.num(v))}`

function explain(d: HalflifeData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'whole': {
      const mode = modeOf(d.ctx)
      const v = wholeValue(d)
      const chain: number[] = [d.a]
      for (let i = 0; i < d.k; i++) chain.push(mode === 'half' ? chain[i]! / 2 : chain[i]! * 2)
      return [
        t.say(`${K}.step.count`, { mode, t: d.k * d.T, T: d.T, k: d.k, unit: unitOf(d.ctx) }),
        {
          ...t.say(`${K}.step.chain`, { mode, k: d.k }),
          math: chain.map((c) => t.latex(num(rat(Math.round(c * 1e6), 1e6)))).join(' \\to '),
        },
        {
          ...t.say(`${K}.step.formula`),
          math: `${t.latex(E.mul(E.num(d.a), E.pow(baseOfMode(mode), E.num(d.k))))} = ${t.latex(num(v))}`,
        },
      ]
    }
    case 'time': {
      const b = factorOf(d)
      const T = rounded(timeValue(d))
      const two = d.mode === 'double' ? E.num(2) : E.num(rat(1, 2))
      const steps: Step[] = []
      if (d.given === 'rate')
        steps.push({
          ...t.say(`${K}.step.factor`, { mode: d.mode, p: rat(d.p10, 10) }),
          math: `b = ${t.latex(num(rat(Math.round(b * 1000), 1000)))}`,
        })
      else steps.push(t.say(`${K}.step.factor-read`, { b: rat(Math.round(b * 1000), 1000) }))
      steps.push({
        ...t.say(`${K}.step.equation`, { mode: d.mode }),
        math: `${t.latex(E.pow(num(rat(Math.round(b * 1000), 1000)), E.v('T')))} = ${t.latex(two)}`,
      })
      steps.push({
        ...t.say(`${K}.step.solve-log`),
        math: `T = ${t.latex(E.frac(E.fn('ln', two), E.fn('ln', num(rat(Math.round(b * 1000), 1000)))))}${approx(t, T)}`,
      })
      if (d.mode === 'double')
        steps.push(
          t.say(`${K}.step.rule70`, {
            p: rat(d.p10, 10),
            est: rounded(700 / d.p10, 1),
          }),
        )
      steps.push(t.say(`${K}.step.time-result`, { mode: d.mode, T }))
      return steps
    }
    case 'amount': {
      const mode = modeOf(d.ctx)
      const v = valueOf(d)
      return [
        {
          ...t.say(`${K}.step.ratio`, { mode, unit: unitOf(d.ctx) }),
          math: `\\frac{t}{T} = ${t.latex(E.frac(E.num(d.t), E.num(d.T)))}${approx(t, rounded(d.t / d.T, 3))}`,
        },
        {
          ...t.say(`${K}.step.model`, { mode }),
          math: `${t.latex(modelExpr(mode, d.a, d.t, d.T))}${approx(t, v)}`,
        },
        t.say(`${K}.step.amount-result.${d.ctx}`, { v }),
      ]
    }
    case 'rate': {
      const mode = modeOf(d.ctx)
      const b = mode === 'half' ? 0.5 ** (1 / d.T) : 2 ** (1 / d.T)
      const p = valueOf(d)
      const root = (inner: Expr) => `\\sqrt[${d.T}]{${t.latex(inner)}}`
      return [
        {
          ...t.say(`${K}.step.rate-eq`, { mode, T: d.T, unit: unitOf(d.ctx) }),
          math: `b^{${d.T}} = ${t.latex(mode === 'half' ? E.num(rat(1, 2)) : E.num(2))}`,
        },
        {
          ...t.say(`${K}.step.rate-root`),
          math: `b = ${root(mode === 'half' ? E.num(rat(1, 2)) : E.num(2))}${approx(t, rounded(b, 4))}`,
        },
        t.say(`${K}.step.rate-result`, { mode, pct: rounded(100 * b, 2), p }),
      ]
    }
    case 'until': {
      const mode = modeOf(d.ctx)
      const target = mode === 'half' ? E.num(rat(d.q, 100)) : E.num(d.q)
      const v = valueOf(d)
      const per = mode === 'half' ? E.num(rat(1, 2)) : E.num(2)
      return [
        {
          ...t.say(`${K}.step.until-eq`, { mode, q: d.q }),
          math: `${t.latex(E.pow(E.group(per), E.frac(tVar, E.num(d.T))))} = ${t.latex(target)}`,
        },
        {
          ...t.say(`${K}.step.until-log`),
          math: `\\frac{t}{${t.latex(E.num(d.T))}} = ${t.latex(E.frac(E.fn('ln', target), E.fn('ln', per)))}${approx(t, rounded(untilLn(d) / Math.log(perT(mode)), 4))}`,
        },
        {
          ...t.say(`${K}.step.until-times`, { T: d.T }),
          math: `t${approx(t, v)}`,
        },
        t.say(`${K}.step.until-result`, { v, unit: unitOf(d.ctx) }),
      ]
    }
  }
}

function hints(d: HalflifeData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'whole':
      return [
        t.say(`${K}.hint.count`, { mode: modeOf(d.ctx) }),
        t.say(`${K}.hint.repeat`, { mode: modeOf(d.ctx) }),
      ]
    case 'time':
      return [t.say(`${K}.hint.equation`, { mode: d.mode }), t.say(`${K}.hint.log`)]
    case 'amount':
      return [
        t.say(`${K}.hint.ratio`, { mode: modeOf(d.ctx) }),
        t.say(`${K}.hint.model`, { mode: modeOf(d.ctx) }),
      ]
    case 'rate':
      return [t.say(`${K}.hint.rate-eq`, { mode: modeOf(d.ctx) }), t.say(`${K}.hint.rate-root`)]
    case 'until':
      return [t.say(`${K}.hint.until`, { mode: modeOf(d.ctx) }), t.say(`${K}.hint.log`)]
  }
}

function feedback(tag: string, d: HalflifeData, t: Toolkit): Said | undefined {
  switch (tag) {
    case HALF_TAG.linearHalving:
      return d.form === 'whole' ? t.say(`${K}.feedback.linear-halving`, { k: d.k }) : undefined
    case HALF_TAG.timeNotScaled:
      if (d.form === 'until') return t.say(`${K}.feedback.time-not-scaled-until`, { T: d.T })
      if (d.form === 'whole' || d.form === 'amount')
        return t.say(`${K}.feedback.time-not-scaled`, { mode: modeOf(d.ctx), T: d.T })
      return undefined
    case HALF_TAG.hundredOverRate:
      return t.say(`${K}.feedback.hundred-over-rate`)
    case HALF_TAG.lnInverted:
      return t.say(`${K}.feedback.ln-inverted`, { case: d.form === 'time' ? d.mode : 'until' })
    case HALF_TAG.rateLinear:
      return d.form === 'rate'
        ? t.say(`${K}.feedback.rate-linear`, { mode: modeOf(d.ctx) })
        : undefined
    default:
      return undefined
  }
}

export const fnExpHalflifeGenerator = defineGenerator({
  id: 'fn.exp.halflife.basic',
  skill: 'fn.exp.halflife',
  levels: LEVELS,
  generate(level, rng): HalflifeData {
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

/** Classic examples for lessons and the summary. */
export const HALVING_80: HalflifeData = { form: 'whole', ctx: 'substance', a: 80, T: 5, k: 3 }
export const AMOUNT_80: HalflifeData = { form: 'amount', ctx: 'substance', a: 80, T: 5, t: 7 }
export const DOUBLING_5: HalflifeData = {
  form: 'time',
  mode: 'double',
  given: 'rate',
  a: 100,
  p10: 50,
}
export const CS_137: HalflifeData = { form: 'until', ctx: 'substance', T: 30, q: 10 }
