/**
 * Parser for typed math: plain text from a keyboard ("3x + 5", "1/4", "2,5",
 * "x^2", "12 : 3") and the LaTeX subset that MathLive produces
 * ("\frac{1}{4}", "3\cdot x", "x^{2}", "3{,}5", "\left(x+1\right)").
 *
 * Rules:
 * - Point and comma are decimal separators (never thousands separators).
 * - Implicit multiplication before a letter, a bracket or a fraction: 2x, 3(x+1).
 * - An integer directly followed by a numeric \frac is a mixed number: 2\frac{3}{4}.
 * - Unary minus binds weaker than powers: −3² = −(3²); (−3)² needs brackets.
 * - Variables are single letters.
 */
import { add, type Equation, type Expr } from './expr.ts'
import { rat } from './rational.ts'

export type ParseResult<T> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly error: string; readonly at: number }

type Token =
  | { k: 'num'; text: string; at: number }
  | { k: 'var'; name: string; at: number }
  | { k: 'op'; op: '+' | '-' | '*' | '/' | ':' | '^' | '='; at: number }
  | { k: 'open'; at: number }
  | { k: 'close'; at: number }
  | { k: 'frac'; at: number }
  | { k: 'lbrace'; at: number }
  | { k: 'rbrace'; at: number }

class ParseError extends Error {
  readonly at: number
  constructor(message: string, at: number) {
    super(message)
    this.at = at
  }
}

const IGNORED_COMMANDS = ['\\left', '\\right', '\\,', '\\;', '\\:', '\\!', '\\ ', '\\displaystyle']
const OP_COMMANDS: Record<string, '*' | ':'> = {
  '\\cdot': '*',
  '\\times': '*',
  '\\div': ':',
}
const FRAC_COMMANDS = ['\\frac', '\\dfrac', '\\tfrac']
/** Apostrophes and thin/no-break spaces; a plain space between digits stays a separator of tokens. */
const GROUP_SEPARATORS = ["'", '’', ' ', ' ', ' ']

function tokenize(input: string): Token[] {
  const tokens: Token[] = []
  let i = 0
  const s = input
  while (i < s.length) {
    const c = s[i]!
    if (/\s/.test(c)) {
      i++
      continue
    }
    if (c === '\\') {
      const ignored = IGNORED_COMMANDS.find((cmd) => s.startsWith(cmd, i))
      if (ignored) {
        i += ignored.length
        continue
      }
      const frac = FRAC_COMMANDS.find((cmd) => s.startsWith(cmd, i))
      if (frac) {
        tokens.push({ k: 'frac', at: i })
        i += frac.length
        continue
      }
      const op = Object.keys(OP_COMMANDS).find((cmd) => s.startsWith(cmd, i))
      if (op) {
        tokens.push({ k: 'op', op: OP_COMMANDS[op]!, at: i })
        i += op.length
        continue
      }
      if (s.startsWith('\\mathbin{:}', i)) {
        tokens.push({ k: 'op', op: ':', at: i })
        i += '\\mathbin{:}'.length
        continue
      }
      throw new ParseError(`unknown command ${/^\\[a-zA-Z]*/.exec(s.slice(i))?.[0] ?? '\\'}`, i)
    }
    if (/\d/.test(c) || ((c === '.' || c === ',') && /\d/.test(s[i + 1] ?? ''))) {
      const start = i
      let text = ''
      let seenSeparator = false
      while (i < s.length) {
        const ch = s[i]!
        if (/\d/.test(ch)) {
          text += ch
          i++
        } else if ((ch === '.' || ch === ',') && !seenSeparator && /\d/.test(s[i + 1] ?? '')) {
          text += '.'
          seenSeparator = true
          i++
        } else if (s.startsWith('{,}', i) && !seenSeparator && /\d/.test(s[i + 3] ?? '')) {
          text += '.'
          seenSeparator = true
          i += 3
        } else if (
          // Thousands separator as displayed (12’345, 12 345): skipped before exactly three digits.
          GROUP_SEPARATORS.includes(ch) &&
          !seenSeparator &&
          /^\d{3}(?!\d)/.test(s.slice(i + 1))
        ) {
          i++
        } else break
      }
      tokens.push({ k: 'num', text, at: start })
      continue
    }
    if (/[a-zA-Z]/.test(c)) {
      tokens.push({ k: 'var', name: c, at: i })
      i++
      continue
    }
    const at = i
    i++
    switch (c) {
      case '+':
        tokens.push({ k: 'op', op: '+', at })
        break
      case '-':
      case '−':
      case '–':
        tokens.push({ k: 'op', op: '-', at })
        break
      case '*':
      case '·':
      case '×':
      case '⋅':
        tokens.push({ k: 'op', op: '*', at })
        break
      case '/':
        tokens.push({ k: 'op', op: '/', at })
        break
      case ':':
      case '÷':
        tokens.push({ k: 'op', op: ':', at })
        break
      case '^':
        tokens.push({ k: 'op', op: '^', at })
        break
      case '=':
        tokens.push({ k: 'op', op: '=', at })
        break
      case '(':
      case '[':
        tokens.push({ k: 'open', at })
        break
      case ')':
      case ']':
        tokens.push({ k: 'close', at })
        break
      case '{':
        tokens.push({ k: 'lbrace', at })
        break
      case '}':
        tokens.push({ k: 'rbrace', at })
        break
      case '²':
      case '³':
        tokens.push({ k: 'op', op: '^', at }, { k: 'num', text: c === '²' ? '2' : '3', at })
        break
      default:
        throw new ParseError(`unexpected character "${c}"`, at)
    }
  }
  return tokens
}

