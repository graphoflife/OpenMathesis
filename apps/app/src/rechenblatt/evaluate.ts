/**
 * The Rechenblatt's line evaluator (PLAN.md section 12): what one typed line
 * means, given the letters stored above it. Pure: text and values in, a plain
 * result out; the screen decides how to show it (display.ts).
 *
 * A line is a calculation (exact result), a term (its collected form), an
 * equation (its solution set, or "true"/"not true" without letters), or
 * `a = 3`, which stores a letter for the lines below. Lines that are not
 * finished yet give `unfinished` and show nothing; lines that cannot be read
 * give a hint. Every input is checked for size first, so typing never freezes
 * the screen (1^(10^12), (a + b + … + z)^20).
 */
import {
  childrenOf,
  evaluate,
  linearSolutions,
  parseEquation,
  parseExpr,
  R,
  simplify,
  substitute,
  substituteEquation,
  variablesOf,
  type Equation,
  type Expr,
  type Rational,
} from '@openmathesis/core'

/** Letters stored by `a = …` lines above, by name. */
export type Variables = Readonly<Record<string, Rational>>

/** Why a readable line has no result. */
export type CannotReason =
  | 'divisionByZero'
  | 'tooBig'
  /** A power with a fraction as exponent (a root): not exact with rationals. */
  | 'notExact'
  /** A term that is not a polynomial, e.g. a letter in a denominator. */
  | 'cannotCollect'
  /** An equation in one letter that is not linear. */
  | 'cannotSolve'
  /** An equation with more than one unknown letter. */
  | 'manyVariables'

/** Why a line cannot be read. */
export type UnreadableHint =
  /** A character the parser does not know; `char` says which. */
  | 'char'
  /** "3 x 4": the letter x used as a times sign. */
  | 'timesX'
  /** A number with more than 15 digits. */
  | 'tooLong'
  | 'generic'

export type LineResult =
  | { readonly kind: 'empty' }
  | { readonly kind: 'unfinished' }
  | { readonly kind: 'unreadable'; readonly hint: UnreadableHint; readonly char?: string }
  /** `decimal`: the line was written with decimals, so the result is shown as one first. */
  | { readonly kind: 'number'; readonly value: Rational; readonly decimal: boolean }
  /** The collected form of a term with letters. */
  | { readonly kind: 'term'; readonly expr: Expr }
  | {
      readonly kind: 'assign'
      readonly name: string
      readonly value: Rational
      readonly decimal: boolean
    }
  | {
      readonly kind: 'solution'
      readonly variable: string
      readonly value: Rational
      readonly decimal: boolean
    }
  | { readonly kind: 'noSolution'; readonly variable: string }
  | { readonly kind: 'allNumbers'; readonly variable: string }
  /** An equation without unknown letters: it holds or it does not. */
  | {
      readonly kind: 'statement'
      readonly holds: boolean
      readonly left: Rational
      readonly right: Rational
      readonly decimal: boolean
    }
  /** `y = 2x + 1`: a function of x (letters stored above are filled in); drawn as a graph. */
  | { readonly kind: 'function'; readonly expr: Expr }
  | { readonly kind: 'cannot'; readonly reason: CannotReason }

/** The largest exponent of a number (1^5000 would loop 5000 times; 2^60 overflows anyway). */
const MAX_NUMBER_EXPONENT = 1000
/** The largest exponent of a term with letters (poly.ts stops at degree 32 too). */
const MAX_TERM_EXPONENT = 32
/** The most terms an expansion may have on the way, estimated from above. */
const MAX_TERMS = 2000

class TooBig extends Error {}

/**
 * Text as typed → text for the parser: a trailing "=" goes, and a mixed
 * number written as "2 3/4" becomes the LaTeX the parser reads as one.
 */
export function normalizeLine(input: string): string {
  return input
    .trim()
    .replace(/(?:\s*=)+$/, '')
    .trimEnd()
    .replace(
      /(?<![\w.,^/\\}])(\d+) +(\d+)\/(\d+)(?![\d.,])/g,
      (all, whole: string, n: string, d: string) =>
        Number(n) > 0 && Number(n) < Number(d) ? `${whole}\\frac{${n}}{${d}}` : all,
    )
}

/** True when the line contains a decimal number such as 0.5 or 2,75. */
function writtenWithDecimals(text: string): boolean {
  return /(?:^|[^\d])\d*[.,]\d/.test(text)
}

