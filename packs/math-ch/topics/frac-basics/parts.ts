/**
 * Naming shaded parts (`frac.parts`, theory.md sections 3 and 4): L1 unit fractions (halves,
 * thirds, quarters); L2 denominators up to 6, shaded in one piece; L3 up to 10, scattered shading;
 * L4 equal parts?
 */
import { E, R, rat, type AnswerValue, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type FractionShapeScene,
  type LevelDef,
  type Scene,
  type Step,
  localized,
} from '@openmathesis/pack-sdk'
import { distinctBugs, fractionValue, fracExpr, NNBSP } from '../../src/lib.ts'
import { byValue, range, total } from './common.ts'

export type PartsShape = 'bar' | 'circle' | 'rect' | 'square'

/**
 * A shape cut into pieces, some shaded. `pieces` are the sizes in units of the
 * smallest part (all 1: equal parts). `form` 'name' asks for the fraction,
 * 'yesno' asks whether the shaded part is `claim`.
 */
export interface PartsData {
  readonly form: 'name' | 'yesno'
  readonly shape: PartsShape
  readonly pieces: readonly number[]
  readonly shaded: readonly number[]
  readonly claim: { readonly n: number; readonly d: number } | null
}

type PartsStage = 'unit' | 'piece' | 'scattered' | 'unequal'

interface PartsLevel extends LevelDef {
  readonly stage: PartsStage
  readonly dens: readonly number[]
}

const PARTS_LEVELS: readonly PartsLevel[] = [
  {
    b: -1.2,
    stage: 'unit',
    dens: [2, 3, 4],
    names: localized(
      'Stammbrüche: Halbe, Drittel, Viertel',
      'Fractions unitaires : demis, tiers, quarts',
      'Frazioni unitarie: mezzi, terzi, quarti',
      'Unit fractions: halves, thirds, quarters',
      'Fracziuns unitaras: mezs, terzs, quarts',
    ),
  },
  {
    b: -0.5,
    stage: 'piece',
    dens: [3, 4, 5, 6],
    names: localized(
      'Nenner bis 6, an einem Stück gefärbt',
      'Dénominateurs jusqu’à 6, parts côte à côte',
      'Denominatori fino a 6, parti una accanto all’altra',
      'Denominators up to 6, shaded in one piece',
      'Numnaders fin 6, colurà en in toc',
    ),
  },
  {
    b: 0.2,
    stage: 'scattered',
    dens: [4, 5, 6, 8, 10],
    names: localized(
      'Nenner bis 10, verteilt gefärbt',
      'Dénominateurs jusqu’à 10, parts dispersées',
      'Denominatori fino a 10, parti sparse',
      'Denominators up to 10, scattered shading',
      'Numnaders fin 10, colurà en differents lieus',
    ),
  },
  {
    b: 1,
    stage: 'unequal',
    dens: [3, 4, 5, 6, 8],
    names: localized(
      'Gleich grosse Teile?',
      `Des parts égales${NNBSP}?`,
      'Parti uguali?',
      'Equal parts?',
      'Parts egualas?',
    ),
  },
]

/** Cuts into unequal pieces that can be re-cut into equal ones (halves and quarters, thirds and sixths). */
const CUTS: readonly (readonly number[])[] = [
  [2, 1, 1],
  [1, 2, 1],
  [1, 1, 2],
  [2, 1, 1, 2],
  [1, 1, 2, 2],
  [2, 2, 1, 1],
  [4, 2, 1, 1],
  [1, 1, 2, 4],
  [3, 1, 1, 1],
  [1, 1, 1, 3],
]

interface Cut {
  readonly pieces: readonly number[]
  readonly shaded: readonly number[]
}

/** Every cut with one or two shaded pieces (never all of them). */
const UNEQUAL: readonly Cut[] = CUTS.flatMap((pieces) => {
  const out: Cut[] = []
  for (let i = 0; i < pieces.length; i++) {
    out.push({ pieces, shaded: [i] })
    for (let j = i + 1; j < pieces.length; j++)
      if (pieces.length > 2) out.push({ pieces, shaded: [i, j] })
  }
  return out
})

const cutValue = (c: Cut) => rat(total(c.shaded.map((i) => c.pieces[i]!)), total(c.pieces))
/** What counting pieces gives: shaded pieces over pieces drawn. */
const cutCount = (c: Cut) => rat(c.shaded.length, c.pieces.length)
/** Cuts where counting pieces gives a different value: these items tell the two apart. */
const MISLEADING = UNEQUAL.filter((c) => !R.eq(cutValue(c), cutCount(c)))

const isEqualParts = (d: PartsData) => d.pieces.every((p) => p === 1)
const partsValue = (d: PartsData) => cutValue(d)
const claimHolds = (d: PartsData) =>
  d.claim !== null && R.eq(partsValue(d), rat(d.claim.n, d.claim.d))

