/** Helpers shared by the generator files of num.numbers-100: digits, pictures and rows. */
import { E } from '@openmathesis/core'
import type {
  BaseTenBlocksScene,
  HundredChartScene,
  NumberLineScene,
  PlaceValueTableScene,
  Said,
  Tone,
  Toolkit,
} from '@openmathesis/pack-sdk'
import { MINUS } from '../num-add-sub-20/generators.ts'

export const same = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

export const n = (value: number) => E.num(value)

export const tensOf = (x: number) => Math.floor(x / 10)
export const onesOf = (x: number) => x % 10

/**
 * Zahlendreher (`num.place100.digits-reversed`): 10·u + t for a two-digit
 * number, only when u ≠ 0 and u ≠ t (theory.md section 6).
 */
export function reversed(x: number): number | undefined {
  const t = tensOf(x)
  const u = onesOf(x)
  return x >= 10 && x <= 99 && u !== 0 && u !== t ? 10 * u + t : undefined
}

/** Base-ten blocks: one group of tens rods and unit cubes per entry. */
export function blocks(
  groups: readonly (readonly [number, number, Tone?])[],
  conceal = false,
): BaseTenBlocksScene {
  return {
    type: 'base-ten-blocks',
    groups: groups.map(([tens, ones, tone]) => ({
      hundreds: 0,
      tens,
      ones,
      ...(tone ? { tone } : {}),
    })),
    ...(conceal ? { conceal } : {}),
  }
}

/** Place-value table with the columns tens and ones and one row of digits. */
export function table(t: number, u: number, conceal = false): PlaceValueTableScene {
  return {
    type: 'place-value-table',
    places: [1, 0],
    rows: [{ digits: [t, u] }],
    ...(conceal ? { conceal } : {}),
  }
}

type Marks = NonNullable<NumberLineScene['marks']>
type Jumps = NonNullable<NumberLineScene['jumps']>

/** A number line with a scale. */
export function line(
  min: number,
  max: number,
  tick: number,
  labelEvery: number,
  marks: Marks,
  jumps: Jumps = [],
  conceal = false,
): NumberLineScene {
  return {
    type: 'number-line',
    min,
    max,
    tick,
    labelEvery,
    marks,
    ...(jumps.length ? { jumps } : {}),
    ...(conceal ? { conceal } : {}),
  }
}

/** Rechenstrich (empty number line): marks and jumps only, no scale. */
export function rechenstrich(marks: Marks, jumps: Jumps, conceal = false): NumberLineScene {
  const stops = [...marks.map((m) => m.at), ...jumps.flatMap((j) => [j.from, j.to])]
  return {
    type: 'number-line',
    min: Math.min(...stops),
    max: Math.max(...stops),
    tick: 1,
    labelEvery: 1,
    empty: true,
    marks,
    jumps,
    ...(conceal ? { conceal } : {}),
  }
}

/** "+2" or "−10" as a jump label (minus sign U+2212). */
export const stepLabel = (k: number) => (k < 0 ? `${MINUS}${-k}` : `+${k}`)

/** The row of the hundred chart 1–100 that holds x (0 for 1–10, 9 for 91–100). */
export const chartRow = (x: number) => Math.floor((x - 1) / 10)

/** A window of three rows of the hundred chart 1–100 around the row of x. */
export function chartWindow(x: number): { start: number; rows: number } {
  const top = Math.min(Math.max(chartRow(x) - 1, 0), 7)
  return { start: 10 * top + 1, rows: 3 }
}

/** Hundred chart (1–100 layout) window. */
export function chart(
  window: { start: number; rows: number },
  extra: Pick<HundredChartScene, 'marks' | 'blank' | 'ask' | 'conceal'>,
): HundredChartScene {
  return { type: 'hundred-chart', ...window, ...extra }
}

/** A plain list of numbers with the asked place as a box: "35, 40, 45, □". */
export function rowSaid(t: Toolkit, items: readonly (number | null)[]): Said {
  const text = items.map((x) => (x === null ? '□' : t.num(x))).join(', ')
  return { text, spoken: items.map((x) => (x === null ? '…' : t.num(x))).join(', ') }
}

/** An empty box as a message argument (its spoken form comes from the prompt's `.spoken` key). */
export const BOX: Said = { text: '$\\square$', spoken: '…' }

export type ChainToken = number | null | '<' | '>' | '='

/** A chain such as "□ < 34 < 40" as inline math; prompts give their own spoken form. */
export function chainSaid(t: Toolkit, tokens: readonly ChainToken[]): Said {
  const latex = tokens
    .map((x) => (x === null ? '\\square' : typeof x === 'number' ? t.latex(n(x)) : x))
    .join(' ')
  const plain = tokens.map((x) => (x === null ? '□' : typeof x === 'number' ? t.num(x) : x))
  return { text: `$${latex}$`, spoken: plain.join(' ') }
}

/** Numbers in order, smallest first: "9 < 29 < 30 < 92", read as the list. */
export function chainOf(t: Toolkit, numbers: readonly number[]): Said {
  const sorted = [...numbers].sort((x, y) => x - y)
  return {
    text: `$${sorted.map((x) => t.latex(n(x))).join(' < ')}$`,
    spoken: sorted.map((x) => t.num(x)).join(', '),
  }
}
