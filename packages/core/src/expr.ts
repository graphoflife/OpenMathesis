/**
 * Math expressions as plain JSON trees. Used for answers (terms, equations),
 * for rendering math (LaTeX for KaTeX, plain text) and for checking equivalence.
 *
 * The tree keeps the structure the student or author wrote (brackets become
 * nested nodes, `:` stays an inline division), because some answer forms depend
 * on it: (−3)² is not −3², and 2·3a is equivalent to 6a but not collected.
 */
import { formatNumber, type Notation } from './notation.ts'
import { rat, toMixed, type Rational } from './rational.ts'

export type Expr =
  | { readonly t: 'num'; readonly v: Rational }
  | { readonly t: 'var'; readonly name: string }
  | { readonly t: 'add'; readonly args: readonly Expr[] }
  | { readonly t: 'neg'; readonly arg: Expr }
  | { readonly t: 'mul'; readonly args: readonly Expr[] }
  /** Division; `inline` is written a : b (or a ÷ b), otherwise as a fraction. */
  | { readonly t: 'div'; readonly num: Expr; readonly den: Expr; readonly inline?: boolean }
  | { readonly t: 'pow'; readonly base: Expr; readonly exp: Expr }
  /** A mixed number such as 2 3/4 (whole ≥ 0, 0 < n < d). */
  | { readonly t: 'mixed'; readonly whole: number; readonly n: number; readonly d: number }
  /** Explicit brackets the writer used; kept for form checks and display. */
  | { readonly t: 'group'; readonly arg: Expr }
  /** A function applied to an argument: sin(x), ln(x), √x, |x| (phase 11). */
  | { readonly t: 'fn'; readonly name: FnName; readonly arg: Expr }
  /** π or Euler's number e. */
  | { readonly t: 'const'; readonly name: ConstName }

/** Functions of the Gymnasium and the first university year. `log` is base 10. */
export const FN_NAMES = [
  'sin',
  'cos',
  'tan',
  'arcsin',
  'arccos',
  'arctan',
  'ln',
  'log',
  'sqrt',
  'abs',
] as const
export type FnName = (typeof FN_NAMES)[number]
export type ConstName = 'pi' | 'e'

export interface Equation {
  readonly t: 'eq'
  readonly left: Expr
  readonly right: Expr
}

// Builders -------------------------------------------------------------------

export const num = (n: number | Rational, d?: number): Expr => ({
  t: 'num',
  v: typeof n === 'number' ? rat(n, d ?? 1) : n,
})
export const v = (name: string): Expr => ({ t: 'var', name })
export const add = (...args: Expr[]): Expr => ({ t: 'add', args })
export const neg = (arg: Expr): Expr => ({ t: 'neg', arg })
/** a − b, built as a + (−b). */
export const sub = (a: Expr, b: Expr): Expr => add(a, neg(b))
export const mul = (...args: Expr[]): Expr => ({ t: 'mul', args })
export const frac = (num: Expr, den: Expr): Expr => ({ t: 'div', num, den })
export const divide = (num: Expr, den: Expr): Expr => ({ t: 'div', num, den, inline: true })
export const pow = (base: Expr, exp: Expr | number): Expr => ({
  t: 'pow',
  base,
  exp: typeof exp === 'number' ? num(exp) : exp,
})
export const group = (arg: Expr): Expr => ({ t: 'group', arg })
export const fn = (name: FnName, arg: Expr): Expr => ({ t: 'fn', name, arg })
export const PI: Expr = { t: 'const', name: 'pi' }
export const EULER: Expr = { t: 'const', name: 'e' }
export const mixed = (whole: number, n: number, d: number): Expr => ({ t: 'mixed', whole, n, d })
export const eq = (left: Expr, right: Expr): Equation => ({ t: 'eq', left, right })

/** A fraction literal n/d (or an integer when d = 1), sign in front. */
export function fractionExpr(value: Rational): Expr {
  const body = value.d === 1 ? num(Math.abs(value.n)) : frac(num(Math.abs(value.n)), num(value.d))
  return value.n < 0 ? neg(body) : body
}

/** A mixed-number literal for |value| > 1 with a fractional part, else a fraction. */
export function mixedExpr(value: Rational): Expr {
  const m = toMixed(value)
  if (m.whole === 0 || m.n === 0) return fractionExpr(value)
  const body = mixed(m.whole, m.n, m.d)
  return m.sign < 0 ? neg(body) : body
}

// Rendering --------------------------------------------------------------------

const PREC = { add: 1, mul: 2, neg: 3, pow: 4, atom: 5 } as const

function precedence(e: Expr, style: Style): number {
  switch (e.t) {
    case 'add':
      return PREC.add
    case 'mul':
      return PREC.mul
    case 'div':
      // \frac is a closed box in LaTeX; "a/b" in plain text is not.
      return e.inline || !style.latex ? PREC.mul : PREC.atom
    case 'neg':
      return PREC.neg
    case 'pow':
      return PREC.pow
    case 'num':
      // A non-decimal rational is written as a fraction: atomic in LaTeX, "1/3" in text.
      if (e.v.n < 0) return PREC.neg
      return style.latex || isTerminating(e.v) ? PREC.atom : PREC.mul
    default:
      return PREC.atom
  }
}

