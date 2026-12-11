/**
 * calc.optimize (theory.md sections 3 and 7): five levels.
 * 1. The function and its derivative given (box volume, enclosure area, profit): x or the maximum.
 * 2. Rectangle with a fixed perimeter, or an enclosure along a wall (three sides of fence).
 * 3. Open box from a square sheet: the cut x or the largest volume.
 * 4. Closed can of a given volume with the least sheet metal: r, h or the surface (calculator,
 *    tolerance).
 * 5. Profit from a price function p(x) = P − kx and costs K(x) = F + vx: amount, price or profit.
 */
import {
  E,
  rat,
  toRappen,
  type AnswerSpec,
  type Expr,
  type Rational,
  type Rng,
} from '@openmathesis/core'
import {
  defineGenerator,
  localized,
  moneyInput,
  type BugDef,
  type InputSpec,
  type LevelDef,
  type MessageArgs,
  type Prompt,
  type Said,
  type Step,
  type Toolkit,
  roundTo,
} from '@openmathesis/pack-sdk'
import { numberBugs, x } from './curve.ts'

export type OptimizeData =
  /** Given V(x) = x(a − 2x)², A(x) = x(a − 2x) or G(x) = −kx² + 2kmx − F, with the derivative. */
  | {
      readonly form: 'given'
      readonly ctx: 'box' | 'fence' | 'profit'
      /** box: the sheet side; fence: the length of fencing; profit: the best amount. */
      readonly a: number
      /** profit: k and the fixed costs F. */
      readonly k?: number
      readonly F?: number
      readonly ask: 'x' | 'max'
    }
  /** Enclosure along a wall with L m of fence: the side x across, the side y along, or the area. */
  | { readonly form: 'fence'; readonly L: number; readonly ask: 'x' | 'y' | 'area' }
  /** Rectangle with perimeter P: a side or the area. */
  | { readonly form: 'rect'; readonly P: number; readonly ask: 'side' | 'area' }
  /** Open box from an a × a sheet: the cut x, the volume or the side of the base. */
  | { readonly form: 'box'; readonly a: number; readonly ask: 'x' | 'volume' | 'base' }
  /** Closed cylinder of volume V (cm³): r, h or the surface. */
  | { readonly form: 'can'; readonly V: number; readonly ask: 'r' | 'h' | 'area' }
  /** Price p(x) = P − kx, costs F + vx; the best amount m: P = v + 2km. */
  | {
      readonly form: 'profit'
      readonly k: number
      readonly m: number
      readonly v: number
      readonly F: number
      readonly ask: 'x' | 'price' | 'profit'
    }

type Stage = 'given' | 'plane' | 'box' | 'can' | 'profit'

interface OptimizeLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly OptimizeLevel[] = [
  {
    b: -1.2,
    stage: 'given',
    names: localized(
      'Die Funktion ist gegeben',
      'La fonction est donnée',
      'La funzione è data',
      'The function is given',
      'La funcziun è dada',
    ),
  },
  {
    b: -0.6,
    stage: 'plane',
    names: localized(
      'Rechteck und Gehege',
      'Rectangle et enclos',
      'Rettangolo e recinto',
      'Rectangle and enclosure',
      'Rectangul e clostra',
    ),
  },
  {
    b: 0,
    stage: 'box',
    names: localized(
      'Schachtel aus einem Karton',
      'Boîte en carton',
      'Scatola di cartone',
      'A box from a sheet',
      'Scatla da carton',
    ),
  },
  {
    b: 0.6,
    stage: 'can',
    names: localized(
      'Dose mit wenig Blech',
      'Boîte de conserve économe',
      'Scatola di latta con poca lamiera',
      'A can with little metal',
      'Dosa cun pauca tola',
    ),
  },
  {
    b: 1.2,
    stage: 'profit',
    names: localized(
      'Grösster Gewinn',
      'Bénéfice maximal',
      'Utile massimo',
      'Largest profit',
      'Il pli grond gudogn',
    ),
  },
]

