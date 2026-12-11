/**
 * Number walls (Zahlenmauern, theory.md sections 1, 3, 5–8 A): every brick is
 * the sum of the two below it. Items fill one brick. Levels 1–3 are solvable
 * step by step (a propagation solver proves it and gives the steps of
 * `explain`); the Knobelmauer shows top and outer base stones, and the middle
 * stone counts twice. Walls to 100 and the Knobel forms are extended
 * (section 2, tier).
 */
import { E, rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type LevelDef,
  type NumberWallScene,
  type Said,
  type Step,
  type Toolkit,
  localized,
  distinctBugs,
  numberValue,
} from '@openmathesis/pack-sdk'
import { addFact, changeOptions, subFact } from './shared.ts'

/** A brick: [row from the bottom, index from the left]. */
export type Pos = readonly [number, number]

export type WallData =
  /** One empty brick asked; `shown` marks the given bricks (1) row by row from the bottom. */
  | {
      readonly form: 'cell'
      readonly base: readonly number[]
      readonly shown: readonly (readonly number[])[]
      readonly ask: Pos
    }
  /** Knobelmauer: top and outer base stones of a three-row wall given, the middle stone asked. */
  | { readonly form: 'knobel'; readonly base: readonly number[] }
  /** "Base stone `stone` grows by `by`: what happens to the top?" (choice). */
  | {
      readonly form: 'change'
      readonly base: readonly number[]
      readonly stone: number
      readonly by: number
    }

type WallStage = 'up' | 'down' | 'chain' | 'knobel' | 'chain100' | 'knobel100'

interface WallLevel extends LevelDef {
  readonly stage: WallStage
}

const WALL_LEVELS: readonly WallLevel[] = [
  {
    b: -1.2,
    stage: 'up',
    names: localized(
      'Nach oben rechnen, bis 20',
      'Calculer vers le haut, jusqu’à 20',
      'Calcolare verso l’alto, fino a 20',
      'Working upwards, to 20',
      'Quintar ensi, fin 20',
    ),
  },
  {
    b: -0.4,
    stage: 'down',
    names: localized(
      'Ein Stein fehlt unten, bis 20',
      `Une brique manque en bas, jusqu’à 20`,
      'Manca un mattone in basso, fino a 20',
      'A missing brick below, to 20',
      'I manca in crap giusut, fin 20',
    ),
  },
  {
    b: 0.5,
    stage: 'chain',
    names: localized(
      'Schritt für Schritt, bis 20',
      'Pas à pas, jusqu’à 20',
      'Passo dopo passo, fino a 20',
      'Step by step, to 20',
      'Pass per pass, fin 20',
    ),
  },
  {
    b: 1.2,
    stage: 'knobel',
    extended: true,
    names: localized(
      'Knobelmauern bis 20',
      `Murs casse-tête jusqu’à 20`,
      'Muri rompicapo fino a 20',
      'Puzzle walls to 20',
      'Mirs da pensar fin 20',
    ),
  },
  {
    b: 1.6,
    stage: 'chain100',
    extended: true,
    names: localized(
      'Zahlenmauern bis 100',
      'Murs de nombres jusqu’à 100',
      'Muri di numeri fino a 100',
      'Number walls to 100',
      'Mirs da dumbers fin 100',
    ),
  },
  {
    b: 2,
    stage: 'knobel100',
    extended: true,
    names: localized(
      'Knobelmauern bis 100',
      `Murs casse-tête jusqu’à 100`,
      'Muri rompicapo fino a 100',
      'Puzzle walls to 100',
      'Mirs da pensar fin 100',
    ),
  },
]

// The wall ------------------------------------------------------------------------------

/** All bricks, bottom row first. */
export function wallRows(base: readonly number[]): number[][] {
  const rows = [[...base]]
  while (rows.at(-1)!.length > 1) {
    const below = rows.at(-1)!
    rows.push(below.slice(1).map((x, i) => below[i]! + x))
  }
  return rows
}

