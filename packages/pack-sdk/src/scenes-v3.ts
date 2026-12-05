/**
 * Scene catalog v3 (phase 9): pictures for "Form und Raum" and "Grössen, Funktionen, Daten und
 * Zufall": clock, money, ruler, plane figures, solids, cube buildings, the coordinate plane, charts,
 * tables and chance devices. Same rules as the rest of the catalog (scenes.ts,
 * docs/authoring/scene-catalog.md): plain JSON, tones not colours, "?" is the asked field.
 */
import type { SceneBase, Tone } from './scenes.ts'

/** A point in scene units: [x, y], y up. */
export type Point = readonly [number, number]

/** Analogue Swiss school clock, optionally with the digital time below. */
export interface ClockScene extends SceneBase {
  readonly type: 'clock'
  /** 0–23; the dial shows hours mod 12, the digital display the hours as given. */
  readonly hours: number
  /** 0–59. */
  readonly minutes: number
  /** 0–59: draws the seconds hand. */
  readonly seconds?: number
  /** Tick marks on the dial: every hour or every minute (default). */
  readonly ticks?: 'hours' | 'minutes'
  /** The numbers 1–12 on the dial (default true). */
  readonly numbers?: boolean
  /** Also show the time as hh:mm below the dial. */
  readonly digital?: boolean
}

/** Swiss coins and notes, values in Rappen. */
export const MONEY_VALUES = [
  5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000, 20000, 100000,
] as const
export type MoneyValue = (typeof MONEY_VALUES)[number]

/** Coins (up to 5 Fr.) and notes (from 10 Fr.): drawn as plain shapes, never as images of real money. */
export interface MoneyScene extends SceneBase {
  readonly type: 'money'
  /** At most 30 pieces in all. */
  readonly items: readonly { readonly value: number; readonly count: number }[]
}

/** A ruler with an object (strip, pencil) lying above it. */
export interface RulerScene extends SceneBase {
  readonly type: 'ruler'
  /** Length in cm, 1–30. */
  readonly length: number
  /** Ticks: whole cm only, or cm and mm (default 'mm'). */
  readonly unit?: 'cm' | 'mm'
  /** From `from` to `to` in mm above the ruler; `label` is written above it ("?" asked). */
  readonly object?: { readonly from: number; readonly to: number; readonly label?: string }
}

/** One element of a plane figure; coordinates in grid units, y up. */
export type FigureItem =
  | {
      readonly kind: 'polygon'
      /** 3–12 corners. */
      readonly points: readonly Point[]
      readonly tone?: Tone
      readonly fill?: boolean
      /** Label of side i (from corner i to corner i + 1); null = none. */
      readonly sideLabels?: readonly (string | null)[]
      /** Label at corner i, outside the figure; null = none. */
      readonly vertexLabels?: readonly (string | null)[]
      /** Corners with a right-angle mark. */
      readonly rightAngles?: readonly number[]
      /** Arc and label at corner i (inside angle); null = none. */
      readonly angleLabels?: readonly (string | null)[]
    }
  | {
      readonly kind: 'circle'
      readonly center: Point
      readonly r: number
      readonly tone?: Tone
      readonly fill?: boolean
      /**
       * With `radius` or `diameter`: written on that line ("r", "3 cm", "?"); otherwise beside the
       * circle (its name, "k").
       */
      readonly label?: string
      /** Draw a radius from the centre to the right (with the centre dot). */
      readonly radius?: boolean
      /** Draw a horizontal diameter (with the centre dot). */
      readonly diameter?: boolean
      /** Mark the centre with a dot. */
      readonly centerDot?: boolean
    }
  | {
      readonly kind: 'segment'
      readonly from: Point
      readonly to: Point
      readonly label?: string
      readonly tone?: Tone
      readonly dashed?: boolean
    }
  | { readonly kind: 'point'; readonly at: Point; readonly label?: string; readonly tone?: Tone }
  /** Mirror axis: dash-dot line. */
  | { readonly kind: 'axis'; readonly from: Point; readonly to: Point; readonly label?: string }
  | {
      readonly kind: 'angle'
      readonly vertex: Point
      readonly from: Point
      readonly to: Point
      readonly label?: string
      readonly tone?: Tone
      /** A right-angle square instead of an arc. */
      readonly right?: boolean
    }

