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
  /** A product; `dots` writes a dot between every factor (a³ · a⁴, u · v), as a law shows them. */
  | { readonly t: 'mul'; readonly args: readonly Expr[]; readonly dots?: boolean }
  /** Division; `inline` is written a : b (or a ÷ b), otherwise as a fraction. */
  | { readonly t: 'div'; readonly num: Expr; readonly den: Expr; readonly inline?: boolean }
  | { readonly t: 'pow'; readonly base: Expr; readonly exp: Expr }
  /** A mixed number such as 2 3/4 (whole ≥ 0, 0 < n < d). */
  | { readonly t: 'mixed'; readonly whole: number; readonly n: number; readonly d: number }
  /** Explicit brackets the writer used; kept for form checks and display. */
  | { readonly t: 'group'; readonly arg: Expr }
  /** A function applied to an argument: sin(x), ln(x), √x, |x| (phase 11). */
  | { readonly t: 'fn'; readonly name: FnName; readonly arg: Expr }
  /** π, Euler's number e or ∞ (a bound of a limit or an integral). */
  | { readonly t: 'const'; readonly name: ConstName }
  /** The n-th root, n ≥ 3 (the square root is `fn` sqrt): ∛x. */
  | { readonly t: 'root'; readonly index: number; readonly arg: Expr }
  /**
   * A logarithm with its base written: log₂ 32. Base 10 is written log, base e
   * ln. The argument is bracketed only when it is compound (log₂(x + 1)),
   * unlike `fn` log and ln, which always bracket it (as the parser reads them).
   */
  | { readonly t: 'log'; readonly base: Expr; readonly arg: Expr }
  /**
   * A named function applied to arguments: f(x), f'(x), F(2), f⁻¹(x). A name
   * of `FN_NAMES` (sin, ln) is written as an operator: sin⁻¹(0.5).
   */
  | {
      readonly t: 'apply'
      readonly name: string
      readonly args: readonly Expr[]
      /** Derivative order: f'(x) has 1. */
      readonly primes?: number
      /** The inverse function f⁻¹. */
      readonly inverse?: boolean
    }
  /** An angle in degrees: 35°. A function of it is written without brackets: sin 35°. */
  | { readonly t: 'deg'; readonly arg: Expr }
  /** ∫ body dx, definite with both bounds. */
  | {
      readonly t: 'integral'
      readonly body: Expr
      readonly var: string
      readonly lo?: Expr
      readonly hi?: Expr
    }
  /** lim_{x → to} body, one-sided with `side`; `to` may be ∞ or −∞. */
  | {
      readonly t: 'limit'
      readonly var: string
      readonly to: Expr
      readonly side?: 'left' | 'right'
      readonly body: Expr
    }
  /** The bracket [F(x)] from lo to hi of the fundamental theorem. */
  | { readonly t: 'eval'; readonly body: Expr; readonly lo: Expr; readonly hi: Expr }
  /** A finite set {a; b}, the empty set without items. */
  | { readonly t: 'set'; readonly items: readonly Expr[] }
  /** A chain of relations a = b ≈ c or x < 3: `ops[i]` stands between `args[i]` and `args[i + 1]`. */
  | { readonly t: 'rel'; readonly args: readonly Expr[]; readonly ops: readonly RelOp[] }
  /** The box a student fills in: 2^□ = 8. */
  | { readonly t: 'box' }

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
export type ConstName = 'pi' | 'e' | 'inf'
/** Relation signs of a `rel` chain. */
export const REL_OPS = ['=', '≈', '<', '>', '≤', '≥', '≠'] as const
export type RelOp = (typeof REL_OPS)[number]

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
/** A product written with a dot between every factor: a³ · a⁴. */
export const dotted = (...args: Expr[]): Expr => ({ t: 'mul', args, dots: true })
/** A fraction bar; a number stands for its literal: `frac(3, 4)` is 3/4 as written, not reduced. */
export const frac = (top: Expr | number, bottom: Expr | number): Expr => ({
  t: 'div',
  num: typeof top === 'number' ? num(top) : top,
  den: typeof bottom === 'number' ? num(bottom) : bottom,
})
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
/** ∞; −∞ is `neg(INF)`. */
export const INF: Expr = { t: 'const', name: 'inf' }
/** The n-th root; n = 2 gives the square root `fn` sqrt, so there is one form of √x. */
export const root = (index: number, arg: Expr): Expr =>
  index === 2 ? fn('sqrt', arg) : { t: 'root', index, arg }
