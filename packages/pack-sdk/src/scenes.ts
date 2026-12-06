/**
 * Scenes: declarative pictures and manipulatives (PLAN.md 7.5; catalog:
 * docs/authoring/scene-catalog.md). A generator never draws; it returns one of
 * these JSON objects and the trusted app renders it on screen and as SVG for
 * print. Every scene gets a generated text alternative (`describeScene`).
 *
 * Colours are tones ('a', 'b', 'c'), never colour values: the theme decides.
 * In boxes, cells and labels, `null` is an empty field and "?" the asked field
 * (drawn with a bold outline in tone a and read as "gesucht").
 */
import { formatNumber, NOTATION, rat, type Locale } from '@openmathesis/core'
import { checkSceneV3, SCENE_TYPES_V3, type SceneV3 } from './scenes-v3.ts'
import { describeSceneV3 } from './scenes-v3-describe.ts'

export * from './scenes-v3.ts'

export type Tone = 'a' | 'b' | 'c'

/** Options every scene has. */
export interface SceneBase {
  /**
   * The text alternative names only the picture, not the counts and values the item asks for
   * ("Zwanzigerfeld mit Plättchen"), so read-aloud never gives the answer away.
   */
  readonly conceal?: boolean
}

/** Zwanzigerfeld: two rows of ten, each split 5 + 5; counters fill row by row. */
export interface TwentyFrameScene extends SceneBase {
  readonly type: 'twenty-frame'
  readonly counters: readonly { readonly count: number; readonly tone: Tone }[]
  /** The last `crossedOut` counters are crossed out (taking away). */
  readonly crossedOut?: number
}

/** Number line or empty number line (Rechenstrich) with marks and jumps. */
export interface NumberLineScene extends SceneBase {
  readonly type: 'number-line'
  readonly min: number
  readonly max: number
  /** Distance between ticks; ignored when `empty` or with `fractions`. */
  readonly tick: number
  /** Label every n-th tick (1 = every tick); on a fraction scale whole numbers are always labelled. */
  readonly labelEvery: number
  /** Rechenstrich: no scale, only the marks and jumps. */
  readonly empty?: boolean
  /**
   * Fraction scale: ticks every 1/den between the whole numbers `min` and `max`, labelled "k/den"
   * (or as mixed numbers), whole numbers as whole numbers. Marks on the scale read as fractions.
   */
  readonly fractions?: { readonly den: number; readonly mixed?: boolean }
  /** A mark's `label` replaces its value; "?" is the asked mark. */
  readonly marks?: readonly { readonly at: number; readonly tone?: Tone; readonly label?: string }[]
  readonly jumps?: readonly {
    readonly from: number
    readonly to: number
    readonly label?: string
  }[]
}

/** Stellenwerttafel: columns by power of ten, e.g. [2, 1, 0] = H Z E, [0, -1, -2] = E z h. */
export interface PlaceValueTableScene extends SceneBase {
  readonly type: 'place-value-table'
  /** Powers of ten from 9 (Milliarden) to −6 (Millionstel). */
  readonly places: readonly number[]
  readonly rows: readonly {
    readonly digits: readonly (number | null)[]
    /** Operator shown before the row: '+', '−' or '=' (result row). */
    readonly op?: '+' | '−' | '='
  }[]
}

/** Base-ten blocks: hundreds plates, tens rods, unit cubes, in groups. */
export interface BaseTenBlocksScene extends SceneBase {
  readonly type: 'base-ten-blocks'
  readonly groups: readonly {
    readonly hundreds: number
    readonly tens: number
    readonly ones: number
    readonly tone?: Tone
  }[]
}

/** Fraction bars of equal length, one under the other. */
export interface FractionBarsScene extends SceneBase {
  readonly type: 'fraction-bars'
  readonly bars: readonly {
    readonly parts: number
    readonly shaded: number
    readonly tone?: Tone
    /** Text at the right end of the bar, usually the whole ("24 Fr."); "?" is asked. */
    readonly label?: string
  }[]
}

/** Balance scale with variable boxes and unit weights on both sides (equations). */
export interface BalanceScaleScene extends SceneBase {
  readonly type: 'balance-scale'
  readonly variable: string
  readonly left: { readonly x: number; readonly units: number }
  readonly right: { readonly x: number; readonly units: number }
}

/** Zahlenmauer: rows of bricks, bottom row first; each brick is the sum of the two below it. */
export interface NumberWallScene extends SceneBase {
  readonly type: 'number-wall'
  /** rows[0] is the bottom row with n bricks (2–5), rows[i] has n − i bricks; null = empty brick. */
  readonly rows: readonly (readonly (number | null)[])[]
  /** The asked brick, drawn with "?" whatever its value. */
  readonly ask?: { readonly row: number; readonly index: number }
}

/** Rechendreieck: three inner fields at the corners, three outer boxes on the sides. */
export interface ArithmeticTriangleScene extends SceneBase {
  readonly type: 'arithmetic-triangle'
  /** Corners: top, bottom left, bottom right; null = empty field. */
  readonly inner: readonly [number | null, number | null, number | null]
  /** Sides: left (top + bottom left), bottom (bottom left + bottom right), right (top + bottom right). */
  readonly outer: readonly [number | null, number | null, number | null]
  /** Inner fields as dot pictures in rows of five (0–20 dots) instead of digits. */
  readonly dots?: boolean
  /** The asked field, drawn with "?" whatever its value. */
  readonly ask?: { readonly place: 'inner' | 'outer'; readonly index: 0 | 1 | 2 }
}

/** Hundertertafel: numbers in rows of ten. */
export interface HundredChartScene extends SceneBase {
  readonly type: 'hundred-chart'
  /** First number: 1 for 1–100, 0 for 0–99, 101 for 101–200, 21 for a window from 21 on. */
  readonly start: number
  /** Rows shown (1–10, default 10): a window of the chart. */
  readonly rows?: number
  /** Coloured cells; a cell marked in two tones is split between them. */
  readonly marks?: readonly { readonly at: number; readonly tone?: Tone }[]
  /** Cells shown without their number. */
  readonly blank?: readonly number[]
  /** The cell with "?". */
  readonly ask?: number
}

/** Punktefeld / array: rows × cols dots with gaps after every five; squares for a hundred square. */
export interface DotFieldScene extends SceneBase {
  readonly type: 'dot-field'
  /** 1–20. */
  readonly rows: number
  /** 1–20. */
  readonly cols: number
  /** Filled row by row with these tones; the remaining cells are empty outlines. Default: all filled, tone a. */
  readonly fill?: readonly { readonly count: number; readonly tone: Tone }[]
  /** A split line after this many rows / columns (7 · 6 = 5 · 6 + 2 · 6). */
  readonly splitRow?: number
  readonly splitCol?: number
  /** Cells as adjacent squares (hundred square for percent) instead of dots. */
  readonly squares?: boolean
}

/** Rechteck / Malkreuz: a product split into parts (numbers or terms). */
export interface AreaModelScene extends SceneBase {
  readonly type: 'area-model'
  /** Parts of the first factor (down the side) and of the second (along the top): "20", "3", "x", "2a"; "?" asked. 1–4 each. */
  readonly rows: readonly string[]
  readonly cols: readonly string[]
  /** Proportional heights / widths (> 0, same length as rows / cols); equal sizes when absent. */
  readonly rowSizes?: readonly number[]
  readonly colSizes?: readonly number[]
  /** Products in the cells, row by row; null = empty, "?" = asked. Absent: all empty. */
  readonly cells?: readonly (readonly (string | null)[])[]
  /** Malkreuz layout: the times sign in the top-left corner and a grid of boxes, not a rectangle. */
  readonly cross?: boolean
}

/** Equal groups: plates with the same number of counters, plus loose counters (remainder, or before sharing). */
export interface EqualGroupsScene extends SceneBase {
  readonly type: 'equal-groups'
  /** Plates, 0–12. */
  readonly groups: number
  /** Counters on each plate, 0–12. */
  readonly each: number
  /** Counters beside the plates, 0–40. */
  readonly loose?: number
  readonly tone?: Tone
}

/** A node of a factor tree or Rechenbaum. */
export interface TreeNode {
  /** null = empty box, "?" = asked. */
  readonly label: string | null
  /** The operation that joins the children (Rechenbaum; a factor tree defaults to '·'). */
  readonly op?: '+' | '−' | '·' | ':'
  /** A framed box in this tone (primes in a factor tree). */
  readonly tone?: Tone
  /** None or two. */
  readonly children?: readonly TreeNode[]
}

/** Factor tree (root on top, branches down) or Rechenbaum (numbers on top, result at the bottom). */
export interface TreeScene extends SceneBase {
  readonly type: 'tree'
  readonly kind: 'factor' | 'calc'
  /** At most five levels. */
  readonly root: TreeNode
}

/** Written calculation on squared paper (Häuschenpapier): lines of characters, one per square. */
export interface ColumnCalcScene extends SceneBase {
  readonly type: 'column-calc'
  /** Squares across (1–20). */
  readonly width: number
  /** 1–16 lines, top to bottom. */
  readonly lines: readonly {
    /**
     * One character per square: digits, "+", "−", "·", ":", "=", "." or "," (both drawn as the
     * locale's decimal sign), " " (empty square) or "?" (asked).
     */
    readonly text: string
    /** Square (1-based from the left) where the text ends; default `width` (right-aligned). */
    readonly end?: number
    /** Small carry digits, drawn small in the lower part of the squares. */
    readonly small?: boolean
    /** A rule above this line (the result line). */
    readonly rule?: boolean
    /** Underlines the line in this tone. */
    readonly tone?: Tone
  }[]
}