export const OPTIMIZE_TAG = {
  secondVariable: 'calc.optimize.second-variable',
  constraintSlip: 'calc.optimize.constraint-slip',
  perimeterSides: 'calc.optimize.perimeter-sides',
  surfaceMissingLid: 'calc.optimize.surface-missing-lid',
} as const

const K = 'calc.optimize'

const R_TOL = rat(5, 100)
const H_TOL = rat(1, 10)
const A_TOL = rat(1, 2)

// The mathematics ------------------------------------------------------------------------

/** r of the closed can: r³ = V/(2π). */
const canR = (V: number): number => Math.cbrt(V / (2 * Math.PI))
/** r = h of the can with one base only: r³ = V/π. */
const lidlessR = (V: number): number => Math.cbrt(V / Math.PI)

interface Solution {
  readonly value: Rational
  readonly tolerance?: Rational
  readonly places?: number
}

function profitParts(d: Extract<OptimizeData, { form: 'profit' }>) {
  const P = d.v + 2 * d.k * d.m
  return { P, price: P - d.k * d.m, profit: d.k * d.m * d.m - d.F }
}

/** The given function's best x and best value. */
function givenBest(d: Extract<OptimizeData, { form: 'given' }>): { x: number; max: number } {
  if (d.ctx === 'box') return { x: d.a / 6, max: (2 * d.a ** 3) / 27 }
  if (d.ctx === 'fence') return { x: d.a / 4, max: (d.a * d.a) / 8 }
  return { x: d.a, max: (d.k ?? 1) * d.a * d.a - (d.F ?? 0) }
}

function solution(d: OptimizeData): Solution {
  switch (d.form) {
    case 'given': {
      const b = givenBest(d)
      return { value: rat(d.ask === 'x' ? b.x : b.max) }
    }
    case 'fence': {
      const n = d.L / 4
      return { value: rat(d.ask === 'x' ? n : d.ask === 'y' ? 2 * n : 2 * n * n) }
    }
    case 'rect': {
      const n = d.P / 4
      return { value: rat(d.ask === 'side' ? n : n * n) }
    }
    case 'box':
      return {
        value: rat(
          d.ask === 'x' ? d.a / 6 : d.ask === 'base' ? (2 * d.a) / 3 : (2 * d.a ** 3) / 27,
        ),
      }
    case 'can': {
      const r = canR(d.V)
      if (d.ask === 'r') return { value: roundTo(r, 2), tolerance: R_TOL, places: 2 }
      if (d.ask === 'h') return { value: roundTo(2 * r, 2), tolerance: H_TOL, places: 2 }
      return { value: roundTo(6 * Math.PI * r * r, 1), tolerance: A_TOL, places: 1 }
    }
    case 'profit': {
      const p = profitParts(d)
      return { value: rat(d.ask === 'x' ? d.m : d.ask === 'price' ? p.price : p.profit) }
    }
  }
}

function answerOf(d: OptimizeData): AnswerSpec {
  const s = solution(d)
  return s.tolerance
    ? { kind: 'number', value: s.value, tolerance: s.tolerance }
    : { kind: 'number', value: s.value }
}

