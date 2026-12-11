/**
 * Generators of geo.circle (theory.md). Every item says "π = 3.14"; lengths are whole numbers, so
 * every answer is exact with at most three decimals.
 *
 * - geo.circle.circumference.basic: circumference from the diameter, from the radius, an estimate
 *   (choice), the diameter from the circumference, then (extended) the perimeter of a semicircle
 *   and the distance a wheel rolls.
 * - geo.circle.area.basic: area from the radius, from the diameter, an estimate between the two
 *   squares (choice), half and quarter circles, then (extended) ring, a rectangle with a semicircle
 *   on top, and the radius from the area.
 */
import { E, rat, type Rational, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  localized,
  type BugDef,
  type FigureScene,
  type LevelDef,
  type Said,
  type Toolkit,
  distinctBugs,
  NBSP,
  numberValue,
} from '@openmathesis/pack-sdk'
import {
  archFigure,
  circleFigure,
  quarterFigure,
  ringFigure,
  semicircleFigure,
  squaresFigure,
} from './figures.ts'

/** π as the school uses it: 3.14. */
export const PI: Rational = rat(314, 100)
/** 3.14 · n / k, exactly. */
const pi = (n: number, k = 1): Rational => rat(314 * n, 100 * k)
const piE = () => E.num(PI)

export type LengthUnit = 'cm' | 'm'

/** "9 cm", spoken "9 Zentimeter"; `square` gives cm², m². */
export function qty(t: Toolkit, value: number | Rational, unit: LengthUnit, square = false): Said {
  const u = t.unit(square ? `${unit}2` : unit)
  return { text: `${t.num(value)}${NBSP}${u.text}`, spoken: `${t.speak(value)} ${u.spoken}` }
}

/** The unit beside the answer box. */
const unitInput = (t: Toolkit, unit: LengthUnit, square = false) => ({
  kind: 'number' as const,
  unit: { text: t.unit(square ? `${unit}2` : unit).text },
})

/** A label in a figure: "d = 9 cm". */
const label = (t: Toolkit, letter: 'r' | 'd', value: number, unit: LengthUnit) =>
  `${letter} = ${t.num(value)} ${t.unit(unit).text}`

const range = (from: number, to: number, step = 1) =>
  Array.from({ length: Math.floor((to - from) / step) + 1 }, (_, i) => from + i * step)

/** Radii of theory.md section 7, without 1 and 2. */
const RADII = [...range(3, 12), 15, 20, 25, 50]

/** Rotates the list by `k` places, so the right option is not always in the same place. */
function rotate<T>(list: readonly T[], k: number): T[] {
  const s = ((k % list.length) + list.length) % list.length
  return [...list.slice(s), ...list.slice(0, s)]
}

// Circumference -------------------------------------------------------------------------

export type CircumferenceForm = 'from-d' | 'from-r' | 'estimate' | 'to-d' | 'semicircle' | 'rolling'
export type CircumferenceContext =
  'circle' | 'plate' | 'table' | 'bed' | 'pond' | 'wheel' | 'trunk' | 'bike'

export interface CircumferenceData {
  readonly form: CircumferenceForm
  readonly context: CircumferenceContext
  /** The diameter, a whole number in `unit` (from-r: twice the given radius). */
  readonly d: number
  readonly unit: LengthUnit
  /** rolling: the number of turns of the wheel. */
  readonly turns?: number
}

interface CircumferenceLevel extends LevelDef {
  readonly forms: readonly CircumferenceForm[]
}

/** The given length (d, or r for from-r) and unit per form and context. */
const C_GIVEN: Readonly<
  Record<
    CircumferenceForm,
    Partial<
      Record<
        CircumferenceContext,
        { readonly values: readonly number[]; readonly unit: LengthUnit }
      >
    >
  >