function partsScene(d: PartsData, conceal: boolean): Scene {
  const hide = conceal ? { conceal: true } : {}
  if (d.shape === 'bar') {
    return {
      type: 'fraction-bars',
      bars: [{ parts: d.pieces.length, shaded: d.shaded.length }],
      ...hide,
    }
  }
  return {
    type: 'fraction-shape',
    shape: d.shape,
    parts: d.pieces.length,
    shaded: [...d.shaded],
    ...(isEqualParts(d) ? {} : { sizes: [...d.pieces] }),
    ...hide,
  }
}

/** The shape re-cut into equal pieces of the smallest size. */
function recut(d: PartsData): FractionShapeScene {
  const shaded: number[] = []
  let k = 0
  d.pieces.forEach((size, i) => {
    for (let j = 0; j < size; j++, k++) if (d.shaded.includes(i)) shaded.push(k)
  })
  const shape = d.shape === 'bar' ? 'rect' : d.shape
  return { type: 'fraction-shape', shape, parts: k, shaded, sizes: range(k).map(() => 1) }
}

const ones = (b: number) => range(b).map(() => 1)

function equalPartsItem(rng: Rng, stage: PartsStage, dens: readonly number[]): PartsData {
  const b = rng.pick(dens)
  if (stage === 'unit') {
    const shapes: PartsShape[] =
      b === 4 ? ['bar', 'circle', 'rect', 'square'] : ['bar', 'circle', 'rect']
    const shape = rng.pick(shapes)
    return {
      form: 'name',
      shape,
      pieces: ones(b),
      shaded: [shape === 'bar' ? 0 : rng.int(0, b - 1)],
      claim: null,
    }
  }
  if (stage === 'piece') {
    const shape = rng.pick<PartsShape>(['bar', 'circle', 'rect'])
    const a = rng.int(2, b - 1)
    const start = shape === 'circle' ? rng.int(0, b - 1) : 0
    const shaded = range(a)
      .map((i) => (start + i) % b)
      .sort(byValue)
    return { form: 'name', shape, pieces: ones(b), shaded, claim: null }
  }
  const shapes: PartsShape[] = b === 4 ? ['circle', 'rect', 'square'] : ['circle', 'rect']
  const shape = rng.pick(shapes)
  const a = rng.chance(0.1) ? b : rng.int(1, b - 1)
  return {
    form: 'name',
    shape,
    pieces: ones(b),
    shaded: rng.sample(range(b), a).sort(byValue),
    claim: null,
  }
}

function unequalItem(rng: Rng, dens: readonly number[]): PartsData {
  const shape = rng.pick<PartsShape>(['circle', 'rect'])
  const kind = rng.weighted<'name' | 'cut-no' | 'cut-yes' | 'equal-yes' | 'equal-no'>([
    ['name', 2],
    ['cut-no', 1],
    ['cut-yes', 1],
    ['equal-yes', 1],
    ['equal-no', 1],
  ])
  if (kind === 'name' || kind === 'cut-no') {
    const c = rng.pick(MISLEADING)
    const claim = kind === 'name' ? null : { n: c.shaded.length, d: c.pieces.length }
    return {
      form: kind === 'name' ? 'name' : 'yesno',
      shape,
      pieces: c.pieces,
      shaded: c.shaded,
      claim,
    }
  }
  if (kind === 'cut-yes') {
    const c = rng.pick(UNEQUAL)
    const v = cutValue(c)
    return { form: 'yesno', shape, pieces: c.pieces, shaded: c.shaded, claim: { n: v.n, d: v.d } }
  }
  // Equal parts: the claim is right, or it compares shaded with unshaded parts.
  const b = rng.pick(dens)
  const a = kind === 'equal-yes' ? rng.int(1, b - 1) : rng.int(1, Math.floor((b - 1) / 2))
  const equalShape = rng.pick<PartsShape>(['bar', 'circle', 'rect'])
  const shaded = equalShape === 'bar' ? range(a) : rng.sample(range(b), a).sort(byValue)
  const claim = kind === 'equal-yes' ? { n: a, d: b } : { n: a, d: b - a }
  return { form: 'yesno', shape: equalShape, pieces: ones(b), shaded, claim }
}

