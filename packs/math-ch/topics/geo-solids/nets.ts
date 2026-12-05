/**
 * geo.nets (theory.md sections 1, 5 and 7): cube nets. Level 1 "Ist das ein Würfelnetz?" (Ja / Nein);
 * level 2 four hexominoes A–D, exactly one is (or is not) a net; level 3 a lettered net, the face
 * opposite A; level 4 a dice net, the number on the asked field (opposite faces add up to 7);
 * level 5 (extended) a cuboid net with edge lengths, the asked edge.
 */
import { E, rat, type AnswerValue, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type FigureItem,
  type FigureScene,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
  localized,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import {
  centreLabels,
  CUBE_NETS,
  foldFaces,
  isCubeNet,
  neighbours,
  NON_NETS,
  nonNetReason,
  normalize,
  oppositeOf,
  sizeOf,
  squares,
  SYMMETRIES,
  type Cell,
} from './helpers.ts'

export const NETS_GENERATOR = 'geo.nets.basic'

export const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'] as const

/** Which edge of the cuboid net is asked (see `cuboidNet`). */
export type CuboidAsk = 'flap-top' | 'top-side' | 'back-side'

export type NetsData =
  /** Is this hexomino a cube net? (option 0 = yes) */
  | { readonly form: 'yesno'; readonly cells: readonly Cell[] }
  /** Which of the four shapes A–D is a cube net (`not`: is no cube net)? */
  | { readonly form: 'pick'; readonly shapes: readonly (readonly Cell[])[]; readonly not: boolean }
  /** Which face lies opposite A? Options are letters. */
  | {
      readonly form: 'opposite'
      readonly cells: readonly Cell[]
      readonly letters: readonly string[]
      readonly options: readonly string[]
    }
  /** A dice net: which number belongs on field `ask`? */
  | {
      readonly form: 'dice'
      readonly cells: readonly Cell[]
      readonly numbers: readonly number[]
      readonly ask: number
    }
  /** A cuboid net a × b × c (cm): how long is the asked edge? */
  | {
      readonly form: 'cuboid'
      readonly a: number
      readonly b: number
      readonly c: number
      readonly ask: CuboidAsk
    }

type NetsStage = 'yesno' | 'pick' | 'opposite' | 'dice' | 'cuboid'

interface NetsLevel extends LevelDef {
  readonly stage: NetsStage
}

const LEVELS: readonly NetsLevel[] = [
  {
    b: -0.9,
    stage: 'yesno',
    names: localized(
      'Würfelnetz: ja oder nein?',
      'Patron de cube : oui ou non ?',
      'Sviluppo del cubo: sì o no?',
      'Cube net: yes or no?',
      'Rait da cub: gea u na?',
    ),
  },
  {
    b: -0.2,
    stage: 'pick',
    names: localized(
      'Welches ist ein Würfelnetz?',
      'Lequel est un patron de cube ?',
      'Quale è uno sviluppo del cubo?',
      'Which is a cube net?',
      'Tgenina è ina rait da cub?',
    ),
  },
  {
    b: 0.5,
    stage: 'opposite',
    names: localized(
      'Gegenüberliegende Flächen',
      'Faces opposées',
      'Facce opposte',
      'Opposite faces',
      'Fatschas visavi',
    ),
  },
  {
    b: 1.1,
    stage: 'dice',
    names: localized(
      'Spielwürfel: zusammen 7',
      'Dé : ensemble 7',
      'Dado: insieme 7',
      'Dice: opposite faces make 7',
      'Dad: ensemen 7',
    ),
  },
  {
    b: 1.6,
    stage: 'cuboid',
    extended: true,
    names: localized(
      'Quadernetz',
      'Patron du pavé',
      'Sviluppo del parallelepipedo',
      'Net of a cuboid',
      'Rait dal quader',
    ),
  },
]

/** A shape turned or reflected at random, in reading order. */
const turned = (rng: Rng, cells: readonly Cell[]): Cell[] =>
  normalize(cells.map(rng.pick(SYMMETRIES)))

function generate(level: NetsLevel, rng: Rng): NetsData {
  switch (level.stage) {
    case 'yesno': {
      const pool = rng.chance(0.5) ? CUBE_NETS : NON_NETS
      return { form: 'yesno', cells: turned(rng, rng.pick(pool)) }
    }
    case 'pick': {
      const not = rng.chance(0.35)
      const [one, three] = not ? [NON_NETS, CUBE_NETS] : [CUBE_NETS, NON_NETS]
      const shapes = rng.shuffle([rng.pick(one), ...rng.sample(three, 3)])
      return { form: 'pick', shapes: shapes.map((s) => turned(rng, s)), not }
    }
    case 'opposite': {
      const cells = turned(rng, rng.pick(CUBE_NETS))
      const letters = rng.shuffle(LETTERS)
      const a = letters.indexOf('A')
      const opposite = oppositeOf(cells, a)
      const near = neighbours(cells, a)
      const rest = cells.map((_, i) => i).filter((i) => i !== a && i !== opposite && i !== near[0])
      const options = [opposite, near[0]!, ...rng.sample(rest, 2)].map((i) => letters[i]!).sort()
      return { form: 'opposite', cells, letters, options }
    }
    case 'dice': {
      const cells = turned(rng, rng.pick(CUBE_NETS))
      const pairs = rng
        .shuffle([
          [1, 6],
          [2, 5],
          [3, 4],
        ])
        .map((p) => (rng.chance(0.5) ? p : [p[1]!, p[0]!]))
      const faces = foldFaces(cells)
      const numbers = faces.map((f) => pairs[f >> 1]![f & 1]!)
      return { form: 'dice', cells, numbers, ask: rng.int(0, 5) }
    }
    case 'cuboid': {
      const [b, c] = rng.sample([1, 2, 3, 4], 2) as [number, number]
      const a = rng.pick([2, 3, 4, 5, 6].filter((v) => v !== b && v !== c))
      return {
        form: 'cuboid',
        a,
        b,
        c,
        ask: rng.pick(['flap-top', 'top-side', 'back-side'] as const),
      }
    }
  }
}

function check(d: NetsData, level: NetsLevel): string[] {
  if (d.form !== level.stage) return [`form ${d.form} is not in the level`]
  const problems: string[] = []
  switch (d.form) {
    case 'yesno':
      if (d.cells.length !== 6) problems.push('six squares')
      break
    case 'pick': {
      const nets = d.shapes.filter(isCubeNet).length
      if (d.shapes.length !== 4 || nets !== (d.not ? 3 : 1)) problems.push('exactly one differs')
      break
    }
    case 'opposite':
      if (!isCubeNet(d.cells)) problems.push('a cube net')
      if (new Set(d.options).size !== 4) problems.push('four different letters')
      if (!d.options.includes(d.letters[oppositeOf(d.cells, d.letters.indexOf('A'))]!))
        problems.push('the answer is an option')
      break
    case 'dice': {
      if (!isCubeNet(d.cells)) problems.push('a cube net')
      const faces = foldFaces(d.cells)
      if (d.numbers.some((v, i) => v + d.numbers[faces.indexOf(faces[i]! ^ 1)]! !== 7))
        problems.push('opposite faces add up to 7')
      break
    }
    case 'cuboid':
      if (new Set([d.a, d.b, d.c]).size !== 3 || 2 * d.b + d.a > 14 || 2 * (d.b + d.c) > 14)
        problems.push('three different lengths, the net fits')
      break
  }
  return problems
}

function correctIndex(d: NetsData): number {
  switch (d.form) {
    case 'yesno':
      return isCubeNet(d.cells) ? 0 : 1
    case 'pick':
      return d.shapes.findIndex((s) => isCubeNet(s) !== d.not)
    case 'opposite':
      return d.options.indexOf(d.letters[oppositeOf(d.cells, d.letters.indexOf('A'))]!)
    default:
      return -1
  }
}

const CUBOID_ANSWER = { 'flap-top': 'b', 'top-side': 'b', 'back-side': 'c' } as const

function answerNumber(d: NetsData): number {
  if (d.form === 'dice') return d.numbers[d.ask]!
  if (d.form === 'cuboid') return d[CUBOID_ANSWER[d.ask]]
  return -1
}

// Pictures ----------------------------------------------------------------------------------

const figure = (w: number, h: number, items: FigureItem[]): FigureScene => ({
  type: 'figure',
  grid: { width: w, height: h },
  items,
})

/** One net on squared paper, with labels at the centres of its squares. */
function netScene(cells: readonly Cell[], labels?: readonly string[]): FigureScene {
  const [w, h] = sizeOf(cells)
  return figure(w + 2, h + 2, [
    ...squares(cells, 1, 1),
    ...(labels ? centreLabels(cells, labels, 1, 1) : []),
  ])
}

/** Four shapes A–D in two rows. */
function pickScene(shapes: readonly (readonly Cell[])[]): FigureScene {
  const sizes = shapes.map(sizeOf)
  const maxW = Math.max(...sizes.map((s) => s[0]))
  const maxH = Math.max(...sizes.map((s) => s[1]))
  const W = maxW + 2
  const H = maxH + 1
  const items: FigureItem[] = []
  shapes.forEach((cells, i) => {
    const ox = (i % 2) * W
    const oy = (1 - Math.floor(i / 2)) * H
    items.push({ kind: 'point', at: [ox + 0.5, oy + maxH - 0.5], label: LETTERS[i]! })
    items.push(...squares(cells, ox + 1, oy + maxH - sizes[i]![1]))
  })
  return figure(2 * W, 2 * H, items)
}

const rect = (
  x: number,
  y: number,
  w: number,
  h: number,
  labels?: (string | null)[],
): FigureItem => ({
  kind: 'polygon',
  points: [
    [x, y],
    [x + w, y],
    [x + w, y + h],
    [x, y + h],
  ],
  fill: true,
  ...(labels ? { sideLabels: labels } : {}),
})

/**
 * The cross net of a cuboid a × b × c: a column of width a (bottom b, front c, top b, back c from
 * below) and the two side faces b × c beside the front. Sides of a rectangle: bottom, right, top, left.
 */
function cuboidScene(d: Extract<NetsData, { form: 'cuboid' }>, t: Toolkit): FigureScene {
  const { a, b, c } = d
  const len = (v: number) => `${v} ${t.msg('geo.solids.unit.cm')}`
  const ask = (which: CuboidAsk, v: number) => (d.ask === which ? '?' : len(v))
  const x0 = 1 + b
  const y0 = 1
  return figure(2 * b + a + 2, 2 * (b + c) + 2, [
    rect(x0, y0, a, b, [len(a), null, null, d.ask === 'flap-top' ? len(b) : null]),
    rect(x0, y0 + b, a, c),
    rect(x0, y0 + b + c, a, b, [null, null, null, d.ask === 'top-side' ? '?' : null]),
    rect(x0, y0 + 2 * b + c, a, c, [null, ask('back-side', c), null, null]),
    rect(1, y0 + b, b, c, [null, null, d.ask === 'top-side' ? len(b) : null, len(c)]),
    rect(x0 + a, y0 + b, b, c, [null, null, d.ask === 'flap-top' ? '?' : null, null]),
  ])
}

// Steps ------------------------------------------------------------------------------------

/** Why a shape is no cube net, by the rule of theory.md section 5. */
function whyNot(t: Toolkit, cells: readonly Cell[], letter?: string): Said {
  const reason = nonNetReason(cells)
  return letter
    ? t.say(`geo.nets.step.not-at.${reason}`, { letter })
    : t.say(`geo.nets.step.not.${reason}`)
}

/** How to find the face opposite square i: in a row with one square between, or by folding. */
function oppositeStep(
  t: Toolkit,
  cells: readonly Cell[],
  i: number,
  name: string,
  other: string,
): Said {
  const j = oppositeOf(cells, i)
  const [x1, y1] = cells[i]!
  const [x2, y2] = cells[j]!
  const inRow = (x1 === x2 && Math.abs(y1 - y2) === 2) || (y1 === y2 && Math.abs(x1 - x2) === 2)
  return t.say(inRow ? 'geo.nets.step.row' : 'geo.nets.step.fold', { a: name, b: other })
}

export const netsGenerator = defineGenerator({
  id: NETS_GENERATOR,
  skill: 'geo.nets',
  levels: LEVELS,
  generate,
  check,
  answer: (d: NetsData) => {
    switch (d.form) {
      case 'yesno':
        return { kind: 'choice', count: 2, correct: correctIndex(d) }
      case 'pick':
        return { kind: 'choice', count: 4, correct: correctIndex(d) }
      case 'opposite':
        return { kind: 'choice', count: 4, correct: correctIndex(d) }
      default:
        return { kind: 'number', value: rat(answerNumber(d)) }
    }
  },
  bugs(d) {
    const tag = 'geo.nets.six-squares-enough'
    switch (d.form) {
      case 'yesno':
        return isCubeNet(d.cells) ? [] : [{ tag, answer: { kind: 'choice', index: 0 } }]
      case 'pick': {
        if (d.not) return []
        const wrong = d.shapes.findIndex((s) => !isCubeNet(s))
        return [{ tag, answer: { kind: 'choice', index: wrong } }]
      }
      case 'opposite': {
        const near = neighbours(d.cells, d.letters.indexOf('A'))[0]!
        const answer: AnswerValue = { kind: 'choice', index: d.options.indexOf(d.letters[near]!) }
        return distinctBugs({ kind: 'choice', index: correctIndex(d) }, [
          { tag: 'geo.nets.neighbour-as-opposite', answer },
        ])
      }
      case 'dice': {
        const near = neighbours(d.cells, d.ask)[0]!
        return distinctBugs(numberValue(answerNumber(d)), [
          { tag: 'geo.nets.dice-neighbour', answer: numberValue(7 - d.numbers[near]!) },
        ])
      }
      case 'cuboid':
        return []
    }
  },
  render(d, t) {
    switch (d.form) {
      case 'yesno':
        return {
          ...t.say('geo.nets.prompt.yesno'),
          scenes: [netScene(d.cells)],
          input: { kind: 'choice', options: [t.msg('geo.nets.yes'), t.msg('geo.nets.no')] },
        }
      case 'pick':
        return {
          ...t.say(d.not ? 'geo.nets.prompt.pick-not' : 'geo.nets.prompt.pick'),
          scenes: [pickScene(d.shapes)],
          input: { kind: 'choice', options: LETTERS.slice(0, 4) },
        }
      case 'opposite':
        return {
          ...t.say('geo.nets.prompt.opposite'),
          scenes: [netScene(d.cells, d.letters)],
          input: { kind: 'choice', options: d.options },
        }
      case 'dice':
        return {
          ...t.say('geo.nets.prompt.dice'),
          scenes: [
            netScene(
              d.cells,
              d.numbers.map((v, i) => (i === d.ask ? '?' : String(v))),
            ),
          ],
          input: { kind: 'number' },
        }
      case 'cuboid':
        return {
          ...t.say('geo.nets.prompt.cuboid'),
          scenes: [cuboidScene(d, t)],
          input: { kind: 'number', unit: { text: t.msg('geo.solids.unit.cm') } },
        }
    }
  },
  explain(d, t) {
    switch (d.form) {
      case 'yesno': {
        if (isCubeNet(d.cells))
          return [
            t.say('geo.nets.step.base'),
            t.say('geo.nets.step.yes', { yes: t.msg('geo.nets.yes') }),
          ]
        return [whyNot(t, d.cells), t.say('geo.nets.step.no', { no: t.msg('geo.nets.no') })]
      }
      case 'pick': {
        const steps: Step[] = d.shapes
          .map((s, i) => (isCubeNet(s) ? undefined : whyNot(t, s, LETTERS[i])))
          .filter((s): s is Said => s !== undefined)
        const letter = LETTERS[correctIndex(d)]!
        if (d.not) return [steps[0]!, t.say('geo.nets.step.only-not', { letter })]
        return [...steps, t.say('geo.nets.step.only', { letter })]
      }
      case 'opposite': {
        const a = d.letters.indexOf('A')
        const other = d.letters[oppositeOf(d.cells, a)]!
        return [
          t.say('geo.nets.step.never-touch'),
          oppositeStep(t, d.cells, a, 'A', other),
          t.say('geo.nets.step.opposite', { b: other }),
        ]
      }
      case 'dice': {
        const j = oppositeOf(d.cells, d.ask)
        const m = d.numbers[j]!
        const n = d.numbers[d.ask]!
        return [
          t.say('geo.nets.step.seven'),
          oppositeStep(t, d.cells, d.ask, '?', String(m)),
          {
            ...t.say('geo.nets.step.dice', { n }),
            math: t.latex(E.eq(E.sub(E.num(7), E.num(m)), E.num(n))),
          },
        ]
      }
      case 'cuboid': {
        const v = answerNumber(d)
        return [
          t.say('geo.nets.step.cuboid.fold'),
          t.say(`geo.nets.step.cuboid.${d.ask}`),
          t.say('geo.nets.step.cuboid.result', { n: v }),
        ]
      }
    }
  },
  hints(d, t) {
    switch (d.form) {
      case 'yesno':
      case 'pick':
        return [t.say('geo.nets.hint.rules'), t.say('geo.nets.hint.fold')]
      case 'opposite':
        return [t.say('geo.nets.hint.never-touch'), t.say('geo.nets.hint.skip')]
      case 'dice':
        return [t.say('geo.nets.hint.seven'), t.say('geo.nets.hint.opposite')]
      case 'cuboid':
        return [t.say('geo.nets.hint.cuboid.fold'), t.say('geo.nets.hint.cuboid.meet')]
    }
  },
  feedback(tag, d, t) {
    if (tag === 'geo.nets.six-squares-enough') return t.say('geo.nets.feedback.six')
    if (tag === 'geo.nets.neighbour-as-opposite' && d.form === 'opposite') {
      const near = neighbours(d.cells, d.letters.indexOf('A'))[0]!
      return t.say('geo.nets.feedback.neighbour', { b: d.letters[near]! })
    }
    if (tag === 'geo.nets.dice-neighbour' && d.form === 'dice') {
      const near = neighbours(d.cells, d.ask)[0]!
      return t.say('geo.nets.feedback.dice', { m: d.numbers[near]! })
    }
    return undefined
  },
})