> = {
  'from-d': {
    circle: { values: range(3, 30).filter((d) => d !== 4), unit: 'cm' },
    plate: { values: range(16, 30), unit: 'cm' },
    table: { values: range(80, 150, 10), unit: 'cm' },
    bed: { values: [3, 5, 6, 7, 8], unit: 'm' },
  },
  'from-r': {
    circle: { values: RADII, unit: 'cm' },
    table: { values: range(40, 70, 5), unit: 'cm' },
    bed: { values: [3, 4, 5], unit: 'm' },
    pond: { values: [3, 4, 5, 6, 7, 8], unit: 'm' },
  },
  estimate: { circle: { values: [10, 12, 14, 16, 18, 20, 24, 30, 40, 50], unit: 'cm' } },
  'to-d': {
    circle: { values: range(2, 30).filter((d) => d !== 4), unit: 'cm' },
    wheel: { values: range(40, 70, 5), unit: 'cm' },
    trunk: { values: range(20, 80, 5), unit: 'cm' },
  },
  semicircle: { circle: { values: range(6, 30, 2), unit: 'cm' } },
  rolling: { bike: { values: [50, 55, 60, 62, 65, 70], unit: 'cm' } },
}

const TURNS = [10, 20, 50, 100]

const CIRCUMFERENCE_LEVELS: readonly CircumferenceLevel[] = [
  {
    b: -1.2,
    forms: ['from-d'],
    names: localized(
      'Umfang aus dem Durchmesser',
      'Périmètre à partir du diamètre',
      'Circonferenza dal diametro',
      'Circumference from the diameter',
      'Circumferenza dal diameter',
    ),
  },
  {
    b: -0.5,
    forms: ['from-r'],
    names: localized(
      'Umfang aus dem Radius',
      'Périmètre à partir du rayon',
      'Circonferenza dal raggio',
      'Circumference from the radius',
      'Circumferenza dal radius',
    ),
  },
  {
    b: 0.1,
    forms: ['from-d', 'from-r', 'estimate'],
    names: localized(
      'Radius oder Durchmesser, schätzen',
      'Rayon ou diamètre, estimer',
      'Raggio o diametro, stimare',
      'Radius or diameter, estimating',
      'Radius u diameter, stimar',
    ),
  },
  {
    b: 0.7,
    forms: ['to-d'],
    names: localized(
      'Durchmesser aus dem Umfang',
      'Diamètre à partir du périmètre',
      'Diametro dalla circonferenza',
      'Diameter from the circumference',
      'Diameter da la circumferenza',
    ),
  },
  {
    b: 1.3,
    extended: true,
    forms: ['semicircle', 'rolling'],
    names: localized(
      'Halbkreis, Rad',
      'Demi-cercle, roue',
      'Semicerchio, ruota',
      'Semicircle, wheel',
      'Mez rudi, roda',
    ),
  },
]

/** The circumference 3.14 · d. */
const circumference = (d: CircumferenceData) => pi(d.d)

/** Estimate options, ascending then rotated: π·r ≈ 1.5d, 3d, 2π·d ≈ 6d, π·r² ≈ 3(d/2)². */
export function estimateOptions(d: number): { values: number[]; correct: number } {
  const values = rotate([1.5 * d, 3 * d, 6 * d, 3 * (d / 2) ** 2], d / 2)
  return { values, correct: values.indexOf(3 * d) }
}

function circumferenceAnswer(d: CircumferenceData): Rational {
  switch (d.form) {
    case 'to-d':
      return rat(d.d)
    case 'semicircle':
      return rat(157 * d.d + 100 * d.d, 100)
    case 'rolling':
      return rat(314 * d.d * (d.turns ?? 1), 10000)
    default:
      return circumference(d)
  }
}

const cBug = (tag: string, value: Rational): BugDef => ({
  tag: `geo.circle.circumference.${tag}`,
  answer: numberValue(value),
})

export const geoCircleCircumferenceGenerator = defineGenerator<
  CircumferenceData,
  CircumferenceLevel
