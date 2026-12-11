/**
 * calc.continuity.basic (theory.md sections 3 and 7): continuity at a point.
 *
 * L1 classify a point from its one-sided limits and f(a): continuous, removable discontinuity,
 * jump or pole (a choice); L2 a one-sided limit of a piecewise function at the join; L3 the
 * parameter k that joins two pieces (k in the slope of the left piece or as the constant of the
 * right one); L4 the value f(a) = k that fills a removable gap; L5 the middle piece a·x + b that
 * joins two given pieces at two points (a compound of a and b).
 */
import { E, rat, UP, type AnswerSpec, type Expr, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  localized,
  numberValue,
  type BugDef,
  type LevelDef,
  type Prompt,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { gapNum, POINT_TAG, type CalcLimitPointData } from './point.ts'
import {
  equals,
  factor,
  fAt,
  fx,
  infinity,
  lim,
  linExpr,
  nonzero,
  piecewise,
  poly,
  polyAt,
  valueOf,
  x,
  type Coeffs,
} from './shared.ts'

export type Kind = 'continuous' | 'removable' | 'jump' | 'pole'
const KINDS: readonly Kind[] = ['continuous', 'removable', 'jump', 'pole']

export type CalcContinuityData =
  /** L1: left and right limit (for a pole: the signs ±1 of ±∞) and f(a) (null: undefined). */
  | {
      readonly form: 'classify'
      readonly a: number
      readonly kind: Kind
      readonly l: number
      readonly r: number
      readonly v: number | null
    }
  /** L2: left piece for x < a, right piece for x ≥ a; one side asked. */
  | {
      readonly form: 'side'
      readonly a: number
      readonly left: Coeffs
      readonly right: Coeffs
      readonly side: 'left' | 'right'
    }
  /**
   * L3: slope: k·x + c for x < a, x² + p·x + q for x ≥ a; shift: p·x + c for x < a,
   * x² + q·x + k for x ≥ a.
   */
  | {
      readonly form: 'param'
      readonly layout: 'slope' | 'shift'
      readonly a: number
      readonly k: number
      readonly c: number
      readonly p: number
      readonly q: number
    }
  /** L4: (x − a)(x − s) / (x − a) for x ≠ a, f(a) = k. */
  | { readonly form: 'fill'; readonly a: number; readonly s: number }
  /** L5: g for x < p, A·x + B for p ≤ x ≤ r, h for x > r. */
  | {
      readonly form: 'two'
      readonly p: number
      readonly r: number
      readonly A: number
      readonly B: number
      readonly g: Coeffs
      readonly h: Coeffs
    }

type Form = CalcContinuityData['form']

interface ContinuityLevel extends LevelDef {
  readonly stage: 1 | 2 | 3 | 4 | 5
}

const LEVELS: readonly ContinuityLevel[] = [
  {
    b: -1.2,
    stage: 1,
    names: localized(
      'Stetig oder nicht?',
      'Continue ou non ?',
      'Continua o no?',
      'Continuous or not?',
      'Cuntinuada u betg?',
    ),
  },
  {
    b: -0.5,
    stage: 2,
    names: localized(
      'Einseitige Grenzwerte',
      'Limites unilatérales',
      'Limiti unilaterali',
      'One-sided limits',
      'Valurs limitas d’ina vart',
    ),
  },
  {
    b: 0.1,
    stage: 3,
    names: localized(
      'Einen Parameter wählen',
      'Choisir un paramètre',
      'Scegliere un parametro',
      'Choosing a parameter',
      'Tscherner in parameter',
    ),
  },
  {
    b: 0.7,
    stage: 4,
    names: localized(
      'Eine Lücke schliessen',
      'Combler une lacune',
      'Chiudere una lacuna',
      'Filling a gap',
      'Serrar ina largia',
    ),
  },
  {
    b: 1.3,
    stage: 5,
    names: localized(
      'Zwei Parameter',
      'Deux paramètres',
      'Due parametri',
      'Two parameters',
      'Duas parameters',
    ),
  },
]

const FORMS: Record<ContinuityLevel['stage'], Form> = {
  1: 'classify',
  2: 'side',
  3: 'param',
  4: 'fill',
  5: 'two',
}

export const CONTINUITY_TAG = {
  signSlip: 'calc.continuity.sign-slip',
} as const

const K = 'calc.continuity'
const kVar = E.v('k')
const UNITS = ['a', 'b'] as const

// The mathematics ------------------------------------------------------------------------

type Param = CalcContinuityData & { form: 'param' }

/** The value of the piece without k at a. */
function fixedSide(d: Param): number {
  return d.layout === 'slope' ? d.a * d.a + d.p * d.a + d.q : d.p * d.a + d.c
}

function answerNumber(d: CalcContinuityData): number {
  switch (d.form) {
    case 'side':
      return polyAt(d.side === 'left' ? d.left : d.right, d.a)
    case 'param':
      return d.layout === 'slope'
        ? (fixedSide(d) - d.c) / d.a
        : fixedSide(d) - d.a * d.a - d.q * d.a
    case 'fill':
      return d.a - d.s
    default:
      return 0
  }
}

// Generating -----------------------------------------------------------------------------

function classify(rng: Rng): CalcContinuityData {
  const kind = rng.pick(KINDS)
  const a = rng.int(-5, 5)
  const l = rng.int(1, 9)
  switch (kind) {
    case 'continuous':
      return { form: 'classify', a, kind, l, r: l, v: l }
    case 'removable': {
      const v = rng.chance(0.4) ? null : l + nonzero(rng, 4)
      return { form: 'classify', a, kind, l, r: l, v }
    }
    case 'jump': {
      const r = l + nonzero(rng, 4)
      return { form: 'classify', a, kind, l, r, v: rng.pick([l, r]) }
    }
    case 'pole':
      return {
        form: 'classify',
        a,
        kind,
        l: rng.pick([1, -1]),
        r: rng.pick([1, -1]),
        v: rng.chance(0.5) ? null : l,
      }
  }
}

function side(rng: Rng): CalcContinuityData {
  const a = rng.int(-3, 4)
  const lin = [nonzero(rng, 5), rng.int(-9, 9)]
  const quad = [rng.pick([1, -1]), rng.int(-4, 4), rng.int(-6, 6)]
  const linFirst = rng.chance(0.5)
  return {
    form: 'side',
    a,
    left: linFirst ? lin : quad,
    right: linFirst ? quad : lin,
    side: rng.pick(['left', 'right'] as const),
  }
}

function param(rng: Rng): CalcContinuityData {
  const layout = rng.pick(['slope', 'shift'] as const)
  const a = layout === 'slope' ? nonzero(rng, 3) : rng.int(-3, 3)
  const k = rng.int(-6, 6)
  const c = rng.int(-9, 9)
  const p = rng.int(-5, 5)
  if (layout === 'slope') {
    // a·k + c = a² + p·a + q
    return { form: 'param', layout, a, k, c, p, q: a * k + c - a * a - p * a }
  }
  // p·a + c = a² + q·a + k
  const q = rng.int(-5, 5)
  return { form: 'param', layout, a, k: p * a + c - a * a - q * a, c, p, q }
}

function fill(rng: Rng): CalcContinuityData {
  const a = nonzero(rng, 6)
  let s = rng.int(-6, 6)
  if (s === a) s = -a
  return { form: 'fill', a, s }
}

function two(rng: Rng): CalcContinuityData {
  const p = rng.int(-3, 1)
  const r = p + rng.int(1, 4)
  const A = nonzero(rng, 4)
  const B = rng.int(-6, 6)
  const mid = (v: number) => A * v + B
  const g = rng.chance(0.5) ? [1, 0, 0] : [rng.pick([-1, 2, 3]), 0]
  g[g.length - 1] = mid(p) - polyAt(g, p)
  const h = rng.chance(0.5) ? [-1, 0, 0] : [rng.pick([-2, -1, 1, 2]), 0]
  h[h.length - 1] = mid(r) - polyAt(h, r)
  return { form: 'two', p, r, A, B, g, h }
}

function candidate(stage: ContinuityLevel['stage'], rng: Rng): CalcContinuityData {
  switch (stage) {
    case 1:
      return classify(rng)
    case 2:
      return side(rng)
    case 3:
      return param(rng)
    case 4:
      return fill(rng)
    case 5:
      return two(rng)
  }
}

function classifyKind(d: CalcContinuityData & { form: 'classify' }): Kind | undefined {
  if (d.kind === 'pole') return Math.abs(d.l) === 1 && Math.abs(d.r) === 1 ? 'pole' : undefined
  if (d.l !== d.r) return 'jump'
  return d.v === d.l ? 'continuous' : 'removable'
}

function fits(d: CalcContinuityData, level: ContinuityLevel): string[] {
  const p: string[] = []
  if (FORMS[level.stage] !== d.form) p.push(`form ${d.form} not in the level`)
  switch (d.form) {
    case 'classify':
      if (classifyKind(d) !== d.kind) p.push('the values fit the kind')
      break
    case 'side':
      if (polyAt(d.left, d.a) === polyAt(d.right, d.a)) p.push('a jump: the sides differ')
      break
    case 'param':
      if (!Number.isInteger(answerNumber(d)) || Math.abs(answerNumber(d)) > 9)
        p.push('integer k in −9–9')
      if (Math.abs(d.q) > 20 || Math.abs(d.k) > 20) p.push('small constants')
      if (d.layout === 'slope' && d.a === 0) p.push('a ≠ 0 for k in the slope')
      if (d.layout === 'shift' && d.p === 0) p.push('a sloped left piece')
      break
    case 'fill':
      if (d.a === d.s || d.a === 0) p.push('two different roots, a ≠ 0')
      break
    case 'two':
      if (d.p >= d.r) p.push('p < r')
      if ([...d.g, ...d.h].some((c) => Math.abs(c) > 20)) p.push('small constants')
      if (d.A === 0) p.push('a ≠ 0')
      break
  }
  return p
}

// Writing --------------------------------------------------------------------------------

const lt = (at: number) => ({ op: '<' as const, at })
const ge = (at: number) => ({ op: '≥' as const, at })

/** k·x + c, with k as a letter. */
const kx = (c: number): Expr => E.sum([E.mul(kVar, x), E.term(c)])

/** x² + q·x + k, with k as a letter. */
function quadK(q: number): Expr {
  const head = poly([1, q, 0])
  return E.add(head, kVar)
}

function paramPieces(d: Param): { left: Expr; right: Expr } {
  return d.layout === 'slope'
    ? { left: kx(d.c), right: poly([1, d.p, d.q]) }
    : { left: poly([d.p, d.c]), right: quadK(d.q) }
}

/** n·v + w with letters v, w: 2a + b, −a + b, b. */
const lin2 = (n: number, v: Expr, w: Expr): Expr => E.sum([E.term(n, v), w])

function prompt(d: CalcContinuityData, t: Toolkit): Said {
  switch (d.form) {
    case 'classify': {
      const l = d.kind === 'pole' ? infinity(d.l as 1 | -1) : E.num(d.l)
      const r = d.kind === 'pole' ? infinity(d.r as 1 | -1) : E.num(d.r)
      return t.say(`${K}.prompt.classify`, {
        a: d.a,
        left: equals(t, lim(fx, d.a, 'left'), l),
        right: equals(t, lim(fx, d.a, 'right'), r),
        v: d.v === null ? 'none' : 'given',
        value: d.v === null ? '' : E.eq(fAt(d.a), E.num(d.v)),
      })
    }
    case 'side':
      return t.say(`${K}.prompt.side`, {
        f: piecewise(t, [
          { e: poly(d.left), cond: lt(d.a) },
          { e: poly(d.right), cond: ge(d.a) },
        ]),
        lim: lim(fx, d.a, d.side),
      })
    case 'param': {
      const { left, right } = paramPieces(d)
      return t.say(`${K}.prompt.param`, {
        f: piecewise(t, [
          { e: left, cond: lt(d.a) },
          { e: right, cond: ge(d.a) },
        ]),
        a: d.a,
      })
    }
    case 'fill':
      return t.say(`${K}.prompt.fill`, {
        f: E.eq(fx, E.frac(UP.toExpr(gapNum(d)), linExpr(d.a))),
        a: d.a,
        given: E.eq(fAt(d.a), kVar),
      })
    case 'two':
      return t.say(`${K}.prompt.two`, {
        f: piecewise(t, [
          { e: poly(d.g), cond: lt(d.p) },
          { e: lin2(1, E.mul(E.v('a'), x), E.v('b')), cond: { op: 'between', lo: d.p, hi: d.r } },
          { e: poly(d.h), cond: { op: '>', at: d.r } },
        ]),
      })
  }
}

function explain(d: CalcContinuityData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'classify': {
      const steps: Step[] = [t.say(`${K}.step.three`, { a: d.a })]
      steps.push(
        d.kind === 'pole'
          ? t.say(`${K}.step.classify-pole`, { a: d.a })
          : d.kind === 'jump'
            ? t.say(`${K}.step.classify-jump`, { l: d.l, r: d.r })
            : d.kind === 'continuous'
              ? t.say(`${K}.step.classify-continuous`, { l: d.l })
              : t.say(`${K}.step.classify-removable`, {
                  l: d.l,
                  v: d.v === null ? 'none' : 'given',
                  value: d.v ?? 0,
                }),
      )
      return steps
    }
    case 'side': {
      const piece = d.side === 'left' ? d.left : d.right
      const v = polyAt(piece, d.a)
      return [
        t.say(`${K}.step.side-${d.side}`, { a: d.a, f: E.eq(fx, poly(piece)) }),
        t.say(`${K}.step.side-insert`, { a: d.a, v }),
        t.say(`${K}.step.result`, { eq: equals(t, lim(fx, d.a, d.side), E.num(v)) }),
      ]
    }
    case 'param': {
      const k = answerNumber(d)
      const fixed = fixedSide(d)
      const eq =
        d.layout === 'slope'
          ? E.eq(lin2(d.a, kVar, E.num(d.c)), E.num(fixed))
          : E.eq(E.num(fixed), lin2(1, E.num(d.a * d.a + d.q * d.a), kVar))
      const solved =
        d.layout === 'slope'
          ? E.eq(E.term(d.a, kVar)!, E.num(fixed - d.c))
          : E.eq(kVar, E.add(E.num(fixed), E.neg(valueOf(d.a * d.a + d.q * d.a))))
      return [
        t.say(`${K}.step.param-condition`, { a: d.a }),
        t.say(`${K}.step.param-insert`, { a: d.a, eq }),
        t.say(`${K}.step.param-solve`, { eq: solved, k: E.eq(kVar, E.num(k)) }),
      ]
    }
    case 'fill': {
      const gap: CalcLimitPointData = { form: 'gap', a: d.a, s: d.s, fa: null }
      return [
        t.say(`${K}.step.fill-condition`, { a: d.a }),
        {
          ...t.say(`${K}.step.fill-limit`, {
            f: E.eq(E.frac(E.mul(factor(d.a), factor(d.s)), linExpr(d.a)), linExpr(d.s)),
            eq: equals(t, lim(fx, d.a), E.num(d.a - d.s)),
          }),
          sub: { skill: 'calc.limit.point', generator: 'calc.limit.point.basic', data: gap },
        },
        t.say(`${K}.step.fill-result`, { eq: E.eq(kVar, E.num(d.a - d.s)) }),
      ]
    }
    case 'two': {
      const gp = polyAt(d.g, d.p)
      const hr = polyAt(d.h, d.r)
      const a = E.v('a')
      const b = E.v('b')
      return [
        t.say(`${K}.step.two-join`, {
          x: d.p,
          eq: E.eq(lin2(d.p, a, b), E.num(gp)),
        }),
        t.say(`${K}.step.two-join`, {
          x: d.r,
          eq: E.eq(lin2(d.r, a, b), E.num(hr)),
        }),
        t.say(`${K}.step.two-subtract`, {
          eq: E.eq(E.term(d.r - d.p, a)!, E.num(hr - gp)),
          a: E.eq(a, E.num(d.A)),
        }),
        t.say(`${K}.step.two-b`, {
          eq: E.eq(b, E.add(E.num(gp), E.neg(valueOf(d.p * d.A)))),
          b: E.eq(b, E.num(d.B)),
        }),
        t.say(`${K}.step.two-result`, {
          a: E.eq(a, E.num(d.A)),
          b: E.eq(b, E.num(d.B)),
          entry: `${t.num(d.A)} ${UNITS[0]} ${t.num(d.B)} ${UNITS[1]}`,
        }),
      ]
    }
  }
}