/** log_base(arg), the base a number or an expression: log(2, x) is log₂ x. */
export const log = (base: Expr | number, arg: Expr): Expr => ({
  t: 'log',
  base: typeof base === 'number' ? num(base) : base,
  arg,
})
/** f(x), f'(x) with `primes`, f⁻¹(x) with `inverse`. */
export const apply = (
  name: string,
  args: Expr | readonly Expr[],
  options: { readonly primes?: number; readonly inverse?: boolean } = {},
): Expr => ({
  t: 'apply',
  name,
  args: Array.isArray(args) ? args : [args as Expr],
  ...(options.primes ? { primes: options.primes } : {}),
  ...(options.inverse ? { inverse: true } : {}),
})
/** An angle in degrees. */
export const deg = (arg: Expr | number): Expr => ({
  t: 'deg',
  arg: typeof arg === 'number' ? num(arg) : arg,
})
/** ∫ body d`var`; with `lo` and `hi` the definite integral. */
export const integral = (body: Expr, variable = 'x', lo?: Expr, hi?: Expr): Expr =>
  lo && hi ? { t: 'integral', body, var: variable, lo, hi } : { t: 'integral', body, var: variable }
/** lim_{variable → to} body, from one side with `side`. */
export const limit = (body: Expr, variable: string, to: Expr, side?: 'left' | 'right'): Expr =>
  side ? { t: 'limit', var: variable, to, side, body } : { t: 'limit', var: variable, to, body }
/** [body] from lo to hi. */
export const evalAt = (body: Expr, lo: Expr, hi: Expr): Expr => ({ t: 'eval', body, lo, hi })
/** A finite set; no items: the empty set. */
export const set = (...items: Expr[]): Expr => ({ t: 'set', items })
/** A relation chain: rel(a, '=', b, '≈', c). */
export function rel(first: Expr, ...rest: (RelOp | Expr)[]): Expr {
  const args: Expr[] = [first]
  const ops: RelOp[] = []
  for (let i = 0; i < rest.length; i += 2) {
    ops.push(rest[i] as RelOp)
    args.push(rest[i + 1] as Expr)
  }
  return { t: 'rel', args, ops }
}
/** Parts all joined by one relation: chain('=', a, b, c) is a = b = c. */
export const chain = (op: RelOp, ...args: Expr[]): Expr => ({
  t: 'rel',
  args,
  ops: args.slice(1).map(() => op),
})
/** The answer box □. */
export const BOX: Expr = { t: 'box' }
export const mixed = (whole: number, n: number, d: number): Expr => ({ t: 'mixed', whole, n, d })
export const eq = (left: Expr, right: Expr): Equation => ({ t: 'eq', left, right })

/** The sum of the parts that are there (undefined ones left out); 0 if none, one part alone. */
export function sum(parts: readonly (Expr | undefined)[]): Expr {
  const kept = parts.filter((p): p is Expr => p !== undefined)
  if (kept.length === 0) return num(0)
  return kept.length === 1 ? kept[0]! : add(...kept)
}

/**
 * k · base as school writes it: base for k = 1, −base for k = −1, the sign in
 * front (−3x, not (−3)x), a fraction coefficient in front (½x², or x²/2 with
 * `over`), the factors of a product base joined into one product (3x², not
 * 3(x²)); without a base the number k. Undefined for k = 0, so a sum of terms
 * leaves it out (`sum`).
 */
