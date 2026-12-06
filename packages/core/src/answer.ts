/**
 * Answers: what a generator declares as correct (`AnswerSpec`), what an input
 * widget sends (`AnswerInput`), and the trusted checker (PLAN.md 7.4).
 *
 * Verdicts:
 * - correct
 * - wrongForm: right value, wrong form (not reduced, not collected, …). The
 *   student is asked to fix it; it never counts as a mistake.
 * - bug: matches a known misconception of the generator; specific feedback.
 * - wrong
 * - unreadable: the input could not be read as an answer of this kind. Not
 *   counted; the student is asked to check what they typed.
 */
import { derivative, isAntiderivative } from './calculus.ts'
import type { Expr } from './expr.ts'
import { parseNumber } from './notation.ts'
import { parseExpr, type ParseOptions } from './parse.ts'
import {
  equivalent,
  hasNegativeExponent,
  hasPowerForm,
  isCollected,
  isFactored,
  isScientific,
  toPoly,
  polyConstant,
} from './poly.ts'
import * as R from './rational.ts'
import { rat, eq as ratEq, gcd, type Rational } from './rational.ts'
import {
  findTypo,
  isArticleMiss,
  normalizeWords,
  sameBaseLetters,
  type TextArticle,
  type TypoSpot,
} from './words.ts'

export type AnswerSpec =
  /**
   * An integer or decimal number. `places`: exact number of decimals required (money: 2).
   * `tolerance`: largest accepted distance from `value`, for results a student
   * rounds along the way (a length from a sine: 0.01 at two places; phase 11).
   */
  | {
      readonly kind: 'number'
      readonly value: Rational
      readonly places?: number
      readonly tolerance?: Rational
    }
  /**
   * A fraction or mixed number. `reduced`: must be in lowest terms.
   * `mixed`: 'require' a mixed number above 1, 'forbid' it, or 'allow' both.
   */
  | {
      readonly kind: 'fraction'
      readonly value: Rational
      readonly reduced?: boolean
      readonly mixed?: 'allow' | 'require' | 'forbid'
    }
  /**
   * A term. `collected`: must be fully collected (like terms combined, no
   * brackets: the expanded form). `factored`: must be a product with no common
   * factor left in a bracket (`isFactored`). `onePower`: written with powers
   * like `value`, one power per base (2⁷, not 128 or 2³·2⁴; `hasPowerForm`).
   * `scientific`: a number in scientific notation, m · 10ᵏ with 1 ≤ m < 10
   * (`isScientific`). `positiveExponents`: no negative exponent (1/a³, not a⁻³).
   * `antiderivative`: the variable of an indefinite integral; any term whose
   * derivative equals that of `value` passes, with or without a constant "+ C"
   * (`isAntiderivative`). Bugs are compared the same way.
   */
  | {
      readonly kind: 'expression'
      readonly value: Expr
      readonly collected?: boolean
      readonly factored?: boolean
      readonly onePower?: boolean
      readonly scientific?: boolean
      readonly positiveExponents?: boolean
      readonly antiderivative?: string
    }
  /** One of `count` options rendered by the prompt; `correct` is the index. */
  | { readonly kind: 'choice'; readonly count: number; readonly correct: number }
  /** Division with remainder, e.g. 47 : 5 = 9 R 2. */
  | {
      readonly kind: 'quotientRemainder'
      readonly divisor: number
      readonly quotient: number
      readonly remainder: number
    }
  /**
   * A point in the coordinate system, written (x | y), e.g. (3 | 5). Integers
   * or decimals; both coordinates must match exactly.
   */
  | { readonly kind: 'point'; readonly x: number; readonly y: number }
  /**
   * A quantity in two or three units, e.g. 3 m 45 cm or 2 h 15 min. `unit` is
   * the unit symbol as shown after the part's box; each part must match exactly
   * (3 m 45 cm is not 2 m 145 cm).
   */
  | { readonly kind: 'compound'; readonly parts: readonly CompoundPart[] }
  /**
   * Sorting items into 2–3 groups: `groups[i]` is the index of the group item
   * i belongs to. Every item placed and every group right → correct.
   */
  | { readonly kind: 'sort'; readonly groups: readonly number[] }
  /** Putting items in sequence: `order` lists the item indices in the right order. */
  | { readonly kind: 'order'; readonly order: readonly number[] }
  /**
   * Words or a short sentence typed in a target language. `accept` lists the
   * accepted answers, the first is the one shown. Case, spaces and punctuation
   * at the end do not count; missing accents are accepted with a note; one
   * letter off in a long word is a typo to fix (form issue `typo`). `article`:
   * the answer is a noun with its article; without it or with another article
   * the verdict is a bug with the article's tag (docs/specs/answers.md, text).
   */
  | {
      readonly kind: 'text'
      readonly accept: readonly string[]
      readonly article?: TextArticle
    }
  /**
   * A sentence built from word tiles: `tiles` as the input shows them
   * (distractors included), `accept` the accepted word sequences. Tiles with
   * the same word are interchangeable, and case does not count (the tile
   * "ik" may start the sentence "Ik woon in Utrecht").
   */
  | {
      readonly kind: 'tiles'
      readonly tiles: readonly string[]
      readonly accept: readonly (readonly string[])[]
    }

