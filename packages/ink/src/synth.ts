/**
 * Synthetic handwriting (docs/specs/ink.md, "Training data"). Every shape has
 * one or more hand-drawn templates (allographs), including the Swiss forms:
 * the 1 with a long upstroke and the crossed 7. A template is a list of
 * strokes through control points in a unit frame: x to the right, y down,
 * y = 0 the top line and y = 1 the baseline of a digit. The synthesizer
 * jitters the control points, slants, rotates and stretches the glyph,
 * smooths it into a curve and samples points the way a pen would.
 *
 * Only `rng` is random: the same seed gives the same ink everywhere.
 */
import type { Rng } from '@openmathesis/core'
import { SHAPES, type Shape } from './shapes.ts'
import type { Ink, Point, Reference } from './types.ts'

/** A control point; a third value of 1 marks a sharp corner. */
type C = readonly [number, number] | readonly [number, number, 1]
type Template = (rng: Rng) => C[][]

const TAU = Math.PI * 2

/** Points on an ellipse from angle a0 to a1 (radians; 0 = right, π/2 = down). */
function arc(cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, n = 8): C[] {
  const out: C[] = []
  for (let i = 0; i <= n; i++) {
    const a = a0 + ((a1 - a0) * i) / n
    out.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)])
  }
  return out
}

const u = (rng: Rng, lo: number, hi: number) => lo + rng.next() * (hi - lo)

/** A tiny mark: a single point, a short dash or a small circle. */
function mark(rng: Rng, x: number, y: number): C[] {
  const kind = rng.int(0, 2)
  if (kind === 0) return [[x, y]]
  if (kind === 1) {
    const r = u(rng, 0.01, 0.035)
    const a = u(rng, 0, TAU)
    return [
      [x - r * Math.cos(a), y - r * Math.sin(a)],
      [x + r * Math.cos(a), y + r * Math.sin(a)],
    ]
  }
  const r = u(rng, 0.015, 0.035)
  return arc(x, y, r, r, 0, TAU, 6)
}