/** Plane geometry, optionally on squared paper or a dot grid. */
export interface FigureScene extends SceneBase {
  readonly type: 'figure'
  /** Grid of width × height units (each 1–30); all coordinates lie on it. */
  readonly grid?: {
    readonly width: number
    readonly height: number
    readonly kind?: 'squares' | 'dots'
  }
  /** 1–30 items, drawn in order. */
  readonly items: readonly FigureItem[]
}

export type SolidKind =
  'cube' | 'cuboid' | 'prism-triangle' | 'pyramid-square' | 'cylinder' | 'cone' | 'sphere'

/** A solid as an oblique line drawing (hidden edges dashed), or the net of a cube or cuboid. */
export interface SolidScene extends SceneBase {
  readonly type: 'solid'
  readonly kind: SolidKind
  /** a length, b depth, c height of a cuboid; r radius; h height. "?" asked. */
  readonly labels?: {
    readonly a?: string
    readonly b?: string
    readonly c?: string
    readonly r?: string
    readonly h?: string
  }
  /** The unfolded net (cube and cuboid only). */
  readonly net?: boolean
}

/** A building of unit cubes, as an isometric drawing or a top view with the heights (Bauplan). */
export interface CubesScene extends SceneBase {
  readonly type: 'cubes'
  /** heights[row][col]: rows from back to front, columns left to right; 0–9 each, at most 6 × 6. */
  readonly heights: readonly (readonly number[])[]
  readonly view?: 'iso' | 'top'
}

/** A line in the coordinate plane. */
export type PlaneLine =
  | {
      readonly kind: 'line'
      /** y = m·x + q. */
      readonly m: number
      readonly q: number
      readonly tone?: Tone
      readonly label?: string
    }
  | {
      readonly kind: 'segment'
      readonly from: Point
      readonly to: Point
      readonly tone?: Tone
      readonly label?: string
    }
  /** A graph through these points (2–100, in x order), drawn as a polyline. */
  | {
      readonly kind: 'curve'
      readonly points: readonly Point[]
      readonly tone?: Tone
      readonly label?: string
    }

/** Coordinate plane with axes, grid, points, polygons and lines. */
export interface PlaneScene extends SceneBase {
  readonly type: 'plane'
  /** [min, max], span at most 40. */
  readonly x: readonly [number, number]
  readonly y: readonly [number, number]
  /** Grid and tick step (default 1); at most 40 steps per axis. */
  readonly step?: number
  /** Label every n-th tick (default: every tick up to 20 steps, else every second). */
  readonly labelEvery?: number
  readonly points?: readonly {
    readonly x: number
    readonly y: number
    readonly label?: string
    readonly tone?: Tone
  }[]
  readonly polygons?: readonly {
    readonly points: readonly Point[]
    readonly tone?: Tone
    readonly fill?: boolean
  }[]
  readonly lines?: readonly PlaneLine[]
}

/** Bar, column, line chart, pictogram or tally chart. */
export interface ChartScene extends SceneBase {
  readonly type: 'chart'
  readonly kind: 'bar' | 'column' | 'pictogram' | 'tally' | 'line'
  /** 1–12 categories, each at most 12 characters. */
  readonly categories: readonly string[]
  /** One value per category, 0 to 10⁶. */
  readonly values: readonly number[]
  /** End of the value axis (default: a round number above the largest value). */
  readonly max?: number
  /** Distance between axis ticks (default: about five ticks). */
  readonly step?: number
  /** Unit after the axis numbers ("kg", "Fr."). */
  readonly unit?: string
  /** Pictogram: one icon stands for this many (default 1). */
  readonly perIcon?: number
  readonly tone?: Tone
  /** Index of the category drawn as "?" (no bar, an asked box). */
  readonly ask?: number
}

