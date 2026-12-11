/**
 * Written addition (num.add.written, theory.md sections 1, 3, 5–7): the numbers
 * ones under ones, column by column from the right, the carry written small
 * below the last addend. Forms: bare, the layout on squared paper, a digit
 * puzzle (one digit of an addend missing) and "find the mistake" (which
 * mistake gave the shown result).
 */
import { E, rat, type AnswerSpec, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  pickPerson,
  type BugDef,
  type LevelDef,
  type Person,
  type Prompt,
  type Said,
  type Step,
  type Toolkit,
  localized,
  distinctBugs,
} from '@openmathesis/pack-sdk'
import { approxSaid, mathPart, roundTo } from '../num-round-estimate/shared.ts'
import {
  addColumns,
  carryCount,
  digitAt,
  lengthOf,
  partialResult,
  placeName,
  type AddColumn,
  type LayoutRow,
  layoutScene,
} from './columns.ts'

export type AddForm = 'bare' | 'column' | 'puzzle' | 'mistake'
export type AddMistake = 'carry' | 'column' | 'aligned'

export interface AddData {
  readonly form: AddForm
  /** The addends, top to bottom. */
  readonly nums: readonly number[]
  /** Puzzle: the addend (row) and the place of the missing digit. */
  readonly hole?: { readonly row: number; readonly place: number }
  /** Find the mistake: which mistake gave the shown result, and who made it. */
  readonly mistake?: AddMistake
  readonly person?: Person
}

export const ADD_GENERATOR = 'num.add.written.basic'
const sumOf = (nums: readonly number[]) => nums.reduce((a, b) => a + b, 0)

/** Mistake tags in the order of the choice options. */
const MISTAKES: readonly AddMistake[] = ['carry', 'column', 'aligned']
const TAG: Record<AddMistake, string> = {
  carry: 'num.add.written.carry-dropped',
  column: 'num.add.written.column-sum-written',
  aligned: 'num.add.written.misaligned',
}

// Wrong results (section 6) -----------------------------------------------------------

/** Each column keeps its ones digit, no carries; the leftmost column is written in full. */
function carryDropped(nums: readonly number[]): number {
  return addColumns(nums).reduce((acc, c) => {
    const raw = c.digits.reduce((a, b) => a + b, 0)
    return acc + (c.last ? raw : raw % 10) * 10 ** c.place
  }, 0)
}

/** The column sums without carries, written side by side from the left (5, 13, 13 → 51313). */
function columnSums(nums: readonly number[]): number {
  const sums = addColumns(nums).map((c) => c.digits.reduce((a, b) => a + b, 0))
  return Number(sums.reverse().join(''))
}

/** The shorter addends aligned on the left: 368 + 75 → 368 + 750. */
function misaligned(nums: readonly number[]): number | undefined {
  const width = Math.max(...nums.map(lengthOf))
  if (nums.every((v) => lengthOf(v) === width)) return undefined
  return sumOf(nums.map((v) => v * 10 ** (width - lengthOf(v))))
}

function wrongValue(nums: readonly number[], m: AddMistake): number | undefined {
  return m === 'carry' ? carryDropped(nums) : m === 'column' ? columnSums(nums) : misaligned(nums)
}

/** The puzzle answer and the digit found when the carry into that column is forgotten. */
function holeDigits(x: AddData): { digit: number; forgot: number; col: AddColumn } {
  const hole = x.hole!
  const col = addColumns(x.nums)[hole.place]!
  const digit = digitAt(x.nums[hole.row]!, hole.place)
  return { digit, forgot: (digit + col.carryIn) % 10, col }
}

// Levels ------------------------------------------------------------------------------

type AddStage = 'nocarry' | 'one' | 'several' | 'lengths' | 'many'

interface AddLevel extends LevelDef {
  readonly stage: AddStage
}