const valueAt = (rows: readonly (readonly number[])[], [r, i]: Pos) => rows[r]![i]!
const topOf = (base: readonly number[]) => wallRows(base).at(-1)![0]!

/** How often each base stone counts for the top (1 2 1, 1 3 3 1). */
const weights = (size: number) => (size === 3 ? [1, 2, 1] : [1, 3, 3, 1])

/** One step of the solver: a sum of two supports, or a brick minus one support. */
export interface Derivation {
  readonly at: Pos
  readonly kind: 'add' | 'sub'
  /** add: left and right support; sub: the brick above and the known support. */
  readonly from: readonly [Pos, Pos]
}

/** Propagation ("two of three known → the third"), in the order a student would find the bricks. */
export function solveWall(shown: readonly (readonly number[])[]): Derivation[] {
  const known = shown.map((row) => row.map((v) => v === 1))
  const size = known.length
  const out: Derivation[] = []
  const at = (r: number, i: number) => known[r]?.[i] === true
  for (let changed = true; changed;) {
    changed = false
    for (let r = 1; r < size; r++) {
      for (let i = 0; i < size - r; i++) {
        if (!at(r, i) && at(r - 1, i) && at(r - 1, i + 1)) {
          known[r]![i] = true
          out.push({
            at: [r, i],
            kind: 'add',
            from: [
              [r - 1, i],
              [r - 1, i + 1],
            ],
          })
          changed = true
        }
      }
    }
    for (let r = 1; r < size; r++) {
      for (let i = 0; i < size - r; i++) {
        if (!at(r, i)) continue
        const left = at(r - 1, i)
        const right = at(r - 1, i + 1)
        if (left === right) continue
        const missing: Pos = left ? [r - 1, i + 1] : [r - 1, i]
        const support: Pos = left ? [r - 1, i] : [r - 1, i + 1]
        known[missing[0]]![missing[1]] = true
        out.push({ at: missing, kind: 'sub', from: [[r, i], support] })
        changed = true
      }
    }
  }
  return out
}

const samePos = (p: Pos, q: Pos) => p[0] === q[0] && p[1] === q[1]

/** The derivations the asked brick needs, in solving order (the asked brick last). */
export function neededFor(derivations: readonly Derivation[], ask: Pos): Derivation[] {
  const need: Pos[] = [ask]
  for (const d of [...derivations].reverse()) {
    if (need.some((p) => samePos(p, d.at))) need.push(...d.from)
  }
  return derivations.filter((d) => need.some((p) => samePos(p, d.at)))
}

const isShown = (shown: readonly (readonly number[])[], [r, i]: Pos) => shown[r]?.[i] === 1
const brickCount = (size: number) => (size * (size + 1)) / 2
const allPositions = (size: number): Pos[] =>
  Array.from({ length: size }, (_, r) =>
    Array.from({ length: size - r }, (_, i) => [r, i] as const),
  ).flat()

const solvesAll = (shown: readonly (readonly number[])[]) =>
  shown.flat().filter((v) => v === 1).length + solveWall(shown).length === brickCount(shown.length)

function emptyMask(size: number): number[][] {
  return Array.from({ length: size }, (_, r) => Array.from({ length: size - r }, () => 0))
}

/** Scene: given bricks with their numbers, the others empty, the asked one with "?". */
export function wallScene(
  base: readonly number[],
  known: (p: Pos) => boolean,
  ask?: Pos,
): NumberWallScene {
  const rows = wallRows(base).map((row, r) => row.map((v, i) => (known([r, i]) ? v : null)))
  return ask
    ? { type: 'number-wall', rows, ask: { row: ask[0], index: ask[1] } }
    : { type: 'number-wall', rows }
}

// Generating ----------------------------------------------------------------------------

/** Number range of a wall: base stones and the top. */
interface Range {
  readonly lo: number
  readonly hi: number
  readonly minTop: number
  readonly maxTop: number
}

