/**
 * Arithmetic triangles (Rechendreiecke, theory.md sections 1, 3, 5–8 B): three
 * inner fields, and outside each side the sum of the two fields touching it.
 * Items fill one field. Levels 1–3 are solved step by step (propagation); the
 * Knobeldreieck gives all outer boxes, and every inner field counts twice.
 * Knobel forms are extended (section 2, tier).
 */
import { E, rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  TRIANGLE_SIDES,
  type ArithmeticTriangleScene,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
  localized,
  distinctBugs,
  numberValue,
} from '@openmathesis/pack-sdk'
import { addFact, changeOptions, subFact } from './shared.ts'

/**
 * Fields 0–2 are the inner fields (top, bottom left, bottom right), 3–5 the
 * outer boxes (left, bottom, right): box 3 + s joins the inner fields of
 * TRIANGLE_SIDES[s].
 */
export type TriangleData =
  /** One empty field asked; `shown` marks the given fields (1). */
  | {
      readonly form: 'cell'
      readonly inner: readonly number[]
      readonly shown: readonly number[]
      readonly ask: number
      readonly dots: boolean
    }
  /** Knobeldreieck: all boxes given, inner field `ask` asked. */
  | { readonly form: 'knobel'; readonly inner: readonly number[]; readonly ask: number }
  /** "Inner field `field` grows by `by`: what happens to box `box` (3: all boxes together)?" */
  | {
      readonly form: 'change'
      readonly inner: readonly number[]
      readonly field: number
      readonly by: number
      readonly box: number
    }

type TriangleStage = 'dots' | 'easy' | 'chain' | 'knobel' | 'knobel100'

interface TriangleLevel extends LevelDef {
  readonly stage: TriangleStage
}

const TRIANGLE_LEVELS: readonly TriangleLevel[] = [
  {
    b: -1.2,
    stage: 'dots',
    names: localized(
      'Mit Punkten, bis 20',
      'Avec des points, jusqu’à 20',
      'Con i punti, fino a 20',
      'With dots, to 20',
      'Cun puncts, fin 20',
    ),
  },
  {
    b: -0.4,
    stage: 'easy',
    names: localized(
      'Bis 100 ohne Übergang',
      'Jusqu’à 100 sans passage de la dizaine',
      'Fino a 100 senza passaggio della decina',
      'To 100 without crossing a ten',
      'Fin 100 senza passar la diesch',
    ),
  },
  {
    b: 0.5,
    stage: 'chain',
    names: localized(
      'Schritt für Schritt bis 100',
      'Pas à pas jusqu’à 100',
      'Passo dopo passo fino a 100',
      'Step by step to 100',
      'Pass per pass fin 100',
    ),
  },
  {
    b: 1.2,
    stage: 'knobel',
    extended: true,
    names: localized(
      'Knobeldreiecke bis 20',
      'Triangles casse-tête jusqu’à 20',
      'Triangoli rompicapo fino a 20',
      'Puzzle triangles to 20',
      'Triangels da pensar fin 20',
    ),
  },
  {
    b: 1.8,
    stage: 'knobel100',
    extended: true,
    names: localized(
      'Knobeldreiecke bis 100',
      'Triangles casse-tête jusqu’à 100',
      'Triangoli rompicapo fino a 100',
      'Puzzle triangles to 100',
      'Triangels da pensar fin 100',
    ),
  },
]

// The triangle --------------------------------------------------------------------------

/** All six numbers: inner top, left, right; boxes left, bottom, right. */
export function triangleValues(inner: readonly number[]): number[] {
  return [...inner, ...TRIANGLE_SIDES.map(([p, q]) => inner[p]! + inner[q]!)]
}

/** Inner field and box names (message selectors). */
const FIELD_NAMES = ['top', 'left', 'right'] as const
const BOX_NAMES = ['left', 'bottom', 'right', 'all'] as const

