/**
 * Column arithmetic shared by the written methods (theory.md sections 1 and 5):
 * the columns of an addition and of a subtraction by adding on (Ergänzen mit
 * Erweitern), and the written layout on squared paper (`column-calc` scene).
 * Places count from the ones: place 0 is the ones column.
 */
import type { ColumnCalcScene } from '@openmathesis/pack-sdk'

/** Digit of v at place i (0 = ones). */
export const digitAt = (v: number, i: number) => Math.floor(v / 10 ** i) % 10

/** Number of digits of a whole number. */
export const lengthOf = (v: number) => String(v).length

/** Select keys of the places, for messages: "Einer", "Zehner" … */
const PLACES = [
  'ones',
  'tens',
  'hundreds',
  'thousands',
  'tenthousands',
  'hundredthousands',
  'millions',
] as const
export const placeName = (i: number): string => PLACES[i] ?? 'millions'

/** The digits of a number from the left, as one string per digit. */
export const digitsLeft = (v: number) => [...String(v)].map(Number)

/** One column of a written addition. */
export interface AddColumn {
  readonly place: number
  /** Digits of the addends that reach this place, top to bottom. */
  readonly digits: readonly number[]
  readonly carryIn: number
  /** Digits plus the carry in. */
  readonly sum: number
  /** What is written under the line: the ones digit of the sum, or the whole sum in the last column. */
  readonly write: number
  readonly carryOut: number
  readonly last: boolean
}

/** The columns of nums[0] + nums[1] + …, from the ones. */
export function addColumns(nums: readonly number[]): AddColumn[] {
  const width = Math.max(...nums.map(lengthOf))
  const out: AddColumn[] = []
  let carry = 0
  for (let i = 0; i < width; i++) {
    const digits = nums.filter((v) => lengthOf(v) > i).map((v) => digitAt(v, i))
    const sum = digits.reduce((a, b) => a + b, 0) + carry
    const last = i === width - 1
    out.push({
      place: i,
      digits,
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

/** Number of columns that pass a carry on (including a carry into a new place). */
export const carryCount = (nums: readonly number[]) =>
  addColumns(nums).filter((c) => c.carryOut > 0 || (c.last && c.sum >= 10)).length

/** One column of m − s by adding on: "lower plus □ is upper (or upper plus 10)". */
export interface SubColumn {
  readonly place: number
  /** Digit of the minuend. */
  readonly top: number
  /** Digit of the subtrahend; undefined where s has no more digits. */
  readonly low: number | undefined
  readonly carryIn: number
  /** Lower digit plus the carry in. */
  readonly base: number
  /** The upper digit, plus 10 when the lower one is larger. */
  readonly target: number
  /** The digit written: target − base. */
  readonly write: number
  readonly carryOut: number
  /** The leftmost column of the minuend. */
  readonly last: boolean
}

/** The columns of m − s (m > s) by adding on, from the ones. */
export function subColumns(m: number, s: number): SubColumn[] {
  const width = lengthOf(m)
  const out: SubColumn[] = []
  let carry = 0
  for (let i = 0; i < width; i++) {
    const top = digitAt(m, i)
    const low = i < lengthOf(s) ? digitAt(s, i) : undefined
    const base = (low ?? 0) + carry
    const borrow = base > top ? 1 : 0
    const target = top + 10 * borrow
    out.push({
      place: i,
      top,
      low,
      carryIn: carry,
      base,
      target,
      write: target - base,
      carryOut: borrow,
      last: i === width - 1,
    })
    carry = borrow
  }
  return out
}

/** Number of carries of m − s. */
export const borrowCount = (m: number, s: number) =>
  subColumns(m, s).filter((c) => c.carryOut > 0).length

/** One operand row of a layout: the number's text, shifted left by `shift` squares (a misaligned row). */
export interface LayoutRow {
  readonly text: string
  readonly shift?: number
}

/**
 * A written calculation: the operand rows (the sign before the last one, at
 * the left edge), a small carry row, the rule and the result row.
 * `carries[i]` is the carry written in the column of place i.
 */
export function layoutScene(
  sign: '+' | '−',
  rows: readonly LayoutRow[],
  carries: readonly (number | undefined)[],
  result: string,
): ColumnCalcScene {
  const inner = Math.max(
    ...rows.map((r) => r.text.length + (r.shift ?? 0)),
    result.length,
    carries.length,
  )
  const width = inner + 1
  const lines: ColumnCalcScene['lines'][number][] = rows.map((r, i) => {
    const body = r.text + ' '.repeat(r.shift ?? 0)
    return i === rows.length - 1
      ? { text: sign + ' '.repeat(inner - body.length) + body }
      : { text: body }
  })
  if (carries.some((c) => c !== undefined && c > 0)) {
    const text = Array.from({ length: inner }, (_, j) => {
      const c = carries[inner - 1 - j]
      return c !== undefined && c > 0 ? String(c) : ' '
    })
      .join('')
      .trimStart()
    lines.push({ text, small: true })
  }
  lines.push({ text: result, rule: true })
  return { type: 'column-calc', width, lines }
}

/** The result row after the columns up to place `upTo` are done: digits there, spaces before. */
export function partialResult(digits: readonly number[], upTo: number): string {
  // digits[i] is the digit written at place i (the last entry may have two digits).
  return digits
    .slice(0, upTo + 1)
    .map(String)
    .reverse()
    .join('')
}
