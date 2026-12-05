/**
 * Pieces shared by the generators, lessons and summary of num.round-estimate:
 * whole-number rounding (half up, theory.md section 1), place names for the
 * messages, the ≈ sign as one piece of math, numbers with kept zeros (3.0,
 * Fr. 4.90) and the neighbours number line.
 */
import { E, rat, type Equation, type Expr } from '@openmathesis/core'
import type { NumberLineScene, Said, Toolkit } from '@openmathesis/pack-sdk'

export const n = (v: number) => E.num(v)

/** v rounded to a multiple of p, the middle going up (kaufmännisches Runden). Whole numbers only. */
export function roundTo(v: number, p: number): number {
  const q = Math.floor(v / p)
  return (v - q * p) * 2 >= p ? (q + 1) * p : q * p
}

/** v cut off to a multiple of p (the lower neighbour). */
export const truncTo = (v: number, p: number) => Math.floor(v / p) * p

/** The digit just right of the rounding place p (p ≥ 10): 368, 100 → 6. */
export const nextDigit = (v: number, p: number) => Math.floor((v % p) / (p / 10))

/** Number of digits of a positive whole number. */
export const digitCount = (v: number) => String(Math.floor(Math.abs(v))).length

/** Select keys of the places 10^0 … 10^6 in the messages. */
const PLACE_KEYS = [
  'ones',
  'tens',
  'hundreds',
  'thousands',
  'tenthousands',
  'hundredthousands',
  'millions',
] as const

/** The message key of the place 10^k. */
export const placeKey = (k: number): string => PLACE_KEYS[k] ?? 'millions'

/** LaTeX of a number as formatted for text (keeps trailing zeros such as 3.0). */
function latexNumber(text: string): string {
  return text
    .replace('\u2212', '-')
    .replace(/,/g, '{,}')
    .replace(/\u2019/g, '\\text{\u2019}')
    .replace(/\u202f/g, '\\,')
}

/** m · 10^−q as written, with q decimals (4.90, 3.0): display text. */
export const fixedText = (t: Toolkit, m: number, q: number) =>
  t.num(rat(m, 10 ** q), { minFractionDigits: q })

/** m · 10^−q as written, with q decimals: LaTeX. */
export const fixedLatex = (t: Toolkit, m: number, q: number) => latexNumber(fixedText(t, m, q))

/** A number with its decimals as written, as a message argument. */
export const fixedSaid = (t: Toolkit, m: number, q: number): Said => ({
  text: fixedText(t, m, q),
  spoken: t.speak(rat(m, 10 ** q)),
})

/** Math given as LaTeX, spoken from an equivalent expression. */
export const latexSaid = (t: Toolkit, latex: string, spoken: Expr | Equation): Said => ({
  text: `$${latex}$`,
  spoken: t.speak(spoken),
})

/**
 * "left ≈ right" as one piece of math; the spoken form says "ungefähr"
 * (message `num.round.approx`).
 */
export function approxSaid(
  t: Toolkit,
  left: { latex: string; spoken: Expr | Equation },
  right: { latex: string; spoken: Expr | Equation },
): Said {
  return {
    text: `$${left.latex} \\approx ${right.latex}$`,
    spoken: t.say('num.round.approx', {
      a: latexSaid(t, left.latex, left.spoken),
      b: latexSaid(t, right.latex, right.spoken),
    }).spoken,
  }
}

/** Shorthand: a whole-number expression for approxSaid. */
export const mathPart = (t: Toolkit, e: Expr | Equation) => ({ latex: t.latex(e), spoken: e })

/**
 * The number line between the two neighbours, ticks every tenth of the
 * step, labelled at the neighbours and the middle (theory.md section 4).
 */
export function neighboursLine(
  low: number,
  step: number,
  marks: readonly { at: number; tone?: 'a' | 'b' | 'c' }[],
  span = 1,
): NumberLineScene {
  return {
    type: 'number-line',
    min: low,
    max: low + span * step,
    tick: step / 10,
    labelEvery: 5,
    marks: marks.map((m) => ({ at: m.at, tone: m.tone ?? 'a' })),
  }
}

/** Options in ascending order (the place of the right one follows from the data). */
export function sortedOptions(values: readonly number[]): number[] {
  return [...new Set(values)].sort((a, b) => a - b)
}
