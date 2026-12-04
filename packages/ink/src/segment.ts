/**
 * Grouping strokes into symbols (docs/specs/ink.md, "Segmentation"). Strokes
 * are sorted by their left edge. A group is a run of up to four neighbours in
 * that order whose horizontal ranges overlap (a crossed 7, a plus, a percent
 * sign). Which grouping wins is decided together with the classifier and the
 * answer grammar by a search over all groupings: the readers call
 * `searchLine`.
 */
import { overlap, strokeBounds, union, unionAll } from './geometry.ts'
import type { Classification, Classifier } from './classify.ts'
import { SHAPES, type Shape } from './shapes.ts'
import type { Bounds, Ink, Reference } from './types.ts'

/** Most strokes one symbol may have. */
export const MAX_GROUP = 4
/** A stroke may join a group when this share of its width overlaps the group (after widening it). */
export const MIN_JOIN = 0.3
/** The group's range is widened by this many reference heights on both sides before measuring. */
export const JOIN_SLACK = 0.1

/** One stroke, or (Ink B) a fraction or root already read, which never joins a group. */
export interface Unit {
  readonly strokes: readonly number[]
  readonly bounds: Bounds
  readonly atom?: boolean
}

export function strokeUnits(ink: Ink, indices: readonly number[]): Unit[] {
  return indices.map((i) => ({ strokes: [i], bounds: strokeBounds(ink[i]!) }))
}

export function sortUnits(units: readonly Unit[]): Unit[] {
  return [...units].sort(
    (a, b) => a.bounds.x0 - b.bounds.x0 || (a.strokes[0] ?? 0) - (b.strokes[0] ?? 0),
  )
}

export const keyOf = (strokes: readonly number[]) => [...strokes].sort((a, b) => a - b).join(',')

/** Ranges narrower than this many reference heights (dots, a vertical 1) count as this wide. */
const MIN_RANGE = 0.06

function widened(b: Bounds, ref: Reference): [number, number] {
  const pad = Math.max(0, MIN_RANGE * ref.height - (b.x1 - b.x0)) / 2
  return [b.x0 - pad, b.x1 + pad]
}

/** Overlap of b's range with a's range, as a share of the narrower one. */
function overlapShare(a: Bounds, b: Bounds, ref: Reference, slack = 0): number {
  const [a0, a1] = widened(a, ref)
  const [b0, b1] = widened(b, ref)
  const o = overlap(a0 - slack, a1 + slack, b0, b1)
  return Math.min(1, o / Math.min(a1 - a0, b1 - b0))
}

export interface Group {
  readonly from: number
  readonly to: number
  readonly strokes: readonly number[]
  readonly key: string
  readonly bounds: Bounds
  /** log prior of joining these strokes (0 for one stroke). */
  readonly join: number
}

/** The groups that start at each unit. */
export function groupsByStart(units: readonly Unit[], ref: Reference): Group[][] {
  const out: Group[][] = units.map(() => [])
  for (let i = 0; i < units.length; i++) {
    let bounds = units[i]!.bounds
    let strokes = [...units[i]!.strokes]
    let join = 0
    out[i]!.push({ from: i, to: i + 1, strokes, key: keyOf(strokes), bounds, join })
    if (units[i]!.atom) continue
    for (let j = i + 1; j < units.length && j - i < MAX_GROUP; j++) {
      const next = units[j]!
      if (next.atom) break
      const share = overlapShare(bounds, next.bounds, ref, JOIN_SLACK * ref.height)
      if (share < MIN_JOIN) break
      join += Math.log(Math.min(1, 0.4 + share))
      bounds = union(bounds, next.bounds)
      strokes = [...strokes, ...next.strokes]
      out[i]!.push({ from: i, to: j + 1, strokes, key: keyOf(strokes), bounds, join })
    }
  }
  return out
}

/** log cost of every symbol: of two readings that explain the strokes equally well, fewer symbols win. */
export const SYMBOL_COST = Math.log(0.75)
/** Strokes closer than this many reference heights count as touching. */
const TOUCH = 0.12

/**
 * log penalty for starting a new symbol at unit j: high when it overlaps unit
 * j − 1, a little when the two touch.
 */