const TEMPLATES: Record<Shape, readonly Template[]> = {
  '0': [
    (rng) => {
      const rx = u(rng, 0.18, 0.3)
      const dir = rng.chance(0.75) ? -1 : 1
      const start = -Math.PI / 2 + u(rng, -0.3, 0.3)
      return [arc(0.3, 0.5, rx, 0.5, start, start + dir * (TAU + u(rng, -0.25, 0.35)), 14)]
    },
  ],
  '1': [
    // A plain vertical line.
    () => [
      [
        [0.3, 0],
        [0.3, 1],
      ],
    ],
    // The continental 1: a long upstroke, then straight down.
    (rng) => [
      [
        [u(rng, 0.0, 0.12), u(rng, 0.25, 0.5)],
        [0.35, 0, 1],
        [0.35, 1],
      ],
    ],
    // With a short flag.
    (rng) => [
      [
        [u(rng, 0.12, 0.22), u(rng, 0.1, 0.2)],
        [0.35, 0, 1],
        [0.35, 1],
      ],
    ],
    // Upstroke and a base line.
    (rng) => [
      [
        [u(rng, 0.0, 0.12), u(rng, 0.25, 0.45)],
        [0.32, 0, 1],
        [0.32, 1],
      ],
      [
        [0.1, 1],
        [0.55, 1],
      ],
    ],
  ],
  '2': [
    (rng) => [
      [
        [0.04, 0.25],
        [0.12, 0.06],
        [0.3, 0],
        [0.48, 0.1],
        [0.5, 0.3],
        [0.38, 0.52],
        [0.18, 0.76],
        [0.02, 1, 1],
        [u(rng, 0.45, 0.6), 1],
      ],
    ],
    // With a small loop at the bottom left.
    () => [
      [
        [0.05, 0.22],
        [0.15, 0.04],
        [0.32, 0],
        [0.48, 0.12],
        [0.46, 0.35],
        [0.25, 0.65],
        [0.08, 0.92],
        [0.16, 0.86],
        [0.22, 0.95],
        [0.4, 1],
        [0.58, 0.97],
      ],
    ],
  ],
  '3': [
    () => [
      [
        [0.05, 0.12],
        [0.25, 0],
        [0.45, 0.08],
        [0.46, 0.27],
        [0.24, 0.45, 1],
        [0.46, 0.6],
        [0.5, 0.82],
        [0.3, 1],
        [0.04, 0.9],
      ],
    ],
    // Flat top.
    () => [
      [
        [0.05, 0, 1],
        [0.5, 0, 1],
        [0.2, 0.42, 1],
        [0.46, 0.58],
        [0.5, 0.82],
        [0.28, 1],
        [0.03, 0.9],
      ],
    ],
  ],
  '4': [
    // Open, two strokes.
    (rng) => [
      [
        [0.32, 0],
        [0.04, 0.66, 1],
        [0.6, 0.66],
      ],
      [
        [0.45, u(rng, 0.2, 0.4)],
        [0.45, 1],
      ],
    ],
    // Closed, one stroke.
    () => [
      [
        [0.45, 1],
        [0.45, 0, 1],
        [0.02, 0.66, 1],
        [0.6, 0.66],
      ],
    ],
    // Upright left stroke, then the vertical.
    () => [
      [
        [0.08, 0],
        [0.06, 0.6, 1],
        [0.55, 0.6],
      ],
      [
        [0.42, 0.04],
        [0.42, 1],
      ],
    ],
  ],
  '5': [
    // Body, then the flag as a second stroke.
    () => [
      [
        [0.12, 0],
        [0.08, 0.45, 1],
        [0.3, 0.37],
        [0.5, 0.55],
        [0.5, 0.8],
        [0.3, 1],
        [0.04, 0.92],
      ],
      [
        [0.12, 0],
        [0.52, 0],
      ],
    ],
    // One stroke, flag first.
    () => [
      [
        [0.52, 0],
        [0.12, 0, 1],
        [0.08, 0.45, 1],
        [0.3, 0.37],
        [0.5, 0.55],
        [0.5, 0.8],
        [0.3, 1],
        [0.04, 0.92],
      ],
    ],
  ],
  '6': [
    () => [
      [
        [0.46, 0.04],
        [0.26, 0],
        [0.08, 0.3],
        [0.05, 0.7],
        [0.2, 1],
        [0.42, 0.95],
        [0.5, 0.75],
        [0.4, 0.55],
        [0.2, 0.55],
        [0.07, 0.7],
      ],
    ],
  ],
  '7': [
    () => [
      [
        [0.02, 0.04],
        [0.56, 0, 1],
        [0.2, 1],
      ],
    ],
    // The crossed 7.
    (rng) => [
      [
        [0.02, 0.04],
        [0.56, 0, 1],
        [0.22, 1],
      ],
      [
        [u(rng, 0.1, 0.2), u(rng, 0.45, 0.55)],
        [u(rng, 0.45, 0.55), u(rng, 0.45, 0.55)],
      ],
    ],
    // Crossed, with a small serif at the start.
    () => [
      [
        [0.03, 0.18],
        [0.05, 0, 1],
        [0.56, 0, 1],
        [0.25, 1],
      ],
      [
        [0.15, 0.5],
        [0.5, 0.5],
      ],
    ],
  ],
  '8': [
    () => [
      [
        [0.46, 0.12],
        [0.26, 0],
        [0.07, 0.14],
        [0.14, 0.38],
        [0.4, 0.56],
        [0.5, 0.8],
        [0.28, 1],
        [0.05, 0.82],
        [0.14, 0.58],
        [0.4, 0.4],
        [0.48, 0.16],
        [0.32, 0.01],
      ],
    ],
    // Two loops on top of each other.
    () => [
      arc(0.28, 0.24, 0.17, 0.24, -Math.PI / 2, -Math.PI / 2 - TAU, 10),
      arc(0.28, 0.74, 0.22, 0.26, -Math.PI / 2, -Math.PI / 2 - TAU, 10),
    ],
  ],
  '9': [
    (rng) => {
      const straight = rng.chance(0.6)
      return [
        [
          [0.5, 0.18],
          [0.3, 0],
          [0.08, 0.14],
          [0.1, 0.4],
          [0.3, 0.48],
          [0.5, 0.34],
          [0.5, 0.18, 1],
          ...(straight
            ? ([[0.46, 1]] as C[])
            : ([
                [0.48, 0.7],
                [0.36, 0.98],
                [0.12, 0.92],
              ] as C[])),
        ],
      ]
    },
  ],
  '+': [
    (rng) => {
      const s = u(rng, 0.4, 0.62)
      const cy = u(rng, 0.48, 0.6)
      const across: C[] = [
        [0.3 - s / 2, cy],
        [0.3 + s / 2, cy],
      ]
      const down: C[] = [
        [0.3, cy - s / 2],
        [0.3, cy + s / 2],
      ]
      return rng.chance(0.5) ? [across, down] : [down, across]
    },
  ],
  '-': [
    // A minus, or a fraction bar when it is long.
    (rng) => {
      const w = rng.chance(0.35) ? u(rng, 0.8, 3) : u(rng, 0.3, 0.7)
      const y = u(rng, 0.45, 0.62)
      return [
        [
          [0, y],
          [w, y + u(rng, -0.04, 0.04)],
        ],
      ]
    },
  ],
  '=': [
    (rng) => {
      const w = u(rng, 0.35, 0.65)
      const gap = u(rng, 0.15, 0.3)
      const y = u(rng, 0.42, 0.58)
      return [
        [
          [0, y - gap / 2],
          [w, y - gap / 2],
        ],
        [
          [u(rng, -0.04, 0.04), y + gap / 2],
          [w + u(rng, -0.06, 0.06), y + gap / 2],
        ],
      ]
    },
  ],
  ':': [
    (rng) => {
      const gap = u(rng, 0.25, 0.45)
      const y = u(rng, 0.48, 0.6)
      return [mark(rng, 0.1, y - gap / 2), mark(rng, 0.1 + u(rng, -0.03, 0.03), y + gap / 2)]
    },
  ],
  dot: [
    // On the baseline (decimal point) or at mid height (times dot).
    (rng) => [mark(rng, 0.05, rng.chance(0.5) ? u(rng, 0.9, 1.02) : u(rng, 0.45, 0.62))],
  ],
  comma: [
    (rng) => {
      const len = u(rng, 0.15, 0.3)
      const head: C[] = rng.chance(0.3) ? arc(0.06, 0.94, 0.03, 0.03, 0, TAU, 5) : []
      return [[...head, [0.07, 0.92], [0.07, 0.92 + len * 0.5], [0.02, 0.92 + len]]]
    },
  ],
  '(': [
    (rng) => {
      const bulge = u(rng, 0.12, 0.25)
      return [
        [
          [0.2 + bulge, -0.06],
          [0.2, 0.25],
          [0.18, 0.55],
          [0.2, 0.85],
          [0.2 + bulge, 1.1],
        ],
      ]
    },
  ],
  ')': [
    (rng) => {
      const bulge = u(rng, 0.12, 0.25)
      return [
        [
          [0.05, -0.06],
          [0.05 + bulge, 0.25],
          [0.07 + bulge, 0.55],
          [0.05 + bulge, 0.85],
          [0.05, 1.1],
        ],
      ]
    },
  ],
  x: [
    // Two crossing lines.
    () => [
      [
        [0, 0.45],
        [0.45, 1],
      ],
      [
        [0.45, 0.45],
        [0, 1],
      ],
    ],
    // Two arcs back to back.
    () => [
      [
        [0.02, 0.48],
        [0.17, 0.55],
        [0.22, 0.75],
        [0.18, 0.94],
        [0.03, 1],
      ],
      [
        [0.46, 0.48],
        [0.3, 0.55],
        [0.24, 0.75],
        [0.28, 0.94],
        [0.46, 1],
      ],
    ],
  ],
  y: [
    // Two strokes.
    () => [
      [
        [0, 0.45],
        [0.24, 0.96],
      ],
      [
        [0.48, 0.45],
        [0.08, 1.42],
      ],
    ],
    // One stroke with a tail.
    () => [
      [
        [0, 0.45],
        [0.04, 0.84],
        [0.22, 0.96],
        [0.42, 0.86],
        [0.47, 0.45, 1],
        [0.47, 1.2],
        [0.32, 1.42],
        [0.08, 1.34],
      ],
    ],
  ],
  a: [
    // School "a": a round bowl and a stem.
    (rng) => [
      [
        [0.44, 0.56],
        [0.26, 0.45],
        [0.06, 0.62],
        [0.07, 0.9],
        [0.24, 1],
        [0.42, 0.88],
        [0.46, 0.48, 1],
        [0.47, 0.96],
        ...(rng.chance(0.4) ? ([[0.56, 0.99]] as C[]) : []),
      ],
    ],
    // Bowl and stem as two strokes.
    () => [
      arc(0.25, 0.73, 0.2, 0.26, -0.3, -0.3 - TAU * 0.95, 10),
      [
        [0.46, 0.46],
        [0.47, 1],
      ],
    ],
    // Printed "a" with a hook.
    () => [
      [
        [0.08, 0.56],
        [0.24, 0.45],
        [0.42, 0.52],
        [0.44, 0.75],
        [0.44, 1, 1],
        [0.44, 0.72],
        [0.2, 0.74],
        [0.06, 0.88],
        [0.18, 1],
        [0.42, 0.9],
      ],
    ],
  ],
  b: [
    () => [
      [
        [0.08, 0],
        [0.08, 1, 1],
        [0.08, 0.72],
        [0.25, 0.5],
        [0.45, 0.6],
        [0.47, 0.86],
        [0.3, 1],
        [0.08, 0.95],
      ],
    ],
    // With a loop at the top of the stem.
    () => [
      [
        [0.02, 0.3],
        [0.2, 0.08],
        [0.18, 0],
        [0.08, 0.15],
        [0.08, 1],
        [0.2, 0.6],
        [0.42, 0.62],
        [0.46, 0.85],
        [0.28, 1],
        [0.1, 0.96],
      ],
    ],
  ],
  '%': [
    (rng) => {
      const r = u(rng, 0.07, 0.12)
      const top = arc(0.12, 0.16, r, r * 1.2, -Math.PI / 2, -Math.PI / 2 - TAU, 8)
      const slash: C[] = [
        [0.55, 0],
        [0.05, 1],
      ]
      const bottom = arc(0.46, 0.84, r, r * 1.2, -Math.PI / 2, -Math.PI / 2 - TAU, 8)
      return rng.chance(0.6) ? [top, slash, bottom] : [slash, top, bottom]
    },
  ],
  root: [
    // A check mark with an overline of some length (none at all sometimes).
    (rng) => {
      const line = rng.chance(0.2) ? 0 : u(rng, 0.4, 2)
      return [
        [
          [0, 0.58],
          [0.08, 0.5, 1],
          [0.2, 1, 1],
          [0.36, -0.06, 1],
          ...(line > 0 ? ([[0.36 + line, -0.06]] as C[]) : []),
        ],
      ]
    },
  ],
}