/** A value table or data table; numbers drawn in the locale notation. */
export interface TableScene extends SceneBase {
  readonly type: 'table'
  /** Column heads; same length as each row. */
  readonly header?: readonly string[]
  /** 1–10 rows of 1–8 cells; null empty, "?" asked. */
  readonly rows: readonly (readonly (string | number | null)[])[]
  /** The first column is a head column (x, y in a value table laid out across). */
  readonly firstColumnHeader?: boolean
}

/** Tones of chance devices: d is a fourth pattern (checked), for four outcomes. */
export type ChanceTone = Tone | 'd'

/** Spinner (Glücksrad), urn with balls, dice or coin. */
export interface ChanceScene extends SceneBase {
  readonly type: 'chance'
  readonly kind: 'spinner' | 'urn' | 'dice' | 'coin'
  /**
   * Spinner: `count` equal sectors per part (at most 24 sectors); urn: `count` balls per part (at
   * most 30). Ignored for dice and coin. `label` is written on the sectors or balls.
   */
  readonly parts: readonly {
    readonly tone?: ChanceTone
    readonly count: number
    readonly label?: string
  }[]
  /**
   * Dice: the faces on top (1–6, one or two dice; absent: one die in perspective showing 1, 2, 3).
   * Coin: 0 heads (Kopf), 1 tails (Zahl), one to three coins; absent: both sides of one coin.
   */
  readonly faces?: readonly number[]
}

export type SceneV3 =
  | ClockScene
  | MoneyScene
  | RulerScene
  | FigureScene
  | SolidScene
  | CubesScene
  | PlaneScene
  | ChartScene
  | TableScene
  | ChanceScene

export const SCENE_TYPES_V3 = [
  'clock',
  'money',
  'ruler',
  'figure',
  'solid',
  'cubes',
  'plane',
  'chart',
  'table',
  'chance',
] as const satisfies readonly SceneV3['type'][]

/** Helpers `checkScene` shares with the v3 checks. */
export interface SceneChecks {
  add: (problem: string) => void
  natural: (n: number, what: string) => void
  whole: (n: number | undefined, lo: number, hi: number, what: string) => void
  value: (v: number | null, what: string) => void
  text: (s: string | null | undefined, what: string) => void
  most: (n: number, max: number, what: string) => void
}

const finite = (p: Point) => p.length === 2 && p.every((v) => Number.isFinite(v))
const TONES_D: readonly string[] = ['a', 'b', 'c', 'd']

