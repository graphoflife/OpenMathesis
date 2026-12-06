/**
 * Ink A (PLAN.md 9, stage 2): reads what a student wrote into one answer box
 * as a number. The reader only knows the answer *type* (digits, a decimal, a
 * signed number), never the expected value, so it cannot silently correct a
 * wrong answer into the right one.
 */
import type { Classifier } from './classify.ts'
import { strokeBounds } from './geometry.ts'
import {
  alternativesOf,
  searchLine,
  sortUnits,
  strokeUnits,
  type Grammar,
  type Option,
} from './segment.ts'
import { DIGITS, SHAPES, type Shape } from './shapes.ts'
import type { Bounds, Guides, Ink, Reference } from './types.ts'
import { referenceOf } from './types.ts'

/** What a box may contain: whole numbers, decimals, whole numbers with a minus, or both. */
export type NumberType = 'digits' | 'decimal' | 'signed' | 'signedDecimal'

/** Letters of the number grammar: digit, minus, decimal separator. */
type Token = 'D' | 'M' | 'S'

const GRAMMARS: Record<NumberType, Grammar<Token>> = {
  digits: {
    start: 0,
    accept: [1],
    next: (_, t) => (t === 'D' ? 1 : undefined),
  },
  signed: {
    start: 0,
    accept: [1],
    next: (s, t) => (t === 'D' ? 1 : t === 'M' && s === 0 ? 2 : undefined),
  },
  decimal: {
    start: 0,
    accept: [1, 3],
    next: (s, t) => {
      if (t === 'D') return s === 0 || s === 1 ? 1 : s === 2 || s === 3 ? 3 : undefined
      if (t === 'S' && s === 1) return 2
      return undefined
    },
  },
  // 0 start, 4 after the minus, 1 whole part, 2 after the separator, 3 decimals.
  signedDecimal: {
    start: 0,
    accept: [1, 3],
    next: (s, t) => {
      if (t === 'D') return s === 0 || s === 4 || s === 1 ? 1 : s === 2 || s === 3 ? 3 : undefined
      if (t === 'M' && s === 0) return 4
      if (t === 'S' && s === 1) return 2
      return undefined
    },
  },
}

const TOKEN: Partial<Record<Shape, Token>> = {
  ...Object.fromEntries(DIGITS.map((d) => [d, 'D'])),
  '-': 'M',
  dot: 'S',
  comma: 'S',
}

/** The shapes a box of this type may contain. */
export function shapesFor(type: NumberType): Shape[] {
  if (type === 'digits') return [...DIGITS]
  if (type === 'signed') return [...DIGITS, '-']
  if (type === 'signedDecimal') return [...DIGITS, '-', 'dot', 'comma']
  return [...DIGITS, 'dot', 'comma']
}

/** What a shape adds to the answer text. */
export function numberText(shape: Shape): string {
  if (shape === '-') return '−'
  if (shape === 'dot') return '.'
  if (shape === 'comma') return ','
  return shape
}

/** A shape chosen by the student instead of the reader's, keyed by its strokes (see `keyOf`). */
export type Overrides = Readonly<Record<string, Shape>>

export interface ReadSymbol {
  /** Indices of its strokes in the ink. */
  readonly strokes: readonly number[]
  readonly key: string
  readonly shape: Shape
  /** How sure the classifier is (1 for a shape the student chose). */
  readonly p: number
  /** Other shapes allowed here, most likely first. */
  readonly alternatives: readonly Shape[]
  readonly bounds: Bounds
  readonly corrected: boolean
}

export interface NumberReading {
  readonly text: string
  readonly symbols: readonly ReadSymbol[]
}

/** Strokes taller than this share of the guide height count as full-size symbols. */
export const TALL = 0.7
/** Score bonus that makes a corrected grouping win. */
const OVERRIDE_BONUS = 4

/**
 * The reference for reading: the guides, refined by the strokes that look
 * like full-size symbols (taller than TALL times the guide height, so not
 * lowercase letters): their median height and middle, within limits.
 */
export function estimateReference(ink: Ink, guides: Guides): Reference {
  const base = referenceOf(guides)
  const tall = ink.map(strokeBounds).filter((b) => b.y1 - b.y0 > TALL * base.height)
  if (tall.length === 0) return base
  const median = (values: number[]) => {
    const s = [...values].sort((a, b) => a - b)
    const m = s.length >> 1
    return s.length % 2 ? s[m]! : (s[m - 1]! + s[m]!) / 2
  }
  const height = median(tall.map((b) => b.y1 - b.y0))
  const mid = median(tall.map((b) => (b.y0 + b.y1) / 2))
  return {
    height: Math.min(1.6 * base.height, Math.max(0.6 * base.height, height)),
    mid: Math.min(base.mid + 0.5 * base.height, Math.max(base.mid - 0.5 * base.height, mid)),
  }
}

export function readNumber(
  ink: Ink,
  guides: Guides,
  type: NumberType,
  classify: Classifier,
  overrides: Overrides = {},
): NumberReading {
  const strokes = ink.map((_, i) => i).filter((i) => ink[i]!.length > 0)
  if (strokes.length === 0) return { text: '', symbols: [] }
  const ref = estimateReference(ink, guides)
  const units = sortUnits(strokeUnits(ink, strokes))
  const allowed = shapesFor(type)
  const chosen = searchLine<Token>({
    ink,
    units,
    ref,
    grammar: GRAMMARS[type],
    classify,
    options: (group, cls) => {
      const forced = overrides[group.key]
      if (forced) {
        const token = TOKEN[forced]
        return token ? [{ shape: forced, token, score: OVERRIDE_BONUS }] : []
      }
      if (!cls) return []
      const out: Option<Token>[] = []
      for (const shape of allowed) {
        const token = TOKEN[shape]
        if (token)
          out.push({ shape, token, score: Math.log(cls.probs[SHAPES.indexOf(shape)]! + 1e-9) })
      }
      return out
    },
  })
  const symbols = chosen.map((c): ReadSymbol => {
    const corrected = overrides[c.group.key] !== undefined
    return {
      strokes: c.group.strokes,
      key: c.group.key,
      shape: c.shape,
      p: corrected || !c.cls ? 1 : c.cls.probs[SHAPES.indexOf(c.shape)]!,
      alternatives: alternativesOf(c.cls, allowed, c.shape),
      bounds: c.group.bounds,
      corrected,
    }
  })
  return { text: symbols.map((s) => numberText(s.shape)).join(''), symbols }
}