/** Double number line or percent bar: two scales on one length (Fr. above, % below). */
export interface DoubleLineScene extends SceneBase {
  readonly type: 'double-line'
  /** Marks at a fraction (0–1) of the length, labelled above and below; null = empty box, "?" asked. */
  readonly marks: readonly {
    readonly at: number
    readonly top?: string | null
    readonly bottom?: string | null
    readonly tone?: Tone
  }[]
  /** Shade from 0 to this fraction of the length (tone a). */
  readonly shaded?: number
  /** Draw as a bar (Prozentstreifen) instead of two lines. */
  readonly bar?: boolean
  /** Units after the end of each scale, e.g. "Fr." and "%". */
  readonly topUnit?: string
  readonly bottomUnit?: string
}

/**
 * Pictures from the picture set (`@openmathesis/pictures`), by name, in a row:
 * "three cows and a pig". For young learners who barely read. `label` is the
 * text alternative in the prompt's locale, written by the generator (it knows
 * what the pictures mean), so `describeScene` stays a pure function.
 */
export interface PictureScene extends SceneBase {
  readonly type: 'picture'
  /** 1–6 entries; `count` (1–10, default 1) repeats a picture, at most 20 pictures in all. */
  readonly pictures: readonly { readonly picture: string; readonly count?: number }[]
  /** 1–200 characters, plain text. */
  readonly label: string
}

/** Fraction shape: a circle, rectangle or square cut into parts, some shaded. */
export interface FractionShapeScene extends SceneBase {
  readonly type: 'fraction-shape'
  /** Circle: sectors from 12 o'clock clockwise; rectangle and square: a grid, row by row. */
  readonly shape: 'circle' | 'rect' | 'square'
  /** 1–24. */
  readonly parts: number
  /** Indexes of the shaded parts. */
  readonly shaded: readonly number[]
  /** Unequal parts ("is this a third?"): relative sizes, one per part; rectangles become strips. */
  readonly sizes?: readonly number[]
  readonly tone?: Tone
}

export type Scene =
  | TwentyFrameScene
  | NumberLineScene
  | PlaceValueTableScene
  | BaseTenBlocksScene
  | FractionBarsScene
  | BalanceScaleScene
  | NumberWallScene
  | ArithmeticTriangleScene
  | HundredChartScene
  | DotFieldScene
  | AreaModelScene
  | EqualGroupsScene
  | TreeScene
  | ColumnCalcScene
  | DoubleLineScene
  | FractionShapeScene
  | PictureScene
  // Catalog v3 (phase 9): scenes-v3.ts.
  | SceneV3

export type SceneType = Scene['type']

export const SCENE_TYPES: readonly SceneType[] = [
  'twenty-frame',
  'number-line',
  'place-value-table',
  'base-ten-blocks',
  'fraction-bars',
  'balance-scale',
  'number-wall',
  'arithmetic-triangle',
  'hundred-chart',
  'dot-field',
  'area-model',
  'equal-groups',
  'tree',
  'column-calc',
  'double-line',
  'fraction-shape',
  'picture',
  ...SCENE_TYPES_V3,
]

/** The asked field in a box, cell or label. */
export const ASKED = '?'

/** Inner fields joined by each outer box of an arithmetic triangle: left, bottom, right. */
export const TRIANGLE_SIDES: readonly (readonly [number, number])[] = [
  [0, 1],
  [1, 2],
  [0, 2],
]

/** Pattern of a picture name (as in `@openmathesis/pictures`; the validator checks the set). */
const PICTURE_NAME = /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/

/** Characters allowed in a column-calc line. */
const COLUMN_CHARS = /^[0-9+−·:=.,? ]*$/

/** How a fraction scale shows a value: sign, whole part and fraction (num 0 for a whole number). */
export interface FractionLabel {
  readonly negative: boolean
  readonly whole: number
  readonly num: number
  readonly den: number
}

/**
 * The label of a value on a fraction number line: "3/4", "5/4" or, with `mixed`, "1 1/4"; whole
 * numbers stay whole. Undefined when the value is not a multiple of 1/den.
 */
export function fractionLabel(
  value: number,
  den: number,
  mixed = false,
): FractionLabel | undefined {
  const k = Math.round(value * den)
  if (Math.abs(k / den - value) > 1e-9) return undefined
  const a = Math.abs(k)
  const negative = k < 0
  if (a % den === 0) return { negative, whole: a / den, num: 0, den }
  if (mixed) return { negative, whole: Math.floor(a / den), num: a % den, den }
  return { negative, whole: 0, num: a, den }
}

const MAX_VALUE = 1e9
const MAX_TEXT = 12