/** How a writer writes: one draw per synthetic sample. */
export interface Style {
  /** Spread of the control points, in units of the digit height. */
  readonly jitter: number
  /** Horizontal shear (italic slant): x += slant · (1 − y). */
  readonly slant: number
  readonly rotation: number
  /** Width relative to height. */
  readonly stretch: number
}

export function drawStyle(rng: Rng): Style {
  return {
    jitter: u(rng, 0.008, 0.045),
    slant: u(rng, -0.12, 0.35),
    rotation: u(rng, -0.1, 0.1),
    stretch: u(rng, 0.75, 1.25),
  }
}

/** Placement of one glyph: digit height in pixels, top-left of the digit box, and an extra scale. */
export interface Placement {
  readonly x: number
  readonly top: number
  readonly height: number
  /** 1 for a normal symbol; about 0.6 for a raised exponent. */
  readonly scale?: number
  /** Milliseconds at the first point. */
  readonly t?: number
}

/** Control strokes of one glyph after style and placement, still as control points. */
function placeTemplate(strokes: C[][], style: Style, at: Placement, rng: Rng): C[][] {
  const s = at.height * (at.scale ?? 1)
  const cos = Math.cos(style.rotation)
  const sin = Math.sin(style.rotation)
  // Low-frequency wobble shared by the whole glyph, plus per-point jitter.
  const wx = u(rng, -1, 1) * style.jitter
  const wy = u(rng, -1, 1) * style.jitter
  const baseline = at.top + at.height
  return strokes.map((stroke) =>
    stroke.map((c): C => {
      let x = c[0] * style.stretch + style.slant * (1 - c[1])
      let y = c[1]
      x += gauss(rng) * style.jitter + wx * y
      y += gauss(rng) * style.jitter + wy * x
      const rx = (x - 0.25) * cos - (y - 0.5) * sin + 0.25
      const ry = (x - 0.25) * sin + (y - 0.5) * cos + 0.5
      // Scaled glyphs (exponents) keep their bottom where the caller put it.
      const px = at.x + rx * s
      const py = baseline - (1 - ry) * s
      return c.length === 3 ? [px, py, 1] : [px, py]
    }),
  )
}

