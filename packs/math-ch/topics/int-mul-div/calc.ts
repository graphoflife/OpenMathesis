/**
 * Calculation trees for `int.mixed` and `rat.ops` (theory.md sections 1, 5 and 6): a term as it is
 * written (brackets, a minus before a bracket, a fraction bar, powers), its value, the values of
 * the typical mistakes of section 6, and the worked solution one operation at a time. Trees are
 * plain JSON, so they are the generators' data.
 */
import { E, R, rat, type Expr, type Rational } from '@openmathesis/core'

export type Op = '+' | '-' | '*' | ':'

/** How a number is written: whole number, decimal, fraction or mixed number. */
export type Shown = 'int' | 'dec' | 'frac' | 'mixed'

export interface Link {
  readonly op: Op
  readonly x: Node
}

export type Node =
  | { readonly t: 'n'; readonly v: Rational; readonly shown: Shown }
  /** Items joined by + − · : on one bracket level, in written order. */
  | { readonly t: 'chain'; readonly first: Node; readonly rest: readonly Link[] }
  | { readonly t: 'br'; readonly x: Node }
  /** A minus directly before a bracket: −( x ). */
  | { readonly t: 'opp'; readonly x: Node }
  | { readonly t: 'frac'; readonly num: Node; readonly den: Node }
  /** A power of a number; a negative base is written in brackets: (−2)³. */
  | { readonly t: 'pow'; readonly base: Node; readonly exp: number }
  /** −aⁿ: the exponent belongs to a only. */
  | { readonly t: 'negpow'; readonly a: number; readonly exp: number }

// Builders ----------------------------------------------------------------------------

export const int = (v: number): Node => ({ t: 'n', v: rat(v), shown: 'int' })
/** A decimal given in tenths or hundredths: dec(-15, 10) is −1.5. */
export const dec = (n: number, d = 10): Node => ({ t: 'n', v: rat(n, d), shown: 'dec' })
export const frac = (n: number, d: number): Node => ({ t: 'n', v: rat(n, d), shown: 'frac' })
export const mixed = (n: number, d: number): Node => ({ t: 'n', v: rat(n, d), shown: 'mixed' })
export const lit = (v: Rational, shown: Shown): Node => ({ t: 'n', v, shown })
export const chain = (first: Node, ...rest: (readonly [Op, Node])[]): Node => ({
  t: 'chain',
  first,
  rest: rest.map(([op, x]) => ({ op, x })),
})
export const br = (x: Node): Node => ({ t: 'br', x })
export const opp = (x: Node): Node => ({ t: 'opp', x })
export const bar = (num: Node, den: Node): Node => ({ t: 'frac', num, den })
export const pow = (base: Node, exp: number): Node => ({ t: 'pow', base, exp })
export const negpow = (a: number, exp: number): Node => ({ t: 'negpow', a, exp })

const isDot = (op: Op): boolean => op === '*' || op === ':'

const items = (c: Extract<Node, { t: 'chain' }>): Node[] => [c.first, ...c.rest.map((l) => l.x)]

function apply(a: Rational, op: Op, b: Rational): Rational {
  switch (op) {
    case '+':
      return R.add(a, b)
    case '-':
      return R.sub(a, b)
    case '*':
      return R.mul(a, b)
    case ':':
      return R.div(a, b)
  }
}

// Values ------------------------------------------------------------------------------

/** Ways of evaluating a term wrongly (theory.md section 6). */
export interface Mode {
  /** `int.mixed.left-to-right`: strictly in written order, brackets first. */
  readonly ltr?: boolean
  /** `int.mixed.product-sign-lost`: every negative product or quotient taken positive. */
  readonly signLost?: boolean
  /** `int.mixed.minus-before-bracket`: −B for a bracket with an operation and negative B read as +B. */
  readonly minusBracket?: boolean
  /** `pow.eval.minus-taken-into-base`: −aⁿ with n even read as (−a)ⁿ. */
  readonly powInto?: boolean
  /** `rat.ops.mixed-minus-whole-only`: −w n/d read as −w + n/d. */
  readonly mixedWhole?: boolean
}

