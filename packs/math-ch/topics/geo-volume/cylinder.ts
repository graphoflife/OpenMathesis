/**
 * Cylinders with π = 3.14 (theory.md sections 3–6): volume from r, volume from d, the Mantel, the
 * surface, the capacity of a can in litres; extended: the height from V and r. All values are exact
 * (at most three decimals), so the answer is a plain number.
 */
import { E, R, rat, type Rational } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  localized,
  numberValue,
  type LevelDef,
  type Scene,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { eq, label, PI, resultStep, times, unit, unitInput, type Unit } from './helpers.ts'

export type CylinderForm = 'vol-r' | 'vol-d' | 'mantle' | 'surface' | 'litres' | 'height'

export interface CylinderData {
  readonly form: CylinderForm
  /** Radius in cm (never 2: r² = 2r would hide a mistake). */
  readonly r: number
  /** Height in cm. */
  readonly h: number
}

interface CylinderLevel extends LevelDef {
  readonly forms: readonly CylinderForm[]
}

const CYLINDER_LEVELS: readonly CylinderLevel[] = [
  {
    b: -1,
    forms: ['vol-r'],
    names: localized(
      'Volumen aus dem Radius',
      'Volume à partir du rayon',
      'Volume dal raggio',
      'Volume from the radius',
      'Volumen ord il radius',
    ),
  },
  {
    b: -0.4,
    forms: ['vol-d'],
    names: localized(
      'Volumen aus dem Durchmesser',
      'Volume à partir du diamètre',
      'Volume dal diametro',
      'Volume from the diameter',
      'Volumen ord il diameter',
    ),
  },
  {
    b: 0.2,
    forms: ['mantle'],
    names: localized(
      'Mantelfläche',
      'Surface latérale',
      'Superficie laterale',
      'Lateral surface',
      'Surfatscha laterala',
    ),
  },
  {
    b: 0.7,
    forms: ['surface'],
    names: localized(
      'Oberfläche',
      'Aire totale',
      'Superficie totale',
      'Surface area',
      'Surfatscha',
    ),
  },
  {
    b: 1.1,
    forms: ['litres'],
    names: localized(
      'Inhalt in Litern',
      'Contenance en litres',
      'Capacità in litri',
      'Capacity in litres',
      'Cuntegn en liters',
    ),
  },
  {
    b: 1.5,
    forms: ['height'],
    extended: true,
    names: localized(
      'Höhe gesucht',
      'Hauteur à trouver',
      'Altezza da trovare',
      'Finding the height',
      'Tschertgar l’autezza',
    ),
  },
]

const RADII = [1, 3, 4, 5, 6, 10]

/** Cans and pots whose capacity in litres has at most three decimals (314 r² h divisible by 100). */
const LITRE_CANS: readonly (readonly [number, number])[] = [3, 4, 5, 6, 10].flatMap((r) =>
  [10, 12, 15, 20, 25, 30, 40]
    .filter((h) => (314 * r * r * h) % 100 === 0)
    .map((h) => [r, h] as const),
)

/** π · a as an exact rational. */
const pi = (a: number): Rational => R.mul(PI, rat(a))

const baseOf = (d: CylinderData) => pi(d.r * d.r)
const volumeOf = (d: CylinderData) => pi(d.r * d.r * d.h)
const mantleOf = (d: CylinderData) => pi(2 * d.r * d.h)
const surfaceOf = (d: CylinderData) => R.add(R.mul(rat(2), baseOf(d)), mantleOf(d))

function cylinderAnswer(d: CylinderData): Rational {
  switch (d.form) {
    case 'mantle':
      return mantleOf(d)
    case 'surface':
      return surfaceOf(d)
    case 'litres':
      return R.div(volumeOf(d), rat(1000))
    case 'height':
      return rat(d.h)
    default:
      return volumeOf(d)
  }
}

