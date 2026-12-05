/**
 * Terms of num.order-of-operations as plain JSON (theory.md sections 1, 5 and
 * 6): a chain of items joined by operations, where an item is a number or a
 * bracket around another chain. The module evaluates a term correctly and
 * under the mistaken rules of section 6, reduces it one operation at a time
 * for the worked solution, and draws its Rechenbaum.
 */
import { E, type Expr } from '@openmathesis/core'
import type { Said, Step, Toolkit, TreeNode, TreeScene } from '@openmathesis/pack-sdk'
import { factStep } from '../num-times-tables/generators.ts'

export { same } from '../num-times-tables/helpers.ts'

export type Op = '+' | '−' | '·' | ':'
export type Item = number | { readonly br: Seq }
export interface Seq {
  readonly items: readonly Item[]
  readonly ops: readonly Op[]
}

export const n = (v: number): Expr => E.num(v)

const isDot = (op: Op) => op === '·' || op === ':'

/** a op b, or undefined when the result is not a natural number. */
export function apply(a: number, op: Op, b: number): number | undefined {
  switch (op) {
    case '+':
      return a + b
    case '−':
      return a - b >= 0 ? a - b : undefined
    case '·':
      return a * b
    case ':':
      return b !== 0 && a % b === 0 ? a / b : undefined
  }
}

/** A chain from numbers and operations: seq(3, '+', 4, '·', 5). */
export function seq(...parts: (Item | Op)[]): Seq {
  const items: Item[] = []
  const ops: Op[] = []
  parts.forEach((p, i) => (i % 2 === 0 ? items.push(p as Item) : ops.push(p as Op)))
  return { items, ops }
}

export const br = (...parts: (Item | Op)[]): Item => ({ br: seq(...parts) })

// Evaluation ---------------------------------------------------------------------------

/**
 * How a chain is worked out: `correct` (dot before dash, then left to right),
 * `ltr` (strictly left to right), `plusFirst` (in the dash chain all + before
 * −), `timesFirst` (in a dot chain all · before :).
 */
export type Mode = 'correct' | 'ltr' | 'plusFirst' | 'timesFirst'

/** Folds `values` joined by `ops` from left to right, doing the ops in `first` before the rest. */
function fold(values: number[], ops: Op[], first: readonly Op[]): number | undefined {
  const vs = [...values]
  const os = [...ops]
  for (const pass of [first, null]) {
    for (let i = 0; i < os.length;) {
      if (pass && !pass.includes(os[i]!)) {
        i++
        continue
      }
      const r = apply(vs[i]!, os[i]!, vs[i + 1]!)
      if (r === undefined) return undefined
      vs.splice(i, 2, r)
      os.splice(i, 1)
    }
  }
  return vs[0]
}

/** The value of a chain; `modeAt(depth)` gives the rule for each bracket depth (0 = outside). */
export function evaluate(
  s: Seq,
  modeAt: (depth: number) => Mode = () => 'correct',
  depth = 0,
): number | undefined {
  const values: number[] = []
  for (const item of s.items) {
    const v = typeof item === 'number' ? item : evaluate(item.br, modeAt, depth + 1)
    if (v === undefined) return undefined
    values.push(v)
  }
  const mode = modeAt(depth)
  if (mode === 'ltr') return fold(values, [...s.ops], [])
  if (mode === 'correct') return fold(values, [...s.ops], ['·', ':'])
  // Dot parts first, each dot chain with the mode's preference, then the dash chain.
  const dashValues: number[] = []
  const dashOps: Op[] = []
  let chainValues = [values[0]!]
  let chainOps: Op[] = []
  const close = () => {
    const v = fold(chainValues, chainOps, mode === 'timesFirst' ? ['·'] : [])
    if (v === undefined) return false
    dashValues.push(v)
    return true
  }
  for (let i = 0; i < s.ops.length; i++) {
    const op = s.ops[i]!
    if (isDot(op)) {
      chainValues.push(values[i + 1]!)
      chainOps.push(op)
    } else {
      if (!close()) return undefined
      dashOps.push(op)
      chainValues = [values[i + 1]!]
      chainOps = []
    }
  }
  if (!close()) return undefined
  return fold(dashValues, dashOps, mode === 'plusFirst' ? ['+'] : [])
}

export const value = (s: Seq) => evaluate(s)

