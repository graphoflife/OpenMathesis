/**
 * fn.trig.graph.basic (theory.md section 7): (1) sin and cos at special x in radians (term), or the
 * range and period of sin, cos and tan (choice); (2) amplitude, maximum, minimum or midline of
 * a·sin x + d; (3) the period from b, or b from the period; (4) the phase shift of sin(x − c);
 * (5) a, d and the period read from a high and a low point (compound); (6) the phase shift with an
 * inner factor, in the factored form b(x − c) or as sin(bx − φ). No plot scene exists: a graph is
 * described by its high and low points.
 */
import { E, R, rat, type Expr, type Rational } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  localized,
  type BugDef,
  type LevelDef,
  type Said,
  type Step,
} from '@openmathesis/pack-sdk'
import { unitCircleScene } from '../geo-trig-general/geo.ts'
import {
  expr,
  fnOf,
  periodOf,
  piTerm,
  radOf,
  rotate,
  rotatedIndex,
  t as tVar,
  valueExpr,
  x,
} from './trig.ts'
import { degSaid, dot } from './words.ts'

const K = 'fn.trig.graph'
type SinCos = 'sin' | 'cos'
const PROPS = ['range-sin', 'range-cos', 'period-sin', 'period-cos', 'period-tan'] as const
type Prop = (typeof PROPS)[number]

export type GraphData =
  | { readonly form: 'value'; readonly fn: SinCos; readonly deg: number }
  | { readonly form: 'property'; readonly prop: Prop }
  | {
      readonly form: 'extreme'
      readonly fn: SinCos
      readonly a: number
      readonly d: number
      readonly ask: 'max' | 'min' | 'amp' | 'mid'
    }
  | {
      readonly form: 'period'
      readonly task: 'period-of' | 'b-of' | 'period-time'
      readonly fn: SinCos
      /** period-of: the inner factor b (a whole number, or 1/2). */
      readonly b: Rational
      /** b-of, period-time: the period p. */
      readonly p: number
    }
  | {
      readonly form: 'shift'
      readonly fn: SinCos
      readonly a: number
      readonly b: number
      readonly d: number
      /** The shift c in degrees (shown as a multiple of π), or a whole number. */
      readonly cDeg?: number
      readonly cWhole?: number
      readonly unfactored: boolean
    }
  | {
      readonly form: 'read'
      readonly ctx: 'plain' | 'wheel'
      readonly a: number
      readonly d: number
      readonly p: number
      /** x (or t) of the high point. */
      readonly at: number
    }

type Form = GraphData['form']

interface GraphLevel extends LevelDef {
  readonly forms: readonly Form[]
  /** shift: the inner factor b ≠ 1. */
  readonly inner?: boolean
}

const LEVELS: readonly GraphLevel[] = [
  {
    b: -1.2,
    forms: ['value', 'value', 'property'],
    names: localized(
      'Werte und Wertebereich',
      'Valeurs et ensemble image',
      'Valori e insieme immagine',
      'Values and range',
      'Valurs e champ da valurs',
    ),
  },
  {
    b: -0.6,
    forms: ['extreme'],
    names: localized(
      'Amplitude, Maximum, Minimum',
      'Amplitude, maximum, minimum',
      'Ampiezza, massimo, minimo',
      'Amplitude, maximum, minimum',
      'Amplituda, maximum, minimum',
    ),
  },
  {
    b: 0,
    forms: ['period'],
    names: localized('Die Periode', 'La période', 'Il periodo', 'The period', 'La perioda'),
  },
  {
    b: 0.4,
    forms: ['shift'],
    names: localized(
      'Die Phasenverschiebung',
      'Le déphasage',
      'Lo sfasamento',
      'The phase shift',
      'Il spustament da fasa',
    ),
  },
  {
    b: 0.9,
    forms: ['read'],
    names: localized(
      'Parameter aus Hoch- und Tiefpunkt',
      'Paramètres à partir des extremums',
      'Parametri da massimo e minimo',
      'Parameters from high and low points',
      'Parameters ord il punct maximal e minimal',
    ),
  },
  {
    b: 1.3,
    forms: ['shift'],
    inner: true,
    names: localized(
      'Verschiebung mit innerem Faktor',
      'Déphasage avec facteur intérieur',
      'Sfasamento con fattore interno',
      'Shift with an inner factor',
      'Spustament cun in factur intern',
    ),
  },
]