/** The two sides an inner field touches, and the side opposite it. */
const touching = (field: number) => [0, 1, 2].filter((s) => TRIANGLE_SIDES[s]!.includes(field))
const opposite = (field: number) => [0, 1, 2].find((s) => !TRIANGLE_SIDES[s]!.includes(field))!

export interface TriangleStep {
  readonly at: number
  readonly kind: 'add' | 'sub'
  /** add: the two inner fields; sub: the box and the known inner field. */
  readonly from: readonly [number, number]
}

/** Propagation: two of the three numbers of a side known → the third. */
export function solveTriangle(shown: readonly number[]): TriangleStep[] {
  const known = shown.map((v) => v === 1)
  const out: TriangleStep[] = []
  for (let changed = true; changed;) {
    changed = false
    TRIANGLE_SIDES.forEach(([p, q], s) => {
      const box = 3 + s
      if (known[p] && known[q] && !known[box]) {
        known[box] = true
        out.push({ at: box, kind: 'add', from: [p, q] })
        changed = true
      } else if (known[box] && known[p] !== known[q]) {
        const [missing, other] = known[p] ? [q, p] : [p, q]
        known[missing] = true
        out.push({ at: missing, kind: 'sub', from: [box, other] })
        changed = true
      }
    })
  }
  return out
}

function neededFor(steps: readonly TriangleStep[], ask: number): TriangleStep[] {
  const need = new Set([ask])
  for (const s of [...steps].reverse()) if (need.has(s.at)) s.from.forEach((f) => need.add(f))
  return steps.filter((s) => need.has(s.at))
}

const solvesAll = (shown: readonly number[]) =>
  shown.filter((v) => v === 1).length + solveTriangle(shown).length === 6

/** Scene: given fields with their numbers, the others empty, the asked one with "?". */
export function triangleScene(
  inner: readonly number[],
  known: (field: number) => boolean,
  ask?: number,
  dots = false,
): ArithmeticTriangleScene {
  const v = triangleValues(inner)
  const at = (i: number) => (known(i) ? v[i]! : null)
  return {
    type: 'arithmetic-triangle',
    inner: [at(0), at(1), at(2)],
    outer: [at(3), at(4), at(5)],
    ...(dots ? { dots } : {}),
    ...(ask === undefined
      ? {}
      : {
          ask: {
            place: ask < 3 ? ('inner' as const) : ('outer' as const),
            index: (ask % 3) as 0 | 1 | 2,
          },
        }),
  }
}

// Generating ----------------------------------------------------------------------------

/** Units of two numbers add without crossing a ten. */
const noCrossing = (x: number, y: number) => (x % 10) + (y % 10) <= 9

function pickInner(rng: Rng, lo: number, hi: number, maxBox: number, plain = false): number[] {
  for (let i = 0; i < 200; i++) {
    const inner = [rng.int(lo, hi), rng.int(lo, hi), rng.int(lo, hi)]
    if (new Set(inner).size < 3) continue
    const boxes = triangleValues(inner).slice(3)
    if (boxes.some((b) => b > maxBox)) continue
    if (plain && TRIANGLE_SIDES.some(([p, q]) => !noCrossing(inner[p]!, inner[q]!))) continue
    return inner
  }
  return [4, 7, 5]
}

/** All inner fields given, one box asked; the other boxes shown now and then. */
function boxItem(rng: Rng, inner: readonly number[], dots: boolean): TriangleData {
  const ask = rng.int(3, 5)
  const shown = [1, 1, 1, 0, 0, 0].map((v, i) => (i >= 3 && i !== ask && rng.chance(0.4) ? 1 : v))
  return { form: 'cell', inner, shown, ask, dots }
}

/** An inner field from its neighbour and their box: one subtraction. */
function partItem(rng: Rng, inner: readonly number[]): TriangleData | undefined {
  const ask = rng.int(0, 2)
  const side = rng.pick(touching(ask))
  const [p, q] = TRIANGLE_SIDES[side]!
  const neighbour = p === ask ? q : p
  const shown = [0, 0, 0, 0, 0, 0].map((_, i) =>
    i === neighbour || i === 3 + side ? 1 : i !== ask && rng.chance(0.4) ? 1 : 0,
  )
  const d: TriangleData = { form: 'cell', inner, shown, ask, dots: false }
  return fitsPart(d) ? d : undefined
}

