/**
 * trig.unit-circle.basic: the sign of sin, cos or tan by quadrant (choice); the coordinates of P on
 * the unit circle (choice of four points); exact values at multiples of 30° and 45° (term); the
 * reference angle ("sin 140° = sin x"); both angles 0°–360° to an exact value (two boxes); the
 * second angle to a decimal value with the calculator.
 */
import type { AnswerValue } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  type BugDef,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import {
  asSaid,
  chain,
  degSaid,
  inverse,
  mDeg,
  mExpr,
  mFn,
  mGreek,
  mInv,
  mNum,
  mOp,
  Q,
  round,
  val,
  type Fn,
  type M,
} from '../geo-trig-right/trig.ts'
import { ANGLE_TOLERANCE, calculator, dec, farBugs, join, names, numBug, round1 } from './common.ts'
import {
  absExact,
  exactAnswer,
  exactExpr,
  exactNumber,
  exactValue,
  KG,
  negExact,
  quadrant,
  refAngle,
  unitCircleScene,
  type Exact,
} from './geo.ts'

const K = `${KG}.uc`
type UcFn = 'sin' | 'cos'

export type UnitCircleData =
  | { readonly form: 'sign'; readonly fn: Fn; readonly phi: number }
  | { readonly form: 'point'; readonly phi: number }
  | { readonly form: 'exact'; readonly fn: Fn; readonly phi: number }
  | { readonly form: 'reference'; readonly fn: UcFn; readonly phi: number }
  | { readonly form: 'both'; readonly fn: UcFn; readonly ref: 30 | 45 | 60; readonly neg: boolean }
  | { readonly form: 'calc'; readonly fn: UcFn; readonly v: number }

type UcForm = UnitCircleData['form']

interface UcLevel extends LevelDef {
  readonly form: UcForm
}

const LEVELS: readonly UcLevel[] = [
  {
    b: -1.2,
    form: 'sign',
    names: names(
      'Vorzeichen nach Quadrant',
      'Signe selon le quadrant',
      'Segno secondo il quadrante',
      'Signs by quadrant',
      'Segn tenor quadrant',
    ),
  },
  {
    b: -0.6,
    form: 'point',
    names: names(
      'Koordinaten von P',
      'Les coordonnées de P',
      'Le coordinate di P',
      'The coordinates of P',
      'Las coordinatas da P',
    ),
  },
  {
    b: 0,
    form: 'exact',
    names: names(
      'Exakte Werte bis 360°',
      'Valeurs exactes jusqu’à 360°',
      'Valori esatti fino a 360°',
      'Exact values up to 360°',
      'Valurs exactas fin 360°',
    ),
  },
  {
    b: 0.5,
    form: 'reference',
    names: names(
      'Der Bezugswinkel',
      'L’angle de référence',
      'L’angolo di riferimento',
      'The reference angle',
      'L’angul da referenza',
    ),
  },
  {
    b: 1,
    form: 'both',
    names: names(
      'Beide Winkel zu einem Wert',
      'Les deux angles pour une valeur',
      'Entrambi gli angoli per un valore',
      'Both angles to a value',
      'Omadus anguls per ina valur',
    ),
  },
  {
    b: 1.3,
    form: 'calc',
    names: names(
      'Der zweite Winkel mit dem Rechner',
      'Le deuxième angle avec la calculatrice',
      'Il secondo angolo con la calcolatrice',
      'The second angle with a calculator',
      'Il segund angul cun la maschina da quintar',
    ),
  },
]

const POINT_ANGLES = [30, 60, 120, 135, 150, 210, 240, 300, 315, 330] as const
const EXACT_ANGLES = [120, 135, 150, 210, 225, 240, 300, 315, 330] as const

const signIndex = (x: number) => (Math.abs(x) < 1e-9 ? 2 : x > 0 ? 0 : 1)
const fnValue = (fn: Fn, phi: number) =>
  fn === 'sin'
    ? Math.sin((phi * Math.PI) / 180)
    : fn === 'cos'
      ? Math.cos((phi * Math.PI) / 180)
      : Math.tan((phi * Math.PI) / 180)