>({
  id: 'geo.circle.circumference.basic',
  skill: 'geo.circle.circumference',
  levels: CIRCUMFERENCE_LEVELS,
  generate(level, rng: Rng): CircumferenceData {
    const form = rng.pick(level.forms)
    const contexts = Object.keys(C_GIVEN[form]) as CircumferenceContext[]
    // The bare circle with its picture half of the time.
    const context = contexts.includes('circle') && rng.chance(0.5) ? 'circle' : rng.pick(contexts)
    const given = C_GIVEN[form][context]!
    const value = rng.pick(given.values)
    const d = form === 'from-r' ? 2 * value : value
    return form === 'rolling'
      ? { form, context, d, unit: given.unit, turns: rng.pick(TURNS) }
      : { form, context, d, unit: given.unit }
  },
  check(data, level) {
    const problems: string[] = []
    if (!level.forms.includes(data.form)) problems.push('form not in the level')
    const given = C_GIVEN[data.form][data.context]
    const value = data.form === 'from-r' ? data.d / 2 : data.d
    if (!given) problems.push('context does not fit the form')
    else {
      if (!given.values.includes(value)) problems.push('length out of range')
      if (given.unit !== data.unit) problems.push('wrong unit')
    }
    if (data.d === 4) problems.push('r = 2 never appears')
    if ((data.form === 'rolling') !== (data.turns !== undefined)) problems.push('turns for rolling')
    return problems
  },
  answer(d) {
    if (d.form === 'estimate') {
      return { kind: 'choice', count: 4, correct: estimateOptions(d.d).correct }
    }
    return { kind: 'number', value: circumferenceAnswer(d) }
  },
  bugs(d) {
    const r = d.d / 2
    switch (d.form) {
      case 'from-d':
        return distinctBugs(numberValue(circumference(d)), [
          cBug('diameter-doubled', pi(2 * d.d)),
          d.d % 2 === 0 ? cBug('area-formula', pi(r * r)) : undefined,
        ])
      case 'from-r':
        return distinctBugs(numberValue(circumference(d)), [
          cBug('radius-as-diameter', pi(r)),
          cBug('area-formula', pi(r * r)),
        ])
      case 'estimate': {
        const { values } = estimateOptions(d.d)
        const pick = (tag: string, v: number): BugDef => ({
          tag: `geo.circle.circumference.${tag}`,
          answer: { kind: 'choice', index: values.indexOf(v) },
        })
        return [
          pick('radius-as-diameter', 1.5 * d.d),
          pick('diameter-doubled', 6 * d.d),
          pick('area-formula', 3 * r * r),
        ]
      }
      case 'to-d':
        return distinctBugs(numberValue(d.d), [cBug('inverse-times', rat(314 * 314 * d.d, 10000))])
      case 'semicircle':
        return distinctBugs(numberValue(circumferenceAnswer(d)), [cBug('arc-only', pi(d.d, 2))])
      case 'rolling':
        return distinctBugs(numberValue(circumferenceAnswer(d)), [
          cBug('diameter-doubled', rat(2 * 314 * d.d * (d.turns ?? 1), 10000)),
        ])
    }
  },
  render(d, t) {
    const K = 'geo.circle.circumference.prompt'
    const r = d.d / 2
    const args = {
      ctx: d.context,
      d: qty(t, d.d, d.unit),
      r: qty(t, r, d.unit),
      pi: PI,
    }
    switch (d.form) {
      case 'from-d':
        return {
          ...t.say(`${K}.from-d`, args),
          scenes: [circleFigure('diameter', label(t, 'd', d.d, d.unit))],
          input: unitInput(t, d.unit),
        }
      case 'from-r':
        return {
          ...t.say(`${K}.from-r`, args),
          scenes: [circleFigure('radius', label(t, 'r', r, d.unit))],
          input: unitInput(t, d.unit),
        }
      case 'estimate': {
        const options = estimateOptions(d.d).values.map((v) =>
          t.msg('geo.circle.about', { v: qty(t, v, d.unit) }),
        )
        return {
          ...t.say(`${K}.estimate`, args),
          scenes: [circleFigure('diameter', label(t, 'd', d.d, d.unit))],
          input: { kind: 'choice', options },
        }
      }
      case 'to-d':
        return {
          ...t.say(`${K}.to-d`, { ...args, c: qty(t, circumference(d), d.unit) }),
          scenes: [circleFigure('diameter', '?')],
          input: unitInput(t, d.unit),
        }
      case 'semicircle':
        return {
          ...t.say(`${K}.semicircle`, args),
          scenes: [semicircleFigure(label(t, 'd', d.d, d.unit))],
          input: unitInput(t, d.unit),
        }
      case 'rolling':
        return {
          ...t.say(`${K}.rolling`, { ...args, turns: d.turns ?? 1 }),
          input: unitInput(t, 'm'),
        }
    }
  },
  explain(d, t) {
    const S = 'geo.circle.circumference.step'
    const r = d.d / 2
    const C = circumference(d)
    const times = E.eq(E.mul(piE(), E.num(d.d)), E.num(C))
    const result = (value: Rational, unit: LengthUnit = d.unit) =>
      t.say(`${S}.result`, { c: qty(t, value, unit) })
    switch (d.form) {
      case 'from-d':
        return [
          t.say(`${S}.diameter`, { d: qty(t, d.d, d.unit) }),
          t.say(`${S}.times`, { eq: times }),
          result(C),
        ]
      case 'from-r':
        return [
          t.say(`${S}.radius`, { eq: E.eq(E.mul(E.num(2), E.num(r)), E.num(d.d)), unit: d.unit }),
          t.say(`${S}.times`, { eq: times }),
          result(C),
        ]
      case 'estimate':
        return [
          t.say(`${S}.estimate`, { eq: E.eq(E.mul(E.num(3), E.num(d.d)), E.num(3 * d.d)) }),
          t.say(`${S}.exact`, { eq: times }),
          t.say(`${S}.estimate-result`, { c: qty(t, 3 * d.d, d.unit) }),
        ]
      case 'to-d':
        return [
          t.say(`${S}.backwards`),
          t.say(`${S}.divide`, { eq: E.eq(E.divide(E.num(C), piE()), E.num(d.d)) }),
          t.say(`${S}.check`, { eq: times }),
          t.say(`${S}.result-d`, { d: qty(t, d.d, d.unit) }),
        ]
      case 'semicircle': {
        const half = pi(d.d, 2)
        return [
          t.say(`${S}.arc`, {
            eq: E.eq(E.divide(E.mul(piE(), E.num(d.d)), E.num(2)), E.num(half)),
          }),
          t.say(`${S}.plus-diameter`, {
            eq: E.eq(E.add(E.num(half), E.num(d.d)), E.num(circumferenceAnswer(d))),
          }),
          result(circumferenceAnswer(d)),
        ]
      }
      case 'rolling': {
        const turns = d.turns ?? 1
        const cm = rat(314 * d.d * turns, 100)
        return [
          t.say(`${S}.one-turn`, { eq: times, c: qty(t, C, 'cm') }),
          t.say(`${S}.turns`, { turns, eq: E.eq(E.mul(E.num(turns), E.num(C)), E.num(cm)) }),
          t.say(`${S}.to-metres`, { cm: qty(t, cm, 'cm'), m: qty(t, circumferenceAnswer(d), 'm') }),
        ]
      }
    }
  },
  hints(d, t) {
    const H = 'geo.circle.circumference.hint'
    switch (d.form) {
      case 'from-d':
        return [t.say(`${H}.formula`), t.say(`${H}.times`, { d: qty(t, d.d, d.unit) })]
      case 'from-r':
        return [t.say(`${H}.formula`), t.say(`${H}.radius`, { r: qty(t, d.d / 2, d.unit) })]
      case 'estimate':
        return [t.say(`${H}.estimate`), t.say(`${H}.estimate-three`, { d: qty(t, d.d, d.unit) })]
      case 'to-d':
        return [t.say(`${H}.backwards`), t.say(`${H}.divide`)]
      case 'semicircle':
        return [t.say(`${H}.semicircle`), t.say(`${H}.semicircle-parts`)]
      case 'rolling':
        return [t.say(`${H}.rolling`), t.say(`${H}.metres`)]
    }
  },
  feedback(tag, d, t) {
    const F = 'geo.circle.circumference.feedback'
    switch (tag) {
      case 'geo.circle.circumference.radius-as-diameter':
        return t.say(`${F}.radius-as-diameter`)
      case 'geo.circle.circumference.diameter-doubled':
        return t.say(`${F}.diameter-doubled`)
      case 'geo.circle.circumference.area-formula':
        return t.say(`${F}.area-formula`)
      case 'geo.circle.circumference.inverse-times':
        return t.say(`${F}.inverse-times`, { c: qty(t, circumference(d), d.unit) })
      case 'geo.circle.circumference.arc-only':
        return t.say(`${F}.arc-only`)
      default:
        return undefined
    }
  },
})