/** One part of a compound answer: 3 (m). */
export interface CompoundPart {
  readonly value: number
  readonly unit: string
}

/** The value of an answer of each kind, used for bug answers. */
export type AnswerValue =
  | { readonly kind: 'number'; readonly value: Rational }
  | { readonly kind: 'fraction'; readonly value: Rational }
  | { readonly kind: 'expression'; readonly value: Expr }
  | { readonly kind: 'choice'; readonly index: number }
  | { readonly kind: 'quotientRemainder'; readonly quotient: number; readonly remainder: number }
  | { readonly kind: 'point'; readonly x: number; readonly y: number }
  /** The numbers of a compound answer, part by part (3 m 45 cm → [3, 45]). */
  | { readonly kind: 'compound'; readonly values: readonly number[] }
  /** The group of each item, as in the answer spec. */
  | { readonly kind: 'sort'; readonly groups: readonly number[] }
  /** The item indices in the order given. */
  | { readonly kind: 'order'; readonly order: readonly number[] }
  /** Typed words (compared like the answer: case, spaces and final punctuation do not count). */
  | { readonly kind: 'text'; readonly text: string }
  /** The words of a tile sentence, in order. */
  | { readonly kind: 'tiles'; readonly words: readonly string[] }

export type AnswerInput =
  /** Typed text: digits from the keypad, plain text, or LaTeX from MathLive. */
  | { readonly kind: 'text'; readonly text: string }
  /** Fraction template boxes; `whole` for mixed numbers. */
  | {
      readonly kind: 'fraction'
      readonly whole?: string
      readonly num: string
      readonly den: string
    }
  | { readonly kind: 'choice'; readonly index: number }
  | { readonly kind: 'quotientRemainder'; readonly quotient: string; readonly remainder: string }
  /** The two boxes of ( x | y ). */
  | { readonly kind: 'point'; readonly x: string; readonly y: string }
  /** One box per part of a compound answer, in order. */
  | { readonly kind: 'compound'; readonly parts: readonly string[] }
  /** The group of each item so far; null for an item not placed yet. */
  | { readonly kind: 'sort'; readonly groups: readonly (number | null)[] }
  /** The items placed so far, slot by slot (item indices). */
  | { readonly kind: 'order'; readonly order: readonly number[] }
  /** The tiles placed so far, in order (tile indices). */
  | { readonly kind: 'tiles'; readonly order: readonly number[] }

export type FormIssue =
  | 'notReduced'
  | 'notMixed'
  | 'mixedNotAllowed'
  | 'notCollected'
  | 'notFactored'
  | 'notOnePower'
  | 'notScientific'
  | 'negativeExponent'
  | 'places'
  | 'notSimplified'
  | 'fractionExpected'
  | 'remainderTooLarge'
  /** Sort or order: not every item has its place yet. */
  | 'incomplete'
  /** Text: one letter off in a long word; `typo` in the verdict says where. */
  | 'typo'
  /** Tiles: no tile placed yet. */
  | 'noTiles'

/** Something the app says with a correct answer. */
export type AnswerNote =
  /** Accepted without (or with wrong) accents; `expected` is the right spelling. */
  { readonly kind: 'accents'; readonly expected: string }