const TO_20_3: Range = { lo: 1, hi: 9, minTop: 10, maxTop: 20 }
const TO_20_4: Range = { lo: 1, hi: 9, minTop: 14, maxTop: 20 }
const TO_100_3: Range = { lo: 4, hi: 40, minTop: 40, maxTop: 100 }
const TO_100_4: Range = { lo: 2, hi: 20, minTop: 40, maxTop: 100 }

function pickBase(rng: Rng, size: number, range: Range): number[] | undefined {
  for (let i = 0; i < 200; i++) {
    const base = Array.from({ length: size }, () => rng.int(range.lo, range.hi))
    if (new Set(base).size !== size) continue
    const top = topOf(base)
    if (top >= range.minTop && top <= range.maxTop) return base
  }
  return undefined
}

const rangeOf = (size: number, hundred: boolean) =>
  hundred ? (size === 3 ? TO_100_3 : TO_100_4) : size === 3 ? TO_20_3 : TO_20_4

/** Base given, the top (or a middle brick) asked: adding only. */
function upItem(rng: Rng, base: readonly number[]): WallData {
  const size = base.length
  const shown = emptyMask(size)
  shown[0] = base.map(() => 1)
  if (size === 3 && !rng.chance(0.75)) {
    const i = rng.int(0, 1)
    shown[1]![1 - i] = rng.chance(0.5) ? 1 : 0
    shown[2]![0] = rng.chance(0.5) ? 1 : 0
    return { form: 'cell', base, shown, ask: [1, i] }
  }
  // The top: the rows between stay empty or show one brick now and then.
  const show = rng.weighted<number>([
    [0, 5],
    [1, 3],
  ])
  if (show > 0) shown[1]![rng.int(0, size - 2)] = 1
  return { form: 'cell', base, shown, ask: [size - 1, 0] }
}

/** One subtraction: the asked brick lies under a given brick beside a given support. */
function downItem(rng: Rng, base: readonly number[]): WallData | undefined {
  const size = base.length
  const positions = allPositions(size).filter(([r]) => r < size - 1)
  const ask = rng.pick(positions)
  // A brick above the asked one, and its other support.
  const aboveIndex = rng.pick([ask[1] - 1, ask[1]].filter((i) => i >= 0 && i < size - ask[0] - 1))
  const above: Pos = [ask[0] + 1, aboveIndex]
  const support: Pos = [ask[0], aboveIndex === ask[1] ? ask[1] + 1 : ask[1] - 1]
  const shown = emptyMask(size)
  for (const p of allPositions(size)) {
    if (samePos(p, ask)) continue
    shown[p[0]]![p[1]] = samePos(p, above) || samePos(p, support) || rng.chance(0.5) ? 1 : 0
  }
  const data: WallData = { form: 'cell', base, shown, ask }
  return fitsDown(data) ? data : undefined
}

/** Few given bricks, the asked one found in at least two steps with a subtraction. */
function chainItem(rng: Rng, base: readonly number[]): WallData | undefined {
  const size = base.length
  const count = size + (rng.chance(0.3) ? 1 : 0)
  const chosen = rng.sample(allPositions(size), count)
  const shown = emptyMask(size)
  for (const [r, i] of chosen) shown[r]![i] = 1
  if (!solvesAll(shown)) return undefined
  const derivations = solveWall(shown)
  const candidates = allPositions(size).filter((p) => !isShown(shown, p) && isChain(derivations, p))
  if (candidates.length === 0) return undefined
  // Missing cells at the bottom and the sides first (theory.md section 3).
  const ask = rng.weighted(candidates.map((p) => [p, p[0] === 0 ? 3 : 1] as const))
  return { form: 'cell', base, shown, ask }
}

function isChain(derivations: readonly Derivation[], ask: Pos): boolean {
  const need = neededFor(derivations, ask)
  return need.length >= 2 && need.some((d) => d.kind === 'sub')
}

function fitsUp(d: WallData & { form: 'cell' }): boolean {
  return (
    d.shown[0]!.every((v) => v === 1) &&
    neededFor(solveWall(d.shown), d.ask).every((x) => x.kind === 'add')
  )
}

