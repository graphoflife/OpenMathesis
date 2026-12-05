/**
 * geo.angle.measure (theory.md sections 3–7): angles of 45°, 90° and 135° on
 * squared paper; the angle between the clock hands at whole hours; how far the
 * minute hand turns (6° a minute); estimating with four choices; a right or
 * straight angle split into parts with one part unknown; extended: the clock
 * with the hour hand moving on (3:30 → 75°). Protractor reading waits for a
 * protractor scene (theory.md section 10).
 */
import { rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  type FigureScene,
  type LevelDef,
  localized,
  numberValue,
  type Said,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { angleItem, chain, deg, degInput, degLabel, minusChain, sizes } from './helpers.ts'

export const MEASURE_GENERATOR = 'geo.angle.measure.basic'

export type MeasureData =
  /** On squared paper: vertex (4|4), arms along grid lines or diagonals. */
  | { readonly form: 'grid'; readonly turn: number; readonly size: number }
  /** The angle between the hands at h:00. */
  | { readonly form: 'hours'; readonly h: number }
  /** The minute hand turns from h:m for `minutes` minutes. */
  | { readonly form: 'turn'; readonly h: number; readonly m: number; readonly minutes: number }
  /** Estimate: four sizes, ascending. */
  | {
      readonly form: 'estimate'
      readonly size: number
      readonly turn: number
      readonly options: readonly number[]
    }
  /** A right or straight angle split into parts; part `ask` unknown. */
  | {
      readonly form: 'split'
      readonly total: number
      readonly parts: readonly number[]
      readonly ask: number
    }
  /** Extended: the angle between the hands at h:m, the hour hand moving on. */
  | { readonly form: 'clock'; readonly h: number; readonly m: number }

type Stage = 'grid' | 'hours' | 'turn' | 'estimate' | 'split' | 'clock'

interface MeasureLevel extends LevelDef {
  readonly stages: readonly Stage[]
}

const LEVELS: readonly MeasureLevel[] = [
  {
    b: -1.2,
    stages: ['grid'],
    names: localized(
      'Winkel auf Karopapier',
      'Angles sur papier quadrillé',
      'Angoli sulla carta a quadretti',
      'Angles on squared paper',
      'Angels sin palpiri quadriglià',
    ),
  },
  {
    b: -0.6,
    stages: ['hours'],
    names: localized(
      'Uhr: volle Stunden',
      'Horloge : heures pleines',
      'Orologio: ore intere',
      'Clock: whole hours',
      'Ura: uras entiras',
    ),
  },
  {
    b: -0.1,
    stages: ['turn', 'estimate'],
    names: localized(
      'Minutenzeiger und Schätzen',
      'Aiguille des minutes et estimation',
      'Lancetta dei minuti e stima',
      'Minute hand and estimating',
      'Mussader da minutas e stimar',
    ),
  },
  {
    b: 0.6,
    stages: ['split'],
    names: localized(
      'Teile eines Winkels',
      'Parties d’un angle',
      'Parti di un angolo',
      'Parts of an angle',
      'Parts d’in angel',
    ),
  },
  {
    b: 1.3,
    stages: ['split', 'turn'],
    names: localized(
      'Drei Teile und lange Drehungen',
      'Trois parties et longues rotations',
      'Tre parti e lunghe rotazioni',
      'Three parts and long turns',
      'Trais parts e lungas rotaziuns',
    ),
  },
  {
    b: 1.8,
    extended: true,
    stages: ['clock'],
    names: localized(
      'Uhr: der Stundenzeiger wandert',
      'Horloge : l’aiguille des heures avance',
      'Orologio: la lancetta delle ore si muove',
      'Clock: the hour hand moves on',
      'Ura: il mussader da las uras sa mova',
    ),
  },
]

const GRID_SIZES = [45, 90, 135] as const
/** Unit steps on the grid in the 8 directions (multiples of 45°). */
const STEP: readonly (readonly [number, number])[] = [
  [1, 0],
  [1, 1],
  [0, 1],
  [-1, 1],
  [-1, 0],
  [-1, -1],
  [0, -1],
  [1, -1],
]

/** The smaller angle between the clock hands (or 180°). */
export const smaller = (v: number) => {
  const x = ((v % 360) + 360) % 360
  return x > 180 ? 360 - x : x
}

/** Hour gaps between the hands at h:00. */
const gaps = (h: number) => Math.min(h % 12, 12 - (h % 12))

/** Hands at h:m: hour hand 30·h + m/2, minute hand 6·m (degrees from 12). */
const clockAngle = (h: number, m: number) => smaller((h % 12) * 30 + m / 2 - 6 * m)

function estimateOptions(rng: Rng, x: number): number[] {
  const options = [x]
  const far = (v: number) => options.every((o) => Math.abs(o - v) >= 30)
  if (x !== 90 && Math.abs(180 - 2 * x) >= 30) options.push(180 - x)
  for (const off of rng.shuffle([40, -40, 70, -70, 100, -100, 130, -130])) {
    const v = x + off
    if (options.length < 4 && v >= 10 && v <= 170 && far(v)) options.push(v)
  }
  for (let v = 10; options.length < 4 && v <= 170; v += 10) if (far(v)) options.push(v)
  return options.sort((a, b) => a - b)
}

function generate(level: MeasureLevel, rng: Rng): MeasureData {
  const stage = rng.pick(level.stages)
  const top = level.b > 1
  switch (stage) {
    case 'grid':
      return { form: 'grid', turn: rng.int(0, 7) * 45, size: rng.pick(GRID_SIZES) }
    case 'hours':
      return { form: 'hours', h: rng.int(1, 11) }
    case 'turn': {
      const m = rng.int(0, 11) * 5
      const minutes = top ? rng.int(7, 12) * 5 : rng.int(1, 9) * 5
      return { form: 'turn', h: rng.int(7, 17), m, minutes }
    }
    case 'estimate': {
      const size = rng.pick(sizes(20, 160, 5, true))
      return {
        form: 'estimate',
        size,
        turn: rng.int(0, 23) * 15,
        options: estimateOptions(rng, size),
      }
    }
    case 'split': {
      if (!top) {
        if (rng.chance(0.5)) {
          const a = rng.int(3, 15) * 5
          return { form: 'split', total: 90, parts: [a, 90 - a], ask: rng.int(0, 1) }
        }
        const a = rng.pick(sizes(20, 160))
        return { form: 'split', total: 180, parts: [a, 180 - a], ask: rng.int(0, 1) }
      }
      for (;;) {
        const a = rng.int(4, 12) * 5
        const b = rng.int(4, 12) * 5
        const c = 180 - a - b
        if (c >= 20) return { form: 'split', total: 180, parts: [a, b, c], ask: rng.int(0, 2) }
      }
    }
    case 'clock':
      for (;;) {
        const h = rng.int(1, 12)
        const m = rng.int(1, 5) * 10
        if (clockAngle(h, m) >= 10) return { form: 'clock', h, m }
      }
  }
}

function check(d: MeasureData, level: MeasureLevel): string[] {
  const out: string[] = []
  const stage: Stage = d.form
  if (!level.stages.includes(stage)) out.push(`form ${d.form} is not the level's`)
  switch (d.form) {
    case 'grid':
      if (!(GRID_SIZES as readonly number[]).includes(d.size)) out.push('45°, 90° or 135°')
      break
    case 'hours':
      if (d.h < 1 || d.h > 11) out.push('1:00 to 11:00')
      break
    case 'turn':
      if (d.minutes % 5 !== 0 || d.minutes < 5 || d.minutes > 60) out.push('5 to 60 minutes')
      break
    case 'estimate': {
      const o = d.options
      if (o.length !== 4 || !o.includes(d.size)) out.push('four options with the answer')
      for (let i = 1; i < o.length; i++) if (o[i]! - o[i - 1]! < 30) out.push('30° apart')
      break
    }
    case 'split':
      if (d.parts.reduce((s, p) => s + p, 0) !== d.total) out.push('parts add up to the total')
      if (d.parts.some((p) => p < 15)) out.push('parts at least 15°')
      break
    case 'clock':
      if (d.m % 10 !== 0 || clockAngle(d.h, d.m) < 10) out.push('even minutes, angle ≥ 10°')
      break
  }
  return out
}

function answerOf(d: MeasureData): number {
  switch (d.form) {
    case 'grid':
      return d.size
    case 'hours':
      return 30 * gaps(d.h)
    case 'turn':
      return 6 * d.minutes
    case 'estimate':
      return d.size
    case 'split':
      return d.parts[d.ask]!
    case 'clock':
      return clockAngle(d.h, d.m)
  }
}

function gridScene(turn: number, size: number): FigureScene {
  const a = STEP[(turn / 45) % 8]!
  const b = STEP[((turn + size) / 45) % 8]!
  return {
    type: 'figure',
    grid: { width: 8, height: 8 },
    items: [
      {
        kind: 'angle',
        vertex: [4, 4],
        from: [4 + 3 * a[0], 4 + 3 * a[1]],
        to: [4 + 3 * b[0], 4 + 3 * b[1]],
        label: '?',
      },
    ],
  }
}

/** The parts of a split angle, first arm to the right. */
export function splitScene(t: Toolkit, parts: readonly number[], ask: number): FigureScene {
  let at = 0
  return {
    type: 'figure',
    items: parts.map((p, i) => {
      const item = angleItem([0, 0], at, at + p, 5, i === ask ? '?' : degLabel(t, p))
      at += p
      return item
    }),
  }
}

const time = (t: Toolkit, h: number, m: number): Said =>
  t.say('geo.angle.measure.time', { h: h % 24, mm: String(m).padStart(2, '0') })

function render(d: MeasureData, t: Toolkit) {
  switch (d.form) {
    case 'grid':
      return {
        ...t.say('geo.angle.measure.prompt.grid'),
        scenes: [gridScene(d.turn, d.size)],
        input: degInput(t),
      }
    case 'hours':
      return {
        ...t.say('geo.angle.measure.prompt.hands'),
        details: t.say('geo.angle.measure.details.smaller'),
        scenes: [{ type: 'clock' as const, hours: d.h, minutes: 0 }],
        input: degInput(t),
      }
    case 'turn': {
      const end = d.m + d.minutes
      return {
        ...t.say('geo.angle.measure.prompt.turn', {
          from: time(t, d.h, d.m),
          to: time(t, d.h + Math.floor(end / 60), end % 60),
        }),
        scenes: [{ type: 'clock' as const, hours: d.h, minutes: d.m }],
        input: degInput(t),
      }
    }
    case 'estimate':
      return {
        ...t.say('geo.angle.measure.prompt.estimate'),
        scenes: [
          {
            type: 'figure' as const,
            conceal: true,
            items: [angleItem([0, 0], d.turn, d.turn + d.size, 5)],
          },
        ],
        input: { kind: 'choice' as const, options: d.options.map((v) => degLabel(t, v)) },
      }
    case 'split':
      return {
        ...t.say('geo.angle.measure.prompt.split', { total: d.total }),
        scenes: [splitScene(t, d.parts, d.ask)],
        input: degInput(t),
      }
    case 'clock':
      return {
        ...t.say('geo.angle.measure.prompt.hands'),
        details: t.say('geo.angle.measure.details.smaller'),
        scenes: [{ type: 'clock' as const, hours: d.h, minutes: d.m }],
        input: degInput(t),
      }
  }
}

function explain(d: MeasureData, t: Toolkit): Said[] {
  const x = answerOf(d)
  switch (d.form) {
    case 'grid':
      return [
        t.say('geo.angle.measure.step.grid'),
        t.say('geo.angle.measure.step.halves', { k: d.size / 45, size: deg(t, x) }),
      ]
    case 'hours':
      return [
        t.say('geo.angle.measure.step.hour-gap'),
        t.say('geo.angle.measure.step.gaps', { g: gaps(d.h), size: deg(t, x) }),
      ]
    case 'turn':
      return [
        t.say('geo.angle.measure.step.minute'),
        t.say('geo.angle.measure.step.minutes', { k: d.minutes, size: deg(t, x) }),
      ]
    case 'estimate':
      return [
        t.say('geo.angle.measure.step.estimate', {
          kind: x < 90 ? 'acute' : x === 90 ? 'right' : 'obtuse',
        }),
        t.say('geo.angle.measure.step.closest', { size: deg(t, x) }),
      ]
    case 'split': {
      const known = d.parts.filter((_, i) => i !== d.ask)
      return [
        t.say('geo.angle.measure.step.total', { total: d.total }),
        t.say('geo.angle.measure.step.rest', { eq: minusChain(t, d.total, known) }),
      ]
    }
    case 'clock': {
      const hour = (d.h % 12) * 30 + d.m / 2
      const minute = 6 * d.m
      const diff = Math.abs(hour - minute)
      const steps = [
        t.say('geo.angle.measure.step.minute-hand', { m: d.m, size: deg(t, minute) }),
        t.say('geo.angle.measure.step.hour-hand', {
          eq: chain(t, (d.h % 12) * 30, [['+', d.m / 2]], hour),
        }),
        t.say('geo.angle.measure.step.between', {
          eq: chain(t, Math.max(hour, minute), [['-', Math.min(hour, minute)]], diff),
        }),
      ]
      if (diff > 180)
        steps.push(t.say('geo.angle.measure.step.other-side', { eq: minusChain(t, 360, [diff]) }))
      return steps
    }
  }
}

export const measureGenerator = defineGenerator<MeasureData, MeasureLevel>({
  id: MEASURE_GENERATOR,
  skill: 'geo.angle.measure',
  levels: LEVELS,
  generate,
  check,
  answer: (d) =>
    d.form === 'estimate'
      ? { kind: 'choice', count: d.options.length, correct: d.options.indexOf(d.size) }
      : { kind: 'number', value: rat(answerOf(d)) },
  bugs(d) {
    const x = answerOf(d)
    switch (d.form) {
      case 'hours':
        return distinctBugs(numberValue(x), [
          { tag: 'geo.angle.measure.clock-minute-marks', answer: numberValue(5 * gaps(d.h)) },
        ])
      case 'turn':
        return distinctBugs(numberValue(x), [
          { tag: 'geo.angle.measure.clock-minute-marks', answer: numberValue(d.minutes) },
        ])
      case 'estimate': {
        const i = d.options.indexOf(180 - d.size)
        return d.size !== 90 && i >= 0
          ? [{ tag: 'geo.angle.measure.wrong-scale', answer: { kind: 'choice', index: i } }]
          : []
      }
      case 'clock':
        return distinctBugs(numberValue(x), [
          {
            tag: 'geo.angle.measure.clock-hour-fixed',
            answer: numberValue(smaller((d.h % 12) * 30 - 6 * d.m)),
          },
        ])
      default:
        return []
    }
  },
  render,
  explain,
  hints(d, t) {
    switch (d.form) {
      case 'grid':
        return [t.say('geo.angle.measure.hint.square'), t.say('geo.angle.measure.hint.diagonal')]
      case 'hours':
        return [
          t.say('geo.angle.measure.hint.hour-gap'),
          t.say('geo.angle.measure.hint.count-gaps'),
        ]
      case 'turn':
        return [t.say('geo.angle.measure.hint.round'), t.say('geo.angle.measure.step.minute')]
      case 'estimate':
        return [t.say('geo.angle.measure.hint.estimate'), t.say('geo.angle.measure.hint.half')]
      case 'split':
        return [
          t.say('geo.angle.measure.step.total', { total: d.total }),
          t.say('geo.angle.measure.hint.subtract', { total: deg(t, d.total) }),
        ]
      case 'clock':
        return [
          t.say('geo.angle.measure.hint.hour-moves'),
          t.say('geo.angle.measure.hint.half-degree'),
        ]
    }
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'geo.angle.measure.clock-minute-marks':
        return t.say('geo.angle.measure.feedback.minute-marks')
      case 'geo.angle.measure.wrong-scale':
        return t.say('geo.angle.measure.feedback.wrong-scale', {
          kind: answerOf(d) < 90 ? 'acute' : 'obtuse',
        })
      case 'geo.angle.measure.clock-hour-fixed':
        return t.say('geo.angle.measure.feedback.hour-fixed')
      default:
        return undefined
    }
  },
})