export type Verdict =
  | { readonly verdict: 'correct'; readonly note?: AnswerNote }
  | { readonly verdict: 'wrongForm'; readonly issue: FormIssue; readonly typo?: TypoSpot }
  /**
   * `article`: a noun without its article or with the wrong one (text answers);
   * the app names the right one when the generator has no feedback for the tag.
   */
  | {
      readonly verdict: 'bug'
      readonly tag: string
      readonly article?: { readonly article: string; readonly word: string }
    }
  | { readonly verdict: 'wrong' }
  | { readonly verdict: 'unreadable' }

/** A known wrong answer: tag of the misconception plus the answer it produces. */
export interface BugAnswer {
  readonly tag: string
  readonly answer: AnswerValue
}

// Reading inputs ---------------------------------------------------------------

const SUPERSCRIPT_DIGITS = '⁰¹²³⁴⁵⁶⁷⁸⁹'

/**
 * Parses typed text as a term. Exponents written as superscripts, the way the app
 * displays them and a student may copy them (2⁷, a⁻³, 10¹²), are read as ^{…}.
 */
function parseTyped(text: string, options: ParseOptions = {}): ReturnType<typeof parseExpr> {
  const carets = text.replace(
    /[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,
    (run) =>
      `^{${[...run].map((c) => (c === '⁻' ? '-' : String(SUPERSCRIPT_DIGITS.indexOf(c)))).join('')}}`,
  )
  return parseExpr(carets, options)
}

interface ReadFraction {
  readonly value: Rational
  /** Numerator and denominator as written (for the reduced check). */
  readonly n: number
  readonly d: number
  readonly isMixed: boolean
  /** Written as a decimal or integer instead of a fraction. */
  readonly notFraction: boolean
}

function readInteger(text: string): number | undefined {
  const parsed = parseNumber(text)
  return parsed.ok && parsed.value.d === 1 ? parsed.value.n : undefined
}

function fractionFromExpr(e: Expr): ReadFraction | undefined {
  let sign = 1
  let node = e
  while (node.t === 'group') node = node.arg
  if (node.t === 'neg') {
    sign = -1
    node = node.arg
  }
  // "−(1/9)" as the toText of a negative fraction writes it
  while (node.t === 'group') node = node.arg
  if (node.t === 'mixed') {
    const value = rat(sign * (node.whole * node.d + node.n), node.d)
    return { value, n: node.n, d: node.d, isMixed: true, notFraction: false }
  }
  if (
    node.t === 'div' &&
    node.num.t === 'num' &&
    node.den.t === 'num' &&
    node.num.v.d === 1 &&
    node.den.v.d === 1 &&
    node.den.v.n !== 0
  ) {
    const n = node.num.v.n
    const d = node.den.v.n
    return { value: rat(sign * n, d), n, d, isMixed: false, notFraction: false }
  }
  if (node.t === 'num') {
    return {
      value: rat(sign * node.v.n, node.v.d),
      n: node.v.n,
      d: node.v.d,
      isMixed: false,
      notFraction: node.v.d !== 1,
    }
  }
  return undefined
}

/** "3/4", "-3/4", "1 3/4", "\frac{3}{4}", "1\frac{3}{4}", "0.75". */
function readFractionText(text: string): ReadFraction | undefined {
  const mixedPlain = /^\s*([-−]?)\s*(\d+)\s+(\d+)\s*\/\s*(\d+)\s*$/.exec(text)
  if (mixedPlain) {
    const [, minus, whole, n, d] = mixedPlain
    if (Number(d) === 0) return undefined
    const value = rat((minus ? -1 : 1) * (Number(whole) * Number(d) + Number(n)), Number(d))
    return { value, n: Number(n), d: Number(d), isMixed: true, notFraction: false }
  }
  const parsed = parseTyped(text)
  return parsed.ok ? fractionFromExpr(parsed.value) : undefined
}

function readFraction(input: AnswerInput): ReadFraction | undefined {
  if (input.kind === 'text') return readFractionText(input.text)
  if (input.kind !== 'fraction') return undefined
  const n = readInteger(input.num)
  const d = readInteger(input.den)
  if (n === undefined || d === undefined || d <= 0 || n < 0) return undefined
  const wholeText = input.whole?.trim() ?? ''
  if (wholeText === '') return { value: rat(n, d), n, d, isMixed: false, notFraction: false }
  const whole = readInteger(wholeText)
  if (whole === undefined) return undefined
  const sign = whole < 0 ? -1 : 1
  return {
    value: rat(sign * (Math.abs(whole) * d + n), d),
    n,
    d,
    isMixed: true,
    notFraction: false,
  }
}

/** Number typed as text; also accepts a numeric expression like "7/2" (flagged). */
function readNumber(
  input: AnswerInput,
): { value: Rational; places: number; plain: boolean } | undefined {
  if (input.kind !== 'text') return undefined
  const parsed = parseNumber(input.text)
  if (parsed.ok) return { value: parsed.value, places: parsed.places, plain: true }
  const e = parseTyped(input.text)
  if (!e.ok) return undefined
  const p = toPoly(e.value)
  const c = p && polyConstant(p)
  if (!c) return undefined
  return { value: c, places: 0, plain: false }
}

/** A coordinate as typed: integer or decimal, decimal comma or point. */
function readCoordinate(text: string): number | undefined {
  const parsed = parseNumber(text)
  return parsed.ok ? parsed.value.n / parsed.value.d : undefined
}

/**
 * Reads a point typed as one string: "(3|5)", "3|5", "(3;5)", "( -2 | 4,5 )".
 * The separator is "|" or ";", never a comma: the comma is the decimal comma.
 * Brackets are optional but must come in pairs. Undefined if unreadable.
 */
export function parsePoint(text: string): { x: number; y: number } | undefined {
  let inner = text.trim()
  const open = inner.startsWith('(')
  const close = inner.endsWith(')')
  if (open !== close) return undefined
  if (open) inner = inner.slice(1, -1)
  const parts = inner.split(/[|;]/)
  if (parts.length !== 2) return undefined
  const x = readCoordinate(parts[0]!)
  const y = readCoordinate(parts[1]!)
  return x === undefined || y === undefined ? undefined : { x, y }
}

function readPoint(input: AnswerInput): { x: number; y: number } | undefined {
  if (input.kind === 'text') return parsePoint(input.text)
  if (input.kind !== 'point') return undefined
  const x = readCoordinate(input.x)
  const y = readCoordinate(input.y)
  return x === undefined || y === undefined ? undefined : { x, y }
}

const escapeRegExp = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/**
 * Reads a compound quantity typed as one string, e.g. "3 m 45 cm" for the
 * units ["m", "cm"]. Every unit must be written, in order. Undefined if unreadable.
 */
export function parseCompound(text: string, units: readonly string[]): number[] | undefined {
  if (units.length === 0) return undefined
  const pattern = units.map((u) => `(.+?)\\s*${escapeRegExp(u.trim())}`).join('\\s*')
  const m = new RegExp(`^\\s*${pattern}\\s*$`).exec(text)
  if (!m) return undefined
  const values = m.slice(1).map((part) => readCoordinate(part))
  return values.every((v): v is number => v !== undefined) ? values : undefined
}

function readCompound(input: AnswerInput, units: readonly string[]): number[] | undefined {
  if (input.kind === 'text') return parseCompound(input.text, units)
  if (input.kind !== 'compound' || input.parts.length !== units.length) return undefined
  const values = input.parts.map((part) => readCoordinate(part))
  return values.every((v): v is number => v !== undefined) ? values : undefined
}

const sameNumbers = (a: readonly number[], b: readonly number[]) =>
  a.length === b.length && a.every((v, i) => v === b[i])

/** Most groups a sort input has (docs/specs/answers.md). */
export const SORT_GROUPS_MAX = 3

const isIndex = (v: unknown, count: number): v is number =>
  typeof v === 'number' && Number.isInteger(v) && v >= 0 && v < count

/**
 * A sort draft for `items` items in `groups` groups: the groups, `null` for
 * unplaced items (counted in `missing`), or undefined when malformed.
 */
function readSort(
  input: AnswerInput,
  items: number,
  groups: number,
): { groups: readonly (number | null)[]; missing: number } | undefined {
  if (input.kind !== 'sort' || !Array.isArray(input.groups) || input.groups.length !== items)
    return undefined
  let missing = 0
  for (const g of input.groups) {
    if (g === null) missing++
    else if (!isIndex(g, groups)) return undefined
  }
  return { groups: input.groups, missing }
}

/** Distinct indices below `items`, at most `items` of them; undefined when malformed. */
function readIndices(order: unknown, items: number): readonly number[] | undefined {
  if (!Array.isArray(order) || order.length > items) return undefined
  if (!order.every((i) => isIndex(i, items))) return undefined
  return new Set(order).size === order.length ? order : undefined
}

/** An order draft for `items` items: distinct item indices, at most one per item. */
function readOrder(input: AnswerInput, items: number): readonly number[] | undefined {
  return input.kind === 'order' ? readIndices(input.order, items) : undefined
}

/** The words of a tiles draft: each tile used at most once. */
function readTiles(input: AnswerInput, tiles: readonly string[]): readonly string[] | undefined {
  if (input.kind !== 'tiles') return undefined
  return readIndices(input.order, tiles.length)?.map((i) => tiles[i]!)
}

/** Word sequences compared like typed text: case does not count ("In Utrecht woon ik"). */
const sameWords = (a: readonly string[], b: readonly string[]) =>
  a.length === b.length && a.every((w, i) => normalizeWords(w) === normalizeWords(b[i]!))

/** Checks typed words (answer kind `text`). */
function checkText(
  spec: Extract<AnswerSpec, { kind: 'text' }>,
  input: AnswerInput,
  bugs: readonly BugAnswer[],
): Verdict {
  if (input.kind !== 'text' || input.text.trim() === '') return { verdict: 'unreadable' }
  const typed = normalizeWords(input.text)
  const accepted = spec.accept.map(normalizeWords)
  if (accepted.includes(typed)) return { verdict: 'correct' }
  const loose = spec.accept.find((_, i) => sameBaseLetters(accepted[i]!, typed))
  if (loose !== undefined) return { verdict: 'correct', note: { kind: 'accents', expected: loose } }
  const bug = matchBug(
    bugs,
    (b) => b.kind === 'text' && sameBaseLetters(normalizeWords(b.text), typed),
  )
  if (bug.verdict === 'bug') return bug
  if (spec.article && isArticleMiss(input.text, spec.article)) {
    const { article, word } = spec.article
    return { verdict: 'bug', tag: spec.article.tag, article: { article, word } }
  }
  const typo = findTypo(input.text, spec.accept)
  if (typo) return { verdict: 'wrongForm', issue: 'typo', typo }
  return bug
}

/** True if the expression uses Euler's number e (then a typed "e" means it too). */
function usesEuler(e: Expr): boolean {
  switch (e.t) {
    case 'const':
      return e.name === 'e'
    case 'num':
    case 'var':
    case 'mixed':
      return false
    case 'neg':
    case 'group':
    case 'fn':
      return usesEuler(e.arg)
    case 'add':
    case 'mul':
      return e.args.some(usesEuler)
    case 'div':
      return usesEuler(e.num) || usesEuler(e.den)
    case 'pow':
      return usesEuler(e.base) || usesEuler(e.exp)
  }
}

function readExpression(input: AnswerInput, euler = false): Expr | undefined {
  if (input.kind !== 'text') return undefined
  const parsed = parseTyped(input.text, { euler })
  return parsed.ok ? parsed.value : undefined
}

// Checking ---------------------------------------------------------------------

function matchBug(bugs: readonly BugAnswer[], matches: (answer: AnswerValue) => boolean): Verdict {
  const bug = bugs.find((b) => matches(b.answer))
  return bug ? { verdict: 'bug', tag: bug.tag } : { verdict: 'wrong' }
}

function sameValue(a: Rational, b: AnswerValue): boolean {
  return (b.kind === 'number' || b.kind === 'fraction') && ratEq(a, b.value)
}

/** Checks a student's input against the spec and the generator's known bugs. */
export function checkAnswer(
  spec: AnswerSpec,
  input: AnswerInput,
  bugs: readonly BugAnswer[] = [],
): Verdict {
  switch (spec.kind) {
    case 'number': {
      const read = readNumber(input)
      if (!read) return { verdict: 'unreadable' }
      const close =
        spec.tolerance !== undefined &&
        R.compare(R.abs(R.sub(read.value, spec.value)), spec.tolerance) <= 0
      if (ratEq(read.value, spec.value) || close) {
        if (!read.plain) return { verdict: 'wrongForm', issue: 'notSimplified' }
        if (spec.places !== undefined && read.places !== spec.places) {
          return { verdict: 'wrongForm', issue: 'places' }
        }
        return { verdict: 'correct' }
      }
      return matchBug(bugs, (b) => sameValue(read.value, b))
    }
    case 'fraction': {
      const read = readFraction(input)
      if (!read) return { verdict: 'unreadable' }
      if (ratEq(read.value, spec.value)) {
        if (read.notFraction && spec.value.d !== 1)
          return { verdict: 'wrongForm', issue: 'fractionExpected' }
        if (spec.reduced && gcd(read.n, read.d) > 1)
          return { verdict: 'wrongForm', issue: 'notReduced' }
        const aboveOne = Math.abs(spec.value.n) > spec.value.d && spec.value.d !== 1
        if (spec.mixed === 'require' && aboveOne && !read.isMixed) {
          return { verdict: 'wrongForm', issue: 'notMixed' }
        }
        if (spec.mixed === 'forbid' && read.isMixed)
          return { verdict: 'wrongForm', issue: 'mixedNotAllowed' }
        return { verdict: 'correct' }
      }
      return matchBug(bugs, (b) => sameValue(read.value, b))
    }
    case 'expression': {
      const read = readExpression(input, usesEuler(spec.value))
      if (!read) return { verdict: 'unreadable' }
      const x = spec.antiderivative
      if (x !== undefined) {
        const same = (a: Expr, b: Expr): boolean => isAntiderivative(a, derivative(b, x), x)
        if (same(read, spec.value)) return { verdict: 'correct' }
        return matchBug(bugs, (b) => b.kind === 'expression' && same(read, b.value))
      }
      if (equivalent(read, spec.value)) {
        if (spec.collected && !isCollected(read))
          return { verdict: 'wrongForm', issue: 'notCollected' }
        if (spec.factored && !isFactored(read))
          return { verdict: 'wrongForm', issue: 'notFactored' }
        if (spec.positiveExponents && hasNegativeExponent(read))
          return { verdict: 'wrongForm', issue: 'negativeExponent' }
        if (spec.onePower && !hasPowerForm(read, spec.value))
          return { verdict: 'wrongForm', issue: 'notOnePower' }
        if (spec.scientific && !isScientific(read))
          return { verdict: 'wrongForm', issue: 'notScientific' }
        return { verdict: 'correct' }
      }
      return matchBug(bugs, (b) => b.kind === 'expression' && equivalent(read, b.value))
    }
    case 'choice': {
      if (input.kind !== 'choice' || input.index < 0 || input.index >= spec.count) {
        return { verdict: 'unreadable' }
      }
      if (input.index === spec.correct) return { verdict: 'correct' }
      return matchBug(bugs, (b) => b.kind === 'choice' && b.index === input.index)
    }
    case 'quotientRemainder': {
      let quotient: number | undefined
      let remainder: number | undefined
      if (input.kind === 'quotientRemainder') {
        quotient = readInteger(input.quotient)
        remainder = input.remainder.trim() === '' ? 0 : readInteger(input.remainder)
      } else if (input.kind === 'text') {
        const m = /^\s*(\d[\d'’ ]*)\s*(?:[rR]\s*(\d+))?\s*$/.exec(input.text)
        if (m) {
          quotient = readInteger(m[1]!)
          remainder = m[2] ? Number(m[2]) : 0
        }
      }
      if (quotient === undefined || remainder === undefined) return { verdict: 'unreadable' }
      if (quotient === spec.quotient && remainder === spec.remainder) return { verdict: 'correct' }
      const q = quotient
      const r = remainder
      const bug = matchBug(
        bugs,
        (b) => b.kind === 'quotientRemainder' && b.quotient === q && b.remainder === r,
      )
      if (bug.verdict === 'bug') return bug
      // Same total, but the remainder is not smaller than the divisor: 47 : 5 = 8 R 7.
      const total = spec.quotient * spec.divisor + spec.remainder
      if (q * spec.divisor + r === total && r >= spec.divisor) {
        return { verdict: 'wrongForm', issue: 'remainderTooLarge' }
      }
      return bug
    }
    case 'point': {
      const read = readPoint(input)
      if (!read) return { verdict: 'unreadable' }
      if (read.x === spec.x && read.y === spec.y) return { verdict: 'correct' }
      return matchBug(bugs, (b) => b.kind === 'point' && b.x === read.x && b.y === read.y)
    }
    case 'compound': {
      const read = readCompound(
        input,
        spec.parts.map((p) => p.unit),
      )
      if (!read) return { verdict: 'unreadable' }
      if (
        sameNumbers(
          read,
          spec.parts.map((p) => p.value),
        )
      )
        return { verdict: 'correct' }
      return matchBug(bugs, (b) => b.kind === 'compound' && sameNumbers(read, b.values))
    }
    case 'sort': {
      // The spec does not say how many groups the input shows: at most three.
      const read = readSort(input, spec.groups.length, SORT_GROUPS_MAX)
      if (!read) return { verdict: 'unreadable' }
      if (read.missing > 0) return { verdict: 'wrongForm', issue: 'incomplete' }
      const placed = read.groups as readonly number[]
      if (sameNumbers(placed, spec.groups)) return { verdict: 'correct' }
      return matchBug(bugs, (b) => b.kind === 'sort' && sameNumbers(placed, b.groups))
    }
    case 'order': {
      const read = readOrder(input, spec.order.length)
      if (!read) return { verdict: 'unreadable' }
      if (read.length < spec.order.length) return { verdict: 'wrongForm', issue: 'incomplete' }
      if (sameNumbers(read, spec.order)) return { verdict: 'correct' }
      return matchBug(bugs, (b) => b.kind === 'order' && sameNumbers(read, b.order))
    }
    case 'text':
      return checkText(spec, input, bugs)
    case 'tiles': {
      const words = readTiles(input, spec.tiles)
      if (!words) return { verdict: 'unreadable' }
      if (words.length === 0) return { verdict: 'wrongForm', issue: 'noTiles' }
      if (spec.accept.some((a) => sameWords(a, words))) return { verdict: 'correct' }
      return matchBug(bugs, (b) => b.kind === 'tiles' && sameWords(b.words, words))
    }
  }
}

/** The canonical correct answer as an `AnswerValue` (for validation and display). */
export function answerValueOf(spec: AnswerSpec): AnswerValue {
  switch (spec.kind) {
    case 'number':
      return { kind: 'number', value: spec.value }
    case 'fraction':
      return { kind: 'fraction', value: spec.value }
    case 'expression':
      return { kind: 'expression', value: spec.value }
    case 'choice':
      return { kind: 'choice', index: spec.correct }
    case 'quotientRemainder':
      return { kind: 'quotientRemainder', quotient: spec.quotient, remainder: spec.remainder }
    case 'point':
      return { kind: 'point', x: spec.x, y: spec.y }
    case 'compound':
      return { kind: 'compound', values: spec.parts.map((p) => p.value) }
    case 'sort':
      return { kind: 'sort', groups: spec.groups }
    case 'order':
      return { kind: 'order', order: spec.order }
    case 'text':
      return { kind: 'text', text: spec.accept[0] ?? '' }
    case 'tiles':
      return { kind: 'tiles', words: spec.accept[0] ?? [] }
  }
}

/** True if two answer values are the same answer (used to reject bugs equal to the correct answer). */
export function sameAnswer(a: AnswerValue, b: AnswerValue): boolean {
  switch (a.kind) {
    case 'number':
    case 'fraction':
      return (b.kind === 'number' || b.kind === 'fraction') && ratEq(a.value, b.value)
    case 'expression':
      return b.kind === 'expression' && equivalent(a.value, b.value)
    case 'choice':
      return b.kind === 'choice' && a.index === b.index
    case 'quotientRemainder':
      return (
        b.kind === 'quotientRemainder' && a.quotient === b.quotient && a.remainder === b.remainder
      )
    case 'point':
      return b.kind === 'point' && a.x === b.x && a.y === b.y
    case 'compound':
      return b.kind === 'compound' && sameNumbers(a.values, b.values)
    case 'sort':
      return b.kind === 'sort' && sameNumbers(a.groups, b.groups)
    case 'order':
      return b.kind === 'order' && sameNumbers(a.order, b.order)
    case 'text':
      return b.kind === 'text' && normalizeWords(a.text) === normalizeWords(b.text)
    case 'tiles':
      return b.kind === 'tiles' && sameWords(a.words, b.words)
  }
}
