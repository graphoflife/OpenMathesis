/**
 * fn.log.graph (theory.md sections 3 and 7): four levels.
 * 1. Points and properties of y = bˣ and y = log_b x (choice of four).
 * 2. The inverse of bˣ and of bˣ + k as a term (ln(x − k)/ln b).
 * 3. Shifted logs y = log_b(x − h) + k: asymptote, domain bound, zero.
 * 4. The term from the asymptote, a point and the monotony (choice of four).
 *    Without a plot scene to read from, the graph is described in words.
 */
import { E, rat, type AnswerSpec, type Expr, type Rng } from '@openmathesis/core'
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
  baseExpr,
  eqM,
  ex,
  finvX,
  fx,
  logOf,
  plus,
  powOf,
  rotate,
  said,
  shownIndex,
  signedBugs,
  x,
  type Base,
  type M,
} from './notation.ts'

export type Prop = 'domain' | 'range' | 'asymptote'

export type LogGraphData =
  /** Which point lies on y = b^x (fn exp) or y = log_b x (fn log)? The point for x or y = k. */
  | {
      readonly form: 'point'
      readonly fn: 'exp' | 'log'
      readonly b: Base
      readonly k: number
      readonly rot: number
    }
  /** Domain, range or asymptote of y = b^x or y = log_b x. */
  | {
      readonly form: 'property'
      readonly fn: 'exp' | 'log'
      readonly ask: Prop
      readonly b: Base
      readonly rot: number
    }
  /** f(x) = b^x + k → f⁻¹(x) = log_b(x − k). */
  | { readonly form: 'inverse'; readonly b: Base; readonly k: number }
  /** f(x) = log_b(x − h) + k. */
  | {
      readonly form: 'shifted'
      readonly ask: 'asymptote' | 'domain' | 'zero'
      readonly b: Base
      readonly h: number
      readonly k: number
    }
  /** Asymptote x = h, point (h + 1 | k), increasing or not → the term. */
  | {
      readonly form: 'match'
      readonly b: number
      readonly h: number
      readonly k: number
      readonly up: boolean
      readonly rot: number
    }

type Stage = 'points' | 'inverse' | 'shifted' | 'match'

interface LogLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly LogLevel[] = [
  {
    b: -1.0,
    stage: 'points',
    names: localized(
      'Punkte und Eigenschaften',
      'Points et propriétés',
      'Punti e proprietà',
      'Points and properties',
      'Puncts e caracteristicas',
    ),
  },
  {
    b: -0.3,
    stage: 'inverse',
    names: localized(
      'Die Umkehrfunktion',
      'La fonction réciproque',
      'La funzione inversa',
      'The inverse function',
      'La funcziun inversa',
    ),
  },
  {
    b: 0.4,
    stage: 'shifted',
    names: localized(
      'Verschobene Logarithmusfunktionen',
      'Fonctions logarithmes décalées',
      'Funzioni logaritmiche traslate',
      'Shifted logarithm functions',
      'Funcziuns logaritmicas spustadas',
    ),
  },
  {
    b: 1.1,
    stage: 'match',
    names: localized(
      'Den passenden Term finden',
      'Trouver l’expression qui convient',
      'Trovare l’espressione adatta',
      'Finding the matching term',
      'Chattar il term che correspunda',
    ),
  },
]

export const LOG_TAG = {
  zeroAtShift: 'fn.log.graph.zero-at-shift',
  shiftSign: 'fn.log.graph.shift-sign',
  inverseReciprocal: 'fn.log.graph.inverse-reciprocal',
  inverseOrder: 'fn.log.graph.inverse-order',
} as const

const K = 'fn.log.graph'

const POINT_BASES: readonly Base[] = [2, 3, 10, 'e', 'half']
const INVERSE_BASES: readonly Base[] = [2, 3, 4, 5, 10, 'e']
/**
 * Shifts k of the inverse: f⁻¹(x) = ln(x − k)/ln b must be defined at six of
 * core's twelve sample points (−2.6 … 2.8) to be checked, so k ≤ 1.
 */
const INVERSE_K = [0, 0, 1, -1, -2, -3, -4, -5]

/** Options of the property items before rotation. */
const SETS = ['all', 'positive', 'negative', 'from-one'] as const
const ASYMPTOTES = ['x-axis', 'y-axis', 'y-one', 'diagonal'] as const

function propertyCorrect(d: Extract<LogGraphData, { form: 'property' }>): number {
  if (d.ask === 'asymptote') return d.fn === 'exp' ? 0 : 1
  const positive = (d.fn === 'exp') === (d.ask === 'range')
  return positive ? 1 : 0
}

