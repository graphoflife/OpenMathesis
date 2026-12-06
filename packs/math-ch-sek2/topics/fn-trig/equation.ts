/**
 * fn.trig.equation.basic (theory.md section 7). The app has no set answer, so items ask for the
 * smallest positive solution, the number of solutions, or a choice of solution sets:
 * (1) sin x = c or cos x = c with a special c ≥ 0 (term); (2) the same with c < 0; (3) the number
 * of solutions in [0, 2π) (number) or the right solution set (choice); (4) simple forms such as
 * 2 sin x − 1 = 0 (term); (5) in degrees, or tan x = c (number or term); (6) sin(2x) = c and
 * cos(2x) = c: smallest or largest solution in [0, 2π), or how many there are.
 */
import { E, R, rat, type AnswerValue, type Expr } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  localized,
  type BugDef,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { exactExpr, refAngle, unitCircleScene, type Exact } from '../geo-trig-general/geo.ts'
import {
  dec,
  expr,
  fnOf,
  mod360,
  piTerm,
  radOf,
  rotate,
  rotatedIndex,
  smallestPositive,
  solutionsDeg,
  valueAt,
  valueExpr,
  x,
  type TrigFn,
} from './trig.ts'
import { degLatex, degSaid } from './words.ts'

const K = 'fn.trig.equation'
type SinCos = 'sin' | 'cos'
type Ask = 'smallest' | 'count' | 'largest'

export type EquationData =
  | {
      readonly form: 'smallest'
      readonly fn: TrigFn
      readonly theta: number
      /** Levels 1 and 2: ask for the largest solution in [0, 2π) instead. */
      readonly largest?: boolean
    }
  | { readonly form: 'count'; readonly fn: TrigFn; readonly c: number }
  | { readonly form: 'set'; readonly fn: SinCos; readonly theta: number }
  | { readonly form: 'linear'; readonly fn: SinCos; readonly theta: number; readonly j: number }
  | { readonly form: 'degrees'; readonly fn: SinCos; readonly theta: number }
  | { readonly form: 'double'; readonly fn: SinCos; readonly theta: number; readonly ask: Ask }

type Form = EquationData['form']

interface EquationLevel extends LevelDef {
  readonly stage: 1 | 2 | 3 | 4 | 5 | 6
  readonly forms: readonly Form[]
}

const LEVELS: readonly EquationLevel[] = [
  {
    b: -1.2,
    stage: 1,
    forms: ['smallest'],
    names: localized(
      'Spezielle Werte, c ≥ 0',
      'Valeurs particulières, c ≥ 0',
      'Valori particolari, c ≥ 0',
      'Special values, c ≥ 0',
      'Valurs spezialas, c ≥ 0',
    ),
  },
  {
    b: -0.6,
    stage: 2,
    forms: ['smallest'],
    names: localized(
      'Negative Werte',
      'Valeurs négatives',
      'Valori negativi',
      'Negative values',
      'Valurs negativas',
    ),
  },
  {
    b: 0,
    stage: 3,
    forms: ['count', 'count', 'set'],
    names: localized(
      'Anzahl Lösungen und Lösungsmenge',
      'Nombre de solutions et ensemble des solutions',
      'Numero di soluzioni e insieme delle soluzioni',
      'Number of solutions and solution set',
      'Dumber da schliaziuns e quantitad da schliaziun',
    ),
  },
  {
    b: 0.4,
    stage: 4,
    forms: ['linear'],
    names: localized(
      'Zuerst sin x isolieren',
      'D’abord isoler sin x',
      'Prima isolare sin x',
      'Isolate sin x first',
      'L’emprim isolar sin x',
    ),
  },
  {
    b: 0.8,
    stage: 5,
    forms: ['degrees', 'smallest'],
    names: localized(
      'In Grad, und tan x = c',
      'En degrés, et tan x = c',
      'In gradi, e tan x = c',
      'In degrees, and tan x = c',
      'En grads, e tan x = c',
    ),
  },
  {
    b: 1.3,
    stage: 6,
    forms: ['double'],
    names: localized(
      'Mit innerem Faktor: sin(2x) = c',
      'Avec facteur intérieur : sin(2x) = c',
      'Con fattore interno: sin(2x) = c',
      'With an inner factor: sin(2x) = c',
      'Cun in factur intern: sin(2x) = c',
    ),
  },
]