const ADD_LEVELS: readonly AddLevel[] = [
  {
    b: -1.2,
    stage: 'nocarry',
    names: localized(
      'Ohne Übertrag',
      'Sans retenue',
      'Senza riporto',
      'No carrying',
      'Senza transport',
    ),
  },
  {
    b: -0.5,
    stage: 'one',
    names: localized(
      'Mit einem Übertrag',
      'Avec une retenue',
      'Con un riporto',
      'One carry',
      'Cun in transport',
    ),
  },
  {
    b: 0.2,
    stage: 'several',
    names: localized(
      'Mehrere Überträge',
      'Plusieurs retenues',
      'Più riporti',
      'Several carries',
      'Plirs transports',
    ),
  },
  {
    b: 0.8,
    stage: 'lengths',
    names: localized(
      'Verschieden lange Zahlen und Nullen',
      'Nombres de longueurs différentes et zéros',
      'Numeri di lunghezza diversa e zeri',
      'Numbers of different lengths and zeros',
      'Dumbers da differenta lunghezza e nullas',
    ),
  },
  {
    b: 1.3,
    stage: 'many',
    names: localized(
      'Drei oder vier Summanden, grosse Zahlen',
      'Trois ou quatre termes, grands nombres',
      'Tre o quattro addendi, numeri grandi',
      'Three or four addends, large numbers',
      'Trais u quatter addends, gronds dumbers',
    ),
  },
]

/** All digits equal (444): the result could be read off. */
const boring = (v: number) => v >= 100 && new Set(String(v)).size === 1

/**
 * Two addends built column by column: `carry(i)` says whether column i passes a
 * carry; `zero` forces a 0 digit in one addend at one place.
 */
function buildPair(
  rng: Rng,
  lenA: number,
  lenB: number,
  carry: (place: number) => boolean,
  zero?: { row: number; place: number },
): [number, number] | undefined {
  let a = 0
  let b = 0
  let cin = 0
  for (let i = 0; i < lenA; i++) {
    const want = carry(i)
    let found = false
    for (let tries = 0; tries < 40 && !found; tries++) {
      const da = zero?.row === 0 && zero.place === i ? 0 : rng.int(i === lenA - 1 ? 1 : 0, 9)
      const db =
        i >= lenB ? 0 : zero?.row === 1 && zero.place === i ? 0 : rng.int(i === lenB - 1 ? 1 : 0, 9)
      const s = da + db + cin
      if (s >= 10 === want) {
        a += da * 10 ** i
        b += db * 10 ** i
        cin = s >= 10 ? 1 : 0
        found = true
      }
    }
    if (!found) return undefined
  }
  return [a, b]
}

/** `count` distinct places out of 0 … top, as a predicate. */
function places(rng: Rng, top: number, count: number): (i: number) => boolean {
  const chosen = new Set(rng.sample([...Array(top + 1).keys()], count))
  return (i) => chosen.has(i)
}

function pickNums(stage: AddStage, rng: Rng): readonly number[] | undefined {
  switch (stage) {
    case 'nocarry':
      return buildPair(rng, 3, 3, () => false)
    case 'one': {
      const len = rng.chance(0.7) ? 3 : 4
      const c = rng.int(0, len - 2)
      return buildPair(rng, len, len, (i) => i === c)
    }
    case 'several': {
      // Carries in the three lowest columns: three-digit numbers may carry into
      // a new place (868 + 275 = 1143), four-digit ones stay below 10'000.
      const len = rng.chance(0.6) ? 3 : 4
      return buildPair(rng, len, len, places(rng, 2, rng.int(2, 3)))
    }
    case 'lengths': {
      const carries = places(rng, 2, rng.int(1, 2))
      if (rng.chance(0.5)) return buildPair(rng, 4, rng.chance(0.7) ? 3 : 2, carries)
      const zero = { row: rng.int(0, 1), place: rng.int(0, 2) }
      return buildPair(rng, 4, 4, (i) => i < 3 && carries(i), zero)
    }
    case 'many': {
      if (rng.chance(0.5)) {
        const count = rng.chance(0.7) ? 3 : 4
        return Array.from({ length: count }, () => rng.int(101, 999))
      }
      const len = rng.int(5, 6)
      return buildPair(rng, len, len, places(rng, len - 2, rng.int(2, 3)))
    }
  }
}