/** The data checks of the v3 scenes (sizes bounded, values finite, labels short). */
export function checkSceneV3(scene: SceneV3, c: SceneChecks): void {
  const { add, natural, whole, value, text, most } = c
  switch (scene.type) {
    case 'clock':
      whole(scene.hours, 0, 23, 'hours')
      whole(scene.minutes, 0, 59, 'minutes')
      whole(scene.seconds, 0, 59, 'seconds')
      break
    case 'money': {
      if (scene.items.length < 1) add('no coins or notes')
      most(scene.items.length, MONEY_VALUES.length, 'items')
      for (const item of scene.items) {
        if (!(MONEY_VALUES as readonly number[]).includes(item.value))
          add(`${item.value} Rappen is not a Swiss coin or note`)
        natural(item.count, 'count')
      }
      const pieces = scene.items.reduce((sum, item) => sum + item.count, 0)
      most(pieces, 30, 'coins and notes')
      if (pieces === 0) add('no coins or notes')
      break
    }
    case 'ruler':
      whole(scene.length, 1, 30, 'length')
      if (scene.object) {
        const { from, to } = scene.object
        if (!(from >= 0 && to > from && to <= scene.length * 10))
          add('object must lie on the ruler, from < to')
        text(scene.object.label, 'object label')
      }
      break
    case 'figure': {
      const g = scene.grid
      if (g) {
        whole(g.width, 1, 30, 'grid.width')
        whole(g.height, 1, 30, 'grid.height')
      }
      if (scene.items.length < 1) add('no items')
      most(scene.items.length, 30, 'items')
      const all: Point[] = []
      const point = (p: Point) => {
        if (!finite(p)) add('coordinates must be finite numbers')
        else all.push(p)
      }
      for (const item of scene.items) {
        switch (item.kind) {
          case 'polygon': {
            const n = item.points.length
            if (n < 3 || n > 12) add('a polygon has 3–12 corners')
            item.points.forEach(point)
            for (const [list, what] of [
              [item.sideLabels, 'sideLabels'],
              [item.vertexLabels, 'vertexLabels'],
              [item.angleLabels, 'angleLabels'],
            ] as const) {
              if (!list) continue
              if (list.length > n) add(`more ${what} than corners`)
              list.forEach((s) => text(s, 'label'))
            }
            for (const i of item.rightAngles ?? []) whole(i, 0, n - 1, 'rightAngles')
            break
          }
          case 'circle':
            point(item.center)
            if (!(item.r > 0 && item.r <= 15)) add('r must be above 0 and at most 15')
            else {
              all.push([item.center[0] - item.r, item.center[1] - item.r])
              all.push([item.center[0] + item.r, item.center[1] + item.r])
            }
            text(item.label, 'label')
            break
          case 'segment':
          case 'axis':
            point(item.from)
            point(item.to)
            text(item.label, 'label')
            break
          case 'point':
            point(item.at)
            text(item.label, 'label')
            break
          case 'angle':
            point(item.vertex)
            point(item.from)
            point(item.to)
            text(item.label, 'label')
            break
        }
      }
      if (g) {
        if (
          all.some(([x, y]) => x < -1e-9 || y < -1e-9 || x > g.width + 1e-9 || y > g.height + 1e-9)
        )
          add('item outside the grid')
      } else if (all.length) {
        const xs = all.map((p) => p[0])
        const ys = all.map((p) => p[1])
        if (Math.max(...xs) - Math.min(...xs) > 30 || Math.max(...ys) - Math.min(...ys) > 30)
          add('figure wider or higher than 30 units')
      }
      break
    }
    case 'solid':
      for (const s of Object.values(scene.labels ?? {})) text(s, 'label')
      if (scene.net && scene.kind !== 'cube' && scene.kind !== 'cuboid')
        add('a net only for cube and cuboid')
      break
    case 'cubes': {
      const rows = scene.heights.length
      const cols = scene.heights[0]?.length ?? 0
      if (rows < 1 || rows > 6 || cols < 1 || cols > 6) add('1–6 rows and 1–6 columns')
      if (scene.heights.some((row) => row.length !== cols)) add('rows must have the same length')
      scene.heights.forEach((row) => row.forEach((h) => whole(h, 0, 9, 'height')))
      break
    }
    case 'plane': {
      const step = scene.step ?? 1
      if (!(step > 0) || !Number.isFinite(step)) add('step must be positive')
      for (const [[lo, hi], axis] of [
        [scene.x, 'x'],
        [scene.y, 'y'],
      ] as const) {
        value(lo, axis)
        value(hi, axis)
        if (!(hi > lo)) add(`${axis}: max must be above min`)
        else if (hi - lo > 40) add(`${axis}: span more than 40`)
        else if (step > 0 && (hi - lo) / step > 40) add(`${axis}: more than 40 steps`)
      }
      whole(scene.labelEvery, 1, 20, 'labelEvery')
      const inside = (x: number, y: number) =>
        x >= scene.x[0] && x <= scene.x[1] && y >= scene.y[0] && y <= scene.y[1]
      most(scene.points?.length ?? 0, 26, 'points')
      for (const p of scene.points ?? []) {
        if (!finite([p.x, p.y])) add('coordinates must be finite numbers')
        else if (!inside(p.x, p.y)) add('point outside the plane')
        text(p.label, 'label')
      }
      most(scene.polygons?.length ?? 0, 6, 'polygons')
      for (const poly of scene.polygons ?? []) {
        if (poly.points.length < 2 || poly.points.length > 12) add('a polygon has 2–12 corners')
        if (poly.points.some((p) => !finite(p) || !inside(p[0], p[1])))
          add('polygon corner outside the plane')
      }
      most(scene.lines?.length ?? 0, 6, 'lines')
      for (const line of scene.lines ?? []) {
        text(line.label, 'label')
        if (line.kind === 'line') {
          value(line.m, 'm')
          value(line.q, 'q')
        } else if (line.kind === 'segment') {
          if (![line.from, line.to].every((p) => finite(p) && inside(p[0], p[1])))
            add('segment outside the plane')
        } else {
          if (line.points.length < 2 || line.points.length > 100) add('a curve has 2–100 points')
          if (line.points.some((p) => !finite(p) || Math.abs(p[0]) > 1e6 || Math.abs(p[1]) > 1e6))
            add('curve points must be finite numbers')
        }
      }
      break
    }
    case 'chart': {
      const n = scene.categories.length
      if (n < 1 || n > 12) add('1–12 categories')
      if (scene.values.length !== n) add('one value per category')
      scene.categories.forEach((s) => text(s, 'category'))
      text(scene.unit, 'unit')
      for (const v of scene.values) {
        if (!(v >= 0 && v <= 1e6) || !Number.isFinite(v)) add('values must be from 0 to 10^6')
        if (scene.kind === 'tally') whole(v, 0, 50, 'tally value')
      }
      const top = Math.max(0, ...scene.values)
      if (scene.max !== undefined) {
        if (!(scene.max > 0) || !Number.isFinite(scene.max)) add('max must be positive')
        else if (scene.max < top) add('a value is above max')
      }
      if (scene.step !== undefined) {
        if (!(scene.step > 0) || !Number.isFinite(scene.step)) add('step must be positive')
        else if ((scene.max ?? top) / scene.step > 20) add('more than 20 axis steps')
      }
      if (scene.perIcon !== undefined && !(scene.perIcon > 0 && Number.isFinite(scene.perIcon)))
        add('perIcon must be positive')
      if (scene.kind === 'pictogram' && top / (scene.perIcon ?? 1) > 20)
        add('more than 20 icons in a row')
      if (scene.ask !== undefined) whole(scene.ask, 0, n - 1, 'ask')
      break
    }
    case 'table': {
      const cols = scene.header?.length ?? scene.rows[0]?.length ?? 0
      if (scene.rows.length < 1 || scene.rows.length > 10) add('1–10 rows')
      if (cols < 1 || cols > 8) add('1–8 columns')
      if (scene.rows.some((row) => row.length !== cols)) add('every row needs one cell per column')
      scene.header?.forEach((s) => text(s, 'header'))
      scene.rows.forEach((row) =>
        row.forEach((cell) =>
          typeof cell === 'number' ? value(cell, 'cell') : text(cell, 'cell'),
        ),
      )
      break
    }
    case 'chance': {
      scene.parts.forEach((p) => {
        natural(p.count, 'count')
        text(p.label, 'label')
        if (p.tone !== undefined && !TONES_D.includes(p.tone)) add('tone must be a, b, c or d')
      })
      most(scene.parts.length, 8, 'parts')
      const total = scene.parts.reduce((sum, p) => sum + p.count, 0)
      if (scene.kind === 'spinner') {
        if (total < 1) add('a spinner needs sectors')
        most(total, 24, 'sectors')
      } else if (scene.kind === 'urn') {
        if (total < 1) add('an urn needs balls')
        most(total, 30, 'balls')
      } else if (scene.faces) {
        const [lo, hi, max] = scene.kind === 'dice' ? [1, 6, 2] : [0, 1, 3]
        if (scene.faces.length < 1) add('faces must not be empty')
        most(scene.faces.length, max, scene.kind === 'dice' ? 'dice' : 'coins')
        scene.faces.forEach((f) => whole(f, lo, hi, 'face'))
      }
      break
    }
  }
}
