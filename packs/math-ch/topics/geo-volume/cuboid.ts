/**
 * Cuboids (theory.md sections 3–6): volume by counting cubes, by a · b · c, a missing edge, litres
 * from dm, mixed units; surface from the net, from the drawing, of a cube, of an open box, of a room.
 */
import { E, R, rat, type Rational, type Rng } from '@openmathesis/core'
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
import { eq, label, resultStep, times, unit, unitInput, type Unit } from './helpers.ts'

// Volume -------------------------------------------------------------------------------

/** cubes: count a cube building; volume: a · b · c in cm; edge: c from V, a, b; litres: dm edges,
 *  answer in l; mixed: a in dm, b and c in cm, answer in cm³; cm-litres: cm edges, answer in l. */
export type CuboidVolumeForm = 'cubes' | 'volume' | 'edge' | 'litres' | 'mixed' | 'cm-litres'

export interface CuboidVolumeData {
  readonly form: CuboidVolumeForm
  /** Length (in dm for litres and mixed, else in cm; for cubes the cubes per row). */
  readonly a: number
  /** Width (cubes: rows). */
  readonly b: number
  /** Height (cubes: layers). */
  readonly c: number
}

interface CuboidVolumeLevel extends LevelDef {
  readonly forms: readonly CuboidVolumeForm[]
}

const VOLUME_LEVELS: readonly CuboidVolumeLevel[] = [
  {
    b: -1.2,
    forms: ['cubes'],
    names: localized(
      'Würfel zählen',
      'Compter des cubes',
      'Contare cubetti',
      'Counting cubes',
      'Dumbrar cubs',
    ),
  },
  {
    b: -0.5,
    forms: ['volume'],
    names: localized(
      'Quader in cm³',
      'Pavé en cm³',
      'Parallelepipedo in cm³',
      'Cuboids in cm³',
      'Quader en cm³',
    ),
  },
  {
    b: 0.2,
    forms: ['edge'],
    names: localized(
      'Fehlende Kante',
      'Arête manquante',
      'Spigolo mancante',
      'Missing edge',
      'Ur che manca',
    ),
  },
  {
    b: 0.8,
    forms: ['litres'],
    names: localized(
      'Liter aus dm',
      'Litres à partir de dm',
      'Litri da dm',
      'Litres from dm',
      'Liters ord dm',
    ),
  },
  {
    b: 1.4,
    forms: ['mixed', 'cm-litres'],
    extended: true,
    names: localized(
      'Verschiedene Einheiten',
      'Unités différentes',
      'Unità diverse',
      'Mixed units',
      'Unitads differentas',
    ),
  },
]

/** The volume in the unit the edges are written in (mixed: a converted to cm). */
const rawVolume = (d: CuboidVolumeData) => (d.form === 'mixed' ? 10 * d.a : d.a) * d.b * d.c

/** The answer of the item. */
function cuboidVolumeAnswer(d: CuboidVolumeData): number {
  if (d.form === 'edge') return d.c
  if (d.form === 'cm-litres') return rawVolume(d) / 1000
  return rawVolume(d)
}

const VOLUME_UNIT: Record<CuboidVolumeForm, Unit | undefined> = {
  cubes: undefined,
  volume: 'cm3',
  edge: 'cm',
  litres: 'l',
  mixed: 'cm3',
  'cm-litres': 'l',
}

/** Edge unit of each form (mixed: a in dm, b and c in cm). */
const edgeUnit = (form: CuboidVolumeForm): Unit => (form === 'litres' ? 'dm' : 'cm')

function cuboidVolumeScene(d: CuboidVolumeData, t: Toolkit): Scene {
  if (d.form === 'cubes') {
    const row = Array.from({ length: d.a }, () => d.c)
    return {
      type: 'cubes',
      heights: Array.from({ length: d.b }, () => row),
      conceal: true,
    }
  }
  const u = edgeUnit(d.form)
  return {
    type: 'solid',
    kind: 'cuboid',
    labels: {
      a: d.form === 'mixed' ? label(t, d.a, 'dm') : label(t, d.a, u),
      b: label(t, d.b, u),
      c: d.form === 'edge' ? '?' : label(t, d.c, u),
    },
  }
}