function bugsOf(d: OptimizeData): BugDef[] {
  const s = solution(d)
  const T = OPTIMIZE_TAG
  switch (d.form) {
    case 'given': {
      const b = givenBest(d)
      return numberBugs(s.value, undefined, [
        { tag: T.secondVariable, value: d.ask === 'max' ? b.x : undefined },
      ])
    }
    case 'fence': {
      const n = d.L / 4
      // A = x(L − x): x = L/2, A = L²/4.
      return numberBugs(s.value, undefined, [
        {
          tag: T.perimeterSides,
          value: d.ask === 'area' ? 4 * n * n : d.ask === 'x' ? 2 * n : undefined,
        },
        { tag: T.secondVariable, value: d.ask === 'area' ? n : d.ask === 'y' ? n : 2 * n },
      ])
    }
    case 'rect': {
      const n = d.P / 4
      return numberBugs(s.value, undefined, [
        { tag: T.perimeterSides, value: d.ask === 'area' ? 4 * n * n : 2 * n },
        { tag: T.secondVariable, value: d.ask === 'area' ? n : undefined },
      ])
    }
    case 'box':
      return numberBugs(s.value, undefined, [
        {
          tag: T.constraintSlip,
          value: d.ask === 'x' ? d.a / 3 : d.ask === 'volume' ? (4 * d.a ** 3) / 27 : undefined,
        },
        { tag: T.secondVariable, value: d.ask === 'x' ? undefined : d.a / 6 },
      ])
    case 'can': {
      const rb = lidlessR(d.V)
      const r = canR(d.V)
      const lid = d.ask === 'area' ? roundTo(3 * Math.PI * rb * rb, 1) : roundTo(rb, 2)
      return numberBugs(s.value, s.tolerance, [
        { tag: T.surfaceMissingLid, value: lid },
        { tag: T.secondVariable, value: d.ask === 'r' ? undefined : roundTo(r, 2) },
      ])
    }
    case 'profit':
      return numberBugs(s.value, undefined, [
        { tag: T.secondVariable, value: d.ask === 'x' ? undefined : d.m },
      ])
  }
}

// Generating -----------------------------------------------------------------------------

const BOX_SIDES = [12, 18, 24, 30, 36, 42, 48, 54, 60] as const
/** Sheets of the box level: multiples of 6 from 12 to 120 cm. */
const SHEETS = Array.from({ length: 19 }, (_, i) => 12 + 6 * i)
const CAN_VOLUMES = [
  100, 150, 200, 250, 300, 330, 400, 500, 600, 750, 800, 1000, 1200, 1500, 2000, 2500, 3000,
] as const

function candidate(level: OptimizeLevel, rng: Rng): OptimizeData {
  switch (level.stage) {
    case 'given': {
      const ctx = rng.pick(['box', 'fence', 'profit'] as const)
      const ask = rng.chance(0.5) ? 'x' : 'max'
      if (ctx === 'box') return { form: 'given', ctx, a: rng.pick(BOX_SIDES), ask }
      if (ctx === 'fence') return { form: 'given', ctx, a: 4 * rng.int(3, 25), ask }
      const k = rng.pick([1, 2, 3, 5])
      const a = rng.int(5, 30)
      return {
        form: 'given',
        ctx,
        a,
        k,
        F: 10 * rng.int(1, Math.max(1, Math.floor((k * a * a) / 20))),
        ask,
      }
    }
    case 'plane':
      if (rng.chance(0.55))
        return { form: 'fence', L: 4 * rng.int(3, 30), ask: rng.pick(['x', 'y', 'area'] as const) }
      return { form: 'rect', P: 4 * rng.int(2, 30), ask: rng.chance(0.5) ? 'side' : 'area' }
    case 'box':
      return { form: 'box', a: rng.pick(SHEETS), ask: rng.pick(['x', 'volume', 'base'] as const) }
    case 'can':
      return { form: 'can', V: rng.pick(CAN_VOLUMES), ask: rng.pick(['r', 'h', 'area'] as const) }
    case 'profit': {
      const k = rng.pick([1, 2, 3, 4, 5])
      const m = 5 * rng.int(2, 16)
      const v = rng.int(2, 40)
      const F = 50 * rng.int(1, Math.floor((k * m * m) / 100))
      return { form: 'profit', k, m, v, F, ask: rng.pick(['x', 'price', 'profit'] as const) }
    }
  }
}

const FORMS: Readonly<Record<Stage, readonly OptimizeData['form'][]>> = {
  given: ['given'],
  plane: ['fence', 'rect'],
  box: ['box'],
  can: ['can'],
  profit: ['profit'],
}