function shiftedAnswer(d: Extract<LogGraphData, { form: 'shifted' }>) {
  if (d.ask !== 'zero') return rat(d.h)
  const b = d.b as number
  return d.k <= 0 ? rat(b ** -d.k + d.h) : rat(d.h * b ** d.k + 1, b ** d.k)
}

/** Point options of a point item before rotation: correct, swapped, sign of k, fixed point. */
function pointOptions(d: Extract<LogGraphData, { form: 'point' }>): [Expr, Expr][] {
  const k = E.num(d.k)
  const bk = powValue(d.b, d.k)
  if (d.fn === 'exp')
    return [
      [k, bk],
      [bk, k],
      [E.num(-d.k), E.neg(bk)],
      [E.num(1), E.num(0)],
    ]
  return [
    [bk, k],
    [k, bk],
    [bk, E.num(-d.k)],
    [E.num(0), E.num(1)],
  ]
}

/** b^k as a number expression: e² stays e², 2⁻¹ = 0.5. */
function powValue(b: Base, k: number): Expr {
  if (b === 'e') return k === 1 ? baseExpr(b) : powOf(b, E.num(k))
  if (typeof b !== 'number') {
    const n = b === 'half' ? 2 : 3
    return E.num(k >= 0 ? rat(1, n ** k) : rat(n ** -k))
  }
  return E.num(k >= 0 ? rat(b ** k) : rat(1, b ** -k))
}

const choiceCount = 4

function answerOf(d: LogGraphData): AnswerSpec {
  switch (d.form) {
    case 'point':
      return { kind: 'choice', count: choiceCount, correct: shownIndex(0, d.rot, choiceCount) }
    case 'property':
      return {
        kind: 'choice',
        count: choiceCount,
        correct: shownIndex(propertyCorrect(d), d.rot, choiceCount),
      }
    case 'inverse':
      return { kind: 'expression', value: inverseExpr(d.b, d.k) }
    case 'shifted':
      return { kind: 'number', value: shiftedAnswer(d) }
    case 'match':
      return { kind: 'choice', count: choiceCount, correct: shownIndex(0, d.rot, choiceCount) }
  }
}

/** log_b(x − k) as a term core can check: ln(x − k)/ln b (log for 10, ln for e). */
function inverseExpr(b: Base, k: number): Expr {
  const arg = k === 0 ? x : E.add(x, E.num(-k))
  if (b === 'e') return E.fn('ln', arg)
  if (b === 10) return E.fn('log', arg)
  return E.frac(E.fn('ln', arg), E.fn('ln', baseExpr(b)))
}

// Bugs (theory.md section 6) -------------------------------------------------------------

/** Match options before rotation: correct, other monotony, sign of h, h and k swapped. */
const MATCH_TAGS = [undefined, undefined, LOG_TAG.shiftSign, undefined] as const

function bugsOf(d: LogGraphData): BugDef[] {
  switch (d.form) {
    case 'point':
    case 'property':
      return []
    case 'inverse': {
      const fTerm = d.k === 0 ? powOf(d.b, x) : E.add(powOf(d.b, x), E.num(d.k))
      const reciprocal = E.frac(E.num(1), fTerm)
      const order = d.k === 0 ? undefined : E.add(inverseExpr(d.b, 0), E.num(-d.k))
      return distinctBugs({ kind: 'expression', value: inverseExpr(d.b, d.k) }, [
        // A typed e is Euler's number only when the expected answer has e: ln x has none.
        d.b === 'e'
          ? undefined
          : { tag: LOG_TAG.inverseReciprocal, answer: { kind: 'expression', value: reciprocal } },
        order
          ? { tag: LOG_TAG.inverseOrder, answer: { kind: 'expression', value: order } }
          : undefined,
      ])
    }
    case 'shifted':
      return d.ask === 'zero'
        ? signedBugs(shiftedAnswer(d), [{ tag: LOG_TAG.zeroAtShift, value: rat(d.h) }])
        : signedBugs(shiftedAnswer(d), [{ tag: LOG_TAG.shiftSign, value: rat(-d.h) }])
    case 'match': {
      const out: BugDef[] = []
      MATCH_TAGS.forEach((tag, i) => {
        if (tag)
          out.push({ tag, answer: { kind: 'choice', index: shownIndex(i, d.rot, choiceCount) } })
      })
      return out
    }
  }
}

// Generation -----------------------------------------------------------------------------

const nonzero = (rng: Rng, max: number) => rng.int(1, max) * (rng.chance(0.5) ? 1 : -1)