// Area ------------------------------------------------------------------------------------

export type AreaForm =
  'from-r' | 'from-d' | 'estimate' | 'half' | 'quarter' | 'ring' | 'arch' | 'r-from-a'
export type AreaContext = 'circle' | 'pizza' | 'bed' | 'pond'

export interface AreaData {
  readonly form: AreaForm
  readonly context: AreaContext
  /** The radius, a whole number in `unit`. */
  readonly r: number
  /** Which length the item gives: the radius or the diameter 2r. */
  readonly given: 'r' | 'd'
  readonly unit: LengthUnit
  /** ring: the inner radius. */
  readonly inner?: number
  /** arch: the height of the rectangle under the semicircle. */
  readonly h?: number
}

interface AreaLevel extends LevelDef {
  /** Forms with weights by repetition. */
  readonly forms: readonly AreaForm[]
}

interface AreaSource {
  readonly given: 'r' | 'd'
  readonly radii: readonly number[]
  readonly unit: LengthUnit
}

/** Where the radius comes from, per form and context. */
const A_GIVEN: Readonly<Record<AreaForm, Partial<Record<AreaContext, readonly AreaSource[]>>>> = {
  'from-r': {
    circle: [{ given: 'r', radii: RADII.filter((r) => r <= 25), unit: 'cm' }],
    bed: [{ given: 'r', radii: [3, 4, 5, 6], unit: 'm' }],
    pond: [{ given: 'r', radii: range(3, 10), unit: 'm' }],
  },
  'from-d': {
    circle: [{ given: 'd', radii: [...range(3, 12), 15, 20, 25], unit: 'cm' }],
    pizza: [{ given: 'd', radii: range(12, 18), unit: 'cm' }],
  },
  estimate: { circle: [{ given: 'r', radii: [5, 6, 7, 8, 10, 12, 15, 20, 25, 30], unit: 'cm' }] },
  half: {
    circle: [
      { given: 'r', radii: range(3, 15), unit: 'cm' },
      { given: 'd', radii: range(3, 15), unit: 'cm' },
    ],
  },
  quarter: { circle: [{ given: 'r', radii: [4, 6, 8, 10, 12, 14, 16, 20], unit: 'cm' }] },
  ring: { circle: [{ given: 'r', radii: range(4, 12), unit: 'cm' }] },
  arch: { circle: [{ given: 'r', radii: range(3, 8), unit: 'cm' }] },
  'r-from-a': { circle: [{ given: 'r', radii: RADII, unit: 'cm' }] },
}