/** Problems with a scene's data (negative counts, too many counters, …). */
export function checkScene(scene: Scene): string[] {
  const problems: string[] = []
  const add = (problem: string) => problems.push(`${scene.type}: ${problem}`)
  const natural = (n: number, what: string) => {
    if (!Number.isInteger(n) || n < 0) add(`${what} must be a natural number`)
  }
  const whole = (n: number | undefined, lo: number, hi: number, what: string) => {
    if (n === undefined) return
    if (!Number.isInteger(n) || n < lo || n > hi)
      add(`${what} must be a whole number from ${lo} to ${hi}`)
  }
  const value = (v: number | null, what: string) => {
    if (v !== null && (!Number.isFinite(v) || Math.abs(v) > MAX_VALUE))
      add(`${what} must be a number up to 10^9`)
  }
  const text = (s: string | null | undefined, what: string) => {
    if (s != null && s.length > MAX_TEXT) add(`${what} longer than ${MAX_TEXT} characters`)
  }
  const most = (n: number, max: number, what: string) => {
    if (n > max) add(`more than ${max} ${what}`)
  }
  const close = (a: number, b: number) =>
    Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b))

  switch (scene.type) {
    case 'twenty-frame': {
      scene.counters.forEach((c) => natural(c.count, 'count'))
      const total = scene.counters.reduce((sum, c) => sum + c.count, 0)
      if (total > 20) add('more than 20 counters')
      if ((scene.crossedOut ?? 0) > total) add('crosses out more than shown')
      break
    }
    case 'number-line': {
      if (!(scene.max > scene.min)) add('max must be above min')
      const f = scene.fractions
      if (f) whole(f.den, 1, 24, 'fractions.den')
      if (!scene.empty && f) {
        if (!Number.isInteger(scene.min) || !Number.isInteger(scene.max))
          add('min and max must be whole numbers on a fraction scale')
        else if ((scene.max - scene.min) * f.den > 200) add('more than 200 ticks')
      } else if (!scene.empty) {
        if (!(scene.tick > 0)) add('tick must be positive')
        if ((scene.max - scene.min) / scene.tick > 200) add('more than 200 ticks')
      }
      value(scene.min, 'min')
      value(scene.max, 'max')
      most(scene.marks?.length ?? 0, 40, 'marks')
      most(scene.jumps?.length ?? 0, 40, 'jumps')
      for (const m of scene.marks ?? []) {
        if (m.at < scene.min || m.at > scene.max) add('mark outside range')
        text(m.label, 'mark label')
      }
      for (const j of scene.jumps ?? []) {
        for (const at of [j.from, j.to]) {
          if (at < scene.min || at > scene.max) add('jump outside range')
        }
        text(j.label, 'jump label')
      }
      break
    }
    case 'place-value-table':
      if (scene.places.length < 1 || scene.places.length > 16) add('1–16 places')
      scene.places.forEach((p) => whole(p, -6, 9, 'place'))
      if (new Set(scene.places).size !== scene.places.length) add('places must differ')
      most(scene.rows.length, 16, 'rows')
      for (const row of scene.rows) {
        if (row.digits.length !== scene.places.length) add('row length')
        row.digits.forEach((d) => {
          if (d !== null && (!Number.isInteger(d) || d < 0 || d > 9)) add('digits are 0–9')
        })
      }
      break
    case 'base-ten-blocks':
      most(scene.groups.length, 6, 'groups')
      for (const g of scene.groups) {
        natural(g.hundreds, 'hundreds')
        natural(g.tens, 'tens')
        natural(g.ones, 'ones')
        most(g.hundreds, 20, 'hundreds in a group')
        most(g.tens, 50, 'tens in a group')
        most(g.ones, 50, 'ones in a group')
      }
      break
    case 'fraction-bars':
      most(scene.bars.length, 12, 'bars')
      for (const bar of scene.bars) {
        natural(bar.parts, 'parts')
        natural(bar.shaded, 'shaded')
        if (bar.parts < 1 || bar.parts > 60) add('1–60 parts')
        if (bar.shaded > bar.parts) add('more shaded than parts')
        text(bar.label, 'label')
      }
      break
    case 'balance-scale':
      for (const side of [scene.left, scene.right]) {
        natural(side.x, 'x')
        natural(side.units, 'units')
        value(side.x, 'x')
        value(side.units, 'units')
      }
      text(scene.variable, 'variable')
      break
    case 'number-wall': {
      const n = scene.rows[0]?.length ?? 0
      if (n < 2 || n > 5) add('2–5 bricks in the bottom row')
      else if (scene.rows.length !== n || scene.rows.some((row, i) => row.length !== n - i))
        add('each row must be one brick shorter, up to a single brick')
      scene.rows.forEach((row) => row.forEach((v) => value(v, 'brick')))
      scene.rows.forEach((row, r) => {
        if (r === 0) return
        row.forEach((v, i) => {
          const a = scene.rows[r - 1]?.[i]
          const b = scene.rows[r - 1]?.[i + 1]
          if (typeof v === 'number' && typeof a === 'number' && typeof b === 'number')
            if (!close(v, a + b)) add(`brick ${r}/${i} is not the sum of the two below`)
        })
      })
      if (scene.ask && scene.rows[scene.ask.row]?.[scene.ask.index] === undefined)
        add('asked brick outside the wall')
      break
    }
    case 'arithmetic-triangle': {
      if (scene.inner.length !== 3 || scene.outer.length !== 3)
        add('three inner and three outer fields')
      scene.inner.forEach((v) => value(v, 'inner field'))
      scene.outer.forEach((v) => value(v, 'outer field'))
      if (scene.dots) scene.inner.forEach((v) => v !== null && whole(v, 0, 20, 'dots'))
      TRIANGLE_SIDES.forEach(([p, q], i) => {
        const [o, a, b] = [scene.outer[i], scene.inner[p], scene.inner[q]]
        if (typeof o === 'number' && typeof a === 'number' && typeof b === 'number')
          if (!close(o, a + b)) add(`outer field ${i} is not the sum of its two corners`)
      })
      if (scene.ask) whole(scene.ask.index, 0, 2, 'ask.index')
      break
    }
    case 'hundred-chart': {
      const rows = scene.rows ?? 10
      whole(scene.start, 0, 1_000_000, 'start')
      if (scene.start % 10 > 1) add('start must end in 0 or 1')
      whole(rows, 1, 10, 'rows')
      const shown = (k: number) =>
        Number.isInteger(k) && k >= scene.start && k < scene.start + rows * 10
      most(scene.marks?.length ?? 0, 200, 'marks')
      if ((scene.marks ?? []).some((m) => !shown(m.at))) add('mark outside the chart')
      if ((scene.blank ?? []).some((k) => !shown(k))) add('blank cell outside the chart')
      if (scene.ask !== undefined && !shown(scene.ask)) add('asked cell outside the chart')
      break
    }
    case 'dot-field': {
      whole(scene.rows, 1, 20, 'rows')
      whole(scene.cols, 1, 20, 'cols')
      most(scene.fill?.length ?? 0, 6, 'fill entries')
      ;(scene.fill ?? []).forEach((f) => natural(f.count, 'count'))
      const filled = (scene.fill ?? []).reduce((sum, f) => sum + f.count, 0)
      if (filled > scene.rows * scene.cols) add('more filled than cells')
      whole(scene.splitRow, 1, scene.rows - 1, 'splitRow')
      whole(scene.splitCol, 1, scene.cols - 1, 'splitCol')
      break
    }
    case 'area-model': {
      if (scene.rows.length < 1 || scene.rows.length > 4) add('1–4 rows')
      if (scene.cols.length < 1 || scene.cols.length > 4) add('1–4 cols')
      for (const [sizes, parts, what] of [
        [scene.rowSizes, scene.rows, 'rowSizes'],
        [scene.colSizes, scene.cols, 'colSizes'],
      ] as const) {
        if (!sizes) continue
        if (sizes.length !== parts.length) add(`${what} must match the parts`)
        if (sizes.some((s) => !(s > 0) || !Number.isFinite(s))) add(`${what} must be positive`)
      }
      ;[...scene.rows, ...scene.cols].forEach((s) => text(s, 'part'))
      if (scene.cells) {
        if (
          scene.cells.length !== scene.rows.length ||
          scene.cells.some((row) => row.length !== scene.cols.length)
        )
          add('cells must be rows × cols')
        scene.cells.forEach((row) => row.forEach((c) => text(c, 'cell')))
      }
      break
    }
    case 'equal-groups':
      whole(scene.groups, 0, 12, 'groups')
      whole(scene.each, 0, 12, 'each')
      whole(scene.loose, 0, 40, 'loose')
      if (scene.groups === 0 && !scene.loose) add('nothing to show')
      break
    case 'tree': {
      const walk = (node: TreeNode, depth: number) => {
        if (depth > 5) {
          add('more than 5 levels')
          return
        }
        text(node.label, 'label')
        const kids = node.children ?? []
        if (kids.length !== 0 && kids.length !== 2) add('a node has 0 or 2 children')
        if (scene.kind === 'calc' && kids.length > 0 && !node.op) add('a joining node needs op')
        kids.forEach((k) => walk(k, depth + 1))
      }
      walk(scene.root, 1)
      break
    }
    case 'column-calc':
      whole(scene.width, 1, 20, 'width')
      if (scene.lines.length < 1 || scene.lines.length > 16) add('1–16 lines')
      for (const line of scene.lines) {
        if (!COLUMN_CHARS.test(line.text)) add(`unknown character in "${line.text}"`)
        whole(line.end, 1, scene.width, 'end')
        if ([...line.text].length > (line.end ?? scene.width)) add(`"${line.text}" does not fit`)
      }
      break
    case 'double-line':
      most(scene.marks.length, 12, 'marks')
      for (const m of scene.marks) {
        if (!(m.at >= 0 && m.at <= 1)) add('mark outside 0–1')
        text(m.top, 'label')
        text(m.bottom, 'label')
      }
      if (scene.shaded !== undefined && !(scene.shaded >= 0 && scene.shaded <= 1))
        add('shaded outside 0–1')
      text(scene.topUnit, 'unit')
      text(scene.bottomUnit, 'unit')
      break
    case 'fraction-shape':
      whole(scene.parts, 1, 24, 'parts')
      if (scene.shaded.some((i) => !Number.isInteger(i) || i < 0 || i >= scene.parts))
        add('shaded part outside the shape')
      if (new Set(scene.shaded).size !== scene.shaded.length) add('a part is shaded twice')
      if (scene.sizes) {
        if (scene.sizes.length !== scene.parts) add('one size per part')
        if (scene.sizes.some((s) => !(s > 0) || !Number.isFinite(s))) add('sizes must be positive')
      }
      break
    case 'picture': {
      // Pack data is untrusted JSON: check the shape, not only the type.
      const pictures: PictureScene['pictures'] = Array.isArray(scene.pictures) ? scene.pictures : []
      if (pictures.length < 1) add('no pictures')
      most(pictures.length, 6, 'entries')
      let total = 0
      for (const entry of pictures) {
        const name: unknown = entry?.picture
        if (typeof name !== 'string' || !PICTURE_NAME.test(name))
          add(`"${String(name)}" is not a picture name`)
        whole(entry.count, 1, 10, 'count')
        total += entry.count ?? 1
      }
      most(total, 20, 'pictures')
      if (typeof scene.label !== 'string' || scene.label.trim() === '') add('label is missing')
      else if (scene.label.length > 200) add('label longer than 200 characters')
      else if (/[$\n]/.test(scene.label)) add('label must be plain text (no $ or line break)')
      break
    }
    default:
      checkSceneV3(scene, { add, natural, whole, value, text, most })
  }
  return [...new Set(problems)]
}

// Text alternatives ------------------------------------------------------------------

type Pair = [string, string]

/** German says Zahlengerade once the line reaches below zero, Zahlenstrahl from zero on. */
const deLine = (range: Pair): string =>
  `${/^[−-]/.test(range[0]) ? 'Zahlengerade' : 'Zahlenstrahl'} von ${range[0]} bis ${range[1]}`

/** Words and sentence patterns of one locale. Romansh is AI-written and unreviewed (gate G4). */
type Describe = {
  and: string
  /** ": " and "; " (French: U+00A0 before the colon, U+202F before the semicolon). */
  colon: string
  semi: string
  empty: string
  asked: string
  /** A picture scene with `conceal`. */
  pictureHidden: string
  twentyFrame(groups: number[], crossed: number): string
  twentyFrameHidden(crossed: boolean): string
  numberLine(range: Pair | null, marks: string[], jumps: Pair[]): string
  numberLineHidden(range: Pair | null, marks: number, jumps: number): string
  placeValue(places: string[], rows: string[]): string
  placeValueHidden(places: string[]): string
  blocks(groups: [number, number, number][]): string
  blocksHidden: string
  fractionBars(bars: [number, number, string | undefined][]): string
  fractionBarsHidden: string
  balance(left: string, right: string): string
  balanceHidden: string
  /** "Zahlenmauer mit 3 Reihen", "von unten nach oben". */
  wall(rows: number): string
  bottomUp: string
  /** Triangle: name, inside, top, bottom left, bottom right, outside, left, bottom, right. */
  triangle: [string, string, string, string, string, string, string, string, string]
  dots(n: number): string
  withDots: string
  chart(range: Pair | null, rows: number): string
  /** Tone words for marked cells; `marked` when the chart uses one tone. */
  cellTones: Record<Tone, string>
  marked: string
  blankCells: string
  cell(row: number, col: number): string
  chartHidden(marked: boolean, blank: boolean): string
  dotField(
    squares: boolean,
    rows: number,
    cols: number,
    fill: [Tone | 'empty', number][],
    split: [number, number],
  ): string
  dotFieldHidden(squares: boolean, split: boolean): string
  /** Rectangle and Malkreuz names, "mal", "Felder", "2 mal 3" in the concealed form. */
  area: [string, string]
  times: string
  cells: string
  by: string
  groups(groups: number, each: number, loose: number): string
  groupsHidden(groups: boolean, filled: boolean, loose: boolean): string
  /** Factor tree and Rechenbaum. */
  tree: [string, string]
  /** Written calculation, the rule, carries. */
  column: [string, string, string]
  /** Percent bar and double number line. */
  doubleLine: [string, string]
  corresponds: string
  shadedTo(x: string): string
  partlyShaded: string
  shape(shape: FractionShapeScene['shape'], parts: number, equal: boolean, shaded: number): string
  shapeHidden(shape: FractionShapeScene['shape'], shaded: boolean): string
  placeNames: Record<number, string>
}

const join = (items: string[], and: string): string =>
  items.length <= 1 ? (items[0] ?? '') : `${items.slice(0, -1).join(', ')} ${and} ${items.at(-1)}`

