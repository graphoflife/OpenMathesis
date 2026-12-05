/** Helpers shared by the generators of data.charts: categories, surveys and small sums. */
import { E, type Equation, type Expr, type Rng } from '@openmathesis/core'
import type { Said, Toolkit } from '@openmathesis/pack-sdk'

export const n = (value: number): Expr => E.num(value)

/** Category labels: message `data.charts.cat.<id>` (at most 12 characters in every language). */
export const CATS = {
  fruit: ['apple', 'pear', 'plum', 'banana', 'cherry'],
  weather: ['sun', 'cloud', 'rain', 'snow'],
  transport: ['foot', 'bike', 'bus', 'scooter', 'car'],
  pet: ['dog', 'cat', 'rabbit', 'hamster', 'fish'],
  sport: ['football', 'swim', 'ski', 'dance', 'floorball'],
  trip: ['zoo', 'lake', 'castle', 'forest', 'museum'],
} as const

export type Context = keyof typeof CATS

/** Survey contexts of the bar charts ("Wie kommst du zur Schule?"). */
export const SURVEYS = ['transport', 'fruit', 'pet', 'sport', 'trip'] as const
export type Survey = (typeof SURVEYS)[number]

/** The label of one category as rich text with its spoken form. */
export const cat = (t: Toolkit, id: string): Said => t.say(`data.charts.cat.${id}`)

/** The labels of all categories, for a chart scene. */
export const catLabels = (t: Toolkit, ids: readonly string[]): string[] =>
  ids.map((id) => t.msg(`data.charts.cat.${id}`))

/** `k` distinct categories of a context, in the context's order. */
export function pickCats(rng: Rng, context: Context, k: number): string[] {
  const all: readonly string[] = CATS[context]
  const chosen = new Set(rng.sample(all, k))
  return all.filter((c) => chosen.has(c))
}

export const sum = (xs: readonly number[]) => xs.reduce((s, x) => s + x, 0)

/** a + b + … = total, as an equation. */
export const sumEq = (xs: readonly number[]): Equation =>
  E.eq(xs.length === 1 ? n(xs[0]!) : E.add(...xs.map(n)), n(sum(xs)))

/** a − b = d, as an equation. */
export const diffEq = (a: number, b: number): Equation => E.eq(E.sub(n(a), n(b)), n(a - b))

/** True when every value occurs once. */
export const allDistinct = (xs: readonly number[]) => new Set(xs).size === xs.length

/** Index of the largest (`most`) or smallest value; undefined when it is not unique. */
export function extremeIndex(values: readonly number[], most: boolean): number | undefined {
  const target = most ? Math.max(...values) : Math.min(...values)
  const at = values.flatMap((v, i) => (v === target ? [i] : []))
  return at.length === 1 ? at[0] : undefined
}

/** "Äpfel 7, Birnen 12, Zwetschgen 4": each category with its value, for a step. */
export const valueList = (t: Toolkit, ids: readonly string[], values: readonly number[]): string =>
  ids.map((id, i) => `${t.msg(`data.charts.cat.${id}`)} ${t.num(values[i]!)}`).join(', ')

/** "5, 10, 15": counting in steps of `step` up to `top`. */
export const countList = (t: Toolkit, step: number, top: number): string =>
  Array.from({ length: Math.floor(top / step) }, (_, k) => t.num(step * (k + 1))).join(', ')
