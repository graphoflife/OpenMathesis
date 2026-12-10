/**
 * Solving right triangles (`trig.solve-right`): a leg from the hypotenuse with the ratio values
 * given; then with the own calculator (unknown in the numerator); unknown in the denominator; an
 * angle from two sides; mixed items, also text only with α or β; exact results at 30°, 45°, 60°.
 */
import { E, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  localized,
  type FigureScene,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import {
  chain,
  degLabel,
  type Fn,
  GREEK_SYMBOL,
  greekSaid,
  inverse,
  inverseRad,
  lenLabel,
  lenSaid,
  mDeg,
  mExpr,
  mFn,
  mFrac,
  mGreek,
  mInv,
  mMul,
  mNum,
  mVar,
  namedLen,
  partner,
  Q,
  RAD,
  round,
  trig,
  val,
  varSaid,
} from './trig.ts'
import {
  ALL_ORIENTS,
  ANGLE_TOLERANCE,
  byRole,
  calculatorSaid,
  definitionM,
  EXACT,
  type Exact,
  exactExpr,
  exactValue,
  farBugs,
  fnFor,
  join,
  K,
  LENGTH_TOLERANCE,
  makeTri,
  nameOf,
  nameStep,
  NUMERATOR,
  reciprocal,
  type Role,
  roleSaid,
  roundSaid,
  type Side,
  specialTriangle,
  STANDARD_NAMES,
  timesExact,
  type Tri,
  triFigure,
  WHICH_PAIRS,
} from './common.ts'

export type SolveData =
  | {
      readonly form: 'side'
      readonly tri: Tri
      readonly alpha: number
      readonly given: Role
      readonly len: number
      readonly asked: Role
      /** The ratio values stand in the prompt (no calculator). */
      readonly values: boolean
      /** Text only, standard letters, γ = 90°. */
      readonly bare: boolean
    }
  | {
      readonly form: 'angle'
      readonly tri: Tri
      /** The two given sides: numerator and denominator of the ratio. */
      readonly num: Role
      readonly numLen: number
      readonly den: Role
      readonly denLen: number
      readonly bare: boolean
    }
  | {
      readonly form: 'exact'
      readonly tri: Tri
      readonly alpha: 30 | 45 | 60
      readonly given: 'hyp' | 'adj'
      readonly len: number
      readonly asked: Role
    }

type SolveKind = 'given-values' | 'numerator' | 'denominator' | 'angle' | 'mixed' | 'exact'

interface SolveLevel extends LevelDef {
  readonly kind: SolveKind
}

const SOLVE_LEVELS: readonly SolveLevel[] = [
  {
    b: -1.2,
    kind: 'given-values',
    names: localized(
      'Kathete aus der Hypotenuse, Werte gegeben',
      'Une cathète à partir de l’hypoténuse, valeurs données',
      'Un cateto dall’ipotenusa, valori dati',
      'A leg from the hypotenuse, values given',
      'Ina catheta da l’ipotenusa, valurs dadas',
    ),
  },
  {
    b: -0.6,
    kind: 'numerator',
    names: localized(
      'Unbekannte im Zähler, mit Taschenrechner',
      'Inconnue au numérateur, avec calculatrice',
      'Incognita al numeratore, con calcolatrice',
      'Unknown in the numerator, with a calculator',
      'Incognita en il numeratur, cun maschina da quintar',
    ),
  },
  {
    b: 0,
    kind: 'denominator',
    names: localized(
      'Unbekannte im Nenner',
      'Inconnue au dénominateur',
      'Incognita al denominatore',
      'Unknown in the denominator',
      'Incognita en il denominatur',
    ),
  },
  {
    b: 0.5,
    kind: 'angle',
    names: localized(
      'Winkel aus zwei Seiten',
      'Un angle à partir de deux côtés',
      'Un angolo da due lati',
      'An angle from two sides',
      'In angul da duas varts',
    ),
  },
  {
    b: 0.9,
    kind: 'mixed',
    names: localized(
      'Gemischt, auch ohne Bild',
      'Mélangé, aussi sans figure',
      'Misto, anche senza figura',
      'Mixed, also without a picture',
      'Maschadà, er senza maletg',
    ),
  },
  {
    b: 1.3,
    kind: 'exact',
    names: localized(
      'Exakt bei 30°, 45°, 60°',
      'Exact à 30°, 45°, 60°',
      'Esatto a 30°, 45°, 60°',
      'Exact at 30°, 45°, 60°',
      'Exact tar 30°, 45°, 60°',
    ),
  },
]

/** [given, asked] pairs: the unknown in the numerator (multiply) or the denominator (divide). */
const NUMERATOR_PAIRS: readonly (readonly [Role, Role])[] = [
  ['hyp', 'opp'],
  ['hyp', 'adj'],
  ['adj', 'opp'],
]
const DENOMINATOR_PAIRS: readonly (readonly [Role, Role])[] = [
  ['opp', 'hyp'],
  ['adj', 'hyp'],
  ['opp', 'adj'],
]
const isMult = (given: Role, asked: Role) => NUMERATOR[fnFor(given, asked)] === asked

/** An angle 20°–70°, not within 3° of 45° (the sin/cos swap would be invisible). */
function pickAngle(rng: Rng): number {
  const a = rng.int(20, 63)
  return a >= 42 ? a + 7 : a
}
const angleOk = (a: number) => a >= 20 && a <= 70 && Math.abs(a - 45) > 3

/** Opposite, adjacent and hypotenuse from α and one side. */
function solveSides(alpha: number, given: Role, len: number): Record<Role, number> {
  const s = trig('sin', alpha)
  const c = trig('cos', alpha)
  const hyp = given === 'hyp' ? len : given === 'opp' ? len / s : len / c
  return { opp: hyp * s, adj: hyp * c, hyp }
}

/** The exact (unrounded) result of a side item. */
function sideResult(alpha: number, given: Role, len: number, asked: Role): number {
  return solveSides(alpha, given, len)[asked]
}

/** The formula with another function value f: given · f or given / f. */
function sideWith(len: number, f: number, mult: boolean) {
  return mult ? len * f : len / f
}

function anglePair(d: { num: Role; den: Role }): Fn {
  return fnFor(d.num, d.den)
}
function angleExact(d: { num: Role; numLen: number; den: Role; denLen: number }) {
  return inverse(anglePair(d), d.numLen / d.denLen)
}

/** A side length with one decimal, 5.0–30.0 (hypotenuse) or legs scaled to fit. */
const decimal = (rng: Rng, lo: number, hi: number) => rng.int(lo * 10, hi * 10) / 10

function solveTri(rng: Rng, standard: boolean, bare: boolean): Tri {
  return makeTri(rng, standard || bare ? 'standard' : 'any', ALL_ORIENTS, true)
}

function makeSide(rng: Rng, kind: SolveKind): SolveData {
  const pairs =
    kind === 'given-values'
      ? NUMERATOR_PAIRS.slice(0, 2)
      : kind === 'numerator'
        ? NUMERATOR_PAIRS
        : kind === 'denominator'
          ? DENOMINATOR_PAIRS
          : [...NUMERATOR_PAIRS, ...DENOMINATOR_PAIRS]
  const [given, asked] = rng.pick(pairs)
  const alpha = pickAngle(rng)
  const len = given === 'hyp' ? decimal(rng, 5, 30) : decimal(rng, 3, 20)
  const bare = kind === 'mixed' && rng.chance(0.5)
  const tri = solveTri(rng, kind === 'given-values' || kind === 'numerator', bare)
  return { form: 'side', tri, alpha, given, len, asked, values: kind === 'given-values', bare }
}

function makeAngle(rng: Rng, kind: SolveKind): SolveData {
  const [num, den] = rng.pick(WHICH_PAIRS.slice(0, 3))
  const fn = fnFor(num, den)
  const denLen = decimal(rng, fn === 'tan' ? 3 : 8, fn === 'tan' ? 30 : 40)
  // Ratio between the values at 20° and 70°, angle not within 2° of 45°, not a whole-degree hit.
  const lo =
    fn === 'tan' ? Math.tan(20 * RAD) : fn === 'sin' ? Math.sin(20 * RAD) : Math.cos(70 * RAD)
  const hi =
    fn === 'tan' ? Math.tan(70 * RAD) : fn === 'sin' ? Math.sin(70 * RAD) : Math.cos(20 * RAD)
  const min = Math.ceil(denLen * lo * 10)
  const max = Math.floor(denLen * hi * 10)
  let numLen = rng.int(min, max) / 10
  const a = inverse(fn, numLen / denLen)
  if (Math.abs(a - 45) <= 2) {
    // Move about 5° away from 45°: a smaller ratio means a smaller angle, except for cos.
    const down = a < 45 !== (fn === 'cos')
    numLen = round(numLen + ((down ? -1 : 1) * Math.ceil(denLen * 0.6)) / 10, 1)
  }
  const bare = kind === 'mixed' && rng.chance(0.5)
  const tri = solveTri(rng, false, bare)
  return { form: 'angle', tri, num, numLen, den, denLen, bare }
}

const solveUnit = 'cm' as const

/** The answer of a solve item as a number (rounded) or an exact term. */
function solveAnswer(d: SolveData): number | Exact {
  if (d.form === 'side') return round(sideResult(d.alpha, d.given, d.len, d.asked), 2)
  if (d.form === 'angle') return round(angleExact(d), 1)
  const fn = fnFor(d.given, d.asked)
  const f = EXACT[fn][d.alpha]
  return timesExact(d.len, isMult(d.given, d.asked) ? f : reciprocal(f))
}

/** Side lengths CA, CB, AB for the picture. */
function solveLengths(d: SolveData): Record<Side, number> {
  if (d.form === 'angle') {
    const alpha = angleExact(d)
    const known = d.den === 'hyp' ? d.denLen : d.numLen
    const sides = solveSides(alpha, d.den === 'hyp' ? 'hyp' : d.num, known)
    return byRole(d.tri, sides.opp, sides.adj, sides.hyp)
  }
  const sides = solveSides(d.alpha, d.given, d.len)
  return byRole(d.tri, sides.opp, sides.adj, sides.hyp)
}

function solveFigure(t: Toolkit, d: SolveData, solved: boolean): FigureScene {
  const lengths = solveLengths(d)
  const named = (role: Role, x: number) => `${nameOf(d.tri, role)} = ${lenLabel(t, x, solveUnit)}`
  if (d.form === 'angle') {
    const labels: Partial<Record<Role, string>> = {
      [d.num]: named(d.num, d.numLen),
      [d.den]: named(d.den, d.denLen),
    }
    const angle = solved ? `≈ ${degLabel(t, round(angleExact(d), 1))}` : '= ?'
    return triFigure(d.tri, lengths, labels, `${GREEK_SYMBOL[d.tri.angle]} ${angle}`)
  }
  const answer = solveAnswer(d)
  const labels: Partial<Record<Role, string>> = {
    [d.given]: named(d.given, d.len),
    [d.asked]:
      solved && typeof answer === 'number'
        ? named(d.asked, answer)
        : `${nameOf(d.tri, d.asked)} = ?`,
  }
  return triFigure(d.tri, lengths, labels, degLabel(t, d.alpha))
}

/** "α = 35°" or "β = 35°". */
const angleIs = (t: Toolkit, tri: Tri, x: number): Said =>
  chain(t, mGreek(t, tri.angle), ['=', mDeg(t, x)])

function solveSidePrompt(t: Toolkit, d: Extract<SolveData, { form: 'side' | 'exact' }>): Said {
  const x = varSaid(t, nameOf(d.tri, d.asked))
  if (d.form === 'side' && d.bare) {
    return t.say(`${K}.solve.prompt.bare-side`, {
      angle: angleIs(t, d.tri, d.alpha),
      given: namedLen(t, nameOf(d.tri, d.given), d.len, solveUnit),
      x,
    })
  }
  return t.say(`${K}.solve.prompt.side`, { x })
}

function valuesSaid(t: Toolkit, alpha: number): Said {
  const v = (fn: Fn) =>
    chain(t, mFn(t, fn, mDeg(t, alpha)), ['≈', mNum(t, round(trig(fn, alpha), 4))])
  return t.say(`${K}.solve.prompt.values`, { sin: v('sin'), cos: v('cos'), tan: v('tan') })
}

export const solveGenerator = defineGenerator({
  id: 'trig.solve-right.basic',
  skill: 'trig.solve-right',
  levels: SOLVE_LEVELS,
  generate(level, rng): SolveData {
    switch (level.kind) {
      case 'angle':
        return makeAngle(rng, level.kind)
      case 'mixed':
        return rng.chance(0.4) ? makeAngle(rng, level.kind) : makeSide(rng, level.kind)
      case 'exact': {
        const alpha = rng.pick([30, 45, 60] as const)
        const given = rng.pick(['hyp', 'hyp', 'adj'] as const)
        const asked: Role = given === 'adj' ? 'opp' : rng.pick(['opp', 'adj'] as const)
        const tri = makeTri(rng, 'any', ALL_ORIENTS, true)
        return { form: 'exact', tri, alpha, given, len: rng.int(2, 20), asked }
      }
      default:
        return makeSide(rng, level.kind)
    }
  },
  check(d, level) {
    const out: string[] = []
    const kind = level.kind
    if (kind === 'exact') {
      if (d.form !== 'exact') return ['exact items only']
      if (d.len < 2 || d.len > 20 || !Number.isInteger(d.len)) out.push('whole side 2–20')
      return out
    }
    if (d.form === 'exact') return ['no exact items in the level']
    if (d.form === 'angle') {
      if (kind !== 'angle' && kind !== 'mixed') out.push('no angle items in the level')
      const a = angleExact(d)
      if (a < 19.5 || a > 70.5) out.push('angle 20°–70°')
      if (Math.abs(a - 45) <= 1.5) out.push('not near 45°')
      if (d.numLen >= d.denLen && d.den === 'hyp') out.push('hypotenuse is the longest side')
    } else {
      if (kind === 'angle') out.push('angle items only')
      if (!angleOk(d.alpha)) out.push('α 20°–70°, not near 45°')
      const mult = isMult(d.given, d.asked)
      if ((kind === 'given-values' || kind === 'numerator') && !mult)
        out.push('unknown in the numerator')
      if (kind === 'denominator' && mult) out.push('unknown in the denominator')
      if (kind === 'given-values' && (d.given !== 'hyp' || !d.values))
        out.push('hypotenuse given, values in the prompt')
      if (kind !== 'given-values' && d.values) out.push('own calculator')
      if (d.given === d.asked) out.push('asks for the given side')
    }
    if (d.bare && kind !== 'mixed') out.push('no text-only items in the level')
    if (
      (kind === 'given-values' || kind === 'numerator') &&
      d.tri.names.join() !== STANDARD_NAMES.join()
    )
      out.push('letters a, b, c')
    return out
  },
  answer(d) {
    const a = solveAnswer(d)
    if (typeof a !== 'number') return { kind: 'expression', value: exactExpr(a) }
    return d.form === 'angle'
      ? { kind: 'number', value: Q(a), places: 1, tolerance: ANGLE_TOLERANCE }
      : { kind: 'number', value: Q(a), places: 2, tolerance: LENGTH_TOLERANCE }
  },
  bugs(d) {
    if (d.form === 'exact') {
      const fn = fnFor(d.given, d.asked)
      const mult = isMult(d.given, d.asked)
      const f = EXACT[fn][d.alpha]
      const swapped: Exact = fn === 'tan' ? reciprocal(f) : EXACT[partner(fn)][d.alpha]
      const correct = exactValue(timesExact(d.len, mult ? f : reciprocal(f)))
      return distinctBugs(correct, [
        {
          tag: 'trig.solve-right.sin-cos-swapped',
          answer: exactValue(timesExact(d.len, mult ? swapped : reciprocal(swapped))),
        },
        {
          tag: 'trig.solve-right.inverted-equation',
          answer: exactValue(timesExact(d.len, mult ? reciprocal(f) : f)),
        },
      ])
    }
    if (d.form === 'angle') {
      const fn = anglePair(d)
      const q = d.numLen / d.denLen
      const exact = inverse(fn, q)
      return farBugs(round(exact, 1), 0.1, [
        { tag: 'trig.solve-right.complement', answer: val(round(90 - exact, 1)) },
        { tag: 'trig.solve-right.radians', answer: val(round(inverseRad(fn, q), 1)) },
        { tag: 'trig.solve-right.ratio-as-angle', answer: val(round(q, 1)) },
      ])
    }
    const fn = fnFor(d.given, d.asked)
    const mult = isMult(d.given, d.asked)
    const f = trig(fn, d.alpha)
    const fRad = Math[fn](d.alpha)
    const swapped = fn === 'tan' ? 1 / f : trig(partner(fn), d.alpha)
    return farBugs(round(sideWith(d.len, f, mult), 2), 0.01, [
      d.values
        ? undefined
        : { tag: 'trig.solve-right.radians', answer: val(round(sideWith(d.len, fRad, mult), 2)) },
      {
        tag: 'trig.solve-right.sin-cos-swapped',
        answer: val(round(sideWith(d.len, swapped, mult), 2)),
      },
      {
        tag: 'trig.solve-right.inverted-equation',
        answer: val(round(sideWith(d.len, f, !mult), 2)),
      },
    ])
  },
  render(d, t) {
    const unit = { text: t.msg(`${K}.unit.${solveUnit}`) }
    if (d.form === 'exact') {
      return {
        ...join(solveSidePrompt(t, d), t.say(`${K}.solve.prompt.exact`)),
        scenes: [solveFigure(t, d, false)],
        input: {
          kind: 'expression',
          variables: [],
          before: `${t.math(E.v(nameOf(d.tri, d.asked)))} =`,
        },
      }
    }
    if (d.form === 'angle') {
      const angle = greekSaid(t, d.tri.angle)
      const text = d.bare
        ? t.say(`${K}.solve.prompt.bare-angle`, {
            g1: namedLen(t, nameOf(d.tri, d.num), d.numLen, solveUnit),
            g2: namedLen(t, nameOf(d.tri, d.den), d.denLen, solveUnit),
            angle,
          })
        : t.say(`${K}.solve.prompt.angle`, { angle })
      return {
        ...join(text, calculatorSaid(t), roundSaid(t, 1)),
        ...(d.bare ? {} : { scenes: [solveFigure(t, d, false)] }),
        input: {
          kind: 'number',
          keypad: 'decimal',
          before: `$${mGreek(t, d.tri.angle).latex} =$`,
          unit: { text: '°' },
        },
      }
    }
    return {
      ...join(
        solveSidePrompt(t, d),
        d.values ? valuesSaid(t, d.alpha) : calculatorSaid(t),
        roundSaid(t, 2),
      ),
      ...(d.bare ? {} : { scenes: [solveFigure(t, d, false)] }),
      input: {
        kind: 'number',
        keypad: 'decimal',
        before: `${t.math(E.v(nameOf(d.tri, d.asked)))} =`,
        unit,
      },
    }
  },
  explain(d, t): Step[] {
    const steps: Step[] = []
    const first = nameStep(t, d.tri)
    steps.push({ ...first, scene: solveFigure(t, d, false) })
    const angleM = mGreek(t, d.tri.angle)
    if (d.form === 'angle') {
      const fn = anglePair(d)
      const q = d.numLen / d.denLen
      const qR = round(q, 4)
      const exact = angleExact(d)
      steps.push(
        t.say(`${K}.solve.step.pick-angle`, {
          s1: roleSaid(t, d.num),
          s2: roleSaid(t, d.den),
          fn: t.say(`${K}.fn-name.${fn}`),
        }),
        t.say(`${K}.solve.step.ratio`, {
          chain: chain(
            t,
            mFn(t, fn, angleM),
            ['=', mFrac(t, mNum(t, d.numLen), mNum(t, d.denLen))],
            ['≈', mNum(t, qR)],
          ),
        }),
        t.say(`${K}.solve.step.inverse`, {
          chain: chain(t, angleM, ['=', mInv(t, fn, mNum(t, qR))], ['≈', mDeg(t, round(exact, 1))]),
        }),
        {
          ...t.say(`${K}.solve.step.check-angle`, {
            res: chain(t, angleM, ['≈', mDeg(t, round(exact, 1))]),
          }),
          scene: solveFigure(t, d, true),
        },
      )
      return steps
    }
    const fn = fnFor(d.given, d.asked)
    const mult = isMult(d.given, d.asked)
    const x = mVar(t, nameOf(d.tri, d.asked))
    const g = mNum(t, d.len)
    const angleVal = mDeg(t, d.alpha)
    const fM = mFn(t, fn, angleVal)
    steps.push(
      t.say(`${K}.solve.step.pick`, {
        s1: roleSaid(t, d.given),
        s2: roleSaid(t, d.asked),
        fn: t.say(`${K}.fn-name.${fn}`),
      }),
      t.say(`${K}.solve.step.equation`, {
        chain: chain(t, fM, ['=', mult ? mFrac(t, x, g) : mFrac(t, g, x)]),
      }),
    )
    if (d.form === 'exact') {
      const result = solveAnswer(d) as Exact
      const f = EXACT[fn][d.alpha]
      steps.splice(1, 0, {
        ...t.say(d.alpha === 45 ? `${K}.ratios.step.exact-square` : `${K}.ratios.step.exact-half`),
        scene: specialTriangle(d.alpha),
      })
      steps.push(
        t.say(`${K}.solve.step.solve`, {
          chain: chain(
            t,
            x,
            ['=', mult ? mMul(t, g, fM) : mFrac(t, g, fM)],
            ['=', mult ? mMul(t, g, mExpr(t, exactExpr(f))) : mFrac(t, g, mExpr(t, exactExpr(f)))],
            ['=', mExpr(t, exactExpr(result))],
          ),
        }),
      )
      return steps
    }
    const result = solveAnswer(d) as number
    steps.push(
      t.say(`${K}.solve.step.solve`, {
        chain: chain(t, x, ['=', mult ? mMul(t, g, fM) : mFrac(t, g, fM)], ['≈', mNum(t, result)]),
      }),
    )
    const sides = solveSides(d.alpha, d.given, d.len)
    steps.push({
      ...t.say(`${K}.solve.step.check-side`, {
        res: namedLen(t, nameOf(d.tri, d.asked), result, solveUnit),
        hyp: lenSaid(t, round(sides.hyp, 2), solveUnit),
      }),
      scene: solveFigure(t, d, true),
    })
    return steps
  },
  hints(d, t) {
    if (d.form === 'angle') return [t.say(`${K}.solve.hint.pick`), t.say(`${K}.solve.hint.inverse`)]
    const fn = fnFor(d.given, d.asked)
    return [
      t.say(`${K}.solve.hint.pick`),
      t.say(`${K}.solve.hint.equation`, {
        def: definitionM(t, d.tri, fn),
      }),
    ]
  },
  feedback(tag, d, t) {
    const suffix = tag.slice('trig.solve-right.'.length)
    if (suffix === 'sin-cos-swapped') {
      if (d.form === 'angle') return undefined
      return t.say(`${K}.solve.feedback.sin-cos-swapped`, {
        angle: greekSaid(t, d.tri.angle),
        s1: roleSaid(t, d.given),
        s2: roleSaid(t, d.asked),
      })
    }
    return t.say(`${K}.solve.feedback.${suffix}`)
  },
})