function numberNode(text: string): Expr {
  const [intPart = '0', fracPart = ''] = text.split('.')
  const digits = intPart + fracPart
  if (digits.length > 15) throw new ParseError('number too long', 0)
  return { t: 'num', v: rat(Number(digits), 10 ** fracPart.length) }
}

class Parser {
  private pos = 0
  private readonly tokens: Token[]
  private readonly length: number
  constructor(tokens: Token[], length: number) {
    this.tokens = tokens
    this.length = length
  }

  private peek(): Token | undefined {
    return this.tokens[this.pos]
  }

  private at(): number {
    return this.peek()?.at ?? this.length
  }

  private isOp(op: string): boolean {
    const t = this.peek()
    return t?.k === 'op' && t.op === op
  }

  done(): boolean {
    return this.pos >= this.tokens.length
  }

  equationOrExpr(): Expr | Equation {
    const left = this.expr()
    if (this.isOp('=')) {
      this.pos++
      const right = this.expr()
      return { t: 'eq', left, right }
    }
    return left
  }

  expr(): Expr {
    const terms: Expr[] = [this.unary()]
    while (this.isOp('+') || this.isOp('-')) {
      const minus = this.isOp('-')
      this.pos++
      const term = this.unaryAfterOperator()
      terms.push(minus ? { t: 'neg', arg: term } : term)
    }
    return terms.length === 1 ? terms[0]! : add(...terms)
  }

  /** A term after + or −: "3 − −2" is allowed, "3 + −2" too. */
  private unaryAfterOperator(): Expr {
    return this.unary()
  }

  private unary(): Expr {
    if (this.isOp('-')) {
      this.pos++
      return { t: 'neg', arg: this.unary() }
    }
    if (this.isOp('+')) {
      this.pos++
      return this.unary()
    }
    return this.term()
  }

  private term(): Expr {
    const factors: Expr[] = [this.power()]
    let left: Expr | undefined
    for (;;) {
      if (this.isOp('*')) {
        this.pos++
        factors.push(this.signedPower())
      } else if (this.isOp('/') || this.isOp(':')) {
        const inline = this.isOp(':')
        this.pos++
        const den = this.signedPower()
        const numerator =
          factors.length === 1 ? factors[0]! : { t: 'mul' as const, args: factors.splice(0) }
        factors.length = 0
        left = inline
          ? { t: 'div', num: numerator, den, inline: true }
          : { t: 'div', num: numerator, den }
        factors.push(left)
      } else if (this.startsImplicitFactor()) {
        factors.push(this.power())
      } else break
    }
    return factors.length === 1 ? factors[0]! : { t: 'mul', args: factors }
  }