/** "1 box", "3 boxes". */
const count = (n: number, one: string, many: string): string => `${n} ${n === 1 ? one : many}`

/** French and Italian count 0 and 1 in the singular. */
const countFr = (n: number, one: string, many: string): string => `${n} ${n < 2 ? one : many}`

/** " mit a und b" from the parts that are there, or "". */
const withParts = (parts: string[], word: string, and: string): string => {
  const present = parts.filter(Boolean)
  return present.length ? ` ${word} ${present.join(` ${and} `)}` : ''
}

/** Hundreds, tens and ones of a block group, leaving out empty places ("0" when all are empty). */
const placeParts = (
  [h, t, o]: [number, number, number],
  names: [[string, string], [string, string], [string, string]],
  and: string,
): string =>
  join(
    [h, t, o].flatMap((n, i) => (n ? [count(n, names[i]![0], names[i]![1])] : [])),
    and,
  ) || '0'

const DESCRIBE: Record<Locale, Describe> = {
  'de-CH': {
    and: 'und',
    colon: ': ',
    semi: '; ',
    empty: 'leer',
    asked: 'gesucht',
    pictureHidden: 'ein Bild',
    twentyFrame: (g, c) =>
      `Zwanzigerfeld mit ${join(g.map(String), 'und')} Plättchen` +
      (c ? `, davon ${c} durchgestrichen` : ''),
    twentyFrameHidden: (c) => 'Zwanzigerfeld mit Plättchen' + (c ? ', einige durchgestrichen' : ''),
    numberLine: (range, marks, jumps) =>
      (range ? deLine(range) : 'Rechenstrich') +
      (marks.length ? `, markiert: ${marks.join(', ')}` : '') +
      (jumps.length ? `, Sprünge: ${jumps.map(([a, b]) => `von ${a} nach ${b}`).join(', ')}` : ''),
    numberLineHidden: (range, marks, jumps) =>
      (range ? deLine(range) : 'Rechenstrich') +
      withParts(
        [
          marks === 1 ? 'einem markierten Punkt' : marks ? 'markierten Punkten' : '',
          jumps === 1 ? 'einem Sprung' : jumps ? 'Sprüngen' : '',
        ],
        'mit',
        'und',
      ),
    placeValue: (places, rows) => `Stellenwerttafel mit ${places.join(', ')}: ${rows.join('; ')}`,
    placeValueHidden: (places) => `Stellenwerttafel mit ${places.join(', ')}`,
    blocks: (g) =>
      `Zehnersystem-Material: ${join(
        g.map((p) =>
          placeParts(
            p,
            [
              ['Hunderter', 'Hunderter'],
              ['Zehner', 'Zehner'],
              ['Einer', 'Einer'],
            ],
            'und',
          ),
        ),
        'und',
      )}`,
    blocksHidden: 'Zehnersystem-Material',
    fractionBars: (b) =>
      `Bruchstreifen: ${b
        .map(([p, s, l]) => `${s} von ${p} Teilen gefärbt` + (l ? ` (Ganzes: ${l})` : ''))
        .join('; ')}`,
    fractionBarsHidden: 'Bruchstreifen mit gefärbten Teilen',
    balance: (l, r) => `Waage im Gleichgewicht: links ${l}, rechts ${r}`,
    balanceHidden: 'Waage im Gleichgewicht mit Kisten und Gewichten',
    wall: (n) => `Zahlenmauer mit ${n} Reihen`,
    bottomUp: 'von unten nach oben',
    triangle: [
      'Rechendreieck',
      'innen',
      'oben',
      'links unten',
      'rechts unten',
      'aussen',
      'links',
      'unten',
      'rechts',
    ],
    dots: (n) => count(n, 'Punkt', 'Punkte'),
    withDots: 'mit Punkten',
    chart: (range, rows) =>
      range
        ? `Hundertertafel von ${range[0]} bis ${range[1]}`
        : `Hundertertafel mit ${count(rows, 'Reihe', 'Reihen')}`,
    cellTones: { a: 'ausgemalt', b: 'gestreift', c: 'gepunktet' },
    marked: 'markiert',
    blankCells: 'leer',
    cell: (r, c) => `Reihe ${r} Spalte ${c}`,
    chartHidden: (marked, blank) =>
      withParts([marked ? 'markierten' : '', blank ? 'leeren' : ''], 'mit', 'und') +
      (marked || blank ? ' Feldern' : ''),
    dotField: (squares, rows, cols, fill, [sr, sc]) =>
      `${squares ? 'Quadratraster' : 'Punktefeld'} mit ${count(rows, 'Reihe', 'Reihen')} zu ` +
      (squares ? count(cols, 'Quadrat', 'Quadraten') : count(cols, 'Punkt', 'Punkten')) +
      (fill.length
        ? `, davon ${join(
            fill.map(
              ([t, c]) =>
                `${c} ${t === 'empty' ? 'leer' : { a: 'ausgemalt', b: 'gestreift', c: 'gepunktet' }[t]}`,
            ),
            'und',
          )}`
        : '') +
      (sr ? `, Trennlinie nach ${count(sr, 'Reihe', 'Reihen')}` : '') +
      (sc ? `, Trennlinie nach ${count(sc, 'Spalte', 'Spalten')}` : ''),
    dotFieldHidden: (squares, split) =>
      (squares ? 'Quadratraster' : 'Punktefeld') + (split ? ' mit Trennlinie' : ''),
    area: ['Rechteck', 'Malkreuz'],
    times: 'mal',
    cells: 'Felder',
    by: 'mal',
    groups: (g, e, l) =>
      [
        g === 0
          ? ''
          : e === 0
            ? count(g, 'leerer Teller', 'leere Teller')
            : `${count(g, 'Teller', 'Teller')} mit ${g > 1 ? 'je ' : ''}${e} Plättchen`,
        l === 0
          ? ''
          : g === 0
            ? `${l} Plättchen`
            : `dazu ${count(l, 'einzelnes', 'einzelne')} Plättchen`,
      ]
        .filter(Boolean)
        .join(', '),
    groupsHidden: (g, filled, loose) =>
      !g
        ? 'Plättchen'
        : filled
          ? 'Teller mit Plättchen' + (loose ? ', dazu einzelne Plättchen' : '')
          : 'Leere Teller' + (loose ? ' und Plättchen' : ''),
    tree: ['Faktorbaum', 'Rechenbaum'],
    column: ['Schriftliche Rechnung', 'Strich', 'Übertrag'],
    doubleLine: ['Prozentstreifen', 'Doppelter Zahlenstrahl'],
    corresponds: 'entspricht',
    shadedTo: (x) => `gefärbt bis ${x}`,
    partlyShaded: 'teilweise gefärbt',
    shape: (shape, p, equal, s) => {
      const name = { circle: 'Kreis', rect: 'Rechteck', square: 'Quadrat' }[shape]
      return p === 1
        ? `${name}, ungeteilt${s ? ', gefärbt' : ''}`
        : `${name}, in ${p} ${equal ? 'gleiche' : 'ungleiche'} Teile geteilt, davon ${s} gefärbt`
    },
    shapeHidden: (shape, s) =>
      `${{ circle: 'Kreis', rect: 'Rechteck', square: 'Quadrat' }[shape]}, in Teile geteilt` +
      (s ? ', teilweise gefärbt' : ''),
    placeNames: {
      9: 'Milliarden',
      8: 'Hundertmillionen',
      7: 'Zehnmillionen',
      6: 'Millionen',
      5: 'Hunderttausender',
      4: 'Zehntausender',
      3: 'Tausender',
      2: 'Hunderter',
      1: 'Zehner',
      0: 'Einer',
      [-1]: 'Zehntel',
      [-2]: 'Hundertstel',
      [-3]: 'Tausendstel',
      [-4]: 'Zehntausendstel',
      [-5]: 'Hunderttausendstel',
      [-6]: 'Millionstel',
    },
  },
  'fr-CH': {
    and: 'et',
    colon: '\u00a0: ',
    semi: '\u202f; ',
    empty: 'vide',
    asked: 'à trouver',
    pictureHidden: 'une image',
    twentyFrame: (g, c) =>
      `Cadre de vingt avec ${join(g.map(String), 'et')} ${g.reduce((a, b) => a + b, 0) === 1 ? 'jeton' : 'jetons'}` +
      (c ? `, dont ${c} ${c === 1 ? 'barré' : 'barrés'}` : ''),
    twentyFrameHidden: (c) => 'Cadre de vingt avec des jetons' + (c ? ', certains barrés' : ''),
    numberLine: (range, marks, jumps) =>
      (range ? `Droite numérique de ${range[0]} à ${range[1]}` : 'Droite numérique vide') +
      (marks.length ? `, marqués\u00a0: ${marks.join(', ')}` : '') +
      (jumps.length ? `, sauts\u00a0: ${jumps.map(([a, b]) => `de ${a} à ${b}`).join(', ')}` : ''),
    numberLineHidden: (range, marks, jumps) =>
      (range ? `Droite numérique de ${range[0]} à ${range[1]}` : 'Droite numérique vide') +
      withParts(
        [
          marks === 1 ? 'un point marqué' : marks ? 'des points marqués' : '',
          jumps === 1 ? 'un saut' : jumps ? 'des sauts' : '',
        ],
        'avec',
        'et',
      ),
    placeValue: (places, rows) =>
      `Tableau de numération avec ${places.join(', ')}\u00a0: ${rows.join('\u202f; ')}`,
    placeValueHidden: (places) => `Tableau de numération avec ${places.join(', ')}`,
    blocks: (g) =>
      `Matériel en base dix\u00a0: ${join(
        g.map((p) =>
          placeParts(
            p,
            [
              ['centaine', 'centaines'],
              ['dizaine', 'dizaines'],
              ['unité', 'unités'],
            ],
            'et',
          ),
        ),
        'et',
      )}`,
    blocksHidden: 'Matériel en base dix',
    fractionBars: (b) =>
      `Bandes de fractions\u00a0: ${b
        .map(
          ([p, s, l]) =>
            `${s} ${s < 2 ? 'part colorée' : 'parts colorées'} sur ${p}` +
            (l ? ` (le tout\u00a0: ${l})` : ''),
        )
        .join('\u202f; ')}`,
    fractionBarsHidden: 'Bandes de fractions avec des parts colorées',
    balance: (l, r) => `Balance en équilibre\u00a0: à gauche ${l}, à droite ${r}`,
    balanceHidden: 'Balance en équilibre avec des boîtes et des poids',
    wall: (n) => `Mur de nombres de ${n} rangées`,
    bottomUp: 'de bas en haut',
    triangle: [
      'Triangle de calcul',
      'à l’intérieur',
      'en haut',
      'en bas à gauche',
      'en bas à droite',
      'à l’extérieur',
      'à gauche',
      'en bas',
      'à droite',
    ],
    dots: (n) => countFr(n, 'point', 'points'),
    withDots: 'avec des points',
    chart: (range, rows) =>
      range
        ? `Tableau des nombres de ${range[0]} à ${range[1]}`
        : `Tableau des nombres, ${countFr(rows, 'ligne', 'lignes')}`,
    cellTones: { a: 'cases pleines', b: 'cases hachurées', c: 'cases pointillées' },
    marked: 'marqués',
    blankCells: 'cases vides',
    cell: (r, c) => `ligne ${r} colonne ${c}`,
    chartHidden: (marked, blank) =>
      withParts([marked ? 'des cases marquées' : '', blank ? 'des cases vides' : ''], 'avec', 'et'),
    dotField: (squares, rows, cols, fill, [sr, sc]) =>
      `${squares ? 'Grille' : 'Champ de points'} de ${countFr(rows, 'rangée', 'rangées')} de ` +
      (squares ? countFr(cols, 'carré', 'carrés') : countFr(cols, 'point', 'points')) +
      (fill.length
        ? `, dont ${join(
            fill.map(([t, c]) => {
              const words: Record<Tone | 'empty', [string, string]> = {
                a: ['plein', 'pleins'],
                b: ['hachuré', 'hachurés'],
                c: ['pointillé', 'pointillés'],
                empty: ['vide', 'vides'],
              }
              return countFr(c, ...words[t])
            }),
            'et',
          )}`
        : '') +
      (sr ? `, trait de séparation après ${countFr(sr, 'rangée', 'rangées')}` : '') +
      (sc ? `, trait de séparation après ${countFr(sc, 'colonne', 'colonnes')}` : ''),
    dotFieldHidden: (squares, split) =>
      (squares ? 'Grille' : 'Champ de points') + (split ? ' avec un trait de séparation' : ''),
    area: ['Rectangle', 'Croix de multiplication'],
    times: 'fois',
    cells: 'cases',
    by: 'sur',
    groups: (g, e, l) =>
      [
        g === 0
          ? ''
          : e === 0
            ? countFr(g, 'assiette vide', 'assiettes vides')
            : `${countFr(g, 'assiette', 'assiettes')} avec ${countFr(e, 'jeton', 'jetons')}${g > 1 ? ' chacune' : ''}`,
        l === 0
          ? ''
          : g === 0
            ? countFr(l, 'jeton', 'jetons')
            : `et ${countFr(l, 'jeton', 'jetons')} à part`,
      ]
        .filter(Boolean)
        .join(', '),
    groupsHidden: (g, filled, loose) =>
      !g
        ? 'Jetons'
        : filled
          ? 'Assiettes avec des jetons' + (loose ? ', et des jetons à part' : '')
          : 'Assiettes vides' + (loose ? ' et jetons' : ''),
    tree: ['Arbre des facteurs', 'Arbre de calcul'],
    column: ['Calcul écrit', 'trait', 'retenues'],
    doubleLine: ['Barre de pourcentage', 'Double droite numérique'],
    corresponds: 'correspond à',
    shadedTo: (x) => `colorée jusqu’à ${x}`,
    partlyShaded: 'partiellement colorée',
    shape: (shape, p, equal, s) => {
      const name = { circle: 'Cercle', rect: 'Rectangle', square: 'Carré' }[shape]
      return p === 1
        ? `${name} non partagé${s ? ', coloré' : ''}`
        : `${name} partagé en ${p} parts ${equal ? 'égales' : 'inégales'}, dont ${s} ${s < 2 ? 'colorée' : 'colorées'}`
    },
    shapeHidden: (shape, s) =>
      `${{ circle: 'Cercle', rect: 'Rectangle', square: 'Carré' }[shape]} partagé en parts` +
      (s ? ', certaines colorées' : ''),
    placeNames: {
      9: 'milliards',
      8: 'centaines de millions',
      7: 'dizaines de millions',
      6: 'millions',
      5: 'centaines de mille',
      4: 'dizaines de mille',
      3: 'milliers',
      2: 'centaines',
      1: 'dizaines',
      0: 'unités',
      [-1]: 'dixièmes',
      [-2]: 'centièmes',
      [-3]: 'millièmes',
      [-4]: 'dix-millièmes',
      [-5]: 'cent-millièmes',
      [-6]: 'millionièmes',
    },
  },
  'it-CH': {
    and: 'e',
    colon: ': ',
    semi: '; ',
    empty: 'vuoto',
    asked: 'da trovare',
    pictureHidden: 'un’immagine',
    twentyFrame: (g, c) =>
      `Tabella del venti con ${join(g.map(String), 'e')} ${g.reduce((a, b) => a + b, 0) === 1 ? 'gettone' : 'gettoni'}` +
      (c ? `, di cui ${c} ${c === 1 ? 'barrato' : 'barrati'}` : ''),
    twentyFrameHidden: (c) => 'Tabella del venti con gettoni' + (c ? ', alcuni barrati' : ''),
    numberLine: (range, marks, jumps) =>
      (range ? `Retta dei numeri da ${range[0]} a ${range[1]}` : 'Retta dei numeri vuota') +
      (marks.length ? `, segnati: ${marks.join(', ')}` : '') +
      (jumps.length ? `, salti: ${jumps.map(([a, b]) => `da ${a} a ${b}`).join(', ')}` : ''),
    numberLineHidden: (range, marks, jumps) =>
      (range ? `Retta dei numeri da ${range[0]} a ${range[1]}` : 'Retta dei numeri vuota') +
      withParts(
        [
          marks === 1 ? 'un punto segnato' : marks ? 'punti segnati' : '',
          jumps === 1 ? 'un salto' : jumps ? 'salti' : '',
        ],
        'con',
        'e',
      ),
    placeValue: (places, rows) =>
      `Tabella dei valori posizionali con ${places.join(', ')}: ${rows.join('; ')}`,
    placeValueHidden: (places) => `Tabella dei valori posizionali con ${places.join(', ')}`,
    blocks: (g) =>
      `Materiale in base dieci: ${join(
        g.map((p) =>
          placeParts(
            p,
            [
              ['centinaio', 'centinaia'],
              ['decina', 'decine'],
              ['unità', 'unità'],
            ],
            'e',
          ),
        ),
        'e',
      )}`,
    blocksHidden: 'Materiale in base dieci',
    fractionBars: (b) =>
      `Strisce delle frazioni: ${b
        .map(
          ([p, s, l]) =>
            `${s} ${s === 1 ? 'parte colorata' : 'parti colorate'} su ${p}` +
            (l ? ` (l’intero: ${l})` : ''),
        )
        .join('; ')}`,
    fractionBarsHidden: 'Strisce delle frazioni con parti colorate',
    balance: (l, r) => `Bilancia in equilibrio: a sinistra ${l}, a destra ${r}`,
    balanceHidden: 'Bilancia in equilibrio con scatole e pesi',
    wall: (n) => `Muro di numeri con ${n} file`,
    bottomUp: 'dal basso in alto',
    triangle: [
      'Triangolo di calcolo',
      'dentro',
      'in alto',
      'in basso a sinistra',
      'in basso a destra',
      'fuori',
      'a sinistra',
      'in basso',
      'a destra',
    ],
    dots: (n) => count(n, 'punto', 'punti'),
    withDots: 'con punti',
    chart: (range, rows) =>
      range
        ? `Tabella del cento da ${range[0]} a ${range[1]}`
        : `Tabella del cento, ${count(rows, 'riga', 'righe')}`,
    cellTones: { a: 'caselle piene', b: 'caselle a righe', c: 'caselle a puntini' },
    marked: 'segnati',
    blankCells: 'caselle vuote',
    cell: (r, c) => `riga ${r} colonna ${c}`,
    chartHidden: (marked, blank) =>
      withParts([marked ? 'caselle segnate' : '', blank ? 'caselle vuote' : ''], 'con', 'e'),
    dotField: (squares, rows, cols, fill, [sr, sc]) =>
      `${squares ? 'Griglia' : 'Campo di punti'} con ${count(rows, 'riga', 'righe')} da ` +
      (squares ? count(cols, 'quadretto', 'quadretti') : count(cols, 'punto', 'punti')) +
      (fill.length
        ? `, di cui ${join(
            fill.map(([t, c]) => {
              const words: Record<Tone | 'empty', [string, string]> = {
                a: ['pieno', 'pieni'],
                b: ['a righe', 'a righe'],
                c: ['a puntini', 'a puntini'],
                empty: ['vuoto', 'vuoti'],
              }
              return count(c, ...words[t])
            }),
            'e',
          )}`
        : '') +
      (sr ? `, linea dopo ${count(sr, 'riga', 'righe')}` : '') +
      (sc ? `, linea dopo ${count(sc, 'colonna', 'colonne')}` : ''),
    dotFieldHidden: (squares, split) =>
      (squares ? 'Griglia' : 'Campo di punti') + (split ? ' con una linea di separazione' : ''),
    area: ['Rettangolo', 'Croce della moltiplicazione'],
    times: 'per',
    cells: 'caselle',
    by: 'per',
    groups: (g, e, l) =>
      [
        g === 0
          ? ''
          : e === 0
            ? count(g, 'piatto vuoto', 'piatti vuoti')
            : `${count(g, 'piatto', 'piatti')} con ${count(e, 'gettone', 'gettoni')}${g > 1 ? ' ciascuno' : ''}`,
        l === 0
          ? ''
          : g === 0
            ? count(l, 'gettone', 'gettoni')
            : `e ${count(l, 'gettone sparso', 'gettoni sparsi')}`,
      ]
        .filter(Boolean)
        .join(', '),
    groupsHidden: (g, filled, loose) =>
      !g
        ? 'Gettoni'
        : filled
          ? 'Piatti con gettoni' + (loose ? ', e gettoni sparsi' : '')
          : 'Piatti vuoti' + (loose ? ' e gettoni' : ''),
    tree: ['Albero dei fattori', 'Albero di calcolo'],
    column: ['Calcolo scritto', 'linea', 'riporti'],
    doubleLine: ['Striscia delle percentuali', 'Doppia retta dei numeri'],
    corresponds: 'corrisponde a',
    shadedTo: (x) => `colorata fino a ${x}`,
    partlyShaded: 'in parte colorata',
    shape: (shape, p, equal, s) => {
      const name = { circle: 'Cerchio', rect: 'Rettangolo', square: 'Quadrato' }[shape]
      return p === 1
        ? `${name} non diviso${s ? ', colorato' : ''}`
        : `${name} diviso in ${p} parti ${equal ? 'uguali' : 'disuguali'}, di cui ${s} ${s === 1 ? 'colorata' : 'colorate'}`
    },
    shapeHidden: (shape, s) =>
      `${{ circle: 'Cerchio', rect: 'Rettangolo', square: 'Quadrato' }[shape]} diviso in parti` +
      (s ? ', alcune colorate' : ''),
    placeNames: {
      9: 'miliardi',
      8: 'centinaia di milioni',
      7: 'decine di milioni',
      6: 'milioni',
      5: 'centinaia di migliaia',
      4: 'decine di migliaia',
      3: 'migliaia',
      2: 'centinaia',
      1: 'decine',
      0: 'unità',
      [-1]: 'decimi',
      [-2]: 'centesimi',
      [-3]: 'millesimi',
      [-4]: 'decimillesimi',
      [-5]: 'centomillesimi',
      [-6]: 'milionesimi',
    },
  },
  en: {
    and: 'and',
    colon: ': ',
    semi: '; ',
    empty: 'empty',
    asked: 'to find',
    pictureHidden: 'a picture',
    twentyFrame: (g, c) =>
      `Twenty frame with ${join(g.map(String), 'and')} ${g.reduce((a, b) => a + b, 0) === 1 ? 'counter' : 'counters'}` +
      (c ? `, ${c} of them crossed out` : ''),
    twentyFrameHidden: (c) => 'Twenty frame with counters' + (c ? ', some crossed out' : ''),
    numberLine: (range, marks, jumps) =>
      (range ? `Number line from ${range[0]} to ${range[1]}` : 'Empty number line') +
      (marks.length ? `, marked: ${marks.join(', ')}` : '') +
      (jumps.length ? `, jumps: ${jumps.map(([a, b]) => `from ${a} to ${b}`).join(', ')}` : ''),
    numberLineHidden: (range, marks, jumps) =>
      (range ? `Number line from ${range[0]} to ${range[1]}` : 'Empty number line') +
      withParts(
        [
          marks === 1 ? 'a marked point' : marks ? 'marked points' : '',
          jumps === 1 ? 'a jump' : jumps ? 'jumps' : '',
        ],
        'with',
        'and',
      ),
    placeValue: (places, rows) => `Place value chart with ${places.join(', ')}: ${rows.join('; ')}`,
    placeValueHidden: (places) => `Place value chart with ${places.join(', ')}`,
    blocks: (g) =>
      `Base-ten blocks: ${join(
        g.map((p) =>
          placeParts(
            p,
            [
              ['hundred', 'hundreds'],
              ['ten', 'tens'],
              ['one', 'ones'],
            ],
            'and',
          ),
        ),
        'and',
      )}`,
    blocksHidden: 'Base-ten blocks',
    fractionBars: (b) =>
      `Fraction bars: ${b
        .map(([p, s, l]) => `${s} of ${p} parts shaded` + (l ? ` (whole: ${l})` : ''))
        .join('; ')}`,
    fractionBarsHidden: 'Fraction bars with shaded parts',
    balance: (l, r) => `Balanced scale: left ${l}, right ${r}`,
    balanceHidden: 'Balanced scale with boxes and weights',
    wall: (n) => `Number wall with ${n} rows`,
    bottomUp: 'bottom to top',
    triangle: [
      'Arithmetic triangle',
      'inside',
      'top',
      'bottom left',
      'bottom right',
      'outside',
      'left',
      'bottom',
      'right',
    ],
    dots: (n) => count(n, 'dot', 'dots'),
    withDots: 'with dots',
    chart: (range, rows) =>
      range
        ? `Hundred chart from ${range[0]} to ${range[1]}`
        : `Hundred chart, ${count(rows, 'row', 'rows')}`,
    cellTones: { a: 'filled', b: 'striped', c: 'dotted' },
    marked: 'marked',
    blankCells: 'empty',
    cell: (r, c) => `row ${r} column ${c}`,
    chartHidden: (marked, blank) =>
      withParts([marked ? 'marked' : '', blank ? 'empty' : ''], 'with', 'and') +
      (marked || blank ? ' cells' : ''),
    dotField: (squares, rows, cols, fill, [sr, sc]) =>
      `${squares ? 'Grid' : 'Dot field'} with ${count(rows, 'row', 'rows')} of ` +
      (squares ? count(cols, 'square', 'squares') : count(cols, 'dot', 'dots')) +
      (fill.length
        ? `, ${join(
            fill.map(
              ([t, c]) => `${c} ${{ a: 'filled', b: 'striped', c: 'dotted', empty: 'empty' }[t]}`,
            ),
            'and',
          )}`
        : '') +
      (sr ? `, split after ${count(sr, 'row', 'rows')}` : '') +
      (sc ? `, split after ${count(sc, 'column', 'columns')}` : ''),
    dotFieldHidden: (squares, split) =>
      (squares ? 'Grid' : 'Dot field') + (split ? ' with a split line' : ''),
    area: ['Rectangle', 'Multiplication cross'],
    times: 'times',
    cells: 'cells',
    by: 'by',
    groups: (g, e, l) =>
      [
        g === 0
          ? ''
          : e === 0
            ? count(g, 'empty plate', 'empty plates')
            : `${count(g, 'plate', 'plates')} with ${count(e, 'counter', 'counters')}${g > 1 ? ' each' : ''}`,
        l === 0
          ? ''
          : g === 0
            ? count(l, 'counter', 'counters')
            : `and ${count(l, 'loose counter', 'loose counters')}`,
      ]
        .filter(Boolean)
        .join(', '),
    groupsHidden: (g, filled, loose) =>
      !g
        ? 'Counters'
        : filled
          ? 'Plates with counters' + (loose ? ', and loose counters' : '')
          : 'Empty plates' + (loose ? ' and counters' : ''),
    tree: ['Factor tree', 'Calculation tree'],
    column: ['Written calculation', 'line', 'carries'],
    doubleLine: ['Percent bar', 'Double number line'],
    corresponds: 'matches',
    shadedTo: (x) => `shaded up to ${x}`,
    partlyShaded: 'partly shaded',
    shape: (shape, p, equal, s) => {
      const name = { circle: 'Circle', rect: 'Rectangle', square: 'Square' }[shape]
      return p === 1
        ? `${name}, not cut${s ? ', shaded' : ''}`
        : `${name} cut into ${p} ${equal ? 'equal' : 'unequal'} parts, ${s} shaded`
    },
    shapeHidden: (shape, s) =>
      `${{ circle: 'Circle', rect: 'Rectangle', square: 'Square' }[shape]} cut into parts` +
      (s ? ', some shaded' : ''),
    placeNames: {
      9: 'billions',
      8: 'hundred millions',
      7: 'ten millions',
      6: 'millions',
      5: 'hundred thousands',
      4: 'ten thousands',
      3: 'thousands',
      2: 'hundreds',
      1: 'tens',
      0: 'ones',
      [-1]: 'tenths',
      [-2]: 'hundredths',
      [-3]: 'thousandths',
      [-4]: 'ten-thousandths',
      [-5]: 'hundred-thousandths',
      [-6]: 'millionths',
    },
  },
  // Romansh texts are AI-written and unreviewed (gate G4).
  rm: {
    and: 'e',
    colon: ': ',
    semi: '; ',
    empty: 'vid',
    asked: 'da chattar',
    pictureHidden: 'in maletg',
    twentyFrame: (g, c) =>
      `Champ da ventg cun ${join(g.map(String), 'e')} ${g.reduce((a, b) => a + b, 0) === 1 ? 'plattina' : 'plattinas'}` +
      (c ? `, da quellas ${c} stritgadas` : ''),
    twentyFrameHidden: (c) => 'Champ da ventg cun plattinas' + (c ? ', in pèr stritgadas' : ''),
    numberLine: (range, marks, jumps) =>
      (range ? `Lingia da numers da ${range[0]} fin ${range[1]}` : 'Lingia da numers vida') +
      (marks.length ? `, marcà: ${marks.join(', ')}` : '') +
      (jumps.length ? `, sigls: ${jumps.map(([a, b]) => `da ${a} fin ${b}`).join(', ')}` : ''),
    numberLineHidden: (range, marks, jumps) =>
      (range ? `Lingia da numers da ${range[0]} fin ${range[1]}` : 'Lingia da numers vida') +
      withParts(
        [
          marks === 1 ? 'in punct marcà' : marks ? 'puncts marcads' : '',
          jumps === 1 ? 'in sigl' : jumps ? 'sigls' : '',
        ],
        'cun',
        'e',
      ),
    placeValue: (places, rows) =>
      `Tabella da las posiziuns cun ${places.join(', ')}: ${rows.join('; ')}`,
    placeValueHidden: (places) => `Tabella da las posiziuns cun ${places.join(', ')}`,
    blocks: (g) =>
      `Material decimal: ${join(
        g.map((p) =>
          placeParts(
            p,
            [
              ['tschientaner', 'tschientaners'],
              ['diescher', 'dieschers'],
              ['unitad', 'unitads'],
            ],
            'e',
          ),
        ),
        'e',
      )}`,
    blocksHidden: 'Material decimal',
    fractionBars: (b) =>
      `Strivlas da fracziuns: ${b
        .map(([p, s, l]) => `${s} da ${p} parts colurads` + (l ? ` (l’entir: ${l})` : ''))
        .join('; ')}`,
    fractionBarsHidden: 'Strivlas da fracziuns cun parts coluradas',
    balance: (l, r) => `Stadera en equiliber: a sanestra ${l}, a dretga ${r}`,
    balanceHidden: 'Stadera en equiliber cun scatlas e paisas',
    wall: (n) => `Mir da numers cun ${n} retschas`,
    bottomUp: 'da sut ensi',
    triangle: [
      'Triangul da quint',
      'endadens',
      'sura',
      'sut a sanestra',
      'sut a dretga',
      'ordadora',
      'a sanestra',
      'sut',
      'a dretga',
    ],
    dots: (n) => count(n, 'punct', 'puncts'),
    withDots: 'cun puncts',
    chart: (range, rows) =>
      range
        ? `Tabla da tschient da ${range[0]} fin ${range[1]}`
        : `Tabla da tschient, ${count(rows, 'retscha', 'retschas')}`,
    cellTones: { a: 'champs plains', b: 'champs striblads', c: 'champs puntegiads' },
    marked: 'marcà',
    blankCells: 'champs vids',
    cell: (r, c) => `retscha ${r} colonna ${c}`,
    chartHidden: (marked, blank) =>
      withParts([marked ? 'champs marcads' : '', blank ? 'champs vids' : ''], 'cun', 'e'),
    dotField: (squares, rows, cols, fill, [sr, sc]) =>
      `${squares ? 'Grilla' : 'Champ da puncts'} cun ${count(rows, 'retscha', 'retschas')} da ` +
      (squares ? count(cols, 'quadrat', 'quadrats') : count(cols, 'punct', 'puncts')) +
      (fill.length
        ? `, da quels ${join(
            fill.map(([t, c]) => {
              const words: Record<Tone | 'empty', [string, string]> = {
                a: ['plain', 'plains'],
                b: ['striblà', 'striblads'],
                c: ['puntegià', 'puntegiads'],
                empty: ['vid', 'vids'],
              }
              return count(c, ...words[t])
            }),
            'e',
          )}`
        : '') +
      (sr ? `, lingia suenter ${count(sr, 'retscha', 'retschas')}` : '') +
      (sc ? `, lingia suenter ${count(sc, 'colonna', 'colonnas')}` : ''),
    dotFieldHidden: (squares, split) =>
      (squares ? 'Grilla' : 'Champ da puncts') + (split ? ' cun ina lingia da separaziun' : ''),
    area: ['Rectangul', 'Crusch da multiplicaziun'],
    times: 'ga',
    cells: 'champs',
    by: 'ga',
    groups: (g, e, l) =>
      [
        g === 0
          ? ''
          : e === 0
            ? count(g, 'taglier vid', 'tagliers vids')
            : `${count(g, 'taglier', 'tagliers')} cun ${count(e, 'plattina', 'plattinas')}${g > 1 ? ' mintgin' : ''}`,
        l === 0
          ? ''
          : g === 0
            ? count(l, 'plattina', 'plattinas')
            : `e ${count(l, 'plattina singula', 'plattinas singulas')}`,
      ]
        .filter(Boolean)
        .join(', '),
    groupsHidden: (g, filled, loose) =>
      !g
        ? 'Plattinas'
        : filled
          ? 'Tagliers cun plattinas' + (loose ? ', e plattinas singulas' : '')
          : 'Tagliers vids' + (loose ? ' e plattinas' : ''),
    tree: ['Planta da facturs', 'Planta da quint'],
    column: ['Quint en scrit', 'lingia', 'transports'],
    doubleLine: ['Strivla da procents', 'Lingia da numers dubla'],
    corresponds: 'correspunda a',
    shadedTo: (x) => `colurada fin ${x}`,
    partlyShaded: 'per part colurada',
    shape: (shape, p, equal, s) => {
      const name = { circle: 'Rudè', rect: 'Rectangul', square: 'Quadrat' }[shape]
      return p === 1
        ? `${name} betg partì${s ? ', colurà' : ''}`
        : `${name} partì en ${p} parts ${equal ? 'egualas' : 'inegualas'}, da quellas ${s} ${s === 1 ? 'colurada' : 'coluradas'}`
    },
    shapeHidden: (shape, s) =>
      `${{ circle: 'Rudè', rect: 'Rectangul', square: 'Quadrat' }[shape]} partì en parts` +
      (s ? ', in pèr coluradas' : ''),
    placeNames: {
      9: 'milliardas',
      8: 'tschientmilliuns',
      7: 'dieschmilliuns',
      6: 'milliuns',
      5: 'tschientmillers',
      4: 'dieschmillers',
      3: 'millers',
      2: 'tschientaners',
      1: 'dieschers',
      0: 'unitads',
      [-1]: 'decims',
      [-2]: 'tschientavels',
      [-3]: 'millavels',
      [-4]: 'dieschmillavels',
      [-5]: 'tschientmillavels',
      [-6]: 'milliunavels',
    },
  },
}