export function splitPenalty(units: readonly Unit[], j: number, ref: Reference): number {
  if (j <= 0 || j >= units.length) return 0
  const a = units[j - 1]!
  const b = units[j]!
  if (a.atom || b.atom) return 0
  const share = overlapShare(a.bounds, b.bounds, ref)
  if (share > 0) return Math.log(1 - 0.9 * share)
  const gap = (b.bounds.x0 - a.bounds.x1) / ref.height
  return gap < TOUCH ? Math.log(0.6 + (0.4 * gap) / TOUCH) : 0
}

/** A small automaton over the tokens a reader allows. */
export interface Grammar<T extends string> {
  readonly start: number
  readonly accept: readonly number[]
  readonly next: (state: number, token: T) => number | undefined
}

/** One option for a group: a shape, the token it stands for, and its score. */
export interface Option<T extends string> {
  readonly shape: Shape
  readonly token: T
  readonly score: number
}

export interface Chosen<T extends string> {
  readonly group: Group
  readonly shape: Shape
  readonly token: T
  readonly cls: Classification | undefined
}

export interface SearchInput<T extends string> {
  readonly ink: Ink
  readonly units: readonly Unit[]
  readonly ref: Reference
  readonly grammar: Grammar<T>
  readonly classify: Classifier
  /** The options for a group, given its classification (undefined for an atom). */
  readonly options: (group: Group, cls: Classification | undefined) => readonly Option<T>[]
}

/**
 * The best grouping and reading of a line: maximizes the sum of option scores,
 * join priors and split penalties over all groupings the grammar accepts. When
 * no grouping is accepted (an unfinished answer), the best one over any end
 * state is returned.
 */
export function searchLine<T extends string>(input: SearchInput<T>): Chosen<T>[] {
  const { units, ref, grammar } = input
  const n = units.length
  if (n === 0) return []
  const byStart = groupsByStart(units, ref)
  const cache = new Map<string, Classification | undefined>()
  const classOf = (g: Group) => {
    if (!cache.has(g.key)) {
      const atom = g.to - g.from === 1 && units[g.from]!.atom
      cache.set(
        g.key,
        atom
          ? undefined
          : input.classify(
              g.strokes.map((s) => input.ink[s]!),
              ref,
            ),
      )
    }
    return cache.get(g.key)
  }
  interface Cell {
    score: number
    back?: { from: number; state: number; group: Group; option: Option<T> }
  }
  const table: Map<number, Cell>[] = Array.from({ length: n + 1 }, () => new Map<number, Cell>())
  table[0]!.set(grammar.start, { score: 0 })
  for (let i = 0; i < n; i++) {
    for (const [state, cell] of table[i]!) {
      for (const group of byStart[i]!) {
        const options = input.options(group, classOf(group))
        const split = splitPenalty(units, group.to, ref)
        for (const option of options) {
          const to = grammar.next(state, option.token)
          if (to === undefined) continue
          const score = cell.score + option.score + group.join + split + SYMBOL_COST
          const target = table[group.to]!.get(to)
          if (!target || score > target.score) {
            table[group.to]!.set(to, { score, back: { from: i, state, group, option } })
          }
        }
      }
    }
  }
  let end: [number, Cell] | undefined
  for (const state of grammar.accept) {
    const cell = table[n]!.get(state)
    if (cell && (!end || cell.score > end[1].score)) end = [state, cell]
  }
  if (!end) {
    for (const entry of table[n]!) if (!end || entry[1].score > end[1].score) end = entry
  }
  if (!end) return []
  const out: Chosen<T>[] = []
  let at = n
  let state = end[0]
  while (at > 0) {
    const back = table[at]!.get(state)?.back
    if (!back) break
    out.push({
      group: back.group,
      shape: back.option.shape,
      token: back.option.token,
      cls: cache.get(back.group.key),
    })
    at = back.from
    state = back.state
  }
  return out.reverse()
}

/** Shapes other than `chosen` among `allowed`, most likely first. */
export function alternativesOf(
  cls: Classification | undefined,
  allowed: readonly Shape[],
  chosen: Shape,
  count = 3,
): Shape[] {
  if (!cls) return []
  return allowed
    .filter((s) => s !== chosen)
    .sort((a, b) => cls.probs[SHAPES.indexOf(b)]! - cls.probs[SHAPES.indexOf(a)]!)
    .slice(0, count)
}

export function boundsOfStrokes(ink: Ink, strokes: readonly number[]): Bounds {
  return unionAll(strokes.map((s) => strokeBounds(ink[s]!)))
}