function gauss(rng: Rng): number {
  // Box–Muller, one value.
  const a = Math.max(1e-12, rng.next())
  return Math.sqrt(-2 * Math.log(a)) * Math.cos(TAU * rng.next())
}

/**
 * Smooths a stroke through its control points (uniform Catmull–Rom, split at
 * corners) and samples it about every `step` pixels.
 */
export function smooth(controls: readonly C[], step: number): [number, number][] {
  if (controls.length === 1) return [[controls[0]![0], controls[0]![1]]]
  // Pieces between corners; a corner ends one piece and starts the next.
  const pieces: C[][] = [[]]
  controls.forEach((c, i) => {
    pieces[pieces.length - 1]!.push(c)
    if (c.length === 3 && i > 0 && i < controls.length - 1) pieces.push([c])
  })
  const out: [number, number][] = []
  for (const piece of pieces) {
    for (let i = 0; i < piece.length - 1; i++) {
      const p0 = piece[Math.max(0, i - 1)]!
      const p1 = piece[i]!
      const p2 = piece[i + 1]!
      const p3 = piece[Math.min(piece.length - 1, i + 2)]!
      const n = Math.max(1, Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / step))
      // The start of a piece is the end of the previous one: not twice.
      for (let k = out.length > 0 && i === 0 ? 1 : 0; k < n; k++) {
        out.push(catmull(p0, p1, p2, p3, k / n))
      }
    }
    const last = piece[piece.length - 1]!
    out.push([last[0], last[1]])
  }
  return out
}