export function value(node: Node, mode: Mode = {}): Rational {
  switch (node.t) {
    case 'n': {
      if (mode.mixedWhole && node.shown === 'mixed' && R.sign(node.v) < 0) {
        const m = R.toMixed(node.v)
        return R.add(rat(-m.whole), rat(m.n, m.d))
      }
      return node.v
    }
    case 'br':
      return value(node.x, mode)
    case 'opp': {
      const v = value(node.x, mode)
      return mode.minusBracket && node.x.t !== 'n' && R.sign(v) < 0 ? v : R.neg(v)
    }
    case 'frac': {
      const v = R.div(value(node.num, mode), value(node.den, mode))
      return mode.signLost && R.sign(v) < 0 ? R.abs(v) : v
    }
    case 'pow':
      return R.pow(value(node.base, mode), node.exp)
    case 'negpow': {
      const p = R.pow(rat(node.a), node.exp)
      return mode.powInto && node.exp % 2 === 0 ? p : R.neg(p)
    }
    case 'chain':
      return chainValue(node, mode)
  }
}

function chainValue(c: Extract<Node, { t: 'chain' }>, mode: Mode): Rational {
  const nodes = items(c)
  const vals = nodes.map((x) => value(x, mode))
  const ops = c.rest.map((l) => l.op)
  if (mode.ltr) return ops.reduce((acc, op, i) => apply(acc, op, vals[i + 1]!), vals[0]!)
  let sum = R.ZERO
  let sign: Op = '+'
  for (let i = 0; i < vals.length; i++) {
    const start = i
    let run = vals[i]!
    let dots = 0
    while (i < ops.length && isDot(ops[i]!)) {
      run = apply(run, ops[i]!, vals[i + 1]!)
      i++
      dots++
    }
    if (mode.signLost && dots > 0 && R.sign(run) < 0) run = R.abs(run)
    const single = nodes[start]!
    const flip =
      mode.minusBracket &&
      sign === '-' &&
      dots === 0 &&
      single.t === 'br' &&
      single.x.t !== 'n' &&
      R.sign(run) < 0
    sum = sign === '-' && !flip ? R.sub(sum, run) : R.add(sum, run)
    if (i < ops.length) sign = ops[i]!
  }
  return sum
}

/** Some chain has · or : after + or − on the same bracket level (theory.md, `left-to-right`). */
export function dotAfterLine(node: Node): boolean {
  switch (node.t) {
    case 'n':
    case 'negpow':
      return false
    case 'br':
    case 'opp':
      return dotAfterLine(node.x)
    case 'frac':
      return dotAfterLine(node.num) || dotAfterLine(node.den)
    case 'pow':
      return dotAfterLine(node.base)
    case 'chain': {
      const ops = node.rest.map((l) => l.op)
      const line = ops.findIndex((op) => !isDot(op))
      return (line >= 0 && ops.slice(line).some(isDot)) || items(node).some(dotAfterLine)
    }
  }
}

/** All number literals of a tree. */
export function literals(node: Node): Extract<Node, { t: 'n' }>[] {
  switch (node.t) {
    case 'n':
      return [node]
    case 'negpow':
      return [{ t: 'n', v: rat(node.a), shown: 'int' }]
    case 'br':
    case 'opp':
      return literals(node.x)
    case 'frac':
      return [...literals(node.num), ...literals(node.den)]
    case 'pow':
      return literals(node.base)
    case 'chain':
      return items(node).flatMap(literals)
  }
}

/** What a term is made of: operations (a fraction bar counts as one), brackets, powers. */
export interface Shape {
  readonly ops: number
  readonly dots: number
  readonly lines: number
  /** Brackets around an operation (not a bracketed single number). */
  readonly brackets: number
  readonly opposites: number
  readonly bars: number
  readonly powers: number
}