/** One line, with the letters stored above it. */
export function evaluateLine(input: string, variables: Variables = {}): LineResult {
  const text = normalizeLine(input)
  if (text === '') return input.trim() === '' ? { kind: 'empty' } : { kind: 'unfinished' }
  const decimal = writtenWithDecimals(text)
  const parsed = text.includes('=') ? parseEquation(text) : parseExpr(text)
  if (!parsed.ok) return unreadable(text, parsed.error, parsed.at)
  try {
    return parsed.value.t === 'eq'
      ? equationResult(parsed.value, variables, decimal)
      : exprResult(parsed.value, variables, decimal)
  } catch (error) {
    if (error instanceof TooBig) return { kind: 'cannot', reason: 'tooBig' }
    if (error instanceof RangeError) return { kind: 'cannot', reason: reasonOf(error) }
    throw error
  }
}

function unreadable(text: string, error: string, at: number): LineResult {
  if (error === 'empty' || at >= text.length) return { kind: 'unfinished' }
  if (error === 'number too long') return { kind: 'unreadable', hint: 'tooLong' }
  if (/\d\s*[xX]\s*\d/.test(text)) return { kind: 'unreadable', hint: 'timesX' }
  const char = /^unexpected character "(.+)"$/.exec(error)?.[1]
  if (char) return { kind: 'unreadable', hint: 'char', char }
  return { kind: 'unreadable', hint: 'generic' }
}

function reasonOf(error: RangeError): CannotReason {
  if (/division by 0|denominator 0/.test(error.message)) return 'divisionByZero'
  if (/exponent/.test(error.message)) return 'notExact'
  return 'tooBig'
}

function exprResult(e: Expr, variables: Variables, decimal: boolean): LineResult {
  const s = substitute(e, variables)
  checkSize(s)
  if (variablesOf(s).length === 0) return { kind: 'number', value: evaluate(s), decimal }
  checkDenominators(s)
  const collected = simplify(s, { decimals: decimal })
  if (!collected) return { kind: 'cannot', reason: 'cannotCollect' }
  if (variablesOf(collected).length === 0) {
    return { kind: 'number', value: evaluate(collected), decimal }
  }
  return { kind: 'term', expr: collected }
}

function equationResult(e: Equation, variables: Variables, decimal: boolean): LineResult {
  // `a = 3`: a letter alone on the left, a number on the right (letters stored above allowed).
  if (e.left.t === 'var' && !variablesOf(e.right).includes(e.left.name)) {
    const right = substitute(e.right, variables)
    if (variablesOf(right).length === 0) {
      checkSize(right)
      return { kind: 'assign', name: e.left.name, value: evaluate(right), decimal }
    }
  }
  const s = substituteEquation(e, variables)
  checkSize(s.left)
  checkSize(s.right)
  const names = variablesOf(s)
  if (names.length === 0) {
    const left = evaluate(s.left)
    const right = evaluate(s.right)
    return { kind: 'statement', holds: R.eq(left, right), left, right, decimal }
  }
  // `y = …x…`: a function of x (Rechenblatt v2), drawn as a graph with a table.
  if (e.left.t === 'var' && e.left.name === 'y' && names.length === 2 && names.includes('x')) {
    const right = substitute(e.right, variables)
    const inRight = variablesOf(right)
    if (inRight.length === 1 && inRight[0] === 'x') {
      checkDenominators(right)
      const collected = simplify(right, { decimals: decimal }) ?? right
      return { kind: 'function', expr: collected }
    }
  }
  if (names.length > 1) return { kind: 'cannot', reason: 'manyVariables' }
  checkDenominators(s.left)
  checkDenominators(s.right)
  const solutions = linearSolutions(s)
  // Not linear in its letter: a higher power, a letter in a denominator, a root.
  if (!solutions) return { kind: 'cannot', reason: 'cannotSolve' }
  switch (solutions.kind) {
    case 'one':
      return { kind: 'solution', variable: solutions.variable, value: solutions.value, decimal }
    case 'none':
      return { kind: 'noSolution', variable: solutions.variable }
    case 'all':
      return { kind: 'allNumbers', variable: solutions.variable }
  }
}

/** Division by a number that is 0, also inside a term with letters (x/0). */
function checkDenominators(e: Expr): void {
  const visit = (x: Expr): void => {
    switch (x.t) {
      case 'div':
        if (variablesOf(x.den).length === 0 && evaluate(x.den).n === 0) {
          throw new RangeError('division by 0')
        }
        visit(x.num)
        visit(x.den)
        return
      case 'add':
      case 'mul':
        x.args.forEach(visit)
        return
      case 'neg':
      case 'group':
        visit(x.arg)
        return
      case 'pow':
        visit(x.base)
        visit(x.exp)
        return
      default:
        return
    }
  }
  visit(e)
}

