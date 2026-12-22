/** The bounds the scene checks share (sizes, finite values, short labels). */
import type { Point } from './types.ts'

/** One problem, or undefined when the value is fine. */
export type Problem = string | undefined
export type Add = (problem: Problem) => void

export const MAX_VALUE = 1e9
export const MAX_TEXT = 12

/** Pattern of a picture name (as in `@openmathesis/pictures`; the validator checks the set). */
export const PICTURE_NAME = /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/

/** Characters allowed in a column-calc line. */
export const COLUMN_CHARS = /^[0-9+−·:=.,? ]*$/

export const TONES_D: readonly string[] = ['a', 'b', 'c', 'd']

export const natural = (n: number, what: string): Problem =>
  !Number.isInteger(n) || n < 0 ? `${what} must be a natural number` : undefined

/** Undefined (absent) is fine. */
export const whole = (n: number | undefined, lo: number, hi: number, what: string): Problem =>
  n !== undefined && (!Number.isInteger(n) || n < lo || n > hi)
    ? `${what} must be a whole number from ${lo} to ${hi}`
    : undefined

export const value = (v: number | null, what: string): Problem =>
  v !== null && (!Number.isFinite(v) || Math.abs(v) > MAX_VALUE)
    ? `${what} must be a number up to 10^9`
    : undefined

export const text = (s: string | null | undefined, what: string): Problem =>
  s != null && s.length > MAX_TEXT ? `${what} longer than ${MAX_TEXT} characters` : undefined

export const most = (n: number, max: number, what: string): Problem =>
  n > max ? `more than ${max} ${what}` : undefined

export const close = (a: number, b: number) =>
  Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b))

export const finite = (p: Point) => p.length === 2 && p.every((v) => Number.isFinite(v))