/** True if the factor starts with a letter, or a bracket that holds a letter: "3x", "2(x + 1)". */
function startsImplicit(e: Expr): boolean {
  switch (e.t) {
    case 'var':
    case 'fn':
    case 'const':
      return true
    case 'group':
      return variablesOf(e.arg).length > 0
    case 'pow':
      return startsImplicit(e.base)
    case 'mul':
      return e.args.length > 0 && startsImplicit(e.args[0]!)
    default:
      return false
  }
}

const firstFactor = (e: Expr): Expr =>
  e.t === 'mul' && e.args.length > 0 ? firstFactor(e.args[0]!) : e

/** A negative number or a negation. */
export function isNegative(e: Expr): boolean {
  return e.t === 'neg' || (e.t === 'num' && e.v.n < 0)
}

/**
 * True if `arg` follows `prev` in a product without a dot: "3x", "2(x + 1)",
 * "ab", "(x − 3)(x + 5)". A dot stays before a bracket of numbers only
 * ("2 · (−8)"), between equal letters ("a · a"), between letters of which one
 * is a capital, as in formulas from physics and trades ("P = U · I"), and
 * after a bracket that is not followed by another bracket with letters
 * ("(x + 1) · x").
 */
export function isImplicitFactor(prev: Expr, arg: Expr): boolean {
  if (!startsImplicit(arg)) return false
  const next = firstFactor(arg)
  if (prev.t === 'group') return variablesOf(prev.arg).length > 0 && next.t === 'group'
  if (prev.t === 'const') return next.t !== 'num'
  if (prev.t !== 'num' && prev.t !== 'var' && prev.t !== 'pow') return false
  if (prev.t !== 'var' || next.t !== 'var') return true
  const capital = (name: string) => name !== name.toLowerCase()
  return prev.name !== next.name && !capital(prev.name) && !capital(next.name)
}

/** A minus sign takes a product without brackets ("−3a"), unless the product starts negative. */
export function negTakesProduct(arg: Expr): boolean {
  return arg.t === 'mul' && !isNegative(firstFactor(arg))
}

interface Style {
  readonly latex: boolean
  readonly notation: Notation
}

function numberText(value: Rational, style: Style): string {
  if (value.d !== 1 && !isTerminating(value)) {
    // A non-decimal rational is shown as a fraction.
    return renderNode(fractionExpr(value), style, 0)
  }
  const text = formatNumber(value, style.notation)
  if (!style.latex) return text
  return text
    .replace('\u2212', '-')
    .replace(/,/g, '{,}')
    .replace(/\u2019/g, '\\text{\u2019}')
    .replace(/\u202f/g, '\\,')
}

function isTerminating(value: Rational): boolean {
  let d = value.d
  while (d % 2 === 0) d /= 2
  while (d % 5 === 0) d /= 5
  return d === 1
}

function wrap(text: string, style: Style): string {
  return style.latex ? `\\left(${text}\\right)` : `(${text})`
}

function renderNode(e: Expr, style: Style, parentPrec: number): string {
  const out = renderBare(e, style)
  return precedence(e, style) < parentPrec ? wrap(out, style) : out
}

/** "×" would clash with the letter x, so a product with letters always uses "·". */
function timesSymbol(style: Style, letters: boolean): string {
  const times = letters ? '·' : style.notation.times
  if (!style.latex) return ` ${times} `
  return times === '×' ? ' \\times ' : ' \\cdot '
}

function divideSymbol(style: Style): string {
  if (!style.latex) return ` ${style.notation.divide} `
  return style.notation.divide === '÷' ? ' \\div ' : ' \\mathbin{:} '
}

const SUPERSCRIPT: Record<string, string> = {
  '0': '⁰',
  '1': '¹',
  '2': '²',
  '3': '³',
  '4': '⁴',
  '5': '⁵',
  '6': '⁶',
  '7': '⁷',
  '8': '⁸',
  '9': '⁹',
  '-': '⁻',
}