function problems(d: OptimizeData, level: OptimizeLevel): string[] {
  const out: string[] = []
  if (!FORMS[level.stage].includes(d.form)) out.push(`form ${d.form} not at this level`)
  switch (d.form) {
    case 'given':
      if (d.ctx === 'box' && d.a % 6 !== 0) out.push('a sheet side divisible by 6')
      if (d.ctx === 'fence' && d.a % 4 !== 0) out.push('fence length divisible by 4')
      if (d.ctx === 'profit' && givenBest(d).max <= 0) out.push('a positive profit')
      break
    case 'fence':
    case 'rect': {
      const L = d.form === 'fence' ? d.L : d.P
      if (L % 4 !== 0 || L < 8 || L > 120) out.push('length a multiple of 4, 8 … 120')
      break
    }
    case 'box':
      if (d.a % 6 !== 0 || d.a < 12 || d.a > 120) out.push('sheet side a multiple of 6, 12 … 120')
      break
    case 'can':
      if (!CAN_VOLUMES.includes(d.V as (typeof CAN_VOLUMES)[number]))
        out.push('a volume of the list')
      break
    case 'profit':
      if (profitParts(d).profit <= 0) out.push('a positive profit')
      break
  }
  return out
}

const FALLBACK: Readonly<Record<Stage, OptimizeData>> = {
  given: { form: 'given', ctx: 'box', a: 24, ask: 'x' },
  plane: { form: 'fence', L: 40, ask: 'area' },
  box: { form: 'box', a: 24, ask: 'volume' },
  can: { form: 'can', V: 1000, ask: 'r' },
  profit: { form: 'profit', k: 2, m: 20, v: 10, F: 300, ask: 'profit' },
}

// Writing --------------------------------------------------------------------------------

const minusTimes = (a: number, k: number): Expr => E.sub(E.num(a), E.mul(E.num(k), x))

/** The given function and its derivative. */
function givenTerms(d: Extract<OptimizeData, { form: 'given' }>): {
  name: string
  f: Expr
  fp: Expr
} {
  if (d.ctx === 'box')
    return {
      name: 'V',
      f: E.mul(x, E.pow(E.group(minusTimes(d.a, 2)), 2)),
      fp: E.mul(E.group(minusTimes(d.a, 2)), E.group(minusTimes(d.a, 6))),
    }
  if (d.ctx === 'fence')
    return { name: 'A', f: E.mul(x, E.group(minusTimes(d.a, 2))), fp: minusTimes(d.a, 4) }
  const k = d.k ?? 1
  const sq = k === 1 ? E.pow(x, 2) : E.mul(E.num(k), E.pow(x, 2))
  return {
    name: 'G',
    f: E.add(E.neg(sq), E.mul(E.num(2 * k * d.a), x), E.neg(E.num(d.F ?? 0))),
    fp: E.add(E.neg(E.mul(E.num(2 * k), x)), E.num(2 * k * d.a)),
  }
}

const UNITS = {
  cm: { text: 'cm' },
  cm2: { text: 'cm²' },
  cm3: { text: 'cm³' },
  m: { text: 'm' },
  m2: { text: 'm²' },
} as const

function inputOf(d: OptimizeData, t: Toolkit): InputSpec {
  switch (d.form) {
    case 'given':
      if (d.ctx === 'box')
        return { kind: 'number', keypad: 'digits', unit: d.ask === 'x' ? UNITS.cm : UNITS.cm3 }
      if (d.ctx === 'fence')
        return { kind: 'number', keypad: 'digits', unit: d.ask === 'x' ? UNITS.m : UNITS.m2 }
      return d.ask === 'x'
        ? { kind: 'number', keypad: 'digits', unit: { text: t.msg(`${K}.unit.pieces`) } }
        : moneyInput(t, 'digits')
    case 'fence':
      return { kind: 'number', keypad: 'digits', unit: d.ask === 'area' ? UNITS.m2 : UNITS.m }
    case 'rect':
      return { kind: 'number', keypad: 'digits', unit: d.ask === 'area' ? UNITS.m2 : UNITS.m }
    case 'box':
      return { kind: 'number', keypad: 'digits', unit: d.ask === 'volume' ? UNITS.cm3 : UNITS.cm }
    case 'can':
      return { kind: 'number', keypad: 'decimal', unit: d.ask === 'area' ? UNITS.cm2 : UNITS.cm }
    case 'profit':
      return d.ask === 'x'
        ? { kind: 'number', keypad: 'digits', unit: { text: t.msg(`${K}.unit.pieces`) } }
        : moneyInput(t, 'digits')
  }
}