export function term(
  k: Rational | number,
  base?: Expr,
  options: { readonly over?: boolean } = {},
): Expr | undefined {
  const r = typeof k === 'number' ? rat(k) : k
  if (r.n === 0) return undefined
  if (!base) return r.d === 1 ? num(r) : fractionExpr(r)
  if (r.n < 0) return neg(term(rat(-r.n, r.d), base, options)!)
  if (r.n === 1 && r.d === 1) return base
  const factors = base.t === 'mul' ? base.args : [base]
  if (options.over && r.d !== 1) {
    const top = r.n === 1 ? base : mul(num(r.n), ...factors)
    return frac(top, num(r.d))
  }
  return mul(r.d === 1 ? num(r) : fractionExpr(r), ...factors)
}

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
    case 'log':
      // log₂ x is closed to the left; as a power base it is bracketed.
      return PREC.pow
    case 'fn':
      // \sin \alpha without brackets, like log: as a power base it is bracketed.
      return bareFnArgument(e.name, e.arg, style) ? PREC.pow : PREC.atom
    case 'limit':
      // lim f(x) reaches to the right: inside a sum or product it is bracketed.
      return PREC.add
    case 'rel':
      return 0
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
    case 'root':
    case 'log':
    case 'apply':
    case 'box':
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
      return style.latex ? varLatex(e.name) : e.name
    case 'const':
      if (e.name === 'pi') return style.latex ? '\\pi' : 'π'
      if (e.name === 'inf') return style.latex ? '\\infty' : '∞'
      return style.latex ? '\\mathrm{e}' : 'e'
    case 'box':
      return style.latex ? '\\square' : '□'
    case 'root': {
      const inner = renderNode(e.arg, style, 0)
      if (style.latex) return `\\sqrt[${e.index}]{${inner}}`
      const index = [...String(e.index)].map((c) => SUPERSCRIPT[c]).join('')
      return precedence(e.arg, style) >= PREC.atom ? `${index}√${inner}` : `${index}√(${inner})`
    }
    case 'log':
      return renderLog(e.base, e.arg, style)
    case 'apply':
      return renderApply(e, style)
    case 'deg':
      return `${renderNode(e.arg, style, PREC.atom)}${style.latex ? '^\\circ' : '°'}`
    case 'integral':
      return renderIntegral(e, style)
    case 'limit': {
      const side = e.side === 'left' ? '-' : e.side === 'right' ? '+' : ''
      const to = renderNode(e.to, style, 0)
      // A sum after lim is bracketed: lim (x + 1).
      const body = renderNode(e.body, style, PREC.mul)
      if (!style.latex)
        return `lim(${e.var} → ${to}${side === '-' ? '⁻' : side ? '⁺' : ''}) ${body}`
      return `\\lim_{${e.var} \\to ${to}${side ? `^{${side}}` : ''}} ${body}`
    }
    case 'eval': {
      const body = renderNode(e.body, style, 0)
      const lo = renderNode(e.lo, style, 0)
      const hi = renderNode(e.hi, style, 0)
      return style.latex
        ? `\\left[ ${body} \\right]_{${lo}}^{${hi}}`
        : `[${body}] from ${lo} to ${hi}`
    }
    case 'set': {
      const items = e.items.map((item) => renderNode(item, style, 0))
      if (!style.latex) return items.length === 0 ? '{ }' : `{${items.join('; ')}}`
      return items.length === 0 ? '\\{\\,\\}' : `\\{${items.join(';\\ ')}\\}`
    }
    case 'rel':
      return e.args
        .map((arg, i) => {
          const text = renderNode(arg, style, 1)
          return i === 0 ? text : ` ${relSymbol(e.ops[i - 1]!, style)} ${text}`
        })
        .join('')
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
            if (e.dots || !isImplicitFactor(e.args[i - 1]!, arg)) {
              return timesSymbol(style, letters) + text
            }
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