function fitsDown(d: WallData & { form: 'cell' }): boolean {
  if (!solvesAll(d.shown)) return false
  const need = neededFor(solveWall(d.shown), d.ask)
  return need.length === 1 && need[0]!.kind === 'sub'
}

const FALLBACK: Readonly<Record<WallStage, WallData>> = {
  up: { form: 'cell', base: [4, 6, 3], shown: [[1, 1, 1], [0, 0], [0]], ask: [2, 0] },
  down: { form: 'cell', base: [6, 5, 2], shown: [[1, 0, 1], [1, 0], [0]], ask: [0, 1] },
  chain: { form: 'cell', base: [3, 5, 4], shown: [[1, 0, 0], [0, 1], [1]], ask: [0, 2] },
  knobel: { form: 'knobel', base: [3, 6, 5] },
  chain100: { form: 'cell', base: [12, 25, 18], shown: [[1, 0, 1], [1, 0], [0]], ask: [2, 0] },
  knobel100: { form: 'knobel', base: [14, 23, 17] },
}

function changeItem(rng: Rng, size: number, hundred: boolean): WallData | undefined {
  const base = pickBase(rng, size, rangeOf(size, hundred))
  if (!base) return undefined
  return {
    form: 'change',
    base,
    stone: rng.int(0, size - 1),
    by: rng.weighted([
      [1, 3],
      [2, 2],
      [3, 1],
    ]),
  }
}

function knobelItem(rng: Rng, hundred: boolean): WallData | undefined {
  const base = pickBase(rng, 3, hundred ? { ...TO_100_3, lo: 3 } : TO_20_3)
  return base ? { form: 'knobel', base } : undefined
}

function generateWall(level: WallLevel, rng: Rng): WallData | undefined {
  switch (level.stage) {
    case 'up': {
      const base = pickBase(rng, 3, TO_20_3)
      return base && upItem(rng, base)
    }
    case 'down': {
      const base = pickBase(rng, 3, TO_20_3)
      return base && downItem(rng, base)
    }
    case 'chain': {
      const size = rng.chance(0.5) ? 3 : 4
      const base = pickBase(rng, size, rangeOf(size, false))
      return base && chainItem(rng, base)
    }
    case 'knobel':
      return rng.chance(0.7) ? knobelItem(rng, false) : changeItem(rng, 3, false)
    case 'chain100': {
      const size = rng.chance(0.6) ? 3 : 4
      const base = pickBase(rng, size, rangeOf(size, true))
      if (!base) return undefined
      const kind = rng.weighted<'up' | 'down' | 'chain'>([
        ['up', 1],
        ['down', 1],
        ['chain', 2],
      ])
      return kind === 'up'
        ? upItem(rng, base)
        : kind === 'down'
          ? downItem(rng, base)
          : chainItem(rng, base)
    }
    case 'knobel100':
      return rng.chance(0.65) ? knobelItem(rng, true) : changeItem(rng, 4, true)
  }
}

// Checking ------------------------------------------------------------------------------