function render(d: OptimizeData, t: Toolkit): Prompt {
  const input = inputOf(d, t)
  switch (d.form) {
    case 'given': {
      const g = givenTerms(d)
      return {
        ...t.say(`${K}.prompt.given.${d.ctx}`, {
          f: E.chain('=', E.apply(g.name, x), g.f),
          fp: E.chain('=', E.apply(g.name, x, { primes: 1 }), g.fp),
          a: d.a,
          half: d.ctx === 'profit' ? 0 : d.a / 2,
          ask: d.ask,
        }),
        input,
      }
    }
    case 'fence':
      return { ...t.say(`${K}.prompt.fence`, { L: d.L, ask: d.ask }), input }
    case 'rect':
      return { ...t.say(`${K}.prompt.rect`, { P: d.P, ask: d.ask }), input }
    case 'box':
      return { ...t.say(`${K}.prompt.box`, { a: d.a, ask: d.ask }), input }
    case 'can':
      return {
        ...t.say(`${K}.prompt.can`, { V: d.V, ask: d.ask }),
        details: t.say(`${K}.details.can`, { ask: d.ask }),
        input,
      }
    case 'profit': {
      const p = profitParts(d)
      const kx = d.k === 1 ? x : E.mul(E.num(d.k), x)
      return {
        ...t.say(`${K}.prompt.profit`, {
          p: E.chain('=', E.apply('p', x), E.sub(E.num(p.P), kx)),
          K: E.chain('=', E.apply('K', x), E.add(E.num(d.F), E.mul(E.num(d.v), x))),
          ask: d.ask,
        }),
        input,
      }
    }
  }
}

const result = (t: Toolkit, key: string, args: MessageArgs): Step =>
  t.say('common.result', { result: t.say(`${K}.result.${key}`, args) })

