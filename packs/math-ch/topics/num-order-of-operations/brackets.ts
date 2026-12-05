/**
 * num.ops.brackets (theory.md sections 1, 3 stages 5–8, 6 and 7): one bracket
 * that changes the result, brackets with Punkt vor Strich outside, two
 * brackets, nested brackets, and placing brackets to reach a value. About a
 * third of the items at levels 2 and 3 have a bracket that changes nothing.
 */
import { E, rat, type AnswerValue, type Expr, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type LevelDef,
  type Said,
  type Step,
  localized,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import {
  br,
  depthOf,
  evaluate,
  exprOf,
  fine,
  n,
  opExpr,
  reduce,
  reduceSteps,
  seq,
  unbracket,
  type Item,
  type Op,
  type Seq,
} from './term.ts'

export const BRACKETS_GENERATOR = 'num.ops.brackets.basic'

export type BracketsData =
  /** `redundant`: the bracket does not change the value (section 7). */
  | { readonly form: 'calc'; readonly term: Seq; readonly redundant?: boolean }
  /** The same term without brackets is shown with its value; the bracketed one is asked. */
  | { readonly form: 'pair'; readonly term: Seq }
  /** Which placement of the brackets gives `target`? */
  | { readonly form: 'place'; readonly target: number; readonly options: readonly Seq[] }

type BracketsStage = 'one' | 'outside' | 'two' | 'nested'

interface BracketsLevel extends LevelDef {
  readonly stage: BracketsStage
}

const BRACKETS_LEVELS: readonly BracketsLevel[] = [
  {
    b: -0.8,
    stage: 'one',
    names: localized(
      'Die Klammer zuerst',
      'La parenthèse d’abord',
      'Prima la parentesi',
      'The bracket first',
      'L’emprim la parantesa',
    ),
  },
  {
    b: -0.1,
    stage: 'outside',
    names: localized(
      'Klammer und Punkt vor Strich',
      'Parenthèses et priorité des opérations',
      'Parentesi e precedenza',
      'Brackets and dot before dash',
      'Parantesa e punct avant strich',
    ),
  },
  {
    b: 0.6,
    stage: 'two',
    names: localized(
      'Zwei Klammern',
      'Deux parenthèses',
      'Due parentesi',
      'Two brackets',
      'Duas parantesas',
    ),
  },
  {
    b: 1.3,
    stage: 'nested',
    names: localized(
      'Klammern in Klammern',
      'Parenthèses imbriquées',
      'Parentesi annidate',
      'Brackets inside brackets',
      'Parantesas en parantesas',
    ),
  },
]

const isDot = (op: Op) => op === '·' || op === ':'
const dash = (rng: Rng): Op => (rng.chance(0.55) ? '+' : '−')

/** Two numbers a op b with a op b = s (both at least 2). */
function sumTo(rng: Rng, s: number): [number, Op, number] {
  if (s >= 4 && rng.chance(0.6)) {
    const a = rng.int(2, s - 2)
    return [a, '+', s - a]
  }
  const b = rng.int(2, 9)
  return [s + b, '−', b]
}

/** A dot part from the times tables: x · y or (x · y) : y. */
function dotPart(rng: Rng): [number, Op, number] {
  const x = rng.int(2, 10)
  const y = rng.int(2, 10)
  return rng.chance(0.6) ? [x, '·', y] : [x * y, ':', y]
}

// Analysis -------------------------------------------------------------------------------

const brackets = (s: Seq): number =>
  s.items.reduce<number>((k, i) => k + (typeof i === 'number' ? 0 : 1 + brackets(i.br)), 0)

/** The innermost bracket that is worked out first. */
function innermost(s: Seq): Seq | undefined {
  const item = s.items.find((i): i is { br: Seq } => typeof i !== 'number')
  if (!item) return undefined
  return innermost(item.br) ?? item.br
}

const ignoredValue = (s: Seq) => evaluate(unbracket(s))
const thenLtrValue = (s: Seq) => evaluate(s, (depth) => (depth === 0 ? 'ltr' : 'correct'))
const innerIgnoredValue = (s: Seq) => (depthOf(s) > 1 ? evaluate(unbracket(s, 1)) : undefined)

/** The first operation once all brackets are worked out. */
function afterBrackets(s: Seq) {
  let cur: Seq | number = s
  while (typeof cur !== 'number' && depthOf(cur) > 0) {
    const r = reduce(cur)
    if (!r) return undefined
    cur = r.next
  }
  return typeof cur === 'number' ? undefined : reduce(cur)
}

/** Brackets matter: without them (or, nested, without the inner one) the value is another. */
function matters(s: Seq, stage: BracketsStage): boolean {
  const v = evaluate(s)
  if (stage === 'nested') return innerIgnoredValue(s) !== v && ignoredValue(s) !== v
  if (stage === 'outside') return ignoredValue(s) !== v && thenLtrValue(s) !== v
  return ignoredValue(s) !== v
}

// Generation -----------------------------------------------------------------------------

function oneTerm(rng: Rng): Seq {
  const shape = rng.int(0, 4)
  switch (shape) {
    case 0:
      return seq(br(rng.int(2, 20), dash(rng), rng.int(2, 12)), '·', rng.int(2, 9))
    case 1:
      return seq(rng.int(2, 9), '·', br(rng.int(2, 20), dash(rng), rng.int(2, 12)))
    case 2: {
      const c = rng.int(2, 9)
      return seq(br(...sumTo(rng, c * rng.int(2, 10))), ':', c)
    }
    case 3: {
      const s = rng.int(2, 10)
      return seq(s * rng.int(2, 10), ':', br(...sumTo(rng, s)))
    }
    default:
      return seq(rng.int(30, 99), '−', br(rng.int(5, 40), dash(rng), rng.int(2, 20)))
  }
}

function outsideTerm(rng: Rng): Seq {
  const [x, op, y] = dotPart(rng)
  const bracket = () => br(rng.int(2, 30), dash(rng), rng.int(2, 20))
  switch (rng.int(0, 3)) {
    case 0:
      return seq(rng.int(30, 90), '−', bracket(), dash(rng), x, op, y)
    case 1:
      return seq(rng.int(5, 60), dash(rng), rng.int(2, 10), '·', br(...sumTo(rng, rng.int(2, 10))))
    case 2:
      return seq(rng.int(5, 60), dash(rng), br(...sumTo(rng, rng.int(2, 10))), '·', rng.int(2, 10))
    default: {
      const d = rng.int(2, 9)
      return seq(rng.int(5, 60), dash(rng), br(...sumTo(rng, d * rng.int(2, 10))), ':', d)
    }
  }
}

function twoTerm(rng: Rng): Seq {
  switch (rng.int(0, 3)) {
    case 0:
      return seq(br(...sumTo(rng, rng.int(2, 12))), '·', br(...sumTo(rng, rng.int(2, 10))))
    case 1: {
      const s2 = rng.int(2, 10)
      return seq(br(...sumTo(rng, s2 * rng.int(2, 10))), ':', br(...sumTo(rng, s2)))
    }
    case 2: {
      const s1 = rng.int(20, 90)
      return seq(br(...sumTo(rng, s1)), '−', br(...sumTo(rng, rng.int(4, s1 - 1))))
    }
    default:
      return seq(
        br(...sumTo(rng, rng.int(2, 12))),
        '·',
        rng.int(2, 9),
        '−',
        br(...sumTo(rng, rng.int(4, 20))),
      )
  }
}

/**
 * A bracket that does not change the value: around a dot part, or around the
 * start of a dash chain ((8 − 2) + 3 · 4 of section 3, where Punkt vor Strich
 * outside still matters).
 */
function redundantTerm(rng: Rng, stage: BracketsStage): Seq {
  const part = (): Item => br(...dotPart(rng))
  if (stage === 'two') return seq(part(), dash(rng), part())
  switch (rng.int(0, 2)) {
    case 0:
      return seq(br(rng.int(5, 40), dash(rng), rng.int(2, 19)), dash(rng), ...dotPart(rng))
    case 1:
      return seq(part(), dash(rng), ...dotPart(rng))
    default:
      return seq(rng.int(30, 99), dash(rng), part())
  }
}

function nestedTerm(rng: Rng): Seq {
  const t = rng.int(2, 10)
  const s = rng.int(4, 30)
  switch (rng.int(0, 2)) {
    case 0:
      // k · (A − (B ± C)), A − (B ± C) = t
      return seq(rng.int(2, 9), '·', br(s + t, '−', br(...sumTo(rng, s))))
    case 1:
      // A − (B − (C + D))
      return seq(rng.int(50, 100), '−', br(rng.int(s + 2, s + 40), '−', br(...sumTo(rng, s))))
    default:
      // (A − (B ± C)) · k
      return seq(br(s + t, '−', br(...sumTo(rng, s))), '·', rng.int(2, 9))
  }
}

function calcTerm(rng: Rng, stage: BracketsStage, redundant: boolean): Seq {
  for (let i = 0; i < 300; i++) {
    const s = redundant
      ? redundantTerm(rng, stage)
      : stage === 'one'
        ? oneTerm(rng)
        : stage === 'outside'
          ? outsideTerm(rng)
          : stage === 'two'
            ? twoTerm(rng)
            : nestedTerm(rng)
    if (calcProblems(s, stage, redundant).length === 0) return s
  }
  return seq(br(3, '+', 4), '·', 5)
}

function calcProblems(s: Seq, stage: BracketsStage, redundant: boolean): string[] {
  const problems: string[] = []
  if (!fine(s)) problems.push('natural intermediate results up to 1000')
  const count = brackets(s)
  const wanted: Record<BracketsStage, number> = { one: 1, outside: 1, two: 2, nested: 2 }
  if (count !== wanted[stage]) problems.push(`${wanted[stage]} brackets`)
  if ((depthOf(s) === 2) !== (stage === 'nested')) problems.push('nesting')
  if (redundant) {
    if (stage === 'one' || stage === 'nested') problems.push('no redundant brackets at this level')
    if (ignoredValue(s) !== evaluate(s)) problems.push('the bracket must change nothing')
  } else if (!matters(s, stage)) problems.push('the brackets must matter')
  return problems
}

/** All placements of brackets in a chain of four numbers: one pair, or two pairs side by side. */
function placements(s: Seq): Seq[] {
  const [a, b, c, d] = s.items as [number, number, number, number]
  const [p, q, r] = s.ops as [Op, Op, Op]
  return [
    seq(br(a, p, b), q, c, r, d),
    seq(a, p, br(b, q, c), r, d),
    seq(a, p, b, q, br(c, r, d)),
    seq(br(a, p, b, q, c), r, d),
    seq(a, p, br(b, q, c, r, d)),
    seq(br(a, p, b), q, br(c, r, d)),
  ]
}

/** No intermediate result is 0 (no "9 − 9" among the options). */
function noZero(s: Seq): boolean {
  let cur: Seq | number = s
  while (typeof cur !== 'number') {
    const r = reduce(cur)
    if (!r || r.result === 0) return false
    cur = r.next
  }
  return true
}

/**
 * Placements that change the value, without zero steps; the double placement
 * only when neither of its brackets is redundant.
 */
function usefulPlacements(plain: Seq): Seq[] {
  const all = placements(plain)
  const v = evaluate(plain)
  const value = (p: Seq) => evaluate(p)
  return all.filter((p, i) => {
    if (!fine(p) || !noZero(p) || value(p) === v) return false
    return i < 5 || (value(p) !== value(all[0]!) && value(p) !== value(all[2]!))
  })
}

function placeItem(rng: Rng): BracketsData {
  for (let i = 0; i < 300; i++) {
    const ops: Op[] = rng.shuffle([
      rng.chance(0.7) ? '·' : ':',
      dash(rng),
      rng.pick(['+', '−', '·'] as Op[]),
    ])
    const nums = [rng.int(2, 12), rng.int(2, 12), rng.int(2, 12), rng.int(2, 12)]
    if (new Set(nums).size < 4) continue
    const plain = seq(nums[0]!, ops[0]!, nums[1]!, ops[1]!, nums[2]!, ops[2]!, nums[3]!)
    if (evaluate(plain) === undefined || !fine(plain)) continue
    const fit = usefulPlacements(plain)
    const values = fit.map((p) => evaluate(p)!)
    const unique = fit.filter((_, k) => values.filter((x) => x === values[k]).length === 1)
    if (unique.length === 0 || fit.length < 3) continue
    const answer = rng.pick(unique)
    const target = evaluate(answer)!
    const others = rng.shuffle(fit.filter((p) => evaluate(p) !== target)).slice(0, 3)
    return { form: 'place', target, options: rng.shuffle([answer, ...others]) }
  }
  // 2 + 3 · 4 + 5: (2 + 3) · 4 + 5 = 25, 2 + 3 · (4 + 5) = 29, (2 + 3) · (4 + 5) = 45.
  return {
    form: 'place',
    target: 25,
    options: [
      seq(br(2, '+', 3), '·', 4, '+', 5),
      seq(2, '+', 3, '·', br(4, '+', 5)),
      seq(br(2, '+', 3), '·', br(4, '+', 5)),
    ],
  }
}

function bracketsProblems(d: BracketsData, level: BracketsLevel): string[] {
  const forms: Record<BracketsStage, readonly BracketsData['form'][]> = {
    one: ['calc', 'pair'],
    outside: ['calc'],
    two: ['calc'],
    nested: ['calc', 'place'],
  }
  const problems: string[] = []
  if (!forms[level.stage].includes(d.form)) problems.push(`form ${d.form} is not in the level`)
  switch (d.form) {
    case 'calc':
      problems.push(...calcProblems(d.term, level.stage, d.redundant === true))
      break
    case 'pair':
      problems.push(...calcProblems(d.term, 'one', false))
      if (ignoredValue(d.term) === undefined)
        problems.push('the term without brackets has a natural value')
      break
    case 'place': {
      if (d.options.length < 3 || d.options.length > 4) problems.push('three or four options')
      if (new Set(d.options.map((o) => JSON.stringify(o))).size !== d.options.length)
        problems.push('distinct options')
      if (!d.options.every((o) => fine(o) && noZero(o) && depthOf(o) === 1))
        problems.push('values without 0, one level of brackets')
      if (d.options.filter((o) => evaluate(o) === d.target).length !== 1)
        problems.push('one option gives the target')
      const plain = unbracket(d.options[0]!)
      if (!d.options.every((o) => JSON.stringify(unbracket(o)) === JSON.stringify(plain)))
        problems.push('same numbers')
      if (evaluate(plain) === d.target) problems.push('the brackets are needed')
      break
    }
  }
  return problems
}

const placeAnswer = (d: Extract<BracketsData, { form: 'place' }>) =>
  d.options.findIndex((o) => evaluate(o) === d.target)

/** "(3 + 4)": the innermost bracket. */
const innermostExpr = (s: Seq): Expr => E.group(exprOf(innermost(s) ?? s))

export const bracketsGenerator = defineGenerator({
  id: BRACKETS_GENERATOR,
  skill: 'num.ops.brackets',
  levels: BRACKETS_LEVELS,
  generate(level, rng): BracketsData {
    switch (level.stage) {
      case 'one':
        if (rng.chance(0.3)) {
          for (let i = 0; i < 50; i++) {
            const term = calcTerm(rng, 'one', false)
            if (ignoredValue(term) !== undefined) return { form: 'pair', term }
          }
        }
        return { form: 'calc', term: calcTerm(rng, 'one', false) }
      case 'outside':
      case 'two': {
        const redundant = rng.chance(1 / 3)
        return {
          form: 'calc',
          term: calcTerm(rng, level.stage, redundant),
          ...(redundant ? { redundant } : {}),
        }
      }
      case 'nested':
        if (rng.chance(0.3)) return placeItem(rng)
        return { form: 'calc', term: calcTerm(rng, 'nested', false) }
    }
  },
  check: bracketsProblems,
  answer(d) {
    if (d.form === 'place')
      return { kind: 'choice', count: d.options.length, correct: placeAnswer(d) }
    return { kind: 'number', value: rat(evaluate(d.term)!) }
  },
  bugs(d) {
    if (d.form === 'place') return []
    const value = (v: number | undefined) => (v === undefined ? undefined : numberValue(v))
    const ignored = value(ignoredValue(d.term))
    const ltr = value(thenLtrValue(d.term))
    const inner = value(innerIgnoredValue(d.term))
    const correct: AnswerValue = numberValue(evaluate(d.term)!)
    return distinctBugs(correct, [
      inner ? { tag: 'num.ops.brackets.inner-ignored', answer: inner } : undefined,
      ignored ? { tag: 'num.ops.brackets.ignored', answer: ignored } : undefined,
      ltr ? { tag: 'num.ops.brackets.then-left-to-right', answer: ltr } : undefined,
    ])
  },
  render(d, t) {
    switch (d.form) {
      case 'calc':
        return {
          ...t.say('num.ops.brackets.prompt.calc', { term: exprOf(d.term) }),
          input: { kind: 'number' },
        }
      case 'pair': {
        const plain = unbracket(d.term)
        return {
          ...t.say('num.ops.brackets.prompt.pair', {
            plain: E.eq(exprOf(plain), n(evaluate(plain)!)),
            term: exprOf(d.term),
          }),
          input: { kind: 'number' },
        }
      }
      case 'place':
        return {
          ...t.say('num.ops.brackets.prompt.place', { target: d.target }),
          input: { kind: 'choice', options: d.options.map((o) => t.math(exprOf(o))) },
        }
    }
  },
  explain(d, t): Step[] {
    switch (d.form) {
      case 'calc':
        if (!d.redundant) return reduceSteps(t, d.term)
        return [
          t.say('num.ops.brackets.step.redundant', { plain: exprOf(unbracket(d.term)) }),
          ...reduceSteps(t, d.term),
        ]
      case 'pair': {
        const plain = unbracket(d.term)
        return [
          t.say('num.ops.brackets.step.pair', {
            plain: E.eq(exprOf(plain), n(evaluate(plain)!)),
            part: innermostExpr(d.term),
          }),
          ...reduceSteps(t, d.term),
        ]
      }
      case 'place': {
        const answer = d.options[placeAnswer(d)]!
        return [
          t.say('num.ops.brackets.step.place', { term: exprOf(answer), target: d.target }),
          ...reduceSteps(t, answer, false),
        ]
      }
    }
  },
  hints(d, t): Said[] {
    switch (d.form) {
      case 'calc':
      case 'pair':
        return [
          t.say(
            depthOf(d.term) > 1 ? 'num.ops.brackets.hint.inner' : 'num.ops.brackets.hint.first',
            {
              part: innermostExpr(d.term),
            },
          ),
          t.say('num.ops.brackets.hint.rewrite'),
        ]
      case 'place': {
        const plain = unbracket(d.options[0]!)
        return [
          t.say('num.ops.brackets.hint.place-try'),
          t.say('num.ops.brackets.hint.place-plain', {
            plain: E.eq(exprOf(plain), n(evaluate(plain)!)),
            target: d.target,
          }),
        ]
      }
    }
  },
  feedback(tag, d, t) {
    if (d.form === 'place') return undefined
    switch (tag) {
      case 'num.ops.brackets.ignored':
        return t.say('num.ops.brackets.feedback.ignored', { part: innermostExpr(d.term) })
      case 'num.ops.brackets.inner-ignored':
        return t.say('num.ops.brackets.feedback.inner', { part: innermostExpr(d.term) })
      case 'num.ops.brackets.then-left-to-right': {
        const r = afterBrackets(d.term)
        if (!r || !isDot(r.op)) return undefined
        return t.say('num.ops.brackets.feedback.then-ltr', {
          calc: E.eq(opExpr(r.a, r.op, r.b), n(r.result)),
        })
      }
      default:
        return undefined
    }
  },
})