const CYLINDER_UNIT: Record<CylinderForm, Unit> = {
  'vol-r': 'cm3',
  'vol-d': 'cm3',
  mantle: 'cm2',
  surface: 'cm2',
  litres: 'l',
  height: 'cm',
}

function cylinderScene(d: CylinderData, t: Toolkit): Scene {
  return {
    type: 'solid',
    kind: 'cylinder',
    labels: {
      r: d.form === 'vol-d' ? 'r' : label(t, d.r, 'cm'),
      h: d.form === 'height' ? '?' : label(t, d.h, 'cm'),
    },
  }
}

export const cylinderGenerator = defineGenerator({
  id: 'geo.cylinder.basic',
  skill: 'geo.cylinder',
  levels: CYLINDER_LEVELS,
  generate(level, rng): CylinderData {
    const form = rng.pick(level.forms)
    if (form === 'litres') {
      const [r, h] = rng.pick(LITRE_CANS)
      return { form, r, h }
    }
    return { form, r: rng.pick(RADII), h: rng.int(2, 20) }
  },
  check(d, level) {
    const problems: string[] = []
    if (!level.forms.includes(d.form)) problems.push('form not in the level')
    if (d.r === 2) problems.push('r = 2 hides r² = 2r')
    if (d.form === 'litres') {
      if (!LITRE_CANS.some(([r, h]) => r === d.r && h === d.h)) problems.push('can not in the list')
    } else if (!RADII.includes(d.r) || d.h < 2 || d.h > 20) problems.push('r or h out of range')
    if ((R.decimalPlaces(cylinderAnswer(d)) ?? 99) > 3) problems.push('more than three decimals')
    return problems
  },
  answer: (d) => ({ kind: 'number', value: cylinderAnswer(d) }),
  bugs(d) {
    const correct = numberValue(cylinderAnswer(d))
    const rDoubled = pi(2 * d.r * d.h)
    switch (d.form) {
      case 'vol-r':
        return distinctBugs(correct, [
          { tag: 'geo.cylinder.r-doubled', answer: numberValue(rDoubled) },
        ])
      case 'vol-d':
        return distinctBugs(correct, [
          { tag: 'geo.cylinder.diameter-as-radius', answer: numberValue(pi(4 * d.r * d.r * d.h)) },
          { tag: 'geo.cylinder.r-doubled', answer: numberValue(rDoubled) },
        ])
      case 'mantle':
        return distinctBugs(correct, [
          { tag: 'geo.cylinder.mantle-radius', answer: numberValue(pi(d.r * d.h)) },
        ])
      case 'surface':
        return distinctBugs(correct, [
          { tag: 'geo.cylinder.one-base', answer: numberValue(R.add(baseOf(d), mantleOf(d))) },
          {
            tag: 'geo.cylinder.mantle-radius',
            answer: numberValue(R.add(R.mul(rat(2), baseOf(d)), pi(d.r * d.h))),
          },
        ])
      case 'litres':
        return distinctBugs(correct, [
          {
            tag: 'qty.volume.units.factor-ten',
            answer: numberValue(R.div(volumeOf(d), rat(100))),
          },
          { tag: 'qty.volume.units.factor-ten', answer: numberValue(R.div(volumeOf(d), rat(10))) },
          { tag: 'geo.cylinder.r-doubled', answer: numberValue(R.div(rDoubled, rat(1000))) },
        ])
      case 'height':
        return []
    }
  },
  render(d, t) {
    return {
      ...t.say(`geo.cylinder.prompt.${d.form}`, {
        r: d.r,
        d: 2 * d.r,
        h: d.h,
        V: volumeOf(d),
        pi: t.say('geo.cylinder.pi', { pi: PI }),
      }),
      scenes: [cylinderScene(d, t)],
      input: { kind: 'number', unit: unitInput(t, CYLINDER_UNIT[d.form]) },
    }
  },
  explain(d, t): Step[] {
    const K = 'geo.cylinder.step'
    const cm2 = unit(t, 'cm2')
    const cm3 = unit(t, 'cm3')
    const G = baseOf(d)
    const V = volumeOf(d)
    const baseStep = t.say(`${K}.base`, { eq: eq(times(PI, d.r, d.r), G), u: cm2 })
    const volumeStep = t.say(`${K}.volume`, { eq: eq(times(G, d.h), V), u: cm3 })
    switch (d.form) {
      case 'vol-r':
        return [baseStep, volumeStep, resultStep(t, 'volume', V, 'cm3')]
      case 'vol-d':
        return [
          t.say(`${K}.radius`, {
            eq: eq(E.divide(E.num(2 * d.r), E.num(2)), d.r),
            u: unit(t, 'cm'),
          }),
          baseStep,
          volumeStep,
          resultStep(t, 'volume', V, 'cm3'),
        ]
      case 'mantle': {
        const U = pi(2 * d.r)
        return [
          t.say(`${K}.unroll`),
          t.say(`${K}.circumference`, { eq: eq(times(2, PI, d.r), U), u: unit(t, 'cm') }),
          t.say(`${K}.mantle`, { eq: eq(times(U, d.h), mantleOf(d)), u: cm2 }),
          resultStep(t, 'mantle', mantleOf(d), 'cm2'),
        ]
      }
      case 'surface': {
        const two = R.mul(rat(2), G)
        const M = mantleOf(d)
        return [
          t.say(`${K}.two-bases`, { eq: eq(times(2, PI, d.r, d.r), two), u: cm2 }),
          t.say(`${K}.mantle-short`, { eq: eq(times(2, PI, d.r, d.h), M), u: cm2 }),
          t.say(`${K}.sum`, { eq: eq(E.add(E.num(two), E.num(M)), surfaceOf(d)), u: cm2 }),
          resultStep(t, 'surface', surfaceOf(d), 'cm2'),
        ]
      }
      case 'litres': {
        const L = cylinderAnswer(d)
        return [
          baseStep,
          volumeStep,
          t.say(`${K}.litres`, { eq: eq(E.divide(E.num(V), E.num(1000)), L) }),
          resultStep(t, 'capacity', L, 'l'),
        ]
      }
      case 'height':
        return [
          baseStep,
          t.say(`${K}.height`, { eq: eq(E.divide(E.num(V), E.num(G)), d.h), u: unit(t, 'cm') }),
          resultStep(t, 'height', d.h, 'cm'),
        ]
    }
  },
  hints(d, t) {
    const K = 'geo.cylinder.hint'
    switch (d.form) {
      case 'vol-r':
        return [t.say(`${K}.layers`), t.say(`${K}.base`, { r: d.r })]
      case 'vol-d':
        return [t.say(`${K}.radius`), t.say(`${K}.half`, { d: 2 * d.r, r: d.r })]
      case 'mantle':
        return [t.say(`${K}.unroll`), t.say(`${K}.circumference`)]
      case 'surface':
        return [t.say(`${K}.parts`), t.say(`${K}.circumference`)]
      case 'litres':
        return [t.say(`${K}.layers`), t.say(`${K}.litre`)]
      case 'height':
        return [t.say(`${K}.layers`), t.say(`${K}.divide`)]
    }
  },
  feedback(tag, d, t) {
    const K = 'geo.cylinder.feedback'
    if (tag === 'geo.cylinder.r-doubled') return t.say(`${K}.r-doubled`, { r: d.r })
    if (tag === 'geo.cylinder.diameter-as-radius')
      return t.say(`${K}.diameter-as-radius`, { d: 2 * d.r, r: d.r })
    if (tag === 'geo.cylinder.mantle-radius') return t.say(`${K}.mantle-radius`)
    if (tag === 'geo.cylinder.one-base') return t.say(`${K}.one-base`)
    if (tag === 'qty.volume.units.factor-ten') return t.say(`${K}.factor-ten`)
    return undefined
  },
})