/** Greek letters used as variables (angles: α, β, γ, …), written as LaTeX commands. */
const GREEK_LATEX: Readonly<Record<string, string>> = {
  α: '\\alpha',
  β: '\\beta',
  γ: '\\gamma',
  δ: '\\delta',
  ε: '\\epsilon',
  φ: '\\phi',
}

/**
 * A variable's LaTeX: a Greek letter as its command, an index after `_` kept as it is written
 * (`β_1` is `\beta_1`, `x_{1}` stays).
 */
function varLatex(name: string): string {
  const i = name.indexOf('_')
  const letter = i < 0 ? name : name.slice(0, i)
  return (GREEK_LATEX[letter] ?? letter) + (i < 0 ? '' : name.slice(i))
}

/**
 * A function argument written without brackets in LaTeX: one letter or an angle in degrees
 * (`\sin \alpha`, `\sin 35^\circ`, `\ln x`), as school writes it and as log already does.
 */
function bareFnArgument(name: FnName, arg: Expr, style: Style): boolean {
  if (name === 'sqrt' || name === 'abs') return false
  return arg.t === 'deg' || (style.latex && arg.t === 'var')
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

const REL_LATEX: Record<RelOp, string> = {
  '=': '=',
  '≈': '\\approx',
  '<': '<',
  '>': '>',
  '≤': '\\le',
  '≥': '\\ge',
  '≠': '\\neq',
}

const relSymbol = (op: RelOp, style: Style): string => (style.latex ? REL_LATEX[op] : op)

const SUBSCRIPT: Record<string, string> = {
  '0': '₀',
  '1': '₁',
  '2': '₂',
  '3': '₃',
  '4': '₄',
  '5': '₅',
  '6': '₆',
  '7': '₇',
  '8': '₈',
  '9': '₉',
}

/** A number, letter or constant: it follows log without brackets (log₂ 8, ln x). */
function isBareArgument(e: Expr): boolean {
  return (
    (e.t === 'num' && e.v.n >= 0 && isTerminating(e.v)) ||
    e.t === 'var' ||
    e.t === 'const' ||
    e.t === 'box'
  )
}

/** The base e is written ln, the base 10 log. */
export const isEulerBase = (base: Expr): boolean => base.t === 'const' && base.name === 'e'
export const isTenBase = (base: Expr): boolean =>
  base.t === 'num' && base.v.n === 10 && base.v.d === 1

function renderLog(base: Expr, arg: Expr, style: Style): string {
  const inner = renderNode(arg, style, 0)
  const bare = isBareArgument(arg)
  if (style.latex) {
    const head = isEulerBase(base)
      ? '\\ln'
      : isTenBase(base)
        ? '\\log'
        : `\\log_{${renderNode(base, style, 0)}}`
    return bare ? `${head} ${inner}` : `${head}\\left(${inner}\\right)`
  }
  const b = renderNode(base, style, PREC.atom)
  const sub = [...b].every((c) => c in SUBSCRIPT)
    ? [...b].map((c) => SUBSCRIPT[c]).join('')
    : `_${b}`
  const head = isEulerBase(base) ? 'ln' : isTenBase(base) ? 'log' : `log${sub}`
  return bare ? `${head} ${inner}` : `${head}(${inner})`
}

function renderApply(e: Expr & { t: 'apply' }, style: Style): string {
  const operator = (FN_NAMES as readonly string[]).includes(e.name)
  const name = operator && style.latex ? LATEX_FN[e.name as FnName] : e.name
  const marks = "'".repeat(e.primes ?? 0)
  const inverse = e.inverse ? (style.latex ? '^{-1}' : '⁻¹') : ''
  const args = e.args.map((arg) => renderNode(arg, style, 0)).join(', ')
  // A tall argument (a fraction) gets growing brackets.
  return style.latex && args.includes('\\frac')
    ? `${name}${marks}${inverse}\\left(${args}\\right)`
    : `${name}${marks}${inverse}(${args})`
}

function renderIntegral(e: Expr & { t: 'integral' }, style: Style): string {
  // A sum or a negative integrand is bracketed: ∫ (x² + 1) dx, ∫ (−x) dx.
  const body = renderNode(e.body, style, isNegative(e.body) ? PREC.atom : PREC.mul)
  if (!style.latex) {
    const bounds =
      e.lo && e.hi
        ? `_${renderNode(e.lo, style, PREC.atom)}^${renderNode(e.hi, style, PREC.atom)}`
        : ''
    return `∫${bounds} ${body} d${e.var}`
  }
  const bounds =
    e.lo && e.hi ? `_{${renderNode(e.lo, style, 0)}}^{${renderNode(e.hi, style, 0)}}` : ''
  return `\\int${bounds} ${body} \\, \\mathrm{d}${e.var}`
}

function renderFn(name: FnName, arg: Expr, style: Style): string {
  // sin 35° and \sin \alpha: an angle in degrees or a letter is written without brackets.
  if (bareFnArgument(name, arg, style)) {
    const angle = renderNode(arg, style, 0)
    return style.latex ? `${LATEX_FN[name]} ${angle}` : `${name} ${angle}`
  }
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

/** The direct sub-expressions of a node, in writing order. */
export function childrenOf(e: Expr): readonly Expr[] {
  switch (e.t) {
    case 'num':
    case 'var':
    case 'mixed':
    case 'const':
    case 'box':
      return []
    case 'neg':
    case 'group':
    case 'fn':
    case 'root':
    case 'deg':
      return [e.arg]
    case 'add':
    case 'mul':
    case 'apply':
    case 'rel':
      return e.args
    case 'div':
      return [e.num, e.den]
    case 'pow':
      return [e.base, e.exp]
    case 'log':
      return [e.base, e.arg]
    case 'integral':
      return e.lo && e.hi ? [e.lo, e.hi, e.body] : [e.body]
    case 'limit':
      return [e.to, e.body]
    case 'eval':
      return [e.body, e.lo, e.hi]
    case 'set':
      return e.items
  }
}

/** The node with `f` applied to each direct sub-expression (the shape and flags kept). */
export function mapChildren(e: Expr, f: (child: Expr) => Expr): Expr {
  switch (e.t) {
    case 'num':
    case 'var':
    case 'mixed':
    case 'const':
    case 'box':
      return e
    case 'neg':
    case 'group':
    case 'fn':
    case 'root':
    case 'deg':
      return { ...e, arg: f(e.arg) }
    case 'add':
    case 'mul':
    case 'apply':
      return { ...e, args: e.args.map(f) }
    case 'rel':
      return { ...e, args: e.args.map(f) }
    case 'div':
      return { ...e, num: f(e.num), den: f(e.den) }
    case 'pow':
      return { ...e, base: f(e.base), exp: f(e.exp) }
    case 'log':
      return { ...e, base: f(e.base), arg: f(e.arg) }
    case 'integral':
      return e.lo && e.hi
        ? { ...e, lo: f(e.lo), hi: f(e.hi), body: f(e.body) }
        : { ...e, body: f(e.body) }
    case 'limit':
      return { ...e, to: f(e.to), body: f(e.body) }
    case 'eval':
      return { ...e, body: f(e.body), lo: f(e.lo), hi: f(e.hi) }
    case 'set':
      return { ...e, items: e.items.map(f) }
  }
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
      case 'root':
      case 'deg':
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
      case 'log':
        visit(x.base)
        visit(x.arg)
        return
      case 'apply':
      case 'rel':
        x.args.forEach(visit)
        return
      case 'set':
        x.items.forEach(visit)
        return
      case 'integral':
      case 'limit':
        // The variable of integration or of the limit is bound, not free.
        for (const name of variablesOf(x.body)) if (name !== x.var) names.add(name)
        if (x.t === 'limit') visit(x.to)
        else if (x.lo && x.hi) {
          visit(x.lo)
          visit(x.hi)
        }
        return
      case 'eval':
        visit(x.body)
        visit(x.lo)
        visit(x.hi)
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