function hints(d: CalcContinuityData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'classify':
      return [t.say(`${K}.hint.classify`), t.say(`${K}.hint.classify-kinds`)]
    case 'side':
      return [
        t.say(`${K}.hint.side`, { side: d.side, a: d.a }),
        t.say(`${K}.hint.side-insert`, { a: d.a }),
      ]
    case 'param':
      return [t.say(`${K}.hint.param`, { a: d.a }), t.say(`${K}.hint.param-solve`)]
    case 'fill':
      return [
        t.say(`${K}.hint.fill`, { a: d.a }),
        t.say(`${K}.hint.fill-factor`, { f: factor(d.a) }),
      ]
    case 'two':
      return [t.say(`${K}.hint.two`, { p: d.p, r: d.r }), t.say(`${K}.hint.two-solve`)]
  }
}

function bugs(d: CalcContinuityData): BugDef[] {
  switch (d.form) {
    case 'side':
      return d.side === 'left'
        ? distinctBugs(numberValue(answerNumber(d)), [
            { tag: POINT_TAG.atValue, answer: numberValue(polyAt(d.right, d.a)) },
          ])
        : []
    case 'param': {
      // The equation with one sign flipped: c moved without changing its sign (slope), or the
      // q·a term flipped (shift).
      const fixed = fixedSide(d)
      const slip =
        d.layout === 'slope'
          ? d.c === 0
            ? undefined
            : (fixed + d.c) / d.a
          : d.q * d.a === 0
            ? undefined
            : fixed - d.a * d.a + d.q * d.a
      return distinctBugs(numberValue(answerNumber(d)), [
        slip !== undefined && Number.isInteger(slip)
          ? { tag: CONTINUITY_TAG.signSlip, answer: numberValue(slip) }
          : undefined,
      ])
    }
    case 'fill':
      return distinctBugs(numberValue(d.a - d.s), [
        { tag: POINT_TAG.zero, answer: numberValue(0) },
        d.s === 0 ? undefined : { tag: POINT_TAG.sign, answer: numberValue(d.a + d.s) },
      ])
    case 'two': {
      const gp = polyAt(d.g, d.p)
      return d.p * d.A === 0
        ? []
        : distinctBugs({ kind: 'compound', values: [d.A, d.B] }, [
            {
              tag: CONTINUITY_TAG.signSlip,
              answer: { kind: 'compound', values: [d.A, gp + d.p * d.A] },
            },
          ])
    }
    default:
      return []
  }
}