function wallProblems(d: WallData, level: WallLevel): string[] {
  const problems: string[] = []
  const size = d.base.length
  const hundred = level.stage === 'chain100' || level.stage === 'knobel100'
  const range = rangeOf(size, hundred)
  const top = topOf(d.base)
  if (size !== 3 && size !== 4) problems.push('three or four rows')
  if (new Set(d.base).size !== size) problems.push('base stones must differ')
  if (d.base.some((x) => !Number.isInteger(x) || x < 1 || x > range.hi))
    problems.push(`base stones must be 1–${range.hi}`)
  if (top > range.maxTop) problems.push(`top must be at most ${range.maxTop}`)
  const forms: Readonly<Record<WallStage, readonly WallData['form'][]>> = {
    up: ['cell'],
    down: ['cell'],
    chain: ['cell'],
    chain100: ['cell'],
    knobel: ['knobel', 'change'],
    knobel100: ['knobel', 'change'],
  }
  if (!forms[level.stage].includes(d.form)) problems.push(`form ${d.form} not in the level`)
  switch (d.form) {
    case 'cell': {
      if (d.shown.length !== size || d.shown.some((row, r) => row.length !== size - r))
        problems.push('shown mask must match the wall')
      if (isShown(d.shown, d.ask)) problems.push('the asked brick must be empty')
      if (!solvesAll(d.shown)) problems.push('the wall must be solvable step by step')
      const ok =
        level.stage === 'up'
          ? size === 3 && fitsUp(d)
          : level.stage === 'down'
            ? size === 3 && fitsDown(d)
            : level.stage === 'chain'
              ? isChain(solveWall(d.shown), d.ask)
              : fitsUp(d) || fitsDown(d) || isChain(solveWall(d.shown), d.ask)
      if (!ok) problems.push(`the asked brick does not fit stage ${level.stage}`)
      break
    }
    case 'knobel':
      if (size !== 3) problems.push('a Knobelmauer has three rows')
      break
    case 'change':
      if (d.stone < 0 || d.stone >= size || d.by < 1 || d.by > 3)
        problems.push('stone must be in the base, by 1–3')
      if (size !== (hundred ? 4 : 3)) problems.push('wrong wall size for the change item')
      break
  }
  return problems
}

// Answer and bugs -----------------------------------------------------------------------

const changeOf = (d: { base: readonly number[]; stone: number; by: number }) =>
  weights(d.base.length)[d.stone]! * d.by

const optionsOf = (d: { base: readonly number[]; by: number }) =>
  changeOptions([0, d.by, 2 * d.by, 3 * d.by])

function cellAnswer(d: WallData & { form: 'cell' }): number {
  return valueAt(wallRows(d.base), d.ask)
}

function lastStep(d: WallData & { form: 'cell' }): Derivation {
  return neededFor(solveWall(d.shown), d.ask).at(-1)!
}

/** Stone names for the change item: left, middle, right, or second and third from the left. */
function stoneName(size: number, stone: number): string {
  if (stone === 0) return 'left'
  if (stone === size - 1) return 'right'
  if (size === 3) return 'middle'
  return stone === 1 ? 'second' : 'third'
}

// Explaining ----------------------------------------------------------------------------

function derivationSaid(rows: readonly (readonly number[])[], d: Derivation, t: Toolkit): Said {
  const [p, q] = d.from
  const x = valueAt(rows, d.at)
  if (d.kind === 'add') {
    const [a, b] = [valueAt(rows, p), valueAt(rows, q)]
    return t.say('num.walls.step.add', {
      left: a,
      right: b,
      eq: E.eq(E.add(E.num(a), E.num(b)), E.num(x)),
    })
  }
  const [above, known] = [valueAt(rows, p), valueAt(rows, q)]
  return t.say('num.walls.step.sub', {
    above,
    known,
    eq: E.eq(E.sub(E.num(above), E.num(known)), E.num(x)),
  })
}

function derivationFact(
  rows: readonly (readonly number[])[],
  d: Derivation,
): Pick<Step, 'uses' | 'sub'> {
  const [a, b] = [valueAt(rows, d.from[0]), valueAt(rows, d.from[1])]
  return d.kind === 'add' ? addFact(a, b) : subFact(a, b)
}

function cellSteps(d: WallData & { form: 'cell' }, t: Toolkit): Step[] {
  const rows = wallRows(d.base)
  const need = neededFor(solveWall(d.shown), d.ask)
  const known = d.shown.map((row) => [...row])
  const steps: Step[] = [
    {
      ...t.say('num.walls.step.rule'),
      scene: wallScene(d.base, (p) => isShown(d.shown, p), d.ask),
    },
  ]
  for (const x of need) {
    known[x.at[0]]![x.at[1]] = 1
    steps.push({
      ...derivationSaid(rows, x, t),
      ...derivationFact(rows, x),
      scene: wallScene(d.base, (p) => isShown(known, p)),
    })
  }
  const last = need.at(-1)!
  if (last.kind === 'sub') {
    const [above, known2] = [valueAt(rows, last.from[0]), valueAt(rows, last.from[1])]
    const x = valueAt(rows, last.at)
    steps.push(
      t.say('num.walls.step.check', { eq: E.eq(E.add(E.num(known2), E.num(x)), E.num(above)) }),
    )
  }
  return steps
}

