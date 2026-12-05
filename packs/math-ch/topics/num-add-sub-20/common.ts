/** Helpers shared by the generator files of num.add-sub-20: level names and pictures. */
import { E } from '@openmathesis/core'
import type {
  DotFieldScene,
  EqualGroupsScene,
  NumberLineScene,
  Tone,
  TwentyFrameScene,
} from '@openmathesis/pack-sdk'

export const same = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

export const n = (value: number) => E.num(value)

/** Zahlendreher (num.count20.teen-digits-reversed): 10·u + 1 for 12–19, else undefined. */
export const reversedTeen = (x: number) => (x >= 12 && x <= 19 ? 10 * (x - 10) + 1 : undefined)

/** Twenty-frame with groups of counters (filled row by row); the last `crossedOut` are crossed out. */
export function frame(
  groups: readonly (readonly [number, Tone])[],
  crossedOut = 0,
  conceal = false,
): TwentyFrameScene {
  const counters = groups.filter(([count]) => count > 0).map(([count, tone]) => ({ count, tone }))
  return {
    type: 'twenty-frame',
    counters,
    ...(crossedOut > 0 ? { crossedOut } : {}),
    ...(conceal ? { conceal } : {}),
  }
}

/** A double as two equal rows of `a` dots (the dot field leaves a gap after five). */
export function twoRows(a: number, conceal = false): DotFieldScene {
  return { type: 'dot-field', rows: 2, cols: a, ...(conceal ? { conceal } : {}) }
}

/** Sharing: two plates with `each` counters and `loose` counters still to share. */
export function plates(each: number, loose = 0): EqualGroupsScene {
  return { type: 'equal-groups', groups: 2, each, ...(loose > 0 ? { loose } : {}) }
}

/** "+3" or "−3" as a jump label (minus sign U+2212). */
export const jumpLabel = (k: number) => (k < 0 ? `−${-k}` : `+${k}`)

type Marks = NonNullable<NumberLineScene['marks']>
type Jumps = NonNullable<NumberLineScene['jumps']>

/** Rechenstrich (empty number line, 0–20 as the frame of the drawing) with marks and jumps. */
export function rechenstrich(marks: Marks, jumps: Jumps, conceal = false): NumberLineScene {
  return {
    type: 'number-line',
    min: 0,
    max: 20,
    tick: 1,
    labelEvery: 1,
    empty: true,
    marks,
    jumps,
    ...(conceal ? { conceal } : {}),
  }
}

/** Jumps from `from` to `to` through 10 when the way crosses it (8 → 10 → 13), labelled +k / −k. */
export function jumpsVia10(from: number, to: number): Jumps {
  const crosses = (from < 10 && to > 10) || (from > 10 && to < 10)
  const legs = crosses
    ? [
        [from, 10],
        [10, to],
      ]
    : [[from, to]]
  return legs.map(([a, b]) => ({ from: a!, to: b!, label: jumpLabel(b! - a!) }))
}

/** The marks of such a way: start and end in tone a, the ten (if passed) in tone b. */
export function marksVia10(from: number, to: number): Marks {
  const crosses = (from < 10 && to > 10) || (from > 10 && to < 10)
  return [
    { at: from, tone: 'a' },
    ...(crosses ? [{ at: 10, tone: 'b' as const }] : []),
    { at: to, tone: 'a' },
  ]
}