  /** After · or :, a sign is allowed: 3 · −2. */
  private signedPower(): Expr {
    if (this.isOp('-')) {
      this.pos++
      return { t: 'neg', arg: this.signedPower() }
    }
    return this.power()
  }

  private startsImplicitFactor(): boolean {
    const t = this.peek()
    return t?.k === 'var' || t?.k === 'open' || t?.k === 'frac' || t?.k === 'lbrace'
  }

  private power(): Expr {
    const base = this.primary()
    if (this.isOp('^')) {
      this.pos++
      const exp = this.isOp('-')
        ? (this.pos++, { t: 'neg' as const, arg: this.primary() })
        : this.primary()
      return { t: 'pow', base, exp }
    }
    return base
  }

  private braced(): Expr {
    const t = this.peek()
    if (t?.k !== 'lbrace') throw new ParseError('expected {', this.at())
    this.pos++
    const inner = this.expr()
    if (this.peek()?.k !== 'rbrace') throw new ParseError('expected }', this.at())
    this.pos++
    return inner
  }

  private primary(): Expr {
    const t = this.peek()
    if (!t) throw new ParseError('unexpected end', this.length)
    switch (t.k) {
      case 'num': {
        this.pos++
        const value = numberNode(t.text)
        // Mixed number: an integer directly followed by a numeric \frac.
        const next = this.peek()
        if (next?.k === 'frac' && !t.text.includes('.')) {
          const save = this.pos
          this.pos++
          const n = this.braced()
          const d = this.braced()
          if (
            n.t === 'num' &&
            d.t === 'num' &&
            n.v.d === 1 &&
            d.v.d === 1 &&
            n.v.n > 0 &&
            n.v.n < d.v.n
          ) {
            return { t: 'mixed', whole: value.t === 'num' ? value.v.n : 0, n: n.v.n, d: d.v.n }
          }
          this.pos = save
        }
        return value
      }
      case 'var':
        this.pos++
        return { t: 'var', name: t.name }
      case 'open': {
        this.pos++
        const inner = this.expr()
        if (this.peek()?.k !== 'close') throw new ParseError('missing )', this.at())
        this.pos++
        return { t: 'group', arg: inner }
      }
      case 'lbrace':
        return this.braced()
      case 'frac': {
        this.pos++
        const num = this.braced()
        const den = this.braced()
        return { t: 'div', num, den }
      }
      default:
        throw new ParseError('unexpected symbol', t.at)
    }
  }
}

function run<T>(input: string, parse: (p: Parser) => T): ParseResult<T> {
  try {
    const tokens = tokenize(input)
    if (tokens.length === 0) return { ok: false, error: 'empty', at: 0 }
    const parser = new Parser(tokens, input.length)
    const value = parse(parser)
    if (!parser.done()) throw new ParseError('unexpected symbol', tokens.at(-1)?.at ?? input.length)
    return { ok: true, value }
  } catch (error) {
    if (error instanceof ParseError) return { ok: false, error: error.message, at: error.at }
    if (error instanceof RangeError) return { ok: false, error: error.message, at: 0 }
    throw error
  }
}

/** Parses an expression (no "="). */
export function parseExpr(input: string): ParseResult<Expr> {
  return run(input, (p) => {
    const e = p.equationOrExpr()
    if (e.t === 'eq') throw new ParseError('unexpected =', 0)
    return e
  })
}

/** Parses an equation "left = right". */
export function parseEquation(input: string): ParseResult<Equation> {
  return run(input, (p) => {
    const e = p.equationOrExpr()
    if (e.t !== 'eq') throw new ParseError('expected =', input.length)
    return e
  })
}