const FORMS: Record<AddStage, readonly (readonly [AddForm, number])[]> = {
  nocarry: [
    ['bare', 1],
    ['column', 1],
  ],
  one: [
    ['bare', 4],
    ['column', 3.5],
    ['puzzle', 2.5],
  ],
  several: [
    ['bare', 3.5],
    ['column', 2.5],
    ['puzzle', 1.5],
    ['mistake', 2.5],
  ],
  lengths: [
    ['bare', 3.5],
    ['column', 3],
    ['mistake', 3.5],
  ],
  many: [
    ['bare', 1],
    ['column', 1],
  ],
}

function withForm(nums: readonly number[], form: AddForm, rng: Rng): AddData {
  if (form === 'bare' || form === 'column') return { form, nums }
  if (form === 'puzzle' && nums.length === 2) {
    const cols = addColumns(nums)
    const candidates = [0, 1].flatMap((row) =>
      cols
        .filter((c) => c.place < lengthOf(nums[row]!) - 1)
        .map((c) => ({ row, place: c.place, carried: c.carryIn > 0 })),
    )
    const carried = candidates.filter((c) => c.carried)
    const pool = carried.length > 0 && rng.chance(0.7) ? carried : candidates
    if (pool.length > 0) {
      const { row, place } = rng.pick(pool)
      return { form, nums, hole: { row, place } }
    }
  }
  if (form === 'mistake') {
    const right = sumOf(nums)
    const fitting = MISTAKES.filter((m) => {
      const v = wrongValue(nums, m)
      return v !== undefined && v !== right
    })
    if (fitting.length > 0)
      return { form, nums, mistake: rng.pick(fitting), person: pickPerson(rng) }
  }
  return { form: rng.chance(0.5) ? 'bare' : 'column', nums }
}

function addProblems(x: AddData, level: AddLevel): string[] {
  const problems: string[] = []
  const { nums } = x
  if (!nums.every((v) => Number.isInteger(v) && v >= 10)) return ['addends from 10']
  if (nums.some(boring)) problems.push('an addend with equal digits')
  const total = sumOf(nums)
  const carries = carryCount(nums)
  const lens = nums.map(lengthOf)
  const two = nums.length === 2
  const equal = lens.every((l) => l === lens[0])
  switch (level.stage) {
    case 'nocarry':
      if (!two || !lens.every((l) => l === 3) || carries !== 0)
        problems.push('two three-digit numbers, no carry')
      break
    case 'one':
      if (!two || !equal || lens[0]! < 3 || lens[0]! > 4 || carries !== 1)
        problems.push('two numbers of 3–4 digits, one carry')
      if (lengthOf(total) !== lens[0]) problems.push('no carry into a new place')
      break
    case 'several':
      if (!two || !equal || lens[0]! < 3 || lens[0]! > 4 || carries < 2 || carries > 3)
        problems.push('two numbers of 3–4 digits, 2–3 carries')
      if (total > 9999) problems.push('result to 9999')
      break
    case 'lengths': {
      const zeros = nums.some((v) => String(v).includes('0'))
      if (!two || lens[0] !== 4 || lens[1]! < 2 || (equal && !zeros))
        problems.push('different lengths or zero digits')
      if (carries < 1 || total > 9999) problems.push('a carry, result to 9999')
      break
    }
    case 'many': {
      const several = nums.length >= 3 && nums.length <= 4 && lens.every((l) => l === 3)
      const large = two && equal && lens[0]! >= 5 && lens[0]! <= 6 && lengthOf(total) === lens[0]
      if (!(several || large) || carries < 2) problems.push('3–4 addends or large numbers, carries')
      break
    }
  }
  if (x.form === 'puzzle') {
    const hole = x.hole
    if (!two || !hole || hole.row > 1 || hole.place >= lengthOf(nums[hole.row]!) - 1)
      problems.push('a missing digit inside one of two addends')
    if (level.stage !== 'one' && level.stage !== 'several') problems.push('puzzles at levels 2–3')
  } else if (x.hole) problems.push('a hole only in puzzles')
  if (x.form === 'mistake') {
    const v = x.mistake ? wrongValue(nums, x.mistake) : undefined
    if (v === undefined || v === total || !x.person) problems.push('the shown mistake must fit')
    if (level.stage !== 'several' && level.stage !== 'lengths')
      problems.push('mistakes at levels 3–4')
  } else if (x.mistake || x.person) problems.push('a mistake only in mistake items')
  return problems
}