export const partsGenerator = defineGenerator({
  id: 'frac.parts.basic',
  skill: 'frac.parts',
  levels: PARTS_LEVELS,
  generate(level, rng): PartsData {
    return level.stage === 'unequal'
      ? unequalItem(rng, level.dens)
      : equalPartsItem(rng, level.stage, level.dens)
  },
  check(d, level) {
    const problems: string[] = []
    const b = d.pieces.length
    const a = d.shaded.length
    if (a === 0 || new Set(d.shaded).size !== a || d.shaded.some((i) => i < 0 || i >= b))
      problems.push('shaded pieces must be distinct pieces of the shape')
    if (d.shape === 'bar' && (!isEqualParts(d) || d.shaded.some((i, k) => i !== k)))
      problems.push('a bar is shaded from the left')
    if ((d.form === 'yesno') !== (d.claim !== null))
      problems.push('a claim belongs to yes/no items')
    if (level.stage === 'unequal') {
      if (d.form === 'name' && isEqualParts(d)) problems.push('level 4 names unequal pieces')
      if (!isEqualParts(d) && a >= b) problems.push('not every piece may be shaded')
      if (d.form === 'yesno' && isEqualParts(d) && !claimHolds(d) && d.claim!.d !== b - a)
        problems.push('a wrong claim compares shaded with unshaded parts')
      return problems
    }
    if (d.form !== 'name' || !isEqualParts(d)) problems.push('equal parts only before level 4')
    if (!level.dens.includes(b)) problems.push('denominator not in the level')
    if (level.stage === 'unit' && a !== 1) problems.push('one part only')
    if (level.stage === 'piece' && (a < 2 || a >= b)) problems.push('2 to b − 1 parts')
    return problems
  },
  answer(d) {
    if (d.form === 'yesno') return { kind: 'choice', count: 2, correct: claimHolds(d) ? 0 : 1 }
    return { kind: 'fraction', value: partsValue(d), mixed: 'forbid' }
  },
  bugs(d) {
    const b = d.pieces.length
    const a = d.shaded.length
    if (d.form === 'yesno') {
      if (claimHolds(d)) return []
      const tag = isEqualParts(d) ? 'frac.parts.part-to-part' : 'frac.parts.unequal-parts'
      return [{ tag, answer: { kind: 'choice', index: 0 } }]
    }
    const correct: AnswerValue = { kind: 'fraction', value: partsValue(d) }
    if (!isEqualParts(d))
      return distinctBugs(correct, [
        { tag: 'frac.parts.unequal-parts', answer: fractionValue(a, b) },
      ])
    return distinctBugs(correct, [
      a < b ? { tag: 'frac.parts.part-to-part', answer: fractionValue(a, b - a) } : undefined,
      { tag: 'frac.parts.swapped', answer: fractionValue(b, a) },
    ])
  },
  render(d, t) {
    const scenes = [partsScene(d, true)]
    if (d.form === 'yesno') {
      return {
        ...t.say('frac.parts.prompt.yesno', { claim: fracExpr(d.claim!.n, d.claim!.d) }),
        scenes,
        input: {
          kind: 'choice',
          options: [t.msg('frac.parts.option.yes'), t.msg('frac.parts.option.no')],
        },
      }
    }
    return { ...t.say('frac.parts.prompt.name'), scenes, input: { kind: 'fraction' } }
  },
  explain(d, t) {
    const steps: Step[] = []
    let a = d.shaded.length
    let b = d.pieces.length
    if (isEqualParts(d)) {
      steps.push({ ...t.say('frac.parts.step.equal', { b }), scene: partsScene(d, false) })
    } else {
      const again = recut(d)
      steps.push({ ...t.say('frac.parts.step.unequal'), scene: partsScene(d, false) })
      a = again.shaded.length
      b = again.parts
      steps.push({ ...t.say('frac.parts.step.recut', { b }), scene: again })
    }
    steps.push(t.say('frac.parts.step.count', { a }))
    const f = fracExpr(a, b)
    const value = rat(a, b)
    steps.push(
      a === b
        ? t.say('frac.parts.step.whole', { eq: E.eq(f, E.num(1)) })
        : t.say('frac.parts.step.result', { f }),
    )
    if (d.form === 'name') {
      if (a !== b && value.d !== b)
        steps.push(t.say('frac.parts.step.same', { f, g: fracExpr(value.n, value.d) }))
      return steps
    }
    const claim = fracExpr(d.claim!.n, d.claim!.d)
    if (!claimHolds(d)) steps.push(t.say('frac.parts.step.no', { f, claim }))
    else if (d.claim!.n === a && d.claim!.d === b) steps.push(t.say('frac.parts.step.yes'))
    else steps.push(t.say('frac.parts.step.yes-same', { f, claim }))
    return steps
  },
  hints(d, t) {
    if (!isEqualParts(d)) return [t.say('frac.parts.hint.equal'), t.say('frac.parts.hint.recut')]
    if (d.form === 'yesno')
      return [
        t.say('frac.parts.hint.count'),
        t.say('frac.parts.hint.compare', { claim: fracExpr(d.claim!.n, d.claim!.d) }),
      ]
    return [t.say('frac.parts.hint.count'), t.say('frac.parts.hint.shaded', { b: d.pieces.length })]
  },
  feedback(tag, d, t) {
    if (tag === 'frac.parts.part-to-part')
      return t.say('frac.parts.feedback.part-to-part', { b: d.pieces.length })
    if (tag === 'frac.parts.swapped') return t.say('frac.parts.feedback.swapped')
    if (tag === 'frac.parts.unequal-parts') return t.say('frac.parts.feedback.unequal-parts')
    return undefined
  },
})