export function shape(node: Node): Shape {
  const s = { ops: 0, dots: 0, lines: 0, brackets: 0, opposites: 0, bars: 0, powers: 0 }
  const visit = (x: Node): void => {
    switch (x.t) {
      case 'n':
        return
      case 'br':
        if (x.x.t !== 'n') s.brackets++
        visit(x.x)
        return
      case 'opp':
        s.opposites++
        visit(x.x)
        return
      case 'frac':
        s.bars++
        s.ops++
        visit(x.num)
        visit(x.den)
        return
      case 'pow':
        s.powers++
        visit(x.base)
        return
      case 'negpow':
        s.powers++
        return
      case 'chain':
        for (const l of x.rest) {
          s.ops++
          if (isDot(l.op)) s.dots++
          else s.lines++
        }
        items(x).forEach(visit)
        return
    }
  }
  visit(node)
  return s
}

/**
 * The value B of the first bracket with an operation that stands after a minus (5 − (3 − 7) or
 * −(4 − 9)) when B is negative: the bracket of `int.mixed.minus-before-bracket`.
 */
export function minusBracketValue(node: Node): Rational | undefined {
  switch (node.t) {
    case 'n':
    case 'negpow':
      return undefined
    case 'opp': {
      if (node.x.t !== 'n' && R.sign(value(node.x)) < 0) return value(node.x)
      return minusBracketValue(node.x)
    }
    case 'br':
      return minusBracketValue(node.x)
    case 'frac':
      return minusBracketValue(node.num) ?? minusBracketValue(node.den)
    case 'pow':
      return minusBracketValue(node.base)
    case 'chain': {
      for (const l of node.rest) {
        if (l.op === '-' && l.x.t === 'br' && l.x.x.t !== 'n' && R.sign(value(l.x)) < 0) {
          return value(l.x)
        }
      }
      for (const x of items(node)) {
        const b = minusBracketValue(x)
        if (b) return b
      }
      return undefined
    }
  }
}

/** The two numbers of a term with one operation: x op y. */
export function twoNumbers(
  node: Node,
): { x: Extract<Node, { t: 'n' }>; op: Op; y: Extract<Node, { t: 'n' }> } | undefined {
  if (node.t !== 'chain' || node.rest.length !== 1) return undefined
  const x = node.first
  const { op, x: y } = node.rest[0]!
  return x.t === 'n' && y.t === 'n' ? { x, op, y } : undefined
}

/** The value of every bracket, fraction and chain inside the tree, and of the tree itself. */
export function partValues(node: Node): Rational[] {
  const out: Rational[] = []
  const visit = (x: Node) => {
    switch (x.t) {
      case 'n':
        return
      case 'br':
      case 'opp':
        visit(x.x)
        break
      case 'frac':
        visit(x.num)
        visit(x.den)
        break
      case 'pow':
        visit(x.base)
        break
      case 'negpow':
        break
      case 'chain':
        items(x).forEach(visit)
        break
    }
    out.push(value(x))
  }
  visit(node)
  return out
}

// Display -------------------------------------------------------------------------------

export function numExpr(v: Rational, shown: Shown): Expr {
  if (R.isInteger(v)) return E.num(v)
  if (shown === 'mixed') return E.mixedExpr(v)
  if (shown === 'frac' || R.decimalPlaces(v) === undefined) return E.fractionExpr(v)
  return E.num(v)
}

function itemExpr(x: Node, bracketNegative: boolean): Expr {
  switch (x.t) {
    case 'n': {
      const e = numExpr(x.v, x.shown)
      return bracketNegative && R.sign(x.v) < 0 ? E.group(e) : e
    }
    case 'br':
      return E.group(toExpr(x.x))
    case 'opp': {
      const e = E.neg(E.group(toExpr(x.x)))
      return bracketNegative ? E.group(e) : e
    }
    case 'frac':
      return E.frac(toExpr(x.num), toExpr(x.den))
    case 'pow':
      return E.pow(itemExpr(x.base, false), x.exp)
    case 'negpow': {
      const e = E.neg(E.pow(E.num(x.a), x.exp))
      return bracketNegative ? E.group(e) : e
    }
    case 'chain':
      return toExpr(x)
  }
}