/** A first try for the middle stone: a round number that is not the answer. */
function guessFor(d: { base: readonly number[] }): number {
  const b = d.base[1]!
  const hundred = topOf(d.base) > 20
  const tries = hundred ? [10, 20, 15, 5] : [5, 4, 6, 3]
  return tries.find((g) => g !== b)!
}

function knobelSteps(d: WallData & { form: 'knobel' }, t: Toolkit): Step[] {
  const [a, b, c] = d.base as [number, number, number]
  const top = topOf(d.base)
  const g = guessFor(d)
  const tryTop = a + 2 * g + c
  const diff = tryTop - top
  const shownKnobel = (p: Pos) => (p[0] === 0 && p[1] !== 1) || p[0] === 2
  return [
    {
      ...t.say('num.walls.step.knobel-rule', { top, a, c }),
      scene: wallScene(d.base, shownKnobel, [0, 1]),
    },
    {
      ...t.say('num.walls.step.try', { g, left: a + g, right: g + c, top: tryTop }),
      scene: wallScene([a, g, c], () => true),
    },
    t.say('num.walls.step.adjust', {
      tryTop,
      top,
      d: Math.abs(diff),
      h: Math.abs(diff) / 2,
      dir: diff > 0 ? 'more' : 'less',
    }),
    {
      ...t.say('num.walls.step.fits', {
        b,
        left: a + b,
        right: b + c,
        eq: E.eq(E.add(E.num(a + b), E.num(b + c)), E.num(top)),
      }),
      scene: wallScene(d.base, () => true),
    },
    t.say('num.walls.step.short', {
      first: E.eq(E.sub(E.sub(E.num(top), E.num(a)), E.num(c)), E.num(2 * b)),
      second: E.eq(E.divide(E.num(2 * b), E.num(2)), E.num(b)),
    }),
  ]
}

function changeSteps(d: WallData & { form: 'change' }, t: Toolkit): Step[] {
  const size = d.base.length
  const after = d.base.map((x, i) => (i === d.stone ? x + d.by : x))
  const top = topOf(d.base)
  const top2 = topOf(after)
  const times = weights(size)[d.stone]!
  return [
    {
      ...t.say('num.walls.step.change-new', {
        stone: stoneName(size, d.stone),
        old: d.base[d.stone]!,
        now: after[d.stone]!,
        top,
        top2,
      }),
      scene: wallScene(after, () => true),
    },
    t.say('num.walls.step.change-why', { times }),
    t.say('num.walls.step.change-result', {
      c: changeOf(d),
      eq: E.eq(E.sub(E.num(top2), E.num(top)), E.num(changeOf(d))),
    }),
  ]
}

// The generator -------------------------------------------------------------------------

