/** Helpers shared by the generators of num.numbers-1000: places, pictures, equations with a box. */
import { E, type Expr } from '@openmathesis/core'
import type {
  BaseTenBlocksScene,
  NumberLineScene,
  PlaceValueTableScene,
  Said,
  Toolkit,
} from '@openmathesis/pack-sdk'

export const same = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

export const n = (value: number) => E.num(value)

/** Hundreds, tens and ones of 0–999. */
export function digitsOf(x: number): [number, number, number] {
  return [Math.floor(x / 100) % 10, Math.floor(x / 10) % 10, x % 10]
}

/** 347 → 300 + 40 + 7; places with digit 0 are left out (305 → 300 + 5). */
export function partsExpr(x: number): Expr {
  const parts = digitsOf(x)
    .map((d, i) => d * 10 ** (2 - i))
    .filter((v) => v > 0)
  return parts.length === 1 ? n(parts[0]!) : E.add(...parts.map(n))
}

export function blocks(
  hundreds: number,
  tens: number,
  ones: number,
  conceal = false,
): BaseTenBlocksScene {
  return {
    type: 'base-ten-blocks',
    groups: [{ hundreds, tens, ones }],
    ...(conceal ? { conceal } : {}),
  }
}

/**
 * Place-value table H Z E of a number; with `emptyZeros` a 0 is an empty cell
 * (the picture of the placeholder task), otherwise it is written.
 */
export function table(
  numbers: readonly number[],
  emptyZeros = false,
  conceal = false,
): PlaceValueTableScene {
  return {
    type: 'place-value-table',
    places: [2, 1, 0],
    rows: numbers.map((x) => {
      const [h, t, u] = digitsOf(x)
      const lead = (d: number, i: number) =>
        (i === 0 && d === 0) || (i === 1 && h === 0 && d === 0) ? null : d
      return {
        digits: [h, t, u].map((d, i) => (emptyZeros && d === 0 ? null : lead(d, i))),
      }
    }),
    ...(conceal ? { conceal } : {}),
  }
}

/** A number line with ten ticks from `min`, labels at min, min + 5 ticks and the end. */
export function zoomLine(
  min: number,
  tick: number,
  extra: Pick<NumberLineScene, 'marks' | 'jumps' | 'conceal'>,
): NumberLineScene {
  return { type: 'number-line', min, max: min + 10 * tick, tick, labelEvery: 5, ...extra }
}

export type Token = number | null | '+' | '='

/**
 * An equation with a box, e.g. 347 = 300 + □ + 7: LaTeX text, and a spoken
 * form with the locale's words for plus, equals and the box.
 */
export function equationSaid(t: Toolkit, tokens: readonly Token[]): Said {
  const latex = tokens
    .map((x) => (x === null ? '\\square' : typeof x === 'number' ? t.latex(n(x)) : x))
    .join(' ')
  const word = (key: string) => t.say(`num.numbers-1000.read.${key}`).spoken
  const spoken = tokens
    .map((x) =>
      x === null ? word('box') : x === '+' ? word('plus') : x === '=' ? word('equals') : t.num(x),
    )
    .join(' ')
  return { text: `$${latex}$`, spoken }
}