/**
 * The term as written: a negative number after an operation sign in brackets, and at the start
 * of a product too ((−5) · (−3) − 20), but not at the start of a sum (−3 + 4 · (−2)).
 */
export function toExpr(node: Node): Expr {
  if (node.t !== 'chain') return itemExpr(node, false)
  const ops = node.rest.map((l) => l.op)
  const exprs = items(node).map((x, i) =>
    itemExpr(x, i > 0 || (ops[0] !== undefined && isDot(ops[0]))),
  )
  const terms: { neg: boolean; e: Expr }[] = []
  let current = exprs[0]!
  let neg = false
  ops.forEach((op, i) => {
    const next = exprs[i + 1]!
    if (op === '*') current = E.mul(current, next)
    else if (op === ':') current = E.divide(current, next)
    else {
      terms.push({ neg, e: current })
      current = next
      neg = op === '-'
    }
  })
  terms.push({ neg, e: current })
  if (terms.length === 1) return terms[0]!.e
  return E.add(...terms.map((t) => (t.neg ? E.neg(t.e) : t.e)))
}

// Worked solution -------------------------------------------------------------------------

/** Where an operation is done: inside a bracket, the numerator or denominator, or the term itself. */
export type Place = 'bracket' | 'numerator' | 'denominator' | 'top'

export interface Done {
  /** What was done: a power, a product or quotient, a sum or difference, an opposite, a fraction bar. */
  readonly kind: 'power' | 'dot' | 'line' | 'opposite' | 'fraction'
  readonly place: Place
  /** The operation as written and its result: 4 · (−2) and −8. */
  readonly left: Expr
  readonly right: Expr
  /** The two numbers and the operation (dot and line steps), for sub-explanations; a power's base. */
  readonly a?: Rational
  readonly op?: Op
  readonly b?: Rational
  /** A power's exponent. */
  readonly exp?: number
  /** How the result is written. */
  readonly shown: Shown
  readonly r: Rational
}

/** The shown form of a result: fractions stay fractions, decimals stay decimals. */
function shownOf(...xs: Extract<Node, { t: 'n' }>[]): Shown {
  if (xs.some((x) => x.shown === 'frac' || x.shown === 'mixed')) return 'frac'
  if (xs.some((x) => x.shown === 'dec')) return 'dec'
  return 'int'
}

const asLit = (x: Node): Extract<Node, { t: 'n' }> | undefined => (x.t === 'n' ? x : undefined)

function combine(
  a: Extract<Node, { t: 'n' }>,
  op: Op,
  b: Extract<Node, { t: 'n' }>,
  place: Place,
): { node: Node; done: Done } {
  const r = apply(a.v, op, b.v)
  const node = lit(r, shownOf(a, b))
  return {
    node,
    done: {
      kind: isDot(op) ? 'dot' : 'line',
      place,
      left: toExpr(chain(a, [op, b])),
      right: itemExpr(node, false),
      a: a.v,
      op,
      b: b.v,
      shown: node.t === 'n' ? node.shown : 'int',
      r,
    },
  }
}

