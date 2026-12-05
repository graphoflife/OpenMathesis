/** Helpers shared by the generators of geo.volume: units, values in hundredths, the result step. */
import { E, rat, type Equation, type Expr, type Rational } from '@openmathesis/core'
import type { Said, Step, Toolkit } from '@openmathesis/pack-sdk'

/** Units of this topic; their texts come from the messages (`geo.volume.unit.<u>`). */
export type Unit = 'cm' | 'cm2' | 'cm3' | 'dm' | 'dm2' | 'dm3' | 'l' | 'm' | 'm2'

/** The unit as a message argument: written "cm³", spoken "Kubikzentimeter". */
export const unit = (t: Toolkit, u: Unit): Said => t.say(`geo.volume.unit.${u}`)

/** The unit beside the answer box. */
export const unitInput = (t: Toolkit, u: Unit) => ({ text: t.msg(`geo.volume.unit.${u}`) })

/** A scene label such as "5 cm" or "2,5 m" (a number in the locale's notation). */
export const label = (t: Toolkit, value: number | Rational, u: Unit): string =>
  `${t.num(value)} ${t.msg(`geo.volume.unit.${u}`)}`

/** π as the school uses it here: 3.14. */
export const PI: Rational = rat(314, 100)

export const n = (v: number | Rational): Expr => E.num(v)

/** The equation left = right, both sides as expressions. */
export const eq = (left: Expr, right: number | Rational): Equation => E.eq(left, n(right))

/** A product of numbers, written with dots: 4 · 5 · 6. */
export const times = (...factors: (number | Rational)[]): Expr => E.mul(...factors.map(n))

/** The last step: "The volume is 120 cm³." */
export function resultStep(t: Toolkit, what: string, value: number | Rational, u: Unit): Step {
  return t.say(`geo.volume.result.${what}`, { v: value, u: unit(t, u) })
}