export const cuboidVolumeGenerator = defineGenerator({
  id: 'geo.cuboid.volume.basic',
  skill: 'geo.cuboid.volume',
  levels: VOLUME_LEVELS,
  generate(level, rng): CuboidVolumeData {
    const form = rng.pick(level.forms)
    switch (form) {
      case 'cubes': {
        const a = rng.int(2, 5)
        const b = rng.int(2, 4)
        let c = rng.int(2, 4)
        if (a === b && b === c) c = c === 4 ? 3 : c + 1
        return { form, a, b, c }
      }
      case 'volume':
      case 'edge': {
        const a = rng.int(3, 12)
        const b = rng.int(2, Math.min(12, Math.floor(500 / a)))
        let c = rng.int(2, Math.min(12, Math.floor(1000 / (a * b))))
        if (a === b && b === c) c = c === 2 ? 3 : c - 1
        return { form, a, b, c }
      }
      case 'litres':
        return { form, a: rng.int(4, 9), b: rng.int(2, 5), c: rng.int(3, 6) }
      case 'mixed':
        return { form, a: rng.int(1, 4), b: rng.int(2, 9), c: rng.int(2, 9) }
      case 'cm-litres':
        return { form, a: 10 * rng.int(3, 9), b: 10 * rng.int(2, 5), c: 10 * rng.int(2, 6) }
    }
  },
  check(d, level) {
    const problems: string[] = []
    if (!level.forms.includes(d.form)) problems.push('form not in the level')
    const all = [d.a, d.b, d.c]
    if (all.some((x) => !Number.isInteger(x) || x < 1)) problems.push('edges must be whole numbers')
    if (d.form === 'cubes') {
      if (d.a > 6 || d.b > 6 || d.c > 9) problems.push('cube building too large')
      if (d.a === d.b && d.b === d.c) problems.push('a cube hides mistakes')
    }
    if (d.form === 'volume' || d.form === 'edge') {
      if (all.some((x) => x < 2 || x > 12)) problems.push('edges must be 2 to 12 cm')
      if (rawVolume(d) > 1000) problems.push('volume above 1000 cm³')
      if (d.a === d.b && d.b === d.c) problems.push('a cube hides mistakes')
    }
    if (d.form === 'cm-litres' && all.some((x) => x % 10 !== 0)) {
      problems.push('edges must be whole decimetres')
    }
    return problems
  },
  answer: (d) => ({ kind: 'number', value: rat(cuboidVolumeAnswer(d)) }),
  bugs(d) {
    const correct = numberValue(cuboidVolumeAnswer(d))
    const V = rawVolume(d)
    const a = d.form === 'mixed' ? 10 * d.a : d.a
    switch (d.form) {
      case 'edge':
        return []
      case 'cm-litres':
        return distinctBugs(correct, [
          { tag: 'qty.volume.units.factor-ten', answer: numberValue(V / 100) },
          { tag: 'qty.volume.units.factor-ten', answer: numberValue(V / 10) },
        ])
      default:
        return distinctBugs(correct, [
          { tag: 'geo.cuboid.volume.added', answer: numberValue(a + d.b + d.c) },
          { tag: 'geo.cuboid.volume.base-only', answer: numberValue(a * d.b) },
          d.form === 'mixed'
            ? { tag: 'geo.cuboid.volume.mixed-units', answer: numberValue(d.a * d.b * d.c) }
            : undefined,
          d.form === 'litres'
            ? { tag: 'qty.volume.units.factor-ten', answer: numberValue(10 * V) }
            : undefined,
          d.form === 'litres'
            ? { tag: 'qty.volume.units.factor-ten', answer: numberValue(100 * V) }
            : undefined,
        ])
    }
  },
  render(d, t) {
    const unitOf = VOLUME_UNIT[d.form]
    return {
      ...t.say(`geo.cuboid.volume.prompt.${d.form}`, {
        a: d.a,
        b: d.b,
        c: d.c,
        V: rawVolume(d),
      }),
      scenes: [cuboidVolumeScene(d, t)],
      input: unitOf ? { kind: 'number', unit: unitInput(t, unitOf) } : { kind: 'number' },
    }
  },
  explain(d, t) {
    const K = 'geo.cuboid.volume.step'
    const base = d.a * d.b
    switch (d.form) {
      case 'cubes':
        return [
          t.say(`${K}.floor`, { a: d.a, b: d.b, eq: eq(times(d.b, d.a), base) }),
          t.say(`${K}.layers`, { c: d.c, eq: eq(times(base, d.c), base * d.c) }),
          t.say(`${K}.count`, { v: base * d.c }),
        ]
      case 'edge':
        return [
          t.say(`${K}.base`, { eq: eq(times(d.a, d.b), base), u: unit(t, 'cm2') }),
          t.say(`${K}.divide`, {
            eq: eq(E.divide(E.num(rawVolume(d)), E.num(base)), d.c),
            u: unit(t, 'cm'),
          }),
          resultStep(t, 'height', d.c, 'cm'),
        ]
      case 'litres': {
        const V = rawVolume(d)
        return [
          t.say(`${K}.base`, { eq: eq(times(d.a, d.b), base), u: unit(t, 'dm2') }),
          t.say(`${K}.volume`, { eq: eq(times(base, d.c), V), u: unit(t, 'dm3') }),
          t.say(`${K}.dm3-litre`, { v: V }),
          resultStep(t, 'capacity', V, 'l'),
        ]
      }
      case 'mixed': {
        const a = 10 * d.a
        const V = rawVolume(d)
        return [
          t.say(`${K}.convert`, { a: d.a, cm: a }),
          t.say(`${K}.volume`, { eq: eq(times(a, d.b, d.c), V), u: unit(t, 'cm3') }),
          resultStep(t, 'volume', V, 'cm3'),
        ]
      }
      case 'cm-litres': {
        const V = rawVolume(d)
        return [
          t.say(`${K}.volume`, { eq: eq(times(d.a, d.b, d.c), V), u: unit(t, 'cm3') }),
          t.say(`${K}.cm3-litre`, { eq: eq(E.divide(E.num(V), E.num(1000)), V / 1000) }),
          resultStep(t, 'capacity', V / 1000, 'l'),
        ]
      }
      default: {
        const V = rawVolume(d)
        return [
          t.say(`${K}.base`, { eq: eq(times(d.a, d.b), base), u: unit(t, 'cm2') }),
          t.say(`${K}.volume-layers`, { c: d.c, eq: eq(times(base, d.c), V), u: unit(t, 'cm3') }),
          resultStep(t, 'volume', V, 'cm3'),
        ]
      }
    }
  },
  hints(d, t) {
    const K = 'geo.cuboid.volume.hint'
    switch (d.form) {
      case 'cubes':
        return [t.say(`${K}.layers`), t.say(`${K}.floor`, { a: d.a, b: d.b })]
      case 'edge':
        return [t.say(`${K}.edge`), t.say(`${K}.divide`, { V: rawVolume(d), G: d.a * d.b })]
      case 'litres':
        return [t.say(`${K}.litre`), t.say(`${K}.multiply`, { a: d.a, b: d.b, c: d.c })]
      case 'mixed':
        return [t.say(`${K}.same-unit`), t.say(`${K}.convert`, { a: d.a, cm: 10 * d.a })]
      case 'cm-litres':
        return [t.say(`${K}.litre-cm3`), t.say(`${K}.multiply`, { a: d.a, b: d.b, c: d.c })]
      default:
        return [t.say(`${K}.layers`), t.say(`${K}.multiply`, { a: d.a, b: d.b, c: d.c })]
    }
  },
  feedback(tag, d, t) {
    const K = 'geo.cuboid.volume.feedback'
    if (tag === 'geo.cuboid.volume.added') return t.say(`${K}.added`)
    if (tag === 'geo.cuboid.volume.base-only') return t.say(`${K}.base-only`, { c: d.c })
    if (tag === 'geo.cuboid.volume.mixed-units')
      return t.say(`${K}.mixed-units`, { a: d.a, cm: 10 * d.a })
    if (tag === 'qty.volume.units.factor-ten') return t.say(`${K}.factor-ten`)
    return undefined
  },
})