interface Size {
  /** Upper bound on the number of terms when expanded. */
  readonly terms: number
  /** Upper bound on the total degree. */
  readonly degree: number
  readonly names: ReadonlySet<string>
}

/** Binomial coefficient C(n + k, k) in floating point: monomials of degree ≤ n in k letters. */
function monomialBound(degree: number, letters: number): number {
  let out = 1
  for (let i = 1; i <= letters; i++) out = (out * (degree + i)) / i
  return out
}

function bounded(terms: number, degree: number, names: ReadonlySet<string>): Size {
  const limit = Math.min(terms, monomialBound(degree, names.size))
  if (limit > MAX_TERMS) throw new TooBig()
  return { terms: limit, degree, names }
}

const union = (sizes: readonly Size[]): Set<string> => new Set(sizes.flatMap((s) => [...s.names]))

/**
 * Throws TooBig before an exact computation could take long: huge exponents,
 * and expansions with too many terms. Exponents are evaluated bottom-up, so
 * each evaluation only meets exponents already checked.
 */
function checkSize(e: Expr): Size {
  switch (e.t) {
    case 'num':
    case 'mixed':
    case 'const':
      return { terms: 1, degree: 0, names: new Set() }
    case 'fn':
      // A function of a term is one term, whatever its argument.
      return { terms: 1, degree: 0, names: checkSize(e.arg).names }
    case 'var':
      return { terms: 1, degree: 1, names: new Set([e.name]) }
    case 'neg':
    case 'group':
      return checkSize(e.arg)
    case 'add': {
      const sizes = e.args.map(checkSize)
      const terms = sizes.reduce((sum, s) => sum + s.terms, 0)
      return bounded(terms, Math.max(...sizes.map((s) => s.degree)), union(sizes))
    }
    case 'mul': {
      const sizes = e.args.map(checkSize)
      const terms = sizes.reduce((p, s) => p * s.terms, 1)
      const degree = sizes.reduce((sum, s) => sum + s.degree, 0)
      return bounded(terms, degree, union(sizes))
    }
    case 'div': {
      const num = checkSize(e.num)
      checkSize(e.den)
      return num
    }
    case 'pow': {
      const base = checkSize(e.base)
      const exp = checkSize(e.exp)
      if (exp.names.size > 0) return base
      let k: Rational
      try {
        k = evaluate(e.exp)
      } catch {
        // The full evaluation meets the same error and reports it.
        return base
      }
      if (!R.isInteger(k)) return base
      if (base.names.size === 0) {
        if (Math.abs(k.n) > MAX_NUMBER_EXPONENT) throw new TooBig()
        return base
      }
      if (k.n > MAX_TERM_EXPONENT) throw new TooBig()
      const n = Math.max(k.n, 0)
      return bounded(base.terms ** n, base.degree * n, base.names)
    }
    default:
      // Notation the parser does not write (roots with an index, f(x), sets): one term.
      return { terms: 1, degree: 0, names: union(childrenOf(e).map(checkSize)) }
  }
}

/** A stored letter, with the line that stored it last. */
export interface StoredVariable {
  readonly name: string
  readonly value: Rational
  readonly decimal: boolean
  readonly line: number
}

export interface SheetResults {
  readonly results: readonly LineResult[]
  /** The letters in use, by name, with their latest values. */
  readonly variables: readonly StoredVariable[]
}

/** A line that trips an unforeseen error is unreadable; the sheet keeps working. */
function safely(line: string, values: Variables): LineResult {
  try {
    return evaluateLine(line, values)
  } catch {
    return { kind: 'unreadable', hint: 'generic' }
  }
}

/** Every line in order; each sees the letters stored in the lines above it. */
export function evaluateSheet(lines: readonly string[]): SheetResults {
  const values: Record<string, Rational> = {}
  const stored = new Map<string, StoredVariable>()
  const results = lines.map((line, index) => {
    const result = safely(line, values)
    if (result.kind === 'assign') {
      values[result.name] = result.value
      stored.set(result.name, {
        name: result.name,
        value: result.value,
        decimal: result.decimal,
        line: index,
      })
    }
    return result
  })
  const variables = [...stored.values()].sort((a, b) => (a.name < b.name ? -1 : 1))
  return { results, variables }
}