// Angles by level (principal values θ: arcsin and arctan in [−90°, 90°], arccos in [0°, 180°]).
const SIN_POS = [30, 45, 60, 90] as const
const COS_POS = [30, 45, 60, 90] as const
const SIN_NEG = [-30, -45, -60, -90] as const
const COS_NEG = [120, 135, 150, 180] as const
const SIN_MID = [30, 45, 60, -30, -45, -60] as const
const COS_MID = [30, 45, 60, 120, 135, 150] as const
const TAN_ANY = [30, 45, 60, -30, -45, -60] as const
const SIN_DEG = [-30, -45, -60, -90, 30, 45, 60] as const
const COS_DEG = [120, 135, 150, 180, 30, 45, 60] as const
const SIN_DOUBLE = [30, 45, 60, 90, -30, -45, -60] as const

const inList = (list: readonly number[], v: number) => list.includes(v)

// Numbers ----------------------------------------------------------------------------------

/** The value c of fn x = c. */
const cOf = (fn: TrigFn, theta: number): Exact => valueAt(fn, theta)

/** Number of solutions of fn x = c in [0, 2π). */
function countOf(fn: TrigFn, c: number): number {
  if (fn === 'tan') return 2
  const a = Math.abs(c)
  return a > 1 ? 0 : a === 1 ? 1 : 2
}

/** Solutions of fn(2x) = c in [0°, 360°), as values of u = 2x in [0°, 720°). */
function doubleU(fn: SinCos, theta: number): number[] {
  const s = solutionsDeg(fn, theta)
  return [...s, ...s.map((v) => v + 360)]
}

/** u/2 as a multiple of π. */
const halfRad = (u: number): Expr => piTerm(rat(u, 360))

/** The linear form k·fn x + m = 0 with k = 2j. */
function linearParts(d: { fn: SinCos; theta: number; j: number }) {
  const k = 2 * d.j
  const v = cOf(d.fn, d.theta)
  const m: Exact = { sign: (-v.sign || 0) as -1 | 0 | 1, k: R.mul(v.k, rat(k)), r: v.r }
  return { k, v, m }
}

/** The principal value of fn x = −c: the solution with the sign of c lost or kept wrongly. */
const flipped = (fn: TrigFn, theta: number) => (fn === 'cos' ? 180 - theta : -theta)

// Solution sets ----------------------------------------------------------------------------

interface SetOption {
  readonly degs: readonly number[]
  readonly tag?: string
}

function setOptions(fn: SinCos, theta: number): SetOption[] {
  const raw: SetOption[] = [
    { degs: solutionsDeg(fn, theta) },
    { degs: [smallestPositive(fn, theta)], tag: `${K}.one-solution` },
  ]
  if (fn === 'sin' && theta < 0)
    raw.push({ degs: [theta, 180 - theta], tag: `${K}.negative-start` })
  if (fn === 'cos' && theta > 90)
    raw.push({ degs: solutionsDeg('cos', 180 - theta), tag: `${K}.cos-sign-lost` })
  const wrongMirror =
    fn === 'sin' ? [mod360(theta), mod360(theta + 180)] : [theta, mod360(180 - theta)]
  raw.push({ degs: wrongMirror })
  raw.push({ degs: solutionsDeg(fn, flipped(fn, theta)) })
  const out: SetOption[] = []
  const key = (o: SetOption) => [...o.degs].sort((a, b) => a - b).join('|')
  for (const o of raw) {
    if (!out.some((p) => key(p) === key(o)))
      out.push({ ...o, degs: [...o.degs].sort((a, b) => a - b) })
    if (out.length === 4) break
  }
  return out
}
const setRot = (theta: number) => (Math.abs(theta) / 15) % 4

