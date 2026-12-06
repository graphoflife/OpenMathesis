/** Small helpers the four generators of geo.trig-general share. */
import { R, rat, type LocalizedText, type Rational } from '@openmathesis/core'
import {
  distinctBugs,
  localized,
  type BugDef,
  type Said,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import {
  chain,
  degLabel,
  lenLabel,
  mDeg,
  mGreek,
  namedLen,
  val,
  type Greek,
} from '../geo-trig-right/trig.ts'
import { KG } from './geo.ts'

/** Level names in the five locales. */
export const names = (de: string, fr: string, it: string, en: string, rm: string): LocalizedText =>
  localized(de, fr, it, en, rm)

export const LENGTH_TOLERANCE = rat(1, 100)
export const ANGLE_TOLERANCE = rat(1, 10)
/** For results computed through a rounded intermediate step (areas from a rounded angle). */
export const AREA_TOLERANCE = rat(1, 10)

/** Several sentences as one. */
export function join(...parts: readonly (Said | undefined)[]): Said {
  const ps = parts.filter((p): p is Said => p !== undefined)
  return { text: ps.map((p) => p.text).join(' '), spoken: ps.map((p) => p.spoken).join(' ') }
}

/**
 * distinctBugs for a rounded number answer checked with a tolerance: a bug within the tolerance
 * would be judged correct, so it is dropped as well; so is a negative or undefined value.
 */
export function farBugs(correct: number, tolerance: number, bugs: readonly (BugDef | undefined)[]) {
  return distinctBugs(
    val(correct),
    bugs.map((b) => {
      if (!b || b.answer.kind !== 'number') return b
      const x = R.toNumber(b.answer.value)
      if (!Number.isFinite(x) || x <= 0) return undefined
      return Math.abs(x - correct) <= tolerance + 1e-9 ? undefined : b
    }),
  )
}

/** A bug with a number value, or undefined when the value does not exist. */
export function numBug(tag: string, x: number | undefined, places: number): BugDef | undefined {
  if (x === undefined || !Number.isFinite(x)) return undefined
  return { tag, answer: { kind: 'number', value: dec(x, places) } }
}

/** x rounded to `places` decimals as an exact rational (no binary floating-point residue). */
export const dec = (x: number, places: number): Rational =>
  rat(Math.round(x * 10 ** places), 10 ** places)

export const UNIT = 'cm' as const

/** "a = 8 cm". */
export const sideSaid = (t: Toolkit, name: string, x: number) => namedLen(t, name, x, UNIT)
/** "α = 40°". */
export const angleSaid = (t: Toolkit, g: Greek, x: number) =>
  chain(t, mGreek(t, g), ['=', mDeg(t, x)])

/** Figure labels "a = 8 cm", "40°". */
export function sideLabel(t: Toolkit, name: string, x: number) {
  const full = `${name} = ${lenLabel(t, x, UNIT)}`
  return full.length <= 12 ? full : lenLabel(t, x, UNIT)
}
export const angleLabel = (t: Toolkit, x: number) => degLabel(t, x)
export const approxAngleLabel = (t: Toolkit, x: number) => `≈ ${degLabel(t, x)}`

/** The prompt's calculator and rounding sentences. */
export const calculator = (t: Toolkit) => t.say('geo.trig-right.calculator')
export const round1 = (t: Toolkit) => t.say('geo.trig-right.round1')
export const round2 = (t: Toolkit) => t.say('geo.trig-right.round2')
export const noCalculator = (t: Toolkit) => t.say(`${KG}.no-calculator`)
