/**
 * Pieces shared by the generators, lessons and summary of num.mul-semi:
 * place-value parts, the estimate, the area model (strip and Malkreuz) and
 * number chains such as 25 · 16 = 50 · 8 = 100 · 4.
 */
import { E, type Expr } from '@openmathesis/core'
import type { AreaModelScene, Said, Toolkit } from '@openmathesis/pack-sdk'

export const n = (v: number) => E.num(v)
export const times = (a: number, b: number) => E.mul(n(a), n(b))
export const product = (a: number, b: number) => E.eq(times(a, b), n(a * b))

/** The place-value parts of a whole number, largest first, without zero digits: 247 → 200, 40, 7. */
export function placeParts(v: number): number[] {
  const digits = [...String(v)].map(Number)
  return digits.map((d, i) => d * 10 ** (digits.length - 1 - i)).filter((p) => p > 0)
}

/** The non-zero digit and its place: 300 → digit 3, place 2. */
export function digitPlace(part: number): { digit: number; place: number } {
  let digit = part
  let place = 0
  while (digit >= 10 && digit % 10 === 0) {
    digit /= 10
    place++
  }
  return { digit, place }
}

/** v = 200 + 40 + 7. */
export const splitEq = (v: number) => E.eq(n(v), E.add(...placeParts(v).map(n)))

/**
 * The factor rounded for an estimate (theory.md section 1): two-digit
 * numbers to tens (38 → 40); larger ones to one significant digit, to a
 * half step or to two significant digits, whichever is first within 12 %
 * (247 → 250, 365 → 400, 1208 → 1200).
 */
export function roughly(v: number): number {
  if (v < 100) return Math.round(v / 10) * 10
  const unit = 10 ** (String(v).length - 1)
  for (const step of [unit, unit / 2, unit / 10]) {
    const r = Math.round(v / step) * step
    if (Math.abs(r - v) <= 0.12 * v) return r
  }
  return v
}

/** a = b = c as one formula: 25 · 16 = 50 · 8 = 100 · 4. */
export function chain(t: Toolkit, exprs: readonly Expr[]): Said {
  return {
    text: `$${exprs.map((e) => t.latex(e)).join(' = ')}$`,
    spoken: exprs.map((e) => t.plain(e)).join(' = '),
  }
}

/** Numbers in the locale's plain form, for labels and cells. */
const label = (t: Toolkit, v: number) => t.plain(n(v))

/**
 * A rectangle d high, cut along the other factor's parts: 6 · 247 as
 * 6 · 200, 6 · 40 and 6 · 7. Widths follow the parts, but a small part
 * keeps a readable width. `filled` cells show their product.
 */
export function stripScene(
  t: Toolkit,
  d: number,
  parts: readonly number[],
  filled: number,
): AreaModelScene {
  const total = parts.reduce((s, p) => s + p, 0)
  return {
    type: 'area-model',
    rows: [label(t, d)],
    cols: parts.map((p) => label(t, p)),
    colSizes: parts.map((p) => Math.max(p, 0.15 * total)),
    cells: [parts.map((p, i) => (i < filled ? label(t, d * p) : null))],
  }
}

/** The Malkreuz of a · b: parts as heads, the first `filled` cells (row by row) with their product. */
export function crossScene(
  t: Toolkit,
  rows: readonly number[],
  cols: readonly number[],
  filled: number,
): AreaModelScene {
  return {
    type: 'area-model',
    cross: true,
    rows: rows.map((r) => label(t, r)),
    cols: cols.map((c) => label(t, c)),
    cells: rows.map((r, i) =>
      cols.map((c, j) => (i * cols.length + j < filled ? label(t, r * c) : null)),
    ),
  }
}

/** The rectangle of a · b cut into its place-value pieces, drawn to scale. */
export function rectangleScene(t: Toolkit, a: number, b: number): AreaModelScene {
  const rows = placeParts(a)
  const cols = placeParts(b)
  return {
    type: 'area-model',
    rows: rows.map((r) => label(t, r)),
    cols: cols.map((c) => label(t, c)),
    rowSizes: rows,
    colSizes: cols,
    cells: rows.map((r) => cols.map((c) => label(t, r * c))),
  }
}

/** The semi-written layout, one true equation per line: the task, then one line per part. */
export function layout(t: Toolkit, lines: readonly (readonly [number, number])[]): string {
  const line = ([a, b]: readonly [number, number]) => t.latex(product(a, b)).replace(' = ', ' &= ')
  return `\\begin{aligned} ${lines.map(line).join(' \\\\ ')} \\end{aligned}`
}