/** A set of angles as math: {π/6; 5π/6} (a comma in English). */
function setSaid(t: Toolkit, items: readonly Expr[]): Said {
  const sep = t.locale === 'en' ? ',\\, ' : ';\\, '
  return {
    text: `$\\left\\{ ${items.map((e) => t.latex(e)).join(sep)} \\right\\}$`,
    spoken: items.map((e) => t.speak(e)).join(', '),
  }
}

// Terms ------------------------------------------------------------------------------------

const cExpr = (fn: TrigFn, theta: number) => valueExpr(fn, theta)

function equationOf(d: EquationData): ReturnType<typeof E.eq> {
  switch (d.form) {
    case 'count':
      return E.eq(fnOf(d.fn, x), E.num(dec(d.c, 1)))
    case 'linear': {
      const { k, m } = linearParts(d)
      return E.eq(E.add(E.mul(E.num(k), fnOf(d.fn, x)), exactExpr(m)), E.num(0))
    }
    case 'double':
      return E.eq(fnOf(d.fn, E.mul(E.num(2), x)), cExpr(d.fn, d.theta))
    default:
      return E.eq(fnOf(d.fn, x), cExpr(d.fn, d.theta))
  }
}

function answerExpr(d: EquationData): Expr | undefined {
  switch (d.form) {
    case 'smallest':
      return radOf(
        d.largest ? Math.max(...solutionsDeg(d.fn, d.theta)) : smallestPositive(d.fn, d.theta),
      )
    case 'linear':
      return radOf(smallestPositive(d.fn, d.theta))
    case 'double': {
      const us = doubleU(d.fn, d.theta)
      if (d.ask === 'smallest') return halfRad(Math.min(...us.map((u) => (u === 0 ? 720 : u))))
      if (d.ask === 'largest') return halfRad(Math.max(...us))
      return undefined
    }
    default:
      return undefined
  }
}

// Explaining -------------------------------------------------------------------------------

type Unit = 'rad' | 'deg'
const angleLatex = (t: Toolkit, deg: number, unit: Unit) =>
  unit === 'rad' ? t.latex(radOf(deg)) : degLatex(t, deg)
const inBrackets = (s: string, negative: boolean) => (negative ? `\\left(${s}\\right)` : s)

/** The principal value, the mirror rule and the solutions in [0, 2π). */
function solveSteps(t: Toolkit, fn: TrigFn, theta: number, unit: Unit, v = 'x'): Step[] {
  const c = cExpr(fn, theta)
  const inv = fn === 'sin' ? 'arcsin' : fn === 'cos' ? 'arccos' : 'arctan'
  const a = (deg: number) => angleLatex(t, deg, unit)
  const half = unit === 'rad' ? '\\pi' : '180^\\circ'
  const full = unit === 'rad' ? '2\\pi' : '360^\\circ'
  const steps: Step[] = [
    {
      ...t.say(`${K}.step.principal`),
      math: `${v}_0 = \\${inv}\\left(${t.latex(c)}\\right) = ${a(theta)}`,
    },
  ]
  const sols = solutionsDeg(fn, theta)
  if (sols.length === 1) {
    steps.push(t.say(`${K}.step.only-one`, { fn }))
  } else {
    const x0 = inBrackets(a(theta), theta < 0)
    const second =
      fn === 'sin'
        ? `${v}_1 = ${half} - ${x0} = ${a(180 - theta)}`
        : fn === 'cos'
          ? `${v}_1 = ${full} - ${x0} = ${a(360 - theta)}`
          : `${v}_1 = ${a(theta)} + ${half} = ${a(theta + 180)}`
    steps.push({ ...t.say(`${K}.step.mirror.${fn}`), math: second })
    if (theta < 0) {
      steps.push({
        ...t.say(`${K}.step.add-turn`),
        math: `${a(theta)} + ${full} = ${a(theta + 360)}`,
      })
    }
  }
  const ref = refAngle(mod360(theta))
  const sub =
    fn !== 'tan' && (ref === 30 || ref === 45 || ref === 60)
      ? {
          sub: {
            skill: 'trig.unit-circle',
            generator: 'trig.unit-circle.basic',
            data: { form: 'both', fn, ref, neg: valueAt(fn, theta).sign < 0 },
          },
        }
      : {}
  steps.push({
    ...t.say(`${K}.step.all`, {
      set: setSaid(
        t,
        sols.map((s) => (unit === 'rad' ? radOf(s) : E.num(s))),
      ),
      unit: v === 'x' ? unit : 'u',
    }),
    scene: unitCircleScene(sols.map((s, i) => ({ phi: s, label: `P${'₁₂'[i] ?? ''}` }))),
    ...sub,
  })
  return steps
}