// Answer, bugs, prompt --------------------------------------------------------------------

function addAnswer(x: AddData): AnswerSpec {
  if (x.form === 'puzzle') return { kind: 'number', value: rat(holeDigits(x).digit) }
  if (x.form === 'mistake')
    return { kind: 'choice', count: MISTAKES.length, correct: MISTAKES.indexOf(x.mistake!) }
  return { kind: 'number', value: rat(sumOf(x.nums)) }
}

function addBugs(x: AddData): BugDef[] {
  if (x.form === 'mistake') return []
  if (x.form === 'puzzle') {
    const { digit, forgot } = holeDigits(x)
    return distinctBugs({ kind: 'number', value: rat(digit) }, [
      { tag: TAG.carry, answer: { kind: 'number', value: rat(forgot) } },
    ])
  }
  return distinctBugs(
    { kind: 'number', value: rat(sumOf(x.nums)) },
    MISTAKES.flatMap((m) => {
      const v = wrongValue(x.nums, m)
      return v === undefined
        ? []
        : [{ tag: TAG[m], answer: { kind: 'number' as const, value: rat(v) } }]
    }),
  )
}

/** The addends as rows of the layout (a puzzle row with "?" at the hole). */
function rowsOf(x: AddData): LayoutRow[] {
  return x.nums.map((v, row) => {
    if (x.hole?.row !== row) return { text: String(v) }
    const chars = [...String(v)]
    chars[chars.length - 1 - x.hole.place] = '?'
    return { text: chars.join('') }
  })
}

/** The rows as the student wrote them: aligned on the left for the misaligned mistake. */
function mistakeRows(x: AddData): LayoutRow[] {
  const width = Math.max(...x.nums.map(lengthOf))
  return x.nums.map((v) => ({
    text: String(v),
    shift: x.mistake === 'aligned' ? width - lengthOf(v) : 0,
  }))
}

const expr = (nums: readonly number[]) => E.add(...nums.map((v) => E.num(v)))

function addRender(x: AddData, t: Toolkit): Prompt {
  const total = sumOf(x.nums)
  switch (x.form) {
    case 'bare':
      return {
        ...t.say('num.add.written.prompt.bare', { expr: expr(x.nums) }),
        input: { kind: 'number', keypad: 'digits' },
      }
    case 'column':
      return {
        ...t.say('num.add.written.prompt.column', { expr: expr(x.nums) }),
        scenes: [layoutScene('+', rowsOf(x), [], '?'.repeat(lengthOf(total)))],
        input: { kind: 'number', keypad: 'digits' },
      }
    case 'puzzle':
      return {
        ...t.say('num.add.written.prompt.puzzle'),
        scenes: [layoutScene('+', rowsOf(x), [], String(total))],
        input: { kind: 'number', keypad: 'digits' },
      }
    case 'mistake': {
      const wrong = wrongValue(x.nums, x.mistake!)!
      return {
        ...t.say('num.add.written.prompt.mistake', {
          name: x.person!.name,
          expr: expr(x.nums),
          wrong,
        }),
        scenes: [layoutScene('+', mistakeRows(x), [], String(wrong))],
        input: {
          kind: 'choice',
          options: MISTAKES.map((m) => t.say(`num.add.written.option.${m}`).text),
        },
      }
    }
  }
}

// Worked solution -----------------------------------------------------------------------