function candidate(level: LogLevel, rng: Rng): LogGraphData {
  switch (level.stage) {
    case 'points': {
      const fn = rng.chance(0.5) ? 'exp' : 'log'
      const b = rng.pick(POINT_BASES)
      if (rng.chance(0.55))
        return {
          form: 'point',
          fn,
          b,
          k: rng.pick(b === 10 || b === 'e' ? [2, 3, -1] : [2, 3, -1, -2]),
          rot: rng.int(0, 3),
        }
      return {
        form: 'property',
        fn,
        ask: rng.pick(['domain', 'range', 'asymptote'] as const),
        b,
        rot: rng.int(0, 3),
      }
    }
    case 'inverse':
      return { form: 'inverse', b: rng.pick(INVERSE_BASES), k: rng.pick(INVERSE_K) }
    case 'shifted': {
      const ask = rng.pick(['asymptote', 'domain', 'zero', 'zero'] as const)
      const b = rng.pick([2, 3, 10] as const)
      const k =
        ask !== 'zero'
          ? rng.int(-3, 3)
          : b === 2
            ? rng.int(-3, 3)
            : b === 3
              ? rng.int(-3, 0)
              : rng.int(-2, 2)
      return { form: 'shifted', ask, b, h: nonzero(rng, 5), k }
    }
    case 'match': {
      const h = nonzero(rng, 5)
      let k = nonzero(rng, 3)
      if (k === h || k === -h) k = -k === h || -k === -h ? (Math.abs(h) === 1 ? 2 : 1) : -k
      return { form: 'match', b: rng.pick([2, 3]), h, k, up: rng.chance(0.6), rot: rng.int(0, 3) }
    }
  }
}

const FORMS: Readonly<Record<Stage, readonly LogGraphData['form'][]>> = {
  points: ['point', 'property'],
  inverse: ['inverse'],
  shifted: ['shifted'],
  match: ['match'],
}

function problems(d: LogGraphData, level: LogLevel): string[] {
  const out: string[] = []
  if (!FORMS[level.stage].includes(d.form)) out.push(`form ${d.form} not at this level`)
  const rotOk = (rot: number) => {
    if (!Number.isInteger(rot) || rot < 0 || rot > 3) out.push('rotation 0–3')
  }
  switch (d.form) {
    case 'point':
      if (![2, 3, -1, -2].includes(d.k)) out.push('k in 2, 3, −1, −2')
      rotOk(d.rot)
      break
    case 'property':
      rotOk(d.rot)
      break
    case 'inverse':
      if (!INVERSE_K.includes(d.k)) out.push('k from −5 to 1')
      break
    case 'shifted': {
      if (d.h === 0 || Math.abs(d.h) > 5) out.push('h from −5 to 5, not 0')
      if (Math.abs(d.k) > 3) out.push('k from −3 to 3')
      const v = shiftedAnswer(d)
      if (d.ask === 'zero' && !isTerminating(v.d)) out.push('zero a terminating decimal')
      break
    }
    case 'match':
      if (d.h === 0 || d.k === 0 || Math.abs(d.h) === Math.abs(d.k))
        out.push('h, k nonzero and |h| ≠ |k|')
      rotOk(d.rot)
      break
  }
  return out
}

const isTerminating = (den: number): boolean => {
  let n = den
  while (n % 2 === 0) n /= 2
  while (n % 5 === 0) n /= 5
  return n === 1
}

const FALLBACK: Readonly<Record<Stage, LogGraphData>> = {
  points: { form: 'point', fn: 'log', b: 3, k: 2, rot: 1 },
  inverse: { form: 'inverse', b: 2, k: 0 },
  shifted: { form: 'shifted', ask: 'zero', b: 2, h: 3, k: 1 },
  match: { form: 'match', b: 2, h: 3, k: 1, up: true, rot: 2 },
}

// Texts ----------------------------------------------------------------------------------

const y = E.v('y')

/** y = b^x or y = log_b x. */
function basicEq(t: Toolkit, fn: 'exp' | 'log', b: Base): M {
  return fn === 'exp' ? eqM(t, y, ex(t, powOf(b, x))) : eqM(t, y, logOf(t, b, x))
}

/** log_b(x − h) + k. */
const shiftedTerm = (t: Toolkit, b: Base, h: number, k: number): M =>
  plus(t, logOf(t, b, h === 0 ? x : E.add(x, E.num(-h))), k)

/** "(a | b)" as math. */
function pointM(t: Toolkit, px: Expr, py: Expr): M {
  return {
    tex: `\\left(${t.latex(px)} \\mid ${t.latex(py)}\\right)`,
    sp: t.say(`${K}.sp.point`, { x: t.speak(px), y: t.speak(py) }).spoken,
  }
}

