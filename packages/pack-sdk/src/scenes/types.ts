/**
 * Scenes: declarative pictures and manipulatives (PLAN.md 7.5; catalog:
 * docs/authoring/scene-catalog.md). A generator never draws; it returns one of
 * these JSON objects and the trusted app renders it on screen and as SVG for
 * print. Every scene gets a generated text alternative (`describeScene`).
 *
 * Colours are tones ('a', 'b', 'c'), never colour values: the theme decides.
 * In boxes, cells and labels, `null` is an empty field and "?" the asked field
 * (drawn with a bold outline in tone a and read as "gesucht").
 *
 * This file holds the data shapes and constants; `check.ts` checks the data,
 * `describe.ts` and `words/` write the text alternatives.
 */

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

// Form und Raum; Grössen, Funktionen, Daten und Zufall (catalog v3, phase 9) ----------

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

export type SceneType = Scene['type']

/** Every scene type, in catalog order. */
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
]

/** The asked field in a box, cell or label. */
export const ASKED = '?'

/** Inner fields joined by each outer box of an arithmetic triangle: left, bottom, right. */
export const TRIANGLE_SIDES: readonly (readonly [number, number])[] = [
  [0, 1],
  [1, 2],
  [0, 2],
]
