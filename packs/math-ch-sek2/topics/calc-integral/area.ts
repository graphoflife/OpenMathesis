/**
 * calc.int.area (theory.md sections 3 and 7): five levels.
 * 1. A graph above the x-axis on [a, b]: the area is the integral.
 * 2. A parabola and the x-axis: the zeros are the limits.
 * 3. f changes sign on [a, b]: split at the zeros, add the pieces positively.
 * 4. Between a parabola and a line or two parabolas: the limits are the intersections.
 * 5. Two graphs that cross three times: three limits, two pieces.
 * The graphs are given by their terms (the app has no plot scene to read from).
 */
import {
  E,
  R,
  UP,
  rat,
  type AnswerSpec,
  type Expr,
  type Rational,
  type Rng,
  type UPoly,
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
import { DEF_TAG } from './definite.ts'
import { FX, fX, ratExpr, result } from './shared.ts'

export type AreaData =
  /** f ≥ 0 on [lo, hi]. */
  | { readonly form: 'above'; readonly p: UPoly; readonly lo: number; readonly hi: number }
  /** f = k·Π(x − r) with two roots: the area enclosed with the x-axis. */
  | { readonly form: 'closed'; readonly k: Rational; readonly roots: readonly number[] }
  /** f = k·Π(x − r) on [lo, hi], with a zero inside. */
  | {
      readonly form: 'interval'
      readonly k: Rational
      readonly roots: readonly number[]
      readonly lo: number
      readonly hi: number
    }
  /** f = g + k·Π(x − r) and g: the area enclosed by the two graphs. */
  | {
      readonly form: 'between'
      readonly k: Rational
      readonly roots: readonly number[]
      readonly g: UPoly
    }

type Stage = 'above' | 'closed' | 'interval' | 'between' | 'three'

interface AreaLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly AreaLevel[] = [
  {
    b: -1.2,
    stage: 'above',
    names: localized(
      'Graph über der x-Achse',
      'Graphe au-dessus de l’axe des x',
      'Grafico sopra l’asse x',
      'Graph above the x-axis',
      'Grafic sur l’axa x',
    ),
  },
  {
    b: -0.5,
    stage: 'closed',
    names: localized(
      'Parabel und x-Achse',
      'Parabole et axe des x',
      'Parabola e asse x',
      'Parabola and x-axis',
      'Parabla ed axa x',
    ),
  },
  {
    b: 0.1,
    stage: 'interval',
    names: localized(
      'Mit Vorzeichenwechsel',
      'Avec changement de signe',
      'Con cambio di segno',
      'With a change of sign',
      'Cun midada dal segn',
    ),
  },
  {
    b: 0.7,
    stage: 'between',
    names: localized(
      'Zwischen zwei Kurven',
      'Entre deux courbes',
      'Tra due curve',
      'Between two curves',
      'Tranter duas curvas',
    ),
  },
  {
    b: 1.3,
    stage: 'three',
    names: localized(
      'Drei Schnittstellen',
      'Trois points d’intersection',
      'Tre punti di intersezione',
      'Three intersections',
      'Trais puncts d’intersecziun',
    ),
  },
]

export const AREA_TAG = {
  netInsteadOfArea: 'calc.int.area.net-instead-of-area',
  negativeArea: 'calc.int.area.negative-area',
  swappedGraphs: 'calc.int.area.swapped-graphs',
  oneLimitMissing: 'calc.int.area.one-limit-missing',
  areasAddedWrong: 'calc.int.area.areas-added-wrong',
} as const

const K = 'calc.int.area'

// The mathematics --------------------------------------------------------------------------

/** The function whose integral is taken: f, or f − g. */
function diffOf(d: AreaData): UPoly {
  return d.form === 'above' ? d.p : UP.fromRoots(d.k, d.roots)
}

/** f itself (for 'between': g + k·Π). */
const fOf = (d: AreaData): UPoly =>
  d.form === 'between' ? UP.add(d.g, UP.fromRoots(d.k, d.roots)) : diffOf(d)

function limits(d: AreaData): [number, number] {
  if (d.form === 'above' || d.form === 'interval') return [d.lo, d.hi]
  return [Math.min(...d.roots), Math.max(...d.roots)]
}

interface Piece {
  readonly a: number
  readonly b: number
  readonly v: Rational
}

/** The pieces between the zeros inside the limits. */
function pieces(d: AreaData): Piece[] {
  const [lo, hi] = limits(d)
  const inside = d.form === 'above' ? [] : [...d.roots].filter((r) => r > lo && r < hi)
  const cuts = [lo, ...inside.sort((a, b) => a - b), hi]
  return cuts.slice(1).map((b, i) => ({ a: cuts[i]!, b, v: UP.integrate(diffOf(d), cuts[i]!, b) }))
}

const areaOf = (d: AreaData): Rational =>
  pieces(d).reduce<Rational>((acc, p) => R.add(acc, R.abs(p.v)), R.ZERO)

const netOf = (d: AreaData): Rational => {
  const [lo, hi] = limits(d)
  return UP.integrate(diffOf(d), lo, hi)
}

function answerOf(d: AreaData): AnswerSpec {
  return { kind: 'expression', value: ratExpr(areaOf(d)) }
}

const val = (v: Rational) => ({ kind: 'expression' as const, value: ratExpr(v) })

function bugsOf(d: AreaData): BugDef[] {
  const A = areaOf(d)
  const net = netOf(d)
  const [lo, hi] = limits(d)
  switch (d.form) {
    case 'above': {
      const F = UP.anti(d.p)
      return distinctBugs(val(A), [
        R.sign(UP.at(F, rat(lo))) !== 0
          ? { tag: DEF_TAG.upperOnly, answer: val(UP.at(F, rat(hi))) }
          : undefined,
        {
          tag: DEF_TAG.integrandAtBounds,
          answer: val(R.sub(UP.at(d.p, rat(hi)), UP.at(d.p, rat(lo)))),
        },
      ])
    }
    case 'closed':
      return distinctBugs(val(A), [
        R.sign(net) < 0 ? { tag: AREA_TAG.negativeArea, answer: val(net) } : undefined,
        lo < 0 && hi > 0
          ? { tag: AREA_TAG.oneLimitMissing, answer: val(R.abs(UP.integrate(diffOf(d), 0, hi))) }
          : undefined,
      ])
    case 'interval':
      return distinctBugs(val(A), [{ tag: AREA_TAG.netInsteadOfArea, answer: val(net) }])
    case 'between': {
      const sumFG = UP.add(fOf(d), d.g)
      if (d.roots.length === 2) {
        const sign = R.sign(net) < 0 ? rat(-1) : R.ONE
        return distinctBugs(val(A), [
          { tag: AREA_TAG.swappedGraphs, answer: val(R.neg(A)) },
          lo !== 0 && hi > 0
            ? {
                tag: AREA_TAG.oneLimitMissing,
                answer: val(R.mul(sign, UP.integrate(diffOf(d), 0, hi))),
              }
            : undefined,
          { tag: AREA_TAG.areasAddedWrong, answer: val(UP.integrate(sumFG, lo, hi)) },
        ])
      }
      return distinctBugs(val(A), [
        { tag: AREA_TAG.netInsteadOfArea, answer: val(net) },
        { tag: AREA_TAG.areasAddedWrong, answer: val(UP.integrate(sumFG, lo, hi)) },
      ])
    }
  }
}

// Generation -------------------------------------------------------------------------------

const nz = (rng: Rng, max: number): number => rng.int(1, max) * (rng.chance(0.5) ? 1 : -1)

/** Distinct whole roots in [min, max], sorted, with a span of at most `span`. */
function rootsOf(rng: Rng, count: number, min: number, max: number, span: number): number[] {
  const first = rng.int(min, max - count + 1)
  const pool = Array.from({ length: Math.min(max, first + span) - first }, (_, i) => first + 1 + i)
  return [first, ...rng.shuffle(pool).slice(0, count - 1)].sort((a, b) => a - b)
}

function above(rng: Rng): AreaData {
  const kind = rng.pick(['power', 'shifted', 'line'] as const)
  if (kind === 'power') {
    const n = rng.int(1, 3)
    const p: Rational[] = Array.from({ length: n + 1 }, () => R.ZERO)
    p[n] = rat(rng.int(1, 4))
    return { form: 'above', p, lo: 0, hi: rng.int(1, 3) }
  }
  if (kind === 'shifted') {
    const lo = rng.int(-2, 2)
    return {
      form: 'above',
      p: [rat(rng.int(1, 6)), rat(rng.int(-2, 2)), rat(rng.pick([1, 1, 2, 3]))],
      lo,
      hi: lo + rng.int(1, 3),
    }
  }
  const lo = rng.int(-1, 2)
  return { form: 'above', p: [rat(rng.int(1, 8)), rat(nz(rng, 3))], lo, hi: lo + rng.int(1, 4) }
}

function candidate(level: AreaLevel, rng: Rng): AreaData {
  switch (level.stage) {
    case 'above':
      return above(rng)
    case 'closed':
      return {
        form: 'closed',
        k: rat(rng.pick([1, -1, 2, -2, 3, -3])),
        roots: rootsOf(rng, 2, -4, 5, 6),
      }
    case 'interval': {
      const cubic = rng.chance(0.4)
      const roots = cubic ? rootsOf(rng, 3, -3, 3, 5) : rootsOf(rng, 2, -3, 4, 5)
      const k = rat(cubic ? rng.pick([1, -1]) : rng.pick([1, -1, 2, -2]))
      const inner = rng.pick(roots)
      const lo = rng.int(inner - 3, inner - 1)
      const hi = rng.int(inner + 1, inner + 3)
      return { form: 'interval', k, roots, lo, hi }
    }
    case 'between':
      return {
        form: 'between',
        k: rat(rng.pick([1, -1, 1, -1, 2, -2])),
        roots: rootsOf(rng, 2, -3, 4, 5),
        g: rng.chance(0.7)
          ? [rat(rng.int(-4, 4)), rat(nz(rng, 3))]
          : [rat(rng.int(-4, 4)), rat(rng.int(-2, 2)), rat(nz(rng, 2))],
      }
    case 'three':
      return {
        form: 'between',
        k: rat(rng.pick([1, -1])),
        roots: rootsOf(rng, 3, -3, 3, 5),
        g: [rat(rng.int(-4, 4)), rat(rng.int(-3, 3))],
      }
  }
}

const FORM_OF: Readonly<Record<Stage, AreaData['form']>> = {
  above: 'above',
  closed: 'closed',
  interval: 'interval',
  between: 'between',
  three: 'between',
}

function problems(d: AreaData, level: AreaLevel): string[] {
  const out: string[] = []
  if (FORM_OF[level.stage] !== d.form) out.push(`form ${d.form} not at this level`)
  const [lo, hi] = limits(d)
  if (!(lo < hi)) out.push('limits in order')
  if (d.form === 'above') {
    for (let i = 0; i <= 16; i++) {
      const v = UP.at(d.p, R.add(rat(lo), rat((hi - lo) * i, 16)))
      if (R.sign(v) < 0) out.push('f below the x-axis')
    }
    if (d.p.length < 2) out.push('a constant')
  } else {
    if (new Set(d.roots).size !== d.roots.length) out.push('distinct roots')
    if (d.k.n === 0) out.push('k = 0')
  }
  if (d.form === 'closed' && d.roots.length !== 2) out.push('two roots')
  if (d.form === 'interval') {
    if (!d.roots.some((r) => r > lo && r < hi)) out.push('a zero inside')
    if (hi - lo > 4 || lo < -4 || hi > 5) out.push('interval within −4…5, at most 4 long')
  }
  if (d.form === 'between') {
    const want = level.stage === 'three' ? 3 : 2
    if (d.roots.length !== want) out.push(`${want} intersections`)
    if (d.g.length < 2 && level.stage === 'between') out.push('g is not constant')
    if (fOf(d).length < 3) out.push('f is not a line')
  }
  const A = areaOf(d)
  if (A.d > 12 || R.toNumber(A) > 150 || A.n === 0) out.push('area outside 0…150 or odd')
  return out
}

const FALLBACK: Readonly<Record<Stage, AreaData>> = {
  above: { form: 'above', p: [rat(1), rat(0), rat(1)], lo: 0, hi: 2 },
  closed: { form: 'closed', k: rat(1), roots: [0, 4] },
  interval: { form: 'interval', k: rat(1), roots: [-1, 0, 1], lo: -1, hi: 1 },
  between: { form: 'between', k: rat(1), roots: [-1, 3], g: [rat(3), rat(2)] },
  three: { form: 'between', k: rat(1), roots: [-2, 0, 2], g: [rat(0), rat(1)] },
}

// Texts ------------------------------------------------------------------------------------

const x = E.v('x')
const gX = E.apply('g', x)
const C_ = E.v('C')

/** k(x − r₁)(x − r₂)… with x alone for r = 0. */
function factoredExpr(k: Rational, roots: readonly number[]): Expr {
  const factors = [...roots]
    .sort((a, b) => a - b)
    .map((r) => (r === 0 ? x : E.group(E.add(x, E.num(-r)))))
  return E.term(k, factors.length === 1 ? factors[0]! : E.mul(...factors))!
}

function render(d: AreaData, t: Toolkit): Prompt {
  const input = { kind: 'expression' as const, variables: [] }
  const f = E.eq(fX, UP.toExpr(fOf(d)))
  switch (d.form) {
    case 'above':
    case 'interval':
      return { ...t.say(`${K}.prompt.interval`, { f, a: d.lo, b: d.hi }), input }
    case 'closed':
      return { ...t.say(`${K}.prompt.closed`, { f }), input }
    case 'between':
      return {
        ...t.say(`${K}.prompt.between`, { f, g: E.eq(gX, UP.toExpr(d.g)) }),
        input,
      }
  }
}

/** The integrand of the pieces as written: f(x) or f(x) − g(x). */
const integrandName = (d: AreaData) => (d.form === 'between' ? E.sub(fX, gX) : fX)

/** The area A. */
const A_ = E.v('A')

function pieceSteps(d: AreaData, t: Toolkit): Step[] {
  const ps = pieces(d)
  const body = UP.toExpr(diffOf(d))
  const lines = ps.map((p) =>
    t.latex(E.eq(E.integral(body, 'x', E.num(p.a), E.num(p.b)), ratExpr(p.v))),
  )
  const F = UP.toExpr(UP.anti(diffOf(d)))
  const steps: Step[] = [
    d.form === 'between'
      ? {
          ...t.say(`${K}.step.anti-diff`),
          math: t.latex(
            E.chain(
              '=',
              E.integral(integrandName(d)),
              E.integral(body),
              E.sum([...(F.t === 'add' ? F.args : [F]), C_]),
            ),
          ),
        }
      : { ...t.say(`${K}.step.anti`), math: t.latex(E.eq(FX, F)) },
    {
      ...t.say(ps.length > 1 ? `${K}.step.pieces` : `${K}.step.one-piece`),
      math: lines.join(', \\quad '),
    },
  ]
  const A = areaOf(d)
  if (ps.length > 1)
    steps.push({
      ...t.say(`${K}.step.add`),
      math: t.latex(E.chain('=', A_, E.sum(ps.map((p) => E.fn('abs', ratExpr(p.v)))), ratExpr(A))),
    })
  else if (R.sign(ps[0]!.v) < 0)
    steps.push({
      ...t.say(d.form === 'between' ? `${K}.step.negative-between` : `${K}.step.negative`),
      math: t.latex(E.chain('=', A_, E.fn('abs', ratExpr(ps[0]!.v)), ratExpr(A))),
    })
  return steps
}

function zerosStep(d: AreaData, t: Toolkit): Step | undefined {
  if (d.form === 'above') return undefined
  const roots = [...d.roots].sort((a, b) => a - b)
  const list = roots.map((r, i) => t.latex(E.eq(E.v(`x_{${i + 1}}`), ratExpr(r)))).join(', \\; ')
  const parts = [UP.toExpr(diffOf(d)), factoredExpr(d.k, roots), E.num(0)]
  const eq = d.form === 'between' ? E.chain('=', E.sub(fX, gX), ...parts) : E.chain('=', ...parts)
  return {
    ...t.say(
      d.form === 'between'
        ? `${K}.step.intersections`
        : d.form === 'closed'
          ? `${K}.step.zeros-limits`
          : `${K}.step.zeros-inside`,
    ),
    math: `${t.latex(eq)} \\quad\\Rightarrow\\quad ${list}`,
  }
}

function explain(d: AreaData, t: Toolkit): Step[] {
  const first: Step[] =
    d.form === 'above' ? [t.say(`${K}.step.above`, { a: d.lo, b: d.hi })] : [zerosStep(d, t)!]
  return [...first, ...pieceSteps(d, t), result(t, ratExpr(areaOf(d)))]
}

function hints(d: AreaData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'above':
      return [t.say(`${K}.hint.above`), t.say(`${K}.hint.integral`)]
    case 'closed':
      return [t.say(`${K}.hint.zeros`), t.say(`${K}.hint.positive`)]
    case 'interval':
      return [t.say(`${K}.hint.zeros-inside`), t.say(`${K}.hint.pieces`)]
    case 'between':
      return [
        t.say(`${K}.hint.intersect`),
        t.say(d.roots.length > 2 ? `${K}.hint.pieces` : `${K}.hint.top`),
      ]
  }
}

