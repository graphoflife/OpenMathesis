/**
 * Helpers shared by the generators of qty.length: converting between units (data, answers, steps
 * and bugs of a conversion).
 */
import { R, rat, type Rational } from '@openmathesis/core'
import type { Said, Step, Toolkit } from '@openmathesis/pack-sdk'
import {
  directionHint,
  explainConvert,
  explainSplit,
  factorEq,
  joined,
  type Len,
  type Mixed,
  MM,
  sayLen,
  sayMixed,
  split,
  total,
  type Unit,
  unitText,
  valueOf,
} from './length.ts'
import { numberValue } from '@openmathesis/pack-sdk'

export const compoundValue = (values: readonly number[]) => ({ kind: 'compound' as const, values })
export const choiceValue = (index: number) => ({ kind: 'choice' as const, index })

/** v · n / d as a number answer value, when it has at most three decimal places. */
function scaled(v: Rational, n: number, d = 1) {
  const r = R.div(R.mul(v, rat(n)), rat(d))
  const places = R.decimalPlaces(r)
  return places !== undefined && places <= 3 ? numberValue(r) : undefined
}

// Converting units --------------------------------------------------------------------

/**
 * A conversion: `from` (one length or a mixed length) into unit `to`, into the two units of
 * `into` (compound answer), or compared with `other` (choice: <, =, >).
 */
export type ConvertData =
  | { readonly form: 'convert'; readonly from: Mixed; readonly to: Unit }
  | { readonly form: 'split'; readonly from: Len; readonly into: readonly [Unit, Unit] }
  | { readonly form: 'compare'; readonly from: Mixed; readonly other: Len }

export const RELS = ['lt', 'eq', 'gt'] as const
type Rel = (typeof RELS)[number]
export const relOf = (a: number, b: number): Rel => (a < b ? 'lt' : a > b ? 'gt' : 'eq')

export function convertAnswer(d: ConvertData) {
  switch (d.form) {
    case 'convert':
      return { kind: 'number' as const, value: valueOf({ mm: total(d.from), u: d.to }) }
    case 'split': {
      const [big, small] = split(d.from.mm, d.into[0], d.into[1]) as [Len, Len]
      return {
        kind: 'compound' as const,
        parts: [
          { value: big.mm / MM[big.u], unit: big.u },
          { value: small.mm / MM[small.u], unit: small.u },
        ],
      }
    }
    case 'compare':
      return {
        kind: 'choice' as const,
        count: 3,
        correct: RELS.indexOf(relOf(total(d.from), d.other.mm)),
      }
  }
}

export function correctValue(d: ConvertData) {
  const a = convertAnswer(d)
  if (a.kind === 'number') return numberValue(a.value)
  if (a.kind === 'compound') return compoundValue(a.parts.map((p) => p.value))
  return choiceValue(a.correct)
}

/** Converting one length into `to` with the factor g instead of the right one. */
export function withFactor(from: Len, to: Unit, g: number) {
  const v = valueOf(from)
  return MM[from.u] > MM[to] ? scaled(v, g) : scaled(v, 1, g)
}

/** Dividing where multiplying is right, and the other way round. */
export function otherWay(from: Len, to: Unit) {
  const v = valueOf(from)
  const f = Math.max(MM[from.u], MM[to]) / Math.min(MM[from.u], MM[to])
  return MM[from.u] > MM[to] ? scaled(v, 1, f) : scaled(v, f)
}

/** The joined-digits value of a two-part mixed length, in the small unit's number. */
export const joinedOf = (m: Mixed) => joined(m[0]!.mm / MM[m[0]!.u], m[1]!.mm / MM[m[1]!.u])

export function convertPrompt(d: ConvertData, t: Toolkit, keypad: 'digits' | 'decimal') {
  switch (d.form) {
    case 'convert':
      return {
        ...t.say('qty.length.prompt.convert', { a: sayMixed(t, d.from), u: d.to }),
        input: { kind: 'number' as const, keypad, unit: { text: unitText(t, d.to) } },
      }
    case 'split':
      return {
        ...t.say('qty.length.prompt.split', {
          a: sayLen(t, d.from),
          big: d.into[0],
          small: d.into[1],
        }),
        input: {
          kind: 'compound' as const,
          units: [unitText(t, d.into[0]), unitText(t, d.into[1])],
        },
      }
    case 'compare': {
      const a = sayMixed(t, d.from)
      const b = sayLen(t, d.other)
      return {
        ...t.say('qty.length.prompt.compare', { a, b }),
        input: {
          kind: 'choice' as const,
          options: RELS.map((rel) => t.say('qty.length.rel', { a, b, rel }).text),
        },
      }
    }
  }
}

export function convertExplain(d: ConvertData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'convert':
      return explainConvert(t, d.from, d.to)
    case 'split':
      return explainSplit(t, d.from, d.into[0], d.into[1])
    case 'compare': {
      const u = d.other.u
      const steps = explainConvert(t, d.from, u).slice(0, -1)
      const a = sayLen(t, { mm: total(d.from), u })
      const b = sayLen(t, d.other)
      steps.push(
        t.say('qty.length.step.compare', {
          rel: t.say('qty.length.rel', { a, b, rel: relOf(total(d.from), d.other.mm) }),
        }),
      )
      steps.push(
        t.say('common.result', {
          result: t.say('qty.length.rel', {
            a: sayMixed(t, d.from),
            b,
            rel: relOf(total(d.from), d.other.mm),
          }),
        }),
      )
      return steps
    }
  }
}

export function convertHints(d: ConvertData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'convert': {
      const big = d.from[0]!.u
      if (d.from.length > 1)
        return [
          t.say('qty.length.hint.mixed', { big, to: d.to }),
          t.say('qty.length.hint.factor', { eq: factorEq(t, big, d.to) }),
        ]
      return [
        directionHint(t, big, d.to),
        t.say('qty.length.hint.factor', { eq: factorEq(t, big, d.to) }),
      ]
    }
    case 'split':
      return [
        t.say('qty.length.hint.split', { a: sayLen(t, d.from), big: d.into[0] }),
        t.say('qty.length.hint.factor', { eq: factorEq(t, d.into[0], d.into[1]) }),
      ]
    case 'compare':
      return [
        t.say('qty.length.hint.same-unit', { u: d.other.u }),
        t.say('qty.length.hint.factor', { eq: factorEq(t, d.from[0]!.u, d.other.u) }),
      ]
  }
}