function catmull(p0: C, p1: C, p2: C, p3: C, t: number): [number, number] {
  const t2 = t * t
  const t3 = t2 * t
  const f = (a: number, b: number, c: number, d: number) =>
    0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3)
  return [f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]
}

/** Turns placed control strokes into ink: smooth, sample, add time and pressure. */
function toInk(
  strokes: C[][],
  height: number,
  t0: number,
  rng: Rng,
): { ink: Point[][]; t: number } {
  let t = t0
  const ink: Point[][] = []
  const step = Math.max(0.8, height / 30)
  const pressure = u(rng, 0.3, 0.9)
  for (const stroke of strokes) {
    const pts = smooth(stroke, step)
    const out: Point[] = []
    for (const [x, y] of pts) {
      out.push([round(x), round(y), Math.round(t), Math.round(pressure * 100) / 100])
      t += u(rng, 6, 12)
    }
    ink.push(out)
    t += u(rng, 80, 300)
  }
  return { ink, t }
}

const round = (v: number) => Math.round(v * 10) / 10

/** The vertical middle of a digit written in the given placement. */
function referenceAt(at: Placement): Reference {
  return { height: at.height, mid: at.top + at.height / 2 }
}

export interface Glyph {
  readonly shape: Shape
  readonly ink: Ink
  /** The reference the glyph was written against, as the reader would estimate it. */
  readonly ref: Reference
}