// Surface ------------------------------------------------------------------------------

/** net: S from a labelled net; drawing: S of a drawn cuboid; cube: S = 6a²; cube-edge: a from S;
 *  open: box without lid (c is the height); room: four walls and the ceiling in m, minus a window. */
export type CuboidSurfaceForm = 'net' | 'drawing' | 'cube' | 'cube-edge' | 'open' | 'room'

export interface CuboidSurfaceData {
  readonly form: CuboidSurfaceForm
  readonly a: number
  readonly b: number
  /** Height; for a room in decimetres (25 = 2.5 m). */
  readonly c: number
  /** Window area in m² (room only). */
  readonly win?: number
}

interface CuboidSurfaceLevel extends LevelDef {
  readonly forms: readonly CuboidSurfaceForm[]
}

const SURFACE_LEVELS: readonly CuboidSurfaceLevel[] = [
  {
    b: -1,
    forms: ['net'],
    names: localized('Am Netz', 'Sur le patron', 'Sullo sviluppo', 'From the net', 'Vi da la rait'),
  },
  {
    b: -0.3,
    forms: ['drawing'],
    names: localized(
      'Am Quader',
      'Sur le pavé',
      'Sul parallelepipedo',
      'From the cuboid',
      'Vi dal quader',
    ),
  },
  {
    b: 0.4,
    forms: ['cube', 'cube-edge'],
    names: localized('Würfel', 'Cube', 'Cubo', 'Cubes', 'Cub'),
  },
  {
    b: 1,
    forms: ['open'],
    names: localized(
      'Offene Schachtel',
      'Boîte ouverte',
      'Scatola aperta',
      'Open box',
      'Stgatla averta',
    ),
  },
  {
    b: 1.5,
    forms: ['room'],
    extended: true,
    names: localized(
      'Zimmer streichen',
      'Peindre une pièce',
      'Dipingere una stanza',
      'Painting a room',
      'Pitturar ina stanza',
    ),
  },
]