const AREA_LEVELS: readonly AreaLevel[] = [
  {
    b: -1.1,
    forms: ['from-r'],
    names: localized(
      'Fläche aus dem Radius',
      'Aire à partir du rayon',
      'Area dal raggio',
      'Area from the radius',
      'Surfatscha dal radius',
    ),
  },
  {
    b: -0.4,
    forms: ['from-d', 'from-d', 'from-r'],
    names: localized(
      'Fläche aus dem Durchmesser',
      'Aire à partir du diamètre',
      'Area dal diametro',
      'Area from the diameter',
      'Surfatscha dal diameter',
    ),
  },
  {
    b: 0.2,
    forms: ['estimate', 'from-r', 'from-d'],
    names: localized(
      'Schätzen, Sachaufgaben',
      'Estimer, problèmes',
      'Stimare, problemi',
      'Estimating, word problems',
      'Stimar, problems',
    ),
  },
  {
    b: 0.8,
    forms: ['half', 'quarter'],
    names: localized(
      'Halbkreis und Viertelkreis',
      'Demi-disque et quart de disque',
      'Semicerchio e quarto di cerchio',
      'Semicircles and quarter circles',
      'Mez rudi e quart rudi',
    ),
  },
  {
    b: 1.3,
    extended: true,
    forms: ['ring', 'arch', 'r-from-a'],
    names: localized(
      'Kreisring, zusammengesetzte Figuren, Radius aus der Fläche',
      'Couronne, figures composées, rayon à partir de l’aire',
      'Corona circolare, figure composte, raggio dall’area',
      'Rings, compound shapes, radius from the area',
      'Rudi annular, figuras cumponidas, radius da la surfatscha',
    ),
  },
]

/** 3.14 · r² · k / q: the area of the part k/q of a circle. */
const disc = (r: number, k = 1, q = 1) => rat(314 * r * r * k, 100 * q)