// Points on the circle -----------------------------------------------------------------------

type Pair = readonly [Exact, Exact]
interface PointOption {
  readonly pair: Pair
  readonly tag?: string
}

/** Up to four different points: correct, swapped, without signs, with one sign changed. */
function pointCandidates(phi: number): PointOption[] {
  const c = exactValue('cos', phi)!
  const s = exactValue('sin', phi)!
  const raw: PointOption[] = [
    { pair: [c, s] },
    { pair: [s, c], tag: 'trig.unit-circle.sin-cos-swapped' },
    { pair: [absExact(c), absExact(s)], tag: 'trig.unit-circle.sign-lost' },
    { pair: [negExact(c), s] },
    { pair: [c, negExact(s)] },
    { pair: [negExact(c), negExact(s)] },
  ]
  const out: PointOption[] = []
  for (const o of raw) {
    const key = (p: Pair) => `${exactNumber(p[0]).toFixed(6)}|${exactNumber(p[1]).toFixed(6)}`
    if (!out.some((x) => key(x.pair) === key(o.pair))) out.push(o)
    if (out.length === 4) break
  }
  return out
}
const rotation = (phi: number) => Math.round(phi / 30) % 4
/** Option i shows candidate (i + rot) mod 4. */
const optionIndex = (phi: number, candidate: number) => (candidate - rotation(phi) + 4) % 4

function pairLatex(t: Toolkit, p: Pair) {
  return `P\\left(${t.latex(exactExpr(p[0]))} \\mid ${t.latex(exactExpr(p[1]))}\\right)`
}
/** The point as shown and read aloud. */
function pairSaid(t: Toolkit, p: Pair): Said {
  return {
    text: `$${pairLatex(t, p)}$`,
    spoken: t.say(`${K}.point-spoken`, { x: t.speak(exactExpr(p[0])), y: t.speak(exactExpr(p[1])) })
      .spoken,
  }
}

// Words ----------------------------------------------------------------------------------------

const fnAt = (t: Toolkit, fn: Fn, phi: number): M => mFn(t, fn, mDeg(t, phi))
const phiM = (t: Toolkit) => mGreek(t, 'phi')
const exactM = (t: Toolkit, x: Exact): M => mExpr(t, exactExpr(x))
/** −sin x or sin x. */
const signedFn = (t: Toolkit, fn: Fn, arg: M, sign: number): M => {
  const f = mFn(t, fn, arg)
  return sign < 0
    ? { latex: `-${f.latex}`, spoken: `${t.say('geo.trig-right.minus').spoken} ${f.spoken}` }
    : f
}
const quadrantSaid = (t: Toolkit, phi: number) =>
  t.say(`${K}.quadrant`, { q: ['', 'I', 'II', 'III', 'IV'][quadrant(phi)]! })
const signWord = (t: Toolkit, x: number) =>
  t.say(`${K}.sign.${['pos', 'neg', 'zero'][signIndex(x)]}`)

/** The solutions in 0°–360° of fn φ = v for an exact v with reference angle ref. */
function bothSolutions(fn: UcFn, ref: number, neg: boolean): [number, number] {
  if (fn === 'sin') return neg ? [180 + ref, 360 - ref] : [ref, 180 - ref]
  return neg ? [180 - ref, 180 + ref] : [ref, 360 - ref]
}
const sorted = (a: number, b: number): [number, number] => (a <= b ? [a, b] : [b, a])
const compound = (p: readonly [number, number]): AnswerValue => ({
  kind: 'compound',
  values: [p[0], p[1]],
})

/** First angle from the calculator and the larger solution of a calc item. */
function calcAngles(d: { fn: UcFn; v: number }) {
  const first = inverse(d.fn, d.v)
  const larger = d.fn === 'sin' ? 180 - first : 360 - first
  const wrong = d.fn === 'sin' ? 360 - first : 180 - first
  return { first, larger, wrong }
}