/** One inner field and two boxes given; the asked field needs at least two steps. */
function chainItem(rng: Rng, inner: readonly number[]): TriangleData | undefined {
  const given = rng.int(0, 2)
  const boxes = rng.sample([3, 4, 5], 2)
  const shown = [0, 1, 2, 3, 4, 5].map((i) => (i === given || boxes.includes(i) ? 1 : 0))
  if (!solvesAll(shown)) return undefined
  const steps = solveTriangle(shown)
  const candidates = [0, 1, 2, 3, 4, 5].filter(
    (i) => shown[i] === 0 && neededFor(steps, i).length >= 2,
  )
  if (candidates.length === 0) return undefined
  return { form: 'cell', inner, shown, ask: rng.pick(candidates), dots: false }
}

function fitsPart(d: TriangleData & { form: 'cell' }): boolean {
  if (!solvesAll(d.shown) || d.ask > 2) return false
  const need = neededFor(solveTriangle(d.shown), d.ask)
  return need.length === 1 && need[0]!.kind === 'sub'
}

function fitsChain(d: TriangleData & { form: 'cell' }): boolean {
  const givenInner = d.shown.slice(0, 3).filter((v) => v === 1).length
  const givenBoxes = d.shown.slice(3).filter((v) => v === 1).length
  return (
    givenInner === 1 &&
    givenBoxes === 2 &&
    solvesAll(d.shown) &&
    neededFor(solveTriangle(d.shown), d.ask).length >= 2
  )
}

const FALLBACK: Readonly<Record<TriangleStage, TriangleData>> = {
  dots: { form: 'cell', inner: [5, 3, 4], shown: [1, 1, 1, 0, 0, 0], ask: 4, dots: true },
  easy: { form: 'cell', inner: [23, 14, 31], shown: [1, 1, 1, 0, 0, 0], ask: 3, dots: false },
  chain: { form: 'cell', inner: [17, 8, 25], shown: [1, 0, 0, 1, 1, 0], ask: 2, dots: false },
  knobel: { form: 'knobel', inner: [3, 5, 7], ask: 0 },
  knobel100: { form: 'knobel', inner: [18, 26, 35], ask: 1 },
}

function generateTriangle(level: TriangleLevel, rng: Rng): TriangleData | undefined {
  switch (level.stage) {
    case 'dots':
      return boxItem(rng, pickInner(rng, 1, 10, 20), true)
    case 'easy': {
      const inner = pickInner(rng, 2, 50, 99, true)
      return rng.chance(0.55) ? boxItem(rng, inner, false) : partItem(rng, inner)
    }
    case 'chain':
      return chainItem(rng, pickInner(rng, 3, 45, 90))
    case 'knobel':
      if (rng.chance(0.3)) {
        return {
          form: 'change',
          inner: pickInner(rng, 1, 9, 20),
          field: rng.int(0, 2),
          by: rng.int(1, 3),
          box: rng.int(0, 3),
        }
      }
      return { form: 'knobel', inner: pickInner(rng, 1, 9, 20), ask: rng.int(0, 2) }
    case 'knobel100':
      return { form: 'knobel', inner: pickInner(rng, 3, 50, 100), ask: rng.int(0, 2) }
  }
}