/** The step of one column, with the layout after it and the fact as a sub-step. */
function columnStep(
  t: Toolkit,
  cols: readonly AddColumn[],
  i: number,
  scene: (upTo: number) => ReturnType<typeof layoutScene>,
): Step {
  const c = cols[i]!
  const terms = [...c.digits, ...(c.carryIn > 0 ? [c.carryIn] : [])]
  const args = {
    place: placeName(i),
    eq: E.eq(E.add(...terms.map((v) => E.num(v))), E.num(c.sum)),
    d: c.write,
    c: c.carryOut,
    sum: c.sum,
  }
  const key =
    terms.length === 1
      ? 'num.add.written.step.copy'
      : c.carryOut > 0
        ? 'num.add.written.step.carry'
        : c.last && c.sum >= 10
          ? 'num.add.written.step.last'
          : 'num.add.written.step.column'
  const [a, b] = c.digits
  const fact =
    c.carryIn === 0 &&
    c.digits.length === 2 &&
    a !== undefined &&
    b !== undefined &&
    a !== b &&
    a >= 2 &&
    b >= 2 &&
    c.sum >= 11 &&
    c.sum <= 17
  return {
    ...t.say(key, args),
    scene: scene(i),
    ...(fact
      ? {
          sub: {
            skill: 'num.add20.cross',
            generator: 'num.add20.cross.basic',
            data: { a, b, missing: 'sum' },
          },
        }
      : {}),
  }
}

/** Carries written so far: the carry into place p is shown once column p − 1 is done. */
function carriesUpTo(cols: readonly AddColumn[], upTo: number): (number | undefined)[] {
  return cols.map((_, p) => (p >= 1 && p - 1 <= upTo ? cols[p - 1]!.carryOut : undefined))
}

/** The estimate: every addend rounded to the leading place of the smallest one. */
export function addEstimate(t: Toolkit, nums: readonly number[]): Said {
  const p = 10 ** (lengthOf(Math.min(...nums)) - 1)
  const rounded = nums.map((v) => roundTo(v, p))
  return approxSaid(
    t,
    mathPart(t, expr(nums)),
    mathPart(t, E.eq(expr(rounded), E.num(sumOf(rounded)))),
  )
}

/** Layout, one step per column, the result with the estimate. */
function columnSteps(x: AddData, t: Toolkit): Step[] {
  const cols = addColumns(x.nums)
  const writes = cols.map((c) => c.write)
  const rows = x.nums.map((v) => ({ text: String(v) }))
  const scene = (upTo: number) =>
    layoutScene('+', rows, carriesUpTo(cols, upTo), partialResult(writes, upTo))
  return [
    { ...t.say('num.add.written.step.layout'), scene: layoutScene('+', rows, [], '') },
    ...cols.map((_, i) => columnStep(t, cols, i, scene)),
    t.say('num.add.written.step.check', {
      eq: E.eq(expr(x.nums), E.num(sumOf(x.nums))),
      est: addEstimate(t, x.nums),
    }),
  ]
}

function puzzleSteps(x: AddData, t: Toolkit): Step[] {
  const cols = addColumns(x.nums)
  const total = String(sumOf(x.nums))
  const rows = rowsOf(x)
  const scene = (upTo: number) => layoutScene('+', rows, carriesUpTo(cols, upTo), total)
  const { digit, col } = holeDigits(x)
  const known = [
    ...col.digits.filter((_, r) => r !== x.hole!.row),
    ...(col.carryIn > 0 ? [col.carryIn] : []),
  ]
  return [
    { ...t.say('num.add.written.step.puzzle'), scene: scene(-1) },
    ...cols.slice(0, col.place).map((_, i) => columnStep(t, cols, i, scene)),
    {
      ...t.say('num.add.written.step.find', {
        place: placeName(col.place),
        known: expr(known),
        r: col.write,
        eq: E.eq(E.add(...known.map((v) => E.num(v)), E.num(digit)), E.num(col.sum)),
        x: digit,
      }),
      scene: scene(col.place),
    },
    t.say('num.add.written.step.found', {
      x: digit,
      eq: E.eq(expr(x.nums), E.num(sumOf(x.nums))),
    }),
  ]
}

