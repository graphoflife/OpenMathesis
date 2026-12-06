/**
 * trig.sine-rule.basic: a side from a known pair (side and opposite angle) and a second angle; a
 * side when the angle opposite the given side must first come from the angle sum, also with an
 * obtuse angle; the same exactly at 30°, 45°, 60°, 120°, 135°; an angle when it faces the shorter
 * side (unique); "how many triangles?" (0, 1 or 2); the ambiguous case with the figure and the words
 * saying whether β is acute or obtuse.
 */
import { E, rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import {
  chain,
  degSaid,
  greekSaid,
  mDeg,
  mExpr,
  mFn,
  mFrac,
  mGreek,
  mInv,
  mMul,
  mNum,
  mOp,
  mVar,
  round,
  varSaid,
  type Greek,
  type M,
} from '../geo-trig-right/trig.ts'
import {
  angleLabel,
  angleSaid,
  ANGLE_TOLERANCE,
  approxAngleLabel,
  calculator,
  farBugs,
  join,
  LENGTH_TOLERANCE,
  names,
  noCalculator,
  numBug,
  round1,
  round2,
  sideLabel,
  sideSaid,
  UNIT,
  dec,
} from './common.ts'
import { asinD, KG, rootTerm, sinD, tenths, triangleScene } from './geo.ts'

const K = `${KG}.sine`

export type SineRuleData =
  /** a, α, β given; b asked. */
  | {
      readonly form: 'pair'
      readonly alpha: number
      readonly beta: number
      readonly a: number
      readonly mirror: boolean
    }
  /** α, β, c given; a asked (γ first). */
  | {
      readonly form: 'unpaired'
      readonly alpha: number
      readonly beta: number
      readonly c: number
      readonly mirror: boolean
    }
  /** α, β, b given; a asked exactly. */
  | { readonly form: 'exact'; readonly alpha: number; readonly beta: number; readonly b: number }
  /** a > b and α given; β asked (unique). */
  | {
      readonly form: 'angle'
      readonly a: number
      readonly b: number
      readonly alpha: number
      readonly mirror: boolean
    }
  /** a, b, α given: how many triangles? */
  | { readonly form: 'count'; readonly a: number; readonly b: number; readonly alpha: number }
  /** a < b, α given, two triangles; the acute or the obtuse β asked. */
  | {
      readonly form: 'ambiguous'
      readonly a: number
      readonly b: number
      readonly alpha: number
      readonly obtuse: boolean
      readonly mirror: boolean
    }

type Kind = 'pair' | 'paired-or-not' | 'exact' | 'angle' | 'count' | 'ambiguous'

interface SineLevel extends LevelDef {
  readonly kind: Kind
}

const LEVELS: readonly SineLevel[] = [
  {
    b: -1.2,
    kind: 'pair',
    names: names(
      'Seite aus einem bekannten Paar',
      'Un côté à partir d’une paire connue',
      'Un lato da una coppia nota',
      'A side from a known pair',
      'Ina vart d’in pèr enconuschent',
    ),
  },
  {
    b: -0.6,
    kind: 'paired-or-not',
    names: names(
      'Zuerst der dritte Winkel, auch stumpf',
      'D’abord le troisième angle, même obtus',
      'Prima il terzo angolo, anche ottuso',
      'The third angle first, also obtuse',
      'L’emprim il terz angul, er obtus',
    ),
  },
  {
    b: 0,
    kind: 'exact',
    names: names(
      'Exakt mit Wurzeln',
      'Exact avec des racines',
      'Esatto con radici',
      'Exact with roots',
      'Exact cun ragischs',
    ),
  },
  {
    b: 0.4,
    kind: 'angle',
    names: names(
      'Ein Winkel, eindeutig',
      'Un angle, unique',
      'Un angolo, univoco',
      'An angle, unique',
      'In angul, unic',
    ),
  },
  {
    b: 0.9,
    kind: 'count',
    names: names(
      'Wie viele Dreiecke?',
      'Combien de triangles ?',
      'Quanti triangoli?',
      'How many triangles?',
      'Quants triangels?',
    ),
  },
  {
    b: 1.3,
    kind: 'ambiguous',
    names: names(
      'Der zweideutige Fall',
      'Le cas ambigu',
      'Il caso ambiguo',
      'The ambiguous case',
      'Il cas ambivalent',
    ),
  },
]

// Triangles -------------------------------------------------------------------------------

/** Three angles (integer degrees, each at least 20°): all acute, or one of them 95°–140°. */
function threeAngles(rng: Rng, obtuse: boolean): [number, number, number] {
  for (;;) {
    if (obtuse) {
      const big = rng.int(95, 140)
      const small = rng.int(20, 160 - big)
      const angles = rng.shuffle([big, small, 180 - big - small])
      const [x, y, z] = angles as [number, number, number]
      if (Math.min(Math.abs(x - y), Math.abs(y - z), Math.abs(x - z)) >= 6) return [x, y, z]
    } else {
      const alpha = rng.int(30, 80)
      const beta = rng.int(Math.max(25, 95 - alpha), Math.min(85, 155 - alpha))
      const gamma = 180 - alpha - beta
      if (Math.min(Math.abs(alpha - beta), Math.abs(beta - gamma), Math.abs(alpha - gamma)) >= 6)
        return [alpha, beta, gamma]
    }
  }
}

/** Sides a, b, c of the triangle with the angles α, β, γ and one known side. */
function sidesFromAngles(alpha: number, beta: number, known: 'a' | 'b' | 'c', len: number) {
  const gamma = 180 - alpha - beta
  const angle = known === 'a' ? alpha : known === 'b' ? beta : gamma
  const d = len / sinD(angle)
  return { a: d * sinD(alpha), b: d * sinD(beta), c: d * sinD(gamma), gamma }
}

/** β from a, b and α (the acute solution), and the number of triangles. */
function solveSsw(a: number, b: number, alpha: number) {
  const q = (b * sinD(alpha)) / a
  const count = a >= b ? 1 : Math.abs(q - 1) < 1e-9 ? 1 : q > 1 ? 0 : 2
  return { q, beta1: asinD(q), count }
}

/** sin value as √p / 2 of the exact angles. */
const ROOT_OF: Readonly<Record<number, 1 | 2 | 3>> = { 30: 1, 45: 2, 60: 3, 120: 3, 135: 2 }
const EXACT_PAIRS: readonly (readonly [number, number])[] = [30, 45, 60, 120, 135].flatMap((x) =>
  [30, 45, 60, 120, 135]
    .filter((y) => x !== y && x + y < 180 && ROOT_OF[x] !== ROOT_OF[y])
    .map((y) => [x, y] as const),
)
/** a = b · sin α / sin β = (b / q) · √(p · q). */
const exactSide = (b: number, alpha: number, beta: number) => {
  const p = ROOT_OF[alpha]!
  const q = ROOT_OF[beta]!
  return rootTerm(rat(b, q), p * q)
}

/** A known side, the unknown side and the formula's parts for the side items. */
function sideParts(d: Extract<SineRuleData, { form: 'pair' | 'unpaired' }>) {
  if (d.form === 'pair') {
    const s = sidesFromAngles(d.alpha, d.beta, 'a', d.a)
    return {
      sides: s,
      known: { name: 'a', len: d.a, angle: 'alpha' as Greek, deg: d.alpha },
      asked: { name: 'b', angle: 'beta' as Greek, deg: d.beta },
      exact: s.b,
    }
  }
  const s = sidesFromAngles(d.alpha, d.beta, 'c', d.c)
  return {
    sides: s,
    known: { name: 'c', len: d.c, angle: 'gamma' as Greek, deg: s.gamma },
    asked: { name: 'a', angle: 'alpha' as Greek, deg: d.alpha },
    exact: s.a,
  }
}

function makeSideItem(rng: Rng, kind: Kind): SineRuleData {
  const obtuse = kind === 'paired-or-not' && rng.chance(0.5)
  const [alpha, beta] = threeAngles(rng, obtuse)
  const mirror = rng.chance(0.5)
  if (kind === 'pair' || rng.chance(0.3))
    return { form: 'pair', alpha, beta, a: tenths(rng, 3, 50), mirror }
  return { form: 'unpaired', alpha, beta, c: tenths(rng, 3, 50), mirror }
}

function makeAngleItem(rng: Rng): SineRuleData {
  for (;;) {
    const alpha = rng.int(25, 120)
    const b = tenths(rng, 3, 40)
    const a = round(b * (1.15 + rng.int(0, 60) / 100), 1)
    const { beta1 } = solveSsw(a, b, alpha)
    if (180 - alpha - beta1 >= 12 && Math.abs(beta1 - alpha) >= 4)
      return { form: 'angle', a, b, alpha, mirror: rng.chance(0.5) }
  }
}

/** a for two triangles: β₁ between α + 10° and 80° (both triangles not flat). */
function twoTriangles(rng: Rng, alpha: number, b: number): number {
  for (;;) {
    const beta1 = rng.int(alpha + 10, 80)
    const a = round((b * sinD(alpha)) / sinD(beta1), 1)
    const s = solveSsw(a, b, alpha)
    if (s.count === 2 && s.beta1 - alpha >= 8 && s.beta1 <= 82) return a
  }
}

function makeCount(rng: Rng): SineRuleData {
  const pick = rng.int(0, 11)
  if (pick === 0) {
    const b = 2 * rng.int(3, 10)
    return { form: 'count', a: b / 2, b, alpha: 30 }
  }
  const alpha = rng.int(25, 65)
  const b = rng.int(6, 20)
  if (pick <= 4) return { form: 'count', a: tenths(rng, b, b + 8), b, alpha }
  if (pick <= 8)
    return {
      form: 'count',
      a: twoTriangles(rng, Math.min(alpha, 60), b),
      b,
      alpha: Math.min(alpha, 60),
    }
  const h = b * sinD(alpha)
  return {
    form: 'count',
    a: tenths(rng, Math.max(1, round(h * 0.5, 1)), round(h - 0.3, 1)),
    b,
    alpha,
  }
}

function makeAmbiguous(rng: Rng): SineRuleData {
  const alpha = rng.int(25, 60)
  const b = tenths(rng, 6, 30)
  return {
    form: 'ambiguous',
    a: twoTriangles(rng, alpha, b),
    b,
    alpha,
    obtuse: rng.chance(0.5),
    mirror: rng.chance(0.5),
  }
}

/** β of an angle or ambiguous item, exact. */
function askedBeta(d: Extract<SineRuleData, { form: 'angle' | 'ambiguous' }>) {
  const { beta1 } = solveSsw(d.a, d.b, d.alpha)
  return d.form === 'ambiguous' && d.obtuse ? 180 - beta1 : beta1
}

/** The triangle of an angle or ambiguous item. */
function sswTriangle(d: Extract<SineRuleData, { form: 'angle' | 'ambiguous' }>) {
  const beta = askedBeta(d)
  const gamma = 180 - d.alpha - beta
  return { beta, gamma, c: (d.a * sinD(gamma)) / sinD(d.alpha) }
}

// Words ------------------------------------------------------------------------------------

const sinOf = (t: Toolkit, g: Greek): M => mFn(t, 'sin', mGreek(t, g))
const sinDeg = (t: Toolkit, x: number): M => mFn(t, 'sin', mDeg(t, x))
/** "a / sin α = b / sin β". */
function ruleSaid(t: Toolkit, x: string, gx: Greek, y: string, gy: Greek): Said {
  return chain(t, mFrac(t, mVar(t, x), sinOf(t, gx)), ['=', mFrac(t, mVar(t, y), sinOf(t, gy))])
}

function sideFigure(
  t: Toolkit,
  d: Extract<SineRuleData, { form: 'pair' | 'unpaired' }>,
  solved: boolean,
) {
  const p = sideParts(d)
  const s = p.sides
  const asked = solved ? sideLabel(t, p.asked.name, round(p.exact, 2)) : `${p.asked.name} = ?`
  const labels =
    d.form === 'pair'
      ? {
          a: sideLabel(t, 'a', d.a),
          b: asked,
          c: null,
          alpha: angleLabel(t, d.alpha),
          beta: angleLabel(t, d.beta),
        }
      : {
          a: asked,
          b: null,
          c: sideLabel(t, 'c', d.c),
          alpha: angleLabel(t, d.alpha),
          beta: angleLabel(t, d.beta),
          ...(solved ? { gamma: angleLabel(t, s.gamma) } : {}),
        }
  return triangleScene(s.a, s.b, s.c, d.mirror, labels)
}

function sswFigure(
  t: Toolkit,
  d: Extract<SineRuleData, { form: 'angle' | 'ambiguous' }>,
  solved: boolean,
) {
  const tri = sswTriangle(d)
  return triangleScene(d.a, d.b, tri.c, d.mirror, {
    a: sideLabel(t, 'a', d.a),
    b: sideLabel(t, 'b', d.b),
    c: null,
    alpha: angleLabel(t, d.alpha),
    beta: solved ? approxAngleLabel(t, round(tri.beta, 1)) : 'β = ?',
  })
}

/** "a = 7 cm, b = 10 cm und α = 40°" for SsW items. */
const sswGiven = (t: Toolkit, d: { a: number; b: number; alpha: number }) => ({
  g1: sideSaid(t, 'a', d.a),
  g2: sideSaid(t, 'b', d.b),
  g3: angleSaid(t, 'alpha', d.alpha),
})

/** Steps sin β = b · sin α / a ≈ q, β₁ = sin⁻¹(q). */
function sswSteps(
  t: Toolkit,
  d: { a: number; b: number; alpha: number },
): { steps: Said[]; q: number; beta1: number; count: number } {
  const { q, beta1, count } = solveSsw(d.a, d.b, d.alpha)
  const qR = round(q, 4)
  const beta = mGreek(t, 'beta')
  return {
    q,
    count,
    beta1,
    steps: [
      t.say(`${K}.step.ssw-rule`, { rule: ruleSaid(t, 'a', 'alpha', 'b', 'beta') }),
      t.say(`${K}.step.ssw-sin`, {
        chain: chain(
          t,
          sinOf(t, 'beta'),
          ['=', mFrac(t, mMul(t, mVar(t, 'b'), sinOf(t, 'alpha')), mVar(t, 'a'))],
          ['=', mFrac(t, mMul(t, mNum(t, d.b), sinDeg(t, d.alpha)), mNum(t, d.a))],
          ['≈', mNum(t, qR)],
        ),
      }),
      ...(q <= 1
        ? [
            t.say(`${K}.step.ssw-inverse`, {
              chain: chain(
                t,
                { latex: `${beta.latex}_1`, spoken: beta.spoken },
                ['=', mInv(t, 'sin', mNum(t, qR))],
                ['≈', mDeg(t, round(beta1, 1))],
              ),
            }),
          ]
        : []),
    ],
  }
}

export const sineRuleGenerator = defineGenerator({
  id: 'trig.sine-rule.basic',
  skill: 'trig.sine-rule',
  levels: LEVELS,
  generate(level, rng): SineRuleData {
    switch (level.kind) {
      case 'pair':
      case 'paired-or-not':
        return makeSideItem(rng, level.kind)
      case 'exact': {
        const [alpha, beta] = rng.pick(EXACT_PAIRS)
        return { form: 'exact', alpha, beta, b: rng.int(2, 20) }
      }
      case 'angle':
        return makeAngleItem(rng)
      case 'count':
        return makeCount(rng)
      case 'ambiguous':
        return makeAmbiguous(rng)
    }
  },
  check(d, level) {
    const out: string[] = []
    const forms: Readonly<Record<Kind, readonly SineRuleData['form'][]>> = {
      pair: ['pair'],
      'paired-or-not': ['pair', 'unpaired'],
      exact: ['exact'],
      angle: ['angle'],
      count: ['count'],
      ambiguous: ['ambiguous'],
    }
    if (!forms[level.kind].includes(d.form)) out.push('item form not in the level')
    switch (d.form) {
      case 'pair':
      case 'unpaired': {
        const gamma = 180 - d.alpha - d.beta
        const angles = [d.alpha, d.beta, gamma]
        if (angles.some((x) => x < 20 || !Number.isInteger(x)))
          out.push('whole angles of at least 20°')
        if (level.kind === 'pair' && angles.some((x) => x >= 90)) out.push('acute angles only')
        const len = d.form === 'pair' ? d.a : d.c
        if (len < 3 || len > 50) out.push('side 3–50')
        break
      }
      case 'exact':
        if (!EXACT_PAIRS.some(([x, y]) => x === d.alpha && y === d.beta))
          out.push('exact angle pair')
        break
      case 'angle': {
        const s = solveSsw(d.a, d.b, d.alpha)
        if (d.a <= d.b) out.push('the given angle faces the longer side')
        if (180 - d.alpha - s.beta1 < 12) out.push('no flat triangle')
        break
      }
      case 'count':
        if (d.alpha >= 90) out.push('acute α')
        break
      case 'ambiguous': {
        const s = solveSsw(d.a, d.b, d.alpha)
        if (s.count !== 2) out.push('two triangles')
        if (s.beta1 > 82 || s.beta1 - d.alpha < 8)
          out.push('acute and obtuse β clearly apart, no flat triangle')
        break
      }
    }
    return out
  },
  answer(d) {
    switch (d.form) {
      case 'pair':
      case 'unpaired':
        return {
          kind: 'number',
          value: dec(sideParts(d).exact, 2),
          places: 2,
          tolerance: LENGTH_TOLERANCE,
        }
      case 'exact':
        return { kind: 'expression', value: exactSide(d.b, d.alpha, d.beta) }
      case 'angle':
      case 'ambiguous':
        return {
          kind: 'number',
          value: dec(askedBeta(d), 1),
          places: 1,
          tolerance: ANGLE_TOLERANCE,
        }
      case 'count':
        return { kind: 'choice', count: 3, correct: solveSsw(d.a, d.b, d.alpha).count }
    }
  },
  bugs(d) {
    switch (d.form) {
      case 'pair': {
        const correct = round(sideParts(d).exact, 2)
        return farBugs(correct, 0.01, [
          numBug('trig.sine-rule.inverted', (d.a * sinD(d.alpha)) / sinD(d.beta), 2),
          numBug('trig.sine-rule.angles-proportional', (d.a * d.beta) / d.alpha, 2),
        ])
      }
      case 'unpaired': {
        const gamma = 180 - d.alpha - d.beta
        const correct = round(sideParts(d).exact, 2)
        return farBugs(correct, 0.01, [
          numBug('trig.sine-rule.inverted', (d.c * sinD(gamma)) / sinD(d.alpha), 2),
          numBug('trig.sine-rule.angles-proportional', (d.c * d.alpha) / gamma, 2),
          numBug('trig.sine-rule.unpaired', (d.c * sinD(d.alpha)) / sinD(d.beta), 2),
        ])
      }
      case 'exact':
        return distinctBugs({ kind: 'expression', value: exactSide(d.b, d.alpha, d.beta) }, [
          {
            tag: 'trig.sine-rule.inverted',
            answer: { kind: 'expression', value: exactSide(d.b, d.beta, d.alpha) },
          },
          {
            tag: 'trig.sine-rule.angles-proportional',
            answer: { kind: 'expression', value: E.num(rat(d.b * d.alpha, d.beta)) },
          },
        ])
      case 'angle': {
        const inv = (d.a * sinD(d.alpha)) / d.b
        return farBugs(round(askedBeta(d), 1), 0.1, [
          inv <= 1 ? numBug('trig.sine-rule.inverted', asinD(inv), 1) : undefined,
          numBug('trig.sine-rule.angles-proportional', (d.alpha * d.b) / d.a, 1),
        ])
      }
      case 'ambiguous': {
        const { beta1 } = solveSsw(d.a, d.b, d.alpha)
        return farBugs(round(askedBeta(d), 1), 0.1, [
          d.obtuse ? numBug('trig.sine-rule.acute-only', beta1, 1) : undefined,
        ])
      }
      case 'count': {
        const s = solveSsw(d.a, d.b, d.alpha)
        return distinctBugs({ kind: 'choice', index: s.count }, [
          s.q < 1
            ? { tag: 'trig.sine-rule.second-unchecked', answer: { kind: 'choice', index: 2 } }
            : undefined,
          { tag: 'trig.sine-rule.always-one', answer: { kind: 'choice', index: 1 } },
        ])
      }
    }
  },
  render(d, t) {
    const unit = { text: t.msg(`geo.trig-right.unit.${UNIT}`) }
    switch (d.form) {
      case 'pair':
      case 'unpaired': {
        const p = sideParts(d)
        const given =
          d.form === 'pair'
            ? {
                g1: sideSaid(t, 'a', d.a),
                g2: angleSaid(t, 'alpha', d.alpha),
                g3: angleSaid(t, 'beta', d.beta),
              }
            : {
                g1: angleSaid(t, 'alpha', d.alpha),
                g2: angleSaid(t, 'beta', d.beta),
                g3: sideSaid(t, 'c', d.c),
              }
        return {
          ...join(
            t.say(`${K}.prompt.side`, { ...given, x: varSaid(t, p.asked.name) }),
            calculator(t),
            round2(t),
          ),
          scenes: [sideFigure(t, d, false)],
          input: { kind: 'number', keypad: 'decimal', before: `$${p.asked.name} =$`, unit },
        }
      }
      case 'exact':
        return {
          ...join(
            t.say(`${K}.prompt.side`, {
              g1: angleSaid(t, 'alpha', d.alpha),
              g2: angleSaid(t, 'beta', d.beta),
              g3: sideSaid(t, 'b', d.b),
              x: varSaid(t, 'a'),
            }),
            noCalculator(t),
          ),
          input: { kind: 'expression', variables: [], before: '$a =$' },
        }
      case 'angle':
        return {
          ...join(t.say(`${K}.prompt.angle`, sswGiven(t, d)), calculator(t), round1(t)),
          scenes: [sswFigure(t, d, false)],
          input: { kind: 'number', keypad: 'decimal', before: '$\\beta =$', unit: { text: '°' } },
        }
      case 'ambiguous':
        return {
          ...join(
            t.say(`${K}.prompt.ambiguous`, sswGiven(t, d)),
            t.say(`${K}.prompt.beta-${d.obtuse ? 'obtuse' : 'acute'}`),
            calculator(t),
            round1(t),
          ),
          scenes: [sswFigure(t, d, false)],
          input: { kind: 'number', keypad: 'decimal', before: '$\\beta =$', unit: { text: '°' } },
        }
      case 'count':
        return {
          ...t.say(`${K}.prompt.count`, sswGiven(t, d)),
          input: { kind: 'choice', options: [t.num(0), t.num(1), t.num(2)] },
        }
    }
  },
  explain(d, t): Step[] {
    switch (d.form) {
      case 'pair':
      case 'unpaired': {
        const p = sideParts(d)
        const steps: Step[] = [
          { ...t.say(`${K}.step.pair-${d.form}`), scene: sideFigure(t, d, false) },
        ]
        if (d.form === 'unpaired') {
          steps.push(
            t.say(`${K}.step.angle-sum`, {
              chain: chain(
                t,
                mGreek(t, 'gamma'),
                ['=', mOp(t, mOp(t, mDeg(t, 180), '-', mDeg(t, d.alpha)), '-', mDeg(t, d.beta))],
                ['=', mDeg(t, p.known.deg)],
              ),
            }),
          )
        }
        const x = mVar(t, p.asked.name)
        steps.push(
          t.say(`${K}.step.rule`, {
            rule: ruleSaid(t, p.asked.name, p.asked.angle, p.known.name, p.known.angle),
          }),
          t.say(`${K}.step.solve`, {
            chain: chain(
              t,
              x,
              [
                '=',
                mFrac(
                  t,
                  mMul(t, mNum(t, p.known.len), sinDeg(t, p.asked.deg)),
                  sinDeg(t, p.known.deg),
                ),
              ],
              ['≈', mNum(t, round(p.exact, 2))],
            ),
          }),
          {
            ...t.say(`${K}.step.check-side`, { res: sideSaid(t, p.asked.name, round(p.exact, 2)) }),
            scene: sideFigure(t, d, true),
          },
        )
        return steps
      }
      case 'exact': {
        const sinA = mExpr(t, rootTerm(rat(1, 2), ROOT_OF[d.alpha]!))
        const sinB = mExpr(t, rootTerm(rat(1, 2), ROOT_OF[d.beta]!))
        return [
          t.say(`${K}.step.rule`, { rule: ruleSaid(t, 'a', 'alpha', 'b', 'beta') }),
          t.say(`${K}.step.exact-values`, {
            v1: chain(t, sinDeg(t, d.alpha), ['=', sinA]),
            v2: chain(t, sinDeg(t, d.beta), ['=', sinB]),
          }),
          t.say(`${K}.step.solve`, {
            chain: chain(
              t,
              mVar(t, 'a'),
              ['=', mFrac(t, mMul(t, mNum(t, d.b), sinDeg(t, d.alpha)), sinDeg(t, d.beta))],
              ['=', mFrac(t, mMul(t, mNum(t, d.b), sinA), sinB)],
              ['=', mExpr(t, exactSide(d.b, d.alpha, d.beta))],
            ),
          }),
        ]
      }
      case 'angle': {
        const s = sswSteps(t, d)
        const tri = sswTriangle(d)
        return [
          { ...t.say(`${K}.step.ssw-given`), scene: sswFigure(t, d, false) },
          ...s.steps,
          t.say(`${K}.step.unique`, {
            other: degSaid(t, round(180 - s.beta1, 1)),
            alpha: degSaid(t, d.alpha),
          }),
          {
            ...t.say(`${K}.step.check-angle`, {
              gamma: degSaid(t, round(tri.gamma, 1)),
              beta: degSaid(t, round(tri.beta, 1)),
            }),
            scene: sswFigure(t, d, true),
          },
        ]
      }
      case 'ambiguous': {
        const s = sswSteps(t, d)
        const beta = round(askedBeta(d), 1)
        return [
          { ...t.say(`${K}.step.ssw-given`), scene: sswFigure(t, d, false) },
          ...s.steps,
          t.say(`${K}.step.second`, {
            chain: chain(
              t,
              { latex: '\\beta_2', spoken: greekSaid(t, 'beta').spoken },
              ['=', mOp(t, mDeg(t, 180), '-', mDeg(t, round(s.beta1, 1)))],
              ['=', mDeg(t, round(180 - s.beta1, 1))],
            ),
          }),
          {
            ...t.say(`${K}.step.ambiguous-result.${d.obtuse ? 'obtuse' : 'acute'}`, {
              beta: degSaid(t, beta),
            }),
            scene: sswFigure(t, d, true),
          },
        ]
      }
      case 'count': {
        const s = sswSteps(t, d)
        const steps: Step[] = [t.say(`${K}.step.count-try`), ...s.steps]
        if (s.count === 0) steps.push(t.say(`${K}.step.count-none`))
        else if (s.q >= 1 - 1e-9) steps.push(t.say(`${K}.step.count-right`))
        else if (d.a >= d.b)
          steps.push(
            t.say(`${K}.step.count-one`, {
              b2: degSaid(t, round(180 - s.beta1, 1)),
              alpha: degSaid(t, d.alpha),
            }),
          )
        else
          steps.push(
            t.say(`${K}.step.count-two`, {
              b1: degSaid(t, round(s.beta1, 1)),
              b2: degSaid(t, round(180 - s.beta1, 1)),
              alpha: degSaid(t, d.alpha),
            }),
          )
        return steps
      }
    }
  },
  hints(d, t) {
    switch (d.form) {
      case 'pair':
      case 'unpaired':
      case 'exact':
        return [t.say(`${K}.hint.pair`), t.say(`${K}.hint.rule`)]
      case 'angle':
      case 'ambiguous':
        return [t.say(`${K}.hint.rule`), t.say(`${K}.hint.two-angles`)]
      case 'count':
        return [t.say(`${K}.hint.count`), t.say(`${K}.hint.two-angles`)]
    }
  },
  feedback(tag, _d, t) {
    return t.say(`${K}.feedback.${tag.slice('trig.sine-rule.'.length)}`)
  },
})