/** One checked problem per stage, for when sampling finds none. */
const FALLBACK: Readonly<Record<(typeof LEVELS)[number]['stage'], CalcContinuityData>> = {
  1: { form: 'classify', a: -1, kind: 'removable', l: 1, r: 1, v: null },
  2: { form: 'side', a: 2, left: [-1, -1, 4], right: [-2, 4], side: 'right' },
  3: { form: 'param', layout: 'shift', a: -1, k: -4, c: -8, p: -4, q: 1 },
  4: { form: 'fill', a: -1, s: 6 },
  5: { form: 'two', p: 1, r: 2, A: -4, B: -1, g: [-1, -4], h: [-1, 0, -5] },
}

export const calcContinuityGenerator = defineGenerator<CalcContinuityData, ContinuityLevel>({
  id: 'calc.continuity.basic',
  skill: 'calc.continuity',
  levels: LEVELS,
  candidate: (level, rng) => candidate(level.stage, rng),
  fallback: (level) => FALLBACK[level.stage],
  attempts: 300,
  check: (d, level) => fits(d, level),
  answer(d): AnswerSpec {
    switch (d.form) {
      case 'classify':
        return { kind: 'choice', count: 4, correct: KINDS.indexOf(d.kind) }
      case 'two':
        return {
          kind: 'compound',
          parts: [
            { value: d.A, unit: UNITS[0] },
            { value: d.B, unit: UNITS[1] },
          ],
        }
      default:
        return { kind: 'number', value: rat(answerNumber(d)) }
    }
  },
  bugs,
  render(d, t): Prompt {
    switch (d.form) {
      case 'classify':
        return {
          ...prompt(d, t),
          input: { kind: 'choice', options: KINDS.map((k) => t.msg(`${K}.option.${k}`)) },
        }
      case 'two':
        return { ...prompt(d, t), input: { kind: 'compound', signed: true, units: [...UNITS] } }
      case 'side':
        return {
          ...prompt(d, t),
          input: {
            kind: 'number',
            keypad: 'signed',
            before: `${t.math(lim(fx, d.a, d.side))} =`,
          },
        }
      default:
        return {
          ...prompt(d, t),
          input: { kind: 'number', keypad: 'signed', before: `${t.math(kVar)} =` },
        }
    }
  },
  explain,
  hints,
  feedback(tag, d, t) {
    switch (tag) {
      case CONTINUITY_TAG.signSlip:
        return t.say(`${K}.feedback.sign-slip`)
      case POINT_TAG.atValue:
        return d.form === 'side' ? t.say(`${K}.feedback.at-value`, { a: d.a }) : undefined
      case POINT_TAG.zero:
        return t.say('calc.limit.point.feedback.zero-over-zero', {
          q: E.frac(0, 0),
          f: factor(d.form === 'fill' ? d.a : 0),
        })
      case POINT_TAG.sign:
        return d.form === 'fill'
          ? t.say('calc.limit.point.feedback.sign-in-factor', {
              eq: E.eq(E.mul(factor(d.a), factor(d.s)), UP.toExpr(gapNum(d))),
            })
          : undefined
      default:
        return undefined
    }
  },
})