const VALUE_DEGS = [
  0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330, 360,
] as const
const UC_EXACT = [120, 135, 150, 210, 225, 240, 300, 315, 330] as const
const SHIFT_DEGS = [30, 45, 60, 90, 120, 135, 150] as const
const PERIODS = [3, 4, 5, 6, 8, 10, 12, 24] as const
const B_FACTORS: readonly Rational[] = [rat(1, 2), rat(2), rat(3), rat(4), rat(5), rat(6)]
const READ_PERIODS = [2, 4, 6, 8, 10, 12] as const
const WHEEL_PERIODS = [4, 6, 8, 10, 12, 20, 30] as const

// Terms ------------------------------------------------------------------------------------

const fx = E.mul(E.v('f'), E.group(x))
const ft = E.mul(E.v('f'), E.group(tVar))
const gx = E.mul(E.v('g'), E.group(x))

/** k · base, written base for k = 1 and −base for k = −1. */
function times(k: number, base: Expr): Expr {
  if (k === 1) return base
  if (k === -1) return E.neg(base)
  return E.mul(E.num(k), base)
}
/** base + d (d left out when 0). */
const plus = (base: Expr, d: number): Expr => (d === 0 ? base : E.add(base, E.num(d)))

/** b·v, with b = 1/2 written as v/2. */
function inner(b: Rational, v: Expr): Expr {
  if (R.eq(b, rat(1))) return v
  if (b.n === 1) return E.frac(v, E.num(b.d))
  return E.mul(E.num(b.n), v)
}

/** b as a number term: 2, or 1/2. */
const bExpr = (b: Rational): Expr => (b.d === 1 ? E.num(b.n) : E.frac(E.num(b.n), E.num(b.d)))

const shiftOf = (d: { cDeg?: number; cWhole?: number }): Expr =>
  d.cWhole !== undefined ? E.num(d.cWhole) : radOf(d.cDeg ?? 0)
const shiftValue = (d: { cDeg?: number; cWhole?: number }) =>
  d.cWhole !== undefined ? d.cWhole : ((d.cDeg ?? 0) * Math.PI) / 180

/** base − e, written base + |e| when e is negative. */
function subSigned(base: Expr, e: Expr): Expr {
  if (e.t === 'neg') return E.add(base, e.arg)
  if (e.t === 'num' && e.v.n < 0) return E.add(base, E.num(R.neg(e.v)))
  return E.sub(base, e)
}

/** x − c (x + |c| for c < 0). */
const minusShift = (d: { cDeg?: number; cWhole?: number }): Expr => subSigned(x, shiftOf(d))

/** b·c (or b·c in degrees) as the φ of sin(bx − φ). */
const phiOf = (d: { b: number; cDeg?: number; cWhole?: number }): Expr =>
  d.cWhole !== undefined ? E.num(d.b * d.cWhole) : radOf(d.b * (d.cDeg ?? 0))

/** The function term of a shift item. */
function shiftTerm(d: Extract<GraphData, { form: 'shift' }>): Expr {
  let arg: Expr
  if (d.unfactored) {
    arg = subSigned(E.mul(E.num(d.b), x), phiOf(d))
  } else if (d.b === 1) arg = minusShift(d)
  else arg = E.mul(E.num(d.b), E.group(minusShift(d)))
  return plus(times(d.a, fnOf(d.fn, arg)), d.d)
}
/** The same function without the shift. */
const unshiftedTerm = (d: Extract<GraphData, { form: 'shift' }>): Expr =>
  plus(times(d.a, fnOf(d.fn, d.b === 1 ? x : E.mul(E.num(d.b), x))), d.d)

const extremeTerm = (d: Extract<GraphData, { form: 'extreme' }>) =>
  plus(times(d.a, fnOf(d.fn, x)), d.d)

/** sin(2π/p · t) written as sin(πt/3). */
function timeArg(p: number): Expr {
  const q = rat(2, p)
  // π/3 · t: a product π·t is not written as LaTeX safely ("\\pit").
  return E.mul(piTerm(q), tVar)
}

// Answers ----------------------------------------------------------------------------------