function feedback(tag: string, d: AreaData, t: Toolkit): Said | undefined {
  switch (tag) {
    case AREA_TAG.netInsteadOfArea:
      return t.say(
        d.form === 'between'
          ? `${K}.feedback.net-instead-of-area-between`
          : `${K}.feedback.net-instead-of-area`,
      )
    case AREA_TAG.negativeArea:
      return t.say(`${K}.feedback.negative-area`)
    case AREA_TAG.swappedGraphs:
      return t.say(`${K}.feedback.swapped-graphs`)
    case AREA_TAG.oneLimitMissing:
      return t.say(`${K}.feedback.one-limit-missing`)
    case AREA_TAG.areasAddedWrong:
      return t.say(`${K}.feedback.areas-added-wrong`)
    case DEF_TAG.upperOnly:
      return t.say('calc.int.definite.feedback.upper-only')
    case DEF_TAG.integrandAtBounds:
      return t.say('calc.int.definite.feedback.integrand-at-bounds')
    default:
      return undefined
  }
}

export const calcIntAreaGenerator = defineGenerator({
  id: 'calc.int.area.basic',
  skill: 'calc.int.area',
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

/** Examples for lessons and the summary. */
export const PARABOLA_X2_4X: AreaData = { form: 'closed', k: rat(1), roots: [0, 4] }
export const CUBIC_NET_ZERO: AreaData = FALLBACK.interval
export const LINE_PARABOLA: AreaData = FALLBACK.between