/** The chain with the brackets from depth `from` on removed (their content spliced in). */
export function unbracket(s: Seq, from = 0, depth = 0): Seq {
  const items: Item[] = []
  const ops: Op[] = []
  s.items.forEach((item, i) => {
    if (i > 0) ops.push(s.ops[i - 1]!)
    if (typeof item === 'number') items.push(item)
    else if (depth >= from) {
      const inner = unbracket(item.br, from, depth + 1)
      items.push(...inner.items)
      ops.push(...inner.ops)
    } else items.push({ br: unbracket(item.br, from, depth + 1) })
  })
  return { items, ops }
}

/** Bracket depth: 0 without brackets, 2 for nested ones. */
export const depthOf = (s: Seq): number =>
  Math.max(0, ...s.items.map((i) => (typeof i === 'number' ? 0 : 1 + depthOf(i.br))))

export const opCount = (s: Seq): number =>
  s.ops.length +
  s.items.reduce<number>((k, i) => k + (typeof i === 'number' ? 0 : opCount(i.br)), 0)

/** Every intermediate result of the correct order is a natural number up to `max`. */
export function fine(s: Seq, max = 1000): boolean {
  let cur: Seq | number = s
  while (typeof cur !== 'number') {
    const r: Reduction | undefined = reduce(cur)
    if (!r || r.result > max) return false
    cur = r.next
  }
  return true
}

/** All numbers in the term, left to right. */
export const numbersOf = (s: Seq): number[] =>
  s.items.flatMap((i) => (typeof i === 'number' ? [i] : numbersOf(i.br)))

// Display ------------------------------------------------------------------------------

const itemExpr = (item: Item): Expr =>
  typeof item === 'number' ? n(item) : E.group(exprOf(item.br))

/** The term as an expression: dash chain of dot chains, brackets kept. */
export function exprOf(s: Seq): Expr {
  const terms: Expr[] = []
  const signs: Op[] = ['+']
  let chain = itemExpr(s.items[0]!)
  s.ops.forEach((op, i) => {
    const next = itemExpr(s.items[i + 1]!)
    if (op === '·') chain = E.mul(...(chain.t === 'mul' ? [...chain.args] : [chain]), next)
    else if (op === ':') chain = E.divide(chain, next)
    else {
      terms.push(chain)
      signs.push(op)
      chain = next
    }
  })
  terms.push(chain)
  if (terms.length === 1) return terms[0]!
  return E.add(...terms.map((e, i) => (signs[i] === '−' ? E.neg(e) : e)))
}

/** The expression of a b with one operation. */
export function opExpr(a: number, op: Op, b: number): Expr {
  switch (op) {
    case '+':
      return E.add(n(a), n(b))
    case '−':
      return E.sub(n(a), n(b))
    case '·':
      return E.mul(n(a), n(b))
    case ':':
      return E.divide(n(a), n(b))
  }
}

// Reduction ----------------------------------------------------------------------------

/** Why an operation comes next: a bracket, dot before dash, left to right, or the last one. */
export type Reason = 'bracket' | 'dot' | 'ltr' | 'last'

export interface Reduction {
  readonly next: Seq | number
  readonly a: number
  readonly op: Op
  readonly b: number
  readonly result: number
  readonly reason: Reason
}

/** One operation in a chain without brackets: the first dot operation, else the first one. */
function reduceFlat(s: Seq): Reduction | undefined {
  const dot = s.ops.findIndex(isDot)
  const i = dot >= 0 ? dot : 0
  const a = s.items[i] as number
  const b = s.items[i + 1] as number
  const op = s.ops[i]!
  const result = apply(a, op, b)
  if (result === undefined) return undefined
  const items = [...s.items.slice(0, i), result, ...s.items.slice(i + 2)]
  const ops = [...s.ops.slice(0, i), ...s.ops.slice(i + 1)]
  const mixed = s.ops.some(isDot) && s.ops.some((o) => !isDot(o))
  const reason: Reason = s.ops.length === 1 ? 'last' : mixed && isDot(op) ? 'dot' : 'ltr'
  return { next: ops.length === 0 ? result : { items, ops }, a, op, b, result, reason }
}