/** The four terms of a match item before rotation. */
function matchOptions(t: Toolkit, d: Extract<LogGraphData, { form: 'match' }>): M[] {
  const inverse: Base = d.b === 2 ? 'half' : 'third'
  const right: Base = d.up ? d.b : inverse
  const wrong: Base = d.up ? inverse : d.b
  return [
    shiftedTerm(t, right, d.h, d.k),
    shiftedTerm(t, wrong, d.h, d.k),
    shiftedTerm(t, right, -d.h, d.k),
    shiftedTerm(t, right, d.k, d.h),
  ]
}

function render(d: LogGraphData, t: Toolkit): Prompt {
  switch (d.form) {
    case 'point': {
      const options = pointOptions(d).map(([px, py]) => `$${pointM(t, px, py).tex}$`)
      return {
        ...t.say(`${K}.prompt.point`, { eq: said(basicEq(t, d.fn, d.b)) }),
        input: { kind: 'choice', options: rotate(options, d.rot) },
      }
    }
    case 'property': {
      const options =
        d.ask === 'asymptote'
          ? ASYMPTOTES.map((a) => t.msg(`${K}.option.asymptote`, { a }))
          : SETS.map((s) => t.msg(`${K}.option.set`, { s, v: d.ask === 'domain' ? 'x' : 'y' }))
      return {
        ...t.say(`${K}.prompt.property`, { ask: d.ask, eq: said(basicEq(t, d.fn, d.b)) }),
        input: { kind: 'choice', options: rotate(options, d.rot) },
      }
    }
    case 'inverse': {
      const fTerm = d.k === 0 ? powOf(d.b, x) : E.add(powOf(d.b, x), E.num(d.k))
      return {
        ...t.say(`${K}.prompt.inverse`, { f: E.eq(fx, fTerm) }),
        details: t.say(`${K}.details.inverse`),
        input: { kind: 'expression', variables: ['x'], before: `${t.math(finvX)} =` },
      }
    }
    case 'shifted': {
      const f = said(eqM(t, fx, shiftedTerm(t, d.b, d.h, d.k)))
      return {
        ...t.say(`${K}.prompt.shifted.${d.ask}`, { f }),
        input: {
          kind: 'number',
          keypad: 'signed',
          before: d.ask === 'domain' ? `${t.math(x)} >` : `${t.math(x)} =`,
        },
      }
    }
    case 'match': {
      const options = matchOptions(t, d).map((m) => `$${eqM(t, fx, m).tex}$`)
      return {
        ...t.say(`${K}.prompt.match`, {
          h: d.h,
          p: said(pointM(t, E.num(d.h + 1), E.num(d.k))),
          up: d.up ? 'up' : 'down',
        }),
        input: { kind: 'choice', options: rotate(options, d.rot) },
      }
    }
  }
}