/** Room height in m as a rational (c in dm). */
const roomHeight = (d: CuboidSurfaceData): Rational => rat(d.c, 10)

/** Wall area of a room: 2 · (a + b) · h. */
const roomWalls = (d: CuboidSurfaceData): Rational => R.mul(rat(2 * (d.a + d.b)), roomHeight(d))

function cuboidSurfaceAnswer(d: CuboidSurfaceData): Rational {
  const { a, b, c } = d
  switch (d.form) {
    case 'cube':
      return rat(6 * a * a)
    case 'cube-edge':
      return rat(a)
    case 'open':
      return rat(a * b + 2 * a * c + 2 * b * c)
    case 'room':
      return R.sub(R.add(roomWalls(d), rat(a * b)), rat(d.win ?? 0))
    default:
      return rat(2 * (a * b + a * c + b * c))
  }
}

const SURFACE_UNIT: Record<CuboidSurfaceForm, Unit> = {
  net: 'cm2',
  drawing: 'cm2',
  cube: 'cm2',
  'cube-edge': 'cm',
  open: 'cm2',
  room: 'm2',
}

function cuboidSurfaceScene(d: CuboidSurfaceData, t: Toolkit): Scene {
  if (d.form === 'cube' || d.form === 'cube-edge') {
    return {
      type: 'solid',
      kind: 'cube',
      labels: { a: d.form === 'cube' ? label(t, d.a, 'cm') : '?' },
    }
  }
  if (d.form === 'room') {
    return {
      type: 'solid',
      kind: 'cuboid',
      labels: { a: label(t, d.a, 'm'), b: label(t, d.b, 'm'), c: label(t, roomHeight(d), 'm') },
    }
  }
  return {
    type: 'solid',
    kind: 'cuboid',
    labels: { a: label(t, d.a, 'cm'), b: label(t, d.b, 'cm'), c: label(t, d.c, 'cm') },
    ...(d.form === 'net' ? { net: true } : {}),
  }
}