function addExplain(x: AddData, t: Toolkit): Step[] {
  if (x.form === 'puzzle') return puzzleSteps(x, t)
  const steps = columnSteps(x, t)
  if (x.form !== 'mistake') return steps
  return [
    ...steps,
    t.say('num.add.written.step.mistake', {
      name: x.person!.name,
      wrong: wrongValue(x.nums, x.mistake!)!,
      right: sumOf(x.nums),
      mistake: x.mistake!,
    }),
  ]
}

function addHints(x: AddData, t: Toolkit): Said[] {
  const cols = addColumns(x.nums)
  if (x.form === 'puzzle') {
    const { col } = holeDigits(x)
    const known = [
      ...col.digits.filter((_, r) => r !== x.hole!.row),
      ...(col.carryIn > 0 ? [col.carryIn] : []),
    ]
    return [
      t.say('num.add.written.hint.puzzle'),
      t.say('num.add.written.hint.find', {
        place: placeName(col.place),
        known: expr(known),
        r: col.write,
      }),
    ]
  }
  if (x.form === 'mistake') {
    return [
      t.say('num.add.written.hint.compare', { name: x.person!.name }),
      t.say(`num.add.written.hint.mistake-${x.mistake!}`, { name: x.person!.name }),
    ]
  }
  const ones = cols[0]!
  return [
    t.say('num.add.written.hint.layout'),
    t.say('num.add.written.hint.ones', {
      eq: E.eq(expr(ones.digits), E.num(ones.sum)),
    }),
    ones.carryOut > 0
      ? t.say('num.add.written.hint.carry', { d: ones.write, c: ones.carryOut })
      : t.say('num.add.written.hint.no-carry', { d: ones.write }),
  ]
}

function addFeedback(tag: string, x: AddData, t: Toolkit): Said | undefined {
  const cols = addColumns(x.nums)
  if (x.form === 'puzzle') {
    const { col } = holeDigits(x)
    return tag === TAG.carry
      ? t.say('num.add.written.feedback.puzzle-carry', {
          place: placeName(col.place),
          c: col.carryIn,
        })
      : undefined
  }
  const first = cols.find((c) => c.carryOut > 0) ?? cols[cols.length - 1]!
  switch (tag) {
    case TAG.carry:
      return t.say('num.add.written.feedback.carry-dropped', {
        place: placeName(first.place),
        sum: first.sum,
        d: first.sum % 10,
        c: Math.floor(first.sum / 10),
      })
    case TAG.column:
      return t.say('num.add.written.feedback.column-sum', {
        sum: first.sum,
        d: first.sum % 10,
        c: Math.floor(first.sum / 10),
      })
    case TAG.aligned:
      return t.say('num.add.written.feedback.misaligned', { short: Math.min(...x.nums) })
    default:
      return undefined
  }
}

const FALLBACK: Readonly<Record<AddStage, AddData>> = {
  nocarry: { form: 'bare', nums: [324, 152] },
  one: { form: 'bare', nums: [346, 238] },
  several: { form: 'bare', nums: [368, 275] },
  lengths: { form: 'bare', nums: [4073, 958] },
  many: { form: 'bare', nums: [486, 379, 258] },
}

export const addGenerator = defineGenerator({
  id: ADD_GENERATOR,
  skill: 'num.add.written',
  levels: ADD_LEVELS,
  generate(level, rng): AddData {
    for (let i = 0; i < 200; i++) {
      const nums = pickNums(level.stage, rng)
      if (!nums) continue
      const x = withForm(nums, rng.weighted(FORMS[level.stage]), rng)
      if (addProblems(x, level).length === 0) return x
    }
    return FALLBACK[level.stage]
  },
  check: addProblems,
  answer: addAnswer,
  bugs: addBugs,
  render: addRender,
  explain: addExplain,
  hints: addHints,
  feedback: addFeedback,
})