/** The next operation in the agreed order: innermost bracket, dot before dash, left to right. */
export function reduce(s: Seq): Reduction | undefined {
  const k = s.items.findIndex((i) => typeof i !== 'number')
  if (k < 0) return reduceFlat(s)
  const inner = (s.items[k] as { br: Seq }).br
  const r = reduce(inner)
  if (!r) return undefined
  const replaced: Item = typeof r.next === 'number' ? r.next : { br: r.next }
  const items = [...s.items.slice(0, k), replaced, ...s.items.slice(k + 1)]
  return { ...r, next: { items, ops: s.ops }, reason: 'bracket' }
}

/** A step "a · b = r" that can expand into the times-table or division fact behind it. */
function factOrPlain(said: Said, a: number, op: Op, b: number, result: number): Step {
  const small = (x: number) => x >= 2 && x <= 10
  if (op === '·' && small(a) && small(b)) return factStep(said, { a, b, missing: 'none' })
  if (op === ':' && small(b) && small(result)) {
    return {
      ...said,
      uses: 'num.div.facts',
      sub: {
        skill: 'num.div.facts',
        generator: 'num.div.facts.basic',
        data: { a, d: b, missing: 'none' },
      },
    }
  }
  return said
}

/**
 * The worked solution: one operation per step, the whole term rewritten each
 * time; the last step shows the Rechenbaum when it fits.
 */
export function reduceSteps(t: Toolkit, s: Seq, tree = true): Step[] {
  const steps: Step[] = []
  let cur: Seq | number = s
  while (typeof cur !== 'number') {
    const r = reduce(cur)
    if (!r) break
    const calc = E.eq(opExpr(r.a, r.op, r.b), n(r.result))
    const said = t.say(`num.ops.step.${r.reason}`, { calc })
    const nextExpr = typeof r.next === 'number' ? n(r.next) : exprOf(r.next)
    const math = steps.length === 0 ? t.latex(E.eq(exprOf(s), nextExpr)) : `= ${t.latex(nextExpr)}`
    steps.push({ ...factOrPlain(said, r.a, r.op, r.b, r.result), math })
    cur = r.next
  }
  const scene = tree ? calcTree(t, s, true) : undefined
  const last = steps.at(-1)
  if (last && scene && steps.length > 1) steps[steps.length - 1] = { ...last, scene }
  return steps
}

// Rechenbaum ---------------------------------------------------------------------------

interface Node {
  readonly value: number
  readonly op?: Op
  readonly children?: readonly [Node, Node]
}

/** The tree of the correct order: dot chains first, then the dash chain, left to right. */
function treeOf(s: Seq): Node | undefined {
  const leaf = (item: Item): Node | undefined =>
    typeof item === 'number' ? { value: item } : treeOf(item.br)
  const join = (a: Node, op: Op, b: Node): Node | undefined => {
    const v = apply(a.value, op, b.value)
    return v === undefined ? undefined : { value: v, op, children: [a, b] }
  }
  const terms: Node[] = []
  const signs: Op[] = []
  let chain = leaf(s.items[0]!)
  for (let i = 0; i < s.ops.length; i++) {
    const op = s.ops[i]!
    const next = leaf(s.items[i + 1]!)
    if (!chain || !next) return undefined
    if (isDot(op)) chain = join(chain, op, next)
    else {
      terms.push(chain)
      signs.push(op)
      chain = next
    }
  }
  if (!chain) return undefined
  terms.push(chain)
  let out: Node | undefined = terms[0]
  for (let i = 0; i < signs.length; i++) out = out && join(out, signs[i]!, terms[i + 1]!)
  return out
}

const treeDepth = (x: Node): number =>
  x.children ? 1 + Math.max(treeDepth(x.children[0]), treeDepth(x.children[1])) : 1

/** The Rechenbaum of the term (at most five levels), the result asked or shown. */
export function calcTree(t: Toolkit, s: Seq, showResult: boolean): TreeScene | undefined {
  const root = treeOf(s)
  if (!root || treeDepth(root) > 5) return undefined
  const node = (x: Node, top: boolean): TreeNode => ({
    label: x.children && !showResult ? (top ? '?' : null) : t.num(x.value),
    ...(x.op ? { op: x.op } : {}),
    ...(top && showResult ? { tone: 'c' as const } : {}),
    ...(x.children ? { children: [node(x.children[0], false), node(x.children[1], false)] } : {}),
  })
  return { type: 'tree', kind: 'calc', root: node(root, true) }
}