const side =
  (box: [string, string], weight: [string, string], and: string, nothing: string) =>
  (x: number, u: number, v: string): string =>
    join(
      [x ? `${count(x, ...box)} ${v}` : '', u ? count(u, ...weight) : ''].filter(Boolean),
      and,
    ) || nothing

const SIDE: Record<Locale, (x: number, units: number, v: string) => string> = {
  'de-CH': side(['Kiste', 'Kisten'], ['Gewicht', 'Gewichte'], 'und', 'nichts'),
  'fr-CH': side(['boîte', 'boîtes'], ['poids', 'poids'], 'et', 'rien'),
  'it-CH': side(['scatola', 'scatole'], ['peso', 'pesi'], 'e', 'niente'),
  en: side(['box', 'boxes'], ['weight', 'weights'], 'and', 'nothing'),
  rm: side(['scatla', 'scatlas'], ['paisa', 'paisas'], 'e', 'nagut'),
}

/** The text alternative of a scene in a locale (for screen readers and read-aloud). */
export function describeScene(scene: Scene, locale: Locale): string {
  const d = DESCRIBE[locale]
  const notation = NOTATION[locale]
  const hide = scene.conceal === true
  const n = (x: number) => formatNumber(rat(Math.round(x * 1000), 1000), notation)
  /** A box or label: its text, "leer" for null, "gesucht" for "?". */
  const field = (v: string | null | undefined) =>
    v === null || v === undefined ? d.empty : v === ASKED ? d.asked : v
  const op = (o: string) => (o === '·' ? notation.times : o === ':' ? notation.divide : o)
  /** "a op b"; French puts a no-break space before a colon. */
  const binary = (a: string, o: string, b: string) =>
    `${a}${locale === 'fr-CH' && op(o) === ':' ? '\u00a0' : ' '}${op(o)} ${b}`

  switch (scene.type) {
    case 'twenty-frame':
      if (hide) return d.twentyFrameHidden((scene.crossedOut ?? 0) > 0)
      return d.twentyFrame(
        scene.counters.map((c) => c.count),
        scene.crossedOut ?? 0,
      )
    case 'number-line': {
      const f = scene.fractions
      const value = (x: number) => {
        const label = f && fractionLabel(x, f.den, f.mixed)
        if (!label) return n(x)
        const sign = label.negative ? '−' : ''
        if (label.num === 0) return n(label.negative ? -label.whole : label.whole)
        return `${sign}${label.whole ? `${label.whole} ` : ''}${label.num}/${label.den}`
      }
      const range: Pair | null = scene.empty ? null : [n(scene.min), n(scene.max)]
      if (hide) return d.numberLineHidden(range, scene.marks?.length ?? 0, scene.jumps?.length ?? 0)
      // A jump's ends read as the mark there when the mark has its own label (a clock time).
      const at = (x: number) => {
        const mark = scene.marks?.find(
          (m) => m.at === x && m.label !== undefined && m.label !== '?',
        )
        return mark?.label !== undefined ? field(mark.label) : value(x)
      }
      return d.numberLine(
        range,
        (scene.marks ?? []).map((m) => (m.label === undefined ? value(m.at) : field(m.label))),
        (scene.jumps ?? []).map((j) => [at(j.from), at(j.to)]),
      )
    }
    case 'place-value-table': {
      const places = scene.places.map((p) => d.placeNames[p] ?? `10^${p}`)
      if (hide) return d.placeValueHidden(places)
      return d.placeValue(
        places,
        scene.rows.map(
          (row) =>
            (row.op ? `${row.op} ` : '') +
            row.digits.map((x) => (x === null ? d.empty : String(x))).join(' '),
        ),
      )
    }
    case 'base-ten-blocks':
      if (hide) return d.blocksHidden
      return d.blocks(scene.groups.map((g) => [g.hundreds, g.tens, g.ones]))
    case 'fraction-bars':
      if (hide) return d.fractionBarsHidden
      return d.fractionBars(
        scene.bars.map((b) => [
          b.parts,
          b.shaded,
          b.label === undefined ? undefined : field(b.label),
        ]),
      )
    case 'balance-scale':
      if (hide) return d.balanceHidden
      return d.balance(
        SIDE[locale](scene.left.x, scene.left.units, scene.variable),
        SIDE[locale](scene.right.x, scene.right.units, scene.variable),
      )
    case 'number-wall': {
      if (hide) return d.wall(scene.rows.length)
      const rows = scene.rows.map((row, r) =>
        row
          .map((v, i) =>
            scene.ask?.row === r && scene.ask.index === i ? d.asked : v === null ? d.empty : n(v),
          )
          .join(', '),
      )
      return `${d.wall(scene.rows.length)}, ${d.bottomUp}${d.colon}${rows.join(d.semi)}`
    }
    case 'arithmetic-triangle': {
      const [name, inside, top, left, right, outside, sLeft, sBottom, sRight] = d.triangle
      if (hide) return name + (scene.dots ? ` ${d.withDots}` : '')
      const show = (place: 'inner' | 'outer', i: number, v: number | null) =>
        scene.ask?.place === place && scene.ask.index === i
          ? d.asked
          : v === null
            ? d.empty
            : place === 'inner' && scene.dots
              ? d.dots(v)
              : n(v)
      const [i0, i1, i2] = scene.inner.map((v, i) => show('inner', i, v))
      const [o0, o1, o2] = scene.outer.map((v, i) => show('outer', i, v))
      return (
        `${name}, ${inside} ${top} ${i0}, ${left} ${i1}, ${right} ${i2}` +
        `${d.semi}${outside} ${sLeft} ${o0}, ${sBottom} ${o1}, ${sRight} ${o2}`
      )
    }
    case 'hundred-chart': {
      const rows = scene.rows ?? 10
      const last = scene.start + rows * 10 - 1
      const blank = new Set(scene.blank ?? [])
      const unseen = (k: number) => blank.has(k) || scene.ask === k
      // A range whose first or last number is blank would give that number away.
      const range: Pair | null =
        unseen(scene.start) || unseen(last) ? null : [n(scene.start), n(last)]
      const marks = scene.marks ?? []
      if (hide)
        return (
          d.chart(range, rows) +
          d.chartHidden(marks.length > 0, blank.size > 0 || scene.ask !== undefined)
        )
      const at = (k: number) => {
        const i = k - scene.start
        return d.cell(Math.floor(i / 10) + 1, (i % 10) + 1)
      }
      const tones = [...new Set(marks.map((m) => m.tone ?? 'a'))]
      const sections = tones.flatMap((tone) => {
        const cells = [
          ...new Set(
            marks.filter((m) => (m.tone ?? 'a') === tone && !unseen(m.at)).map((m) => m.at),
          ),
        ].sort((a, b) => a - b)
        const name = tones.length === 1 ? d.marked : d.cellTones[tone]
        return cells.length ? [`${name}${d.colon}${cells.map(n).join(', ')}`] : []
      })
      const blanks = [...blank].sort((a, b) => a - b)
      if (blanks.length) sections.push(`${d.blankCells}${d.colon}${blanks.map(at).join(', ')}`)
      if (scene.ask !== undefined) sections.push(`${d.asked}${d.colon}${at(scene.ask)}`)
      return d.chart(range, rows) + (sections.length ? `, ${sections.join(d.semi)}` : '')
    }
    case 'dot-field': {
      const split = scene.splitRow !== undefined || scene.splitCol !== undefined
      if (hide) return d.dotFieldHidden(scene.squares === true, split)
      const fill: [Tone | 'empty', number][] = []
      if (scene.fill) {
        for (const f of scene.fill) {
          const same = fill.find(([t]) => t === f.tone)
          if (same) same[1] += f.count
          else if (f.count > 0) fill.push([f.tone, f.count])
        }
        const rest = scene.rows * scene.cols - scene.fill.reduce((sum, f) => sum + f.count, 0)
        if (rest > 0) fill.push(['empty', rest])
        // All cells in tone a reads like the default: no "davon".
        if (fill.length === 1 && fill[0]![0] === 'a') fill.length = 0
      }
      return d.dotField(scene.squares === true, scene.rows, scene.cols, fill, [
        scene.splitRow ?? 0,
        scene.splitCol ?? 0,
      ])
    }
    case 'area-model': {
      const [rect, cross] = d.area
      const name = scene.cross ? cross : rect
      if (hide) return `${name}, ${scene.rows.length} ${d.by} ${scene.cols.length} ${d.cells}`
      const factor = (parts: readonly string[]) => {
        const shown = parts.map((p) => field(p))
        // A negative part reads as a minus: (x − 4), not (x + −4).
        const sum = shown
          .map((p, i) => (i === 0 ? p : /^[−-]/.test(p) ? ` − ${p.slice(1)}` : ` + ${p}`))
          .join('')
        return shown.length > 1 ? `(${sum})` : sum
      }
      const cells = scene.cells
        ? `, ${d.cells}${d.colon}${scene.cells.map((row) => row.map(field).join(', ')).join(d.semi)}`
        : ''
      return `${name} ${factor(scene.rows)} ${d.times} ${factor(scene.cols)}${cells}`
    }
    case 'equal-groups':
      if (hide) return d.groupsHidden(scene.groups > 0, scene.each > 0, (scene.loose ?? 0) > 0)
      return d.groups(scene.groups, scene.each, scene.loose ?? 0)
    case 'tree': {
      const [factorName, calcName] = d.tree
      const name = scene.kind === 'factor' ? factorName : calcName
      if (hide) return name
      const lines: string[] = []
      const marked: string[] = []
      const visit = (node: TreeNode) => {
        const [a, b] = node.children ?? []
        if (node.tone && node.label !== null && node.label !== ASKED) marked.push(node.label)
        if (!a || !b) return
        const joined = binary(field(a.label), node.op ?? '·', field(b.label))
        if (scene.kind === 'factor') {
          lines.push(`${field(node.label)} = ${joined}`)
          visit(a)
          visit(b)
        } else {
          visit(a)
          visit(b)
          lines.push(`${joined} = ${field(node.label)}`)
        }
      }
      visit(scene.root)
      if (!lines.length) lines.push(field(scene.root.label))
      return (
        `${name}${d.colon}${lines.join(d.semi)}` +
        (marked.length ? `${d.semi}${d.marked}${d.colon}${marked.join(', ')}` : '')
      )
    }
    case 'column-calc': {
      const [name, rule, carries] = d.column
      if (hide) return name
      const lines = scene.lines.flatMap((line) => {
        const chars = [...line.text].map((c) =>
          c === '·' || c === ':' ? op(c) : c === '.' || c === ',' ? notation.decimal : c,
        )
        // Carries and lines with an asked square are read square by square.
        const text =
          line.small || line.text.includes(ASKED)
            ? chars
                .filter((c) => c !== ' ')
                .map((c) => (c === ASKED ? d.asked : c))
                .join(' ')
            : chars.join('').trim().replace(/ +/g, ' ')
        if (!text && !line.rule) return []
        return [(line.rule ? `${rule}, ` : '') + (line.small ? `${carries} ` : '') + text]
      })
      return `${name}${d.colon}${lines.join(d.semi)}`
    }
    case 'double-line': {
      const [barName, lineName] = d.doubleLine
      const name = scene.bar ? barName : lineName
      if (hide) return name
      const unit = (v: string | null | undefined, u: string | undefined) =>
        v === null || v === undefined || v === ASKED || !u ? field(v) : `${v}\u00a0${u}`
      const marks = [...scene.marks].sort((a, b) => a.at - b.at)
      const pairs = marks.map((m) => {
        const top = m.top === undefined ? '' : unit(m.top, scene.topUnit)
        const bottom = m.bottom === undefined ? '' : unit(m.bottom, scene.bottomUnit)
        return top && bottom ? `${top} ${d.corresponds} ${bottom}` : top || bottom
      })
      let shaded = ''
      if (scene.shaded !== undefined && scene.shaded > 0) {
        const end = marks.find((m) => Math.abs(m.at - scene.shaded!) < 1e-9)
        const to = end?.bottom ?? end?.top
        shaded =
          d.semi +
          (to !== undefined && to !== null && to !== ASKED
            ? d.shadedTo(unit(to, end?.bottom != null ? scene.bottomUnit : scene.topUnit))
            : d.partlyShaded)
      }
      return (pairs.length ? `${name}${d.colon}${pairs.join(', ')}` : name) + shaded
    }
    case 'fraction-shape': {
      if (hide) return d.shapeHidden(scene.shape, scene.shaded.length > 0)
      const equal = !scene.sizes || scene.sizes.every((s) => Math.abs(s - scene.sizes![0]!) < 1e-9)
      return d.shape(scene.shape, scene.parts, equal, scene.shaded.length)
    }
    case 'picture':
      return hide ? d.pictureHidden : scene.label
    default:
      return describeSceneV3(scene, locale)
  }
}
