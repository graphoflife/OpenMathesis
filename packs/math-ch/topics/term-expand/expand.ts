/**
 * Expanding brackets (theory.md, skill term.expand): a factor times every
 * summand of the bracket, then collect. Five levels for the five stages of
 * section 3; stages 4 (a variable factor) and 5 (two brackets) are marked
 * extended (section 2, tier). Stage 1 also asks for a missing number,
 * 3(x + □) = 3x + 12, with the rectangle of the area model.
 */
import { E, rat, type Expr, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type BugDef,
  type LevelDef,
  type Prompt,
  type Said,
  type Scene,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import {
  box,
  boxSaid,
  bracket,
  collectData,
  collected,
  collect,
  expandOne,
  lettersIn,
  maxCoef,
  mono,
  monoAt,
  monoOf,
  needsCollect,
  productOf,
  productsLatex,
  sumOf,
  times,
  type Mono,
} from './terms.ts'

const same = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

// Data ---------------------------------------------------------------------------------

/** One product k·(b). */
export interface Part {
  readonly k: Mono
  readonly b: readonly Mono[]
}

export interface ExpandData {
  /** A summand before the products: 7x − (2x + 3), 5 − 2(x + 1). */
  readonly lead?: Mono
  readonly parts: readonly Part[]
  /** The factor after the bracket: (x + 2)·4. */
  readonly after?: boolean
  /** Missing number: k(x + □) = kx + kc asks for the number c of the bracket. */
  readonly box?: boolean
}

export const EXPAND_TAG = {
  signKept: 'term.expand.sign-kept',
  firstOnly: 'term.expand.first-only',
  leftToRight: 'term.expand.left-to-right',
} as const

/** The item as written. */
export function expandItem(d: ExpandData): Expr {
  const products = d.parts.map((p) =>
    d.after ? E.mul(bracket(p.b), monoOf(p.k)) : productOf(p.k, p.b),
  )
  const all = d.lead ? [monoAt(d.lead, true), ...products] : products
  return all.length === 1 ? all[0]! : E.add(...all)
}

/** Every product written out, before collecting. */
const expanded = (d: ExpandData): Mono[] => [
  ...(d.lead ? [d.lead] : []),
  ...d.parts.flatMap((p) => expandOne(p.k, p.b)),
]

export const expandAnswer = (d: ExpandData): Expr => collected(expanded(d))

const isSign = (k: Mono) => k.v === '' && Math.abs(k.c) === 1

// Bugs (theory.md section 6) -------------------------------------------------------------

/** The wrong expansions by tag, in the order of section 6. */
function wrongExpansions(d: ExpandData): [string, Mono[]][] {
  const lead = d.lead ? [d.lead] : []
  const out: [string, Mono[]][] = []
  if (d.parts.some((p) => p.k.c < 0)) {
    out.push([
      EXPAND_TAG.signKept,
      [
        ...lead,
        ...d.parts.flatMap((p) =>
          p.k.c < 0
            ? [times(p.k, p.b[0]!), ...p.b.slice(1).map((s) => times(mono(-p.k.c, p.k.v), s))]
            : expandOne(p.k, p.b),
        ),
      ],
    ])
  }
  out.push([
    EXPAND_TAG.firstOnly,
    [...lead, ...d.parts.flatMap((p) => [times(p.k, p.b[0]!), ...p.b.slice(1)])],
  ])
  const part = d.parts[0]
  if (d.lead && d.lead.v === '' && d.parts.length === 1 && part && part.k.v === '') {
    if (Math.abs(part.k.c) >= 2) {
      out.push([EXPAND_TAG.leftToRight, expandOne(mono(d.lead.c + part.k.c), part.b)])
    }
  }
  return out
}

function expandBugs(d: ExpandData): BugDef[] {
  const part = d.parts[0]!
  if (d.box) {
    return distinctBugs(numberValue(part.b[1]!.c), [
      { tag: EXPAND_TAG.firstOnly, answer: numberValue(part.k.c * part.b[1]!.c) },
    ])
  }
  return distinctBugs(
    { kind: 'expression', value: expandAnswer(d) },
    wrongExpansions(d).map(([tag, ms]) => ({
      tag,
      answer: { kind: 'expression', value: collected(ms) },
    })),
  )
}

// Levels and generation ------------------------------------------------------------------

type Stage = 1 | 2 | 3 | 4 | 5

interface ExpandLevel extends LevelDef {
  readonly stage: Stage
}

const EXPAND_LEVELS: readonly ExpandLevel[] = [
  {
    b: -1.0,
    stage: 1,
    names: same(
      'Zahl mal Klammer',
      'Nombre fois parenthèse',
      'Numero per parentesi',
      'Number times bracket',
      'Dumber giada parantesa',
    ),
  },
  {
    b: -0.4,
    stage: 2,
    names: same(
      'Mit Minus',
      'Avec des signes moins',
      'Con il meno',
      'With minus signs',
      'Cun minus',
    ),
  },
  {
    b: 0.2,
    stage: 3,
    names: same(
      'Minus oder Plus vor der Klammer',
      'Moins ou plus devant la parenthèse',
      'Meno o più davanti alla parentesi',
      'Minus or plus before a bracket',
      'Minus u plus avant la parantesa',
    ),
  },
  {
    b: 0.8,
    stage: 4,
    extended: true,
    names: same(
      'Variable mal Klammer',
      'Variable fois parenthèse',
      'Variabile per parentesi',
      'Variable times bracket',
      'Variabla giada parantesa',
    ),
  },
  {
    b: 1.3,
    stage: 5,
    extended: true,
    names: same(
      'Zwei Klammern, dann zusammenfassen',
      'Deux parenthèses, puis réduire',
      'Due parentesi, poi ridurre',
      'Two brackets, then collect',
      'Duas parantesas, lura resumar',
    ),
  },
]

const LETTERS = ['x', 'a', 'y', 'm', 'n'] as const
const sign = (rng: Rng) => (rng.chance(0.5) ? -1 : 1)

function stage1(rng: Rng): ExpandData {
  const x = rng.pick(LETTERS)
  const k = mono(rng.int(2, 9))
  const b = [mono(rng.chance(0.6) ? 1 : rng.int(2, 5), x), mono(rng.int(1, 9))]
  const r = rng.next()
  if (r < 0.25) return { parts: [{ k, b }], box: true }
  if (r < 0.45) return { parts: [{ k, b }], after: true }
  return { parts: [{ k, b: rng.chance(0.15) ? [b[1]!, b[0]!] : b }] }
}

function stage2(rng: Rng): ExpandData {
  const x = rng.pick(LETTERS)
  const sk = sign(rng)
  const sc = sk > 0 ? -1 : sign(rng)
  const k = mono(sk * rng.int(2, 9))
  return { parts: [{ k, b: [mono(rng.int(1, 5), x), mono(sc * rng.int(1, 9))] }] }
}

function stage3(rng: Rng): ExpandData {
  const x = rng.pick(LETTERS)
  const inner = () => [mono(rng.int(1, 4), x), mono(sign(rng) * rng.int(1, 9))]
  switch (rng.pick(['minus-mono', 'plus-mono', 'minus-num', 'num-k', 'mono-k'] as const)) {
    case 'minus-mono':
      return { lead: mono(rng.int(3, 9), x), parts: [{ k: mono(-1), b: inner() }] }
    case 'plus-mono':
      return {
        lead: mono(rng.int(2, 9), x),
        parts: [{ k: mono(1), b: [mono(rng.int(1, 4), x), mono(-rng.int(1, 9))] }],
      }
    case 'minus-num':
      return {
        lead: mono(rng.int(5, 20)),
        parts: [{ k: mono(-1), b: [mono(1, x), mono(sign(rng) * rng.int(1, 9))] }],
      }
    case 'num-k':
      return {
        lead: mono(rng.int(3, 20)),
        parts: [{ k: mono(-rng.int(2, 5)), b: [mono(rng.int(1, 3), x), mono(rng.int(1, 9))] }],
      }
    case 'mono-k':
      return {
        lead: mono(rng.int(2, 9), x),
        parts: [{ k: mono(sign(rng) * rng.int(2, 5)), b: inner() }],
      }
  }
}

function stage4(rng: Rng): ExpandData {
  if (rng.chance(0.6)) {
    const x = rng.pick(LETTERS)
    const k = mono(sign(rng) * rng.int(1, 3), x)
    return { parts: [{ k, b: [mono(rng.int(1, 5), x), mono(sign(rng) * rng.int(1, 9))] }] }
  }
  const [p, q] = rng.pick([
    ['a', 'b'],
    ['m', 'n'],
    ['x', 'y'],
  ] as const)
  const k = mono(sign(rng) * rng.int(1, 3), p)
  return { parts: [{ k, b: [mono(rng.int(1, 5), p), mono(sign(rng) * rng.int(1, 5), q)] }] }
}

function stage5(rng: Rng): ExpandData {
  const x = rng.pick(LETTERS)
  const inner = () => [mono(rng.int(1, 4), x), mono(sign(rng) * rng.int(1, 9))]
  return {
    parts: [
      { k: mono(rng.int(2, 6)), b: inner() },
      { k: mono(sign(rng) * rng.int(2, 6)), b: inner() },
    ],
  }
}

const STAGES: Record<Stage, (rng: Rng) => ExpandData> = {
  1: stage1,
  2: stage2,
  3: stage3,
  4: stage4,
  5: stage5,
}

const FALLBACK: Record<Stage, ExpandData> = {
  1: { parts: [{ k: mono(3), b: [mono(1, 'x'), mono(4)] }] },
  2: { parts: [{ k: mono(-2), b: [mono(1, 'x'), mono(-5)] }] },
  3: { lead: mono(7, 'x'), parts: [{ k: mono(-1), b: [mono(2, 'x'), mono(3)] }] },
  4: { parts: [{ k: mono(1, 'x'), b: [mono(1, 'x'), mono(3)] }] },
  5: {
    parts: [
      { k: mono(3), b: [mono(1, 'x'), mono(2)] },
      { k: mono(-2), b: [mono(1, 'x'), mono(-1)] },
    ],
  },
}

function expandFits(d: ExpandData, level: ExpandLevel): string[] {
  const problems: string[] = []
  const result = collect(expanded(d))
  if (!result.some((m) => m.v !== '')) problems.push('a letter in the result')
  if (maxCoef(result) > 150) problems.push('result coefficients up to 150')
  for (const p of d.parts) {
    if (Math.abs(p.k.c) > 9 || p.k.c === 0) problems.push('factors −9 to 9')
    if (p.b.some((s) => s.c === 0 || Math.abs(s.c) > 9))
      problems.push('bracket coefficients 1 to 9')
    if (p.b.length < 2) problems.push('a sum in the bracket')
  }
  const one = d.parts.length === 1
  const k = d.parts[0]!.k
  switch (level.stage) {
    case 1:
      if (!one || d.lead || k.c < 0 || k.v !== '') problems.push('a positive number factor')
      if (d.parts[0]!.b.some((s) => s.c < 0)) problems.push('no minus')
      break
    case 2:
      if (!one || d.lead || k.v !== '' || d.box || d.after) problems.push('one number factor')
      if (k.c > 0 && d.parts[0]!.b.every((s) => s.c > 0)) problems.push('a minus')
      break
    case 3:
      if (!one || !d.lead || k.v !== '') problems.push('a summand before the bracket')
      break
    case 4:
      if (!one || d.lead || k.v === '') problems.push('a variable factor')
      break
    case 5:
      if (d.parts.length !== 2 || d.lead) problems.push('two brackets')
      if (!needsCollect(expanded(d))) problems.push('something to collect')
      break
  }
  return problems
}

function generateExpand(level: ExpandLevel, rng: Rng): ExpandData {
  for (let attempt = 0; attempt < 200; attempt++) {
    const d = STAGES[level.stage](rng)
    if (expandFits(d, level).length === 0) return d
  }
  return FALLBACK[level.stage]
}

// Rendering ------------------------------------------------------------------------------

/** The area model of stage 1: a rectangle k high, split along the summands of the bracket. */
function areaScene(d: ExpandData, t: Toolkit): Scene | undefined {
  const part = d.parts[0]!
  if (d.parts.length !== 1 || d.lead || part.k.v !== '' || part.k.c < 2) return undefined
  if (part.b.some((s) => s.c < 0)) return undefined
  const label = (m: Mono) => t.plain(monoOf(m))
  const size = (m: Mono) => (m.v === '' ? Math.max(1, m.c / 2) : 3 * m.c)
  return {
    type: 'area-model',
    rows: [label(part.k)],
    cols: d.box ? [label(part.b[0]!), '?'] : part.b.map(label),
    rowSizes: [Math.max(1, part.k.c / 2)],
    colSizes: part.b.map(size),
    ...(d.box
      ? { cells: [[label(times(part.k, part.b[0]!)), t.num(part.k.c * part.b[1]!.c)]] }
      : {}),
  }
}

/** k(x + □) = kx + kc */
function boxEquation(d: ExpandData) {
  const part = d.parts[0]!
  return E.eq(E.mul(monoOf(part.k), E.group(E.add(monoOf(part.b[0]!), box))), expandAnswer(d))
}

function renderExpand(d: ExpandData, t: Toolkit): Prompt {
  const scene = areaScene(d, t)
  const scenes = scene ? { scenes: [scene] } : {}
  if (d.box) {
    return {
      ...t.say('term.expand.prompt.box', {
        eq: boxSaid(t, boxEquation(d), t.msg('term.expand.box')),
      }),
      ...scenes,
      input: { kind: 'number', keypad: 'digits' },
    }
  }
  return {
    ...t.say('term.expand.prompt', { term: expandItem(d) }),
    ...scenes,
    input: { kind: 'expression', variables: lettersIn(expanded(d)) },
  }
}

// Explanation ----------------------------------------------------------------------------

function partStep(p: Part, t: Toolkit): Step {
  const ex = expandOne(p.k, p.b)
  const eq = E.eq(productOf(p.k, p.b), sumOf(ex))
  if (isSign(p.k))
    return t.say(p.k.c < 0 ? 'term.expand.step.minus' : 'term.expand.step.plus', { eq })
  const signs = p.k.c < 0 || p.b.some((s) => s.c < 0)
  return {
    ...t.say('term.expand.step.products', { factor: monoOf(p.k), product: productOf(p.k, p.b) }),
    math: `${productsLatex(t, p.k, p.b)} = ${t.latex(sumOf(ex))}`,
    ...(signs ? { uses: 'int.muldiv' } : {}),
  }
}

function explainExpand(d: ExpandData, t: Toolkit): Step[] {
  const part = d.parts[0]!
  if (d.box) {
    const first = part.b[0]!
    const value = part.k.c * part.b[1]!.c
    return [
      {
        ...t.say('term.expand.step.box-first', { factor: monoOf(part.k) }),
        math: `${productsLatex(t, part.k, [first])} = ${t.latex(monoOf(times(part.k, first)))}`,
      },
      t.say('term.expand.step.box-last', {
        factor: monoOf(part.k),
        value,
        eq: E.eq(E.divide(E.num(value), E.num(part.k.c)), E.num(part.b[1]!.c)),
      }),
    ]
  }
  const steps: Step[] = d.parts.map((p) => partStep(p, t))
  const all = expanded(d)
  if (needsCollect(all)) {
    steps.push({
      ...t.say('term.expand.step.collect', { term: sumOf(all) }),
      sub: { skill: 'term.collect', generator: 'term.collect.basic', data: collectData(all) },
    })
  }
  steps.push(t.say('common.result', { result: E.eq(expandItem(d), expandAnswer(d)) }))
  return steps
}

function hintsExpand(d: ExpandData, t: Toolkit): Said[] {
  const part = d.parts[0]!
  const count = d.parts.reduce((s, p) => s + p.b.length, 0)
  if (d.box)
    return [
      t.say('term.expand.hint.every', { factor: monoOf(part.k) }),
      t.say('term.expand.hint.box', { factor: monoOf(part.k), value: part.k.c * part.b[1]!.c }),
    ]
  const first = d.parts.some((p) => p.k.v === '' && p.k.c === -1)
    ? t.say('term.expand.hint.minus')
    : d.lead && d.lead.v === '' && Math.abs(part.k.c) >= 2
      ? t.say('term.expand.hint.order', { product: productOf(mono(Math.abs(part.k.c)), part.b) })
      : t.say('term.expand.hint.every', { factor: monoOf(part.k) })
  return [first, t.say('term.expand.hint.count', { count, brackets: d.parts.length })]
}

function feedbackExpand(tag: string, d: ExpandData, t: Toolkit): Said | undefined {
  const part = d.parts[0]!
  switch (tag) {
    case EXPAND_TAG.signKept: {
      const p = d.parts.find((q) => q.k.c < 0)
      if (!p) return undefined
      return t.say('term.expand.feedback.sign-kept', {
        eq: E.eq(productOf(p.k, p.b), sumOf(expandOne(p.k, p.b))),
      })
    }
    case EXPAND_TAG.firstOnly: {
      if (d.box)
        return t.say('term.expand.feedback.box-first-only', {
          factor: monoOf(part.k),
          value: part.k.c * part.b[1]!.c,
        })
      const p = d.parts.find((q) => !isSign(q.k)) ?? part
      return t.say('term.expand.feedback.first-only', {
        factor: monoOf(p.k),
        s: monoOf(p.b[1]!),
        eq: E.eq(productOf(p.k, p.b), sumOf(expandOne(p.k, p.b))),
      })
    }
    case EXPAND_TAG.leftToRight: {
      const k = mono(Math.abs(part.k.c))
      return t.say('term.expand.feedback.left-to-right', {
        eq: E.eq(productOf(k, part.b), sumOf(expandOne(k, part.b))),
        lead: monoOf(d.lead ?? mono(0)),
      })
    }
    default:
      return undefined
  }
}

export const expandGenerator = defineGenerator({
  id: 'term.expand.basic',
  skill: 'term.expand',
  levels: EXPAND_LEVELS,
  generate: (level, rng): ExpandData => generateExpand(level, rng),
  check: (d, level) => expandFits(d, level),
  answer: (d) =>
    d.box
      ? { kind: 'number', value: rat(d.parts[0]!.b[1]!.c) }
      : { kind: 'expression', value: expandAnswer(d), collected: true },
  bugs: expandBugs,
  render: renderExpand,
  explain: explainExpand,
  hints: hintsExpand,
  feedback: feedbackExpand,
})