function bothValue(d: { fn: UcFn; ref: number; neg: boolean }): Exact {
  const v = exactValue(d.fn, d.ref)!
  return d.neg ? negExact(v) : v
}

export const unitCircleGenerator = defineGenerator({
  id: 'trig.unit-circle.basic',
  skill: 'trig.unit-circle',
  levels: LEVELS,
  generate(level, rng): UnitCircleData {
    switch (level.form) {
      case 'sign': {
        const fn = rng.pick(['sin', 'cos', 'tan'] as const)
        let phi = 10 * rng.int(0, 35)
        if (fn === 'tan' && phi % 180 === 90) phi += 10
        return { form: 'sign', fn, phi }
      }
      case 'point':
        return { form: 'point', phi: rng.pick(POINT_ANGLES) }
      case 'exact':
        return {
          form: 'exact',
          fn: rng.pick(['sin', 'cos', 'cos', 'sin', 'tan'] as const),
          phi: rng.pick(EXACT_ANGLES),
        }
      case 'reference': {
        let phi = 10 * rng.int(10, 34)
        if (phi % 90 === 0) phi += 10
        return { form: 'reference', fn: rng.pick(['sin', 'cos'] as const), phi }
      }
      case 'both':
        return {
          form: 'both',
          fn: rng.pick(['sin', 'cos'] as const),
          ref: rng.pick([30, 45, 60] as const),
          neg: rng.chance(0.5),
        }
      case 'calc': {
        const fn = rng.pick(['sin', 'cos'] as const)
        const v = rng.int(10, 95) / 100
        return { form: 'calc', fn, v: fn === 'cos' && rng.chance(0.5) ? -v : v }
      }
    }
  },
  check(d, level) {
    const out: string[] = []
    if (d.form !== level.form) out.push('item form not in the level')
    switch (d.form) {
      case 'sign':
        if (d.phi % 10 !== 0 || d.phi < 0 || d.phi > 350) out.push('φ a multiple of 10° in 0°–350°')
        if (d.fn === 'tan' && d.phi % 180 === 90) out.push('tan is undefined at 90° and 270°')
        break
      case 'point':
        if (!(POINT_ANGLES as readonly number[]).includes(d.phi)) out.push('φ from the point list')
        if (pointCandidates(d.phi).length !== 4) out.push('four different points')
        break
      case 'exact':
        if (!(EXACT_ANGLES as readonly number[]).includes(d.phi)) out.push('φ in quadrants II–IV')
        break
      case 'reference':
        if (d.phi % 10 !== 0 || d.phi <= 90 || d.phi >= 360 || d.phi % 90 === 0)
          out.push('φ a multiple of 10° in quadrants II–IV')
        break
      case 'both':
        break
      case 'calc':
        if (Math.abs(d.v) < 0.1 || Math.abs(d.v) > 0.95) out.push('value 0.10–0.95')
        if (d.fn === 'sin' && d.v < 0) out.push('positive sine')
        break
    }
    return out
  },
  answer(d) {
    switch (d.form) {
      case 'sign':
        return { kind: 'choice', count: 3, correct: signIndex(fnValue(d.fn, d.phi)) }
      case 'point':
        return {
          kind: 'choice',
          count: pointCandidates(d.phi).length,
          correct: optionIndex(d.phi, 0),
        }
      case 'exact':
        return { kind: 'expression', value: exactExpr(exactValue(d.fn, d.phi)!) }
      case 'reference':
        return { kind: 'number', value: Q(refAngle(d.phi)) }
      case 'both': {
        const [p, q] = bothSolutions(d.fn, d.ref, d.neg)
        return {
          kind: 'compound',
          parts: [
            { value: p, unit: '°' },
            { value: q, unit: '°' },
          ],
        }
      }
      case 'calc':
        return {
          kind: 'number',
          value: dec(calcAngles(d).larger, 1),
          places: 1,
          tolerance: ANGLE_TOLERANCE,
        }
    }
  },
  bugs(d) {
    switch (d.form) {
      case 'sign': {
        const correct = signIndex(fnValue(d.fn, d.phi))
        const choice = (tag: string, index: number): BugDef => ({
          tag,
          answer: { kind: 'choice', index },
        })
        return distinctBugs({ kind: 'choice', index: correct }, [
          correct === 1 ? choice('trig.unit-circle.sign-lost', 0) : undefined,
          d.fn === 'tan' || signIndex(fnValue(d.fn === 'sin' ? 'cos' : 'sin', d.phi)) === 2
            ? undefined
            : choice(
                'trig.unit-circle.sin-cos-swapped',
                signIndex(fnValue(d.fn === 'sin' ? 'cos' : 'sin', d.phi)),
              ),
        ])
      }
      case 'point': {
        const cands = pointCandidates(d.phi)
        return cands.flatMap((c, i): BugDef[] =>
          c.tag ? [{ tag: c.tag, answer: { kind: 'choice', index: optionIndex(d.phi, i) } }] : [],
        )
      }
      case 'exact': {
        const v = exactValue(d.fn, d.phi)!
        const other = d.fn === 'tan' ? undefined : exactValue(d.fn === 'sin' ? 'cos' : 'sin', d.phi)
        return distinctBugs(exactAnswer(v), [
          v.sign < 0
            ? { tag: 'trig.unit-circle.sign-lost', answer: exactAnswer(absExact(v)) }
            : undefined,
          other
            ? { tag: 'trig.unit-circle.sin-cos-swapped', answer: exactAnswer(other) }
            : undefined,
        ])
      }
      case 'reference':
        return distinctBugs(val(refAngle(d.phi)), [
          quadrant(d.phi) === 2
            ? { tag: 'trig.unit-circle.minus-90', answer: val(d.phi - 90) }
            : undefined,
        ])
      case 'both': {
        const [p] = bothSolutions(d.fn, d.ref, d.neg)
        const wrong = sorted(p, d.fn === 'sin' ? 360 - p : 180 - p)
        return distinctBugs(compound(bothSolutions(d.fn, d.ref, d.neg)), [
          { tag: 'trig.unit-circle.wrong-mirror', answer: compound(wrong) },
          d.neg
            ? {
                tag: 'trig.unit-circle.sign-lost',
                answer: compound(bothSolutions(d.fn, d.ref, false)),
              }
            : undefined,
        ])
      }
      case 'calc': {
        const a = calcAngles(d)
        return farBugs(round(a.larger, 1), 0.1, [
          numBug('trig.unit-circle.wrong-mirror', a.wrong, 1),
        ])
      }
    }
  },
  render(d, t) {
    switch (d.form) {
      case 'sign':
        return {
          ...t.say(`${K}.prompt.sign`, { fn: asSaid(fnAt(t, d.fn, d.phi)) }),
          input: {
            kind: 'choice',
            options: [t.msg(`${K}.sign.pos`), t.msg(`${K}.sign.neg`), t.msg(`${K}.sign.zero`)],
          },
        }
      case 'point': {
        const cands = pointCandidates(d.phi)
        const rot = rotation(d.phi)
        return {
          ...t.say(`${K}.prompt.point`, { phi: degSaid(t, d.phi) }),
          scenes: [unitCircleScene([{ phi: d.phi, label: 'P' }], { arc: `${d.phi}°` })],
          input: {
            kind: 'choice',
            options: cands.map(
              (_, i) => `$${pairLatex(t, cands[(i + rot) % cands.length]!.pair)}$`,
            ),
          },
        }
      }
      case 'exact':
        return {
          ...t.say(`${K}.prompt.exact`, { fn: asSaid(fnAt(t, d.fn, d.phi)) }),
          input: { kind: 'expression', variables: [], before: `$${fnAt(t, d.fn, d.phi).latex} =$` },
        }
      case 'reference': {
        const sign = Math.sign(fnValue(d.fn, d.phi))
        const eq = chain(t, fnAt(t, d.fn, d.phi), [
          '=',
          signedFn(t, d.fn, { latex: 'x', spoken: 'x' }, sign),
        ])
        return {
          ...t.say(`${K}.prompt.reference`, { eq }),
          input: { kind: 'number', keypad: 'digits', before: '$x =$', unit: { text: '°' } },
        }
      }
      case 'both': {
        const eq = chain(t, mFn(t, d.fn, phiM(t)), ['=', exactM(t, bothValue(d))])
        return {
          ...t.say(`${K}.prompt.both`, { eq }),
          input: { kind: 'compound', units: [t.msg(`${K}.and-unit`), '°'] },
        }
      }
      case 'calc': {
        const eq = chain(t, mFn(t, d.fn, phiM(t)), ['=', mNum(t, d.v)])
        return {
          ...join(t.say(`${K}.prompt.calc`, { eq }), calculator(t), round1(t)),
          input: {
            kind: 'number',
            keypad: 'decimal',
            before: `$${phiM(t).latex} =$`,
            unit: { text: '°' },
          },
        }
      }
    }
  },
  explain(d, t): Step[] {
    switch (d.form) {
      case 'sign': {
        const v = fnValue(d.fn, d.phi)
        const where =
          quadrant(d.phi) === 0
            ? t.say(`${K}.step.on-axis`, { phi: degSaid(t, d.phi) })
            : t.say(`${K}.step.where`, { phi: degSaid(t, d.phi), q: quadrantSaid(t, d.phi) })
        return [
          {
            ...where,
            scene: unitCircleScene([{ phi: d.phi, label: 'P' }], { arc: `${d.phi}°`, drops: true }),
          },
          t.say(`${K}.step.meaning.${d.fn}`),
          t.say(`${K}.step.sign-result`, {
            fn: asSaid(fnAt(t, d.fn, d.phi)),
            sign: signWord(t, v),
          }),
        ]
      }
      case 'point': {
        const c = exactValue('cos', d.phi)!
        const s = exactValue('sin', d.phi)!
        const ref = refAngle(d.phi)
        return [
          {
            ...t.say(`${K}.step.coordinates`),
            scene: unitCircleScene([{ phi: d.phi, label: 'P' }], { arc: `${d.phi}°`, drops: true }),
          },
          ...refSteps(t, d.phi),
          t.say(`${K}.step.ref-values`, {
            cos: chain(t, fnAt(t, 'cos', ref), ['=', exactM(t, absExact(c))]),
            sin: chain(t, fnAt(t, 'sin', ref), ['=', exactM(t, absExact(s))]),
          }),
          t.say(`${K}.step.signs`, {
            q: quadrantSaid(t, d.phi),
            x: signWord(t, exactNumber(c)),
            y: signWord(t, exactNumber(s)),
          }),
          t.say(`${K}.step.point-result`, { p: pairSaid(t, [c, s]) }),
        ]
      }
      case 'exact': {
        const v = exactValue(d.fn, d.phi)!
        const ref = refAngle(d.phi)
        return [
          {
            ...t.say(`${K}.step.where`, { phi: degSaid(t, d.phi), q: quadrantSaid(t, d.phi) }),
            scene: unitCircleScene([{ phi: d.phi, label: 'P' }], { arc: `${d.phi}°`, drops: true }),
          },
          ...refSteps(t, d.phi),
          t.say(`${K}.step.exact-ref`, {
            eq: chain(t, fnAt(t, d.fn, ref), ['=', exactM(t, absExact(v))]),
          }),
          t.say(`${K}.step.exact-result`, {
            q: quadrantSaid(t, d.phi),
            sign: signWord(t, exactNumber(v)),
            eq: chain(t, fnAt(t, d.fn, d.phi), ['=', exactM(t, v)]),
          }),
        ]
      }
      case 'reference': {
        const ref = refAngle(d.phi)
        const sign = Math.sign(fnValue(d.fn, d.phi))
        return [
          {
            ...t.say(`${K}.step.where`, { phi: degSaid(t, d.phi), q: quadrantSaid(t, d.phi) }),
            scene: unitCircleScene(
              [
                { phi: d.phi, label: 'P' },
                { phi: ref, label: 'Q' },
              ],
              { arc: `${d.phi}°` },
            ),
          },
          ...refSteps(t, d.phi),
          t.say(`${K}.step.reference-result`, {
            sign: signWord(t, sign),
            fn: t.say(`geo.trig-right.fn-name.${d.fn}`),
            eq: chain(t, fnAt(t, d.fn, d.phi), ['=', signedFn(t, d.fn, mDeg(t, ref), sign)]),
          }),
        ]
      }
      case 'both': {
        const v = bothValue(d)
        const [p, q] = bothSolutions(d.fn, d.ref, d.neg)
        return [
          t.say(`${K}.step.both-ref`, {
            eq: chain(t, fnAt(t, d.fn, d.ref), ['=', exactM(t, absExact(v))]),
            ref: degSaid(t, d.ref),
          }),
          t.say(`${K}.step.both-where.${d.fn}.${d.neg ? 'neg' : 'pos'}`),
          {
            ...t.say(`${K}.step.both-result`, { p: degSaid(t, p), q: degSaid(t, q) }),
            scene: unitCircleScene([
              { phi: p, label: 'P₁' },
              { phi: q, label: 'P₂' },
            ]),
          },
        ]
      }
      case 'calc': {
        const a = calcAngles(d)
        const first = round(a.first, 1)
        const mirror = d.fn === 'sin' ? 180 : 360
        return [
          t.say(`${K}.step.calc-first`, {
            eq: chain(t, phiM(t), ['=', mInv(t, d.fn, mNum(t, d.v))], ['≈', mDeg(t, first)]),
          }),
          {
            ...t.say(`${K}.step.calc-mirror.${d.fn}`, {
              eq: chain(t, mOp(t, mDeg(t, mirror), '-', mDeg(t, first)), [
                '≈',
                mDeg(t, round(a.larger, 1)),
              ]),
            }),
            scene: unitCircleScene([
              { phi: round(a.first, 1), label: 'P₁' },
              { phi: round(a.larger, 1), label: 'P₂' },
            ]),
          },
          t.say(`${K}.step.calc-result`, { phi: degSaid(t, round(a.larger, 1)) }),
        ]
      }
    }
  },
  hints(d, t) {
    switch (d.form) {
      case 'sign':
      case 'point':
        return [t.say(`${K}.hint.where`), t.say(`${K}.hint.coordinates`)]
      case 'exact':
        return [t.say(`${K}.hint.where`), t.say(`${K}.hint.reference`)]
      case 'reference':
        return [t.say(`${K}.hint.reference`), t.say(`${K}.hint.sign`)]
      case 'both':
      case 'calc':
        return [t.say(`${K}.hint.both`), t.say(`${K}.hint.mirror.${d.fn}`)]
    }
  },
  feedback(tag, d, t) {
    const suffix = tag.slice('trig.unit-circle.'.length)
    if (suffix === 'wrong-mirror' && (d.form === 'both' || d.form === 'calc'))
      return t.say(`${K}.feedback.wrong-mirror.${d.fn}`)
    return t.say(`${K}.feedback.${suffix}`)
  },
})

/** How to get the reference angle of φ: mirror in the y-axis, half turn, mirror in the x-axis. */
function refSteps(t: Toolkit, phi: number): Said[] {
  const q = quadrant(phi)
  if (q === 1 || q === 0) return []
  const ref = refAngle(phi)
  const calc =
    q === 2
      ? mOp(t, mDeg(t, 180), '-', mDeg(t, phi))
      : q === 3
        ? mOp(t, mDeg(t, phi), '-', mDeg(t, 180))
        : mOp(t, mDeg(t, 360), '-', mDeg(t, phi))
  return [t.say(`${K}.step.ref.q${q}`, { eq: chain(t, calc, ['=', mDeg(t, ref)]) })]
}