function triangleProblems(d: TriangleData, level: TriangleLevel): string[] {
  const problems: string[] = []
  const ranges: Readonly<Record<TriangleStage, readonly [number, number, number]>> = {
    dots: [1, 10, 20],
    easy: [2, 50, 99],
    chain: [3, 45, 90],
    knobel: [1, 9, 20],
    knobel100: [3, 50, 100],
  }
  const [lo, hi, maxBox] = ranges[level.stage]
  if (d.inner.length !== 3 || new Set(d.inner).size !== 3)
    problems.push('three different inner numbers')
  if (d.inner.some((x) => !Number.isInteger(x) || x < lo || x > hi))
    problems.push(`inner numbers must be ${lo}–${hi}`)
  if (
    triangleValues(d.inner)
      .slice(3)
      .some((b) => b > maxBox)
  )
    problems.push(`boxes must be at most ${maxBox}`)
  const forms: Readonly<Record<TriangleStage, readonly TriangleData['form'][]>> = {
    dots: ['cell'],
    easy: ['cell'],
    chain: ['cell'],
    knobel: ['knobel', 'change'],
    knobel100: ['knobel'],
  }
  if (!forms[level.stage].includes(d.form)) problems.push(`form ${d.form} not in the level`)
  switch (d.form) {
    case 'cell': {
      if (d.shown.length !== 6 || d.shown[d.ask] !== 0)
        problems.push('the asked field must be empty')
      if (!solvesAll(d.shown)) problems.push('the triangle must be solvable step by step')
      if (d.dots !== (level.stage === 'dots')) problems.push('dots only at the first level')
      const allInner = d.shown.slice(0, 3).every((v) => v === 1)
      const ok =
        level.stage === 'dots'
          ? allInner && d.ask >= 3
          : level.stage === 'easy'
            ? (allInner && d.ask >= 3) || fitsPart(d)
            : fitsChain(d)
      if (!ok) problems.push(`the asked field does not fit stage ${level.stage}`)
      if (
        level.stage === 'easy' &&
        TRIANGLE_SIDES.some(([p, q]) => !noCrossing(d.inner[p]!, d.inner[q]!))
      )
        problems.push('no crossing a ten at this level')
      break
    }
    case 'knobel':
      if (d.ask < 0 || d.ask > 2) problems.push('a Knobeldreieck asks an inner field')
      break
    case 'change':
      if (d.field < 0 || d.field > 2 || d.box < 0 || d.box > 3 || d.by < 1 || d.by > 3)
        problems.push('field 0–2, box 0–3, by 1–3')
      break
  }
  return problems
}

// Answer --------------------------------------------------------------------------------

const changeOf = (d: { field: number; box: number; by: number }) =>
  d.box === 3 ? 2 * d.by : TRIANGLE_SIDES[d.box]!.includes(d.field) ? d.by : 0

const optionsOf = (d: { by: number }) => changeOptions([0, d.by, 2 * d.by, 3 * d.by])

const answerOf = (d: TriangleData & { form: 'cell' | 'knobel' }) => triangleValues(d.inner)[d.ask]!

// Explaining ----------------------------------------------------------------------------

function stepSaid(v: readonly number[], s: TriangleStep, t: Toolkit): Said {
  const [p, q] = s.from
  if (s.kind === 'add') {
    return t.say('num.triangles.step.add', {
      left: v[p]!,
      right: v[q]!,
      eq: E.eq(E.add(E.num(v[p]!), E.num(v[q]!)), E.num(v[s.at]!)),
    })
  }
  return t.say('num.triangles.step.sub', {
    box: v[p]!,
    known: v[q]!,
    eq: E.eq(E.sub(E.num(v[p]!), E.num(v[q]!)), E.num(v[s.at]!)),
  })
}

function cellSteps(d: TriangleData & { form: 'cell' }, t: Toolkit): Step[] {
  const v = triangleValues(d.inner)
  const need = neededFor(solveTriangle(d.shown), d.ask)
  const known = [...d.shown]
  const steps: Step[] = [
    {
      ...t.say(d.dots ? 'num.triangles.step.rule-dots' : 'num.triangles.step.rule'),
      scene: triangleScene(d.inner, (i) => d.shown[i] === 1, d.ask, d.dots),
    },
  ]
  for (const s of need) {
    known[s.at] = 1
    const [a, b] = [v[s.from[0]]!, v[s.from[1]]!]
    steps.push({
      ...stepSaid(v, s, t),
      ...(s.kind === 'add' ? addFact(a, b) : subFact(a, b)),
      scene: triangleScene(d.inner, (i) => known[i] === 1, undefined, d.dots),
    })
  }
  const last = need.at(-1)!
  if (last.kind === 'sub') {
    const [box, other] = [v[last.from[0]]!, v[last.from[1]]!]
    steps.push(
      t.say('num.triangles.step.check', {
        eq: E.eq(E.add(E.num(other), E.num(v[last.at]!)), E.num(box)),
      }),
    )
  }
  return steps
}