function explain(d: OptimizeData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'given': {
      const g = givenTerms(d)
      const b = givenBest(d)
      const steps: Step[] = [
        {
          ...t.say(`${K}.step.given-zero`, {
            fp: E.chain('=', E.apply(g.name, x, { primes: 1 }), E.num(0)),
          }),
          math: t.latex(E.chain('=', g.fp, E.num(0))),
        },
      ]
      if (d.ctx === 'box')
        steps.push({
          ...t.say(`${K}.step.box-roots`),
          math: `${t.latex(E.eq(x, E.num(d.a / 6)))} \\quad\\text{${t.msg(`${K}.tex.or`)}}\\quad ${t.latex(E.eq(x, E.num(d.a / 2)))}`,
        })
      else steps.push({ ...t.say(`${K}.step.linear-root`), math: t.latex(E.eq(x, E.num(b.x))) })
      steps.push(t.say(`${K}.step.given-max`, { ctx: d.ctx }))
      steps.push({
        ...t.say(`${K}.step.value`),
        math: t.latex(E.chain('=', E.apply(g.name, E.num(b.x)), E.num(b.max))),
      })
      steps.push(
        result(t, `given.${d.ctx}`, {
          ask: d.ask,
          x: b.x,
          v: d.ctx === 'profit' ? t.money(toRappen(b.max)) : b.max,
        }),
      )
      return steps
    }
    case 'fence': {
      const L = d.L
      const q = L / 4
      return [
        t.say(`${K}.step.fence-target`),
        {
          ...t.say(`${K}.step.fence-condition`, { L }),
          math: `2x + y = ${L} \\;\\Rightarrow\\; y = ${L} - 2x`,
        },
        {
          ...t.say(`${K}.step.function`),
          math: `A(x) = x(${L} - 2x) = ${L}x - 2x^2, \\quad 0 < x < ${t.latex(E.num(L / 2))}`,
        },
        {
          ...t.say(`${K}.step.derive`),
          math: `A'(x) = ${L} - 4x = 0 \\;\\Rightarrow\\; x = ${t.latex(E.num(q))}, \\quad A''(x) = -4 < 0`,
        },
        {
          ...t.say(`${K}.step.other`),
          math: `y = ${L} - 2 \\cdot ${t.latex(E.num(q))} = ${t.latex(E.num(2 * q))}, \\quad A = ${t.latex(E.num(q))} \\cdot ${t.latex(E.num(2 * q))} = ${t.latex(E.num(2 * q * q))}`,
        },
        result(t, 'fence', { ask: d.ask, x: q, y: 2 * q, A: 2 * q * q }),
      ]
    }
    case 'rect': {
      const P = d.P
      const s = P / 4
      return [
        t.say(`${K}.step.rect-target`),
        {
          ...t.say(`${K}.step.rect-condition`, { P }),
          math: `2x + 2y = ${P} \\;\\Rightarrow\\; y = ${t.latex(E.num(P / 2))} - x`,
        },
        {
          ...t.say(`${K}.step.function`),
          math: `A(x) = x(${t.latex(E.num(P / 2))} - x), \\quad 0 < x < ${t.latex(E.num(P / 2))}`,
        },
        {
          ...t.say(`${K}.step.derive`),
          math: `A'(x) = ${t.latex(E.num(P / 2))} - 2x = 0 \\;\\Rightarrow\\; x = ${t.latex(E.num(s))}, \\quad A''(x) = -2 < 0`,
        },
        t.say(`${K}.step.square`, { s }),
        result(t, 'rect', { ask: d.ask, s, A: s * s }),
      ]
    }
    case 'box': {
      const a = d.a
      const c = a / 6
      const V = (2 * a ** 3) / 27
      return [
        t.say(`${K}.step.box-sides`, { a }),
        {
          ...t.say(`${K}.step.function`),
          math: `V(x) = x(${a} - 2x)^2, \\quad 0 < x < ${t.latex(E.num(a / 2))}`,
        },
        {
          ...t.say(`${K}.step.derive`),
          math: `V'(x) = (${a} - 2x)^2 - 4x(${a} - 2x) = (${a} - 2x)(${a} - 6x)`,
        },
        {
          ...t.say(`${K}.step.box-roots`),
          math: `x = ${t.latex(E.num(c))} \\quad\\text{${t.msg(`${K}.tex.or`)}}\\quad x = ${t.latex(E.num(a / 2))}`,
        },
        {
          ...t.say(`${K}.step.value`),
          math: `V(${t.latex(E.num(c))}) = ${t.latex(E.num(c))} \\cdot ${t.latex(E.num(a - 2 * c))}^2 = ${t.latex(E.num(V))}`,
        },
        result(t, 'box', { ask: d.ask, x: c, V, b: a - 2 * c }),
      ]
    }
    case 'can': {
      const r = canR(d.V)
      const rr = roundTo(r, 2)
      const hh = roundTo(2 * r, 2)
      const AA = roundTo(6 * Math.PI * r * r, 1)
      const Vx = E.num(d.V)
      return [
        {
          ...t.say(`${K}.step.can-target`),
          math: `A = 2\\pi r^2 + 2\\pi r h, \\quad ${t.latex(Vx)} = \\pi r^2 h \\;\\Rightarrow\\; h = \\frac{${t.latex(Vx)}}{\\pi r^2}`,
        },
        {
          ...t.say(`${K}.step.function`),
          math: `A(r) = 2\\pi r^2 + \\frac{${t.latex(E.num(2 * d.V))}}{r}, \\quad r > 0`,
        },
        {
          ...t.say(`${K}.step.derive`),
          math: `A'(r) = 4\\pi r - \\frac{${t.latex(E.num(2 * d.V))}}{r^2} = 0 \\;\\Rightarrow\\; r^3 = \\frac{${t.latex(Vx)}}{2\\pi}`,
        },
        {
          ...t.say(`${K}.step.can-r`),
          math: `r = \\sqrt[3]{\\frac{${t.latex(Vx)}}{2\\pi}} \\approx ${t.latex(E.num(rr))}`,
        },
        {
          ...t.say(`${K}.step.can-h`),
          math: `h = \\frac{${t.latex(Vx)}}{\\pi r^2} = 2r \\approx ${t.latex(E.num(hh))}, \\quad A = 6\\pi r^2 \\approx ${t.latex(E.num(AA))}`,
        },
        result(t, 'can', { ask: d.ask, r: rr, h: hh, A: AA }),
      ]
    }
    case 'profit': {
      const p = profitParts(d)
      const k = d.k
      const lin = p.P - d.v
      const kx2 = k === 1 ? 'x^2' : `${k}x^2`
      return [
        {
          ...t.say(`${K}.step.revenue`),
          math: `E(x) = x \\cdot (${p.P} - ${k === 1 ? '' : k}x) = ${p.P}x - ${kx2}`,
        },
        {
          ...t.say(`${K}.step.profit-function`),
          math: `G(x) = E(x) - K(x) = -${kx2} + ${lin}x - ${t.latex(E.num(d.F))}`,
        },
        {
          ...t.say(`${K}.step.derive`),
          math: `G'(x) = -${2 * k}x + ${lin} = 0 \\;\\Rightarrow\\; x = ${d.m}, \\quad G''(x) = -${2 * k} < 0`,
        },
        {
          ...t.say(`${K}.step.profit-values`),
          math: `p(${d.m}) = ${p.P} - ${k === 1 ? '' : `${k} \\cdot `}${d.m} = ${p.price}, \\quad G(${d.m}) = ${t.latex(E.num(p.profit))}`,
        },
        result(t, 'profit', {
          ask: d.ask,
          x: d.m,
          p: t.money(toRappen(p.price)),
          G: t.money(toRappen(p.profit)),
        }),
      ]
    }
  }
}