function countSteps(t: Toolkit, fn: TrigFn, c: number): Step[] {
  if (fn === 'tan') return [t.say(`${K}.step.count-tan`), t.say(`${K}.step.count-result`, { n: 2 })]
  const n = countOf(fn, c)
  const steps: Step[] = [t.say(`${K}.step.count-range`, { fn })]
  if (n === 0) steps.push(t.say(`${K}.step.count-none`, { c: rat(Math.round(c * 10), 10) }))
  else if (n === 1) steps.push(t.say(`${K}.step.count-one`, { fn, top: c > 0 ? 'yes' : 'no' }))
  else {
    const p = fn === 'sin' ? (Math.asin(c) * 180) / Math.PI : (Math.acos(c) * 180) / Math.PI
    const q = fn === 'sin' ? 180 - p : 360 - p
    steps.push({
      ...t.say(`${K}.step.count-two.${fn}`, { c: rat(Math.round(c * 10), 10) }),
      scene: unitCircleScene([
        { phi: Math.round(mod360(p)), label: 'P₁' },
        { phi: Math.round(mod360(q)), label: 'P₂' },
      ]),
    })
  }
  steps.push(t.say(`${K}.step.count-result`, { n }))
  return steps
}

// Generator --------------------------------------------------------------------------------

export const fnTrigEquationGenerator = defineGenerator({
  id: 'fn.trig.equation.basic',
  skill: 'fn.trig.equation',
  levels: LEVELS,
  generate(level, rng): EquationData {
    const form = rng.pick(level.forms)
    const sc = rng.pick(['sin', 'cos'] as const)
    switch (form) {
      case 'smallest': {
        if (level.stage === 5) return { form, fn: 'tan', theta: rng.pick(TAN_ANY) }
        const pos = level.stage === 1
        const list = sc === 'sin' ? (pos ? SIN_POS : SIN_NEG) : pos ? COS_POS : COS_NEG
        const theta = rng.pick(list)
        return solutionsDeg(sc, theta).length > 1 && rng.chance(0.4)
          ? { form, fn: sc, theta, largest: true }
          : { form, fn: sc, theta }
      }
      case 'count': {
        const fn = rng.pick(['sin', 'cos', 'sin', 'cos', 'tan'] as const)
        const sign = rng.chance(0.5) ? -1 : 1
        if (fn === 'tan') return { form, fn, c: (sign * rng.int(1, 50)) / 10 }
        const kind = rng.weighted([
          ['inside', 0.5],
          ['one', 0.2],
          ['outside', 0.3],
        ] as const)
        const c = kind === 'inside' ? rng.int(0, 9) / 10 : kind === 'one' ? 1 : rng.int(11, 15) / 10
        return { form, fn, c: c === 0 ? 0 : sign * c }
      }
      case 'set':
        return { form, fn: sc, theta: rng.pick(sc === 'sin' ? SIN_MID : COS_MID) }
      case 'linear': {
        const theta = rng.pick(sc === 'sin' ? SIN_MID : COS_MID)
        const r = valueAt(sc, theta).r
        return { form, fn: sc, theta, j: r === 1 ? rng.int(1, 3) : 1 }
      }
      case 'degrees':
        return { form, fn: sc, theta: rng.pick(sc === 'sin' ? SIN_DEG : COS_DEG) }
      case 'double':
        return {
          form,
          fn: sc,
          theta: rng.pick(sc === 'sin' ? SIN_DOUBLE : COS_MID),
          ask: rng.pick(['smallest', 'smallest', 'largest', 'count'] as const),
        }
    }
  },
  check(d, level) {
    const out: string[] = []
    if (!level.forms.includes(d.form)) out.push('item form not in the level')
    switch (d.form) {
      case 'smallest': {
        if (level.stage === 5) {
          if (d.largest) out.push('only the smallest solution of tan x = c')
          if (d.fn !== 'tan' || !inList(TAN_ANY, d.theta)) out.push('tan x = c with a special c')
          break
        }
        const pos = level.stage === 1
        const list =
          d.fn === 'sin'
            ? pos
              ? SIN_POS
              : SIN_NEG
            : d.fn === 'cos'
              ? pos
                ? COS_POS
                : COS_NEG
              : []
        if (!inList(list, d.theta)) out.push(pos ? 'a special c ≥ 0' : 'a special c < 0')
        break
      }
      case 'count':
        if (Math.abs(d.c) > 5 || Math.round(d.c * 10) !== d.c * 10) out.push('c in tenths')
        if (d.fn !== 'tan' && Math.abs(d.c) > 1.5) out.push('|c| ≤ 1.5')
        break
      case 'set':
        if (!inList(d.fn === 'sin' ? SIN_MID : COS_MID, d.theta)) out.push('two solutions')
        if (setOptions(d.fn, d.theta).length !== 4) out.push('four different sets')
        break
      case 'linear':
        if (!inList(d.fn === 'sin' ? SIN_MID : COS_MID, d.theta)) out.push('a special value')
        if (d.j < 1 || d.j > 3 || (d.j > 1 && valueAt(d.fn, d.theta).r !== 1))
          out.push('k = 2, or 4 and 6 for c = ±1/2')
        break
      case 'degrees':
        if (!inList(d.fn === 'sin' ? SIN_DEG : COS_DEG, d.theta)) out.push('a special value')
        break
      case 'double':
        if (!inList(d.fn === 'sin' ? SIN_DOUBLE : COS_MID, d.theta)) out.push('a special value')
        break
    }
    return out
  },
  answer(d) {
    switch (d.form) {
      case 'count':
        return { kind: 'number', value: rat(countOf(d.fn, d.c)) }
      case 'set':
        return { kind: 'choice', count: 4, correct: rotatedIndex(0, setRot(d.theta), 4) }
      case 'degrees':
        return { kind: 'number', value: rat(smallestPositive(d.fn, d.theta)) }
      case 'double':
        if (d.ask === 'count') return { kind: 'number', value: rat(doubleU(d.fn, d.theta).length) }
        return { kind: 'expression', value: answerExpr(d)! }
      default:
        return { kind: 'expression', value: answerExpr(d)! }
    }
  },
  bugs(d): BugDef[] {
    const negStart = (theta: number) =>
      d.fn !== 'cos' && theta < 0
        ? { tag: `${K}.negative-start`, answer: expr(radOf(theta)) }
        : undefined
    const cosLost = (theta: number) =>
      d.fn === 'cos' && theta > 90 && theta < 180
        ? { tag: `${K}.cos-sign-lost`, answer: expr(radOf(180 - theta)) }
        : undefined
    switch (d.form) {
      case 'smallest':
        if (d.largest) {
          return distinctBugs(expr(answerExpr(d)!), [
            { tag: `${K}.one-solution`, answer: expr(radOf(smallestPositive(d.fn, d.theta))) },
            negStart(d.theta),
            d.fn === 'cos' && d.theta > 90 && d.theta < 180
              ? { tag: `${K}.cos-sign-lost`, answer: expr(radOf(180 + d.theta)) }
              : undefined,
          ])
        }
        return distinctBugs(expr(answerExpr(d)!), [negStart(d.theta), cosLost(d.theta)])
      case 'linear':
        return distinctBugs(expr(answerExpr(d)!), [
          {
            tag: `${K}.isolate-wrong`,
            answer: expr(radOf(smallestPositive(d.fn, flipped(d.fn, d.theta)))),
          },
          negStart(d.theta),
          cosLost(d.theta),
        ])
      case 'degrees': {
        const num = (v: number): AnswerValue => ({ kind: 'number', value: rat(v) })
        return distinctBugs(num(smallestPositive(d.fn, d.theta)), [
          d.fn === 'sin' && d.theta < 0
            ? { tag: `${K}.negative-start`, answer: num(d.theta) }
            : undefined,
          d.fn === 'cos' && d.theta > 90 && d.theta < 180
            ? { tag: `${K}.cos-sign-lost`, answer: num(180 - d.theta) }
            : undefined,
        ])
      }
      case 'count': {
        const n = countOf(d.fn, d.c)
        const one = { kind: 'number' as const, value: rat(1) }
        return distinctBugs({ kind: 'number', value: rat(n) }, [
          d.fn === 'tan'
            ? { tag: `${K}.tan-count`, answer: one }
            : n === 2
              ? { tag: `${K}.one-solution`, answer: one }
              : undefined,
        ])
      }
      case 'set': {
        const rot = setRot(d.theta)
        return setOptions(d.fn, d.theta).flatMap((o, k): BugDef[] =>
          o.tag ? [{ tag: o.tag, answer: { kind: 'choice', index: rotatedIndex(k, rot, 4) } }] : [],
        )
      }
      case 'double':
        return d.ask === 'count' && doubleU(d.fn, d.theta).length > 1
          ? distinctBugs({ kind: 'number', value: rat(doubleU(d.fn, d.theta).length) }, [
              { tag: `${K}.one-solution`, answer: { kind: 'number', value: rat(1) } },
            ])
          : []
    }
  },
  render(d, t) {
    const eq = equationOf(d)
    switch (d.form) {
      case 'smallest':
      case 'linear':
        return {
          ...t.say(`${K}.prompt.${d.form === 'smallest' && d.largest ? 'largest' : 'smallest'}`, {
            eq,
          }),
          input: { kind: 'expression', variables: [], before: '$x =$' },
        }
      case 'count':
        return {
          ...t.say(`${K}.prompt.count`, { eq }),
          input: { kind: 'number', keypad: 'digits' },
        }
      case 'set': {
        const opts = rotate(setOptions(d.fn, d.theta), setRot(d.theta))
        return {
          ...t.say(`${K}.prompt.set`, { eq }),
          input: {
            kind: 'choice',
            options: opts.map(
              (o) =>
                setSaid(
                  t,
                  o.degs.map((v) => radOf(v)),
                ).text,
            ),
          },
        }
      }
      case 'degrees':
        return {
          ...t.say(`${K}.prompt.degrees`, { eq }),
          input: { kind: 'number', keypad: 'digits', before: '$x =$', unit: { text: '°' } },
        }
      case 'double':
        return d.ask === 'count'
          ? {
              ...t.say(`${K}.prompt.count`, { eq }),
              input: { kind: 'number', keypad: 'digits' },
            }
          : {
              ...t.say(`${K}.prompt.${d.ask}`, { eq }),
              input: { kind: 'expression', variables: [], before: '$x =$' },
            }
    }
  },
  explain(d, t): Step[] {
    switch (d.form) {
      case 'smallest':
        return [
          ...solveSteps(t, d.fn, d.theta, 'rad'),
          t.say(`${K}.step.${d.largest ? 'largest' : 'smallest'}`, { x: answerExpr(d)! }),
        ]
      case 'linear': {
        const { k, m } = linearParts(d)
        const mNeg: Exact = { ...m, sign: (-m.sign || 0) as -1 | 0 | 1 }
        return [
          {
            ...t.say(`${K}.step.isolate`, { k }),
            math: `${t.latex(E.mul(E.num(k), fnOf(d.fn, x)))} = ${t.latex(exactExpr(mNeg))} \\quad\\Rightarrow\\quad ${t.latex(
              E.eq(fnOf(d.fn, x), cExpr(d.fn, d.theta)),
            )}`,
          },
          ...solveSteps(t, d.fn, d.theta, 'rad'),
          t.say(`${K}.step.smallest`, { x: answerExpr(d)! }),
        ]
      }
      case 'degrees':
        return [
          ...solveSteps(t, d.fn, d.theta, 'deg'),
          t.say(`${K}.step.smallest-deg`, { x: degSaid(t, smallestPositive(d.fn, d.theta)) }),
        ]
      case 'count':
        return countSteps(t, d.fn, d.c)
      case 'set':
        return [
          ...solveSteps(t, d.fn, d.theta, 'rad'),
          t.say(`${K}.step.set-result`, {
            set: setSaid(
              t,
              solutionsDeg(d.fn, d.theta).map((v) => radOf(v)),
            ),
          }),
        ]
      case 'double': {
        const us = doubleU(d.fn, d.theta)
        const first = solutionsDeg(d.fn, d.theta)
        const steps: Step[] = [
          t.say(`${K}.step.double-sub`),
          ...solveSteps(t, d.fn, d.theta, 'rad', 'u').map(({ scene: _scene, ...s }) => s),
          t.say(`${K}.step.double-u`, {
            set: setSaid(
              t,
              us.map((u) => radOf(u)),
            ),
            n: first.length,
          }),
          t.say(`${K}.step.double-halve`, {
            set: setSaid(
              t,
              us.map((u) => halfRad(u)),
            ),
          }),
        ]
        if (d.ask === 'count') steps.push(t.say(`${K}.step.count-result`, { n: us.length }))
        else steps.push(t.say(`${K}.step.${d.ask}`, { x: answerExpr(d)! }))
        return steps
      }
    }
  },
  hints(d, t): Said[] {
    switch (d.form) {
      case 'smallest':
        if (d.fn === 'tan') return [t.say(`${K}.hint.tan`), t.say(`${K}.hint.positive`)]
        return valueAt(d.fn, d.theta).sign < 0
          ? [t.say(`${K}.hint.mirror.${d.fn}`), t.say(`${K}.hint.positive`)]
          : [t.say(`${K}.hint.principal.${d.fn}`), t.say(`${K}.hint.positive`)]
      case 'count':
        return d.fn === 'tan'
          ? [t.say(`${K}.hint.tan`), t.say(`${K}.hint.count-circle`)]
          : [t.say(`${K}.hint.count-range`), t.say(`${K}.hint.count-circle`)]
      case 'set':
        return [t.say(`${K}.hint.mirror.${d.fn}`), t.say(`${K}.hint.set-check`)]
      case 'linear':
        return [t.say(`${K}.hint.isolate`), t.say(`${K}.hint.mirror.${d.fn}`)]
      case 'degrees':
        return [t.say(`${K}.hint.mirror.${d.fn}`), t.say(`${K}.hint.degrees`)]
      case 'double':
        return [t.say(`${K}.hint.double-sub`), t.say(`${K}.hint.double-range`)]
    }
  },
  feedback: (tag, _d, t) => t.say(`${K}.feedback.${tag.slice(K.length + 1)}`),
})