/**
 * A first try for the asked field: half of a box it touches (the smaller one
 * first), as a student would guess; never the answer itself.
 */
function guessFor(d: TriangleData & { form: 'knobel' }): number {
  const v = triangleValues(d.inner)
  const x = v[d.ask]!
  const halves = touching(d.ask)
    .map((s) => v[3 + s]!)
    .sort((a, b) => a - b)
    .map((b) => Math.floor(b / 2))
  return halves.find((g) => g !== x && g >= 1) ?? (x > 1 ? x - 1 : x + 1)
}

function knobelSteps(d: TriangleData & { form: 'knobel' }, t: Toolkit): Step[] {
  const v = triangleValues(d.inner)
  const x = v[d.ask]!
  const [s1, s2] = touching(d.ask) as [number, number]
  const so = opposite(d.ask)
  const g = guessFor(d)
  const [b1, b2, bo] = [v[3 + s1]!, v[3 + s2]!, v[3 + so]!]
  const [j, k] = [b1 - g, b2 - g]
  const diff = j + k - bo
  const total = b1 + b2 + bo
  return [
    {
      ...t.say('num.triangles.step.knobel-rule'),
      scene: triangleScene(d.inner, (i) => i >= 3, d.ask),
    },
    t.say('num.triangles.step.try', {
      g,
      first: E.eq(E.sub(E.num(b1), E.num(g)), E.num(j)),
      second: E.eq(E.sub(E.num(b2), E.num(g)), E.num(k)),
    }),
    t.say('num.triangles.step.test', {
      eq: E.eq(E.add(E.num(j), E.num(k)), E.num(j + k)),
      target: bo,
      d: Math.abs(diff),
      dir: diff > 0 ? 'more' : 'less',
    }),
    t.say('num.triangles.step.adjust', {
      h: Math.abs(diff) / 2,
      dir: diff > 0 ? 'more' : 'less',
      x,
    }),
    {
      ...t.say('num.triangles.step.short', {
        sum: E.eq(E.add(E.num(b1), E.num(b2), E.num(bo)), E.num(total)),
        half: total / 2,
        eq: E.eq(E.sub(E.num(total / 2), E.num(bo)), E.num(x)),
      }),
      scene: triangleScene(d.inner, () => true),
    },
  ]
}

function changeSteps(d: TriangleData & { form: 'change' }, t: Toolkit): Step[] {
  const after = d.inner.map((x, i) => (i === d.field ? x + d.by : x))
  const c = changeOf(d)
  const why = d.box === 3 ? 'all' : TRIANGLE_SIDES[d.box]!.includes(d.field) ? 'touches' : 'apart'
  return [
    {
      ...t.say('num.triangles.step.change-new', {
        field: FIELD_NAMES[d.field]!,
        old: d.inner[d.field]!,
        now: after[d.field]!,
      }),
      scene: triangleScene(after, () => true),
    },
    t.say('num.triangles.step.change-why', {
      why,
      field: FIELD_NAMES[d.field]!,
      box: BOX_NAMES[d.box]!,
      by: d.by,
    }),
    t.say('num.triangles.option.change', { c }),
  ]
}

// The generator -------------------------------------------------------------------------