export const wallsGenerator = defineGenerator({
  id: 'num.walls.basic',
  skill: 'num.walls',
  levels: WALL_LEVELS,
  generate(level, rng): WallData {
    for (let i = 0; i < 100; i++) {
      const d = generateWall(level, rng)
      if (d && wallProblems(d, level).length === 0) return d
    }
    return FALLBACK[level.stage]
  },
  check: wallProblems,
  answer(d) {
    switch (d.form) {
      case 'cell':
        return { kind: 'number', value: rat(cellAnswer(d)) }
      case 'knobel':
        return { kind: 'number', value: rat(d.base[1]!) }
      case 'change': {
        const options = optionsOf(d)
        return { kind: 'choice', count: options.length, correct: options.indexOf(changeOf(d)) }
      }
    }
  },
  bugs(d) {
    switch (d.form) {
      case 'cell': {
        const rows = wallRows(d.base)
        const x = cellAnswer(d)
        const last = lastStep(d)
        const size = d.base.length
        const topFromBase =
          d.ask[0] === size - 1 && d.shown[0]!.every((v) => v === 1) && last.kind === 'add'
        return distinctBugs(numberValue(x), [
          last.kind === 'sub'
            ? {
                tag: 'num.walls.add-down',
                answer: numberValue(valueAt(rows, last.from[0]) + valueAt(rows, last.from[1])),
              }
            : undefined,
          topFromBase
            ? {
                tag: 'num.walls.middle-once',
                answer: numberValue(d.base.reduce((s, v) => s + v, 0)),
              }
            : undefined,
        ])
      }
      case 'knobel': {
        const [a, , c] = d.base as [number, number, number]
        return distinctBugs(numberValue(d.base[1]!), [
          { tag: 'num.walls.middle-once', answer: numberValue(topOf(d.base) - a - c) },
        ])
      }
      case 'change': {
        if (weights(d.base.length)[d.stone] === 1) return []
        return [
          {
            tag: 'num.walls.middle-once',
            answer: { kind: 'choice', index: optionsOf(d).indexOf(d.by) },
          },
        ]
      }
    }
  },
  render(d, t) {
    switch (d.form) {
      case 'cell':
        return {
          ...t.say('num.walls.prompt.cell'),
          scenes: [wallScene(d.base, (p) => isShown(d.shown, p), d.ask)],
          input: { kind: 'number' },
        }
      case 'knobel':
        return {
          ...t.say('num.walls.prompt.knobel'),
          scenes: [wallScene(d.base, (p) => (p[0] === 0 && p[1] !== 1) || p[0] === 2, [0, 1])],
          input: { kind: 'number' },
        }
      case 'change':
        return {
          ...t.say('num.walls.prompt.change', {
            stone: stoneName(d.base.length, d.stone),
            by: d.by,
          }),
          scenes: [wallScene(d.base, () => true)],
          input: {
            kind: 'choice',
            options: optionsOf(d).map((c) => t.msg('num.walls.option.change', { c })),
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
    switch (d.form) {
      case 'cell': {
        const rows = wallRows(d.base)
        const first = neededFor(solveWall(d.shown), d.ask)[0]!
        const [p, q] = [valueAt(rows, first.from[0]), valueAt(rows, first.from[1])]
        return [
          t.say('num.walls.hint.find'),
          first.kind === 'add'
            ? t.say('num.walls.hint.add', { left: p, right: q })
            : t.say('num.walls.hint.sub', { above: p, known: q }),
        ]
      }
      case 'knobel': {
        const [a, , c] = d.base as [number, number, number]
        return [
          t.say('num.walls.hint.try'),
          t.say('num.walls.hint.twice', {
            expr: E.sub(E.sub(E.num(topOf(d.base)), E.num(a)), E.num(c)),
          }),
        ]
      }
      case 'change':
        return [t.say('num.walls.hint.rebuild'), t.say('num.walls.hint.follow')]
    }
  },
  feedback(tag, d, t) {
    if (tag === 'num.walls.add-down' && d.form === 'cell') {
      const rows = wallRows(d.base)
      const last = lastStep(d)
      const [above, known] = [valueAt(rows, last.from[0]), valueAt(rows, last.from[1])]
      return t.say('num.walls.feedback.add-down', { above, known, wrong: above + known })
    }
    if (tag !== 'num.walls.middle-once') return undefined
    switch (d.form) {
      case 'cell':
        return t.say('num.walls.feedback.top-sum')
      case 'knobel': {
        const [a, b, c] = d.base as [number, number, number]
        return t.say('num.walls.feedback.knobel-twice', {
          eq: E.eq(E.sub(E.sub(E.num(topOf(d.base)), E.num(a)), E.num(c)), E.num(2 * b)),
        })
      }
      case 'change':
        return t.say('num.walls.feedback.change-once', { times: weights(d.base.length)[d.stone]! })
    }
  },
})
