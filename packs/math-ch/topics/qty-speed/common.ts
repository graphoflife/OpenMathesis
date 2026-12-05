/** Helpers of qty.speed: quantities with their units, times as "1 h 30 min", exact checks. */
import { R, rat, type Rational } from '@openmathesis/core'
import type { Said, Toolkit } from '@openmathesis/pack-sdk'

export const K = 'qty.speed'

/** Units of the topic; their texts come from the messages (`qty.speed.unit.*`). */
export type Unit = 'km' | 'kmh' | 'h' | 'min' | 'm' | 's' | 'ms'

/** The unit as text, e.g. "km/h". */
export const unitText = (t: Toolkit, unit: Unit): string => t.msg(`${K}.unit.${unit}`)

/** A quantity in running text: "80 km/h", spoken "80 Kilometer pro Stunde". */
export const qty = (t: Toolkit, unit: Unit, v: number | Rational): Said =>
  t.say(`${K}.q.${unit}`, { v })

/** A duration of T minutes as "2 h 15 min", "45 min" or "3 h". */
export function time(t: Toolkit, T: number): Said {
  const h = Math.floor(T / 60)
  const m = T % 60
  if (h === 0) return t.say(`${K}.time.min`, { m })
  if (m === 0) return t.say(`${K}.time.h`, { h })
  return t.say(`${K}.time.hmin`, { h, m })
}

/** T minutes in hours, exactly. */
export const hours = (T: number): Rational => rat(T, 60)

/** True if r is a decimal with at most `places` places (a value a student could type). */
export function upTo(r: Rational, places: number): boolean {
  const p = R.decimalPlaces(r)
  return p !== undefined && p <= places
}

/** A rational from a terminating decimal such as 2.5. */
export const dec = (x: number): Rational => R.fromNumber(x)