/**
 * One synthetic symbol. The reference handed back is the true one disturbed a
 * little, the way the readers' estimate from guides and neighbours is.
 */
export function synthesize(shape: Shape, rng: Rng, style: Style = drawStyle(rng)): Glyph {
  const height = u(rng, 30, 110)
  const scale = rng.chance(0.15) ? u(rng, 0.5, 0.75) : Math.exp(u(rng, -0.35, 0.35))
  const shift = rng.chance(0.15) ? -u(rng, 0.3, 0.7) : u(rng, -0.15, 0.15)
  const at: Placement = { x: 20, top: 20 + shift * height, height, scale }
  const templates = TEMPLATES[shape]
  const controls = rng.pick(templates)(rng)
  const placed = placeTemplate(controls, style, at, rng)
  const { ink } = toInk(placed, height, 0, rng)
  const ref = referenceAt({ ...at, top: 20 })
  return {
    shape,
    ink,
    ref: {
      height: ref.height * Math.exp(u(rng, -0.12, 0.12)),
      mid: ref.mid + u(rng, -0.08, 0.08) * ref.height,
    },
  }
}

/** One symbol of a synthetic line: its shape and, for an exponent, a raised smaller size. */
export interface LineItem {
  readonly shape: Shape
  readonly raised?: boolean
}

export interface SynthLine {
  readonly ink: Ink
  /** For each stroke, the index of the item it belongs to. */
  readonly owner: readonly number[]
  readonly ref: Reference
}

/**
 * A line of symbols written left to right with natural gaps, for testing the
 * readers end to end. Each item gets the same writer style.
 */
export function synthesizeLine(items: readonly LineItem[], rng: Rng, height = 60): SynthLine {
  const style = drawStyle(rng)
  const top = 30
  let x = 20
  let t = 0
  const ink: Point[][] = []
  const owner: number[] = []
  items.forEach((item, index) => {
    const scale = item.raised ? u(rng, 0.5, 0.7) : Math.exp(u(rng, -0.1, 0.1))
    const lift = item.raised ? height * u(rng, 0.35, 0.55) : u(rng, -0.05, 0.05) * height
    const at: Placement = { x, top: top - lift, height, scale }
    const placed = placeTemplate(rng.pick(TEMPLATES[item.shape])(rng), style, at, rng)
    const out = toInk(placed, height, t, rng)
    t = out.t
    for (const stroke of out.ink) {
      ink.push(stroke)
      owner.push(index)
    }
    let right = -Infinity
    for (const stroke of out.ink) for (const p of stroke) right = Math.max(right, p[0])
    x = right + height * u(rng, 0.12, 0.35)
  })
  return { ink, owner, ref: { height, mid: top + height / 2 } }
}

/** Number of templates per shape (for the docs and tests). */
export function templateCount(shape: Shape): number {
  return TEMPLATES[shape].length
}

export { SHAPES }