function extremeAnswer(d: Extract<GraphData, { form: 'extreme' }>): number {
  switch (d.ask) {
    case 'max':
      return d.d + Math.abs(d.a)
    case 'min':
      return d.d - Math.abs(d.a)
    case 'amp':
      return Math.abs(d.a)
    case 'mid':
      return d.d
  }
}

const propRot = (prop: Prop) => PROPS.indexOf(prop) % 4
const propCorrect = (prop: Prop) => (prop === 'period-tan' ? 1 : 0)

function periodAnswer(d: Extract<GraphData, { form: 'period' }>): Expr | number {
  switch (d.task) {
    case 'period-of':
      return periodOf(d.b)
    case 'b-of':
      return piTerm(rat(2, d.p))
    case 'period-time':
      return d.p
  }
}

const n = (v: number): Rational => rat(v)

// Generating -------------------------------------------------------------------------------

export const fnTrigGraphGenerator = defineGenerator({
  id: 'fn.trig.graph.basic',
  skill: 'fn.trig.graph',
  levels: LEVELS,
  generate(level, rng): GraphData {
    const form = rng.pick(level.forms)
    const fn = rng.pick(['sin', 'sin', 'cos'] as const)
    switch (form) {
      case 'value':
        return { form, fn, deg: rng.pick(VALUE_DEGS) }
      case 'property':
        return { form, prop: rng.pick(PROPS) }
      case 'extreme': {
        const ask = rng.pick(['max', 'min', 'amp', 'mid'] as const)
        const a = rng.int(2, 5) * (rng.chance(0.35) ? -1 : 1)
        let d = rng.int(-3, 3)
        if (d === 0 && ask !== 'amp') d = rng.pick([-2, 2])
        return { form, fn, a, d, ask }
      }
      case 'period': {
        const task = rng.pick(['period-of', 'period-of', 'b-of', 'period-time'] as const)
        return { form, task, fn, b: rng.pick(B_FACTORS), p: rng.pick(PERIODS) }
      }
      case 'shift': {
        const a = rng.pick([1, 2, 3, -2])
        const d = rng.int(-2, 2)
        const sign = rng.chance(0.5) ? -1 : 1
        if (!level.inner) {
          if (rng.chance(0.25))
            return { form, fn, a, b: 1, d, cWhole: sign * rng.int(1, 3), unfactored: false }
          return { form, fn, a, b: 1, d, cDeg: sign * rng.pick(SHIFT_DEGS), unfactored: false }
        }
        const b = rng.pick([2, 2, 3, 4])
        // |c| below half a period (180°/b), so the shift is unambiguous.
        const cs = [30, 45, 60].filter((c) => c < 180 / b)
        return { form, fn, a, b, d, cDeg: sign * rng.pick(cs), unfactored: rng.chance(0.5) }
      }
      case 'read': {
        if (rng.chance(0.5)) {
          const a = rng.int(5, 20)
          return {
            form,
            ctx: 'wheel',
            a,
            d: a + rng.int(2, 4),
            p: rng.pick(WHEEL_PERIODS),
            at: rng.int(1, 4),
          }
        }
        return {
          form,
          ctx: 'plain',
          a: rng.int(1, 5),
          d: rng.int(-3, 3),
          p: rng.pick(READ_PERIODS),
          at: rng.int(0, 4),
        }
      }
    }
  },
  check(d, level) {
    const out: string[] = []
    if (!level.forms.includes(d.form)) out.push('item form not in the level')
    switch (d.form) {
      case 'value':
        if (!(VALUE_DEGS as readonly number[]).includes(d.deg)) out.push('a special x in [0, 2π]')
        break
      case 'extreme':
        if (d.a === 0 || Math.abs(d.a) === 1 || Math.abs(d.a) > 5) out.push('|a| 2–5')
        if (Math.abs(d.d) > 3) out.push('d −3…3')
        if (d.d === 0 && d.ask !== 'amp') out.push('d ≠ 0 for max, min and midline')
        break
      case 'shift': {
        if (Boolean(level.inner) !== d.b > 1) out.push('inner factor only at the top level')
        if (!level.inner && d.unfactored) out.push('unfactored form only at the top level')
        const c = Math.abs(shiftValue(d))
        if (c === 0) out.push('c ≠ 0')
        if (c >= Math.PI / d.b - 1e-9) out.push('|c| below half a period')
        break
      }
      case 'read':
        if (d.p % 2 !== 0) out.push('an even period')
        if (d.ctx === 'wheel' && d.d <= d.a) out.push('the axle above the radius')
        if (d.a <= 0) out.push('a > 0')
        break
      default:
        break
    }
    return out
  },
  answer(d) {
    switch (d.form) {
      case 'value':
        return { kind: 'expression', value: valueExpr(d.fn, d.deg) }
      case 'property':
        return {
          kind: 'choice',
          count: 4,
          correct: rotatedIndex(propCorrect(d.prop), propRot(d.prop), 4),
        }
      case 'extreme':
        return { kind: 'number', value: n(extremeAnswer(d)) }
      case 'period': {
        const v = periodAnswer(d)
        return typeof v === 'number'
          ? { kind: 'number', value: n(v) }
          : { kind: 'expression', value: v }
      }
      case 'shift':
        return { kind: 'expression', value: shiftOf(d) }
      case 'read':
        return {
          kind: 'compound',
          parts: [
            { value: d.a, unit: 'a' },
            { value: d.d, unit: 'd' },
            { value: d.p, unit: 'p' },
          ],
        }
    }
  },
  bugs(d): BugDef[] {
    switch (d.form) {
      case 'value':
      case 'property':
        return []
      case 'extreme': {
        const right = { kind: 'number' as const, value: n(extremeAnswer(d)) }
        const bug = (tag: string, v: number): BugDef => ({
          tag: `${K}.${tag}`,
          answer: { kind: 'number', value: n(v) },
        })
        const neg = d.a < 0
        switch (d.ask) {
          case 'amp':
            return distinctBugs(right, [neg ? bug('amplitude-sign', d.a) : undefined])
          case 'max':
            return distinctBugs(right, [
              d.d !== 0 ? bug('max-without-d', Math.abs(d.a)) : undefined,
              neg ? bug('amplitude-sign', d.d + d.a) : undefined,
            ])
          case 'min':
            return distinctBugs(right, [
              d.d !== 0 ? bug('max-without-d', -Math.abs(d.a)) : undefined,
              neg ? bug('amplitude-sign', d.d - d.a) : undefined,
            ])
          case 'mid':
            return []
        }
        return []
      }
      case 'period': {
        const v = periodAnswer(d)
        if (d.task === 'period-of')
          return distinctBugs(expr(v as Expr), [
            { tag: `${K}.period-is-b`, answer: expr(bExpr(d.b)) },
          ])
        if (d.task === 'b-of')
          return distinctBugs(expr(v as Expr), [
            { tag: `${K}.period-is-b`, answer: expr(E.num(d.p)) },
          ])
        return []
      }
      case 'shift': {
        const c = shiftOf(d)
        const minusC = d.cWhole !== undefined ? E.num(-d.cWhole) : radOf(-(d.cDeg ?? 0))
        return distinctBugs(expr(c), [
          d.unfactored ? { tag: `${K}.shift-unfactored`, answer: expr(phiOf(d)) } : undefined,
          { tag: `${K}.shift-sign`, answer: expr(minusC) },
        ])
      }
      case 'read':
        return distinctBugs({ kind: 'compound', values: [d.a, d.d, d.p] }, [
          {
            tag: `${K}.period-from-half`,
            answer: { kind: 'compound', values: [d.a, d.d, d.p / 2] },
          },
        ])
    }
  },
  render(d, t) {
    switch (d.form) {
      case 'value': {
        const at = fnOf(d.fn, radOf(d.deg))
        return {
          ...t.say(`${K}.prompt.value`, { at }),
          input: { kind: 'expression', variables: [], before: `${t.math(at)} =` },
        }
      }
      case 'property': {
        const [what, fn] = d.prop.split('-') as ['range' | 'period', 'sin' | 'cos' | 'tan']
        const options =
          what === 'range'
            ? ['$[-1;\\, 1]$', '$[0;\\, 1]$', '$[-\\pi;\\, \\pi]$', t.msg(`${K}.all-reals`)]
            : ['$2\\pi$', '$\\pi$', '$\\frac{\\pi}{2}$', '$4\\pi$']
        return {
          ...t.say(`${K}.prompt.${what}`, { f: E.eq(E.v('y'), fnOf(fn, x)) }),
          input: { kind: 'choice', options: rotate(options, propRot(d.prop)) },
        }
      }
      case 'extreme':
        return {
          ...t.say(`${K}.prompt.extreme`, { f: E.eq(fx, extremeTerm(d)), ask: d.ask }),
          input: {
            kind: 'number',
            keypad: 'signed',
            before: d.ask === 'mid' ? '$y =$' : undefined,
          },
        }
      case 'period':
        switch (d.task) {
          case 'period-of': {
            const f = E.eq(fx, fnOf(d.fn, inner(d.b, x)))
            return {
              ...t.say(`${K}.prompt.period-of`, { f }),
              input: { kind: 'expression', variables: [], before: '$p =$' },
            }
          }
          case 'b-of':
            return {
              ...t.say(`${K}.prompt.b-of`, {
                f: E.eq(ft, E.mul(E.v('a'), fnOf(d.fn, E.mul(E.v('b'), tVar)))),
                p: d.p,
              }),
              input: { kind: 'expression', variables: [], before: '$b =$' },
            }
          case 'period-time':
            return {
              ...t.say(`${K}.prompt.period-time`, { f: E.eq(ft, fnOf(d.fn, timeArg(d.p))) }),
              input: { kind: 'number', keypad: 'decimal', before: '$p =$', unit: { text: 's' } },
            }
        }
        break
      case 'shift':
        return {
          ...t.say(`${K}.prompt.shift`, {
            f: E.eq(fx, shiftTerm(d)),
            g: E.eq(gx, unshiftedTerm(d)),
          }),
          input: { kind: 'expression', variables: [], before: '$c =$' },
        }
      case 'read':
        return {
          ...t.say(`${K}.prompt.read.${d.ctx}`, {
            x1: d.at,
            x2: d.at + d.p / 2,
            max: d.d + d.a,
            min: d.d - d.a,
            f:
              d.ctx === 'wheel'
                ? E.eq(E.mul(E.v('h'), E.group(tVar)), generalTerm(tVar))
                : E.eq(fx, generalTerm(x)),
          }),
          input: { kind: 'compound', signed: true, units: ['a', 'd', 'p'] },
        }
    }
    throw new Error('unreachable')
  },
  explain(d, t): Step[] {
    switch (d.form) {
      case 'value': {
        const uc = (UC_EXACT as readonly number[]).includes(d.deg)
        return [
          {
            ...t.say(`${K}.step.to-deg`, { x: radOf(d.deg), deg: degSaid(t, d.deg) }),
            scene: unitCircleScene([{ phi: d.deg % 360, label: 'P' }], { drops: true }),
          },
          {
            ...t.say(`${K}.step.circle.${d.fn}`),
            ...(uc
              ? {
                  sub: {
                    skill: 'trig.unit-circle',
                    generator: 'trig.unit-circle.basic',
                    data: { form: 'exact', fn: d.fn, phi: d.deg },
                  },
                }
              : {}),
          },
          t.say(`${K}.step.value-result`, {
            eq: E.eq(fnOf(d.fn, radOf(d.deg)), valueExpr(d.fn, d.deg)),
          }),
        ]
      }
      case 'property':
        return [t.say(`${K}.step.${d.prop}`)]
      case 'extreme': {
        const steps: Step[] = [
          t.say(`${K}.step.read-ad`, { a: d.a, d: d.d }),
          t.say(`${K}.step.amp`, { a: Math.abs(d.a) }),
        ]
        if (d.ask === 'max' || d.ask === 'min' || d.ask === 'mid')
          steps.push(t.say(`${K}.step.midline`, { d: d.d }))
        if (d.ask === 'max' || d.ask === 'min')
          steps.push(t.say(`${K}.step.${d.ask}`, { d: d.d, a: Math.abs(d.a), v: extremeAnswer(d) }))
        return steps
      }
      case 'period':
        switch (d.task) {
          case 'period-of':
            return [
              t.say(`${K}.step.period-idea`, { b: bExpr(d.b) }),
              {
                ...t.say(`${K}.step.period-formula`),
                math: `p = \\frac{2\\pi}{b} = \\frac{2\\pi}{${t.latex(bExpr(d.b))}} = ${t.latex(periodOf(d.b))}`,
              },
            ]
          case 'b-of':
            return [
              t.say(`${K}.step.b-idea`),
              {
                ...t.say(`${K}.step.b-formula`),
                math: `b = \\frac{2\\pi}{p} = \\frac{2\\pi}{${d.p}} = ${t.latex(piTerm(rat(2, d.p)))}`,
              },
            ]
          case 'period-time':
            return [
              t.say(`${K}.step.period-idea`, { b: piBTerm(d.p) }),
              {
                ...t.say(`${K}.step.period-formula`),
                math: `p = \\frac{2\\pi}{b} = 2\\pi : ${t.latex(piBTerm(d.p))} = ${d.p}`,
              },
            ]
        }
        break
      case 'shift': {
        const steps: Step[] = []
        if (d.unfactored) {
          const factored = E.mul(E.num(d.b), E.group(minusShift(d)))
          steps.push(
            t.say(`${K}.step.factor-out`, {
              eq: E.eq(subSigned(E.mul(E.num(d.b), x), phiOf(d)), factored),
              b: d.b,
            }),
          )
        }
        steps.push(
          t.say(`${K}.step.bracket-zero`, {
            eq: E.eq(minusShift(d), E.num(0)),
            x: E.eq(x, shiftOf(d)),
          }),
        )
        steps.push(
          t.say(`${K}.step.shift-result`, {
            dir: shiftValue(d) > 0 ? 'right' : 'left',
            c: shiftValue(d) > 0 ? shiftOf(d) : absShift(d),
            eq: E.eq(E.v('c'), shiftOf(d)),
          }),
        )
        return steps
      }
      case 'read': {
        const max = d.d + d.a
        const min = d.d - d.a
        const x2 = d.at + d.p / 2
        return [
          {
            ...t.say(`${K}.step.read-a`),
            math: `a = \\frac{${max} - ${paren(min)}}{2} = ${d.a}`,
          },
          {
            ...t.say(`${K}.step.read-d`),
            math: `d = \\frac{${max} + ${paren(min)}}{2} = ${d.d}`,
          },
          {
            ...t.say(`${K}.step.read-p`),
            math: `p = 2 ${dot(t)} (${x2} - ${d.at}) = ${d.p}`,
          },
          t.say(`${K}.step.read-result`, { a: d.a, d: d.d, p: d.p }),
          t.say(`${K}.step.read-entries`, { a: d.a, d: d.d, p: d.p }),
        ]
      }
    }
    return []
  },
  hints(d, t): Said[] {
    switch (d.form) {
      case 'value':
        return [t.say(`${K}.hint.to-deg`), t.say(`${K}.hint.circle`)]
      case 'property':
        return [t.say(`${K}.hint.property`), t.say(`${K}.hint.property-${d.prop.split('-')[0]}`)]
      case 'extreme':
        return [t.say(`${K}.hint.extreme`), t.say(`${K}.hint.extreme-${d.ask}`)]
      case 'period':
        return [t.say(`${K}.hint.period`), t.say(`${K}.hint.period-formula`)]
      case 'shift':
        return d.unfactored
          ? [t.say(`${K}.hint.factor-out`), t.say(`${K}.hint.bracket-zero`)]
          : [t.say(`${K}.hint.shift`), t.say(`${K}.hint.bracket-zero`)]
      case 'read':
        return [t.say(`${K}.hint.read`), t.say(`${K}.hint.read-p`)]
    }
  },
  feedback: (tag, _d, t) => t.say(`${K}.feedback.${tag.slice(K.length + 1)}`),
})

/** a·sin(b(v − c)) + d with letters. */
function generalTerm(v: Expr): Expr {
  return E.add(E.mul(E.v('a'), fnOf('sin', E.mul(E.v('b'), E.group(E.sub(v, E.v('c')))))), E.v('d'))
}

/** 2π/p as the factor of t: π/3. */
const piBTerm = (p: number) => piTerm(rat(2, p))

/** |c| as a term. */
const absShift = (d: { cDeg?: number; cWhole?: number }): Expr =>
  d.cWhole !== undefined ? E.num(Math.abs(d.cWhole)) : radOf(Math.abs(d.cDeg ?? 0))

/** A negative number in brackets for LaTeX. */
const paren = (v: number) => (v < 0 ? `(${v})` : `${v}`)
