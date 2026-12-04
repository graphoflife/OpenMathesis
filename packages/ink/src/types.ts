/**
 * The stroke model. Everything here is plain JSON: ink crosses from the pen
 * canvas (DOM) into the pure recognizer and into sample files unchanged.
 *
 * Coordinates are CSS pixels of the writing area, y pointing down. `t` is
 * milliseconds since the first point of the ink, `p` the pen pressure in
 * [0, 1] (0.5 for a mouse or a finger that reports none).
 */
export type Point = readonly [x: number, y: number, t: number, p: number]

/** One stroke: the points between pen down and pen up, at least one. */
export type Stroke = readonly Point[]

/** Strokes in the order they were written. */
export type Ink = readonly Stroke[]

/** An axis-aligned box: left, top, right, bottom. */
export interface Bounds {
  readonly x0: number
  readonly y0: number
  readonly x1: number
  readonly y1: number
}

/**
 * Where the student is asked to write: the top line and the baseline of the
 * writing area, like the lines in a school exercise book. A digit goes from
 * the top line down to the baseline.
 */
export interface Guides {
  readonly top: number
  readonly baseline: number
}

/**
 * The size of writing a symbol is measured against: the height of a digit and
 * the vertical middle of a digit. Small marks (dots, commas) and raised
 * exponents are told apart from digits by their size and place relative to it.
 */
export interface Reference {
  readonly height: number
  readonly mid: number
}

export function referenceOf(guides: Guides): Reference {
  const height = Math.max(1, guides.baseline - guides.top)
  return { height, mid: (guides.top + guides.baseline) / 2 }
}
