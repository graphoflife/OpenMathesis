/**
 * Long multiplication and written division (theory.md sections 1 and 5): the
 * digit products of a row, the rows of a product, the steps of a division,
 * and their layouts on squared paper (`column-calc` scene). Places count from
 * the ones: place 0 is the ones.
 */
import type { ColumnCalcScene } from '@openmathesis/pack-sdk'
import { digitAt, lengthOf } from '../num-written-add-sub/columns.ts'

export { digitAt, lengthOf }

/** Select keys of the places, for messages. */
const PLACES = ['ones', 'tens', 'hundreds', 'thousands', 'tenthousands'] as const
export const placeName = (i: number): string => PLACES[i] ?? 'tenthousands'

/** Has a 0 digit after the first one (305, 1053). */
export const hasInnerZero = (v: number) => String(v).slice(1).includes('0')

/** The number without its 0 digits (1053 → 153). */
export const withoutZeros = (v: number) => Number(String(v).replace(/0/g, '')) || 0

// Multiplication ----------------------------------------------------------------------

/** One digit product of a row a · m (m one digit), from the ones. */
export interface DigitProduct {
  readonly place: number
  /** Digit of a. */
  readonly digit: number
  readonly carryIn: number
  /** digit · m + carryIn. */
  readonly sum: number
  /** The ones digit of the sum, or the whole sum at the last digit. */
  readonly write: number
  readonly carryOut: number
  readonly last: boolean
}

export function digitProducts(a: number, m: number): DigitProduct[] {
  const out: DigitProduct[] = []
  let carry = 0
  const len = lengthOf(a)
  for (let i = 0; i < len; i++) {
    const digit = digitAt(a, i)
    const sum = digit * m + carry
    const last = i === len - 1
    out.push({
      place: i,
      digit,
      carryIn: carry,
      sum,
      write: last ? sum : sum % 10,
      carryOut: last ? 0 : Math.floor(sum / 10),
      last,
    })
    carry = Math.floor(sum / 10)
  }
  return out
}

/** One row of a · b: a digit of b (not 0), its place, and a · digit (not shifted). */
export interface MulRow {
  readonly place: number
  readonly digit: number
  readonly value: number
}

/** The rows of a · b, from the highest digit of b (the German-Swiss layout); a 0 gives no row. */
export function mulRows(a: number, b: number): MulRow[] {
  const out: MulRow[] = []
  for (let i = lengthOf(b) - 1; i >= 0; i--) {
    const digit = digitAt(b, i)
    if (digit > 0) out.push({ place: i, digit, value: a * digit })
  }
  return out
}

/** The head line of a product: "347 · 26". */
const mulHead = (a: number, b: number) => `${a} · ${b}`

/** A row of the layout: its text, ending `shift` squares left of the right edge. */
export interface ShiftedRow {
  readonly text: string
  readonly shift: number
}

/**
 * Long multiplication: the head "a · b", the rows (each ending under its digit
 * of b), small carries, then the rule and the result. A one-digit b has no
 * rows: its row is the result.
 */
export function mulScene(
  a: number,
  b: number,
  rows: readonly ShiftedRow[],
  result: string | undefined,
  carries?: string,
): ColumnCalcScene {
  const head = mulHead(a, b)
  const width = Math.max(
    head.length,
    ...rows.map((r) => r.text.length + r.shift),
    result?.length ?? 0,
    (carries?.length ?? 0) + 1,
  )
  const lines: ColumnCalcScene['lines'][number][] = [{ text: head }]
  for (const r of rows) lines.push({ text: r.text, end: width - r.shift })
  if (carries && carries.trim() !== '') lines.push({ text: carries.trimStart(), small: true })
  if (result !== undefined) lines.push({ text: result, rule: true })
  return { type: 'column-calc', width, lines }
}

/** Carries of a row a · m written so far, as a text aligned with the result (place 0 at the right). */
export function rowCarries(products: readonly DigitProduct[], upTo: number): string {
  const len = products.length
  return Array.from({ length: len }, (_, j) => {
    const p = len - 1 - j
    const from = products[p - 1]
    return p >= 1 && p - 1 <= upTo && from && from.carryOut > 0 ? String(from.carryOut) : ' '
  }).join('')
}

/** The digits of a row written so far (from the ones up to `upTo`). */
export const rowSoFar = (products: readonly DigitProduct[], upTo: number) =>
  products
    .slice(0, upTo + 1)
    .map((p) => String(p.write))
    .reverse()
    .join('')

// Division ----------------------------------------------------------------------------

/** One step of a : d: one digit of the quotient. */
export interface DivStep {
  /** The number divided in this step (what was left, with the next digit brought down). */
  readonly part: number
  /** How many digits of a are used so far (the part ends under that digit). */
  readonly end: number
  /** The digit of a brought down in this step (undefined in the first step). */
  readonly down: number | undefined
  readonly digit: number
  readonly product: number
  readonly left: number
}

/** The steps of a : d; the first part is the shortest leading part of a that is at least d. */
export function divSteps(a: number, d: number): DivStep[] {
  const ds = [...String(a)].map(Number)
  let k = 0
  let part = 0
  do {
    part = part * 10 + ds[k]!
    k++
  } while (part < d && k < ds.length)
  const out: DivStep[] = []
  let down: number | undefined
  for (;;) {
    const digit = Math.floor(part / d)
    const product = digit * d
    out.push({ part, end: k, down, digit, product, left: part - product })
    if (k >= ds.length) break
    down = ds[k]!
    part = (part - product) * 10 + down
    k++
  }
  return out
}

/**
 * Written division: the head "a : d = q" (unknown quotient digits as "?"),
 * then the staircase of products and what is left. A step with the digit 0
 * writes no product; its digit is brought down with the next one. One empty
 * square on the left leaves room for the minus signs.
 */
export function divScene(a: number, d: number, known: number): ColumnCalcScene {
  const steps = divSteps(a, d)
  const q = steps.map((s) => String(s.digit)).join('')
  const shown = q.slice(0, known) + '?'.repeat(q.length - Math.min(known, q.length))
  const head = ` ${a} : ${d} = ${shown}`
  const lines: ColumnCalcScene['lines'][number][] = [{ text: head, end: head.length }]
  const at = (k: number) => k + 1
  steps.forEach((s, i) => {
    if (i >= known) return
    const lastStep = i === steps.length - 1
    if (i > 0 && (s.digit > 0 || lastStep)) lines.push({ text: String(s.part), end: at(s.end) })
    if (s.digit > 0) {
      lines.push({ text: `−${s.product}`, end: at(s.end) })
      if (lastStep) lines.push({ text: String(s.left), end: at(s.end), rule: true })
    }
  })
  return { type: 'column-calc', width: head.length, lines }
}

/** The quotient and remainder of a : d. */
export const qr = (a: number, d: number) => ({ q: Math.floor(a / d), r: a % d })