export const trianglesGenerator = defineGenerator({
  id: 'num.triangles.basic',
  skill: 'num.triangles',
  levels: TRIANGLE_LEVELS,
  generate(level, rng): TriangleData {
    for (let i = 0; i < 100; i++) {
      const d = generateTriangle(level, rng)
      if (d && triangleProblems(d, level).length === 0) return d
    }
    return FALLBACK[level.stage]
  },
  check: triangleProblems,
  answer(d) {
    if (d.form === 'change') {
      const options = optionsOf(d)
      return { kind: 'choice', count: options.length, correct: options.indexOf(changeOf(d)) }
    }
    return { kind: 'number', value: rat(answerOf(d)) }
  },
  bugs(d) {
    const v = triangleValues(d.inner)
    switch (d.form) {
      case 'cell': {
        const last = neededFor(solveTriangle(d.shown), d.ask).at(-1)!
        if (last.kind !== 'sub') return []
        return distinctBugs(numberValue(answerOf(d)), [
          {
            tag: 'num.triangles.add-instead',
            answer: numberValue(v[last.from[0]]! + v[last.from[1]]!),
          },
        ])
      }
      case 'knobel':
        return distinctBugs(
          numberValue(answerOf(d)),
          touching(d.ask).map((s) => {
            const box = v[3 + s]!
            return box % 2 === 0
              ? { tag: 'num.triangles.halve-outer', answer: numberValue(box / 2) }
              : undefined
          }),
        )
      case 'change':
        return []
    }
  },
  render(d, t) {
    switch (d.form) {
      case 'cell':
        return {
          ...t.say(d.dots ? 'num.triangles.prompt.dots' : 'num.triangles.prompt.cell'),
          scenes: [triangleScene(d.inner, (i) => d.shown[i] === 1, d.ask, d.dots)],
          input: { kind: 'number' },
        }
      case 'knobel':
        return {
          ...t.say('num.triangles.prompt.knobel'),
          scenes: [triangleScene(d.inner, (i) => i >= 3, d.ask)],
          input: { kind: 'number' },
        }
      case 'change':
        return {
          ...t.say('num.triangles.prompt.change', {
            field: FIELD_NAMES[d.field]!,
            box: BOX_NAMES[d.box]!,
            by: d.by,
          }),
          scenes: [triangleScene(d.inner, () => true)],
          input: {
            kind: 'choice',
            options: optionsOf(d).map((c) => t.msg('num.triangles.option.change', { c })),
          },
        }
    }
  },
  explain(d, t) {
    switch (d.form) {
      case 'cell':
        return cellSteps(d, t)
      case 'knobel':
        return knobelSteps(d, t)
      case 'change':
        return changeSteps(d, t)
    }
  },
  hints(d, t) {
    const v = triangleValues(d.inner)
    switch (d.form) {
      case 'cell': {
        const first = neededFor(solveTriangle(d.shown), d.ask)[0]!
        const [p, q] = [v[first.from[0]]!, v[first.from[1]]!]
        return [
          t.say('num.triangles.hint.find'),
          first.kind === 'add'
            ? t.say('num.triangles.hint.add', { left: p, right: q })
            : t.say('num.triangles.hint.sub', { box: p, known: q }),
        ]
      }
      case 'knobel': {
        const total = v[3]! + v[4]! + v[5]!
        return [
          t.say('num.triangles.hint.try'),
          t.say('num.triangles.hint.twice', {
            sum: E.eq(E.add(E.num(v[3]!), E.num(v[4]!), E.num(v[5]!)), E.num(total)),
            half: total / 2,
          }),
        ]
      }
      case 'change':
        return [
          t.say('num.triangles.hint.rebuild'),
          t.say('num.triangles.hint.sides', { field: FIELD_NAMES[d.field]! }),
        ]
    }
  },
  feedback(tag, d, t) {
    const v = triangleValues(d.inner)
    if (tag === 'num.triangles.add-instead' && d.form === 'cell') {
      const last = neededFor(solveTriangle(d.shown), d.ask).at(-1)!
      const [box, known] = [v[last.from[0]]!, v[last.from[1]]!]
      return t.say('num.triangles.feedback.add-instead', { box, known })
    }
    if (tag === 'num.triangles.halve-outer' && d.form === 'knobel') {
      return t.say('num.triangles.feedback.halve-outer')
    }
    return undefined
  },
})