export function areaAnswer(d: AreaData): Rational {
  const r = d.r
  switch (d.form) {
    case 'half':
      return disc(r, 1, 2)
    case 'quarter':
      return disc(r, 1, 4)
    case 'ring':
      return rat(314 * (r * r - (d.inner ?? 0) ** 2), 100)
    case 'arch':
      return rat(2 * r * (d.h ?? 0) * 200 + 314 * r * r, 200)
    case 'r-from-a':
      return rat(r)
    default:
      return disc(r)
  }
}

/** Estimate options 2π·r ≈ 6r, πr² ≈ 3r², π·d² ≈ 12r², ascending, rotated. */
export function areaEstimateOptions(r: number): { values: number[]; correct: number } {
  const values = rotate([6 * r, 3 * r * r, 12 * r * r], r)
  return { values, correct: values.indexOf(3 * r * r) }
}

const aBug = (tag: string, value: Rational): BugDef => ({
  tag: `geo.circle.area.${tag}`,
  answer: numberValue(value),
})

const areaUnit = (d: AreaData): LengthUnit => d.unit

export const geoCircleAreaGenerator = defineGenerator<AreaData, AreaLevel>({
  id: 'geo.circle.area.basic',
  skill: 'geo.circle.area',
  levels: AREA_LEVELS,
  generate(level, rng: Rng): AreaData {
    const form = rng.pick(level.forms)
    const contexts = Object.keys(A_GIVEN[form]) as AreaContext[]
    const context = contexts.includes('circle') && rng.chance(0.5) ? 'circle' : rng.pick(contexts)
    const source = rng.pick(A_GIVEN[form][context]!)
    const r = rng.pick(source.radii)
    const base = { form, context, r, given: source.given, unit: source.unit }
    if (form === 'ring') return { ...base, inner: rng.int(2, r - 2) }
    if (form === 'arch') return { ...base, h: rng.int(r - 1, 12) }
    return base
  },
  check(data, level) {
    const problems: string[] = []
    if (!level.forms.includes(data.form)) problems.push('form not in the level')
    const sources = A_GIVEN[data.form][data.context]
    if (!sources) problems.push('context does not fit the form')
    else if (
      !sources.some(
        (s) => s.given === data.given && s.unit === data.unit && s.radii.includes(data.r),
      )
    )
      problems.push('radius out of range')
    if (data.r === 2) problems.push('r = 2 never appears')
    if ((data.form === 'ring') !== (data.inner !== undefined))
      problems.push('inner radius for ring')
    if (data.inner !== undefined && (data.inner < 2 || data.inner > data.r - 2))
      problems.push('inner radius out of range')
    if ((data.form === 'arch') !== (data.h !== undefined)) problems.push('height for arch')
    if (data.h !== undefined && (data.h < data.r - 1 || data.h > 12))
      problems.push('height out of range')
    return problems
  },
  answer(d) {
    if (d.form === 'estimate')
      return { kind: 'choice', count: 3, correct: areaEstimateOptions(d.r).correct }
    return { kind: 'number', value: areaAnswer(d) }
  },
  bugs(d) {
    const r = d.r
    const correct = numberValue(areaAnswer(d))
    const k = d.form === 'half' ? 2 : d.form === 'quarter' ? 4 : 1
    switch (d.form) {
      case 'from-r':
      case 'from-d':
      case 'half':
      case 'quarter':
        return distinctBugs(correct, [
          aBug('two-r', rat(314 * 2 * r, 100 * k)),
          d.given === 'd' ? aBug('diameter', rat(314 * 4 * r * r, 100 * k)) : undefined,
          k > 1 ? aBug('whole-circle', disc(r)) : undefined,
        ])
      case 'estimate': {
        const { values } = areaEstimateOptions(r)
        return [
          {
            tag: 'geo.circle.area.two-r',
            answer: { kind: 'choice', index: values.indexOf(6 * r) },
          },
          {
            tag: 'geo.circle.area.diameter',
            answer: { kind: 'choice', index: values.indexOf(12 * r * r) },
          },
        ]
      }
      case 'ring':
        return distinctBugs(correct, [aBug('ring-difference', disc(r - (d.inner ?? 0)))])
      case 'arch':
        return distinctBugs(correct, [
          aBug('whole-circle', rat(2 * r * (d.h ?? 0) * 100 + 314 * r * r, 100)),
        ])
      case 'r-from-a':
        return distinctBugs(correct, [aBug('no-root', rat(r * r))])
    }
  },
  render(d, t) {
    const K = 'geo.circle.area.prompt'
    const u = areaUnit(d)
    const args = {
      ctx: d.context,
      given: d.given,
      len: qty(t, d.given === 'd' ? 2 * d.r : d.r, u),
      pi: PI,
    }
    const figure: FigureScene =
      d.given === 'd'
        ? circleFigure('diameter', label(t, 'd', 2 * d.r, u))
        : circleFigure('radius', label(t, 'r', d.r, u))
    const lengthLabel = label(t, d.given, d.given === 'd' ? 2 * d.r : d.r, u)
    switch (d.form) {
      case 'from-r':
      case 'from-d':
        return {
          ...t.say(`${K}.circle-${d.given}`, args),
          scenes: [figure],
          input: unitInput(t, u, true),
        }
      case 'estimate':
        return {
          ...t.say(`${K}.estimate`, args),
          scenes: [squaresFigure(label(t, 'r', d.r, u))],
          input: {
            kind: 'choice',
            options: areaEstimateOptions(d.r).values.map((v) =>
              t.msg('geo.circle.about', { v: qty(t, v, u, true) }),
            ),
          },
        }
      case 'half':
        return {
          ...t.say(`${K}.half`, args),
          scenes: [
            d.given === 'd' ? semicircleFigure(lengthLabel) : semicircleFigure(null, lengthLabel),
          ],
          input: unitInput(t, u, true),
        }
      case 'quarter':
        return {
          ...t.say(`${K}.quarter`, args),
          scenes: [quarterFigure(lengthLabel)],
          input: unitInput(t, u, true),
        }
      case 'ring': {
        const inner = d.inner ?? 0
        return {
          ...t.say(`${K}.ring`, { ...args, R: qty(t, d.r, u), r: qty(t, inner, u) }),
          scenes: [
            ringFigure(`R = ${t.num(d.r)} ${t.unit(u).text}`, label(t, 'r', inner, u), inner / d.r),
          ],
          input: unitInput(t, u, true),
        }
      }
      case 'arch':
        return {
          ...t.say(`${K}.arch`, { ...args, w: qty(t, 2 * d.r, u), h: qty(t, d.h ?? 0, u) }),
          scenes: [
            archFigure(
              `${t.num(2 * d.r)} ${t.unit(u).text}`,
              `${t.num(d.h ?? 0)} ${t.unit(u).text}`,
            ),
          ],
          input: unitInput(t, u, true),
        }
      case 'r-from-a':
        return {
          ...t.say(`${K}.r-from-a`, { ...args, a: qty(t, disc(d.r), u, true) }),
          scenes: [circleFigure('radius', '?')],
          input: unitInput(t, u),
        }
    }
  },
  explain(d, t) {
    const S = 'geo.circle.area.step'
    const r = d.r
    const u = areaUnit(d)
    const steps: Said[] = []
    const square = () => t.say(`${S}.square`, { eq: E.eq(E.mul(E.num(r), E.num(r)), E.num(r * r)) })
    const times = () =>
      t.say(`${S}.times`, { eq: E.eq(E.mul(piE(), E.num(r * r)), E.num(disc(r))) })
    const result = (value: Rational) => t.say(`${S}.result`, { a: qty(t, value, u, true) })
    if (d.given === 'd' && d.form !== 'estimate')
      steps.push(
        t.say(`${S}.radius`, { eq: E.eq(E.divide(E.num(2 * r), E.num(2)), E.num(r)), unit: u }),
      )
    switch (d.form) {
      case 'from-r':
      case 'from-d':
        return [...steps, square(), times(), result(disc(r))]
      case 'estimate':
        return [
          t.say(`${S}.estimate`, {
            eq: E.eq(E.mul(E.num(3), E.num(r), E.num(r)), E.num(3 * r * r)),
          }),
          t.say(`${S}.exact`, { eq: E.eq(E.mul(piE(), E.num(r), E.num(r)), E.num(disc(r))) }),
          t.say(`${S}.estimate-result`, { a: qty(t, 3 * r * r, u, true) }),
        ]
      case 'half':
      case 'quarter': {
        const k = d.form === 'half' ? 2 : 4
        return [
          ...steps,
          square(),
          times(),
          t.say(`${S}.part`, {
            part: d.form,
            eq: E.eq(E.divide(E.num(disc(r)), E.num(k)), E.num(disc(r, 1, k))),
          }),
          result(disc(r, 1, k)),
        ]
      }
      case 'ring': {
        const i = d.inner ?? 0
        return [
          t.say(`${S}.ring-outer`, { eq: E.eq(E.mul(piE(), E.num(r), E.num(r)), E.num(disc(r))) }),
          t.say(`${S}.ring-inner`, { eq: E.eq(E.mul(piE(), E.num(i), E.num(i)), E.num(disc(i))) }),
          t.say(`${S}.ring-minus`, {
            eq: E.eq(E.sub(E.num(disc(r)), E.num(disc(i))), E.num(areaAnswer(d))),
          }),
          result(areaAnswer(d)),
        ]
      }
      case 'arch': {
        const h = d.h ?? 0
        return [
          t.say(`${S}.arch-rect`, { eq: E.eq(E.mul(E.num(2 * r), E.num(h)), E.num(2 * r * h)) }),
          t.say(`${S}.arch-half`, {
            r,
            eq: E.eq(E.divide(E.mul(piE(), E.num(r), E.num(r)), E.num(2)), E.num(disc(r, 1, 2))),
          }),
          t.say(`${S}.arch-sum`, {
            eq: E.eq(E.add(E.num(2 * r * h), E.num(disc(r, 1, 2))), E.num(areaAnswer(d))),
          }),
          result(areaAnswer(d)),
        ]
      }
      case 'r-from-a':
        return [
          t.say(`${S}.divide`, { eq: E.eq(E.divide(E.num(disc(r)), piE()), E.num(r * r)) }),
          t.say(`${S}.root`, { sq: r * r, eq: E.eq(E.mul(E.num(r), E.num(r)), E.num(r * r)) }),
          t.say(`${S}.result-r`, { r: qty(t, r, u) }),
        ]
    }
  },
  hints(d, t) {
    const H = 'geo.circle.area.hint'
    const u = areaUnit(d)
    switch (d.form) {
      case 'from-r':
      case 'from-d':
        return [
          t.say(`${H}.formula`),
          d.given === 'd'
            ? t.say(`${H}.radius`, { r: qty(t, d.r, u) })
            : t.say(`${H}.square`, { r: d.r }),
        ]
      case 'estimate':
        return [t.say(`${H}.estimate`), t.say(`${H}.estimate-three`, { r: d.r })]
      case 'half':
      case 'quarter':
        return [
          t.say(`${H}.part`, { part: d.form }),
          d.given === 'd'
            ? t.say(`${H}.radius`, { r: qty(t, d.r, u) })
            : t.say(`${H}.square`, { r: d.r }),
        ]
      case 'ring':
        return [t.say(`${H}.ring`), t.say(`${H}.ring-two`)]
      case 'arch':
        return [t.say(`${H}.arch`), t.say(`${H}.arch-parts`)]
      case 'r-from-a':
        return [t.say(`${H}.backwards`), t.say(`${H}.root`, { sq: d.r * d.r })]
    }
  },
  feedback(tag, d, t) {
    const F = 'geo.circle.area.feedback'
    switch (tag) {
      case 'geo.circle.area.two-r':
        return t.say(`${F}.two-r`, { r: d.r })
      case 'geo.circle.area.diameter':
        return t.say(`${F}.diameter`)
      case 'geo.circle.area.whole-circle':
        return t.say(d.form === 'arch' ? `${F}.whole-circle-arch` : `${F}.whole-circle`)
      case 'geo.circle.area.ring-difference':
        return t.say(`${F}.ring-difference`)
      case 'geo.circle.area.no-root':
        return t.say(`${F}.no-root`, { sq: d.r * d.r })
      default:
        return undefined
    }
  },
})

export const generators = [geoCircleCircumferenceGenerator, geoCircleAreaGenerator]