function hints(d: OptimizeData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'given':
      return [t.say(`${K}.hint.zero`), t.say(`${K}.hint.question`, { ask: d.ask })]
    case 'fence':
      return [t.say(`${K}.hint.fence`), t.say(`${K}.hint.recipe`)]
    case 'rect':
      return [t.say(`${K}.hint.rect`), t.say(`${K}.hint.recipe`)]
    case 'box':
      return [t.say(`${K}.hint.box`), t.say(`${K}.hint.recipe`)]
    case 'can':
      return [t.say(`${K}.hint.can`), t.say(`${K}.hint.can-h`)]
    case 'profit':
      return [t.say(`${K}.hint.profit`), t.say(`${K}.hint.recipe`)]
  }
}

function feedback(tag: string, d: OptimizeData, t: Toolkit): Said | undefined {
  switch (tag) {
    case OPTIMIZE_TAG.secondVariable:
      return t.say(`${K}.feedback.second-variable`)
    case OPTIMIZE_TAG.constraintSlip:
      return d.form === 'box' ? t.say(`${K}.feedback.constraint-slip`, { a: d.a }) : undefined
    case OPTIMIZE_TAG.perimeterSides:
      return t.say(`${K}.feedback.perimeter-sides`, { kind: d.form === 'fence' ? 'fence' : 'rect' })
    case OPTIMIZE_TAG.surfaceMissingLid:
      return t.say(`${K}.feedback.surface-missing-lid`)
    default:
      return undefined
  }
}

export const calcOptimizeGenerator = defineGenerator({
  id: 'calc.optimize.basic',
  skill: 'calc.optimize',
  levels: LEVELS,
  candidate,
  fallback: (level) => FALLBACK[level.stage],
  check: problems,
  answer: answerOf,
  bugs: bugsOf,
  render,
  explain,
  hints,
  feedback,
})

/** The 24 cm sheet: x = 4 cm, V = 1024 cm³ (lessons and the summary). */
export const BOX_24: OptimizeData = { form: 'box', a: 24, ask: 'volume' }
/** 40 m of fence along a wall: 200 m². */
export const FENCE_40: OptimizeData = { form: 'fence', L: 40, ask: 'area' }