/** One operation, in the order of section 5: brackets, powers, · and :, then + and −. */
export function reduceOnce(
  node: Node,
  place: Place = 'top',
): { node: Node; done: Done } | undefined {
  switch (node.t) {
    case 'n':
      return undefined
    case 'br': {
      const inner = reduceOnce(node.x, place === 'top' ? 'bracket' : place)
      if (!inner) return undefined
      return { node: inner.node.t === 'n' ? inner.node : br(inner.node), done: inner.done }
    }
    case 'opp': {
      const x = asLit(node.x)
      if (x) {
        const r = R.neg(x.v)
        const result = lit(r, x.shown)
        return {
          node: result,
          done: {
            kind: 'opposite',
            place,
            left: itemExpr(node, false),
            right: itemExpr(result, false),
            shown: x.shown,
            r,
          },
        }
      }
      const inner = reduceOnce(node.x, place === 'top' ? 'bracket' : place)
      return inner && { node: opp(inner.node), done: inner.done }
    }
    case 'frac': {
      const num = asLit(node.num)
      const den = asLit(node.den)
      if (!num) {
        const inner = reduceOnce(node.num, place === 'top' ? 'numerator' : place)
        return inner && { node: bar(inner.node, node.den), done: inner.done }
      }
      if (!den) {
        const inner = reduceOnce(node.den, place === 'top' ? 'denominator' : place)
        return inner && { node: bar(node.num, inner.node), done: inner.done }
      }
      const r = R.div(num.v, den.v)
      const result = lit(r, shownOf(num, den))
      return {
        node: result,
        done: {
          kind: 'fraction',
          place,
          left: itemExpr(node, false),
          right: itemExpr(result, false),
          a: num.v,
          op: ':',
          b: den.v,
          shown: shownOf(num, den),
          r,
        },
      }
    }
    case 'pow':
    case 'negpow': {
      const r = value(node)
      const base = node.t === 'pow' ? asLit(node.base) : undefined
      const shown = base?.shown ?? 'int'
      const result = lit(r, shown)
      return {
        node: result,
        done: {
          kind: 'power',
          place,
          left: itemExpr(node, false),
          right: itemExpr(result, false),
          a: node.t === 'negpow' ? rat(node.a) : base?.v,
          exp: node.exp,
          shown,
          r,
        },
      }
    }
    case 'chain': {
      const list = items(node)
      const ops = node.rest.map((l) => l.op)
      const rebuild = (nodes: Node[], newOps: Op[]): Node =>
        nodes.length === 1
          ? nodes[0]!
          : chain(nodes[0]!, ...newOps.map((op, i) => [op, nodes[i + 1]!] as const))
      // Brackets, fractions and powers first, leftmost first.
      const k = list.findIndex((x) => x.t !== 'n')
      if (k >= 0) {
        const inner = reduceOnce(list[k]!, place)!
        const nodes = [...list]
        nodes[k] = inner.node
        return { node: rebuild(nodes, ops), done: inner.done }
      }
      const dot = ops.findIndex(isDot)
      const i = dot >= 0 ? dot : 0
      const step = combine(asLit(list[i]!)!, ops[i]!, asLit(list[i + 1]!)!, place)
      const nodes = [...list.slice(0, i), step.node, ...list.slice(i + 2)]
      return { node: rebuild(nodes, [...ops.slice(0, i), ...ops.slice(i + 1)]), done: step.done }
    }
  }
}

/** Every operation in order, with the term after it. */
export function trace(node: Node): { done: Done; after: Node }[] {
  const out: { done: Done; after: Node }[] = []
  let current = node
  for (let guard = 0; guard < 20; guard++) {
    const next = reduceOnce(current)
    if (!next) break
    out.push({ done: next.done, after: next.node })
    current = next.node
  }
  return out
}

/**
 * Mixed numbers and decimals written as fractions (the first step of a rat.ops item where a
 * mixed number appears or fractions and decimals meet). Whole numbers stay as they are.
 */
export function asFractions(node: Node): Node {
  switch (node.t) {
    case 'n':
      return node.shown === 'mixed' || node.shown === 'dec' ? lit(node.v, 'frac') : node
    case 'br':
      return br(asFractions(node.x))
    case 'opp':
      return opp(asFractions(node.x))
    case 'frac':
      return bar(asFractions(node.num), asFractions(node.den))
    case 'pow':
      return pow(asFractions(node.base), node.exp)
    case 'negpow':
      return node
    case 'chain':
      return chain(
        asFractions(node.first),
        ...node.rest.map((l) => [l.op, asFractions(l.x)] as const),
      )
  }
}
