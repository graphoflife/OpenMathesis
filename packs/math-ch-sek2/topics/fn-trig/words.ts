/** Shown and spoken pieces of fn.trig: degrees, decimals in LaTeX, joined sentences. */
import { E, R, type Rational } from '@openmathesis/core'
import type { Said, Toolkit } from '@openmathesis/pack-sdk'

const asRational = (v: number | Rational): Rational => (typeof v === 'number' ? R.fromNumber(v) : v)

/** "150°" in running text, "150 Grad" spoken. */
export const degSaid = (t: Toolkit, v: number | Rational): Said =>
  t.say('fn.trig.deg', { v: asRational(v) })

/** A number as LaTeX in the locale's notation. */
export const numLatex = (t: Toolkit, v: number | Rational) => t.latex(E.num(asRational(v)))

/** 150^\circ. */
export const degLatex = (t: Toolkit, v: number | Rational) => `${numLatex(t, v)}^\\circ`

/** The locale's multiplication sign in LaTeX. */
export const dot = (t: Toolkit) => (t.notation.times === '×' ? '\\times' : '\\cdot')

/** Several sentences as one. */
export function join(...parts: readonly (Said | undefined)[]): Said {
  const ps = parts.filter((p): p is Said => p !== undefined)
  return { text: ps.map((p) => p.text).join(' '), spoken: ps.map((p) => p.spoken).join(' ') }
}