/** Three different edges from 2 to max, so the three kinds of faces differ. */
function threeEdges(rng: Rng, max: number) {
  const [a, b, c] = rng.sample(
    Array.from({ length: max - 1 }, (_, i) => i + 2),
    3,
  ) as [number, number, number]
  return { a, b, c }
}

export const cuboidSurfaceGenerator = defineGenerator({
  id: 'geo.cuboid.surface.basic',
  skill: 'geo.cuboid.surface',
  levels: SURFACE_LEVELS,
  generate(level, rng): CuboidSurfaceData {
    const form = rng.pick(level.forms)
    switch (form) {
      case 'net':
        return { form, ...threeEdges(rng, 9) }
      case 'drawing':
      case 'open':
        return { form, ...threeEdges(rng, 12) }
      case 'cube':
      case 'cube-edge': {
        const a = rng.int(2, 12)
        return { form, a, b: a, c: a }
      }
      case 'room':
        return {
          form,
          a: rng.int(4, 7),
          b: rng.int(3, 5),
          c: rng.pick([25, 30]),
          win: rng.int(1, 4),
        }
    }
  },
  check(d, level) {
    const problems: string[] = []
    if (!level.forms.includes(d.form)) problems.push('form not in the level')
    if ([d.a, d.b, d.c].some((x) => !Number.isInteger(x) || x < 1))
      problems.push('edges must be whole numbers')
    const cube = d.form === 'cube' || d.form === 'cube-edge'
    if (cube && !(d.a === d.b && d.b === d.c)) problems.push('a cube has equal edges')
    if (!cube && d.form !== 'room' && (d.a === d.b || d.b === d.c || d.a === d.c))
      problems.push('the three edges must differ')
    if (d.form === 'room' && (d.win === undefined || d.win < 1))
      problems.push('a room needs a window')
    return problems
  },
  answer: (d) => ({ kind: 'number', value: cuboidSurfaceAnswer(d) }),
  bugs(d) {
    const correct = numberValue(cuboidSurfaceAnswer(d))
    const { a, b, c } = d
    switch (d.form) {
      case 'cube-edge':
        return []
      case 'room': {
        const h = roomHeight(d)
        const win = rat(d.win ?? 0)
        return distinctBugs(correct, [
          {
            tag: 'geo.cuboid.surface.no-double',
            answer: numberValue(R.sub(R.add(R.mul(rat(a + b), h), rat(a * b)), win)),
          },
          { tag: 'geo.cuboid.surface.volume', answer: numberValue(R.mul(rat(a * b), h)) },
        ])
      }
      default: {
        const pairs = a * b + a * c + b * c
        return distinctBugs(correct, [
          { tag: 'geo.cuboid.surface.no-double', answer: numberValue(pairs) },
          { tag: 'geo.cuboid.surface.volume', answer: numberValue(a * b * c) },
          d.form === 'open'
            ? { tag: 'geo.cuboid.surface.lid-counted', answer: numberValue(2 * pairs) }
            : undefined,
        ])
      }
    }
  },
  render(d, t) {
    return {
      ...t.say(`geo.cuboid.surface.prompt.${d.form}`, {
        a: d.a,
        b: d.b,
        c: d.form === 'room' ? roomHeight(d) : d.c,
        S: 6 * d.a * d.a,
        win: d.win ?? 0,
      }),
      scenes: [cuboidSurfaceScene(d, t)],
      input: { kind: 'number', unit: unitInput(t, SURFACE_UNIT[d.form]) },
    }
  },
  explain(d, t): Step[] {
    const K = 'geo.cuboid.surface.step'
    const { a, b, c } = d
    const cm2 = unit(t, 'cm2')
    switch (d.form) {
      case 'cube':
        return [
          t.say(`${K}.square`, { eq: eq(times(a, a), a * a), u: cm2 }),
          t.say(`${K}.six`, { eq: eq(times(6, a * a), 6 * a * a), u: cm2 }),
          resultStep(t, 'surface', 6 * a * a, 'cm2'),
        ]
      case 'cube-edge': {
        const S = 6 * a * a
        return [
          t.say(`${K}.one-face`, { eq: eq(E.divide(E.num(S), E.num(6)), a * a), u: cm2 }),
          t.say(`${K}.root`, { eq: eq(times(a, a), a * a), a }),
          resultStep(t, 'edge', a, 'cm'),
        ]
      }
      case 'open': {
        const S = a * b + 2 * a * c + 2 * b * c
        return [
          t.say(`${K}.bottom`, { eq: eq(times(a, b), a * b), u: cm2 }),
          t.say(`${K}.front-back`, { eq: eq(times(2, a, c), 2 * a * c), u: cm2 }),
          t.say(`${K}.sides`, { eq: eq(times(2, b, c), 2 * b * c), u: cm2 }),
          t.say(`${K}.sum`, {
            eq: eq(E.add(E.num(a * b), E.num(2 * a * c), E.num(2 * b * c)), S),
            u: cm2,
          }),
          resultStep(t, 'surface', S, 'cm2'),
        ]
      }
      case 'room': {
        const h = roomHeight(d)
        const m2 = unit(t, 'm2')
        const walls = roomWalls(d)
        const answer = cuboidSurfaceAnswer(d)
        return [
          t.say(`${K}.walls`, {
            eq: eq(E.mul(E.num(2), E.group(E.add(E.num(a), E.num(b))), E.num(h)), walls),
            u: m2,
          }),
          t.say(`${K}.ceiling`, { eq: eq(times(a, b), a * b), u: m2 }),
          t.say(`${K}.window`, {
            eq: eq(E.sub(E.add(E.num(walls), E.num(a * b)), E.num(d.win ?? 0)), answer),
            u: m2,
          }),
          resultStep(t, 'paint', answer, 'm2'),
        ]
      }
      default: {
        const S = 2 * (a * b + a * c + b * c)
        return [
          t.say(`${K}.faces`, {
            ab: eq(times(a, b), a * b),
            ac: eq(times(a, c), a * c),
            bc: eq(times(b, c), b * c),
            u: cm2,
          }),
          t.say(`${K}.double`, {
            eq: eq(E.mul(E.num(2), E.group(E.add(E.num(a * b), E.num(a * c), E.num(b * c)))), S),
            u: cm2,
          }),
          resultStep(t, 'surface', S, 'cm2'),
        ]
      }
    }
  },
  hints(d, t) {
    const K = 'geo.cuboid.surface.hint'
    switch (d.form) {
      case 'cube':
        return [t.say(`${K}.cube`), t.say(`${K}.cube-face`, { a: d.a })]
      case 'cube-edge':
        return [t.say(`${K}.cube`), t.say(`${K}.cube-edge`, { S: 6 * d.a * d.a })]
      case 'open':
        return [t.say(`${K}.open`), t.say(`${K}.three`)]
      case 'room':
        return [t.say(`${K}.room`), t.say(`${K}.room-walls`)]
      default:
        return [t.say(`${K}.wrap`), t.say(`${K}.three`)]
    }
  },
  feedback(tag, d, t) {
    const K = 'geo.cuboid.surface.feedback'
    if (tag === 'geo.cuboid.surface.no-double')
      return t.say(d.form === 'room' ? `${K}.no-double-room` : `${K}.no-double`)
    if (tag === 'geo.cuboid.surface.volume') return t.say(`${K}.volume`)
    if (tag === 'geo.cuboid.surface.lid-counted') return t.say(`${K}.lid-counted`)
    return undefined
  },
})