function explain(d: LogGraphData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'point': {
      const [px, py] = pointOptions(d)[0]!
      const p = said(pointM(t, px, py))
      if (d.fn === 'exp')
        return [
          {
            ...t.say(`${K}.step.point-exp`, { k: d.k }),
            math: `y = ${t.latex(powOf(d.b, E.num(d.k)))} = ${t.latex(py)}`,
          },
          t.say(`${K}.step.point-result`, { p }),
        ]
      return [
        t.say(`${K}.step.point-log`, { eq: said(eqM(t, x, ex(t, powOf(d.b, y)))) }),
        {
          ...t.say(`${K}.step.point-log-k`, { k: d.k }),
          math: `x = ${t.latex(powOf(d.b, E.num(d.k)))} = ${t.latex(px)}`,
        },
        t.say(`${K}.step.point-result`, { p }),
      ]
    }
    case 'property': {
      const steps: Step[] = [t.say(`${K}.step.exp-facts`)]
      if (d.fn === 'log') steps.push(t.say(`${K}.step.mirror`))
      steps.push(t.say(`${K}.step.property-result`, { fn: d.fn, ask: d.ask }))
      return steps
    }
    case 'inverse': {
      const fTerm = d.k === 0 ? powOf(d.b, x) : E.add(powOf(d.b, x), E.num(d.k))
      const steps: Step[] = [{ ...t.say(`${K}.step.inverse-start`), math: t.latex(E.eq(y, fTerm)) }]
      const yk = d.k === 0 ? y : E.add(y, E.num(-d.k))
      if (d.k !== 0)
        steps.push({
          ...t.say(`${K}.step.inverse-subtract`, { op: d.k > 0 ? 'sub' : 'add', n: Math.abs(d.k) }),
          math: t.latex(E.eq(yk, powOf(d.b, x))),
        })
      const logY = logOf(t, d.b, yk)
      steps.push({ ...t.say(`${K}.step.inverse-log`), math: `x = ${logY.tex}` })
      steps.push({
        ...t.say(`${K}.step.inverse-swap`),
        math: `${t.latex(finvX)} = ${logOf(t, d.b, d.k === 0 ? x : E.add(x, E.num(-d.k))).tex}${
          d.b === 'e' || d.b === 10 ? '' : ` = ${t.latex(inverseExpr(d.b, d.k))}`
        }`,
      })
      return steps
    }
    case 'shifted': {
      const inner = d.h === 0 ? x : E.add(x, E.num(-d.h))
      const steps: Step[] = [
        {
          ...t.say(`${K}.step.domain`),
          math: `${t.latex(inner)} > 0 \\quad\\Rightarrow\\quad x > ${t.latex(E.num(d.h))}`,
        },
      ]
      if (d.ask === 'asymptote')
        steps.push(t.say(`${K}.step.asymptote`, { eq: E.eq(x, E.num(d.h)) }))
      if (d.ask === 'domain') steps.push(t.say(`${K}.step.domain-result`, { h: d.h }))
      if (d.ask === 'zero') {
        const b = d.b as number
        steps.push({
          ...t.say(`${K}.step.zero-eq`),
          math: `${logOf(t, d.b, inner).tex} = ${t.latex(E.num(-d.k))}`,
        })
        steps.push({
          ...t.say(`${K}.step.zero-power`),
          math: `${t.latex(inner)} = ${t.latex(E.pow(E.num(b), E.num(-d.k)))} = ${t.latex(
            E.num(d.k <= 0 ? rat(b ** -d.k) : rat(1, b ** d.k)),
          )}`,
        })
        steps.push(t.say(`${K}.step.zero-result`, { eq: E.eq(x, E.num(shiftedAnswer(d))) }))
      }
      return steps
    }
    case 'match': {
      const correct = matchOptions(t, d)[0]!
      return [
        t.say(`${K}.step.match-asymptote`, { h: d.h, inner: E.add(x, E.num(-d.h)) }),
        t.say(`${K}.step.match-point`, { k: d.k, h1: d.h + 1 }),
        t.say(`${K}.step.match-base`, { up: d.up ? 'up' : 'down' }),
        t.say('common.result', { result: said(eqM(t, fx, correct)) }),
      ]
    }
  }
}

function hints(d: LogGraphData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'point':
      return d.fn === 'exp'
        ? [t.say(`${K}.hint.insert`), t.say(`${K}.hint.check-point`)]
        : [t.say(`${K}.hint.log-means`), t.say(`${K}.hint.check-point`)]
    case 'property':
      return [t.say(`${K}.hint.exp-graph`), t.say(`${K}.hint.mirror`)]
    case 'inverse':
      return [t.say(`${K}.hint.solve`), t.say(`${K}.hint.undo-order`)]
    case 'shifted':
      return d.ask === 'zero'
        ? [t.say(`${K}.hint.zero`), t.say(`${K}.hint.zero-power`)]
        : [t.say(`${K}.hint.positive`), t.say(`${K}.hint.bracket-zero`)]
    case 'match':
      return [t.say(`${K}.hint.match-asymptote`), t.say(`${K}.hint.match-base`)]
  }
}

function feedback(tag: string, d: LogGraphData, t: Toolkit): Said | undefined {
  switch (tag) {
    case LOG_TAG.zeroAtShift:
      return d.form === 'shifted' ? t.say(`${K}.feedback.zero-at-shift`, { h: d.h }) : undefined
    case LOG_TAG.shiftSign:
      return d.form === 'shifted' || d.form === 'match'
        ? t.say(`${K}.feedback.shift-sign`, { inner: E.add(x, E.num(-d.h)), h: d.h })
        : undefined
    case LOG_TAG.inverseReciprocal:
      return t.say(`${K}.feedback.inverse-reciprocal`)
    case LOG_TAG.inverseOrder:
      return d.form === 'inverse'
        ? t.say(`${K}.feedback.inverse-order`, {
            op: d.k > 0 ? 'sub' : 'add',
            n: Math.abs(d.k),
          })
        : undefined
    default:
      return undefined
  }
}

export const fnLogGraphGenerator = defineGenerator({
  id: 'fn.log.graph.basic',
  skill: 'fn.log.graph',
  levels: LEVELS,
  generate(level, rng): LogGraphData {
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
export const INVERSE_2: LogGraphData = { form: 'inverse', b: 2, k: 0 }
export const SHIFTED_2: LogGraphData = { form: 'shifted', ask: 'zero', b: 2, h: 3, k: 1 }