function renderBare(e: Expr, style: Style): string {
  switch (e.t) {
    case 'num':
      return numberText(e.v, style)
    case 'var':
      return e.name
    case 'const':
      if (e.name === 'pi') return style.latex ? '\\pi' : 'π'
      return style.latex ? '\\mathrm{e}' : 'e'
    case 'fn':
      return renderFn(e.name, e.arg, style)
    case 'group':
      return wrap(renderNode(e.arg, style, 0), style)
    case 'mixed':
      return style.latex ? `${e.whole}\\frac{${e.n}}{${e.d}}` : `${e.whole} ${e.n}/${e.d}`
    case 'neg': {
      const arg = renderNode(e.arg, style, negTakesProduct(e.arg) ? PREC.mul : PREC.neg + 1)
      return (style.latex ? '-' : '−') + arg
    }
    case 'add':
      return e.args
        .map((arg, i) => {
          if (i === 0) return renderNode(arg, style, PREC.add)
          if (arg.t === 'neg') {
            const minus = style.latex ? ' - ' : ' − '
            return minus + renderNode(arg.arg, style, PREC.add + 1)
          }
          if (arg.t === 'num' && arg.v.n < 0) {
            const minus = style.latex ? ' - ' : ' − '
            return minus + numberText(rat(-arg.v.n, arg.v.d), style)
          }
          return ' + ' + renderNode(arg, style, PREC.add + 1)
        })
        .join('')
    case 'mul': {
      const letters = variablesOf(e).length > 0
      return (
        e.args
          .map((arg, i) => {
            if (i === 0) return renderNode(arg, style, PREC.mul)
            // A negative factor after the first gets brackets: 2 · (−8).
            const text = renderNode(arg, style, isNegative(arg) ? PREC.neg + 1 : PREC.mul + 1)
            if (!isImplicitFactor(e.args[i - 1]!, arg)) return timesSymbol(style, letters) + text
            // "x sin(x)" in text; LaTeX spaces operator names itself.
            return (firstFactor(arg).t === 'fn' && !style.latex ? ' ' : '') + text
          })
          // A control word before a letter needs a space: "\pi t", not "\pit".
          .reduce(
            (out, part) =>
              /\\[a-zA-Z]+$/.test(out) && /^[a-zA-Z]/.test(part) ? `${out} ${part}` : out + part,
            '',
          )
      )
    }
    case 'div':
      if (e.inline) {
        return (
          renderNode(e.num, style, PREC.mul) +
          divideSymbol(style) +
          renderNode(e.den, style, PREC.mul + 1)
        )
      }
      return style.latex
        ? `\\frac{${renderNode(e.num, style, 0)}}{${renderNode(e.den, style, 0)}}`
        : `${renderNode(e.num, style, PREC.pow)}/${renderNode(e.den, style, PREC.pow)}`
    case 'pow': {
      const base = renderNode(e.base, style, PREC.pow + 1)
      const exp = renderNode(e.exp, style, 0)
      if (style.latex) return `${base}^{${exp}}`
      const sup = [...exp].every((c) => c in SUPERSCRIPT || c === '−')
      return sup
        ? base + [...exp.replace('−', '-')].map((c) => SUPERSCRIPT[c]).join('')
        : `${base}^(${exp})`
    }
  }
}

const LATEX_FN: Record<FnName, string> = {
  sin: '\\sin',
  cos: '\\cos',
  tan: '\\tan',
  arcsin: '\\arcsin',
  arccos: '\\arccos',
  arctan: '\\arctan',
  ln: '\\ln',
  log: '\\log',
  sqrt: '\\sqrt',
  abs: '',
}

function renderFn(name: FnName, arg: Expr, style: Style): string {
  const inner = renderNode(arg, style, 0)
  if (name === 'abs') return style.latex ? `\\left|${inner}\\right|` : `|${inner}|`
  if (name === 'sqrt') {
    if (style.latex) return `\\sqrt{${inner}}`
    return precedence(arg, style) >= PREC.atom && arg.t !== 'fn' ? `√${inner}` : `√(${inner})`
  }
  const bare = arg.t === 'group' ? renderNode(arg.arg, style, 0) : inner
  return style.latex ? `${LATEX_FN[name]}\\left(${bare}\\right)` : `${name}(${bare})`
}

/** LaTeX for KaTeX, e.g. `\frac{1}{4} + \frac{1}{6}` or `3.45` / `3{,}45`. */
export function toLatex(e: Expr | Equation, notation: Notation): string {
  const style: Style = { latex: true, notation }
  if (e.t === 'eq') return `${renderNode(e.left, style, 0)} = ${renderNode(e.right, style, 0)}`
  return renderNode(e, style, 0)
}

/** Plain Unicode text, e.g. "1/4 + 1/6", "x² − 3", "12 : 4". */
export function toText(e: Expr | Equation, notation: Notation): string {
  const style: Style = { latex: false, notation }
  if (e.t === 'eq') return `${renderNode(e.left, style, 0)} = ${renderNode(e.right, style, 0)}`
  return renderNode(e, style, 0)
}

/** Variables used in an expression, sorted. */
export function variablesOf(e: Expr | Equation): string[] {
  const names = new Set<string>()
  const visit = (x: Expr): void => {
    switch (x.t) {
      case 'var':
        names.add(x.name)
        return
      case 'add':
      case 'mul':
        x.args.forEach(visit)
        return
      case 'neg':
      case 'group':
      case 'fn':
        visit(x.arg)
        return
      case 'div':
        visit(x.num)
        visit(x.den)
        return
      case 'pow':
        visit(x.base)
        visit(x.exp)
        return
      default:
        return
    }
  }
  if (e.t === 'eq') {
    visit(e.left)
    visit(e.right)
  } else visit(e)
  return [...names].sort()
}
